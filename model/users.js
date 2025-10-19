
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  id: String,
  avatar: String,
  created_at: { type: Date, default: Date.now }
});

const users = mongoose.model('users', userSchema);
export default users;
