// Película presentada en el juego LIKE O SKIP (MD-HU-04)
export interface GameMovie {
  id: number;
  title: string;
  poster_path: string | null;
  overview: string;
  release_date?: string;
}

