import api from '../../../lib/api';
import type { UserMovie, UpdateMovieRequest } from '../types';

export const libraryService = {
  // GET /api/movies — películas del usuario autenticado (RF-02-01)
  getAll: async (): Promise<UserMovie[]> => {
    const response = await api.get<UserMovie[]>('/movies');
    return response.data;
  },

  // PATCH /api/movies/{id} — actualizar estado, rating o comentario (RF-06-04, RF-08-02)
  update: async (id: number, data: UpdateMovieRequest): Promise<UserMovie> => {
    const response = await api.patch<UserMovie>(`/movies/${id}`, data);
    return response.data;
  },

  // DELETE /api/movies/{id} — eliminar de la biblioteca (RF-03-01)
  delete: async (id: number): Promise<void> => {
    await api.delete(`/movies/${id}`);
  },
};
