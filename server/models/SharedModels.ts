import mongoose from 'mongoose';

const transform = (doc: any, ret: any) => {
  ret.id = ret._id;
  delete ret._id;
  delete ret.__v;
};

const WishlistSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  products: [{
    id: String,
    name: String,
    price: Number,
    category: String,
    imageURL: String,
    stock: Number
  }],
  updatedAt: { type: Date, default: Date.now }
});

WishlistSchema.set('toJSON', { transform });
export const Wishlist = mongoose.model("Wishlist", WishlistSchema);

const CartSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  items: [{
    productId: String,
    name: String,
    price: Number,
    quantity: Number,
    imageURL: String
  }],
  updatedAt: { type: Date, default: Date.now }
});

CartSchema.set('toJSON', { transform });
export const Cart = mongoose.model("Cart", CartSchema);

const ReviewSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  userId: { type: String, required: true },
  userName: String,
  userPhoto: String,
  rating: { type: Number, required: true },
  comment: String,
  createdAt: { type: Date, default: Date.now }
});

ReviewSchema.set('toJSON', { transform });
export const Review = mongoose.model("Review", ReviewSchema);

const SettingSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  value: mongoose.Schema.Types.Mixed
});

SettingSchema.set('toJSON', { transform });
export const Setting = mongoose.model("Setting", SettingSchema);

