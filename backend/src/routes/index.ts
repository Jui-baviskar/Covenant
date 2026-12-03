import { Router } from 'express';
import healthRoutes from './health.routes.js';
import inquiryRoutes from './inquiry.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/inquiries', inquiryRoutes);

export default router;
