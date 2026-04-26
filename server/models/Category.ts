import mongoose from 'mongoose';

const transform = (doc: any, ret: any) => {
  ret.id = ret._id;
  delete ret._id;
  delete ret.__v;
};

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  icon: String,
  color: String
});

CategorySchema.set('toJSON', { transform });

export const Category = mongoose.model("Category", CategorySchema);

