import { useState, useCallback } from 'react';
import { gameService } from '../services/gameService';
import type { GameMovie } from '../types';

export const useGame = () => {
  const [currentMovie, setCurrentMovie] = useState<GameMovie | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isActing, setIsActing] = useState(false); // cargando like/skip
  const [error, setError] = useState<string | null>(null);
  const [alreadyInWatchlist, setAlreadyInWatchlist] = useState(false);

  const fetchNext = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setAlreadyInWatchlist(false);
    try {
      const movie = await gameService.getRandom();
      setCurrentMovie(movie);
    } catch {
      setError('No se pudo cargar la siguiente película. Intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // RF-04-04 — LIKE: agregar a watchlist y cargar siguiente
  const like = async () => {
    if (!currentMovie) return;
    setIsActing(true);
    try {
      await gameService.like(currentMovie.tmdbId);
    } catch (err: any) {
      // RF-04-06 — si ya existe en biblioteca, avisar y continuar
      if (err.response?.status === 409) {
        setAlreadyInWatchlist(true);
      }
    } finally {
      setIsActing(false);
      await fetchNext();
    }
  };

  // RF-04-05 — SKIP: solo cargar siguiente, sin cambios en BD
  const skip = async () => {
    setIsActing(true);
    await fetchNext();
    setIsActing(false);
  };

  return {
    currentMovie,
    isLoading,
    isActing,
    error,
    alreadyInWatchlist,
    fetchNext,
    like,
    skip,
  };
};
