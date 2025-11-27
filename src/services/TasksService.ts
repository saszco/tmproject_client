import { AxiosResponse } from 'axios';
import $api from '../http';
import { TaskInput } from '../interfaces/CreateTaskFormValues';

export default class TasksService {
  static async addTask({
    userId,
    title,
    description,
    dateTime,
    priority,
  }: TaskInput): Promise<AxiosResponse<any>> {
    return $api.post<any>('/tasks', {
      userId,
      title,
      description,
      dateTime,
      priority,
    });
  }

  static async getTasks(userId: string): Promise<AxiosResponse<any>> {
    return $api.get<any>('/tasks', { params: { userId } });
  }

  static async deleteTask(taskId: string): Promise<AxiosResponse<any>> {
    return $api.delete<any>(`/tasks/${taskId}`);
  }
}
