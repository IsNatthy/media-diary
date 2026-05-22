import api from '../../../lib/api';
import { getUserId } from '../../../lib/auth';
import type { LogEntry, CreateLogEntryRequest, UpdateLogEntryRequest, LogFilterParams } from '../types';

export const logService = {
  // GET /logentry/user/{userId}
  getAll: async (filters?: LogFilterParams): Promise<LogEntry[]> => {
    const userId = getUserId();
    if (!userId) throw new Error('No hay sesión activa');
    const response = await api.get<LogEntry[]>(`/logentry/user/${userId}`, {
      params: filters
    });
    return response.data;
  },

  // POST /logentry
  create: async (data: CreateLogEntryRequest): Promise<LogEntry> => {
    const userId = getUserId();
    if (!userId) throw new Error('No hay sesión activa');
    const payload = {
      ...data,
      userId: Number(userId),
    };
    const response = await api.post<LogEntry>('/logentry', payload);
    return response.data;
  },

  // PUT /logentry/{id}
  update: async (id: number, data: UpdateLogEntryRequest): Promise<LogEntry> => {
    const response = await api.put<LogEntry>(`/logentry/${id}`, data);
    return response.data;
  },

  // DELETE /logentry/{id}
  delete: async (id: number): Promise<void> => {
    await api.delete(`/logentry/${id}`);
  },
};
