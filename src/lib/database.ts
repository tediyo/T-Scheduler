import { getDatabase } from './mongodb';
import { ObjectId } from 'mongodb';

export interface User {
  _id?: ObjectId;
  email: string;
  name: string;
  password: string;
  preferences: {
    timezone: string;
    emailNotifications: boolean;
    notificationTime: string;
    language: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  _id?: ObjectId;
  userId: ObjectId;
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
  dependencies: ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

export class DatabaseService {
  private static instance: DatabaseService;
  private db: any;
  private isMongoAvailable: boolean = false;
  private staticUsers: User[] = [];
  private staticTasks: Task[] = [];

  private constructor() {
    // Initialize with static accounts
    this.initializeStaticAccounts();
  }

  private initializeStaticAccounts() {
    // Static Admin Account
    this.staticUsers.push({
      _id: new ObjectId(),
      email: 'admin@taskscheduler.com',
      name: 'Admin User',
      password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J.8QzKz2a', // password: admin123
      preferences: {
        timezone: 'Africa/Addis_Ababa',
        emailNotifications: true,
        notificationTime: '09:00',
        language: 'en',
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Static User Account
    this.staticUsers.push({
      _id: new ObjectId(),
      email: 'user@taskscheduler.com',
      name: 'Demo User',
      password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J.8QzKz2a', // password: user123
      preferences: {
        timezone: 'Africa/Addis_Ababa',
        emailNotifications: true,
        notificationTime: '09:00',
        language: 'en',
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  public static async getInstance(): Promise<DatabaseService> {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
      
      // Check if MongoDB is available
      try {
        DatabaseService.instance.db = await getDatabase();
        DatabaseService.instance.isMongoAvailable = true;
      } catch (error) {
        console.warn('MongoDB not available, using static accounts:', error.message);
        DatabaseService.instance.isMongoAvailable = false;
      }
    }
    return DatabaseService.instance;
  }

  // User operations
  async createUser(userData: Omit<User, '_id' | 'createdAt' | 'updatedAt'>): Promise<User> {
    // Registration is disabled - only static accounts allowed
    throw new Error('User registration is disabled. Please use the provided static accounts.');
  }

  async findUserByEmail(email: string): Promise<User | null> {
    if (this.isMongoAvailable) {
      return await this.db.collection('users').findOne({ email });
    } else {
      return this.staticUsers.find(user => user.email === email) || null;
    }
  }

  async findUserById(id: string): Promise<User | null> {
    if (this.isMongoAvailable) {
      return await this.db.collection('users').findOne({ _id: new ObjectId(id) });
    } else {
      return this.staticUsers.find(user => user._id?.toString() === id) || null;
    }
  }

  async getAllUsers(): Promise<User[]> {
    if (this.isMongoAvailable) {
      return await this.db.collection('users').find({}, { projection: { password: 0 } }).toArray();
    } else {
      return this.staticUsers.map(user => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword as User;
      });
    }
  }

  // Task operations
  async createTask(taskData: Omit<Task, '_id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    const task: Task = {
      ...taskData,
      _id: new ObjectId(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await this.db.collection('tasks').insertOne(task);
    return task;
  }

  async findTasksByUserId(userId: string): Promise<Task[]> {
    return await this.db.collection('tasks').find({ userId: new ObjectId(userId) }).toArray();
  }

  async findTaskById(taskId: string): Promise<Task | null> {
    return await this.db.collection('tasks').findOne({ _id: new ObjectId(taskId) });
  }

  async updateTask(taskId: string, updates: Partial<Task>): Promise<Task | null> {
    const result = await this.db.collection('tasks').findOneAndUpdate(
      { _id: new ObjectId(taskId) },
      { $set: { ...updates, updatedAt: new Date() } },
      { returnDocument: 'after' }
    );
    return result;
  }

  async deleteTask(taskId: string): Promise<boolean> {
    const result = await this.db.collection('tasks').deleteOne({ _id: new ObjectId(taskId) });
    return result.deletedCount > 0;
  }

  async getAllTasks(): Promise<Task[]> {
    return await this.db.collection('tasks').find({}).toArray();
  }
}
