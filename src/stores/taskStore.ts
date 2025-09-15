import { create } from 'zustand';
import { Task, CreateTaskData, UpdateTaskData } from '@/types';

interface TaskStore {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  
  // Actions
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: UpdateTaskData) => void;
  deleteTask: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Computed values
  getTasksByStatus: (status: Task['status']) => Task[];
  getTasksByCategory: (category: Task['category']) => Task[];
  getTasksByTimeFrame: (timeFrame: Task['timeFrame']['type']) => Task[];
  getOverdueTasks: () => Task[];
  getTasksByPriority: (priority: Task['priority']) => Task[];
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  loading: false,
  error: null,

  setTasks: (tasks) => set({ tasks }),
  
  addTask: (task) => set((state) => ({ 
    tasks: [...state.tasks, task] 
  })),
  
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map((task) =>
      task._id === id ? { ...task, ...updates } : task
    )
  })),
  
  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter((task) => task._id !== id)
  })),
  
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  // Computed values
  getTasksByStatus: (status) => {
    return get().tasks.filter((task) => task.status === status);
  },
  
  getTasksByCategory: (category) => {
    return get().tasks.filter((task) => task.category === category);
  },
  
  getTasksByTimeFrame: (timeFrame) => {
    return get().tasks.filter((task) => task.timeFrame.type === timeFrame);
  },
  
  getOverdueTasks: () => {
    const now = new Date();
    return get().tasks.filter((task) => 
      task.status !== 'completed' && 
      task.status !== 'cancelled' && 
      new Date(task.timeFrame.endDate) < now
    );
  },
  
  getTasksByPriority: (priority) => {
    return get().tasks.filter((task) => task.priority === priority);
  },
}));
