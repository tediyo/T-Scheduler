import mongoose, { Document, Schema } from 'mongoose';

export interface INotification extends Document {
  _id: string;
  userId: string;
  taskId: string;
  type: 'reminder' | 'deadline' | 'overdue';
  scheduledFor: Date;
  sent: boolean;
  createdAt: Date;
}

const NotificationSchema = new Schema<INotification>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  taskId: {
    type: Schema.Types.ObjectId,
    ref: 'Task',
    required: true,
  },
  type: {
    type: String,
    required: [true, 'Notification type is required'],
    enum: ['reminder', 'deadline', 'overdue'],
  },
  scheduledFor: {
    type: Date,
    required: [true, 'Scheduled date is required'],
  },
  sent: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

// Index for efficient queries
NotificationSchema.index({ userId: 1, sent: 1 });
NotificationSchema.index({ scheduledFor: 1, sent: 1 });
NotificationSchema.index({ taskId: 1 });

export default mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema);
