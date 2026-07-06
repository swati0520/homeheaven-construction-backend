import asyncHandler from "express-async-handler";
import nodemailer from "nodemailer";
import {
  addInquiry,
  getAllInquiries,
  getInquiryById,
  deleteInquiry,
} from "../models/Contact.model.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const createInquiry = asyncHandler(async (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email || !phone || !message) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  // Save in DB
  await addInquiry(name, email, phone, message);

  // Admin Mail
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: "New Contact Inquiry",
    html: `
      <h2>New Inquiry Received</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Message:</strong> ${message}</p>
    `,
  });

  // User Confirmation Mail
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Thank You For Contacting HomeHeaven",
    html: `
      <h2>Hello ${name},</h2>
      <p>Thank you for contacting HomeHeaven.</p>
      <p>We have received your inquiry and our team will contact you shortly.</p>
      <br/>
      <p>Regards,<br/>HomeHeaven Team</p>
    `,
  });

  res.status(201).json({
    success: true,
    message: "Inquiry submitted successfully",
  });
});

export const fetchAllInquiries = asyncHandler(async (req, res) => {
  const data = await getAllInquiries();

  res.status(200).json({
    success: true,
    data,
  });
});

export const fetchInquiryById = asyncHandler(async (req, res) => {
  const inquiry = await getInquiryById(req.params.id);

  if (!inquiry) {
    return res.status(404).json({
      success: false,
      message: "Inquiry not found",
    });
  }

  res.status(200).json({
    success: true,
    data: inquiry,
  });
});

export const removeInquiry = asyncHandler(async (req, res) => {
  const result = await deleteInquiry(req.params.id);

  if (result.affectedRows === 0) {
    return res.status(404).json({
      success: false,
      message: "Inquiry not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Inquiry deleted successfully",
  });
});