import { useState, useCallback } from 'react';
import { gameService } from '../services/gameService';
import type { GameMovie } from '../types';

export const useGame = () => {
  const [currentMovie, setCurrentMovie] = useState<GameMovie | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isActing, setIsActing] = useState(false);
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

  const like = async () => {
    if (!currentMovie) return;
    setIsActing(true);
    try {
      const added = await gameService.like(currentMovie.id);
      if (!added) {
        setAlreadyInWatchlist(true);
      }
    } catch (err: any) {
      const message = err.message || 'Error al guardar en watchlist';
      if (message.includes('ya existe')) {
        setAlreadyInWatchlist(true);
      } else {
        setError(message);
      }
    } finally {
      setIsActing(false);
      await fetchNext();
    }
  };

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
