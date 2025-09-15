import cron from 'node-cron';
import connectDB from './db';
import Task from '@/models/Task';
import Notification from '@/models/Notification';
import User from '@/models/User';
import { sendEmail, generateTaskReminderEmail, generateTaskDeadlineEmail } from './email';

// Schedule daily notification check at 9 AM
cron.schedule('0 9 * * *', async () => {
  console.log('Running daily notification check...');
  await checkAndSendNotifications();
});

// Schedule hourly check for overdue tasks
cron.schedule('0 * * * *', async () => {
  console.log('Checking for overdue tasks...');
  await checkOverdueTasks();
});

export async function checkAndSendNotifications() {
  try {
    await connectDB();

    // Get all users with email notifications enabled
    const users = await User.find({ 'preferences.emailNotifications': true });

    for (const user of users) {
      // Get tasks due in the next 24 hours
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(23, 59, 59, 999);

      const tasks = await Task.find({
        userId: user._id,
        status: { $in: ['todo', 'in_progress'] },
        'timeFrame.endDate': {
          $gte: new Date(),
          $lte: tomorrow,
        },
      });

      for (const task of tasks) {
        // Check if notification already sent
        const existingNotification = await Notification.findOne({
          userId: user._id,
          taskId: task._id,
          type: 'reminder',
          sent: true,
        });

        if (!existingNotification) {
          // Send reminder email
          const emailHtml = generateTaskReminderEmail(
            task.title,
            task.description || '',
            task.timeFrame.endDate.toLocaleDateString()
          );

          await sendEmail({
            to: user.email,
            subject: `Reminder: ${task.title} is due soon`,
            html: emailHtml,
          });

          // Create notification record
          await Notification.create({
            userId: user._id,
            taskId: task._id,
            type: 'reminder',
            scheduledFor: new Date(),
            sent: true,
          });

          console.log(`Reminder sent for task: ${task.title} to ${user.email}`);
        }
      }
    }
  } catch (error) {
    console.error('Error in notification check:', error);
  }
}

export async function checkOverdueTasks() {
  try {
    await connectDB();

    // Get all overdue tasks
    const overdueTasks = await Task.find({
      status: { $in: ['todo', 'in_progress'] },
      'timeFrame.endDate': { $lt: new Date() },
    }).populate('userId', 'email preferences');

    for (const task of overdueTasks) {
      const user = task.userId as any;
      
      if (user.preferences.emailNotifications) {
        // Check if overdue notification already sent
        const existingNotification = await Notification.findOne({
          userId: user._id,
          taskId: task._id,
          type: 'overdue',
          sent: true,
        });

        if (!existingNotification) {
          // Send overdue email
          const emailHtml = generateTaskDeadlineEmail(
            task.title,
            task.description || ''
          );

          await sendEmail({
            to: user.email,
            subject: `URGENT: ${task.title} is overdue`,
            html: emailHtml,
          });

          // Create notification record
          await Notification.create({
            userId: user._id,
            taskId: task._id,
            type: 'overdue',
            scheduledFor: new Date(),
            sent: true,
          });

          console.log(`Overdue notification sent for task: ${task.title} to ${user.email}`);
        }
      }
    }
  } catch (error) {
    console.error('Error in overdue check:', error);
  }
}

export async function scheduleTaskNotification(taskId: string, userId: string, scheduledFor: Date) {
  try {
    await connectDB();

    // Create a scheduled notification
    await Notification.create({
      userId,
      taskId,
      type: 'reminder',
      scheduledFor,
      sent: false,
    });

    console.log(`Notification scheduled for task ${taskId} at ${scheduledFor}`);
  } catch (error) {
    console.error('Error scheduling notification:', error);
  }
}

export async function cancelTaskNotifications(taskId: string) {
  try {
    await connectDB();

    // Cancel all pending notifications for this task
    await Notification.updateMany(
      { taskId, sent: false },
      { sent: true } // Mark as sent to prevent sending
    );

    console.log(`Notifications cancelled for task ${taskId}`);
  } catch (error) {
    console.error('Error cancelling notifications:', error);
  }
}
