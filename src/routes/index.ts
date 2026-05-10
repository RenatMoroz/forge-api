import { Router } from 'express';
import authRouter from './auth.js';
import habitRouter from './habit.js';
import progressRouter from './progress.js';

const router = Router();

router.use('/auth', authRouter);
router.use('/habits', habitRouter);
router.use('/progress', progressRouter);

export default router;
