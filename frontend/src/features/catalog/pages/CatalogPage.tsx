
import { PageWrapper } from '../../../components/layout/PageWrapper';
import { CatalogHero } from '../components/CatalogHero';
import { TrendingCarousel } from '../components/TrendingCarousel';
import type { TmdbMovie } from '../types';

// TODO: Hooks: usePopular, useCatalogSearch | Service: tmdbService
export const CatalogPage = () => {
  const handleSearch = (query: string) => {
    console.log("Searching for:", query);
    // TODO: implement search navigation or inline results
  };

  // Mocks based on the mockup data
  const mockMovies: TmdbMovie[] = [
    {
      tmdbId: 1,
      title: "Neon Requiem",
      originalTitle: "Neon Requiem",
      year: 2024,
      posterPath: null, // will use placeholder in MovieCard
      backdropPath: null,
      overview: "",
      genres: [],
      voteAverage: 4.8
    },
    {
      tmdbId: 2,
      title: "Dust & Echoes",
      originalTitle: "Dust & Echoes",
      year: 2023,
      posterPath: null,
      backdropPath: null,
      overview: "",
      genres: ["Sci-Fi"],
      voteAverage: 4.2
    },
    {
      tmdbId: 3,
      title: "The Final Cut",
      originalTitle: "The Final Cut",
      year: 2021,
      posterPath: null,
      backdropPath: null,
      overview: "",
      genres: ["Documentary"],
      voteAverage: 3.9
    },
    {
      tmdbId: 4,
      title: "Concrete Sky",
      originalTitle: "Concrete Sky",
      year: 2022,
      posterPath: null,
      backdropPath: null,
      overview: "",
      genres: ["Thriller"],
      voteAverage: 4.5
    }
  ];

  return (
    <PageWrapper fullWidth>
      <div className="flex flex-col w-full pb-xl">
        <CatalogHero onSearch={handleSearch} />
        
        <TrendingCarousel 
          movies={mockMovies} 
          onViewAll={() => console.log("View all trending")} 
        />
      </div>
    </PageWrapper>
  );
};
