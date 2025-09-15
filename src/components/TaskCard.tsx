'use client';

import { Task } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  Clock, 
  Tag, 
  MoreHorizontal, 
  CheckCircle, 
  PlayCircle, 
  XCircle 
} from 'lucide-react';
import { formatDate, getPriorityColor, getStatusColor, getCategoryColor } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onStatusChange: (taskId: string, status: Task['status']) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export function TaskCard({ task, onStatusChange, onEdit, onDelete }: TaskCardProps) {
  const isOverdue = new Date(task.timeFrame.endDate) < new Date() && task.status !== 'completed';
  
  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'in_progress':
        return <PlayCircle className="h-4 w-4 text-blue-600" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <div className="h-4 w-4 rounded-full border-2 border-gray-300" />;
    }
  };

  const getStatusActions = () => {
    switch (task.status) {
      case 'todo':
        return (
          <Button
            size="sm"
            onClick={() => onStatusChange(task._id, 'in_progress')}
            className="text-xs bg-blue-600 hover:bg-blue-700"
          >
            Start
          </Button>
        );
      case 'in_progress':
        return (
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onStatusChange(task._id, 'todo')}
              className="text-xs"
            >
              Pause
            </Button>
            <Button
              size="sm"
              onClick={() => onStatusChange(task._id, 'completed')}
              className="text-xs bg-blue-600 hover:bg-blue-700"
            >
              Complete
            </Button>
          </div>
        );
      case 'completed':
        return (
          <Button
            size="sm"
            variant="outline"
            onClick={() => onStatusChange(task._id, 'in_progress')}
            className="text-xs"
          >
            Reopen
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <Card className={`hover:shadow-md transition-shadow ${isOverdue ? 'border-red-200 bg-red-50' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            {getStatusIcon(task.status)}
            <CardTitle className="text-lg">{task.title}</CardTitle>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
        
        {task.description && (
          <p className="text-sm text-gray-600 mt-2">{task.description}</p>
        )}
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Status and Priority */}
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className={getStatusColor(task.status)}>
              {task.status.replace('_', ' ').toUpperCase()}
            </Badge>
            <Badge className={getPriorityColor(task.priority)}>
              {task.priority.toUpperCase()}
            </Badge>
            <Badge className={getCategoryColor(task.category)}>
              {task.category.toUpperCase()}
            </Badge>
          </div>

          {/* Time Information */}
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>Due: {formatDate(task.timeFrame.endDate)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{task.estimatedHours}h estimated</span>
            </div>
          </div>

          {/* Tags */}
          {task.tags.length > 0 && (
            <div className="flex items-center gap-1 flex-wrap">
              <Tag className="h-4 w-4 text-gray-400" />
              {task.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Overdue Warning */}
          {isOverdue && (
            <div className="text-sm text-red-600 font-medium">
              ⚠️ This task is overdue
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-2">
            {getStatusActions()}
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(task)}
                className="text-xs"
              >
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(task._id)}
                className="text-xs text-red-600 hover:text-red-700"
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
