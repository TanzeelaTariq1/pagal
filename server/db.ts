import mongoose from 'mongoose';
import { Product } from './models/Product';
import { Category } from './models/Category';
import { MONGODB_URI } from './config';
import { HARDWARE_PRODUCTS, HARDWARE_CATEGORIES } from '../lib/seedData';

let cachedConnection: any = null;

export async function connectDB() {
  if (!MONGODB_URI) {
    console.warn("⚠️ MONGODB_URI not found in environment variables. Database features will be disabled.");
    return false;
  }

  if (!MONGODB_URI.startsWith("mongodb://") && !MONGODB_URI.startsWith("mongodb+srv://")) {
    console.error("❌ Invalid MONGODB_URI format.");
    return false;
  }

  if (cachedConnection) {
    return true;
  }

  try {
    const conn = await mongoose.connect(MONGODB_URI);
    cachedConnection = conn;
    console.log("✨ SUCCESS: Connected to MongoDB Atlas Cluster");
    await seedData();
    return true;
  } catch (err: any) {
    console.error("❌ MongoDB CONNECTION ERROR:", err.message);
    return false;
  }
}

async function seedData() {
  try {
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log("🌱 Seeding initial hardware inventory...");
      await Product.insertMany(HARDWARE_PRODUCTS);
    }

    const categoryCount = await Category.countDocuments();
    if (categoryCount === 0) {
      console.log("📂 Seeding categories...");
      await Category.insertMany(HARDWARE_CATEGORIES);
    }
  } catch (err) {
    console.error("❌ Seeding error:", err);
  }
}

