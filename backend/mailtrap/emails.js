import {
  PASSWORD_RESET_REQUEST_TEMPLATE,
  PASSWORD_RESET_SUCCESS_TEMPLATE,
  VERIFICATION_EMAIL_TEMPLATE,
  WELCOME_EMAIL_TEMPLATE,
} from "./emailTemplates_th.js";
import { mailtrapClient, sender } from "./mailtrap.config.js";

export const sendVerificationEmail = async (email, verificationToken) => {
  
  const recipient = [{ email }];
   
  try {
    const client = mailtrapClient(); // Call the function to get the client
    const response = await client.send({
      from: sender,
      to: recipient,
      subject: "Verify your email",
      html: VERIFICATION_EMAIL_TEMPLATE.replace(
        "{verificationCode}",
        verificationToken,
      ),
      category: "Email Verification",
    });

    console.log("Email sent successfully", response);
  } catch (error) {
    console.error("Error sending verification email:", error);
    throw new Error("Failed to send verification email: " + error.message);
  }
};

export const sendWelcomeEmail = async (email, name) => {
  console.log("Preparing to send welcome email to:", email);
  try {
    const client = mailtrapClient(); // Get the mailtrap client
    
    const response = await client.send({
      from: sender,
      to: [{ email }],
      subject: "Welcome!",
      html: WELCOME_EMAIL_TEMPLATE.replace("{name}", name),
      category: "Email Welcome",
    });

    console.log("Welcome email sent:", response);
  } catch (error) {
    console.error("Error sending welcome email:", error);
    throw new Error("Failed to send welcome email: " + error.message);
  }
};

export const sendPasswordResetEmail = async (email, resetURL) => {
  console.log("Preparing to send password reset email to:", email);

  try {
    const client = mailtrapClient(); // Get the mailtrap client

    const response = await client.send({
      from: sender,
      to: [{ email }],
      subject: "Reset Your Password",
      html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),
      category: "Password Reset",
    });

    console.log("Password reset email sent:", response);
  } catch (error) {
    console.error("Error sending password reset email:", error);
    throw new Error("Failed to send password reset email: " + error.message);
  }
};
 

export const sendResetSuccessEmail = async (email) => {
  console.log("Preparing to send password reset success email to:", email);     
  try {
    const client = mailtrapClient(); // Get the mailtrap client
    const response = await client.send({
      from: sender,
      to: [{ email }],
      subject: "Your Password Has Been Reset",
      html: PASSWORD_RESET_SUCCESS_TEMPLATE,
      category: "Password Reset Success",
    });
    console.log("Password reset success email sent:", response);
  }
  catch (error) {
    console.error("Error sending password reset success email:", error);
    throw new Error("Failed to send password reset success email: " + error.message);
  } 
};
