import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Task from '@/models/Task';
import { CreateTaskData } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const category = searchParams.get('category');
    const timeFrame = searchParams.get('timeFrame');
    const priority = searchParams.get('priority');

    let query: any = { userId: session.user.id };

    if (status) query.status = status;
    if (category) query.category = category;
    if (timeFrame) query['timeFrame.type'] = timeFrame;
    if (priority) query.priority = priority;

    const tasks = await Task.find(query)
      .populate('dependencies', 'title status')
      .sort({ createdAt: -1 });

    return NextResponse.json({ tasks });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return NextResponse.json(
      { error: 'Failed to fetch tasks' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body: CreateTaskData = await request.json();
    
    // Validate required fields
    if (!body.title || !body.timeFrame) {
      return NextResponse.json(
        { error: 'Title and time frame are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const task = new Task({
      ...body,
      userId: session.user.id,
    });

    await task.save();

    return NextResponse.json({ task }, { status: 201 });
  } catch (error) {
    console.error('Error creating task:', error);
    return NextResponse.json(
      { error: 'Failed to create task' },
      { status: 500 }
    );
  }
}
