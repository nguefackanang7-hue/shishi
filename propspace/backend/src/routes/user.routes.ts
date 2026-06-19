import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// Protect all user routes using the authenticate middleware
router.use(authenticate as any);

router.get('/profile', UserController.getProfile as any);
router.put('/profile', UserController.updateProfile as any);
router.put('/password', UserController.updatePassword as any);

export default router;
