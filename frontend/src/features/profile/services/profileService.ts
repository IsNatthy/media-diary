import api from '../../../lib/api';
import type { UserProfile, UpdateProfileRequest } from '../types';

export const profileService = {
  getProfile: async (): Promise<UserProfile> => {
    // TODO: Eliminar este mock cuando el backend esté listo
    if (import.meta.env.DEV) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            id: 1,
            username: "Alex Rivera",
            email: "alex@example.com",
            bio: "Coleccionista de historias y encuadres perfectos.",
            avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=crop"
          });
        }, 500);
      });
    }

    const response = await api.get<UserProfile>('/users/me');
    return response.data;
  },

  updateProfile: async (data: UpdateProfileRequest): Promise<UserProfile> => {
    // TODO: Eliminar este mock cuando el backend esté listo
    if (import.meta.env.DEV) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            id: 1,
            username: data.username || "Alex Rivera",
            email: "alex@example.com",
            bio: data.bio !== undefined ? data.bio : "Coleccionista de historias y encuadres perfectos.",
            avatar_url: data.avatar_url !== undefined ? data.avatar_url : "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=crop"
          });
        }, 500);
      });
    }

    const response = await api.patch<UserProfile>('/users/me', data);
    return response.data;
  }
};
