import { Compass } from 'lucide-react';
import { PageWrapper } from '../../../components/layout/PageWrapper';

// TODO: Implementar con CatalogGrid, SearchBar y MovieDetailCard (MD-HU-05, MD-HU-01)
// Hooks: usePopular, useCatalogSearch | Service: tmdbService
export const CatalogPage = () => {
  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-lg">
        <div className="w-24 h-24 rounded-full bg-tertiary-container/10 flex items-center justify-center text-tertiary">
          <Compass size={48} strokeWidth={1.5} />
        </div>
        <div>
          <h1 className="font-display-lg text-display-lg text-on-surface mb-sm">Exploración</h1>
          <p className="font-body-md text-on-surface-variant max-w-sm mx-auto">
            Descubre películas populares y busca por título en el catálogo de TMDB.
            Agrégalas directamente a tu biblioteca.
          </p>
        </div>
        <span className="px-md py-sm bg-surface-container rounded-full font-label-caps text-label-caps text-on-surface-variant tracking-widest uppercase text-[10px] border border-white/5">
          En construcción
        </span>
      </div>
    </PageWrapper>
  );
};
