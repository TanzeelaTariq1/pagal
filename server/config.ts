import dotenv from 'dotenv';
dotenv.config();

export const JWT_SECRET = process.env.JWT_SECRET || "tern-tech-secure-nexus-key-888";
export const MONGODB_URI = process.env.MONGODB_URI;
export const SMTP_CONFIG = {
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  from: process.env.SMTP_FROM || `"Tern Technologies" <${process.env.SMTP_USER}>`,
};
export const ADMIN_EMAIL = 'khankhansarmad9@gmail.com';

