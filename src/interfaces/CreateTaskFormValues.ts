import { Priority } from './Priority';

export interface FormValues {
  title: string;
  description: string;
  dateTime: Date | undefined;
  priority: Priority | undefined;
}

export interface TaskInput {
  userId: string;
  title: string;
  description?: string;
  dateTime?: Date;
  priority?: string;
}
