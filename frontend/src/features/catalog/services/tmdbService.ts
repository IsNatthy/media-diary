import api from '../../../lib/api';
import type { TmdbMovie, TmdbSearchResult, SearchParams } from '../types';

export const tmdbService = {
  // GET /api/tmdb/popular 
  getPopular: async (): Promise<TmdbSearchResult[]> => {
    const response = await api.get<TmdbSearchResult[]>('/tmdb/popular');
    return response.data;
  },

  // GET /api/tmdb/search?query=
  search: async ({ query, page = 1 }: SearchParams): Promise<TmdbSearchResult[]> => {
    const response = await api.get<TmdbSearchResult[]>('/tmdb/search', {
      params: { query, page },
    });
    return response.data;
  },

  // GET /api/tmdb/movie/{tmdbId} — detalle completo
  getDetail: async (tmdbId: number): Promise<TmdbMovie> => {
    const response = await api.get<TmdbMovie>(`/tmdb/movie/${tmdbId}`);
    return response.data;
  },
};
