// Mock database for testing without MongoDB
export const mockUsers: any[] = [];
export const mockTasks: any[] = [];

export async function connectDB() {
  console.log('Using mock database for testing');
  return true;
}

export { mockUsers as User, mockTasks as Task };
