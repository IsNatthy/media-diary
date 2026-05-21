import React, { useEffect, useState } from 'react';
import { PageWrapper } from '../../../components/layout/PageWrapper';
import { JournalEntryCard } from '../components/JournalEntryCard';
import type { JournalEntry } from '../components/JournalEntryCard';
import { ConfirmDeleteModal } from '../../../components/ui/ConfirmDeleteModal';
import { JournalEntryDetailModal } from '../components/JournalEntryDetailModal';
import { LogEntryModal } from '../components/LogEntryModal';
import type { LogEntryFormData } from '../components/LogEntryModal';
import { logService } from '../../log/services/logService';
import { tmdbService } from '../../catalog/services/tmdbService';
import type { LogEntry } from '../../log/types';

export const LibraryPage = () => {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [entryToDelete, setEntryToDelete] = useState<JournalEntry | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);

  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadEntries = async () => {
      try {
        setIsLoading(true);
        const logEntries = await logService.getAll();
        const mapped: JournalEntry[] = await Promise.all(
          logEntries.map(async (entry: LogEntry) => {
            let posterPath: string | null = null;
            try {
              const tmdbData = await tmdbService.getDetail(entry.tmdbId);
              posterPath = tmdbData.poster_path || null;
            } catch {
              posterPath = null;
            }
            return {
              id: String(entry.id),
              movieId: entry.movieId,
              movieTitle: entry.movieTitle,
              posterPath,
              dateWatched: entry.dateWatched || new Date().toISOString().split('T')[0],
              rating: entry.rating || 0,
              review: entry.body || '',
              isRewatch: entry.isRewatch,
            };
          })
        );
        setEntries(mapped);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al cargar diario');
      } finally {
        setIsLoading(false);
      }
    };

    loadEntries();
  }, []);

  const handleDeleteClick = (id: string) => {
    const entry = entries.find(e => e.id === id);
    if (entry) {
      setEntryToDelete(entry);
      setDeleteModalOpen(true);
      return;
    }

    console.warn(`No journal entry found for deletion: ${id}`);
  };

  const handleCardClick = (entry: JournalEntry) => {
    setSelectedEntry(entry);
    setDetailModalOpen(true);
  };

  const handleEditEntry = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setLogModalOpen(true);
    setDetailModalOpen(false);
  };

  const handleDeleteFromDetail = (id: string) => {
    setDetailModalOpen(false);
    handleDeleteClick(id);
  };

  const handleSaveEdit = async (data: LogEntryFormData) => {
    if (!editingEntry) {
      console.error('No entry selected for editing.');
      setLogModalOpen(false);
      return;
    }

    try {
      await logService.update(Number(editingEntry.id), {
        rating: data.rating,
        dateWatched: data.dateWatched,
        body: data.review,
        isRewatch: data.isRewatch,
      });

      const updatedEntry: JournalEntry = {
        ...editingEntry,
        rating: data.rating,
        dateWatched: data.dateWatched,
        review: data.review,
        isRewatch: data.isRewatch,
      };

      setEntries(prevEntries =>
        prevEntries.map(entry => entry.id === editingEntry.id ? updatedEntry : entry)
      );
      setSelectedEntry(updatedEntry);
      setEditingEntry(null);
      setLogModalOpen(false);
    } catch (err) {
      console.error('Error al guardar entrada:', err);
    }
  };

  const buildInitialData = (entry: JournalEntry): LogEntryFormData => ({
    rating: entry.rating,
    dateWatched: entry.dateWatched,
    review: entry.review,
    isRewatch: entry.isRewatch ?? false,
    addToWatchlist: false,
  });

  const confirmDelete = async () => {
    if (!entryToDelete) {
      console.error('No entry selected for deletion.');
      setDeleteModalOpen(false);
      return;
    }

    try {
      await logService.delete(Number(entryToDelete.id));
      setEntries(prevEntries => prevEntries.filter(entry => entry.id !== entryToDelete.id));
      setDeleteModalOpen(false);
      if (selectedEntry?.id === entryToDelete.id) {
        setSelectedEntry(null);
        setDetailModalOpen(false);
      }
      setEntryToDelete(null);
    } catch (err) {
      console.error('Error al eliminar entrada:', err);
    }
  };

  if (isLoading) {
    return (
      <PageWrapper>
        <p className="text-body-md font-body-md text-on-surface-variant">Cargando diario...</p>
      </PageWrapper>
    );
  }

  if (error) {
    return (
      <PageWrapper>
        <p className="text-body-md font-body-md text-error">{error}</p>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <header className="mb-lg">
        <h1 className="text-display-lg font-display-lg text-on-background mb-base">Mi Diario</h1>
        <p className="text-body-md font-body-md text-on-surface-variant">Tu registro personal de viajes cinematográficos.</p>
      </header>

      {entries.length === 0 ? (
        <p className="text-body-md font-body-md text-on-surface-variant">Sin entradas en tu diario aún.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {entries.map(entry => (
            <JournalEntryCard 
              key={entry.id} 
              entry={entry} 
              onDeleteClick={handleDeleteClick}
              onCardClick={handleCardClick}
            />
          ))}
        </div>
      )}

      <ConfirmDeleteModal 
        isOpen={deleteModalOpen}
        title="¿Eliminar entrada?"
        message={`Esta acción es permanente. Se borrará tu reseña, calificación y registro de "${entryToDelete?.movieTitle}" de tu diario.`}
        onCancel={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
      />

      <JournalEntryDetailModal
        isOpen={detailModalOpen}
        entry={selectedEntry}
        onClose={() => setDetailModalOpen(false)}
        onEdit={handleEditEntry}
        onDelete={handleDeleteFromDetail}
      />

      <LogEntryModal
        isOpen={logModalOpen}
        movieTitle={editingEntry?.movieTitle ?? ''}
        moviePosterPath={editingEntry?.posterPath ?? null}
        onClose={() => {
          setLogModalOpen(false);
          setEditingEntry(null);
        }}
        onSave={handleSaveEdit}
        initialData={editingEntry ? buildInitialData(editingEntry) : undefined}
      />
    </PageWrapper>
  );
};

