import mongoose from 'mongoose';

const transform = (doc: any, ret: any) => {
  ret.id = ret._id;
  delete ret._id;
  delete ret.__v;
};

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  category: { type: String, required: true },
  imageURL: { type: String, required: true },
  stock: { type: Number, required: true },
  ageGroup: { type: String, enum: ["Essential", "Professional", "Enterprise", "Extreme"] },
  isFeatured: Boolean,
  createdAt: { type: Date, default: Date.now }
});

ProductSchema.set('toJSON', { transform });

export const Product = mongoose.model("Product", ProductSchema);

