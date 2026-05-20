import React from 'react';
import type { TmdbMovie, TmdbSearchResult } from '../types';
import { Star, BookmarkMinus, BookmarkCheck } from 'lucide-react';

interface Props {
  movie: TmdbMovie | TmdbSearchResult;
  mode?: 'catalog' | 'watchlist';
  isInWatchlist?: boolean;
  onBookmarkClick?: (e: React.MouseEvent) => void;
  onCardClick?: () => void;
}

export const MovieCard: React.FC<Props> = ({ 
  movie, 
  mode = 'catalog', 
  isInWatchlist = false,
  onBookmarkClick,
  onCardClick
}) => {
  // If we don't have a real image, use a placeholder
  const posterUrl = movie.posterPath 
    ? `https://image.tmdb.org/t/p/w500${movie.posterPath}` 
    : 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=2070&auto=format&fit=crop'; // Cinematic placeholder

  // Type guard to check if it's a detailed movie
  const isDetailed = (m: any): m is TmdbMovie => 'voteAverage' in m;
  
  const rating = isDetailed(movie) ? movie.voteAverage : null;
  const genres = isDetailed(movie) ? movie.genres : [];
  const isClickable = Boolean(onCardClick);

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onCardClick) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onCardClick();
    }
  };

  if (mode === 'watchlist') {
    return (
      <div
        className="group relative rounded-lg overflow-hidden bg-surface-container-low border border-white/5 aspect-[2/3] cursor-pointer"
        onClick={onCardClick}
        onKeyDown={handleCardKeyDown}
        role={isClickable ? 'button' : undefined}
        tabIndex={isClickable ? 0 : undefined}
      >
        <img 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          src={posterUrl} 
          alt={movie.title} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-sm md:p-md z-10">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="text-title-sm font-title-sm text-on-surface mb-xs line-clamp-1">{movie.title}</h3>
              <p className="text-label-caps font-label-caps text-on-surface-variant">
                {movie.year || 'Desconocido'} {genres.length > 0 && `• ${genres[0]}`}
              </p>
            </div>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onBookmarkClick?.(event);
              }}
              className={`p-2 rounded-full backdrop-blur-md transition-colors flex items-center justify-center border ${
                isInWatchlist 
                  ? 'bg-primary-container text-white hover:bg-primary-container/80 border-transparent' 
                  : 'bg-surface/50 text-on-surface hover:bg-surface border-white/10'
              }`}
            >
              {isInWatchlist ? <BookmarkCheck size={20} /> : <BookmarkMinus size={20} />}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Catalog Mode
  return (
    <div className="snap-start shrink-0 w-[200px] md:w-[240px] flex flex-col gap-sm group cursor-pointer">
      <div className="relative w-full aspect-[2/3] rounded-lg overflow-hidden bg-surface-container-low border border-white/5 group-hover:border-white/20 transition-colors">
        <img 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          src={posterUrl} 
          alt={movie.title} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
        
        {isInWatchlist && (
          <div className="absolute top-sm right-sm px-sm py-xs rounded-full bg-surface/50 backdrop-blur-md border border-primary-container/30 flex items-center gap-xs z-10">
            <div className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></div>
            <span className="text-[10px] font-label-caps tracking-wider text-on-surface">En watchlist</span>
          </div>
        )}
      </div>
      <div>
        <h3 className="text-title-sm font-title-sm text-on-surface truncate">{movie.title}</h3>
        
        <div className="flex items-center gap-xs text-secondary mt-xs">
          {rating ? (
            <div className="flex items-center gap-xs text-secondary mt-xs text-[14px]">
              <Star className="fill-secondary text-secondary" size={14} />
              <span className="text-on-surface-variant">{rating.toFixed(1)}</span>
            </div>
          ) : (
            <div className="flex items-center gap-xs text-on-surface-variant text-[14px] mt-xs font-body-md">
              <span>{movie.year || 'Desconocido'}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
