const nodemailer = require('nodemailer');

/**
 * Send email notification
 */
const sendEmail = async (options) => {
    // Create transporter
    const transporter = nodemailer.createTransporter({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD
        }
    });

    // Email options
    const mailOptions = {
        from: `Smart Civic Portal <${process.env.EMAIL_USER}>`,
        to: options.email,
        subject: options.subject,
        html: options.message
    };

    // Send email
    try {
        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully');
    } catch (error) {
        console.error('Email sending failed:', error);
    }
};

/**
 * Send complaint status update email
 */
const sendComplaintStatusEmail = async (userEmail, complaintId, status) => {
    const message = `
        <h2>Complaint Status Update</h2>
        <p>Your complaint <strong>${complaintId}</strong> status has been updated to: <strong>${status}</strong></p>
        <p>Please login to your account to view more details.</p>
        <br>
        <p>Thank you for using Smart Civic Portal</p>
    `;

    await sendEmail({
        email: userEmail,
        subject: 'Complaint Status Update',
        message
    });
};

module.exports = { sendEmail, sendComplaintStatusEmail };
