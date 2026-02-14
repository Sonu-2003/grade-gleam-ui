import { Request, Response, NextFunction } from 'express';
import { UserService } from './user.service';
import { UserRole } from '../../entities';
import { AuthorizationError } from '../../utils/AppError';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  /**
   * List users with filters
   */
  listUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const instituteId = req.user!.instituteId;
      const result = await this.userService.listUsers(instituteId, req.query as any);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Create new user
   */
  createUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const instituteId = req.user!.instituteId;
      const requestingUserId = req.user!.userId;

      const user = await this.userService.createUser(instituteId, req.body, requestingUserId);

      res.status(201).json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Get user by ID
   */
  getUserById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const instituteId = req.user!.instituteId;
      const requestingRole = req.user!.role as UserRole;
      const requestingUserId = req.user!.userId;

      const user = await this.userService.getUserById(id, instituteId, requestingRole, requestingUserId);

      res.status(200).json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Update user
   */
  updateUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const instituteId = req.user!.instituteId;
      const requestingRole = req.user!.role as UserRole;
      const requestingUserId = req.user!.userId;

      const user = await this.userService.updateUser(
        id,
        instituteId,
        req.body,
        requestingRole,
        requestingUserId
      );

      res.status(200).json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Delete user (soft delete)
   */
  deleteUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const instituteId = req.user!.instituteId;
      const requestingUserId = req.user!.userId;

      // Cannot delete yourself
      if (id === requestingUserId) {
        throw new AuthorizationError('Cannot delete your own account');
      }

      const result = await this.userService.deleteUser(id, instituteId);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Get students list
   */
  getStudents = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const instituteId = req.user!.instituteId;
      const { batchId } = req.query;

      const students = await this.userService.getStudents(instituteId, batchId as string);

      res.status(200).json({
        success: true,
        data: { students },
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Get teachers list
   */
  getTeachers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const instituteId = req.user!.instituteId;

      const teachers = await this.userService.getTeachers(instituteId);

      res.status(200).json({
        success: true,
        data: { teachers },
      });
    } catch (error) {
      next(error);
    }
  };
}
