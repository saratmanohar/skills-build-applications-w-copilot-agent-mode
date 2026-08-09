import mongoose from 'mongoose';

export interface IActivity extends mongoose.Document {
  user: mongoose.Types.ObjectId;
  workout: mongoose.Types.ObjectId;
  date: Date;
  durationMinutes: number;
  caloriesBurned: number;
  distanceKm: number;
  notes: string;
}

const activitySchema = new mongoose.Schema<IActivity>(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    workout: { type: mongoose.Schema.Types.ObjectId, ref: 'Workout', required: true },
    date: { type: Date, required: true },
    durationMinutes: { type: Number, required: true },
    caloriesBurned: { type: Number, required: true },
    distanceKm: { type: Number, default: 0 },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

const Activity = mongoose.model<IActivity>('Activity', activitySchema);
export default Activity;
