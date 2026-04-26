import { Request, Response } from 'express';
import nodemailer from 'nodemailer';
import { Warranty } from '../models/Warranty';
import { SMTP_CONFIG } from '../config';

const transporter = nodemailer.createTransport(SMTP_CONFIG);

async function sendWarrantyApprovalEmail(warranty: any) {
  if (!SMTP_CONFIG.auth.user || !warranty.userEmail) return;

  const mailOptions = {
    from: {
      name: "Tern Technologies",
      address: SMTP_CONFIG.auth.user
    },
    to: warranty.userEmail,
    subject: `Hardware Registry Approved - Tern Technologies`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 30px; background: #0f172a; color: #f8fafc; border-radius: 16px;">
        <h2 style="color: #10b981; text-align: center; font-size: 24px;">Warranty Activated</h2>
        <p>System signature confirmed for your hardware asset.</p>
        <div style="background: #1e293b; padding: 20px; border-radius: 12px; margin: 25px 0; border: 1px solid #334155;">
          <p><strong>Serial Number:</strong> ${warranty.serialNumber}</p>
          <p><strong>Manifest ID:</strong> ${warranty.purchaseManifestId}</p>
          <p><strong>Status:</strong> <span style="color: #10b981;">VERIFIED_GENUINE</span></p>
        </div>
        <p>Priority RMA access and engineer-on-call services are now enabled for this unit.</p>
        <p style="text-align: center; color: #94a3b8; font-size: 12px; margin-top: 40px; border-top: 1px solid #334155; padding-top: 20px;">
          &copy; ${new Date().getFullYear()} Tern Technologies. Architecture of Certainty.
        </p>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`📧 Warranty approval email sent to: ${warranty.userEmail}`);
  } catch (error) {
    console.error("❌ Failed to send warranty email:", error);
  }
}

export const submitWarranty = async (req: any, res: Response) => {
  try {
    const { serialNumber, purchaseManifestId } = req.body;
    const warranty = new Warranty({
      userId: req.user.id,
      userEmail: req.user.email,
      serialNumber,
      purchaseManifestId
    });
    await warranty.save();
    res.status(201).json(warranty);
  } catch (err) {
    res.status(400).json({ error: "Failed to submit registry" });
  }
};

export const getWarranties = async (req: any, res: Response) => {
  try {
    let warranties;
    if (req.user.role === 'admin') {
      warranties = await Warranty.find().sort({ createdAt: -1 });
    } else {
      warranties = await Warranty.find({ userId: req.user.id }).sort({ createdAt: -1 });
    }
    res.json(warranties);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch registries" });
  }
};

export const updateWarranty = async (req: Request, res: Response) => {
  try {
    const warranty = await Warranty.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (req.body.status === 'approved' && warranty) {
      await sendWarrantyApprovalEmail(warranty);
    }
    res.json(warranty);
  } catch (err) {
    res.status(400).json({ error: "Failed to update registry" });
  }
};
