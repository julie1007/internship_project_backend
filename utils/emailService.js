const nodemailer = require('nodemailer');

// Configure email transporter
let transporter;

// Check if email credentials are properly configured
const isEmailConfigured = process.env.EMAIL_USER && 
  process.env.EMAIL_USER !== 'your_email@gmail.com' &&
  process.env.EMAIL_PASSWORD && 
  process.env.EMAIL_PASSWORD !== 'your_app_password';

if (isEmailConfigured) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
} else {
  console.warn('⚠️  Email credentials not configured. Emails will be logged to console only.');
  console.warn('To enable real emails, update EMAIL_USER and EMAIL_PASSWORD in .env');
}

// Send welcome email on signup
const sendWelcomeEmail = async (name, email, role) => {
  try {
    const emailContent = {
      from: process.env.EMAIL_USER || 'noreply@bugtracker.app',
      to: email,
      subject: 'Welcome to BugTracker!',
      html: `
        <h2>Welcome to BugTracker, ${name}!</h2>
        <p>Your account has been successfully created.</p>
        <p><strong>Account Details:</strong></p>
        <ul>
          <li>Email: ${email}</li>
          <li>Role: ${role}</li>
        </ul>
        <p>You can now log in to your account and start tracking bugs with your team.</p>
        <p><strong>Login URL:</strong> <a href="http://localhost:5173/login">http://localhost:5173/login</a></p>
        <p>Thank you for joining BugTracker!</p>
        <hr>
        <p style="font-size: 12px; color: #666;">This is an automated message. Please do not reply to this email.</p>
      `,
    };

    if (isEmailConfigured && transporter) {
      await transporter.sendMail(emailContent);
      console.log(`✅ Welcome email sent to ${email}`);
    } else {
      console.log('\n📧 [DEV MODE] Welcome Email would be sent:');
      console.log(`To: ${emailContent.to}`);
      console.log(`Subject: ${emailContent.subject}`);
      console.log(`Body: ${emailContent.html}\n`);
    }
  } catch (error) {
    console.error('❌ Error sending welcome email:', error.message);
  }
};

// Send login email
const sendLoginEmail = async (name, email) => {
  try {
    const loginTime = new Date().toLocaleString();
    const emailContent = {
      from: process.env.EMAIL_USER || 'noreply@bugtracker.app',
      to: email,
      subject: 'Login Confirmation - BugTracker',
      html: `
        <h2>Login Confirmation</h2>
        <p>Hi ${name},</p>
        <p>You have successfully logged into your BugTracker account.</p>
        <p><strong>Login Details:</strong></p>
        <ul>
          <li>Time: ${loginTime}</li>
          <li>Email: ${email}</li>
        </ul>
        <p>If you did not perform this login, please secure your account immediately.</p>
        <p>Best regards,<br>The BugTracker Team</p>
        <hr>
        <p style="font-size: 12px; color: #666;">This is an automated message. Please do not reply to this email.</p>
      `,
    };

    if (isEmailConfigured && transporter) {
      await transporter.sendMail(emailContent);
      console.log(`✅ Login email sent to ${email}`);
    } else {
      console.log('\n📧 [DEV MODE] Login Email would be sent:');
      console.log(`To: ${emailContent.to}`);
      console.log(`Subject: ${emailContent.subject}`);
      console.log(`Body: ${emailContent.html}\n`);
    }
  } catch (error) {
    console.error('❌ Error sending login email:', error.message);
  }
};

module.exports = { sendWelcomeEmail, sendLoginEmail };
