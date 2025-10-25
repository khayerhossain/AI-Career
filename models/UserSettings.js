import mongoose from 'mongoose';

const UserSettingsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  aiStyle: {
    type: String,
    default: 'professional',
  },
  notificationsEnabled: {
    type: Boolean,
    default: true,
  },
  theme: {
    type: String,
    default: 'light',
  },
}, {
  timestamps: true,
});

export default mongoose.models.UserSettings || mongoose.model('UserSettings', UserSettingsSchema);

