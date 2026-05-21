import { useEffect } from 'react';
import { Gamepad2, ThumbsUp, SkipForward } from 'lucide-react';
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

  if (isLoading || !currentMovie) {
    return (
      <PageWrapper>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-lg">
          <div className="w-24 h-24 rounded-full bg-primary-container/10 flex items-center justify-center text-primary">
            <Gamepad2 size={48} strokeWidth={1.5} />
          </div>
          <p className="font-body-md text-on-surface-variant">Cargando película...</p>
        </div>
      </PageWrapper>
    );
  }

  const posterUrl = currentMovie.poster_path
    ? `https://image.tmdb.org/t/p/w500${currentMovie.poster_path}`
    : 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=2070&auto=format&fit=crop';

  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-xl">
        <div className="text-center mb-lg">
          <h1 className="font-display-lg text-display-lg text-on-surface mb-sm">LIKE O SKIP</h1>
          <p className="font-body-md text-on-surface-variant max-w-sm mx-auto">
            Películas aleatorias, una por una. <strong className="text-primary">LIKE</strong> la agrega
            a tu watchlist. <strong className="text-on-surface-variant">SKIP</strong> carga la siguiente.
          </p>
        </div>

        {alreadyInWatchlist && (
          <div className="bg-surface-container border border-on-surface-variant/20 rounded-lg px-md py-sm">
            <p className="text-label-caps font-label-caps text-on-surface-variant tracking-widest uppercase text-[10px]">
              ✓ Ya está en tu watchlist
            </p>
          </div>
        )}

        <div className="w-full max-w-md">
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl aspect-[2/3]">
            <img
              src={posterUrl}
              alt={currentMovie.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="text-center max-w-md">
          <h2 className="text-headline-lg font-headline-lg text-on-surface mb-xs">
            {currentMovie.title}
          </h2>
          {currentMovie.release_date && (
            <p className="text-label-caps font-label-caps text-on-surface-variant tracking-widest mb-md">
              {new Date(currentMovie.release_date).getFullYear()}
            </p>
          )}
          <p className="text-body-md font-body-md text-on-surface-variant line-clamp-3">
            {currentMovie.overview || 'Sin descripción disponible'}
          </p>
        </div>

        <div className="flex gap-lg">
          <button
            onClick={skip}
            disabled={isActing}
            className="flex items-center gap-sm px-lg py-md rounded-xl bg-surface-container border border-white/10 text-on-surface font-label-caps text-label-caps hover:border-white/30 transition-colors disabled:opacity-50"
          >
            <SkipForward size={20} />
            SKIP
          </button>
          <button
            onClick={like}
            disabled={isActing}
            className="flex items-center gap-sm px-lg py-md rounded-xl bg-primary-container text-white font-label-caps text-label-caps hover:bg-primary-container/80 transition-colors disabled:opacity-50 shadow-lg shadow-primary-container/20"
          >
            <ThumbsUp size={20} />
            LIKE
          </button>
        </div>

        <Link
          to="/watchlist"
          className="font-label-caps text-label-caps text-primary hover:underline text-[11px] mt-lg"
        >
          Ver mi Watchlist →
        </Link>
      </div>
    </PageWrapper>
  );
};

