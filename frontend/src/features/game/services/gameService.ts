import { tmdbService } from '../../catalog/services/tmdbService';
import { libraryService } from '../../library/services/libraryService';
import type { GameMovie } from '../types';

export const gameService = {
  getRandom: async (): Promise<GameMovie> => {
    const page = Math.floor(Math.random() * 500) + 1;
    const movies = await tmdbService.getPopular(page);
    if (movies.length === 0) throw new Error('No se pudo cargar películas');

    const random = movies[Math.floor(Math.random() * movies.length)];

    try {
      const detail = await tmdbService.getDetail(random.id);
      return {
        id: detail.id,
        title: detail.title,
        poster_path: detail.poster_path,
        backdrop_path: detail.backdrop_path,
        overview: detail.overview,
        release_date: detail.release_date,
        vote_average: detail.vote_average,
        genres: detail.genres?.map(g => g.name) ?? [],
      };
    } catch {
      return {
        id: random.id,
        title: random.title,
        poster_path: random.poster_path,
        backdrop_path: random.backdrop_path,
        overview: random.overview,
        release_date: random.release_date,
        vote_average: random.vote_average,
        genres: [],
      };
    }
  },

  like: async (tmdbId: number): Promise<boolean> => {
    const allMovies = await libraryService.getAll();
    const exists = allMovies.some(m => m.tmdbId === tmdbId && m.state === 'PLAN_TO_WATCH');

    if (exists) {
      return false;
    }

    await libraryService.add(tmdbId, 'PLAN_TO_WATCH');
    return true;
  },
};
