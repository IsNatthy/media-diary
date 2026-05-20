// Película presentada en el juego LIKE O SKIP (MD-HU-04)
export interface GameMovie {
  tmdbId: number;
  title: string;
  year: number | null;
  posterPath: string | null;
  overview: string;
}
