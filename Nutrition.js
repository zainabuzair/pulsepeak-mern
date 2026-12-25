import mongoose from 'mongoose';

const nutritionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    mealType: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snacks'], required: true },
    foodItem: { type: String, required: true },
    quantity: { type: String, required: true },
    calories: { type: Number, required: true, min: 0 },
    proteinGrams: { type: Number, default: 0 },
    carbsGrams: { type: Number, default: 0 },
    fatGrams: { type: Number, default: 0 },
    loggedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model('Nutrition', nutritionSchema);