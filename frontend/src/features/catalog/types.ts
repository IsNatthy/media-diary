// Película del catálogo TMDB (respuesta de popular/search/detalle)
export interface TmdbMovie {
  id: number;
  title: string;
  original_title: string;
  release_date?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  genres?: Array<{ id: number; name: string }>;
  vote_average: number;
  runtime?: number | null;
  credits?: {
    cast?: Array<{
      id: number;
      name: string;
      character: string;
      profile_path: string | null;
    }>;
  };
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

// Película en resultado de búsqueda (versión simplificada)
export interface TmdbSearchResult {
  id: number;
  title: string;
  release_date?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  vote_average?: number;
  genre_ids?: number[];
}

// Parámetros de búsqueda (RF-05-02)
export interface SearchParams {
  query: string;
  page?: number;
}

