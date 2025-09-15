import { NextRequest, NextResponse } from 'next/server';
import { DatabaseService } from '@/lib/database';
import bcrypt from 'bcryptjs';

export async function POST(request: NextRequest) {
  return NextResponse.json(
    { 
      error: 'User registration is disabled. Please use the provided static accounts:\n\nAdmin Account:\nEmail: admin@taskscheduler.com\nPassword: admin123\n\nUser Account:\nEmail: user@taskscheduler.com\nPassword: user123'
    },
    { status: 403 }
  );
}
