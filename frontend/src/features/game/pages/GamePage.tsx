import { Gamepad2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../../../components/layout/PageWrapper';

// TODO: Implementar con GameCard y LikeSkipButtons (MD-HU-04, RF-04-01 a RF-04-07)
// Hook: useGame | Service: gameService
// Al cargar: llamar fetchNext() para obtener primera película aleatoria
export const GamePage = () => {
  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-lg">
        <div className="w-24 h-24 rounded-full bg-primary-container/10 flex items-center justify-center text-primary">
          <Gamepad2 size={48} strokeWidth={1.5} />
        </div>
        <div>
          <h1 className="font-display-lg text-display-lg text-on-surface mb-sm">LIKE O SKIP</h1>
          <p className="font-body-md text-on-surface-variant max-w-sm mx-auto">
            Películas aleatorias de TMDB, una por una. <strong className="text-primary">LIKE</strong> la agrega
            a tu watchlist. <strong className="text-on-surface-variant">SKIP</strong> carga la siguiente.
            Sin parálisis de decisión.
          </p>
        </div>
        <span className="px-md py-sm bg-surface-container rounded-full font-label-caps text-label-caps text-on-surface-variant tracking-widest uppercase text-[10px] border border-white/5">
          En construcción
        </span>
        <Link
          to="/watchlist"
          className="font-label-caps text-label-caps text-primary hover:underline text-[11px]"
        >
          Ver mi Watchlist →
        </Link>
      </div>
    </PageWrapper>
  );
};
