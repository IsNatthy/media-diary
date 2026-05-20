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
  // Campos adicionales para la vista de detalle (MD-HU-07)
  runtime?: number | null;       // Duración en minutos
  director?: string | null;      // Nombre del director principal
  cast?: CastMember[];           // Reparto principal
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profilePath: string | null;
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
