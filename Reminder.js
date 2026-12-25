import mongoose from 'mongoose';

const reminderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: { type: String, enum: ['workout', 'meal', 'hydration', 'goal'], required: true },
    title: { type: String, required: true },
    timeHHMM: { type: String, required: true }, // e.g. "07:30"
    daysOfWeek: [{ type: Number, min: 0, max: 6 }],
    enabled: { type: Boolean, default: true },
    lastTriggeredDate: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Reminder', reminderSchema);