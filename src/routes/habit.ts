import { Router } from 'express';
import * as habitControllers from '../controllers/habit.js';
import { authenticate } from '../middlewares/authenticate.js';

const router = Router();

router.get('/', authenticate, habitControllers.getHabits);
router.get('/:id', authenticate, habitControllers.getHabitID);
router.post('/', authenticate, habitControllers.createHabit);
router.patch('/:id', authenticate, habitControllers.updateHabit);
router.delete('/:id', authenticate, habitControllers.deleteHabit);

export default router;
