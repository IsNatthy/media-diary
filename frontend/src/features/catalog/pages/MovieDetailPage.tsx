import { Film } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';
import { PageWrapper } from '../../../components/layout/PageWrapper';

// TODO: Implementar detalle completo de película TMDB (MD-HU-07, RF-07-01 a RF-07-04)
// Obtener tmdbId desde useParams, llamar tmdbService.getDetail(tmdbId)
// Mostrar: poster HD, título, año, géneros, sinopsis, reparto + botón Agregar a biblioteca
export const MovieDetailPage = () => {
  const { tmdbId } = useParams<{ tmdbId: string }>();

  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-lg">
        <div className="w-24 h-24 rounded-full bg-primary-container/10 flex items-center justify-center text-primary">
          <Film size={48} strokeWidth={1.5} />
        </div>
        <div>
          <h1 className="font-display-lg text-display-lg text-on-surface mb-sm">Detalle de Película</h1>
          <p className="font-body-md text-on-surface-variant max-w-sm mx-auto">
            Información completa desde TMDB.{' '}
            {tmdbId && (
              <span className="text-primary font-bold">ID: {tmdbId}</span>
            )}
          </p>
        </div>
        <span className="px-md py-sm bg-surface-container rounded-full font-label-caps text-label-caps text-on-surface-variant tracking-widest uppercase text-[10px] border border-white/5">
          En construcción
        </span>
        <Link to="/catalog" className="font-label-caps text-label-caps text-primary hover:underline text-[11px]">
          ← Volver al catálogo
        </Link>
      </div>
    </PageWrapper>
  );
};
