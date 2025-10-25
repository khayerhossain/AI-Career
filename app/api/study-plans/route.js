import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import StudyPlan from '@/models/StudyPlan';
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
    
    const studyPlans = await StudyPlan.find({ userId }).sort({ createdAt: -1 });
    
    return NextResponse.json({ studyPlans });
  } catch (error) {
    console.error('Get study plans error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch study plans' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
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

    const { title, subjects, goals } = await request.json();
    
    if (!title || !subjects) {
      return NextResponse.json(
        { error: 'Title and subjects are required' },
        { status: 400 }
      );
    }
    
    await connectDB();
    
    const userId = payload.userId;
    
    // Generate AI schedule (placeholder)
    const schedule = {
      Monday: ['Study basics', 'Practice exercises'],
      Tuesday: ['Advanced concepts', 'Project work'],
      Wednesday: ['Review and practice'],
      Thursday: ['New topics', 'Hands-on coding'],
      Friday: ['Project completion', 'Review']
    };
    
    const tasks = [
      { task: 'Complete introduction', completed: false },
      { task: 'Practice exercises', completed: false },
      { task: 'Build project', completed: false }
    ];
    
    const studyPlan = new StudyPlan({
      userId,
      title,
      subjects,
      goals: goals || '',
      schedule,
      tasks,
      progress: 0,
    });
    
    await studyPlan.save();
    
    return NextResponse.json({
      success: true,
      planId: studyPlan._id.toString(),
      schedule,
      tasks,
    });
  } catch (error) {
    console.error('Create study plan error:', error);
    return NextResponse.json(
      { error: 'Failed to create study plan' },
      { status: 500 }
    );
  }
}

