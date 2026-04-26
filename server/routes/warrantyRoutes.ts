import express from 'express';
import { submitWarranty, getWarranties, updateWarranty } from '../controllers/warrantyController';
import { authenticate, isAdmin } from '../middleware/auth';

const router = express.Router();

router.get('/', authenticate, getWarranties);
router.post('/', authenticate, submitWarranty);
router.put('/:id', authenticate, isAdmin, updateWarranty);

export default router;

