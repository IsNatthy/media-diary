import { useEffect } from 'react';
import { Gamepad2, Star, Heart, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../../../components/layout/PageWrapper';
import { useGame } from '../hooks/useGame';

export const GamePage = () => {
  const { currentMovie, isLoading, isActing, error, alreadyInWatchlist, fetchNext, like, skip } = useGame();

  useEffect(() => {
    fetchNext();
  }, []);

  if (error && !currentMovie) {
    return (
      <PageWrapper>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-lg">
          <div className="w-24 h-24 rounded-full bg-error/10 flex items-center justify-center text-error">
            <Gamepad2 size={48} strokeWidth={1.5} />
          </div>
          <div>
            <h1 className="font-display-lg text-display-lg text-on-surface mb-sm">Error</h1>
            <p className="font-body-md text-on-surface-variant max-w-sm mx-auto">{error}</p>
          </div>
          <button
            onClick={() => fetchNext()}
            className="px-md py-sm bg-primary-container text-white font-label-caps text-label-caps rounded-lg hover:bg-primary-container/80 transition-colors"
          >
            Reintentar
          </button>
        </div>
      </PageWrapper>
    );
  }

  if (isLoading && !currentMovie) {
    return (
      <PageWrapper>
        <div className="flex flex-col items-center justify-center min-h-[80vh] gap-lg">
          <div className="w-full max-w-[380px] h-[580px] rounded-xl bg-surface-container-low border border-white/10 animate-pulse" />
          <p className="font-body-md text-on-surface-variant text-sm">Cargando película...</p>
        </div>
      </PageWrapper>
    );
  }

  if (!currentMovie) return null;

  const posterUrl = currentMovie.poster_path
    ? `https://image.tmdb.org/t/p/w500${currentMovie.poster_path}`
    : 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=2070&auto=format&fit=crop';

  const year = currentMovie.release_date
    ? new Date(currentMovie.release_date).getFullYear()
    : null;

  const primaryGenre = currentMovie.genres?.[0] ?? null;
  const secondaryGenre = currentMovie.genres?.[1] ?? null;

  const rating = currentMovie.vote_average
    ? currentMovie.vote_average.toFixed(1)
    : null;

  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-md px-margin">

        <div className="text-center mb-sm">
          <h1 className="font-display-lg text-display-lg text-on-surface">LIKE O SKIP</h1>
          <p className="font-body-md text-on-surface-variant text-sm mt-xs">
            <strong className="text-primary">LIKE</strong> agrega a tu watchlist ·{' '}
            <strong className="text-on-surface-variant/70">SKIP</strong> carga la siguiente
          </p>
        </div>

        <div className="relative w-full max-w-[380px] h-[580px] rounded-xl overflow-hidden bg-surface-container-low border border-white/10 shadow-2xl shadow-black/60">

          <div
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
            style={{
              backgroundImage: `url('${posterUrl}')`,
              opacity: isLoading ? 0.4 : 1,
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />

          {primaryGenre && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
              <span className="font-label-caps text-label-caps text-primary">{primaryGenre}</span>
            </div>
          )}

          {alreadyInWatchlist && (
            <div className="absolute top-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full border border-secondary-container/40">
              <span className="font-label-caps text-label-caps text-secondary-container">✓ En tu watchlist</span>
            </div>
          )}

          <div className="absolute inset-0 flex flex-col justify-end p-6">

            <div className="mb-8">
              <h2 className="font-headline-md text-headline-md text-on-primary-container leading-tight mb-2">
                {currentMovie.title}
              </h2>

              <div className="flex items-center gap-2 font-label-caps text-label-caps text-on-surface-variant mb-3">
                {year && <span>{year}</span>}
                {year && secondaryGenre && <span>•</span>}
                {secondaryGenre && <span>{secondaryGenre}</span>}
                {rating && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-secondary-container">
                      <Star size={12} fill="currentColor" strokeWidth={0} />
                      {rating}
                    </span>
                  </>
                )}
              </div>

              <p className="font-body-md text-body-md text-on-surface line-clamp-3 leading-relaxed opacity-90">
                {currentMovie.overview || 'Sin descripción disponible.'}
              </p>
            </div>

            <div className="flex justify-center items-center gap-10 pb-2">
              <button
                id="game-skip-btn"
                onClick={skip}
                disabled={isActing || isLoading}
                className="w-16 h-16 rounded-full bg-surface-variant border border-white/10 flex items-center justify-center text-on-surface hover:bg-surface-bright hover:scale-105 transition-all duration-200 shadow-xl shadow-black/30 disabled:opacity-40"
                aria-label="Skip"
              >
                <X size={28} strokeWidth={2} />
              </button>

              <button
                id="game-like-btn"
                onClick={like}
                disabled={isActing || isLoading}
                className="w-20 h-20 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container hover:opacity-90 hover:scale-110 transition-all duration-200 shadow-xl shadow-primary-container/30 disabled:opacity-40"
                aria-label="Like"
              >
                <Heart size={36} fill="currentColor" strokeWidth={0} />
              </button>
            </div>
          </div>

          {isLoading && currentMovie && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-xl">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>

        <Link
          to="/watchlist"
          className="font-label-caps text-label-caps text-primary hover:underline text-[11px] mt-sm opacity-70 hover:opacity-100 transition-opacity"
        >
          Ver mi Watchlist →
        </Link>

      </div>
    </PageWrapper>
  );
};


