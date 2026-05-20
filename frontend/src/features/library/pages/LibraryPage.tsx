import { Library } from 'lucide-react';
import { PageWrapper } from '../../../components/layout/PageWrapper';

// TODO: Implementar con MovieCard, LibraryGrid y FilterBar (MD-HU-02, MD-HU-03, MD-HU-06, MD-HU-08)
// Hook: useLibrary | Service: libraryService
export const LibraryPage = () => {
  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-lg">
        <div className="w-24 h-24 rounded-full bg-primary-container/10 flex items-center justify-center text-primary">
          <Library size={48} strokeWidth={1.5} />
        </div>
        <div>
          <h1 className="font-display-lg text-display-lg text-on-surface mb-sm">Mi Biblioteca</h1>
          <p className="font-body-md text-on-surface-variant max-w-sm mx-auto">
            Aquí verás todas tus películas con su estado, calificación y comentarios.
            Podrás filtrar, buscar y gestionar tu colección completa.
          </p>
        </div>
        <span className="px-md py-sm bg-surface-container rounded-full font-label-caps text-label-caps text-on-surface-variant tracking-widest uppercase text-[10px] border border-white/5">
          En construcción
        </span>
      </div>
    </PageWrapper>
  );
};
