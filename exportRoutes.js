import express from 'express';
import PDFDocument from 'pdfkit';
import Workout from '../models/Workout.js';
import Nutrition from '../models/Nutrition.js';
import Progress from '../models/Progress.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/csv', protect, async (req, res) => {
  const [workouts, meals, progress] = await Promise.all([
    Workout.find({ userId: req.user._id }).lean(),
    Nutrition.find({ userId: req.user._id }).lean(),
    Progress.find({ userId: req.user._id }).lean(),
  ]);

  const rows = [
    ['Section', 'Date', 'Title/Item', 'Metric1', 'Metric2'],
    ...workouts.map((w) => ['Workout', w.performedAt?.toISOString(), w.title, w.category, `${w.durationMinutes} min`]),
    ...meals.map((m) => ['Nutrition', m.loggedAt?.toISOString(), m.foodItem, `${m.calories} kcal`, `${m.proteinGrams}g P`]),
    ...progress.map((p) => ['Progress', p.recordedAt?.toISOString(), 'Weight Check', `${p.weight}`, p.personalRecordLift]),
  ];

  const csv = rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="pulsepeak-report.csv"');
  res.send(csv);
});

router.get('/pdf', protect, async (req, res) => {
  const [workouts, meals] = await Promise.all([
    Workout.find({ userId: req.user._id }).sort({ performedAt: -1 }).limit(20).lean(),
    Nutrition.find({ userId: req.user._id }).sort({ loggedAt: -1 }).limit(20).lean(),
  ]);

  const doc = new PDFDocument({ margin: 40 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="pulsepeak-report.pdf"');
  doc.pipe(res);

  doc.fontSize(20).text(`PulsePeak Fitness Report — ${req.user.name}`);
  doc.moveDown();
  doc.fontSize(14).text('Recent Workouts');
  workouts.forEach((w) => doc.fontSize(10).text(`• ${w.title} (${w.category}) — ${w.durationMinutes} min`));
  doc.moveDown();
  doc.fontSize(14).text('Recent Nutrition Logs');
  meals.forEach((m) => doc.fontSize(10).text(`• [${m.mealType}] ${m.foodItem} — ${m.calories} kcal (${m.proteinGrams}g protein)`));
  doc.end();
});

export default router;