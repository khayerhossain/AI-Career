import mongoose from 'mongoose';

const ChatMessageSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
  },
  response: {
    type: String,
    required: [true, 'Response is required'],
  },
  category: {
    type: String,
    default: 'general',
  },
}, {
  timestamps: true,
});

export default mongoose.models.ChatMessage || mongoose.model('ChatMessage', ChatMessageSchema);

