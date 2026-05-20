import { useState, useCallback } from 'react';
import { tmdbService } from '../services/tmdbService';
import type { TmdbSearchResult } from '../types';

export const useCatalogSearch = () => {
  const [results, setResults] = useState<TmdbSearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const search = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }
    setIsLoading(true);
    setError(null);
    setQuery(searchQuery);
    try {
      const data = await tmdbService.search({ query: searchQuery });
      setResults(data);
    } catch {
      setError('Error al buscar. Intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setResults([]);
    setQuery('');
  }, []);

  return { results, isLoading, error, query, search, clearResults };
};
