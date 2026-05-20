import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../../../components/layout/PageWrapper';

// TODO: Implementar como vista filtrada de la biblioteca (state='watchlist')
// Reutiliza useLibrary({ state: 'watchlist' }) y los mismos componentes de LibraryPage
export const WatchlistPage = () => {
  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-lg">
        <div className="w-24 h-24 rounded-full bg-secondary-container/10 flex items-center justify-center text-secondary">
          <Bookmark size={48} strokeWidth={1.5} />
        </div>
        <div>
          <h1 className="font-display-lg text-display-lg text-on-surface mb-sm">Watchlist</h1>
          <p className="font-body-md text-on-surface-variant max-w-sm mx-auto">
            Tu lista de películas pendientes por ver. Agrega desde el catálogo
            o usando el juego LIKE O SKIP.
          </p>
        </div>
        <span className="px-md py-sm bg-surface-container rounded-full font-label-caps text-label-caps text-on-surface-variant tracking-widest uppercase text-[10px] border border-white/5">
          En construcción
        </span>
        <Link
          to="/diary"
          className="font-label-caps text-label-caps text-primary hover:underline text-[11px]"
        >
          Ver mi biblioteca completa →
        </Link>
      </div>
    </PageWrapper>
  );
};
