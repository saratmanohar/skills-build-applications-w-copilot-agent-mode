import express from 'express';
import Workout from '../models/Workout.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const workouts = await Workout.find().sort({ title: 1 });
  res.json({ workouts });
});

router.post('/', async (req, res) => {
  const workout = await Workout.create(req.body);
  res.status(201).json({ message: 'Workout created', workout });
});

router.get('/:id', async (req, res) => {
  const workout = await Workout.findById(req.params.id);
  if (!workout) {
    return res.status(404).json({ message: 'Workout not found' });
  }
  res.json({ workout });
});

export default router;
