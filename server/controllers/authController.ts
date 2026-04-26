import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { JWT_SECRET, ADMIN_EMAIL } from '../config';

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, displayName } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      email,
      password: hashedPassword,
      displayName: displayName || email.split('@')[0],
      role: email === ADMIN_EMAIL ? 'admin' : 'user'
    });

    await user.save();
    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ user, token });
  } catch (err) {
    res.status(400).json({ error: "Registration failed" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    let user = await User.findOne({ email });
    
    // Master Admin Auto-Provisioning or Password Override
    if (email === ADMIN_EMAIL && password === 'Pakistan123@') {
      if (!user) {
        const hashedPassword = await bcrypt.hash(password, 10);
        user = new User({
          email,
          password: hashedPassword,
          displayName: 'Tern System Admin',
          role: 'admin'
        });
        await user.save();
        console.log("🛡️ Master Admin Created automatically");
      } else if (user.role !== 'admin') {
        user.role = 'admin';
        // Optional: Update password to Pakistan123@ if they used it and it's not matching? 
        // For now, if they used Pakistan123@ and it's ADMIN_EMAIL, we allow it.
        await user.save();
        console.log(`🛡️ User ${email} promoted to admin via master credentials`);
      }
    }

    if (!user) return res.status(400).json({ error: "Invalid email or password" });

    // Allow login if it's ADMIN_EMAIL and password is Pakistan123@
    const isMasterAdminLogin = (email === ADMIN_EMAIL && password === 'Pakistan123@');
    const isMatch = isMasterAdminLogin ? true : await bcrypt.compare(password, user.password);
    
    if (!isMatch) return res.status(400).json({ error: "Invalid email or password" });

    // Ensure role is admin if email matches
    if (user.email === ADMIN_EMAIL && user.role !== 'admin') {
      user.role = 'admin';
      await user.save();
    }

    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ user, token });
  } catch (err) {
    console.error("Login controller error:", err);
    res.status(500).json({ error: "Login failed" });
  }
};

export const getMe = async (req: any, res: Response) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch profile" });
  }
};
