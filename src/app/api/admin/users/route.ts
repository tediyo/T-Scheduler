import { NextRequest, NextResponse } from 'next/server';
import { DatabaseService } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    // Use database service (handles MongoDB or mock storage)
    const db = await DatabaseService.getInstance();
    const users = await db.getAllUsers();
    
    return NextResponse.json({ 
      users,
      message: 'Users loaded successfully',
      count: users.length
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}
