import { Star, Image as ImageIcon } from 'lucide-react';

// TODO: Estos datos vendrán de una consulta que une tu backend (log_entries/user_movies) con TMDB
// - title, poster_path (TMDB API usando el movie_id guardado)
// - rating, comment, date_watched (Spring Boot Backend -> log_entries / user_movies)
const mockActivity = [
  {
    id: 1, // ID del log_entry
    movie_id: 872585, // tmdb_id
    title: 'Oppenheimer',
    date: '2024-03-14', // Formato que vendría de BD
    rating: 4.5,
    comment: 'Una experiencia sensorial abrumadora. El diseño de sonido y la actuación de Cillian Murphy elevan este drama histórico a algo casi mitológico. El montaje final es pura poesía visual.',
    poster_url: null, // Si es null, mostramos un placeholder
  },
  {
    id: 2,
    movie_id: 792307,
    title: 'Poor Things',
    date: '2024-03-02',
    rating: 4,
    comment: 'Lanthimos vuelve a romper todas las reglas. Una dirección de arte que se siente como un sueño febril victoriano. Emma Stone está sencillamente magnífica.',
    poster_url: null,
  }
];

export const RecentActivity = () => {
  return (
    <div className="space-y-md">
      {mockActivity.map((entry) => (
        <div 
          key={entry.id} 
          className="bg-surface-container/60 backdrop-blur-md border border-white/5 p-md rounded-xl flex flex-col md:flex-row gap-md hover:bg-surface-container-high/50 transition-all duration-300"
        >
          {/* Poster: Deberá cargar la URL base de TMDB + poster_path */}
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
                    const isFull = i < Math.floor(entry.rating);
                    const isHalf = i === Math.floor(entry.rating) && entry.rating % 1 !== 0;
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
                Visto el {new Date(entry.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
              <p className="font-body-md text-on-surface-variant/90 line-clamp-3 bg-surface-container-low/40 p-sm rounded-lg italic">
                "{entry.comment}"
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
