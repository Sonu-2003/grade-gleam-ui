import { Repository, Like } from 'typeorm';
import { AppDataSource } from '../../config/database';
import { User, UserRole, Institute } from '../../entities';
import { hashPassword } from '../../utils/password';
import { AuthorizationError, ConflictError, NotFoundError } from '../../utils/AppError';
import logger from '../../utils/logger';

export interface CreateUserDto {
  name: string;
  email: string;
  role: UserRole.STUDENT | UserRole.TEACHER;
  batchId?: string;
  password: string;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  batchId?: string;
  isActive?: boolean;
}

export interface ListUsersQuery {
  role?: UserRole;
  batchId?: string;
  isActive?: boolean;
  search?: string;
  page: number;
  limit: number;
}

export class UserService {
  private userRepository: Repository<User>;
  private instituteRepository: Repository<Institute>;

  constructor() {
    this.userRepository = AppDataSource.getRepository(User);
    this.instituteRepository = AppDataSource.getRepository(Institute);
  }

  /**
   * List users with filters and pagination
   */
  async listUsers(instituteId: string, query: ListUsersQuery) {
    const { role, batchId, isActive, search, page, limit } = query;

    const queryBuilder = this.userRepository
      .createQueryBuilder('user')
      .where('user.institute_id = :instituteId', { instituteId })
      .leftJoinAndSelect('user.batch', 'batch');

    // Apply filters
    if (role) {
      queryBuilder.andWhere('user.role = :role', { role });
    }

    if (batchId) {
      queryBuilder.andWhere('user.batch_id = :batchId', { batchId });
    }

    if (isActive !== undefined) {
      queryBuilder.andWhere('user.is_active = :isActive', { isActive });
    }

    if (search) {
      queryBuilder.andWhere(
        '(user.name ILIKE :search OR user.email ILIKE :search)',
        { search: `%${search}%` }
      );
    }

    // Pagination
    const skip = (page - 1) * limit;
    queryBuilder.skip(skip).take(limit);

    // Order by created_at
    queryBuilder.orderBy('user.created_at', 'DESC');

    const [users, total] = await queryBuilder.getManyAndCount();

    return {
      users: users.map((user) => this.sanitizeUser(user)),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Create new user (student or teacher)
   */
  async createUser(instituteId: string, dto: CreateUserDto, requestingUserId: string) {
    // Check if email already exists in institute
    const existingUser = await this.userRepository.findOne({
      where: { email: dto.email, institute_id: instituteId },
    });

    if (existingUser) {
      throw new ConflictError('Email already exists in this institute');
    }

    // Get institute to check limits
    const institute = await this.instituteRepository.findOne({
      where: { id: instituteId },
    });

    if (!institute) {
      throw new NotFoundError('Institute not found');
    }

    // Check subscription limits
    if (dto.role === UserRole.STUDENT) {
      if (institute.current_students >= institute.max_students) {
        throw new AuthorizationError('Student limit reached for your subscription plan');
      }
    } else if (dto.role === UserRole.TEACHER) {
      if (institute.current_teachers >= institute.max_teachers) {
        throw new AuthorizationError('Teacher limit reached for your subscription plan');
      }
    }

    // Hash password
    const passwordHash = await hashPassword(dto.password);

    // Create user
    const user = this.userRepository.create({
      institute_id: instituteId,
      name: dto.name,
      email: dto.email,
      password_hash: passwordHash,
      role: dto.role,
      batch_id: dto.batchId,
      is_active: true,
      email_verified: false,
    });

    await this.userRepository.save(user);

    // Update institute counters
    if (dto.role === UserRole.STUDENT) {
      institute.current_students += 1;
    } else if (dto.role === UserRole.TEACHER) {
      institute.current_teachers += 1;
    }

    await this.instituteRepository.save(institute);

    logger.info(`User created: ${user.email} by ${requestingUserId}`);

    return this.sanitizeUser(user);
  }

  /**
   * Get user by ID
   */
  async getUserById(userId: string, instituteId: string, requestingRole: UserRole, requestingUserId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['batch', 'institute'],
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    // Check institute access
    if (user.institute_id !== instituteId) {
      throw new AuthorizationError('Not authorized to access this user');
    }

    // Students can only view themselves
    if (requestingRole === UserRole.STUDENT && user.id !== requestingUserId) {
      throw new AuthorizationError('Not authorized to view this user');
    }

    return this.sanitizeUser(user);
  }

  /**
   * Update user
   */
  async updateUser(
    userId: string,
    instituteId: string,
    dto: UpdateUserDto,
    requestingRole: UserRole,
    requestingUserId: string
  ) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    // Check institute access
    if (user.institute_id !== instituteId) {
      throw new AuthorizationError('Not authorized to access this user');
    }

    // Non-admins can only update themselves and limited fields
    if (requestingRole !== UserRole.INSTITUTE_ADMIN) {
      if (user.id !== requestingUserId) {
        throw new AuthorizationError('Not authorized to update this user');
      }

      // Non-admins can only update name and email
      if (dto.isActive !== undefined || dto.batchId !== undefined) {
        throw new AuthorizationError('Not authorized to update these fields');
      }
    }

    // Check if new email is already taken
    if (dto.email && dto.email !== user.email) {
      const existingUser = await this.userRepository.findOne({
        where: { email: dto.email, institute_id: instituteId },
      });

      if (existingUser) {
        throw new ConflictError('Email already in use');
      }

      user.email = dto.email;
      user.email_verified = false;
    }

    // Update fields
    if (dto.name) user.name = dto.name;
    if (dto.batchId !== undefined) user.batch_id = dto.batchId;
    if (dto.isActive !== undefined) user.is_active = dto.isActive;

    await this.userRepository.save(user);

    logger.info(`User updated: ${user.id} by ${requestingUserId}`);

    return this.sanitizeUser(user);
  }

  /**
   * Soft delete user (deactivate)
   */
  async deleteUser(userId: string, instituteId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    // Check institute access
    if (user.institute_id !== instituteId) {
      throw new AuthorizationError('Not authorized to delete this user');
    }

    // Cannot delete yourself
    // Note: This check should be done in controller with requestingUserId

    // Soft delete by setting is_active to false
    user.is_active = false;
    await this.userRepository.save(user);

    // Update institute counters
    const institute = await this.instituteRepository.findOne({
      where: { id: instituteId },
    });

    if (institute) {
      if (user.role === UserRole.STUDENT) {
        institute.current_students = Math.max(0, institute.current_students - 1);
      } else if (user.role === UserRole.TEACHER) {
        institute.current_teachers = Math.max(0, institute.current_teachers - 1);
      }

      await this.instituteRepository.save(institute);
    }

    logger.info(`User deleted: ${user.id}`);

    return { message: 'User deactivated successfully' };
  }

  /**
   * Get students list (for teachers/admins)
   */
  async getStudents(instituteId: string, batchId?: string) {
    const queryBuilder = this.userRepository
      .createQueryBuilder('user')
      .where('user.institute_id = :instituteId', { instituteId })
      .andWhere('user.role = :role', { role: UserRole.STUDENT })
      .andWhere('user.is_active = :isActive', { isActive: true })
      .leftJoinAndSelect('user.batch', 'batch');

    if (batchId) {
      queryBuilder.andWhere('user.batch_id = :batchId', { batchId });
    }

    queryBuilder.orderBy('user.name', 'ASC');

    const students = await queryBuilder.getMany();

    return students.map((student) => this.sanitizeUser(student));
  }

  /**
   * Get teachers list (for admins)
   */
  async getTeachers(instituteId: string) {
    const teachers = await this.userRepository.find({
      where: {
        institute_id: instituteId,
        role: UserRole.TEACHER,
        is_active: true,
      },
      order: {
        name: 'ASC',
      },
    });

    return teachers.map((teacher) => this.sanitizeUser(teacher));
  }

  /**
   * Remove sensitive fields from user object
   */
  private sanitizeUser(user: User) {
    const { password_hash, ...sanitized } = user as any;
    return sanitized;
  }
}
