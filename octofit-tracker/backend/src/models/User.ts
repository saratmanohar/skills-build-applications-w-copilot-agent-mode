import mongoose from 'mongoose';

export interface IUser extends mongoose.Document {
  name: string;
  email: string;
  role: 'athlete' | 'coach' | 'admin';
  bio: string;
  joinedAt: Date;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, required: true, enum: ['athlete', 'coach', 'admin'], default: 'athlete' },
    bio: { type: String, default: '' },
    joinedAt: { type: Date, default: () => new Date() },
  },
  { timestamps: true }
);

const User = mongoose.model<IUser>('User', userSchema);
export default User;
