import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

router.post('/register', async (req, res) => {
  try {
    const { username, name, email, password, avatarUrl, gdprConsent } = req.body;
    if (!gdprConsent) {
      return res.status(400).json({ message: 'Data privacy consent is required.' });
    }
    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) {
      return res.status(409).json({ message: 'Email or username already in use.' });
    }

    const user = await User.create({
      username,
      name,
      email,
      password,
      avatarUrl: avatarUrl || '',
      preferences: { gdprConsent: true },
    });

    const io = req.app.get('io');
    io?.to('admins').emit('admin:user_registered', {
      userId: user._id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt,
    });

    const token = signToken(user);
    res.status(201).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        name: user.name,
        email: user.email,
        avatarUrl: user.avatarUrl,
        role: user.role,
        preferences: user.preferences,
      },
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }
  user.lastActiveAt = new Date();
  await user.save();

  const token = signToken(user);
  res.json({
    token,
    user: {
      id: user._id,
      username: user.username,
      name: user.name,
      email: user.email,
      avatarUrl: user.avatarUrl,
      role: user.role,
      preferences: user.preferences,
    },
  });
});

router.get('/me', protect, async (req, res) => {
  res.json({ user: req.user });
});

router.put('/profile', protect, async (req, res) => {
  const { name, avatarUrl, preferences } = req.body;
  const updated = await User.findByIdAndUpdate(
    req.user._id,
    {
      ...(name !== undefined && { name }),
      ...(avatarUrl !== undefined && { avatarUrl }),
      ...(preferences !== undefined && { preferences }),
      lastActiveAt: new Date(),
    },
    { new: true, runValidators: true }
  );
  res.json({ user: updated });
});

export default router;