import mongoose from 'mongoose';

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sets: { type: Number, required: true, min: 1 },
  reps: { type: Number, required: true, min: 1 },
  weight: { type: Number, default: 0 },
  notes: { type: String, default: '' },
});

const workoutSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    category: { type: String, enum: ['strength', 'cardio', 'mobility', 'hiit'], default: 'strength' },
    tags: [{ type: String, trim: true }],
    exercises: [exerciseSchema],
    durationMinutes: { type: Number, default: 45 },
    completed: { type: Boolean, default: true },
    performedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model('Workout', workoutSchema);