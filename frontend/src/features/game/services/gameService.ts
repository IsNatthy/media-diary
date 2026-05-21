import { tmdbService } from '../../catalog/services/tmdbService';
import { libraryService } from '../../library/services/libraryService';
import type { GameMovie } from '../types';

export const gameService = {
  // Obtiene una película aleatoria desde TMDB
  getRandom: async (): Promise<GameMovie> => {
    const page = Math.floor(Math.random() * 500) + 1;
    const movies = await tmdbService.getPopular(page);
    if (movies.length === 0) throw new Error('No se pudo cargar películas');
    
    const random = movies[Math.floor(Math.random() * movies.length)];
    
    return {
      id: random.id,
      title: random.title,
      poster_path: random.poster_path,
      overview: random.overview,
      release_date: random.release_date,
    };
  },

  // "Like" agrega la película a la watchlist (evita duplicados)
  like: async (tmdbId: number): Promise<boolean> => {
    const allMovies = await libraryService.getAll();
    const exists = allMovies.some(m => m.tmdbId === tmdbId && m.state === 'PLAN_TO_WATCH');
    
    if (exists) {
      return false; // Ya existe, sin hacer nada
    }
    
    await libraryService.add(tmdbId, 'PLAN_TO_WATCH');
    return true;
  },
};
