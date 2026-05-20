import { useState, useEffect } from 'react';
import { logService } from '../services/logService';
import type { LogEntry, CreateLogEntryRequest, UpdateLogEntryRequest, LogFilterParams } from '../types';

export const useLogEntries = (filters?: LogFilterParams) => {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEntries = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await logService.getAll(filters);
      setEntries(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al cargar el diario.');
    } finally {
      setIsLoading(false);
    }
  };

  // RF-10-01, RF-10-02 — crear entrada (múltiples por película)
  const createEntry = async (data: CreateLogEntryRequest): Promise<boolean> => {
    try {
      const newEntry = await logService.create(data);
      setEntries((prev) => [newEntry, ...prev]);
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al crear la entrada.');
      return false;
    }
  };

  // RF-10-04 — editar entrada sin afectar el registro de biblioteca
  const updateEntry = async (id: number, data: UpdateLogEntryRequest): Promise<boolean> => {
    try {
      const updated = await logService.update(id, data);
      setEntries((prev) => prev.map((e) => (e.id === id ? updated : e)));
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al actualizar la entrada.');
      return false;
    }
  };

  // RF-10-04 — eliminar entrada individual sin afectar la biblioteca
  const deleteEntry = async (id: number): Promise<boolean> => {
    try {
      await logService.delete(id);
      setEntries((prev) => prev.filter((e) => e.id !== id));
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al eliminar la entrada.');
      return false;
    }
  };

  useEffect(() => {
    fetchEntries();
  }, [filters?.tmdbId, filters?.year, filters?.minRating, filters?.page]);

  return {
    entries,
    isLoading,
    error,
    createEntry,
    updateEntry,
    deleteEntry,
    refreshEntries: fetchEntries,
  };
};
