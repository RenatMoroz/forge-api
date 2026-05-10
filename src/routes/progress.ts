import { Router } from 'express';
import * as progressControllers from '../controllers/progress.js';
import { authenticate } from '../middlewares/authenticate.js';

const router = Router();

router.get('/', authenticate, progressControllers.getProgress);
router.get('/:id', authenticate, progressControllers.getProgressId);
router.post('/', authenticate, progressControllers.createProgress);
router.patch('/:id', authenticate, progressControllers.updateProgress);
router.delete('/:id', authenticate, progressControllers.deleteProgress);

export default router;
