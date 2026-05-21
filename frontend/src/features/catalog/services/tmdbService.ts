import type { TmdbMovie, TmdbSearchResult, SearchParams } from '../types';

const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL ?? 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY ?? '';

export const tmdbService = {
  getPopular: async (page = 1): Promise<TmdbSearchResult[]> => {
    if (!API_KEY) throw new Error('VITE_TMDB_API_KEY no configurada');
    const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-ES&page=${page}`);
    if (!res.ok) throw new Error('TMDB popular failed');
    const data = await res.json();
    return data.results || [];
  },

  search: async ({ query, page = 1 }: SearchParams): Promise<TmdbSearchResult[]> => {
    if (!API_KEY) throw new Error('VITE_TMDB_API_KEY no configurada');
    const res = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=es-ES&page=${page}`
    );
    if (!res.ok) throw new Error('TMDB search failed');
    const data = await res.json();
    return data.results || [];
  },

  getDetail: async (tmdbId: number): Promise<TmdbMovie> => {
    if (!API_KEY) throw new Error('VITE_TMDB_API_KEY no configurada');
    const res = await fetch(`${BASE_URL}/movie/${tmdbId}?api_key=${API_KEY}&language=es-ES`);
    if (!res.ok) throw new Error('TMDB detail failed');
    return res.json();
  },
};

