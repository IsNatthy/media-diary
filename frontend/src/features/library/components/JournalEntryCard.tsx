import React from 'react';
import { Star, Trash2, RotateCcw } from 'lucide-react';

export interface JournalEntry {
  id: string;
  movieId: number;
  movieTitle: string;
  posterPath: string | null;
  dateWatched: string;
  rating: number;
  review: string;
  isRewatch?: boolean;
}

interface Props {
  entry: JournalEntry;
  onDeleteClick: (id: string) => void;
  onCardClick: (entry: JournalEntry) => void;
}

export const formatJournalEntryDate = (dateWatched: string) => {
  const parsed = new Date(dateWatched);
  if (Number.isNaN(parsed.getTime())) return dateWatched;

  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed).toUpperCase();
};

export const JournalEntryCard: React.FC<Props> = ({ entry, onDeleteClick, onCardClick }) => {
  const posterUrl = entry.posterPath 
    ? `https://image.tmdb.org/t/p/w500${entry.posterPath}` 
    : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop'; // fallback
    
  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onCardClick(entry);
    }
  };

  return (
    <article
      className="bg-[#121212] border border-white/5 rounded-xl overflow-hidden flex flex-col hover:bg-surface-container-high transition-colors duration-300 cursor-pointer"
      onClick={() => onCardClick(entry)}
      onKeyDown={handleCardKeyDown}
      role="button"
      tabIndex={0}
    >
      <div className="h-64 relative w-full">
        <img 
          alt={entry.movieTitle} 
          className="w-full h-full object-cover" 
          src={posterUrl} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
        <div className="absolute bottom-base left-sm right-sm flex justify-between items-end">
          <div>
            <h2 className="text-title-sm font-title-sm text-on-background">{entry.movieTitle}</h2>
            <p className="text-label-caps font-label-caps text-on-surface-variant mt-xs">
              {formatJournalEntryDate(entry.dateWatched)}
            </p>
          </div>
          <div className="flex gap-xs text-secondary-container">
            {/* Simple star rendering logic based on rating up to 5 */}
            {Array.from({ length: 5 }).map((_, i) => (
              <Star 
                key={i} 
                size={16} 
                className={`${i < Math.floor(entry.rating) ? 'fill-secondary-container' : 'text-on-surface-variant'} ${i < entry.rating && i >= Math.floor(entry.rating) ? 'fill-secondary-container/50' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="p-sm flex-grow bg-surface-container-low/50">
        <p className="text-body-md font-body-md text-on-surface line-clamp-4">
          {entry.review}
        </p>
      </div>
      <div className="p-sm flex justify-end border-t border-white/5">
        <button 
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onDeleteClick(entry.id);
          }}
          className="text-on-surface-variant hover:text-error transition-colors flex items-center gap-xs"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </article>
  );
};
