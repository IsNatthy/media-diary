import React, { useState, useEffect } from 'react';
import { X, Star, RotateCcw, Calendar, BookOpen } from 'lucide-react';

export interface LogEntryFormData {
  rating: number;          // 0.5 – 5.0
  dateWatched: string;     // ISO date string YYYY-MM-DD
  review: string;          // Hasta 1000 caracteres
  isRewatch: boolean;      // MD-HU-10 / RF-10-01
  addToWatchlist: boolean; // También la agrega a watchlist
}

interface Props {
  isOpen: boolean;
  movieTitle: string;
  moviePosterPath: string | null;
  onClose: () => void;
  onSave: (data: LogEntryFormData) => void;
  initialData?: LogEntryFormData; // Si se pasa, activa modo edición
}

const today = new Date().toISOString().split('T')[0];

const MAX_REVIEW_LENGTH = 1000;

export const LogEntryModal: React.FC<Props> = ({
  isOpen,
  movieTitle,
  moviePosterPath,
  onClose,
  onSave,
  initialData,
}) => {
  const [rating, setRating] = useState<number>(initialData?.rating ?? 0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [dateWatched, setDateWatched] = useState<string>(initialData?.dateWatched ?? today);
  const [review, setReview] = useState<string>(initialData?.review ?? '');
  const [isRewatch, setIsRewatch] = useState<boolean>(initialData?.isRewatch ?? false);

  // Re-seed state when initialData changes (opening edit mode with different entry)
  useEffect(() => {
    setRating(initialData?.rating ?? 0);
    setDateWatched(initialData?.dateWatched ?? today);
    setReview(initialData?.review ?? '');
    setIsRewatch(initialData?.isRewatch ?? false);
    setHoverRating(0);
  }, [initialData, isOpen]);

  const posterUrl = moviePosterPath
    ? `https://image.tmdb.org/t/p/w185${moviePosterPath}`
    : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=400&auto=format&fit=crop';

  if (!isOpen) return null;

  const handleStarClick = (value: number) => setRating(value);
  const handleStarHover = (value: number) => setHoverRating(value);
  const handleStarLeave = () => setHoverRating(0);

  const displayRating = hoverRating || rating;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return; // Rating obligatorio
    onSave({ rating, dateWatched, review, isRewatch, addToWatchlist: false });
  };

  const ratingLabel = (r: number) => {
    if (r === 0) return 'Sin calificar';
    if (r <= 1) return 'Terrible';
    if (r <= 2) return 'Mala';
    if (r <= 3) return 'Regular';
    if (r <= 4) return 'Buena';
    if (r < 5)  return 'Muy buena';
    return 'Obra maestra';
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md px-margin">
      <div className="relative bg-surface-container-high border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">

        {/* Header with gradient strip */}
        <div className="relative h-24 bg-gradient-to-r from-primary-container/60 via-primary/20 to-surface-container-high overflow-hidden">
          <div className="absolute inset-0 bg-surface-container-high/60 backdrop-blur-sm" />
          <div className="relative z-10 flex items-center gap-md p-md h-full">
            {/* Mini poster */}
            <img
              src={posterUrl}
              alt={movieTitle}
              className="h-16 w-11 rounded-md object-cover shadow-lg border border-white/10 shrink-0"
            />
            <div>
              <p className="text-label-caps font-label-caps text-on-surface-variant uppercase tracking-widest mb-xs">
                Registrar en Mi Diario
              </p>
              <h2 className="text-title-sm font-title-sm text-on-surface line-clamp-1">{movieTitle}</h2>
            </div>
          </div>
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-sm right-sm text-on-surface-variant hover:text-on-surface transition-colors z-20"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-md flex flex-col gap-md">

          {/* Star rating */}
          <div className="flex flex-col gap-xs">
            <label className="text-label-caps font-label-caps text-on-surface-variant uppercase tracking-widest">
              Calificación <span className="text-error">*</span>
            </label>
            <div className="flex items-center gap-xs">
              {[1, 2, 3, 4, 5].map((star) => {
                const full   = displayRating >= star;
                const half   = displayRating >= star - 0.5 && displayRating < star;
                return (
                  <div key={star} className="relative flex items-center cursor-pointer select-none">
                    {/* Half-star hitbox (left side) */}
                    <div
                      className="absolute left-0 top-0 w-1/2 h-full z-10"
                      onClick={() => handleStarClick(star - 0.5)}
                      onMouseEnter={() => handleStarHover(star - 0.5)}
                      onMouseLeave={handleStarLeave}
                    />
                    {/* Full-star hitbox (right side) */}
                    <div
                      className="absolute right-0 top-0 w-1/2 h-full z-10"
                      onClick={() => handleStarClick(star)}
                      onMouseEnter={() => handleStarHover(star)}
                      onMouseLeave={handleStarLeave}
                    />
                    <Star
                      size={32}
                      className={`transition-colors duration-100 ${
                        full
                          ? 'fill-secondary-container text-secondary-container'
                          : half
                          ? 'fill-secondary-container/50 text-secondary-container'
                          : 'fill-transparent text-on-surface-variant/40'
                      }`}
                    />
                  </div>
                );
              })}
              <span className="ml-sm text-body-md font-body-md text-on-surface-variant">
                {ratingLabel(displayRating)}
              </span>
            </div>
          </div>

          {/* Date watched */}
          <div className="flex flex-col gap-xs">
            <label htmlFor="log-date" className="text-label-caps font-label-caps text-on-surface-variant uppercase tracking-widest flex items-center gap-xs">
              <Calendar size={13} />
              Fecha de visionado
            </label>
            <input
              id="log-date"
              type="date"
              value={dateWatched}
              max={today}
              onChange={(e) => setDateWatched(e.target.value)}
              className="bg-surface-container border border-white/10 rounded-lg px-md py-sm text-on-surface text-body-md font-body-md focus:outline-none focus:border-primary/50 transition-colors [color-scheme:dark]"
            />
          </div>

          {/* Review textarea */}
          <div className="flex flex-col gap-xs">
            <label htmlFor="log-review" className="text-label-caps font-label-caps text-on-surface-variant uppercase tracking-widest flex items-center gap-xs">
              <BookOpen size={13} />
              Reseña
            </label>
            <textarea
              id="log-review"
              value={review}
              onChange={(e) => setReview(e.target.value.slice(0, MAX_REVIEW_LENGTH))}
              placeholder="¿Qué te pareció? Comparte tus pensamientos sobre la película..."
              rows={4}
              className="bg-surface-container border border-white/10 rounded-lg px-md py-sm text-on-surface text-body-md font-body-md placeholder-on-surface-variant/40 focus:outline-none focus:border-primary/50 transition-colors resize-none"
            />
            <p className="text-right text-[11px] text-on-surface-variant/50">
              {review.length}/{MAX_REVIEW_LENGTH}
            </p>
          </div>

          {/* Is rewatch */}
          <label className="flex items-center gap-sm cursor-pointer select-none">
            <div className="relative">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={isRewatch}
                onChange={(e) => setIsRewatch(e.target.checked)}
              />
              <div className="w-10 h-6 bg-surface-container border border-white/10 rounded-full peer-checked:bg-primary-container transition-colors" />
              <div className="absolute top-1 left-1 w-4 h-4 rounded-full bg-on-surface-variant peer-checked:bg-white peer-checked:translate-x-4 transition-all duration-200" />
            </div>
            <div className="flex items-center gap-xs text-on-surface-variant">
              <RotateCcw size={14} />
              <span className="text-body-md font-body-md">Ya la había visto antes (Revisión)</span>
            </div>
          </label>

          {/* Actions */}
          <div className="flex justify-end gap-sm pt-xs border-t border-white/5 mt-xs">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter py-xs rounded-lg border border-white/20 text-on-background hover:bg-white/5 transition-colors font-label-caps text-label-caps"
            >
              CANCELAR
            </button>
            <button
              type="submit"
              disabled={rating === 0}
              className="px-gutter py-xs rounded-lg bg-primary-container text-white font-label-caps text-label-caps hover:bg-primary-container/80 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              GUARDAR EN DIARIO
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
