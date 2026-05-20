
import { Link, useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { PageWrapper } from '../../../components/layout/PageWrapper';
import { CatalogHero } from '../components/CatalogHero';
import { TrendingCarousel } from '../components/TrendingCarousel';
import { MovieCard } from '../components/MovieCard';
import { useCatalogSearch } from '../hooks/useCatalogSearch';
import { usePopular } from '../hooks/usePopular';

export const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q')?.trim() ?? '';
  const shouldFocus = searchParams.get('focus') === '1';

  const { results, isLoading, error, query, search, clearResults } = useCatalogSearch();
  const { movies: popularMovies, isLoading: popularLoading, error: popularError } = usePopular();

  const handleSearch = (value: string) => {
    const trimmed = value.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed });
      search(trimmed);
      return;
    }

    setSearchParams({});
    clearResults();
  };

  useEffect(() => {
    if (initialQuery && initialQuery !== query) {
      search(initialQuery);
      return;
    }
    if (!initialQuery && query) {
      clearResults();
    }
  }, [clearResults, initialQuery, query, search]);

  return (
    <PageWrapper fullWidth>
      <div className="flex flex-col w-full pb-xl">
        <CatalogHero
          onSearch={handleSearch}
          initialQuery={initialQuery}
          autoFocus={shouldFocus}
        />

        {(query || isLoading || error) && (
          <section className="w-full px-margin py-xl max-w-7xl mx-auto flex flex-col gap-md">
            <div className="flex items-end justify-between border-b border-white/5 pb-sm">
              <h2 className="text-headline-md font-headline-md text-on-surface">
                Resultados para "{query || initialQuery}"
              </h2>
              {query && (
                <button
                  type="button"
                  onClick={() => handleSearch('')}
                  className="text-label-caps font-label-caps text-secondary hover:text-primary-container transition-colors"
                >
                  Limpiar búsqueda
                </button>
              )}
            </div>

            {isLoading && (
              <p className="text-body-md font-body-md text-on-surface-variant">
                Buscando resultados...
              </p>
            )}

            {error && (
              <p className="text-body-md font-body-md text-error">
                {error}
              </p>
            )}

            {!isLoading && !error && results.length === 0 && query && (
              <p className="text-body-md font-body-md text-on-surface-variant">
                No encontramos coincidencias. Prueba con otro término.
              </p>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
              {results.map((movie) => (
                <Link key={movie.tmdbId} to={`/movies/${movie.tmdbId}`}>
                  <MovieCard movie={movie} />
                </Link>
              ))}
            </div>
          </section>
        )}
        
        <TrendingCarousel 
          movies={popularMovies}
          onViewAll={() => console.log("View all trending")} 
        />

        {popularLoading && (
          <p className="text-body-md font-body-md text-on-surface-variant px-margin">
            Cargando tendencias...
          </p>
        )}

        {popularError && (
          <p className="text-body-md font-body-md text-error px-margin">
            {popularError}
          </p>
        )}
      </div>
    </PageWrapper>
  );
};
