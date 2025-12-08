// controllers/EmailVerificationControllers.js
const EmailVerificationModal = require("../models/EmailVerificationModal");
const nodemailer = require("nodemailer");
const crypto = require("crypto");

// Email configuration with better error handling
const createTransporter = () => {
  try {
    // Validate environment variables
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      throw new Error("Email credentials not found in environment variables");
    }

    return nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      // Add these options for better compatibility
      tls: {
        rejectUnauthorized: false,
      },
    });
  } catch (error) {
    console.error("Error creating email transporter:", error);
    throw error;
  }
};

const EmailVerificationControllers = {
  // Send verification code
  sendVerificationCode: async (req, res) => {
    try {
      const { email, name } = req.body;

      // Validate input
      if (!email || !name) {
        return res.status(400).json({
          success: false,
          message: "Email and name are required",
        });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: "Invalid email format",
        });
      }

      // Generate 6-digit verification code
      const verification_code = crypto.randomInt(100000, 999999).toString();

      // Save verification code to database
      await EmailVerificationModal.createVerification(email, verification_code);

      // Create transporter
      const transporter = createTransporter();

      // Test connection first
      await transporter.verify();

      // Email content
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Connect2Brain - Email Verification Code",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Welcome to Connect2Brain!</h2>
            <p>Hello ${name},</p>
            <p>Thank you for signing up with Connect2Brain. Please use the following verification code to complete your registration:</p>
            
            <div style="background-color: #f4f4f4; padding: 20px; text-align: center; margin: 20px 0;">
              <h1 style="color: #007bff; font-size: 32px; margin: 0; letter-spacing: 5px;">${verification_code}</h1>
            </div>
            
            <p><strong>This code will expire in 10 minutes.</strong></p>
            <p>If you didn't request this verification code, please ignore this email.</p>
            
            <hr style="margin: 30px 0;">
            <p style="color: #666; font-size: 12px;">
              © 2025 Connect2Brain. All rights reserved.
            </p>
          </div>
        `,
      };

      // Send email
      const info = await transporter.sendMail(mailOptions);
      console.log("Email sent successfully:", info.messageId);

      res.status(200).json({
        success: true,
        message: "Verification code sent successfully",
      });
    } catch (err) {
      console.error("Error sending verification code:", err);

      // Provide more specific error messages
      let errorMessage = "Failed to send verification code";
      if (err.message.includes("Invalid login")) {
        errorMessage =
          "Invalid email credentials. Please check your app password.";
      } else if (err.message.includes("Missing credentials")) {
        errorMessage = "Email credentials not configured properly.";
      } else if (err.message.includes("ENOTFOUND")) {
        errorMessage = "Network error. Please check your internet connection.";
      }

      res.status(500).json({
        success: false,
        message: errorMessage,
        details: err.message,
      });
    }
  },

  // Resend verification code
  resendVerificationCode: async (req, res) => {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({
          success: false,
          message: "Email is required",
        });
      }

      // Generate new verification code
      const verification_code = crypto.randomInt(100000, 999999).toString();

      // Save new verification code
      await EmailVerificationModal.createVerification(email, verification_code);

      // Create transporter
      const transporter = createTransporter();

      // Email content
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Connect2Brain - New Verification Code",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">New Verification Code</h2>
            <p>Here's your new verification code for Connect2Brain:</p>
            
            <div style="background-color: #f4f4f4; padding: 20px; text-align: center; margin: 20px 0;">
              <h1 style="color: #007bff; font-size: 32px; margin: 0; letter-spacing: 5px;">${verification_code}</h1>
            </div>
            
            <p><strong>This code will expire in 10 minutes.</strong></p>
            
            <hr style="margin: 30px 0;">
            <p style="color: #666; font-size: 12px;">
              © 2025 Connect2Brain. All rights reserved.
            </p>
          </div>
        `,
      };

      // Send email
      await transporter.sendMail(mailOptions);

      res.status(200).json({
        success: true,
        message: "New verification code sent successfully",
      });
    } catch (err) {
      console.error("Error resending verification code:", err);
      res.status(500).json({
        success: false,
        message: "Failed to resend verification code",
        details: err.message,
      });
    }
  },
};

module.exports = EmailVerificationControllers;
