// ==================== EXPRESS SERVER SETUP ====================
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// ==================== MIDDLEWARE ====================
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  methods: ['GET', 'POST', 'OPTIONS'],
  credentials: true
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ==================== SERVE FRONTEND ====================
app.use(express.static(path.join(__dirname, '../public')));

// ==================== EMAIL CONFIGURATION ====================
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Verify transporter connection
transporter.verify((error, success) => {
  if (error) {
    console.log('Email service not configured properly. Install nodemailer and set .env variables');
  } else {
    console.log('✅ Email service ready');
  }
});

// ==================== ROUTES ====================

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running ✅', timestamp: new Date() });
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid email address' 
      });
    }

    // Send email to admin
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: `New Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #6366f1;">New Contact Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <hr style="border: none; border-top: 1px solid #ddd;">
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
          <hr style="border: none; border-top: 1px solid #ddd;">
          <p style="color: #999; font-size: 12px;">Sent from Portfolio Contact Form</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);

    // Send confirmation email to user
    const confirmationEmail = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank you for reaching out! - Mohit Kumar',
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #6366f1;">Thank you for contacting me!</h2>
          <p>Hi ${name},</p>
          <p>I received your message and will get back to you as soon as possible.</p>
          <p><strong>Your Message:</strong></p>
          <blockquote style="border-left: 4px solid #6366f1; padding-left: 15px; color: #666;">
            ${message.replace(/\n/g, '<br>')}
          </blockquote>
          <p>Best regards,<br><strong>Mohit Kumar</strong><br>Flutter Developer</p>
        </div>
      `
    };

    await transporter.sendMail(confirmationEmail);

    res.status(200).json({ 
      success: true, 
      message: 'Message sent successfully! I will get back to you soon.' 
    });

  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error sending message. Please try again later.' 
    });
  }
});

// Get portfolio data endpoint
app.get('/api/portfolio-data', (req, res) => {
  const portfolioData = {
    developer: {
      name: 'Mohit Kumar',
      role: 'Flutter Developer',
      experience: '1.8 Years',
      location: 'Uttar Pradesh, India',
      bio: 'Passionate Flutter developer crafting beautiful, scalable mobile applications with expertise in API integration, Firebase, and payment gateways.'
    },
    contact: {
      phone: '+91 7270095618',
      email: 'kumarmohit42421@gmail.com',
      github: 'https://github.com/mohit4527',
      linkedin: 'https://www.linkedin.com/in/mohit-kumar-soni-62aba2289/'
    },
    skills: [
      { category: 'Mobile', skills: ['Flutter', 'Dart', 'Mobile Development'] },
      { category: 'Backend', skills: ['Firebase Auth', 'Firestore', 'Realtime DB'] },
      { category: 'APIs', skills: ['REST APIs', 'Google Maps API', 'Payment Gateway'] },
      { category: 'Tools', skills: ['GetX', 'Provider', 'Git', 'Postman'] }
    ],
    experience: [
      {
        title: 'Flutter Developer',
        company: 'Bhoomi Techzone Pvt. Ltd.',
        duration: 'July 2025 - Present',
        description: 'Developing production-ready Flutter applications'
      },
      {
        title: 'Flutter Intern',
        company: 'So Infotech',
        duration: 'Dec 2024 - May 2025',
        description: 'Learned mobile development and worked on real-world projects'
      }
    ]
  };
  res.json(portfolioData);
});

// ==================== ERROR HANDLING ====================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!' 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

// ==================== SERVER START ====================
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📧 Make sure to set EMAIL_PASS in .env file`);
  console.log(`💡 To generate Gmail App Password:`);
  console.log(`   1. Enable 2-factor authentication on Gmail`);
  console.log(`   2. Go to https://myaccount.google.com/apppasswords`);
  console.log(`   3. Select 'Mail' and 'Windows Computer'`);
  console.log(`   4. Copy the generated password to .env\n`);
});

module.exports = app;
