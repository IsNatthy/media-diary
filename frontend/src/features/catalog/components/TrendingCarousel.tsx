import React from 'react';
import { Link } from 'react-router-dom';
import { MovieCard } from './MovieCard';
import type { TmdbMovie, TmdbSearchResult } from '../types';

interface Props {
  movies: (TmdbMovie | TmdbSearchResult)[];
  title?: string;
  onViewAll?: () => void;
}

export const TrendingCarousel: React.FC<Props> = ({ 
  movies, 
  title = "Tendencias Ahora",
  onViewAll 
}) => {
  return (
    <section className="w-full px-margin py-xl max-w-7xl mx-auto flex flex-col gap-md">
      <div className="flex items-end justify-between border-b border-white/5 pb-sm">
        <h2 className="text-headline-md font-headline-md text-on-surface">{title}</h2>
        {onViewAll && (
          <button 
            onClick={onViewAll}
            className="text-label-caps font-label-caps text-secondary hover:text-primary-container transition-colors"
          >
            Ver Todo
          </button>
        )}
      </div>

      {/* Horizontal Scroll Grid */}
      <div className="flex overflow-x-auto gap-gutter pb-sm hide-scrollbar snap-x">
        {movies.map((movie) => (
          <Link key={movie.tmdbId} to={`/movies/${movie.tmdbId}`}>
            <MovieCard movie={movie} />
          </Link>
        ))}
      </div>
    </section>
  );
};
