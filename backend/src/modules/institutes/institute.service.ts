import { Repository } from 'typeorm';
import { AppDataSource } from '../../config/database';
import { Institute, User, Test, Submission, UserRole, SubmissionStatus } from '../../entities';
import { NotFoundError } from '../../utils/AppError';
import logger from '../../utils/logger';

export interface UpdateInstituteDto {
  name?: string;
  phone?: string;
  address?: string;
  website?: string;
}

export class InstituteService {
  private instituteRepository: Repository<Institute>;
  private userRepository: Repository<User>;
  private testRepository: Repository<Test>;
  private submissionRepository: Repository<Submission>;

  constructor() {
    this.instituteRepository = AppDataSource.getRepository(Institute);
    this.userRepository = AppDataSource.getRepository(User);
    this.testRepository = AppDataSource.getRepository(Test);
    this.submissionRepository = AppDataSource.getRepository(Submission);
  }

  /**
   * Get institute details
   */
  async getInstitute(instituteId: string) {
    const institute = await this.instituteRepository.findOne({
      where: { id: instituteId },
    });

    if (!institute) {
      throw new NotFoundError('Institute not found');
    }

    return {
      id: institute.id,
      name: institute.name,
      email: institute.email,
      phone: institute.phone,
      address: institute.address,
      logoUrl: institute.logo_url,
      website: institute.website,
      subscriptionPlan: institute.subscription_plan,
      subscriptionStatus: institute.subscription_status,
      trialEndsAt: institute.trial_ends_at,
      maxStudents: institute.max_students,
      maxTeachers: institute.max_teachers,
      currentStudents: institute.current_students,
      currentTeachers: institute.current_teachers,
      createdAt: institute.created_at,
      updatedAt: institute.updated_at,
    };
  }

  /**
   * Update institute details
   */
  async updateInstitute(instituteId: string, dto: UpdateInstituteDto) {
    const institute = await this.instituteRepository.findOne({
      where: { id: instituteId },
    });

    if (!institute) {
      throw new NotFoundError('Institute not found');
    }

    // Update fields
    if (dto.name) institute.name = dto.name;
    if (dto.phone !== undefined) institute.phone = dto.phone;
    if (dto.address !== undefined) institute.address = dto.address;
    if (dto.website !== undefined) institute.website = dto.website;

    await this.instituteRepository.save(institute);

    logger.info(`Institute updated: ${instituteId}`);

    return this.getInstitute(instituteId);
  }

  /**
   * Get institute statistics
   */
  async getInstituteStats(instituteId: string) {
    // Count totals
    const totalStudents = await this.userRepository.count({
      where: {
        institute_id: instituteId,
        role: UserRole.STUDENT,
        is_active: true,
      },
    });

    const totalTeachers = await this.userRepository.count({
      where: {
        institute_id: instituteId,
        role: UserRole.TEACHER,
        is_active: true,
      },
    });

    const totalTests = await this.testRepository.count({
      where: {
        institute_id: instituteId,
        is_active: true,
      },
    });

    // Active tests (deadline in future)
    const activeTests = await this.testRepository
      .createQueryBuilder('test')
      .where('test.institute_id = :instituteId', { instituteId })
      .andWhere('test.is_active = :isActive', { isActive: true })
      .andWhere('test.deadline > :now', { now: new Date() })
      .getCount();

    // Submission statistics
    const totalSubmissions = await this.submissionRepository.count({
      where: {
        test: {
          institute_id: instituteId,
        },
      },
      relations: ['test'],
    });

    const evaluatedSubmissions = await this.submissionRepository.count({
      where: {
        status: SubmissionStatus.EVALUATED,
        test: {
          institute_id: instituteId,
        },
      },
      relations: ['test'],
    });

    const submittedSubmissions = await this.submissionRepository.count({
      where: {
        status: SubmissionStatus.SUBMITTED,
        test: {
          institute_id: instituteId,
        },
      },
      relations: ['test'],
    });

    const pendingSubmissions = submittedSubmissions; // Same as submitted but not evaluated

    return {
      totalStudents,
      totalTeachers,
      totalTests,
      activeTests,
      totalSubmissions,
      evaluatedSubmissions,
      pendingSubmissions,
    };
  }
}
