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
    // Map frontend keys (avatar_url) to backend expected camelCase (avatarUrl)
    const payload: any = { ...data };
    if (payload.avatar_url !== undefined) {
      payload.avatarUrl = payload.avatar_url;
      delete payload.avatar_url;
    }
    const response = await api.put<UserProfile>(`/users/${userId}`, payload);
    return response.data;
  }
};
