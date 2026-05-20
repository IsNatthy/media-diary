import api from '../../../lib/api';
import type { LogEntry, CreateLogEntryRequest, UpdateLogEntryRequest, LogFilterParams } from '../types';

export const logService = {
  // GET /api/log-entries — diario completo con filtros opcionales (RF-10-03)
  getAll: async (filters?: LogFilterParams): Promise<LogEntry[]> => {
    const response = await api.get<LogEntry[]>('/log-entries', { params: filters });
    return response.data;
  },

  // POST /api/log-entries — crear entrada (RF-10-01, RF-10-02)
  create: async (data: CreateLogEntryRequest): Promise<LogEntry> => {
    const response = await api.post<LogEntry>('/log-entries', data);
    return response.data;
  },

  // PATCH /api/log-entries/{id} — editar entrada (RF-10-04)
  update: async (id: number, data: UpdateLogEntryRequest): Promise<LogEntry> => {
    const response = await api.patch<LogEntry>(`/log-entries/${id}`, data);
    return response.data;
  },

  // DELETE /api/log-entries/{id} — eliminar entrada (RF-10-04)
  delete: async (id: number): Promise<void> => {
    await api.delete(`/log-entries/${id}`);
  },
};
