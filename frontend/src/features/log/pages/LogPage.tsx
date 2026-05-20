import { BookOpen } from 'lucide-react';
import { PageWrapper } from '../../../components/layout/PageWrapper';

// TODO: Implementar con LogEntryForm, LogEntryList y LogEntryCard (MD-HU-10)
// Hook: useLogEntries | Service: logService
// RF-10-01: crear entrada con rating, reseña, fecha, is_rewatch
// RF-10-03: filtrar por película, año, rating mínimo, con paginación
// RF-10-04: editar y eliminar entradas individuales
export const LogPage = () => {
  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-lg">
        <div className="w-24 h-24 rounded-full bg-secondary-container/10 flex items-center justify-center text-secondary">
          <BookOpen size={48} strokeWidth={1.5} />
        </div>
        <div>
          <h1 className="font-display-lg text-display-lg text-on-surface mb-sm">Diario de Visionado</h1>
          <p className="font-body-md text-on-surface-variant max-w-sm mx-auto">
            Lleva un registro detallado de cada vez que ves una película.
            Múltiples entradas por película, con reseña, calificación y fecha.
          </p>
        </div>
        <span className="px-md py-sm bg-surface-container rounded-full font-label-caps text-label-caps text-on-surface-variant tracking-widest uppercase text-[10px] border border-white/5">
          En construcción
        </span>
      </div>
    </PageWrapper>
  );
};
