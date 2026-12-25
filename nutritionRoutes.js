import express from 'express';
import Nutrition from '../models/Nutrition.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);

router.get('/', async (req, res) => {
  const { q, mealType } = req.query;
  const filter = { userId: req.user._id };
  if (mealType && mealType !== 'all') filter.mealType = mealType;
  if (q) filter.foodItem = { $regex: q, $options: 'i' };
  const logs = await Nutrition.find(filter).sort({ loggedAt: -1 });
  res.json(logs);
});

router.post('/', async (req, res) => {
  const log = await Nutrition.create({ ...req.body, userId: req.user._id });
  const io = req.app.get('io');
  io?.to('admins').emit('admin:activity_logged', { userId: req.user._id, kind: 'nutrition' });
  res.status(201).json(log);
});

router.delete('/:id', async (req, res) => {
  const deleted = await Nutrition.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!deleted) return res.status(404).json({ message: 'Meal log not found' });
  res.json({ deleted: true });
});

export default router;