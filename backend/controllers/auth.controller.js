import { generateVerificationToken } from "../utils/generateVerificationToken.js";
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";

import {
  sendVerificationEmail,
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendResetSuccessEmail,
} from "../mailtrap/emails.js";

export const signup = async (req, res) => {
  const { email, password, name } = req.body;

  console.log("Signup request received with data:", { email, name });

  try {
    if (!email || !password || !name) {
      throw new Error(
        "Missing required fields: email, password, and name are all required.",
      );
    }

    const userAlreadyExists = await User.findOne({ email }); // Placeholder for actual user existence check

    console.log(
      "userAlreadyExists:",
      userAlreadyExists ? "YES - User found!" : "NO - User not found",
    );
    console.log(
      "User details:",
      userAlreadyExists
        ? {
            id: userAlreadyExists._id,
            email: userAlreadyExists.email,
            isVerified: userAlreadyExists.isVerified,
          }
        : "N/A",
    );

    if (userAlreadyExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10); // Placeholder for actual password hashing
    const verificationToken = generateVerificationToken();

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      verificationToken: verificationToken,
      verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours from now
    });

    // jwt token generation and email sending logic would go here
    generateTokenAndSetCookie(res, newUser._id); // Placeholder for actual token generation and cookie setting

    console.log("Sending verification email to:", newUser.email);
    await sendVerificationEmail(newUser.email, newUser.verificationToken);

    await newUser.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully. Please verify your email.",
      user: {
        ...newUser._doc,
        password: undefined,
      },
    });
  } catch (error) {
    console.error("Error during signup:", error);
    res.status(500).send("Internal server error during signup.");
  }
};

export const verifyEmail = async (req, res) => {
  const { code } = req.body;

  console.log("Received verification token:", code);

  // Placeholder for actual email verification logic

  try {
    const user = await User.findOne({
      verificationToken: code,
      verificationTokenExpiresAt: { $gt: Date.now() },
    });

    console.log("User found for verification:", user);

    if (!user) {
      return res.status(400).send("Invalid or expired verification token.");
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpiresAt = undefined;
    await user.save();

    await sendWelcomeEmail(user.email, user.name);

    res.status(200).json({
      success: true,
      message: "Email verified successfully.",
      user: {
        ...user._doc,
        password: undefined,
      },
    });
  } catch (error) {
    console.error("Error during email verification:", error);
    res.status(500).send("Internal server error during email verification.");
  }
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "User not found with this email." });
    }

    // generate reset token and send email logic would go here
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiresAt = Date.now() + 1 * 60 * 60 * 1000; // 1 hour from now

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpiresAt = resetTokenExpiresAt;

    await user.save();

    //sendPasswordResetEmail   
    await sendPasswordResetEmail(user.email, `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`);


    console.log("Generated password reset token for user:", resetToken);

    // Placeholder for actual password reset logic (e.g., generating reset token, sending email)

    res.status(200).json({
      success: true,
      message:
        "Password reset instructions sent to email if it exists in our system.",
    });
  } catch (error) {
    console.error("Error during forgot password:", error);
    res.status(500).send("Internal server error during forgot password.");
  }
};

export const resetPassword = async (req, res) => {
  console.log("Full request params:", req.params);
  console.log("Full request body:", req.body);
  console.log("Full request URL:", req.url);
  
  const { token } = req.params;   
  const { newPassword } = req.body;

  console.log("Received reset token:", token);
  console.log("New password received:", newPassword);

  // Placeholder for actual password reset logic
  try {
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpiresAt: { $gt: Date.now() },
    });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid or expired reset token." });
    }   
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpiresAt = undefined;
    await user.save();

    await sendResetSuccessEmail(user.email);

    res.status(200).json({
      success: true,
      message: "Password has been reset successfully.",
    });
  } catch (error) {
    console.error("Error during password reset:", error);
    res.status(500).send("Internal server error during password reset.");
  }   
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password." });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password." });
    }
    generateTokenAndSetCookie(res, user._id);

    user.lastLogin = new Date();
    await user.save();

    res.status(200).json({
      success: true,
      message: "Logged in successfully.",
      user: {
        ...user._doc,
        password: undefined,
      },
    });
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).send("Internal server error during login.");
  }
};

export const logout = async (req, res) => {
  res.clearCookie("token");
  res.status(200).json({ success: true, message: "Logged out successfully." });
};


export const checkAuth = async (req, res) => {
  try {
    const userId = req.userId;  
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    } 
    res.status(200).json({
      success: true,
      message: "User is authenticated.",  
      user: user,
    });
  }
  catch (error) {
    console.error("Error during authentication check:", error);
    res.status(500).send("Internal server error during authentication check.");
  } 
}; 

