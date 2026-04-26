# Tern Technologies Backend

This directory contains the full backend system for Tern Technologies. It is designed to be deployed to Vercel or any Node.js environment.

## Directory Structure

- `server.ts`: Entry point for the Express server.
- `server/`: Core logic
  - `controllers/`: Request handlers (auth, products, orders, etc.)
  - `models/`: Mongoose schemas for MongoDB.
  - `routes/`: API route definitions.
  - `middleware/`: Authentication and error handling logic.
  - `config.ts`: Configuration and environment variable management.
  - `lib/seedData.ts`: Initial hardware catalog data.

## Deployment to Vercel

The root `vercel.json` and `package.json` are already configured to handle deployment of this backend.

### Required Environment Variables

To make the backend functional, ensure you set these in your Vercel project settings:

- `MONGODB_URI`: Your MongoDB Atlas connection string.
- `JWT_SECRET`: A secure string for generating authentication tokens.
- `GEMINI_API_KEY`: (Optional) If you use AI features.
- `SMTP_USER` & `SMTP_PASS`: (Optional) For email notifications.

### How to use with Frontend

Once deployed, update your frontend's API URL (usually in a `.env` or config file) to point to your new backend URL.

## Manual Push to GitHub

Since I cannot push directly to your repository, please follow these steps from your local machine:

1. Download the code from AI Studio.
2. Open your terminal in the project root.
3. Run the following commands:
   ```bash
   git init
   git remote add origin https://github.com/Mahnoorsafi/tern-technologies-backend.git
   git add .
   git commit -m "Initialize project with backend structure"
   git push -u origin main
   ```
