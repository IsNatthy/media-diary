import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, Bookmark, BookmarkCheck, BookOpen,
  Clock, Star, RotateCcw, Play, Users
} from 'lucide-react';
import { PageWrapper } from '../../../components/layout/PageWrapper';
import { LogEntryModal } from '../../library/components/LogEntryModal';
import { tmdbService } from '../services/tmdbService';
import { movieService } from '../services/movieService';
import { libraryService } from '../../library/services/libraryService';
import { logService } from '../../log/services/logService';
import { posterUrl as getPosterUrl } from '../../../lib/tmdb';
import type { TmdbMovie } from '../types';
import type { LogEntryFormData } from '../../library/components/LogEntryModal';

const PLACEHOLDER_BACKDROP = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop';
const PLACEHOLDER_POSTER = 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=800&auto=format&fit=crop';
const PLACEHOLDER_CAST = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop';

export const MovieDetailPage = () => {
  const { tmdbId: tmdbIdParam } = useParams<{ tmdbId: string }>();
  const tmdbId = Number(tmdbIdParam);

  const [movie, setMovie] = useState<TmdbMovie | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [inWatchlist, setInWatchlist] = useState(false);
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [savedEntry, setSavedEntry] = useState<LogEntryFormData | null>(null);

  useEffect(() => {
    const fetchMovieAndCheckWatchlist = async () => {
      try {
        setIsLoading(true);
        const data = await tmdbService.getDetail(tmdbId);
        setMovie(data);
        
        // Verificar si ya está en watchlist
        const allMovies = await libraryService.getAll();
        const exists = allMovies.some(m => m.tmdbId === tmdbId && m.state === 'PLAN_TO_WATCH');
        setInWatchlist(exists);
        
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al cargar película');
        setMovie(null);
      } finally {
        setIsLoading(false);
      }
    };

    if (tmdbId) fetchMovieAndCheckWatchlist();
  }, [tmdbId]);

  const backdropUrl = movie?.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : PLACEHOLDER_BACKDROP;

  const posterUrlValue = movie?.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : PLACEHOLDER_POSTER;

  const formatRuntime = (mins?: number | null) => {
    if (!mins) return null;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  const handleSaveLog = async (data: LogEntryFormData) => {
    try {
      if (!movie) return;
      
      const { id: movieId } = await movieService.sync(tmdbId);
      
      await logService.create({
        movieId,
        rating: data.rating,
        body: data.review,
        dateWatched: data.dateWatched,
        isRewatch: data.isRewatch,
      });
      
      setSavedEntry(data);
      setLogModalOpen(false);
    } catch (err) {
      console.error('Error al guardar entrada:', err);
    }
  };

  const handleAddToWatchlist = async () => {
    try {
      if (!movie || inWatchlist) return;
      
      await libraryService.add(tmdbId, 'PLAN_TO_WATCH');
      
      setInWatchlist(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al añadir a watchlist';
      if (message.includes('ya existe')) {
        setInWatchlist(true);
      }
    }
  };

  const handleRemoveFromWatchlist = async () => {
    try {
      if (!movie || !inWatchlist) return;
      
      // Obtener el movieId local sincronizado
      const { id: movieId } = await movieService.sync(tmdbId);
      
      await libraryService.deleteByMovieId(movieId);
      
      setInWatchlist(false);
    } catch (err) {
      console.error('Error al eliminar de watchlist:', err);
    }
  };

  const alreadyLogged = savedEntry !== null;

  if (isLoading) {
    return (
      <PageWrapper>
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-body-md font-body-md text-on-surface-variant">Cargando...</p>
        </div>
      </PageWrapper>
    );
  }

  if (error || !movie) {
    return (
      <PageWrapper>
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-body-md font-body-md text-error">{error || 'Película no encontrada'}</p>
        </div>
      </PageWrapper>
    );
  }

  return (
    <>
      <div className="relative w-full h-[55vh] min-h-[380px] overflow-hidden">
        <img
          src={backdropUrl}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />

        <div className="absolute top-6 left-6 z-10">
          <Link
            to="/catalog"
            className="flex items-center gap-xs text-on-surface-variant hover:text-on-surface transition-colors text-label-caps font-label-caps bg-surface/40 backdrop-blur-md border border-white/10 px-sm py-xs rounded-full"
          >
            <ArrowLeft size={14} />
            Catálogo
          </Link>
        </div>
      </div>

      <PageWrapper>
        <div className="-mt-40 relative z-10">
          <div className="flex flex-col md:flex-row gap-lg">
            <div className="shrink-0 w-40 md:w-56 mx-auto md:mx-0">
              <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl aspect-[2/3]">
                <img
                  src={posterUrlValue}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-md flex-1 pt-0 md:pt-10">
              {movie.genres && movie.genres.length > 0 && (
                <div className="flex flex-wrap gap-xs">
                  {(movie.genres as any[]).map((g: any) => (
                    <span
                      key={g.id}
                      className="px-sm py-xs rounded-full bg-surface-container border border-white/10 text-label-caps font-label-caps text-on-surface-variant tracking-widest text-[10px] uppercase"
                    >
                      {g.name}
                    </span>
                  ))}
                </div>
              )}

              <div>
                <h1 className="text-display-lg font-display-lg text-on-background leading-tight">
                  {movie.title}
                </h1>
                {movie.original_title && movie.title !== movie.original_title && (
                  <p className="text-label-caps font-label-caps text-on-surface-variant mt-xs tracking-widest">
                    {movie.original_title}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-md text-on-surface-variant text-body-md font-body-md">
                {movie.release_date && <span>{new Date(movie.release_date).getFullYear()}</span>}
                {movie.runtime && (
                  <span className="flex items-center gap-xs">
                    <Clock size={14} />
                    {formatRuntime(movie.runtime)}
                  </span>
                )}
                <span className="flex items-center gap-xs text-secondary">
                  <Star size={14} className="fill-secondary" />
                  {(movie.vote_average || 0).toFixed(1)}
                </span>
              </div>

              {alreadyLogged && savedEntry && (
                <div className="flex items-center gap-sm bg-surface-container border border-white/10 rounded-xl px-md py-sm">
                  <RotateCcw size={14} className="text-primary shrink-0" />
                  <div>
                    <p className="text-label-caps font-label-caps text-primary tracking-widest uppercase text-[10px]">
                      Registrada en tu diario
                    </p>
                    <div className="flex gap-xs mt-xs">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={i < savedEntry.rating
                            ? 'fill-secondary-container text-secondary-container'
                            : 'text-on-surface-variant/30 fill-transparent'}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-sm">
                <button
                  onClick={() => setLogModalOpen(true)}
                  className="flex items-center gap-sm px-md py-sm rounded-xl bg-primary-container text-white font-label-caps text-label-caps hover:bg-primary-container/80 transition-all shadow-lg shadow-primary-container/20"
                >
                  <BookOpen size={16} />
                  {alreadyLogged ? 'EDITAR RESEÑA' : 'REGISTRAR EN MI DIARIO'}
                </button>

                <button
                  onClick={() => {
                    if (inWatchlist) {
                      handleRemoveFromWatchlist();
                    } else {
                      handleAddToWatchlist();
                    }
                  }}
                  className={`flex items-center gap-sm px-md py-sm rounded-xl font-label-caps text-label-caps transition-all border ${
                    inWatchlist
                      ? 'bg-surface-container border-primary-container/50 text-primary-container'
                      : 'bg-surface-container border-white/10 text-on-surface-variant hover:border-white/30 hover:text-on-surface'
                  }`}
                >
                  {inWatchlist ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                  {inWatchlist ? 'EN WATCHLIST' : 'AÑADIR A WATCHLIST'}
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 mt-xl" />

          <section className="mt-lg">
            <h2 className="text-headline-md font-headline-md text-on-background mb-md">Sinopsis</h2>
            <p className="text-body-md font-body-md text-on-surface-variant max-w-3xl leading-relaxed">
              {movie.overview || 'Sin sinopsis disponible.'}
            </p>
          </section>

          {movie.credits?.cast && movie.credits.cast.length > 0 && (
            <section className="mt-xl">
              <h2 className="text-headline-md font-headline-md text-on-background mb-md flex items-center gap-sm">
                <Users size={22} />
                Reparto principal
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-gutter">
                {movie.credits.cast.slice(0, 12).map(member => {
                  const profileUrl = member.profile_path
                    ? `https://image.tmdb.org/t/p/w185${member.profile_path}`
                    : PLACEHOLDER_CAST;
                  return (
                    <div key={member.id} className="flex flex-col gap-xs group">
                      <div className="aspect-square rounded-xl overflow-hidden bg-surface-container border border-white/5 group-hover:border-white/20 transition-colors">
                        <img
                          src={profileUrl}
                          alt={member.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div>
                        <p className="text-label-caps font-label-caps text-on-surface tracking-wider text-[11px] line-clamp-1">
                          {member.name}
                        </p>
                        <p className="text-[10px] text-on-surface-variant/60 line-clamp-1 mt-[2px]">
                          {member.character}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </PageWrapper>

      <LogEntryModal
        isOpen={logModalOpen}
        movieTitle={movie.title}
        moviePosterPath={movie.poster_path}
        onClose={() => setLogModalOpen(false)}
        onSave={handleSaveLog}
        initialData={savedEntry ?? undefined}
      />
    </>
  );
};

