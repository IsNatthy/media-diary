import React from 'react';
import { Link } from 'react-router-dom';
import { MovieCard } from './MovieCard';
import type { TmdbMovie, TmdbSearchResult } from '../types';

interface Props {
  movies: (TmdbMovie | TmdbSearchResult)[];
  title?: string;
}

export const TrendingCarousel: React.FC<Props> = ({
  movies,
  title = "Tendencias Ahora",
}) => {
  return (
    <section className="w-full px-margin py-xl max-w-7xl mx-auto flex flex-col gap-md">
      <div className="flex items-end justify-between border-b border-white/5 pb-sm">
        <h2 className="text-headline-md font-headline-md text-on-surface">{title}</h2>
      </div>

      <div className="flex overflow-x-auto gap-gutter pb-sm hide-scrollbar snap-x">
        {movies.map((movie) => (
          <Link key={movie.id} to={`/movies/${movie.id}`}>
            <MovieCard movie={movie} />
          </Link>
        ))}
      </div>
    </section>
  );
};

