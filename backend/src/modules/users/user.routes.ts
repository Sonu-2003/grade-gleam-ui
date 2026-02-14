import { Router } from 'express';
import { UserController } from './user.controller';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import { validate } from '../../middleware/validation.middleware';
import { UserRole } from '../../entities';
import {
  createUserSchema,
  updateUserSchema,
  listUsersQuerySchema,
  userIdParamSchema,
} from './user.validation';

const router = Router();
const userController = new UserController();

// All routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/v1/users
 * @desc    List users with filters
 * @access  Teachers and Admins
 */
router.get(
  '/',
  authorize(UserRole.TEACHER, UserRole.INSTITUTE_ADMIN),
  validate(listUsersQuerySchema),
  userController.listUsers
);

/**
 * @route   POST /api/v1/users
 * @desc    Create new user
 * @access  Admins only
 */
router.post(
  '/',
  authorize(UserRole.INSTITUTE_ADMIN),
  validate(createUserSchema),
  userController.createUser
);

/**
 * @route   GET /api/v1/users/students
 * @desc    Get students list
 * @access  Teachers and Admins
 */
router.get(
  '/students',
  authorize(UserRole.TEACHER, UserRole.INSTITUTE_ADMIN),
  userController.getStudents
);

/**
 * @route   GET /api/v1/users/teachers
 * @desc    Get teachers list
 * @access  Admins only
 */
router.get(
  '/teachers',
  authorize(UserRole.INSTITUTE_ADMIN),
  userController.getTeachers
);

/**
 * @route   GET /api/v1/users/:id
 * @desc    Get user by ID
 * @access  Teachers/Admins (anyone), Students (self only)
 */
router.get(
  '/:id',
  validate(userIdParamSchema),
  userController.getUserById
);

/**
 * @route   PATCH /api/v1/users/:id
 * @desc    Update user
 * @access  Admins (anyone), Users (self only, limited fields)
 */
router.patch(
  '/:id',
  validate(userIdParamSchema),
  validate(updateUserSchema),
  userController.updateUser
);

/**
 * @route   DELETE /api/v1/users/:id
 * @desc    Delete user (soft delete)
 * @access  Admins only
 */
router.delete(
  '/:id',
  authorize(UserRole.INSTITUTE_ADMIN),
  validate(userIdParamSchema),
  userController.deleteUser
);

export default router;
