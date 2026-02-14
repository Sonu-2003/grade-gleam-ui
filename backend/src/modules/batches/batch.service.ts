import { Repository } from 'typeorm';
import { AppDataSource } from '../../config/database';
import { Batch, User, UserRole } from '../../entities';
import { ConflictError, NotFoundError, AuthorizationError } from '../../utils/AppError';
import logger from '../../utils/logger';

export interface CreateBatchDto {
  name: string;
  description?: string;
}

export interface UpdateBatchDto {
  name?: string;
  description?: string;
}

export class BatchService {
  private batchRepository: Repository<Batch>;
  private userRepository: Repository<User>;

  constructor() {
    this.batchRepository = AppDataSource.getRepository(Batch);
    this.userRepository = AppDataSource.getRepository(User);
  }

  /**
   * List all batches in institute
   */
  async listBatches(instituteId: string) {
    const batches = await this.batchRepository
      .createQueryBuilder('batch')
      .leftJoin('batch.students', 'student')
      .where('batch.institute_id = :instituteId', { instituteId })
      .select([
        'batch.id',
        'batch.name',
        'batch.description',
        'batch.created_at',
        'batch.updated_at',
      ])
      .addSelect('COUNT(student.id)', 'studentCount')
      .groupBy('batch.id')
      .orderBy('batch.created_at', 'DESC')
      .getRawMany();

    return batches.map((batch) => ({
      id: batch.batch_id,
      name: batch.batch_name,
      description: batch.batch_description,
      studentCount: parseInt(batch.studentCount) || 0,
      createdAt: batch.batch_created_at,
      updatedAt: batch.batch_updated_at,
    }));
  }

  /**
   * Create new batch
   */
  async createBatch(instituteId: string, dto: CreateBatchDto) {
    // Check if batch name already exists in institute
    const existingBatch = await this.batchRepository.findOne({
      where: {
        institute_id: instituteId,
        name: dto.name,
      },
    });

    if (existingBatch) {
      throw new ConflictError('Batch name already exists in this institute');
    }

    // Create batch
    const batch = this.batchRepository.create({
      institute_id: instituteId,
      name: dto.name,
      description: dto.description,
    });

    await this.batchRepository.save(batch);

    logger.info(`Batch created: ${batch.name} in institute ${instituteId}`);

    return {
      id: batch.id,
      name: batch.name,
      description: batch.description,
      createdAt: batch.created_at,
      updatedAt: batch.updated_at,
    };
  }

  /**
   * Get batch details with students
   */
  async getBatchById(batchId: string, instituteId: string) {
    const batch = await this.batchRepository.findOne({
      where: { id: batchId },
      relations: ['students'],
    });

    if (!batch) {
      throw new NotFoundError('Batch not found');
    }

    // Check institute access
    if (batch.institute_id !== instituteId) {
      throw new AuthorizationError('Not authorized to access this batch');
    }

    return {
      id: batch.id,
      name: batch.name,
      description: batch.description,
      createdAt: batch.created_at,
      updatedAt: batch.updated_at,
      students: batch.students
        .filter((s) => s.role === UserRole.STUDENT && s.is_active)
        .map((student) => ({
          id: student.id,
          name: student.name,
          email: student.email,
          avatarUrl: student.avatar_url,
        })),
    };
  }

  /**
   * Update batch
   */
  async updateBatch(batchId: string, instituteId: string, dto: UpdateBatchDto) {
    const batch = await this.batchRepository.findOne({
      where: { id: batchId },
    });

    if (!batch) {
      throw new NotFoundError('Batch not found');
    }

    // Check institute access
    if (batch.institute_id !== instituteId) {
      throw new AuthorizationError('Not authorized to update this batch');
    }

    // Check if new name already exists
    if (dto.name && dto.name !== batch.name) {
      const existingBatch = await this.batchRepository.findOne({
        where: {
          institute_id: instituteId,
          name: dto.name,
        },
      });

      if (existingBatch) {
        throw new ConflictError('Batch name already exists');
      }

      batch.name = dto.name;
    }

    if (dto.description !== undefined) {
      batch.description = dto.description;
    }

    await this.batchRepository.save(batch);

    logger.info(`Batch updated: ${batchId}`);

    return {
      id: batch.id,
      name: batch.name,
      description: batch.description,
      createdAt: batch.created_at,
      updatedAt: batch.updated_at,
    };
  }

  /**
   * Delete batch
   */
  async deleteBatch(batchId: string, instituteId: string) {
    const batch = await this.batchRepository.findOne({
      where: { id: batchId },
      relations: ['students'],
    });

    if (!batch) {
      throw new NotFoundError('Batch not found');
    }

    // Check institute access
    if (batch.institute_id !== instituteId) {
      throw new AuthorizationError('Not authorized to delete this batch');
    }

    // Set batch_id to NULL for all students in this batch
    if (batch.students && batch.students.length > 0) {
      await this.userRepository
        .createQueryBuilder()
        .update(User)
        .set({ batch_id: null })
        .where('batch_id = :batchId', { batchId })
        .execute();
    }

    // Delete batch
    await this.batchRepository.remove(batch);

    logger.info(`Batch deleted: ${batchId}`);

    return { message: 'Batch deleted successfully' };
  }

  /**
   * Add student to batch
   */
  async addStudentToBatch(batchId: string, studentId: string, instituteId: string) {
    const batch = await this.batchRepository.findOne({
      where: { id: batchId },
    });

    if (!batch) {
      throw new NotFoundError('Batch not found');
    }

    if (batch.institute_id !== instituteId) {
      throw new AuthorizationError('Not authorized to access this batch');
    }

    const student = await this.userRepository.findOne({
      where: { id: studentId },
    });

    if (!student) {
      throw new NotFoundError('Student not found');
    }

    if (student.institute_id !== instituteId) {
      throw new AuthorizationError('Student belongs to different institute');
    }

    if (student.role !== UserRole.STUDENT) {
      throw new AuthorizationError('User is not a student');
    }

    // Update student's batch
    student.batch_id = batchId;
    await this.userRepository.save(student);

    logger.info(`Student ${studentId} added to batch ${batchId}`);

    return { message: 'Student added to batch successfully' };
  }

  /**
   * Remove student from batch
   */
  async removeStudentFromBatch(batchId: string, studentId: string, instituteId: string) {
    const batch = await this.batchRepository.findOne({
      where: { id: batchId },
    });

    if (!batch) {
      throw new NotFoundError('Batch not found');
    }

    if (batch.institute_id !== instituteId) {
      throw new AuthorizationError('Not authorized to access this batch');
    }

    const student = await this.userRepository.findOne({
      where: { id: studentId, batch_id: batchId },
    });

    if (!student) {
      throw new NotFoundError('Student not found in this batch');
    }

    // Remove student from batch
    student.batch_id = null;
    await this.userRepository.save(student);

    logger.info(`Student ${studentId} removed from batch ${batchId}`);

    return { message: 'Student removed from batch successfully' };
  }
}
