import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';

// Email transporter configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER, // ← FIXED: Added process.env
    pass: process.env.SMTP_PASS  // ← FIXED: Added process.env AND NOTE: ADD YOUR PASSWORD IN .ENV FILE
  },
});

// Send welcome email with checklist
export const sendWelcomeEmail = async (email: string, name?: string) => {
  try {
    // Read the email template
    const emailTemplate = fs.readFileSync(
      path.join(__dirname, '../templates/welcome-email.html'),
      'utf-8'
    );

    // Personalize the template
    const personalizedTemplate = emailTemplate
      .replace('{{name}}', name || 'there')
      .replace('{{year}}', new Date().getFullYear().toString());

    const mailOptions = {
      from: `"Kinder Brain Team" <${process.env.SMTP_FROM}>`, // ← FIXED: Changed SMTP_FROM_EMAIL to SMTP_FROM
      to: email,
      subject: 'Welcome to Kinder Brain Development! 🎉',
      html: personalizedTemplate,
      attachments: [
        {
          filename: 'Age-Milestone-Checklist.pdf',
          path: path.join(__dirname, '../assets/age-milestone-checklist.pdf'),
          contentType: 'application/pdf'
        }
      ]
    };

    await transporter.sendMail(mailOptions);
    console.log('Welcome email sent to:', email);
  } catch (error) {
    console.error('Error sending welcome email:', error);
  }
};

// Send subscription confirmation email
export const sendSubscriptionEmail = async (email: string, plan: string, name?: string) => {
  try {
    const subject = plan === 'parent' 
      ? 'Welcome to the Parent Plan! 🎓' 
      : 'Thank you for joining the Teacher Plan Waitlist! 👩‍🏫';

    const mailOptions = {
      from: `"Kinder Brain Team" <${process.env.SMTP_FROM}>`, // ← FIXED: Changed SMTP_FROM_EMAIL to SMTP_FROM
      to: email,
      subject,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; color: white; }
            .content { padding: 30px; background: #f9f9f9; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Thank you for joining!</h1>
            </div>
            <div class="content">
              <h2>Hi ${name || 'there'},</h2>
              <p>We're excited to have you on board the ${plan} plan!</p>
              ${plan === 'parent' 
                ? `<p>You now have access to our full library of educational games, offline access, and detailed progress tracking.</p>
                   <p><strong>Next steps:</strong></p>
                   <ol>
                     <li>Download the app for offline access</li>
                     <li>Explore the full game library</li>
                     <li>Set up profiles for your children</li>
                   </ol>`
                : `<p>We'll notify you as soon as the Teacher Plan becomes available. In the meantime, you can explore our free games and resources.</p>`
              }
              <p>If you have any questions, feel free to reply to this email.</p>
              <p>Happy learning! 🧠</p>
              <p><strong>The Kinder Brain Team</strong></p>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} Kinder Brain Development. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Subscription email sent to:', email);
  } catch (error) {
    console.error('Error sending subscription email:', error);
  }
};

// Send password reset email
export const sendPasswordResetEmail = async (email: string, resetToken: string, name?: string) => {
  try {
    const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

    const mailOptions = {
      from: `"Kinder Brain Team" <${process.env.SMTP_FROM}>`, // ← FIXED: Changed SMTP_FROM_EMAIL to SMTP_FROM
      to: email,
      subject: 'Password Reset Request - Kinder Brain Development',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #667eea; padding: 20px; text-align: center; color: white; }
            .content { padding: 30px; background: #f9f9f9; }
            .button { display: inline-block; padding: 12px 24px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Password Reset</h1>
            </div>
            <div class="content">
              <h2>Hi ${name || 'there'},</h2>
              <p>You requested to reset your password for your Kinder Brain Development account.</p>
              <p>Click the button below to reset your password:</p>
              <p>
                <a href="${resetLink}" class="button">Reset Password</a>
              </p>
              <p>If you didn't request this reset, please ignore this email.</p>
              <p><strong>The Kinder Brain Team</strong></p>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} Kinder Brain Development. All rights reserved.</p>
              <p>This link will expire in 1 hour for security reasons.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Password reset email sent to:', email);
  } catch (error) {
    console.error('Error sending password reset email:', error);
  }
};

// Send email verification email
export const sendVerificationEmail = async (email: string, verificationToken: string, name?: string) => {
  try {
    const verificationLink = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;

    const mailOptions = {
      from: `"Kinder Brain Team" <${process.env.SMTP_FROM}>`, // ← FIXED: Changed SMTP_FROM_EMAIL to SMTP_FROM
      to: email,
      subject: 'Verify Your Email - Kinder Brain Development',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #667eea; padding: 20px; text-align: center; color: white; }
            .content { padding: 30px; background: #f9f9f9; }
            .button { display: inline-block; padding: 12px 24px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Verify Your Email</h1>
            </div>
            <div class="content">
              <h2>Hi ${name || 'there'},</h2>
              <p>Welcome to Kinder Brain Development! Please verify your email address to complete your registration.</p>
              <p>Click the button below to verify your email:</p>
              <p>
                <a href="${verificationLink}" class="button">Verify Email</a>
              </p>
              <p>If you didn't create an account, please ignore this email.</p>
              <p><strong>The Kinder Brain Team</strong></p>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} Kinder Brain Development. All rights reserved.</p>
              <p>This link will expire in 24 hours for security reasons.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Verification email sent to:', email);
  } catch (error) {
    console.error('Error sending verification email:', error);
  }
};