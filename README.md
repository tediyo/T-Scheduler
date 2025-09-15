# Task Scheduler - Plan Your Ethiopian Year

A comprehensive task planning and scheduling web application designed to help you organize your tasks with annual, monthly, and weekly planning. Built with Next.js, TypeScript, MongoDB, and Tailwind CSS.

## Features

- 🗓️ **Multi-timeframe Planning**: Plan tasks for the year, month, or week ahead
- 📊 **Smart Task Management**: Track progress with status updates, priorities, and time tracking
- 📧 **Email Notifications**: Get reminded about deadlines and upcoming tasks
- 📈 **Progress Reports**: Monitor your achievements with detailed analytics
- 🔐 **Secure Authentication**: User registration and login with NextAuth.js
- 📱 **Responsive Design**: Clean, modern interface that works on all devices
- 🏷️ **Task Categories**: Organize tasks by work, personal, health, education, finance, and family
- ⚡ **Priority Management**: Set task priorities from low to urgent
- 🔄 **Status Tracking**: Track tasks through todo, in progress, completed, and cancelled states

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: NextAuth.js
- **State Management**: Zustand
- **UI Components**: Radix UI, Lucide React
- **Email**: Nodemailer
- **Charts**: Recharts

## Prerequisites

Before running this application, make sure you have:

- Node.js 18+ installed
- MongoDB running locally or MongoDB Atlas account
- Email service credentials (Gmail, SendGrid, etc.)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-scheduler
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/task-scheduler
   # or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/task-scheduler

   # NextAuth.js
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here

   # Email Configuration (for notifications)
   EMAIL_SERVER_HOST=smtp.gmail.com
   EMAIL_SERVER_PORT=587
   EMAIL_SERVER_USER=your-email@gmail.com
   EMAIL_SERVER_PASSWORD=your-app-password
   EMAIL_FROM=your-email@gmail.com

   # App Configuration
   NODE_ENV=development
   ```

4. **Set up MongoDB**
   - For local development: Install and start MongoDB locally
   - For production: Create a MongoDB Atlas cluster and update the connection string

5. **Set up email service**
   - For Gmail: Enable 2-factor authentication and create an app password
   - For other providers: Update the SMTP settings accordingly

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Getting Started

1. **Sign In**: Use one of the provided static accounts to access the dashboard
2. **Create Tasks**: Click "New Task" to add your first task
3. **Set Time Frames**: Choose between daily, weekly, monthly, or annual planning
4. **Track Progress**: Update task status as you work on them
5. **Monitor Progress**: View your dashboard for completion statistics

### Available Accounts

The application comes with two pre-configured static accounts:

#### Admin Account
- **Email**: `admin@taskscheduler.com`
- **Password**: `admin123`
- **Access**: Full access to all features including admin panel

#### User Account
- **Email**: `user@taskscheduler.com`
- **Password**: `user123`
- **Access**: Standard user access to task management features

> **Note**: User registration is disabled. Only the provided static accounts can be used to access the application.

### Task Management

- **Create Tasks**: Add title, description, category, priority, and time frame
- **Update Status**: Change task status from todo → in progress → completed
- **Set Priorities**: Mark tasks as low, medium, high, or urgent
- **Add Tags**: Organize tasks with custom tags
- **Time Tracking**: Set estimated hours and track actual time spent

### Dashboard Features

- **Statistics**: View total tasks, completion rate, and overdue tasks
- **Filtering**: Filter tasks by status, category, or time frame
- **Quick Actions**: Start, pause, complete, or delete tasks
- **Progress Tracking**: Monitor your productivity with visual indicators

### Admin Panel

- **View Users**: Access the admin panel at `/admin/users` to see all registered users
- **User Management**: View user details, preferences, and registration information
- **System Overview**: Monitor user activity and system usage

> **Admin Access**: Only the admin account (`admin@taskscheduler.com`) can access the admin panel.

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration (disabled - returns error message)
- `POST /api/auth/[...nextauth]` - NextAuth.js authentication

### Tasks
- `GET /api/tasks` - Get all tasks (with optional filters)
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/[id]` - Get a specific task
- `PUT /api/tasks/[id]` - Update a task
- `DELETE /api/tasks/[id]` - Delete a task

### Dashboard
- `GET /api/dashboard` - Get dashboard statistics and data

### Admin
- `GET /api/admin/users` - Get all registered users (admin only)

## Database Schema

### User Model
```typescript
{
  _id: ObjectId,
  email: string,
  name: string,
  password: string (hashed),
  preferences: {
    timezone: string,
    emailNotifications: boolean,
    notificationTime: string,
    language: string
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Task Model
```typescript
{
  _id: ObjectId,
  userId: ObjectId,
  title: string,
  description: string,
  category: 'work' | 'personal' | 'health' | 'education' | 'finance' | 'family',
  priority: 'low' | 'medium' | 'high' | 'urgent',
  status: 'todo' | 'in_progress' | 'completed' | 'cancelled',
  timeFrame: {
    type: 'annual' | 'monthly' | 'weekly' | 'daily',
    startDate: Date,
    endDate: Date,
    recurrence?: string
  },
  tags: string[],
  estimatedHours: number,
  actualHours?: number,
  dependencies: ObjectId[],
  createdAt: Date,
  updatedAt: Date
}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Team collaboration features
- [ ] Advanced reporting and analytics
- [ ] Calendar integration
- [ ] Task templates
- [ ] Advanced notification settings
- [ ] Dark mode
- [ ] Multi-language support

---

**Happy Planning! 🎉**

Start organizing your Ethiopian year with our powerful task scheduler today.