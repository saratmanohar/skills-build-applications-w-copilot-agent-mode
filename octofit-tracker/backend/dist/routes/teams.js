import express from 'express';
const router = express.Router();
router.get('/', (req, res) => {
    res.json({ teams: [] });
});
router.post('/', (req, res) => {
    res.status(201).json({ message: 'Team created', team: req.body });
});
router.get('/:id', (req, res) => {
    res.json({ team: { id: req.params.id } });
});
router.put('/:id', (req, res) => {
    res.json({ message: 'Team updated', id: req.params.id, updates: req.body });
});
router.delete('/:id', (req, res) => {
    res.status(204).send();
});
export default router;
