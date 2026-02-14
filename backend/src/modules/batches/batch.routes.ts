import { Router } from 'express';
import { BatchController } from './batch.controller';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import { UserRole } from '../../entities';

const router = Router();
const batchController = new BatchController();

// All routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/v1/batches
 * @desc    List all batches
 * @access  Teachers and Admins
 */
router.get(
  '/',
  authorize(UserRole.TEACHER, UserRole.INSTITUTE_ADMIN),
  batchController.listBatches
);

/**
 * @route   POST /api/v1/batches
 * @desc    Create new batch
 * @access  Teachers and Admins
 */
router.post(
  '/',
  authorize(UserRole.TEACHER, UserRole.INSTITUTE_ADMIN),
  batchController.createBatch
);

/**
 * @route   GET /api/v1/batches/:id
 * @desc    Get batch details with students
 * @access  Teachers and Admins
 */
router.get(
  '/:id',
  authorize(UserRole.TEACHER, UserRole.INSTITUTE_ADMIN),
  batchController.getBatchById
);

/**
 * @route   PATCH /api/v1/batches/:id
 * @desc    Update batch
 * @access  Teachers and Admins
 */
router.patch(
  '/:id',
  authorize(UserRole.TEACHER, UserRole.INSTITUTE_ADMIN),
  batchController.updateBatch
);

/**
 * @route   DELETE /api/v1/batches/:id
 * @desc    Delete batch
 * @access  Admins only
 */
router.delete(
  '/:id',
  authorize(UserRole.INSTITUTE_ADMIN),
  batchController.deleteBatch
);

/**
 * @route   POST /api/v1/batches/:id/students
 * @desc    Add student to batch
 * @access  Teachers and Admins
 */
router.post(
  '/:id/students',
  authorize(UserRole.TEACHER, UserRole.INSTITUTE_ADMIN),
  batchController.addStudent
);

/**
 * @route   DELETE /api/v1/batches/:id/students/:studentId
 * @desc    Remove student from batch
 * @access  Teachers and Admins
 */
router.delete(
  '/:id/students/:studentId',
  authorize(UserRole.TEACHER, UserRole.INSTITUTE_ADMIN),
  batchController.removeStudent
);

export default router;
