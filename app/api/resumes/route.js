import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Resume from '@/models/Resume';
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
    
    const resumes = await Resume.find({ userId }).sort({ createdAt: -1 });
    
    return NextResponse.json({ resumes });
  } catch (error) {
    console.error('Get resumes error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch resumes' },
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

    const { title, personalInfo, education, experience, skills } = await request.json();
    
    if (!title) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      );
    }
    
    await connectDB();
    
    const userId = payload.userId;
    
    // Generate AI content (placeholder - will integrate OpenAI later)
    const aiContent = `Professional ${title} with expertise in ${JSON.stringify(skills || []).join(', ')}`;
    
    const resume = new Resume({
      userId,
      title,
      personalInfo: personalInfo || {},
      education: education || [],
      experience: experience || [],
      skills: skills || [],
      aiGeneratedContent: aiContent,
    });
    
    await resume.save();
    
    return NextResponse.json({
      success: true,
      resumeId: resume._id.toString(),
      aiContent,
    });
  } catch (error) {
    console.error('Create resume error:', error);
    return NextResponse.json(
      { error: 'Failed to create resume' },
      { status: 500 }
    );
  }
}

