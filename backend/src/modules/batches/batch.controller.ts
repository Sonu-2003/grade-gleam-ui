import { Request, Response, NextFunction } from 'express';
import { BatchService } from './batch.service';

export class BatchController {
  private batchService: BatchService;

  constructor() {
    this.batchService = new BatchService();
  }

  /**
   * List all batches
   */
  listBatches = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const instituteId = req.user!.instituteId;
      const batches = await this.batchService.listBatches(instituteId);

      res.status(200).json({
        success: true,
        data: { batches },
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Create new batch
   */
  createBatch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const instituteId = req.user!.instituteId;
      const batch = await this.batchService.createBatch(instituteId, req.body);

      res.status(201).json({
        success: true,
        data: { batch },
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Get batch by ID
   */
  getBatchById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const instituteId = req.user!.instituteId;

      const batch = await this.batchService.getBatchById(id, instituteId);

      res.status(200).json({
        success: true,
        data: { batch },
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Update batch
   */
  updateBatch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const instituteId = req.user!.instituteId;

      const batch = await this.batchService.updateBatch(id, instituteId, req.body);

      res.status(200).json({
        success: true,
        data: { batch },
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Delete batch
   */
  deleteBatch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const instituteId = req.user!.instituteId;

      const result = await this.batchService.deleteBatch(id, instituteId);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Add student to batch
   */
  addStudent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { studentId } = req.body;
      const instituteId = req.user!.instituteId;

      const result = await this.batchService.addStudentToBatch(id, studentId, instituteId);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Remove student from batch
   */
  removeStudent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id, studentId } = req.params;
      const instituteId = req.user!.instituteId;

      const result = await this.batchService.removeStudentFromBatch(id, studentId, instituteId);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      next(error);
    }
  };
}
