import express from 'express';
const router = express.Router();
router.get('/', (req, res) => {
    res.json({ activities: [] });
});
router.post('/', (req, res) => {
    res.status(201).json({ message: 'Activity recorded', activity: req.body });
});
router.get('/:id', (req, res) => {
    res.json({ activity: { id: req.params.id } });
});
export default router;
