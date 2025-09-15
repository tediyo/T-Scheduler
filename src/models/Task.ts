import mongoose, { Document, Schema } from 'mongoose';

export interface ITask extends Document {
  _id: string;
  userId: string;
  title: string;
  description: string;
  category: 'work' | 'personal' | 'health' | 'education' | 'finance' | 'family';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'todo' | 'in_progress' | 'completed' | 'cancelled';
  timeFrame: {
    type: 'annual' | 'monthly' | 'weekly' | 'daily';
    startDate: Date;
    endDate: Date;
    recurrence?: string;
  };
  tags: string[];
  estimatedHours: number;
  actualHours?: number;
  dependencies: string[];
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema = new Schema<ITask>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Task title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['work', 'personal', 'health', 'education', 'finance', 'family'],
    default: 'personal',
  },
  priority: {
    type: String,
    required: [true, 'Priority is required'],
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium',
  },
  status: {
    type: String,
    required: [true, 'Status is required'],
    enum: ['todo', 'in_progress', 'completed', 'cancelled'],
    default: 'todo',
  },
  timeFrame: {
    type: {
      type: String,
      required: [true, 'Time frame type is required'],
      enum: ['annual', 'monthly', 'weekly', 'daily'],
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    recurrence: {
      type: String,
      trim: true,
    },
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true,
  }],
  estimatedHours: {
    type: Number,
    required: [true, 'Estimated hours is required'],
    min: [0, 'Estimated hours cannot be negative'],
    max: [1000, 'Estimated hours cannot exceed 1000'],
  },
  actualHours: {
    type: Number,
    min: [0, 'Actual hours cannot be negative'],
    max: [1000, 'Actual hours cannot exceed 1000'],
  },
  dependencies: [{
    type: Schema.Types.ObjectId,
    ref: 'Task',
  }],
}, {
  timestamps: true,
});

// Index for efficient queries
TaskSchema.index({ userId: 1, status: 1 });
TaskSchema.index({ userId: 1, 'timeFrame.type': 1 });
TaskSchema.index({ userId: 1, 'timeFrame.startDate': 1, 'timeFrame.endDate': 1 });
TaskSchema.index({ userId: 1, category: 1 });
TaskSchema.index({ userId: 1, priority: 1 });

export default mongoose.models.Task || mongoose.model<ITask>('Task', TaskSchema);
