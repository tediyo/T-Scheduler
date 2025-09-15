import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateTime(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function isOverdue(date: Date | string): boolean {
  return new Date(date) < new Date();
}

export function getDaysUntilDue(date: Date | string): number {
  const dueDate = new Date(date);
  const now = new Date();
  const diffTime = dueDate.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function getPriorityColor(priority: string): string {
  switch (priority) {
    case 'urgent':
      return 'text-red-600 bg-red-50 border-red-200';
    case 'high':
      return 'text-orange-600 bg-orange-50 border-orange-200';
    case 'medium':
      return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    case 'low':
      return 'text-green-600 bg-green-50 border-green-200';
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200';
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'completed':
      return 'text-green-600 bg-green-50 border-green-200';
    case 'in_progress':
      return 'text-blue-600 bg-blue-50 border-blue-200';
    case 'todo':
      return 'text-gray-600 bg-gray-50 border-gray-200';
    case 'cancelled':
      return 'text-red-600 bg-red-50 border-red-200';
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200';
  }
}

export function getCategoryColor(category: string): string {
  switch (category) {
    case 'work':
      return 'text-blue-600 bg-blue-50 border-blue-200';
    case 'personal':
      return 'text-purple-600 bg-purple-50 border-purple-200';
    case 'health':
      return 'text-green-600 bg-green-50 border-green-200';
    case 'education':
      return 'text-indigo-600 bg-indigo-50 border-indigo-200';
    case 'finance':
      return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    case 'family':
      return 'text-pink-600 bg-pink-50 border-pink-200';
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200';
  }
}

export function calculateCompletionRate(tasks: any[]): number {
  if (tasks.length === 0) return 0;
  const completedTasks = tasks.filter(task => task.status === 'completed').length;
  return Math.round((completedTasks / tasks.length) * 100);
}

export function calculateAverageTaskDuration(tasks: any[]): number {
  const tasksWithActualHours = tasks.filter(task => task.actualHours && task.actualHours > 0);
  if (tasksWithActualHours.length === 0) return 0;
  
  const totalHours = tasksWithActualHours.reduce((sum, task) => sum + task.actualHours, 0);
  return Math.round(totalHours / tasksWithActualHours.length);
}

export function generateTaskId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): { valid: boolean; message?: string } {
  if (password.length < 6) {
    return { valid: false, message: 'Password must be at least 6 characters long' };
  }
  if (password.length > 50) {
    return { valid: false, message: 'Password cannot exceed 50 characters' };
  }
  return { valid: true };
}
