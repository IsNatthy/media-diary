import api from '../../../lib/api';
import { getUserId } from '../../../lib/auth';
import { movieService } from '../../catalog/services/movieService';
import type { UserMovie, UpdateMovieRequest } from '../types';

let libraryCache: UserMovie[] | null = null;

export const libraryService = {
  getAll: async (): Promise<UserMovie[]> => {
    const userId = getUserId();
    if (!userId) throw new Error('No hay sesión activa');
    const response = await api.get<UserMovie[]>(`/usermovie/user/${userId}`);
    libraryCache = response.data;
    return response.data;
  },

  // Acepta tmdbId y sincroniza internamente
  add: async (tmdbId: number, state: string, rating?: number, comment?: string): Promise<UserMovie> => {
    const userId = getUserId();
    if (!userId) throw new Error('No hay sesión activa');
    
    // Cargar biblioteca si no está en caché
    if (!libraryCache) {
      await libraryService.getAll();
    }
    
    // Validar que no existe duplicado
    const exists = libraryCache?.some(m => m.tmdbId === tmdbId && m.state === state);
    if (exists) {
      throw new Error('La película ya existe en este estado');
    }
    
    const { id: movieId } = await movieService.sync(tmdbId);
    
    const response = await api.post<UserMovie>('/usermovie', {
      userId,
      movieId,
      state,
      rating: rating || null,
      comment: comment || "",
      dateWatched: new Date().toISOString().split('T')[0]
    });
    
    // Invalidar caché después de agregar
    libraryCache = null;
    
    return response.data;
  },

  updateState: async (userMovieId: number, state: string): Promise<UserMovie> => {
    const response = await api.patch<UserMovie>(
      `/usermovie/${userMovieId}/state?state=${state}`
    );
    libraryCache = null;
    return response.data;
  },

  delete: async (userMovieId: number): Promise<void> => {
    await api.delete(`/usermovie/${userMovieId}`);
    libraryCache = null;
  },

  deleteByMovieId: async (movieId: number): Promise<void> => {
    const userId = getUserId();
    if (!userId) throw new Error('No hay sesión activa');
    await api.delete(`/usermovie/user/${userId}/movie/${movieId}`);
    libraryCache = null;
  },

  update: async (userMovieId: number, data: UpdateMovieRequest): Promise<UserMovie> => {
    const response = await api.patch<UserMovie>(`/usermovie/${userMovieId}`, data);
    libraryCache = null;
    return response.data;
  },
};
