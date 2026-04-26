import mongoose, { Schema } from 'mongoose';

const WarrantySchema = new Schema({
  productName: { type: String, required: true },
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  issue: { type: String, required: true },
  status: { type: String, enum: ['open', 'in-progress', 'resolved', 'rejected'], default: 'open' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Warranty || mongoose.model('Warranty', WarrantySchema);

