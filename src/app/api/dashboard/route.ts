import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Task from '@/models/Task';
import { DashboardStats } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const { searchParams } = new URL(request.url);
    const timeFrame = searchParams.get('timeFrame') || 'all';

    let dateFilter: any = {};
    
    if (timeFrame !== 'all') {
      const now = new Date();
      const startOfPeriod = new Date();
      
      switch (timeFrame) {
        case 'week':
          startOfPeriod.setDate(now.getDate() - 7);
          break;
        case 'month':
          startOfPeriod.setMonth(now.getMonth() - 1);
          break;
        case 'year':
          startOfPeriod.setFullYear(now.getFullYear() - 1);
          break;
      }
      
      dateFilter = {
        'timeFrame.startDate': { $gte: startOfPeriod }
      };
    }

    const tasks = await Task.find({
      userId: session.user.id,
      ...dateFilter,
    });

    const stats: DashboardStats = {
      totalTasks: tasks.length,
      completedTasks: tasks.filter(task => task.status === 'completed').length,
      inProgressTasks: tasks.filter(task => task.status === 'in_progress').length,
      overdueTasks: tasks.filter(task => 
        task.status !== 'completed' && 
        task.status !== 'cancelled' && 
        new Date(task.timeFrame.endDate) < new Date()
      ).length,
      completionRate: tasks.length > 0 
        ? Math.round((tasks.filter(task => task.status === 'completed').length / tasks.length) * 100)
        : 0,
      averageTaskDuration: 0,
    };

    // Calculate average task duration
    const tasksWithActualHours = tasks.filter(task => task.actualHours && task.actualHours > 0);
    if (tasksWithActualHours.length > 0) {
      const totalHours = tasksWithActualHours.reduce((sum, task) => sum + (task.actualHours || 0), 0);
      stats.averageTaskDuration = Math.round(totalHours / tasksWithActualHours.length);
    }

    // Get tasks by category
    const tasksByCategory = tasks.reduce((acc, task) => {
      acc[task.category] = (acc[task.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Get tasks by priority
    const tasksByPriority = tasks.reduce((acc, task) => {
      acc[task.priority] = (acc[task.priority] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Get recent tasks
    const recentTasks = tasks
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);

    return NextResponse.json({
      stats,
      tasksByCategory,
      tasksByPriority,
      recentTasks,
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}
