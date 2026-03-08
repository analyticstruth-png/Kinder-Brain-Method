import nodemailer from 'nodemailer';
import path from 'path';
import dotenv from 'dotenv';

// Load environment variables from root directory
const envPath = path.resolve(__dirname, '..', '..', '.env');
dotenv.config({ path: envPath });

async function main() {
  console.log('Testing email configuration...');
  console.log('SMTP_HOST:', process.env.SMTP_HOST);
  console.log('SMTP_USER:', process.env.SMTP_USER);
  console.log('SMTP_PASS:', process.env.SMTP_PASS ? '*** (set)' : 'NOT set');

  // Create transporter - FIXED: createTransport (not createTransporter)
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    // Test connection
    await transporter.verify();
    console.log('✅ SMTP connection verified successfully!');

    // Send test email
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: 'analyticstruth@gmail.com',
      subject: 'Test Email from Kinder Brain Dev',
      text: 'This is a test email from your Kinder Brain Development server!',
      html: '<strong>This is a test email from your Kinder Brain Development server!</strong>',
    });

    console.log('✅ Test email sent successfully!');
    console.log('Message ID:', info.messageId);

  } catch (error: any) {
    console.log('❌ Email error:', error.message);
    
    if (error.code === 'EAUTH') {
      console.log('Authentication failed. Check your app password.');
    } else if (error.code === 'ECONNREFUSED') {
      console.log('Connection refused. Check SMTP host and port.');
    } else if (error.code === 'ENOTFOUND') {
      console.log('SMTP host not found. Check SMTP_HOST value.');
    }
  }
}

main();
