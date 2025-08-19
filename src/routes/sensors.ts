import express, { Request, Response } from 'express';

const router = express.Router();

// GET /api/sensors
router.get('/', (req: Request, res: Response) => {
  // TODO: Implement get all sensors logic
  res.json({ message: 'Get sensors endpoint - not implemented yet' });
});

// POST /api/sensors
router.post('/', (req: Request, res: Response) => {
  // TODO: Implement create sensor reading logic
  res.json({ message: 'Create sensor reading endpoint - not implemented yet' });
});

// GET /api/sensors/:packageId
router.get('/:packageId', (req: Request, res: Response) => {
  // TODO: Implement get sensor readings for package logic
  res.json({ message: `Get sensor readings for package ${req.params.packageId} endpoint - not implemented yet` });
});

export default router;
