
import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  text: String,
  id: String,
  upvotes: Number,
  created_at: { type: Date, default: Date.now },
  user_id:String,
  parent_id:String
});

const comments = mongoose.model('comments', commentSchema);
export default comments;
