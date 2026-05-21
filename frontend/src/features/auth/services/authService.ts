import api from '../../../lib/api';
import type { LoginRequest, RegisterRequest, AuthUser } from '../types';

export const authService = {
  login: async (credentials: LoginRequest): Promise<AuthUser> => {
    const response = await api.get<AuthUser[]>('/users');
    const normalizedEmail = credentials.email.trim().toLowerCase();
    const user = response.data.find(
      (item) => item.email?.trim().toLowerCase() === normalizedEmail
    );
    if (!user) {
      throw new Error('USER_NOT_FOUND');
    }
    return user;
  },
  
  register: async (data: RegisterRequest): Promise<AuthUser> => {
    const response = await api.post<AuthUser>('/users', data);
    return response.data;
  }
};
