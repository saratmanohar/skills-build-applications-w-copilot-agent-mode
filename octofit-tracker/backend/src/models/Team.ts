import mongoose from 'mongoose';

export interface ITeam extends mongoose.Document {
  name: string;
  description: string;
  members: mongoose.Types.ObjectId[];
  createdAt: Date;
}

const teamSchema = new mongoose.Schema<ITeam>(
  {
    name: { type: String, required: true },
    description: { type: String, default: '' },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    createdAt: { type: Date, default: () => new Date() },
  },
  { timestamps: true }
);

const Team = mongoose.model<ITeam>('Team', teamSchema);
export default Team;
