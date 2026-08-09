import express from 'express';
import Team from '../models/Team.js';
import User from '../models/User.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const teams = await Team.find().populate('members', 'name email role');
  res.json({ teams });
});

router.post('/', async (req, res) => {
  const team = await Team.create(req.body);
  res.status(201).json({ message: 'Team created', team });
});

router.get('/:id', async (req, res) => {
  const team = await Team.findById(req.params.id).populate('members', 'name email role');
  if (!team) {
    return res.status(404).json({ message: 'Team not found' });
  }
  res.json({ team });
});

router.put('/:id', async (req, res) => {
  const team = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('members', 'name email role');
  if (!team) {
    return res.status(404).json({ message: 'Team not found' });
  }
  res.json({ message: 'Team updated', team });
});

router.delete('/:id', async (req, res) => {
  await Team.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

export default router;
