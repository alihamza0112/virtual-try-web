import nodemailer from 'nodemailer';
import connectToDatabase from '../../lib/mongodb'; 
import User from '../../models/User'; 
import crypto from 'crypto';
import transporter from '../../lib/nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email } = req.body; 

  // Connect to the database
  await connectToDatabase();

  // Find the user by email
  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  if (user.isVerified) {
    return res.status(400).json({ message: 'Email is already verified' });
  }

  // Generate a new token and set a token expiration time (24 hours)
  const newToken = crypto.randomBytes(32).toString('hex');
  const tokenExpiration = new Date(Date.now() + 24 * 60 * 60 * 1000); // Token expires in 24 hours

  // Update the user with the new token and expiration
  user.token = newToken;
  user.tokenExpiration = tokenExpiration;
  await user.save();

  // Send the verification email
  const verificationUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/verify?token=${newToken}`;
  
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Resend Verification Link',
    text: `Hi ${user.name},\n\nPlease confirm your email by clicking the link below:\n\n${verificationUrl}\n\nThis link is valid for 24 hours.`,
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ message: 'Verification email resent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({ message: 'Error sending verification email' });
  }
}
