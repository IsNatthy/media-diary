import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper } from '../../../components/layout/PageWrapper';
import { MovieCard } from '../../catalog/components/MovieCard';
import { libraryService } from '../services/libraryService';
import { tmdbService } from '../../catalog/services/tmdbService';
import type { UserMovie } from '../types';

interface WatchlistMovie extends UserMovie {
  posterPath?: string | null;
  title?: string;
  releaseDate?: string | null;
  voteAverage?: number | null;
}

export const WatchlistPage = () => {
  const navigate = useNavigate();
  const [watchlist, setWatchlist] = useState<WatchlistMovie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadWatchlist = async () => {
      try {
        setIsLoading(true);
        const data = await libraryService.getAll();
        const filtered = data.filter(m => m.state === 'PLAN_TO_WATCH');
        
        const enriched = await Promise.all(
          filtered.map(async (movie) => {
            try {
              const tmdbData = await tmdbService.getDetail(movie.tmdbId);
              return {
                ...movie,
                posterPath: tmdbData.poster_path,
                title: tmdbData.title,
                releaseDate: tmdbData.release_date ?? null,
                voteAverage: tmdbData.vote_average ?? null,
              };
            } catch {
              return { ...movie, posterPath: null, title: 'Película desconocida', releaseDate: null, voteAverage: null };
            }
          })
        );
        
        setWatchlist(enriched);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al cargar watchlist');
      } finally {
        setIsLoading(false);
      }
    };

    loadWatchlist();
  }, []);

  const handleBookmarkClick = async (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    try {
      const movie = watchlist.find(m => m.id === id);
      if (movie) {
        await libraryService.delete(id);
        setWatchlist(prev => prev.filter(m => m.id !== id));
      }
    } catch (err) {
      console.error('Error al eliminar de watchlist:', err);
    }
  };

  if (isLoading) {
    return (
      <PageWrapper>
        <p className="text-body-md font-body-md text-on-surface-variant">Cargando watchlist...</p>
      </PageWrapper>
    );
  }

  if (error) {
    return (
      <PageWrapper>
        <p className="text-body-md font-body-md text-error">{error}</p>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <header className="mb-lg">
        <h1 className="text-display-lg font-display-lg text-on-surface mb-sm">Mi Watchlist</h1>
        <p className="text-body-md font-body-md text-on-surface-variant max-w-2xl">
          Películas que has guardado para ver después. Una colección seleccionada de anticipación cinematográfica.
        </p>
      </header>

      {watchlist.length === 0 ? (
        <p className="text-body-md font-body-md text-on-surface-variant">Sin películas en tu watchlist aún.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter lg:gap-md">
          {watchlist.map((movie) => (
            <MovieCard 
              key={movie.id} 
              movie={{
                id: movie.tmdbId,
                title: movie.title || 'Película desconocida',
                poster_path: movie.posterPath || null,
                backdrop_path: null,
                overview: '',
                release_date: movie.releaseDate ?? undefined,
                vote_average: movie.voteAverage ?? undefined,
              }}
              mode="watchlist" 
              isInWatchlist
              onBookmarkClick={(e) => handleBookmarkClick(e, movie.id)}
              onCardClick={() => navigate(`/movies/${movie.tmdbId}`)}
            />
          ))}
        </div>
      )}
    </PageWrapper>
  );
};

