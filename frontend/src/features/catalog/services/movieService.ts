import api from '../../../lib/api';

export const movieService = {
  // POST /movie/sync/{tmdbId} — sincroniza y obtiene movieId local
  sync: async (tmdbId: number): Promise<{ id: number; tmdbId: number }> => {
    const response = await api.post<{ id: number; tmdbId: number }>(`/movie/sync/${tmdbId}`);
    return response.data;
  },

  // GET /movie/sync/get/{tmdbId} — obtiene película local por tmdbId
  getByTmdbId: async (tmdbId: number): Promise<any> => {
    const response = await api.get(`/movie/sync/get/${tmdbId}`);
    return response.data;
  },
};
