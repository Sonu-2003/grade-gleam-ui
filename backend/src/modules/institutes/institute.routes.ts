import { Router } from 'express';
import { InstituteController } from './institute.controller';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import { UserRole } from '../../entities';

const router = Router();
const instituteController = new InstituteController();

// All routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/v1/institutes
 * @desc    Get institute details
 * @access  All authenticated users
 */
router.get('/', instituteController.getInstitute);

/**
 * @route   PATCH /api/v1/institutes
 * @desc    Update institute details
 * @access  Admins only
 */
router.patch(
  '/',
  authorize(UserRole.INSTITUTE_ADMIN),
  instituteController.updateInstitute
);

/**
 * @route   GET /api/v1/institutes/stats
 * @desc    Get institute statistics
 * @access  Admins only
 */
router.get(
  '/stats',
  authorize(UserRole.INSTITUTE_ADMIN),
  instituteController.getStats
);

export default router;
