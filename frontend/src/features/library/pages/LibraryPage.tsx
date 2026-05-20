import React, { useState } from 'react';
import { PageWrapper } from '../../../components/layout/PageWrapper';
import { JournalEntryCard } from '../components/JournalEntryCard';
import type { JournalEntry } from '../components/JournalEntryCard';
import { ConfirmDeleteModal } from '../../../components/ui/ConfirmDeleteModal';
import { JournalEntryDetailModal } from '../components/JournalEntryDetailModal';
import { LogEntryModal } from '../components/LogEntryModal';
import type { LogEntryFormData } from '../components/LogEntryModal';

export const LibraryPage = () => {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [entryToDelete, setEntryToDelete] = useState<JournalEntry | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);

  // Mocks based on the mockup data
  const [entries, setEntries] = useState<JournalEntry[]>([
    {
      id: "1",
      movieId: 101,
      movieTitle: "Dune: Part Two",
      posterPath: null,
      dateWatched: "2024-03-15",
      rating: 4.5,
      review: "Una experiencia sensorial abrumadora. La cinematografía de Greig Fraser alcanza nuevas cotas, creando un mundo que se siente tan inmenso como íntimo. La banda sonora de Zimmer retumba en el pecho. Villeneueve ha logrado lo imposible con esta adaptación."
    },
    {
      id: "2",
      movieId: 102,
      movieTitle: "Past Lives",
      posterPath: null,
      dateWatched: "2024-02-02",
      rating: 4.0,
      review: "Desgarradoramente sutil. Celine Song captura la melancolía del 'qué hubiera pasado si' con una gracia impresionante. In-yeon es un concepto que resonará conmigo por mucho tiempo. Las actuaciones son contenidas pero llenas de emoción bajo la superficie."
    },
    {
      id: "3",
      movieId: 103,
      movieTitle: "Blade Runner 2049",
      posterPath: null,
      dateWatched: "2024-01-10",
      rating: 5.0,
      review: "Revisitando este clásico moderno. Sigue siendo un triunfo visual absoluto. Cada fotograma podría ser una pintura. La soledad de K palidece ante la abrumadora arquitectura brutalista. Una obra maestra intocable."
    }
  ]);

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

  const handleSaveEdit = (data: LogEntryFormData) => {
    if (!editingEntry) {
      console.error('No entry selected for editing.');
      setLogModalOpen(false);
      return;
    }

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
  };

  const buildInitialData = (entry: JournalEntry): LogEntryFormData => ({
    rating: entry.rating,
    dateWatched: entry.dateWatched,
    review: entry.review,
    isRewatch: entry.isRewatch ?? false,
    addToWatchlist: false,
  });

  const confirmDelete = () => {
    if (!entryToDelete) {
      console.error('No entry selected for deletion.');
      setDeleteModalOpen(false);
      return;
    }

    setEntries(prevEntries => prevEntries.filter(entry => entry.id !== entryToDelete.id));
    setDeleteModalOpen(false);
    if (selectedEntry?.id === entryToDelete.id) {
      setSelectedEntry(null);
      setDetailModalOpen(false);
    }
    setEntryToDelete(null);
  };

  return (
    <PageWrapper>
      <header className="mb-lg">
        <h1 className="text-display-lg font-display-lg text-on-background mb-base">Mi Diario</h1>
        <p className="text-body-md font-body-md text-on-surface-variant">Tu registro personal de viajes cinematográficos.</p>
      </header>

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
