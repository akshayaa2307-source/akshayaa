import { Router } from 'express';
import { adminController } from '../controllers/AdminController';
import { authenticate, requireAdmin } from '../middleware/AuthMiddleware';

const router = Router();

router.use(authenticate, requireAdmin);

router.get('/analytics', adminController.getAnalytics.bind(adminController));
router.get('/users', adminController.getUsers.bind(adminController));
router.get('/usage', adminController.getUsage.bind(adminController));

export default router;
