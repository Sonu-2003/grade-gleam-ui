import { Repository } from 'typeorm';
import { AppDataSource } from '../../config/database';
import { Institute, User, RefreshToken, UserRole, SubscriptionPlan, SubscriptionStatus } from '../../entities';
import { hashPassword, comparePassword } from '../../utils/password';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../../utils/jwt';
import { AuthenticationError, ConflictError, ValidationError } from '../../utils/AppError';
import logger from '../../utils/logger';

export interface RegisterDto {
  instituteName: string;
  instituteEmail: string;
  institutePhone?: string;
  adminName: string;
  adminEmail: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export class AuthService {
  private instituteRepository: Repository<Institute>;
  private userRepository: Repository<User>;
  private refreshTokenRepository: Repository<RefreshToken>;

  constructor() {
    this.instituteRepository = AppDataSource.getRepository(Institute);
    this.userRepository = AppDataSource.getRepository(User);
    this.refreshTokenRepository = AppDataSource.getRepository(RefreshToken);
  }

  /**
   * Register new institute with admin user
   */
  async register(dto: RegisterDto) {
    // Check if institute email already exists
    const existingInstitute = await this.instituteRepository.findOne({
      where: { email: dto.instituteEmail },
    });

    if (existingInstitute) {
      throw new ConflictError('Institute email already registered');
    }

    // Check if admin email already exists
    const existingUser = await this.userRepository.findOne({
      where: { email: dto.adminEmail },
    });

    if (existingUser) {
      throw new ConflictError('Admin email already registered');
    }

    // Hash password
    const passwordHash = await hashPassword(dto.password);

    // Create institute
    const institute = this.instituteRepository.create({
      name: dto.instituteName,
      email: dto.instituteEmail,
      phone: dto.institutePhone,
      subscription_plan: SubscriptionPlan.STARTER,
      subscription_status: SubscriptionStatus.TRIAL,
      trial_ends_at: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
      max_students: 50,
      max_teachers: 5,
      current_students: 0,
      current_teachers: 0,
    });

    await this.instituteRepository.save(institute);

    // Create admin user
    const adminUser = this.userRepository.create({
      institute_id: institute.id,
      name: dto.adminName,
      email: dto.adminEmail,
      password_hash: passwordHash,
      role: UserRole.INSTITUTE_ADMIN,
      is_active: true,
      email_verified: false,
    });

    await this.userRepository.save(adminUser);

    // Generate tokens
    const accessToken = generateAccessToken({
      userId: adminUser.id,
      email: adminUser.email,
      role: adminUser.role,
      instituteId: institute.id,
    });

    const refreshTokenValue = generateRefreshToken({
      userId: adminUser.id,
      tokenId: adminUser.id,
    });

    // Store refresh token
    const refreshToken = this.refreshTokenRepository.create({
      user_id: adminUser.id,
      token: refreshTokenValue,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    });

    await this.refreshTokenRepository.save(refreshToken);

    logger.info(`New institute registered: ${institute.name}`);

    return {
      institute: {
        id: institute.id,
        name: institute.name,
        email: institute.email,
        subscriptionPlan: institute.subscription_plan,
        trialEndsAt: institute.trial_ends_at,
      },
      user: {
        id: adminUser.id,
        name: adminUser.name,
        email: adminUser.email,
        role: adminUser.role,
      },
      accessToken,
      refreshToken: refreshTokenValue,
    };
  }

  /**
   * Login user
   */
  async login(dto: LoginDto) {
    // Find user by email
    const user = await this.userRepository.findOne({
      where: { email: dto.email },
      relations: ['institute', 'batch'],
    });

    if (!user) {
      throw new AuthenticationError('Invalid credentials');
    }

    // Verify password
    const isValidPassword = await comparePassword(dto.password, user.password_hash);

    if (!isValidPassword) {
      throw new AuthenticationError('Invalid credentials');
    }

    // Check if user is active
    if (!user.is_active) {
      throw new AuthenticationError('Account is inactive');
    }

    // Update last login
    user.last_login = new Date();
    await this.userRepository.save(user);

    // Generate tokens
    const accessToken = generateAccessToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      instituteId: user.institute_id,
    });

    const refreshTokenValue = generateRefreshToken({
      userId: user.id,
      tokenId: user.id,
    });

    // Store refresh token
    const refreshToken = this.refreshTokenRepository.create({
      user_id: user.id,
      token: refreshTokenValue,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    });

    await this.refreshTokenRepository.save(refreshToken);

    logger.info(`User logged in: ${user.email}`);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        instituteId: user.institute_id,
        avatarUrl: user.avatar_url,
        batchId: user.batch_id,
      },
      accessToken,
      refreshToken: refreshTokenValue,
      expiresIn: 900, // 15 minutes in seconds
    };
  }

  /**
   * Refresh access token
   */
  async refreshAccessToken(refreshTokenValue: string) {
    // Verify refresh token
    let payload;
    try {
      payload = verifyRefreshToken(refreshTokenValue);
    } catch (error) {
      throw new AuthenticationError('Invalid or expired refresh token');
    }

    // Check if token exists in database
    const storedToken = await this.refreshTokenRepository.findOne({
      where: { token: refreshTokenValue },
      relations: ['user'],
    });

    if (!storedToken) {
      throw new AuthenticationError('Invalid refresh token');
    }

    // Check if token is expired
    if (storedToken.expires_at < new Date()) {
      await this.refreshTokenRepository.remove(storedToken);
      throw new AuthenticationError('Refresh token expired');
    }

    // Generate new access token
    const user = storedToken.user;
    const accessToken = generateAccessToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      instituteId: user.institute_id,
    });

    return {
      accessToken,
      expiresIn: 900, // 15 minutes in seconds
    };
  }

  /**
   * Logout user
   */
  async logout(userId: string) {
    // Delete all refresh tokens for user
    await this.refreshTokenRepository.delete({ user_id: userId });

    logger.info(`User logged out: ${userId}`);

    return { message: 'Logged out successfully' };
  }

  /**
   * Get current user profile
   */
  async getCurrentUser(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['institute', 'batch'],
    });

    if (!user) {
      throw new AuthenticationError('User not found');
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      instituteId: user.institute_id,
      avatarUrl: user.avatar_url,
      batchId: user.batch_id,
      isActive: user.is_active,
      emailVerified: user.email_verified,
      lastLogin: user.last_login,
    };
  }

  /**
   * Update user profile
   */
  async updateProfile(userId: string, updates: { name?: string; email?: string }) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new AuthenticationError('User not found');
    }

    // Check if new email is already taken
    if (updates.email && updates.email !== user.email) {
      const existingUser = await this.userRepository.findOne({
        where: { email: updates.email, institute_id: user.institute_id },
      });

      if (existingUser) {
        throw new ConflictError('Email already in use');
      }

      user.email = updates.email;
      user.email_verified = false; // Reset verification if email changed
    }

    if (updates.name) {
      user.name = updates.name;
    }

    await this.userRepository.save(user);

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }
}
