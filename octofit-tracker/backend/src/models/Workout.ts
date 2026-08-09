import mongoose from 'mongoose';

interface IExercise {
  name: string;
  sets: string;
  notes?: string;
}

export interface IWorkout extends mongoose.Document {
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMinutes: number;
  category: string;
  exercises: IExercise[];
}

const exerciseSchema = new mongoose.Schema<IExercise>(
  {
    name: { type: String, required: true },
    sets: { type: String, required: true },
    notes: { type: String },
  },
  { _id: false }
);

const workoutSchema = new mongoose.Schema<IWorkout>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
    durationMinutes: { type: Number, required: true },
    category: { type: String, required: true },
    exercises: { type: [exerciseSchema], default: [] },
  },
  { timestamps: true }
);

const Workout = mongoose.model<IWorkout>('Workout', workoutSchema);
export default Workout;
