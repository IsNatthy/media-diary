export const TMDB_BASE = import.meta.env.VITE_TMDB_BASE_URL ?? 'https://api.themoviedb.org/3';
export const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY ?? '';

export async function fetchMovieDetail(tmdbId: number) {
  if (!TMDB_API_KEY) throw new Error('VITE_TMDB_API_KEY no configurada');
  const res = await fetch(`${TMDB_BASE}/movie/${tmdbId}?api_key=${TMDB_API_KEY}&language=es-ES`);
  if (!res.ok) throw new Error('TMDB fetch failed');
  return res.json();
}

export function posterUrl(path: string | null, size = 'w500') {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
