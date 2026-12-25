import express from 'express';
import User from '../models/User.js';
import Workout from '../models/Workout.js';
import Nutrition from '../models/Nutrition.js';
import Progress from '../models/Progress.js';
import SupportTicket from '../models/SupportTicket.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();
router.use(protect, adminOnly);

router.get('/overview', async (req, res) => {
  const [totalUsers, users, workoutCount, nutritionCount, tickets] = await Promise.all([
    User.countDocuments({ role: 'user' }),
    User.find({ role: 'user' })
      .select('username name email preferences.units createdAt lastActiveAt')
      .sort({ createdAt: -1 })
      .limit(100),
    Workout.countDocuments(),
    Nutrition.countDocuments(),
    SupportTicket.find().populate('userId', 'username email').sort({ createdAt: -1 }).limit(50),
  ]);

  const enrichedUsers = await Promise.all(
    users.map(async (u) => {
      const [workouts, meals, latestProgress] = await Promise.all([
        Workout.countDocuments({ userId: u._id }),
        Nutrition.countDocuments({ userId: u._id }),
        Progress.findOne({ userId: u._id }).sort({ recordedAt: -1 }),
      ]);
      return {
        ...u.toObject(),
        stats: { workouts, meals, latestWeight: latestProgress?.weight ?? null },
      };
    })
  );

  res.json({
    metrics: { totalUsers, workoutCount, nutritionCount, openTickets: tickets.length },
    users: enrichedUsers,
    tickets,
  });
});

export default router;