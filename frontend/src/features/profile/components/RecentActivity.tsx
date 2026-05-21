import { Star, Image as ImageIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { logService } from '../../log/services/logService';
import { fetchMovieDetail, posterUrl } from '../../../lib/tmdb';

export const RecentActivity = () => {
  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const logs = await logService.getAll();
        
        const sortedLogs = logs.sort((a: any, b: any) => {
          const dateA = a.dateWatched ? new Date(a.dateWatched).getTime() : 0;
          const dateB = b.dateWatched ? new Date(b.dateWatched).getTime() : 0;
          return dateB - dateA;
        });
        const recentLogs = sortedLogs.slice(0, 3);

        const details = await Promise.all(
          recentLogs.map(async (log: any) => {
            try {
              const tmdb = await fetchMovieDetail(log.movieId);
              return {
                ...log,
                title: tmdb.title || tmdb.original_title,
                poster_url: posterUrl(tmdb.poster_path)
              };
            } catch {
              return { ...log, title: 'Título desconocido', poster_url: null };
            }
          })
        );
        if (mounted) setEntries(details);
      } catch (err: any) {
        setError(err.message || 'Error al cargar actividad reciente');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => { mounted = false; };
  }, []);

  if (loading) return <div>Cargando actividad...</div>;
  if (error) return <div className="text-error">{error}</div>;

  return (
    <div className="space-y-md">
      {entries.map((entry) => (
        <div 
          key={entry.id} 
          className="bg-surface-container/60 backdrop-blur-md border border-white/5 p-md rounded-xl flex flex-col md:flex-row gap-md hover:bg-surface-container-high/50 transition-all duration-300"
        >
          <div className="w-full md:w-32 aspect-[2/3] rounded-lg overflow-hidden shrink-0 shadow-2xl shadow-black/40 bg-surface-container-highest flex items-center justify-center text-on-surface-variant/50">
            {entry.poster_url ? (
              <img className="w-full h-full object-cover" src={entry.poster_url} alt={entry.title} />
            ) : (
              <div className="text-center p-4">
                <ImageIcon size={32} className="mx-auto mb-2 opacity-50" />
                <span className="text-[10px] font-label-caps tracking-widest uppercase">Poster TMDB</span>
              </div>
            )}
          </div>
          
          <div className="flex-1 flex flex-col justify-between py-xs">
            <div>
              <div className="flex justify-between items-start">
                <h3 className="font-headline-md text-headline-md text-on-surface leading-tight">{entry.title}</h3>
                <div className="flex text-secondary">
                  {[...Array(5)].map((_, i) => {
                    const rating = entry.rating || 0;
                    const isFull = i < Math.floor(rating);
                    const isHalf = i === Math.floor(rating) && rating % 1 !== 0;
                    return (
                      <Star 
                        key={i} 
                        size={18} 
                        fill={isFull ? 'currentColor' : 'none'} 
                        className={isFull || isHalf ? 'text-secondary' : 'text-on-surface-variant/20'}
                        strokeWidth={isHalf ? 2 : 1}
                      />
                    );
                  })}
                </div>
              </div>
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-base text-[10px] tracking-widest uppercase">
                Visto el {entry.dateWatched ? new Date(entry.dateWatched).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Fecha desconocida'}
              </p>
              <p className="font-body-md text-on-surface-variant/90 line-clamp-3 bg-surface-container-low/40 p-sm rounded-lg italic">
                "{entry.body || entry.comment || ''}"
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
