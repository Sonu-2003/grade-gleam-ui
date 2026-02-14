import { z } from 'zod';
import { UserRole } from '../../entities';

/**
 * Create user validation schema
 */
export const createUserSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(255),
    email: z.string().email(),
    role: z.enum([UserRole.STUDENT, UserRole.TEACHER]),
    batchId: z.string().uuid().optional(),
    password: z
      .string()
      .min(8)
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
        'Password must contain uppercase, lowercase, number, and special character'
      ),
  }).refine(
    (data) => {
      // If role is student, batchId is required
      if (data.role === UserRole.STUDENT) {
        return !!data.batchId;
      }
      return true;
    },
    {
      message: 'Batch ID is required for students',
      path: ['batchId'],
    }
  ),
});

/**
 * Update user validation schema
 */
export const updateUserSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(255).optional(),
    email: z.string().email().optional(),
    batchId: z.string().uuid().optional(),
    isActive: z.boolean().optional(),
  }),
});

/**
 * List users query validation schema
 */
export const listUsersQuerySchema = z.object({
  query: z.object({
    role: z.enum([UserRole.STUDENT, UserRole.TEACHER, UserRole.INSTITUTE_ADMIN]).optional(),
    batchId: z.string().uuid().optional(),
    isActive: z.string().transform((val) => val === 'true').optional(),
    search: z.string().optional(),
    page: z.string().transform(Number).default('1'),
    limit: z.string().transform(Number).default('20'),
  }),
});

/**
 * User ID param validation
 */
export const userIdParamSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
});
