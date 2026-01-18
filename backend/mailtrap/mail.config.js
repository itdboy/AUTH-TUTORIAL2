// SMTP Configuration for mail.itd.co.th

import nodemailer from "nodemailer";

// Create SMTP transporter for mail.itd.co.th
export const createTransporter = () => {
  console.log("Creating SMTP transporter for mail.itd.co.th");
  return nodemailer.createTransport({
    host: "mail.itd.co.th",
    port: 465, // Try port 587 first (submission port)
    secure: true, // false for STARTTLS, true for SSL/TLS
    requireTLS: true, // Require TLS encryption
    auth: {
      user: process.env.SMTP_USER, // your SMTP username
      pass: process.env.SMTP_PASS, // your SMTP password
    },
    connectionTimeout: 30000, // 30 seconds
    greetingTimeout: 30000, // 30 seconds
    socketTimeout: 30000, // 30 seconds
    debug: true, // Enable debug logging
    logger: true, // Log to console
  });
};

export const sender = {
  email: process.env.FROM_EMAIL || "noreply@itd.co.th", // Update with your domain
  name: "ITD Email Service",
};