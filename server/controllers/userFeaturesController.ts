import { Request, Response } from 'express';
import nodemailer from 'nodemailer';
import { Cart, Wishlist, Review, Setting } from '../models/SharedModels';
import { User } from '../models/User';
import { SMTP_CONFIG, ADMIN_EMAIL } from '../config';

const transporter = nodemailer.createTransport(SMTP_CONFIG);

// Cart
export const getCart = async (req: any, res: Response) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });
    res.json(cart || { items: [] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch cart" });
  }
};

export const syncCart = async (req: any, res: Response) => {
  try {
    const { items } = req.body;
    const cart = await Cart.findOneAndUpdate(
      { userId: req.user.id },
      { items, updatedAt: new Date() },
      { upsert: true, new: true }
    );
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: "Failed to sync cart" });
  }
};

// Wishlist
export const getWishlist = async (req: any, res: Response) => {
  try {
    const wishlist = await Wishlist.findOne({ userId: req.user.id });
    res.json(wishlist || { products: [] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch wishlist" });
  }
};

export const syncWishlist = async (req: any, res: Response) => {
  try {
    const { products } = req.body;
    const wishlist = await Wishlist.findOneAndUpdate(
      { userId: req.user.id },
      { products, updatedAt: new Date() },
      { upsert: true, new: true }
    );
    res.json(wishlist);
  } catch (err) {
    res.status(500).json({ error: "Failed to sync wishlist" });
  }
};

// Reviews
export const getReviews = async (req: Request, res: Response) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
};

export const createReview = async (req: any, res: Response) => {
  try {
    const { productId, rating, comment } = req.body;
    const user = await User.findById(req.user.id);
    
    const review = new Review({
      productId,
      userId: req.user.id,
      userName: user?.displayName || user?.email?.split('@')[0] || "Anonymous",
      userPhoto: user?.photoURL,
      rating: Number(rating),
      comment
    });

    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ error: "Failed to save review" });
  }
};

// Settings
export const getSetting = async (req: Request, res: Response) => {
  try {
    const setting = await Setting.findOne({ key: req.params.key });
    res.json(setting ? setting.value : null);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch settings" });
  }
};

export const updateSetting = async (req: Request, res: Response) => {
  try {
    await Setting.findOneAndUpdate(
      { key: req.params.key },
      { value: req.body },
      { upsert: true, new: true }
    );
    res.json({ message: "Settings saved" });
  } catch (err) {
    res.status(400).json({ error: "Failed to save settings" });
  }
};

// Contact
export const contact = async (req: Request, res: Response) => {
  try {
    const { name, email, message } = req.body;

    if (!SMTP_CONFIG.auth.user) {
      console.warn("⚠️ Contact form skipping email: SMTP not configured");
      return res.json({ message: "Transmission received (Network simulation)" });
    }

    const mailOptions = {
      from: SMTP_CONFIG.from,
      to: ADMIN_EMAIL,
      replyTo: email,
      subject: `[SYSTEM ALERT] New Connection Request from ${name}`,
      html: `
        <div style="font-family: sans-serif; padding: 30px; border: 1px solid #334155; border-radius: 12px; background: #0f172a; color: #f8fafc;">
          <h2 style="color: #3b82f6; border-bottom: 2px solid #1e293b; padding-bottom: 10px;">New Connection Request</h2>
          <p><strong>Identity:</strong> ${name}</p>
          <p><strong>Channel:</strong> ${email}</p>
          <p><strong>Transmission Payload:</strong></p>
          <div style="background: #1e293b; padding: 20px; border-radius: 8px; border-left: 5px solid #3b82f6; font-family: monospace;">
            ${message.replace(/\n/g, '<br/>')}
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    res.json({ message: "Manifest transmitted to the Tern Technologies Hub!" });
  } catch (err) {
    console.error("Contact form error:", err);
    res.status(500).json({ error: "Failed to transmit manifest" });
  }
};
