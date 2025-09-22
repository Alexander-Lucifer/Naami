import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BASE_URL, LOCAL_API_HOST, LOCAL_API_PORT } from '../config';

export const api = axios.create({ baseURL: BASE_URL, timeout: 15000 });
export const localApi = axios.create({ baseURL: `http://${LOCAL_API_HOST}:${LOCAL_API_PORT}`, timeout: 15000 });

api.interceptors.request.use(async config => {
  const token = await AsyncStorage.getItem('auth_token');
  if (token) {
    // Ensure headers object exists and assign Authorization without upsetting Axios types
    config.headers = ({ ...(config.headers as any) } as any);
    (config.headers as any).Authorization = `Bearer ${token}`;
  }
  return config;
});

localApi.interceptors.request.use(async config => {
  const token = await AsyncStorage.getItem('auth_token');
  if (token) {
    config.headers = ({ ...(config.headers as any) } as any);
    (config.headers as any).Authorization = `Bearer ${token}`;
  }
  return config;
});

export type ApiError = {
  message: string;
  status?: number;
};

export function getErrorMessage(err: any): ApiError {
  if (axios.isAxiosError(err)) {
    const status = err.response?.status;
    const message =
      (err.response?.data as any)?.message || err.message || 'Network error';
    return { message, status };
  }
  return { message: 'Unexpected error' };
}
