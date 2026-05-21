import React, { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';

interface Props {
  onSearch: (query: string) => void;
  initialQuery?: string;
  autoFocus?: boolean;
}

export const CatalogHero: React.FC<Props> = ({ onSearch, initialQuery = '', autoFocus = false }) => {
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <section className="relative w-full h-[614px] min-h-[500px] flex items-end px-margin pb-xl">
      {/* Hero Background */}
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover opacity-60" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe9Gmv2J3Ei6_SFYxbo8K6VXsBdpaysIX-qO06GC-r3nv9mGRIhDlUzmorwr6zaXbSsyH795Br2beDBFq5rJATCrM_DL1CeVHi-QR_IFY0kMgio_3laRmI3bmIPQ8vVhqS6rXG7YIcTSrGMqMLdnOPOlbeEssApI6jwC5RXdGxuYoGDyByPwwyf6G82_5LGO3UlaiQMEXC-VJ24chPz3y709rEBnq_6T7UELApXVV1YqZqcttqxdEHir5UTlPEvHVELu1lQLrVe3E" 
          alt="Portada de CineLog" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col gap-lg">
        <div className="flex flex-col gap-sm">
          <span className="text-label-caps font-label-caps text-secondary tracking-widest uppercase">
            Destacado de la semana
          </span>
          <h1 className="text-display-lg font-display-lg text-on-surface">El Arte del Cine Oscuro</h1>
          <p className="text-body-md font-body-md text-on-surface-variant max-w-2xl">
            Descubre las joyas ocultas del cine negro contemporáneo. Una colección curada para las noches sin sueño y las mentes inquietas.
          </p>
        </div>

        {/* Global Search Bar (Glassmorphism) */}
        <div className="w-full max-w-2xl mt-base">
          <form 
            onSubmit={handleSearchSubmit}
            className="relative flex items-center w-full h-14 rounded-full bg-surface-container-high/50 backdrop-blur-md border border-white/10 shadow-lg focus-within:border-primary-container/50 transition-colors duration-300"
          >
            <Search className="absolute left-sm text-on-surface-variant px-sm" size={24} />
            <input 
              ref={inputRef}
              className="w-full h-full bg-transparent border-none focus:ring-0 text-body-md font-body-md text-on-surface placeholder-on-surface-variant/50 pl-[60px] pr-margin rounded-full outline-none" 
              placeholder="Buscar películas, directores, actores..." 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
        </div>
      </div>
    </section>
  );
};
