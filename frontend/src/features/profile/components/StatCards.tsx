import { Film, CalendarDays, Bookmark, Loader2 } from 'lucide-react';
import { useLibraryStats } from '../../library/hooks/useLibraryStats';

export const StatCards = () => {
  const { stats, isLoading } = useLibraryStats();

  const cards = [
    {
      label: 'Películas Vistas',
      value: stats.totalWatched,
      icon: <Film size={24} />,
      bg: 'bg-primary-container/20',
      color: 'text-primary',
    },
    {
      label: 'Este Año',
      value: stats.thisYear,
      icon: <CalendarDays size={24} />,
      bg: 'bg-secondary-container/20',
      color: 'text-secondary',
    },
    {
      label: 'Watchlist',
      value: stats.watchlistCount,
      icon: <Bookmark size={24} />,
      bg: 'bg-tertiary-container/20',
      color: 'text-tertiary',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-md mb-xl">
      {cards.map(({ label, value, icon, bg, color }) => (
        <div
          key={label}
          className="bg-surface-container/60 backdrop-blur-md border border-white/5 p-md rounded-xl flex items-center gap-md"
        >
          <div className={`w-12 h-12 rounded-full ${bg} flex items-center justify-center ${color}`}>
            {icon}
          </div>
          <div>
            <p className="font-label-caps text-label-caps text-on-surface-variant text-[10px] uppercase tracking-widest">
              {label}
            </p>
            {isLoading ? (
              <Loader2 size={20} className={`animate-spin ${color} mt-1`} />
            ) : (
              <p className="font-headline-md text-headline-md text-on-surface leading-tight">{value}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
