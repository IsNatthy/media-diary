// Película del catálogo TMDB (respuesta de popular/search/detalle)
export interface TmdbMovie {
  tmdbId: number;
  title: string;
  originalTitle: string;
  year: number | null;
  posterPath: string | null;
  backdropPath: string | null;
  overview: string;
  genres: string[];
  voteAverage: number;
}

// Película en resultado de búsqueda (versión simplificada)
export interface TmdbSearchResult {
  tmdbId: number;
  title: string;
  year: number | null;
  posterPath: string | null;
  overview: string;
}

// Parámetros de búsqueda (RF-05-02)
export interface SearchParams {
  query: string;
  page?: number;
}
