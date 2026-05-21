// Estado de una película en la biblioteca (RF-08-01, RN-02)
export type MovieState = 'WATCHED' | 'PLAN_TO_WATCH' | 'WATCHING';

// Entidad user_movies — representa una película en la biblioteca del usuario
export interface UserMovie {
  id: number;
  movieId: number;    // FK → movies.id (local)
  tmdbId: number;     // ID en TMDB para cargar poster/detalle
  state: MovieState;
  rating: number | null;    // 1-5, opcional (RF-06-01)
  comment: string | null;   // max 1000 chars (RF-06-02)
  dateWatched: string | null;
  addedAt: string;
  userId?: number;
}

// Parámetros de filtrado local (RF-02-03, RF-02-04)
export interface LibraryFilterParams {
  state?: MovieState;
  search?: string;
}

// Body para actualización parcial PATCH /usermovie/{id}
export interface UpdateMovieRequest {
  state?: MovieState;
  rating?: number | null;
  comment?: string | null;
}
