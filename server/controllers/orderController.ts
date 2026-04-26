import { Request, Response } from 'express';
import nodemailer from 'nodemailer';
import { Order } from '../models/Order';
import { Cart } from '../models/SharedModels';
import { SMTP_CONFIG } from '../config';

const transporter = nodemailer.createTransport(SMTP_CONFIG);

async function sendOrderEmail(order: any) {
  if (!SMTP_CONFIG.auth.user || !order.shippingAddress?.email) {
    console.log("⏭️ Skipping email send: SMTP not configured or user email missing");
    return;
  }

  const itemsList = order.items.map((item: any) => 
    `<li>${item.name} x ${item.quantity} - $${item.price * item.quantity}</li>`
  ).join('');

  const mailOptions = {
    from: {
      name: "Tern Technologies",
      address: SMTP_CONFIG.auth.user
    },
    to: order.shippingAddress.email,
    subject: `Order Confirmation #${order._id.toString().slice(-8).toUpperCase()} - Tern Technologies`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 30px; background: #0f172a; color: #f8fafc; border-radius: 16px;">
        <h2 style="color: #3b82f6; text-align: center; font-size: 24px;">System Activation Confirmed</h2>
        <p>Your hardware request has been processed successfully. Below is your manifest:</p>
        <div style="background: #1e293b; padding: 20px; border-radius: 12px; margin: 25px 0; border: 1px solid #334155;">
          <h3 style="margin-top: 0; color: #06b6d4;">Manifest Details</h3>
          <ul style="list-style: none; padding: 0;">
            ${itemsList}
          </ul>
          <hr style="border: 0; border-top: 1px solid #334155; margin: 15px 0;" />
          <p style="font-size: 18px;"><strong>Investment: $${order.totalAmount}</strong></p>
        </div>
        <p><strong>Deployment Target:</strong><br />
        ${order.shippingAddress.fullName}<br />
        ${order.shippingAddress.address}<br />
        ${order.shippingAddress.city}, ${order.shippingAddress.phone}</p>
        <p style="text-align: center; color: #94a3b8; font-size: 12px; margin-top: 40px; border-top: 1px solid #334155; padding-top: 20px;">
          &copy; ${new Date().getFullYear()} Tern Technologies. All units are quality-tested before departure.
        </p>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`📧 Order email sent to: ${order.shippingAddress.email}`);
  } catch (error) {
    console.error("❌ Failed to send order email:", error);
  }
}

export const getOrders = async (req: any, res: Response) => {
  try {
    let orders;
    if (req.user.role === 'admin') {
      orders = await Order.find().sort({ createdAt: -1 });
    } else {
      orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    }
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
};

export const placeOrder = async (req: any, res: Response) => {
  try {
    const orderData = {
      ...req.body,
      userId: req.user.id,
      status: req.body.paymentMethod === 'cod' ? 'pending' : 'paid',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const order = new Order(orderData);
    await order.save();

    await Cart.findOneAndDelete({ userId: req.user.id });
    sendOrderEmail(order);

    res.status(201).json(order);
  } catch (err) {
    console.error("Order creation failed:", err);
    res.status(400).json({ error: "Failed to place order" });
  }
};

export const updateOrder = async (req: Request, res: Response) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: "Failed to update order" });
  }
};
