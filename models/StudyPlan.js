import mongoose from 'mongoose';

const StudyPlanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
  },
  subjects: {
    type: String,
    required: [true, 'Subjects are required'],
  },
  goals: {
    type: String,
    default: '',
  },
  schedule: {
    type: Object,
    default: {},
  },
  tasks: {
    type: Array,
    default: [],
  },
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
}, {
  timestamps: true,
});

export default mongoose.models.StudyPlan || mongoose.model('StudyPlan', StudyPlanSchema);

