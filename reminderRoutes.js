import express from 'express';
import Reminder from '../models/Reminder.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);

router.get('/', async (req, res) => {
  const reminders = await Reminder.find({ userId: req.user._id }).sort({ timeHHMM: 1 });
  res.json(reminders);
});

router.post('/', async (req, res) => {
  const reminder = await Reminder.create({ ...req.body, userId: req.user._id });
  res.status(201).json(reminder);
});

router.patch('/:id/toggle', async (req, res) => {
  const reminder = await Reminder.findOne({ _id: req.params.id, userId: req.user._id });
  if (!reminder) return res.status(404).json({ message: 'Reminder not found' });
  reminder.enabled = !reminder.enabled;
  await reminder.save();
  res.json(reminder);
});

router.delete('/:id', async (req, res) => {
  const deleted = await Reminder.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!deleted) return res.status(404).json({ message: 'Reminder not found' });
  res.json({ deleted: true });
});

export default router;