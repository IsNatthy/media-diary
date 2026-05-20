import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper } from '../../../components/layout/PageWrapper';
import { MovieCard } from '../../catalog/components/MovieCard';
import type { TmdbMovie } from '../../catalog/types';

export const WatchlistPage = () => {
  const navigate = useNavigate();
  // Mocks based on the mockup data
  const mockWatchlist: TmdbMovie[] = [
    {
      tmdbId: 201,
      title: "Dune: Part Two",
      originalTitle: "Dune: Part Two",
      year: 2024,
      posterPath: null,
      backdropPath: null,
      overview: "",
      genres: ["Sci-Fi"],
      voteAverage: 4.5
    },
    {
      tmdbId: 202,
      title: "The Creator",
      originalTitle: "The Creator",
      year: 2023,
      posterPath: null,
      backdropPath: null,
      overview: "",
      genres: ["Action"],
      voteAverage: 3.5
    },
    {
      tmdbId: 203,
      title: "Oppenheimer",
      originalTitle: "Oppenheimer",
      year: 2023,
      posterPath: null,
      backdropPath: null,
      overview: "",
      genres: ["Drama"],
      voteAverage: 4.8
    },
    {
      tmdbId: 204,
      title: "Killers of the Flower Moon",
      originalTitle: "Killers of the Flower Moon",
      year: 2023,
      posterPath: null,
      backdropPath: null,
      overview: "",
      genres: ["Crime"],
      voteAverage: 4.2
    },
    {
      tmdbId: 205,
      title: "Poor Things",
      originalTitle: "Poor Things",
      year: 2023,
      posterPath: null,
      backdropPath: null,
      overview: "",
      genres: ["Comedy"],
      voteAverage: 4.3
    }
  ];

  const handleBookmarkClick = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    console.log("Toggle bookmark for movie:", id);
    // TODO: implement actual remove logic when connected to backend
  };

  return (
    <PageWrapper>
      <header className="mb-lg">
        <h1 className="text-display-lg font-display-lg text-on-surface mb-sm">Your Watchlist</h1>
        <p className="text-body-md font-body-md text-on-surface-variant max-w-2xl">
          Movies you've saved to experience later. A curated collection of cinematic anticipation.
        </p>
      </header>

      {/* Bento Grid Watchlist */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter lg:gap-md">
        {mockWatchlist.map((movie, index) => (
          <MovieCard 
            key={movie.tmdbId} 
            movie={movie} 
            mode="watchlist" 
            isInWatchlist={index === 0} // just to show both states from mockup (bookmark_added / bookmark_remove)
            onBookmarkClick={(e) => handleBookmarkClick(e, movie.tmdbId)}
            onCardClick={() => navigate(`/movies/${movie.tmdbId}`)}
          />
        ))}
      </div>
    </PageWrapper>
  );
};
