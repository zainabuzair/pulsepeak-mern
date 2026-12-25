import 'dotenv/config';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Workout from './models/Workout.js';
import Nutrition from './models/Nutrition.js';
import Progress from './models/Progress.js';
import Reminder from './models/Reminder.js';

await connectDB();

await Promise.all([
  User.deleteMany({}),
  Workout.deleteMany({}),
  Nutrition.deleteMany({}),
  Progress.deleteMany({}),
  Reminder.deleteMany({}),
]);

const admin = await User.create({
  username: 'admin',
  name: 'System Admin',
  email: 'admin@pulsepeak.app',
  password: 'AdminPassword123!',
  role: 'admin',
});

const athlete = await User.create({
  username: 'alex_lifts',
  name: 'Alex Rivera',
  email: 'alex@pulsepeak.app',
  password: 'UserPassword123!',
  role: 'user',
});

await Workout.create({
  userId: athlete._id,
  title: 'Upper Body Strength',
  category: 'strength',
  tags: ['push', 'hypertrophy'],
  durationMinutes: 55,
  exercises: [{ name: 'Barbell Bench Press', sets: 4, reps: 8, weight: 70, notes: '2s pause' }],
});

await Nutrition.create({
  userId: athlete._id,
  mealType: 'lunch',
  foodItem: 'Grilled Salmon & Quinoa Bowl',
  quantity: '1 bowl (450g)',
  calories: 620,
  proteinGrams: 46,
  carbsGrams: 54,
  fatGrams: 22,
});

await Progress.create([
  { userId: athlete._id, weight: 76.4, waistCm: 82, runTimeMinutes: 26.5, personalRecordLift: 'Bench 70kg' },
  { userId: athlete._id, weight: 75.8, waistCm: 81, runTimeMinutes: 25.8, personalRecordLift: 'Bench 72.5kg' },
]);

await Reminder.create([
  { userId: athlete._id, type: 'workout', title: 'Strength Session', timeHHMM: '17:30', daysOfWeek: [1, 3, 5] },
  { userId: athlete._id, type: 'meal', title: 'High-Protein Dinner', timeHHMM: '20:00', daysOfWeek: [0, 1, 2, 3, 4, 5, 6] },
]);

console.log('Seeded admin:', admin.email, 'and athlete:', athlete.email);
process.exit(0);