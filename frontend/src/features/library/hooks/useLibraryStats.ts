import { useState, useEffect } from 'react';
import { libraryService } from '../services/libraryService';
import { logService } from '../../log/services/logService';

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
        const [movies, logs] = await Promise.all([
          libraryService.getAll(),
          logService.getAll()
        ]);
        const currentYear = new Date().getFullYear().toString();

        setStats({
          totalWatched: logs.length,
          thisYear: logs.filter((log) => log.dateWatched?.startsWith(currentYear)).length,
          watchlistCount: movies.filter((m) => m.state === 'PLAN_TO_WATCH').length,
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
