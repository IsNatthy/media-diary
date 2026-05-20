// Entrada del diario de visionado — tabla log_entries (MD-HU-10)
export interface LogEntry {
  id: number;
  userId: number;
  movieId: number;     // FK → movies.id
  tmdbId: number;      // para cargar poster/título desde TMDB
  movieTitle: string;
  rating: number | null;       // 1-5, opcional (RF-10-01)
  body: string | null;         // reseña textual, opcional (RF-10-01)
  dateWatched: string | null;  // formato YYYY-MM-DD (RF-10-01)
  isRewatch: boolean;          // indicador de revisión (RF-10-01)
  createdAt: string;
  updatedAt: string;
}

// Body para crear una entrada de log (RF-10-01)
export interface CreateLogEntryRequest {
  movieId: number;
  rating?: number | null;
  body?: string | null;
  dateWatched?: string | null;
  isRewatch?: boolean;
}

// Body para editar una entrada de log (RF-10-04)
export interface UpdateLogEntryRequest {
  rating?: number | null;
  body?: string | null;
  dateWatched?: string | null;
  isRewatch?: boolean;
}

// Filtros para consultar el diario (RF-10-03)
export interface LogFilterParams {
  tmdbId?: number;
  year?: number;
  minRating?: number;
  page?: number;
}
