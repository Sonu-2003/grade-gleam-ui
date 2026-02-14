import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, JWTPayload } from '../utils/jwt';
import { AuthenticationError, AuthorizationError } from '../utils/AppError';
import { UserRole } from '../entities';

// Extend Express Request to include user
declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload;
      instituteId?: string;
    }
  }
}

/**
 * Authenticate middleware - verify JWT token
 */
export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthenticationError('Access token required');
    }

    const token = authHeader.split(' ')[1];

    // Verify token
    const payload = verifyAccessToken(token);

    // Attach user to request
    req.user = payload;
    req.instituteId = payload.instituteId;

    next();
  } catch (error: any) {
    if (error.message.includes('expired')) {
      next(new AuthenticationError('Token expired'));
    } else if (error instanceof AuthenticationError) {
      next(error);
    } else {
      next(new AuthenticationError('Invalid token'));
    }
  }
};

/**
 * Authorize middleware - check user role
 */
export const authorize = (...allowedRoles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new AuthenticationError('Not authenticated'));
    }

    if (!allowedRoles.includes(req.user.role as UserRole)) {
      return next(
        new AuthorizationError('Insufficient permissions for this action')
      );
    }

    next();
  };
};

/**
 * Optional authentication - attach user if token provided, but don't fail
 */
export const optionalAuthenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const payload = verifyAccessToken(token);
      req.user = payload;
      req.instituteId = payload.instituteId;
    }

    next();
  } catch (error) {
    // Don't fail, just continue without user
    next();
  }
};
