import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransporter({
  host: process.env.EMAIL_SERVER_HOST,
  port: Number(process.env.EMAIL_SERVER_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
});

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail({ to, subject, html, text }: EmailOptions) {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, ''), // Strip HTML for text version
    });

    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export function generateTaskReminderEmail(taskTitle: string, taskDescription: string, dueDate: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Task Reminder</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #3b82f6; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #f8fafc; padding: 20px; border-radius: 0 0 8px 8px; }
        .task-card { background: white; padding: 15px; border-radius: 6px; margin: 15px 0; border-left: 4px solid #3b82f6; }
        .due-date { color: #ef4444; font-weight: bold; }
        .footer { text-align: center; margin-top: 20px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📅 Task Reminder</h1>
        </div>
        <div class="content">
          <p>Hello! This is a reminder about your upcoming task:</p>
          
          <div class="task-card">
            <h3>${taskTitle}</h3>
            <p>${taskDescription || 'No description provided'}</p>
            <p class="due-date">Due: ${dueDate}</p>
          </div>
          
          <p>Don't forget to check your task dashboard to update the progress!</p>
        </div>
        <div class="footer">
          <p>This is an automated message from your Task Scheduler app.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function generateTaskDeadlineEmail(taskTitle: string, taskDescription: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Task Deadline Alert</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #ef4444; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #fef2f2; padding: 20px; border-radius: 0 0 8px 8px; }
        .task-card { background: white; padding: 15px; border-radius: 6px; margin: 15px 0; border-left: 4px solid #ef4444; }
        .urgent { color: #ef4444; font-weight: bold; font-size: 18px; }
        .footer { text-align: center; margin-top: 20px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>⚠️ Task Deadline Alert</h1>
        </div>
        <div class="content">
          <p class="urgent">Your task is due today!</p>
          
          <div class="task-card">
            <h3>${taskTitle}</h3>
            <p>${taskDescription || 'No description provided'}</p>
          </div>
          
          <p>Please complete this task or update its status in your dashboard.</p>
        </div>
        <div class="footer">
          <p>This is an automated message from your Task Scheduler app.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
