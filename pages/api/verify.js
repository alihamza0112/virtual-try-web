import connectToDatabase from '../../lib/mongodb';
import User from '../../models/User';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();

  const { token } = req.query;
  await connectToDatabase();

  const user = await User.findOne({ token, tokenExpiration: { $gte: new Date() } });
  if (!user) return res.status(400).json({ status: 'expired' });

  user.isVerified = true;
  user.token = undefined;
  user.tokenExpiration = undefined;
  await user.save();

  res.status(200).json({ status: 'valid' });
}
