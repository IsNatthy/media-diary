import api from '../../../lib/api';
import type { GameMovie } from '../types';

export const gameService = {
  // GET /api/tmdb/random — película aleatoria cacheada en Redis (RF-04-01)
  getRandom: async (): Promise<GameMovie> => {
    const response = await api.get<GameMovie>('/tmdb/random');
    return response.data;
  },

  // POST /api/watchlist — agregar película con estado 'watchlist' (RF-04-04, RF-08-05)
  like: async (tmdbId: number): Promise<void> => {
    await api.post('/watchlist', { tmdbId });
  },
};
