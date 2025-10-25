import mongoose from 'mongoose';

const ResumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
  },
  personalInfo: {
    type: Object,
    default: {},
  },
  education: {
    type: Array,
    default: [],
  },
  experience: {
    type: Array,
    default: [],
  },
  skills: {
    type: Array,
    default: [],
  },
  aiGeneratedContent: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

export default mongoose.models.Resume || mongoose.model('Resume', ResumeSchema);

