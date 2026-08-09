import mongoose from 'mongoose';

export interface ILeaderboardEntry extends mongoose.Document {
  user: mongoose.Types.ObjectId;
  points: number;
  rank: number;
  totalWorkouts: number;
  monthlyPoints: number;
}

const leaderboardEntrySchema = new mongoose.Schema<ILeaderboardEntry>(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    points: { type: Number, default: 0 },
    rank: { type: Number, default: 0 },
    totalWorkouts: { type: Number, default: 0 },
    monthlyPoints: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const LeaderboardEntry = mongoose.model<ILeaderboardEntry>('LeaderboardEntry', leaderboardEntrySchema);
export default LeaderboardEntry;
