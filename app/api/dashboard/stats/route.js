import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Resume from '@/models/Resume';
import StudyPlan from '@/models/StudyPlan';
import ChatMessage from '@/models/ChatMessage';
import { verifyJWT } from '@/lib/auth';

export async function GET(request) {
  try {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const token = authHeader.substring(7);
    const payload = verifyJWT(token);
    
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    await connectDB();
    
    const userId = payload.userId;
    
    // Count documents
    const resumeCount = await Resume.countDocuments({ userId });
    const studyPlanCount = await StudyPlan.countDocuments({ userId });
    const chatCount = await ChatMessage.countDocuments({ userId });
    
    // Get recent activity
    const recentResumes = await Resume.find({ userId })
      .sort({ createdAt: -1 })
      .limit(3)
      .select('_id title createdAt');
    
    const recentPlans = await StudyPlan.find({ userId })
      .sort({ createdAt: -1 })
      .limit(3)
      .select('_id title progress createdAt');
    
    const response = {
      stats: {
        resumes: resumeCount,
        studyPlans: studyPlanCount,
        chatMessages: chatCount,
      },
      recentActivity: {
        resumes: recentResumes.map(resume => ({
          id: resume._id.toString(),
          title: resume.title,
          created_at: resume.createdAt,
        })),
        studyPlans: recentPlans.map(plan => ({
          id: plan._id.toString(),
          title: plan.title,
          progress: plan.progress,
          created_at: plan.createdAt,
        })),
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard stats' },
      { status: 500 }
    );
  }
}

