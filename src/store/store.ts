import { User } from '../models/User';
import { makeAutoObservable } from 'mobx';
import AuthService from '../services/AuthService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { AuthResponse } from '../models/response/AuthResponse';
import { API_URL } from '../http';
import TasksService from '../services/TasksService';
import { TaskInput } from '../interfaces/CreateTaskFormValues';
import { TaskResponse } from '../models/response/TasksResponse';

export default class Store {
  user = {} as User;
  isAuth = false;
  errorStatus: number | undefined = undefined;
  tasks = {} as TaskResponse;

  constructor() {
    makeAutoObservable(this);
  }

  setAuth(bool: boolean) {
    this.isAuth = bool;
  }

  setUser(user: User) {
    this.user = user;
  }

  setErrorStatus(error: number | undefined) {
    this.errorStatus = error;
  }

  setTasks(tasks: any) {
    this.tasks = tasks;
  }

  async login(email: string, password: string) {
    try {
      this.setErrorStatus(undefined);
      const response = await AuthService.login(email, password);
      console.log(response);
      AsyncStorage.setItem('token', response.data.accessToken);
      this.setAuth(true);
      this.setUser(response.data.user);
    } catch (error: any) {
      this.setErrorStatus(error.response?.status);
    }
  }

  async registration(email: string, password: string) {
    try {
      this.setErrorStatus(undefined);
      const response = await AuthService.registration(email, password);
      console.log(response);
      AsyncStorage.setItem('token', response.data.accessToken);
      this.setAuth(true);
      this.setUser(response.data.user);
    } catch (error: any) {
      this.setErrorStatus(error.response?.status);
      console.log(error);
      console.log(error.response?.status);
    }
  }

  async logout() {
    try {
      const response = await AuthService.logout();
      AsyncStorage.removeItem('token');
      this.setAuth(false);
      this.setUser({} as User);
    } catch (error) {
      console.log(error);
    }
  }

  async checkAuth() {
    try {
      this.setErrorStatus(undefined);
      const response = await axios.get<AuthResponse>(`${API_URL}/refresh`, {
        withCredentials: true,
      });
      console.log(response);
      await AsyncStorage.setItem('token', response.data.accessToken);
      this.setAuth(true);
      this.setUser(response.data.user);
    } catch (error: any) {
      console.log(error);
    }
  }

  async addTask({ userId, title, description, dateTime, priority }: TaskInput) {
    try {
      const response = await TasksService.addTask({
        userId,
        title,
        description,
        dateTime,
        priority,
      });
      return response;
    } catch (error) {
      console.log(error);
    }
  }

  async fetchTasks() {
    if (!this.user.id) return;
    try {
      const response = await TasksService.getTasks(this.user.id);
      console.log('tasks response', response);
      this.setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  async deleteTask(taskId: string) {
    try {
      const response = await TasksService.deleteTask(taskId);
      await this.fetchTasks();
      return response;
    } catch (error) {
      console.log(error);
    }
  }
}
