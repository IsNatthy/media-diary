import { useState, useEffect } from 'react';
import { tmdbService } from '../services/tmdbService';
import type { TmdbSearchResult } from '../types';

export const usePopular = () => {
  const [movies, setMovies] = useState<TmdbSearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPopular = async () => {
      try {
        const data = await tmdbService.getPopular();
        setMovies(data);
      } catch {
        // RF-05-04 — degradación elegante ante fallo de TMDB
        setError('No se pudo cargar el catálogo. Intenta más tarde.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchPopular();
  }, []);

  return { movies, isLoading, error };
};
