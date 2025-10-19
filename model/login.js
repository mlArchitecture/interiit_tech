
import mongoose from 'mongoose';

const loginSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
  
});

const login = mongoose.model('login', loginSchema);
export default login;
