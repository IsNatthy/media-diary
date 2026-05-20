import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, Bookmark, BookmarkCheck, BookOpen,
  Clock, Star, RotateCcw, Play, Users
} from 'lucide-react';
import { PageWrapper } from '../../../components/layout/PageWrapper';
import { LogEntryModal } from '../../library/components/LogEntryModal';
import type { TmdbMovie } from '../types';
import type { LogEntryFormData } from '../../library/components/LogEntryModal';

// ---------------------------------------------------------------------------
// Mock data – replace with tmdbService.getDetail(tmdbId) when backend is ready
// ---------------------------------------------------------------------------
const MOCK_MOVIES: Record<string, TmdbMovie> = {
  default: {
    tmdbId: 101,
    title: 'Dune: Part Two',
    originalTitle: 'Dune: Part Two',
    year: 2024,
    posterPath: null,
    backdropPath: null,
    overview:
      'Paul Atreides se une a los Fremen y comienza un viaje espiritual y marcial para convertirse en Muad\'Dib, mientras intenta evitar el terrible pero inevitable futuro que sólo él puede prever.',
    genres: ['Ciencia ficción', 'Aventura', 'Drama'],
    voteAverage: 8.5,
    runtime: 166,
    director: 'Denis Villeneuve',
    cast: [
      { id: 1, name: 'Timothée Chalamet',  character: 'Paul Atreides',    profilePath: null },
      { id: 2, name: 'Zendaya',            character: 'Chani',             profilePath: null },
      { id: 3, name: 'Rebecca Ferguson',   character: 'Lady Jessica',      profilePath: null },
      { id: 4, name: 'Josh Brolin',        character: 'Gurney Halleck',    profilePath: null },
      { id: 5, name: 'Austin Butler',      character: 'Feyd-Rautha',       profilePath: null },
      { id: 6, name: 'Florence Pugh',      character: 'Princess Irulan',   profilePath: null },
    ],
  },
};

const PLACEHOLDER_BACKDROP =
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop';
const PLACEHOLDER_POSTER =
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=800&auto=format&fit=crop';
const PLACEHOLDER_CAST =
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop';

// ---------------------------------------------------------------------------

export const MovieDetailPage = () => {
  const { tmdbId } = useParams<{ tmdbId: string }>();
  const movie = MOCK_MOVIES[tmdbId ?? ''] ?? MOCK_MOVIES.default;

  const [inWatchlist,   setInWatchlist]   = useState(false);
  const [logModalOpen,  setLogModalOpen]  = useState(false);
  const [savedEntry,    setSavedEntry]    = useState<LogEntryFormData | null>(null);

  const backdropUrl = movie.backdropPath
    ? `https://image.tmdb.org/t/p/original${movie.backdropPath}`
    : PLACEHOLDER_BACKDROP;

  const posterUrl = movie.posterPath
    ? `https://image.tmdb.org/t/p/w500${movie.posterPath}`
    : PLACEHOLDER_POSTER;

  const formatRuntime = (mins?: number | null) => {
    if (!mins) return null;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  const handleSaveLog = (data: LogEntryFormData) => {
    setSavedEntry(data);
    setLogModalOpen(false);
    // TODO: call libraryService.createEntry(data) when backend is ready
    console.log('Log entry saved:', data);
  };

  const alreadyLogged = savedEntry !== null;

  return (
    <>
      {/* Full-width backdrop hero */}
      <div className="relative w-full h-[55vh] min-h-[380px] overflow-hidden">
        <img
          src={backdropUrl}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Multi-layer gradient for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />

        {/* Back button */}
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

      {/* Main content — overlaps the hero */}
      <PageWrapper>
        <div className="-mt-40 relative z-10">
          <div className="flex flex-col md:flex-row gap-lg">

            {/* Poster */}
            <div className="shrink-0 w-40 md:w-56 mx-auto md:mx-0">
              <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl aspect-[2/3]">
                <img
                  src={posterUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-md flex-1 pt-0 md:pt-10">

              {/* Genres */}
              <div className="flex flex-wrap gap-xs">
                {movie.genres.map(g => (
                  <span
                    key={g}
                    className="px-sm py-xs rounded-full bg-surface-container border border-white/10 text-label-caps font-label-caps text-on-surface-variant tracking-widest text-[10px] uppercase"
                  >
                    {g}
                  </span>
                ))}
              </div>

              {/* Title */}
              <div>
                <h1 className="text-display-lg font-display-lg text-on-background leading-tight">
                  {movie.title}
                </h1>
                {movie.title !== movie.originalTitle && (
                  <p className="text-label-caps font-label-caps text-on-surface-variant mt-xs tracking-widest">
                    {movie.originalTitle}
                  </p>
                )}
              </div>

              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-md text-on-surface-variant text-body-md font-body-md">
                {movie.year && <span>{movie.year}</span>}
                {movie.runtime && (
                  <span className="flex items-center gap-xs">
                    <Clock size={14} />
                    {formatRuntime(movie.runtime)}
                  </span>
                )}
                {movie.director && (
                  <span className="flex items-center gap-xs">
                    <Play size={14} />
                    {movie.director}
                  </span>
                )}
                <span className="flex items-center gap-xs text-secondary">
                  <Star size={14} className="fill-secondary" />
                  {movie.voteAverage.toFixed(1)}
                </span>
              </div>

              {/* Already logged banner */}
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

              {/* Action buttons */}
              <div className="flex flex-wrap gap-sm">
                <button
                  onClick={() => setLogModalOpen(true)}
                  className="flex items-center gap-sm px-md py-sm rounded-xl bg-primary-container text-white font-label-caps text-label-caps hover:bg-primary-container/80 transition-all shadow-lg shadow-primary-container/20"
                >
                  <BookOpen size={16} />
                  {alreadyLogged ? 'EDITAR RESEÑA' : 'REGISTRAR EN MI DIARIO'}
                </button>

                <button
                  onClick={() => setInWatchlist(prev => !prev)}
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

          {/* Divider */}
          <div className="border-t border-white/5 mt-xl" />

          {/* Overview */}
          <section className="mt-lg">
            <h2 className="text-headline-md font-headline-md text-on-background mb-md">Sinopsis</h2>
            <p className="text-body-md font-body-md text-on-surface-variant max-w-3xl leading-relaxed">
              {movie.overview || 'Sin sinopsis disponible.'}
            </p>
          </section>

          {/* Cast */}
          {movie.cast && movie.cast.length > 0 && (
            <section className="mt-xl">
              <h2 className="text-headline-md font-headline-md text-on-background mb-md flex items-center gap-sm">
                <Users size={22} />
                Reparto principal
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-gutter">
                {movie.cast.map(member => {
                  const profileUrl = member.profilePath
                    ? `https://image.tmdb.org/t/p/w185${member.profilePath}`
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

      {/* Log Entry Modal */}
      <LogEntryModal
        isOpen={logModalOpen}
        movieTitle={movie.title}
        moviePosterPath={movie.posterPath}
        onClose={() => setLogModalOpen(false)}
        onSave={handleSaveLog}
        initialData={savedEntry ?? undefined}
      />
    </>
  );
};
