import express from 'express';
const router = express.Router();
// Return leaderboard standings
router.get('/', (req, res) => {
    res.json({ leaderboard: [] });
});
export default router;
