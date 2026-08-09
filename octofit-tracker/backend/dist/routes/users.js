import express from 'express';
const router = express.Router();
// List users
router.get('/', (req, res) => {
    res.json({ users: [] });
});
// Create user
router.post('/', (req, res) => {
    // TODO: implement create
    res.status(201).json({ message: 'User created', user: req.body });
});
// Get user by id
router.get('/:id', (req, res) => {
    res.json({ user: { id: req.params.id } });
});
// Update user
router.put('/:id', (req, res) => {
    res.json({ message: 'User updated', id: req.params.id, updates: req.body });
});
// Delete user
router.delete('/:id', (req, res) => {
    res.status(204).send();
});
export default router;
