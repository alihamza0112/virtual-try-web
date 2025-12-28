import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  websiteUrl: { type: String },
  companyName: { type: String },
  isVerified: { type: Boolean, default: false },
  token: { type: String },
  tokenExpiration: { type: Date }
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
