# Tern Technologies Backend

Vercel-ready Express.js backend API for Tern Technologies e-commerce platform.

## 🚀 Deploy to Vercel

### Step 1: Environment Variables
Go to your Vercel project dashboard → **Settings → Environment Variables**, and add these:

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | ✅ Yes | MongoDB Atlas connection string |
| `JWT_SECRET` | ✅ Yes | Secret key for JWT signing |
| `SMTP_HOST` | ❌ No | SMTP server host (e.g., smtp.gmail.com) |
| `SMTP_PORT` | ❌ No | SMTP server port (default: 587) |
| `SMTP_USER` | ❌ No | SMTP username/email |
| `SMTP_PASS` | ❌ No | SMTP password/app password |
| `SMTP_FROM` | ❌ No | Sender display name |

### Step 2: MongoDB Atlas Setup
1. Create a cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/dbname`
3. Add it as `MONGODB_URI` in Vercel env vars

### Step 3: Deploy
```bash
# Vercel CLI (optional)
vercel --prod
```

Or connect the GitHub repo directly in the Vercel dashboard.

## 📁 Project Structure

```
├── api/
│   └── index.ts          # Vercel entry point (exports Express app)
├── server/
│   ├── config.ts         # Environment config (JWT, MongoDB, SMTP)
│   ├── db.ts             # Cached MongoDB connection
│   ├── controllers/      # Business logic
│   ├── models/           # Mongoose schemas
│   ├── routes/           # Express route definitions
│   └── middleware/       # Auth middleware
├── lib/
│   └── seedData.ts       # Initial product/category seed data
├── package.json
├── tsconfig.json
└── vercel.json           # Vercel build config
```

## 🔌 API Endpoints

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/health` | GET | No | Health check |
| `/api/auth/register` | POST | No | User registration |
| `/api/auth/login` | POST | No | User login |
| `/api/auth/me` | GET | Yes | Get current user |
| `/api/products` | GET | No | List all products |
| `/api/products/:id` | GET | No | Get product by ID |
| `/api/products` | POST | Admin | Create product |
| `/api/products/:id` | PUT | Admin | Update product |
| `/api/products/:id` | DELETE | Admin | Delete product |
| `/api/orders` | GET | Yes | Get orders |
| `/api/orders` | POST | Yes | Place order |
| `/api/orders/:id` | PUT | Admin | Update order |
| `/api/warranties` | GET | Yes | Get warranties |
| `/api/warranties` | POST | Yes | Submit warranty |
| `/api/warranties/:id` | PUT | Admin | Update warranty |
| `/api/cart` | GET | Yes | Get cart |
| `/api/cart` | POST | Yes | Sync cart |
| `/api/wishlist` | GET | Yes | Get wishlist |
| `/api/wishlist` | POST | Yes | Sync wishlist |
| `/api/reviews/:productId` | GET | No | Get reviews |
| `/api/reviews` | POST | Yes | Create review |
| `/api/contact` | POST | No | Submit contact form |

## 🛠 Tech Stack
- **Runtime**: Node.js + Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + bcryptjs
- **Email**: Nodemailer
- **Deploy**: Vercel Serverless Functions

## 📝 Admin Credentials
Default admin email: `khankhansarmad9@gmail.com`  
Default admin password: `Pakistan123@`
