import connectToDatabase from '../../lib/mongodb';
import User from '../../models/User';
import crypto from 'crypto';
import transporter from '../../lib/nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { email, name, websiteUrl, companyName } = req.body;
  await connectToDatabase();

  const existingUser = await User.findOne({ email });
  if (existingUser && existingUser?.isVerified) return res.status(400).json({ message: 'Email already subscribed.' });

  const token = crypto.randomBytes(32).toString('hex');
  const tokenExpiration = new Date(Date.now() + 3600000); // 1-hour expiration

  if(!existingUser){
    const user = new User({ email, name, websiteUrl, companyName, token, tokenExpiration });
    await user.save();
  }

  const verificationUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/verify?token=${token}`;
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Confirm Your Email for Your Free Demo/Quote',
    text: `Hi ${name},\n\nThank you for your interest in a free demo/quote from us! Please confirm your email by clicking the link below:\n${verificationUrl}\n\nOnce confirmed, you’ll receive additional details about the demo and stay updated on our products.\n\nBest regards,\nThe Virtual Try Team`
  };

  //await transporter.sendMail(mailOptions);
  
  await transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log('Error occurred while sending email:', error);
    } else {
      console.log('Email sent successfully:', info.response);
    }
  });

  res.status(200).json({ message: 'Confirmation email sent!' });
}
