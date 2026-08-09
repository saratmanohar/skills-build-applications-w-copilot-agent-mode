import express from 'express';
import LeaderboardEntry from '../models/LeaderboardEntry.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const leaderboard = await LeaderboardEntry.find()
    .sort({ rank: 1, points: -1 })
    .populate('user', 'name email role');
  res.json({ leaderboard });
});

export default router;
