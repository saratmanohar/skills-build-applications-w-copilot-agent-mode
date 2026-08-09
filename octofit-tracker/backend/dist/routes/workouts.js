import express from 'express';
const router = express.Router();
router.get('/', (req, res) => {
    res.json({ workouts: [] });
});
router.post('/', (req, res) => {
    res.status(201).json({ message: 'Workout created', workout: req.body });
});
router.get('/:id', (req, res) => {
    res.json({ workout: { id: req.params.id } });
});
export default router;
