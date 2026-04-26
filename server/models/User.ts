import mongoose from 'mongoose';

const transform = (doc: any, ret: any) => {
  ret.id = ret._id;
  delete ret._id;
  delete ret.__v;
  delete ret.password;
};

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  displayName: String,
  photoURL: String,
  role: { type: String, default: 'user' },
  createdAt: { type: Date, default: Date.now }
});

UserSchema.set('toJSON', { transform });

export const User = mongoose.model("User", UserSchema);

