import express from 'express';
import Activity from '../models/Activity.js';
import User from '../models/User.js';
import Workout from '../models/Workout.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const activities = await Activity.find()
    .populate('user', 'name email')
    .populate('workout', 'title category');
  res.json({ activities });
});

router.post('/', async (req, res) => {
  const activity = await Activity.create(req.body);
  const populated = await Activity.findById(activity.id)
    .populate('user', 'name email')
    .populate('workout', 'title category');
  res.status(201).json({ message: 'Activity recorded', activity: populated });
});

router.get('/:id', async (req, res) => {
  const activity = await Activity.findById(req.params.id)
    .populate('user', 'name email')
    .populate('workout', 'title category');
  if (!activity) {
    return res.status(404).json({ message: 'Activity not found' });
  }
  res.json({ activity });
});

export default router;
