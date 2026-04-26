import { Router } from 'express';
import Warranty from '../models/Warranty';
import { authMiddleware, adminMiddleware } from '../middleware/auth';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const warranties = await Warranty.find().sort({ createdAt: -1 });
    res.json(warranties);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const warranty = await Warranty.create({ ...req.body, status: 'open', createdAt: new Date(), updatedAt: new Date() });
    res.status(201).json(warranty);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const warranty = await Warranty.findByIdAndUpdate(req.params.id, { ...req.body, updatedAt: new Date() }, { new: true });
    if (!warranty) return res.status(404).json({ error: 'Warranty not found' });
    res.json(warranty);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

