export type Task = {
  _id: string;
  __v?: number;
  user: string;
  title: string;
  priority?: string;
  description?: string;
  dateTime?: Date;
};

export type TasksGroupedByDate = {
  date: string;
  tasks: Task[];
};

export interface TaskResponse {
  withDate: TasksGroupedByDate[];
  withoutDate: Task[];
}
