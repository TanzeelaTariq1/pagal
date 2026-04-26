import mongoose from 'mongoose';

const transform = (doc: any, ret: any) => {
  ret.id = ret._id;
  delete ret._id;
  delete ret.__v;
};

const WarrantySchema = new mongoose.Schema({
  userId: { type: String, required: true },
  userEmail: { type: String, required: true },
  serialNumber: { type: String, required: true },
  purchaseManifestId: { type: String, required: true },
  status: { type: String, default: 'pending', enum: ['pending', 'approved', 'rejected'] },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

WarrantySchema.set('toJSON', { transform });

export const Warranty = mongoose.model("Warranty", WarrantySchema);

