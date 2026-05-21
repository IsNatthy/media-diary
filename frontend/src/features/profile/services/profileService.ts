import api from '../../../lib/api';
import { getUserId } from '../../../lib/auth';
import type { UserProfile, UpdateProfileRequest } from '../types';

export const profileService = {
  getProfile: async (): Promise<UserProfile> => {
    const userId = getUserId();
    if (!userId) {
      throw new Error('No hay sesión activa.');
    }
    const response = await api.get<UserProfile>(`/users/${userId}`);
    return response.data;
  },

  updateProfile: async (data: UpdateProfileRequest): Promise<UserProfile> => {
    const userId = getUserId();
    if (!userId) {
      throw new Error('No hay sesión activa.');
    }
    // Enviar los datos tal cual, ya que el backend espera snake_case (avatar_url)
    const response = await api.put<UserProfile>(`/users/${userId}`, data);
    return response.data;
  }
};
