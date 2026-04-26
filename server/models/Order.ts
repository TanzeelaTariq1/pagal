import mongoose from 'mongoose';

const transform = (doc: any, ret: any) => {
  ret.id = ret._id;
  delete ret._id;
  delete ret.__v;
};

const OrderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [{
    productId: String,
    name: String,
    quantity: Number,
    price: Number
  }],
  totalAmount: { type: Number, required: true },
  status: { type: String, default: 'pending', enum: ["pending", "paid", "shipped", "delivered", "cancelled"] },
  shippingAddress: {
    fullName: String,
    address: String,
    city: String,
    phone: String,
    email: String
  },
  paymentMethod: String,
  message: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

OrderSchema.set('toJSON', { transform });

export const Order = mongoose.model("Order", OrderSchema);

