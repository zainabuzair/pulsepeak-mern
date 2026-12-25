import express from 'express';
import SupportTicket from '../models/SupportTicket.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, async (req, res) => {
  const ticket = await SupportTicket.create({ ...req.body, userId: req.user._id });
  res.status(201).json(ticket);
});

router.get('/mine', protect, async (req, res) => {
  const tickets = await SupportTicket.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json(tickets);
});

router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  const ticket = await SupportTicket.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(ticket);
});

export default router;