import { Router } from 'express';
import { PropertyController } from '../controllers/property.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// Public routes
router.get('/', PropertyController.getAll);
router.get('/details/:id', PropertyController.getById); // Use details/:id to distinguish from special paths if needed, or just /:id

// Since /my-listings is a specific route, we place it BEFORE the dynamic /:id parameter route to prevent routing conflicts
router.get('/my-listings', authenticate as any, PropertyController.getMyListings as any);
router.get('/:id', PropertyController.getById);

// Protected routes
router.post('/', authenticate as any, PropertyController.create as any);
router.put('/:id', authenticate as any, PropertyController.update as any);
router.delete('/:id', authenticate as any, PropertyController.delete as any);

export default router;
