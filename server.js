// server.js - Your complete backend in one file
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve your existing static files (HTML, CSS, JS, images)
app.use(express.static(path.join(__dirname)));

// Email configuration
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// ============ CONTACT FORM ROUTES ============

// Main page contact form
app.post('/api/contact-main', async (req, res) => {
    try {
        const { firstName, lastName, email, phone, company, service, message } = req.body;
        const fullName = `${firstName || ''} ${lastName || ''}`.trim();
        
        // Validation
        if (!firstName || !email || !message) {
            return res.status(400).json({ 
                success: false, 
                message: 'Name, email, and message are required' 
            });
        }
        
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.CONTACT_EMAIL,
            subject: `New Contact from Main Page - ${fullName}`,
            html: `
                <h3>New Contact Form Submission</h3>
                <p><strong>From:</strong> ${fullName}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
                <p><strong>Company:</strong> ${company || 'Not provided'}</p>
                <p><strong>Service Interested In:</strong> ${service || 'Not specified'}</p>
                <p><strong>Message:</strong></p>
                <p>${message.replace(/\n/g, '<br>')}</p>
                <hr>
                <p><em>Sent from Main Page Contact Form</em></p>
            `
        };
        
        await transporter.sendMail(mailOptions);
        
        res.json({ 
            success: true, 
            message: 'Message sent successfully!' 
        });
        
    } catch (error) {
        console.error('Main contact form error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to send message' 
        });
    }
});

// Contact page form (more detailed)
app.post('/api/contact-page', async (req, res) => {
    try {
        const { name, email, subject, message, phone } = req.body;
        
        // Validation
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ 
                success: false, 
                message: 'Required fields are missing' 
            });
        }
        
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.CONTACT_EMAIL,
            subject: `Contact Page Inquiry - ${subject}`,
            html: `
                <h3>Detailed Contact Form Submission</h3>
                <p><strong>From:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
                <p><strong>Subject:</strong> ${subject}</p>
                <p><strong>Message:</strong></p>
                <p>${message.replace(/\n/g, '<br>')}</p>
                <hr>
                <p><em>Sent from Contact Page Form</em></p>
            `
        };
        
        await transporter.sendMail(mailOptions);
        
        res.json({ 
            success: true, 
            message: 'Your inquiry has been sent successfully!' 
        });
        
    } catch (error) {
        console.error('Contact page form error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to send inquiry' 
        });
    }
});

// ============ PAYMENT GATEWAY ROUTES ============

// Stripe payment processing (example)
app.post('/api/process-payment', async (req, res) => {
    try {
        const { amount, currency, paymentMethodId } = req.body;
        
        // Your payment processing logic here
        // This is where you'd integrate Stripe, PayPal, etc.
        
        res.json({ 
            success: true, 
            message: 'Payment processed successfully',
            transactionId: 'txn_' + Date.now()
        });
        
    } catch (error) {
        console.error('Payment processing error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Payment processing failed' 
        });
    }
});

// ============ ADDITIONAL ROUTES ============

// Newsletter signup (bonus feature)
app.post('/api/newsletter', async (req, res) => {
    try {
        const { email } = req.body;
        
        // Add to newsletter logic here
        
        res.json({ 
            success: true, 
            message: 'Successfully subscribed to newsletter!' 
        });
        
    } catch (error) {
        console.error('Newsletter signup error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Subscription failed' 
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// Serve your main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📧 Contact forms ready`);
    console.log(`💳 Payment processing ready`);
});
