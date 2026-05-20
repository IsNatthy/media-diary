import { useState, useEffect } from 'react';
import { libraryService } from '../services/libraryService';

// Estadísticas calculadas en frontend desde los datos de la biblioteca
// (no requiere endpoint dedicado — se deriva de GET /api/movies)
export interface LibraryStats {
  totalWatched: number;
  thisYear: number;
  watchlistCount: number;
}

export const useLibraryStats = () => {
  const [stats, setStats] = useState<LibraryStats>({
    totalWatched: 0,
    thisYear: 0,
    watchlistCount: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const movies = await libraryService.getAll();
        const currentYear = new Date().getFullYear().toString();

        setStats({
          totalWatched: movies.filter((m) => m.state === 'watched').length,
          thisYear: movies.filter(
            (m) => m.state === 'watched' && m.dateWatched?.startsWith(currentYear)
          ).length,
          watchlistCount: movies.filter((m) => m.state === 'watchlist').length,
        });
      } catch {
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { stats, isLoading };
};
