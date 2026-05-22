import { useState, useEffect, useMemo } from 'react';
import { libraryService } from '../services/libraryService';
import type { UserMovie, LibraryFilterParams, UpdateMovieRequest } from '../types';

export const useLibrary = (filters?: LibraryFilterParams) => {
  const [movies, setMovies] = useState<UserMovie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await libraryService.getAll();
      setMovies(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al cargar la biblioteca.');
    } finally {
      setIsLoading(false);
    }
  };

  // RF-06-04, RF-08-02 — actualización optimista
  const updateMovie = async (id: number, data: UpdateMovieRequest): Promise<boolean> => {
    try {
      const updated = await libraryService.update(id, data);
      setMovies((prev) => prev.map((m) => (m.id === id ? updated : m)));
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al actualizar la película.');
      return false;
    }
  };

  // RF-03-03 — eliminación con actualización de UI sin recarga
  const deleteMovie = async (id: number): Promise<boolean> => {
    try {
      await libraryService.delete(id);
      setMovies((prev) => prev.filter((m) => m.id !== id));
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al eliminar la película.');
      return false;
    }
  };

  // RF-02-03, RF-02-04 — filtrado local sobre datos ya cargados
  const filteredMovies = useMemo(() => {
    let result = movies;
    if (filters?.state) {
      result = result.filter((m) => m.state === filters.state);
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      result = result.filter((m) => ((m as any).title || (m as any).movieTitle || '').toLowerCase().includes(q));
    }
    return result;
  }, [movies, filters?.state, filters?.search]);

  useEffect(() => {
    fetchMovies();
  }, []);

  return {
    movies: filteredMovies,
    allMovies: movies,
    isLoading,
    error,
    updateMovie,
    deleteMovie,
    refreshLibrary: fetchMovies,
  };
};
