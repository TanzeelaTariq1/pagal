import express from 'express';
import { 
  getCart, syncCart, 
  getWishlist, syncWishlist, 
  getReviews, createReview,
  getSetting, updateSetting,
  contact 
} from '../controllers/userFeaturesController';
import { authenticate, isAdmin } from '../middleware/auth';

const router = express.Router();

// Cart
router.get('/cart', authenticate, getCart);
router.post('/cart', authenticate, syncCart);

// Wishlist
router.get('/wishlist', authenticate, getWishlist);
router.post('/wishlist', authenticate, syncWishlist);

// Reviews
router.get('/reviews/:productId', getReviews);
router.post('/reviews', authenticate, createReview);

// Settings
router.get('/settings/:key', getSetting);
router.post('/settings/:key', authenticate, isAdmin, updateSetting);

// Contact
router.post('/contact', contact);

export default router;

