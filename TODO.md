# Tern Technologies - Run System TODO

## Information Gathered
- Frontend: Complete React SPA (Shop, Cart, Checkout, Admin, Orders, Wishlist, Warranty, etc.)
- Backend: `server.ts` exists but imports non-existent files (`./server/db`, `./server/routes/*`)
- Missing: All database models, API routes, auth middleware, MongoDB connection
- `.env.example` provides: MongoDB URI, JWT secret, SMTP creds, Gemini API key placeholder
- `node_modules` is missing

## Plan
1. Remove empty `backend/server` file and create proper directory structure
2. Create `backend/server/db.ts` — MongoDB connection via mongoose
3. Create Mongoose models — User, Product, Order, Category, Review, Warranty, Setting
4. Create `backend/server/middleware/auth.ts` — JWT verification middleware
5. Create API routes:
   - `authRoutes.ts` — register, login, me
   - `productRoutes.ts` — CRUD products + categories
   - `orderRoutes.ts` — CRUD orders
   - `warrantyRoutes.ts` — CRUD warranties
   - `featureRoutes.ts` — settings, reviews, cart, wishlist
6. Create `.env.local` with required environment variables
7. Install dependencies (`npm install`)
8. Seed initial data (categories, sample products, admin shipping settings)
9. Run the app (`npm run dev`)

