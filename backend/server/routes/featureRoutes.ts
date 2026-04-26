import { Router } from 'express';
import Review from '../models/Review';
import Setting from '../models/Setting';
import Category from '../models/Category';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// Categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Settings
router.get('/settings/:key', async (req, res) => {
  try {
    const setting = await Setting.findOne({ key: req.params.key });
    if (!setting) return res.status(404).json({ error: 'Setting not found' });
    res.json(setting.value);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/settings/:key', authMiddleware, async (req, res) => {
  try {
    const setting = await Setting.findOneAndUpdate(
      { key: req.params.key },
      { value: req.body, updatedAt: new Date() },
      { upsert: true, new: true }
    );
    res.json(setting.value);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Reviews
router.get('/reviews/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/reviews', authMiddleware, async (req, res) => {
  try {
    const review = await Review.create({ ...req.body, createdAt: new Date() });
    res.status(201).json(review);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Cart (sessionless, just echoes back for now)
router.get('/cart', authMiddleware, async (req, res) => {
  try {
    res.json({ items: [] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/cart', authMiddleware, async (req, res) => {
  try {
    res.json({ items: req.body.items || [] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Wishlist (sessionless, just echoes back for now)
router.get('/wishlist', authMiddleware, async (req, res) => {
  try {
    res.json({ products: [] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/wishlist', authMiddleware, async (req, res) => {
  try {
    res.json({ products: req.body.products || [] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

