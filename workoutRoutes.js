import express from 'express';
import Workout from '../models/Workout.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);

router.get('/', async (req, res) => {
  const { q, category, tag } = req.query;
  const filter = { userId: req.user._id };
  if (category && category !== 'all') filter.category = category;
  if (tag) filter.tags = tag;
  if (q) {
    filter.$or = [
      { title: { $regex: q, $options: 'i' } },
      { 'exercises.name': { $regex: q, $options: 'i' } },
    ];
  }
  const workouts = await Workout.find(filter).sort({ performedAt: -1 });
  res.json(workouts);
});

router.post('/', async (req, res) => {
  const workout = await Workout.create({ ...req.body, userId: req.user._id });
  const io = req.app.get('io');
  io?.to(`user:${req.user._id}`).emit('activity:notification', {
    type: 'workout_created',
    message: `Logged workout: ${workout.title}`,
  });
  io?.to('admins').emit('admin:activity_logged', { userId: req.user._id, kind: 'workout' });
  res.status(201).json(workout);
});

router.put('/:id', async (req, res) => {
  const workout = await Workout.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!workout) return res.status(404).json({ message: 'Workout not found' });
  res.json(workout);
});

router.delete('/:id', async (req, res) => {
  const deleted = await Workout.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!deleted) return res.status(404).json({ message: 'Workout not found' });
  res.json({ deleted: true });
});

export default router;