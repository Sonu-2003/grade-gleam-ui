import { Request, Response, NextFunction } from 'express';
import { InstituteService } from './institute.service';

export class InstituteController {
  private instituteService: InstituteService;

  constructor() {
    this.instituteService = new InstituteService();
  }

  /**
   * Get institute details
   */
  getInstitute = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const instituteId = req.user!.instituteId;
      const institute = await this.instituteService.getInstitute(instituteId);

      res.status(200).json({
        success: true,
        data: { institute },
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Update institute details
   */
  updateInstitute = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const instituteId = req.user!.instituteId;
      const institute = await this.instituteService.updateInstitute(instituteId, req.body);

      res.status(200).json({
        success: true,
        data: { institute },
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Get institute statistics
   */
  getStats = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const instituteId = req.user!.instituteId;
      const stats = await this.instituteService.getInstituteStats(instituteId);

      res.status(200).json({
        success: true,
        data: stats,
      });
    } catch (error) {
      next(error);
    }
  };
}
