import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    weight: { type: Number, required: true },
    waistCm: { type: Number },
    chestCm: { type: Number },
    runTimeMinutes: { type: Number },
    personalRecordLift: { type: String, default: '' },
    recordedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model('Progress', progressSchema);