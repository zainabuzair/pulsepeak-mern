import express from 'express';
import Progress from '../models/Progress.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);

router.get('/', async (req, res) => {
  const entries = await Progress.find({ userId: req.user._id }).sort({ recordedAt: 1 });
  res.json(entries);
});

router.post('/', async (req, res) => {
  const entry = await Progress.create({ ...req.body, userId: req.user._id });
  res.status(201).json(entry);
});

export default router;