import { NextAuthOptions } from 'next-auth';

export interface User {
  _id: string;
  email: string;
  name: string;
  preferences: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  timezone: string;
  emailNotifications: boolean;
  notificationTime: string;
  language: string;
}

export interface Task {
  _id: string;
  userId: string;
  title: string;
  description: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  timeFrame: TaskTimeFrame;
  tags: string[];
  estimatedHours: number;
  actualHours?: number;
  dependencies: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type TaskCategory = 'work' | 'personal' | 'health' | 'education' | 'finance' | 'family';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'todo' | 'in_progress' | 'completed' | 'cancelled';
export type TaskTimeFrameType = 'annual' | 'monthly' | 'weekly' | 'daily';

export interface TaskTimeFrame {
  type: TaskTimeFrameType;
  startDate: Date;
  endDate: Date;
  recurrence?: string;
}

export interface Notification {
  _id: string;
  userId: string;
  taskId: string;
  type: NotificationType;
  scheduledFor: Date;
  sent: boolean;
  createdAt: Date;
}

export type NotificationType = 'reminder' | 'deadline' | 'overdue';

export interface DashboardStats {
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  overdueTasks: number;
  completionRate: number;
  averageTaskDuration: number;
}

export interface TaskReport {
  period: string;
  tasks: Task[];
  stats: DashboardStats;
  chartData: ChartDataPoint[];
}

export interface ChartDataPoint {
  name: string;
  value: number;
  color?: string;
}

export interface AuthOptions extends NextAuthOptions {}

export interface CreateTaskData {
  title: string;
  description: string;
  category: TaskCategory;
  priority: TaskPriority;
  timeFrame: Omit<TaskTimeFrame, 'type'> & { type: TaskTimeFrameType };
  tags: string[];
  estimatedHours: number;
  dependencies: string[];
}

export interface UpdateTaskData extends Partial<CreateTaskData> {
  status?: TaskStatus;
  actualHours?: number;
}
