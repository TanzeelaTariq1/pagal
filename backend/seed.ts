import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import mongoose from 'mongoose';
import Category from './server/models/Category';
import Product from './server/models/Product';
import Setting from './server/models/Setting';

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || '');
  console.log('Seeding database...');

  // Seed categories
  const categoriesData = [
    { name: 'Processors', icon: 'Cpu', color: '#3b82f6' },
    { name: 'Memory', icon: 'HardDrive', color: '#8b5cf6' },
    { name: 'Storage', icon: 'Database', color: '#10b981' },
    { name: 'Networking', icon: 'Wifi', color: '#f59e0b' },
    { name: 'Power', icon: 'Zap', color: '#ef4444' },
    { name: 'Accessories', icon: 'Monitor', color: '#6366f1' },
  ];

  await Category.deleteMany();
  await Category.insertMany(categoriesData);
  console.log('Categories seeded');

  // Seed shipping settings
  await Setting.findOneAndUpdate(
    { key: 'shipping' },
    { value: { freeShippingThreshold: 5000, shippingFee: 250 }, updatedAt: new Date() },
    { upsert: true }
  );
  console.log('Shipping settings seeded');

  // Seed sample products
  const productsData = [
    {
      name: 'Intel Core i9-14900K',
      description: '24-core, 32-thread processor with up to 6.0 GHz max turbo frequency. Perfect for demanding workloads and gaming.',
      price: 89900,
      category: 'Processors',
      imageURL: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&auto=format&fit=crop&q=60',
      stock: 15,
      ageGroup: '',
      isFeatured: true,
      rating: 4.8,
    },
    {
      name: 'AMD Ryzen 9 7950X',
      description: '16-core, 32-thread Zen 4 processor. Unmatched performance for creators and enthusiasts.',
      price: 79900,
      category: 'Processors',
      imageURL: 'https://images.unsplash.com/photo-1555664424-778a69022365?w=800&auto=format&fit=crop&q=60',
      stock: 20,
      ageGroup: '',
      isFeatured: true,
      rating: 4.7,
    },
    {
      name: 'Corsair Vengeance DDR5 64GB',
      description: '64GB (2x32GB) DDR5 5600MHz high-performance memory kit for next-gen platforms.',
      price: 32900,
      category: 'Memory',
      imageURL: 'https://images.unsplash.com/photo-1563227456-444832b2e663?w=800&auto=format&fit=crop&q=60',
      stock: 30,
      ageGroup: '',
      isFeatured: true,
      rating: 4.5,
    },
    {
      name: 'Samsung 990 Pro 4TB NVMe',
      description: 'PCIe 4.0 NVMe SSD with read speeds up to 7,450 MB/s. Ultimate storage performance.',
      price: 54900,
      category: 'Storage',
      imageURL: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&auto=format&fit=crop&q=60',
      stock: 25,
      ageGroup: '',
      isFeatured: true,
      rating: 4.9,
    },
    {
      name: 'Ubiquiti UniFi Dream Machine Pro',
      description: 'All-in-one network appliance with security gateway, switch, and network video recorder.',
      price: 49900,
      category: 'Networking',
      imageURL: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop&q=60',
      stock: 10,
      ageGroup: '',
      isFeatured: true,
      rating: 4.6,
    },
    {
      name: 'Corsair RM1000x PSU',
      description: '1000W 80 Plus Gold fully modular power supply. Quiet, efficient, and reliable.',
      price: 24900,
      category: 'Power',
      imageURL: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800&auto=format&fit=crop&q=60',
      stock: 18,
      ageGroup: '',
      isFeatured: true,
      rating: 4.7,
    },
    {
      name: 'LG UltraGear 34" OLED',
      description: '34-inch curved OLED gaming monitor. 240Hz, 0.03ms response time, HDR400.',
      price: 129900,
      category: 'Accessories',
      imageURL: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=60',
      stock: 8,
      ageGroup: '',
      isFeatured: true,
      rating: 4.8,
    },
    {
      name: 'Logitech MX Master 3S',
      description: 'Wireless performance mouse with 8K DPI sensor and MagSpeed electromagnetic scrolling.',
      price: 12900,
      category: 'Accessories',
      imageURL: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=60',
      stock: 40,
      ageGroup: '',
      isFeatured: true,
      rating: 4.6,
    },
  ];

  await Product.deleteMany();
  await Product.insertMany(productsData);
  console.log('Products seeded');

  console.log('Seeding complete!');
  await mongoose.disconnect();
}

seed().catch(console.error);

