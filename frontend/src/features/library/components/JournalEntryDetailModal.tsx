import React from 'react';
import { X, Star, BookOpen, RotateCcw, Pencil, Trash2 } from 'lucide-react';
import type { JournalEntry } from './JournalEntryCard';
import { formatJournalEntryDate } from './JournalEntryCard';

interface Props {
  isOpen: boolean;
  entry: JournalEntry | null;
  onClose: () => void;
  onEdit: (entry: JournalEntry) => void;      // Abre LogEntryModal pre-rellenado
  onDelete: (id: string) => void;             // Abre ConfirmDeleteModal
}

const PLACEHOLDER_POSTER =
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=500&auto=format&fit=crop';

export const JournalEntryDetailModal: React.FC<Props> = ({
  isOpen,
  entry,
  onClose,
  onEdit,
  onDelete,
}) => {
  if (!isOpen || !entry) return null;

  const posterUrl = entry.posterPath
    ? `https://image.tmdb.org/t/p/w500${entry.posterPath}`
    : PLACEHOLDER_POSTER;

  // Map entry rating to label
  const ratingLabel = (r: number) => {
    if (r === 0) return 'Sin calificar';
    if (r <= 1)  return 'Terrible';
    if (r <= 2)  return 'Mala';
    if (r <= 3)  return 'Regular';
    if (r <= 4)  return 'Buena';
    if (r < 5)   return 'Muy buena';
    return 'Obra maestra';
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md px-margin">
      <div className="relative bg-surface-container-high border border-white/10 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">

        {/* Poster backdrop strip */}
        <div className="relative h-36 overflow-hidden shrink-0">
          <img
            src={posterUrl}
            alt={entry.movieTitle}
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-high via-surface-container-high/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-high/60 via-transparent to-transparent" />

          {/* Poster + title overlay */}
          <div className="relative z-10 flex items-end gap-md p-md h-full">
            <img
              src={posterUrl}
              alt={entry.movieTitle}
              className="h-20 w-14 rounded-lg object-cover shadow-xl border border-white/10 shrink-0 -mb-6"
            />
            <div className="pb-2">
              <h2 className="text-title-sm font-title-sm text-on-surface line-clamp-1">{entry.movieTitle}</h2>
              <p className="text-label-caps font-label-caps text-on-surface-variant mt-xs tracking-widest uppercase text-[10px]">
                Vista el {formatJournalEntryDate(entry.dateWatched)}
              </p>
            </div>
          </div>

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-sm right-sm text-on-surface-variant hover:text-on-surface transition-colors z-20"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body — scrollable */}
        <div className="flex flex-col gap-md p-md pt-lg overflow-y-auto">

          {/* Rating */}
          <div className="flex items-center gap-sm">
            <div className="flex gap-xs">
              {Array.from({ length: 5 }).map((_, i) => {
                const full = entry.rating >= i + 1;
                const half = entry.rating >= i + 0.5 && entry.rating < i + 1;
                return (
                  <Star
                    key={i}
                    size={20}
                    className={
                      full
                        ? 'fill-secondary-container text-secondary-container'
                        : half
                        ? 'fill-secondary-container/50 text-secondary-container'
                        : 'fill-transparent text-on-surface-variant/30'
                    }
                  />
                );
              })}
            </div>
            <span className="text-body-md font-body-md text-on-surface-variant">
              {entry.rating} — {ratingLabel(entry.rating)}
            </span>
          </div>

          {/* Rewatch badge */}
          {entry.isRewatch && (
            <div className="flex items-center gap-xs text-primary text-label-caps font-label-caps tracking-widest uppercase text-[10px]">
              <RotateCcw size={12} />
              Revisión
            </div>
          )}

          {/* Review */}
          {entry.review ? (
            <div className="flex flex-col gap-xs">
              <p className="text-label-caps font-label-caps text-on-surface-variant uppercase tracking-widest text-[10px] flex items-center gap-xs">
                <BookOpen size={12} />
                Tu reseña
              </p>
              <p className="text-body-md font-body-md text-on-surface leading-relaxed">
                {entry.review}
              </p>
            </div>
          ) : (
            <p className="text-body-md font-body-md text-on-surface-variant/50 italic">
              Sin reseña escrita.
            </p>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex justify-between items-center p-md pt-sm border-t border-white/5 shrink-0">
          <button
            onClick={() => onDelete(entry.id)}
            className="flex items-center gap-xs text-on-surface-variant hover:text-error transition-colors text-label-caps font-label-caps"
          >
            <Trash2 size={16} />
            ELIMINAR
          </button>
          <button
            onClick={() => onEdit(entry)}
            className="flex items-center gap-sm px-md py-xs rounded-xl bg-primary-container text-white font-label-caps text-label-caps hover:bg-primary-container/80 transition-colors"
          >
            <Pencil size={14} />
            EDITAR RESEÑA
          </button>
        </div>
      </div>
    </div>
  );
};
