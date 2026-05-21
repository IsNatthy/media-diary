import { RegisterForm } from '../components/RegisterForm';

export const RegisterPage = () => {
  return (
    <main className="flex-grow flex items-center justify-center relative bg-cinema px-margin py-xl overflow-hidden min-h-screen">
      <div className="w-full max-w-xl glass-panel rounded-xl p-lg shadow-xl shadow-background/50 relative z-10">
        <div className="flex flex-col items-center mb-xl">
          <span className="font-display-lg text-display-lg font-bold text-primary tracking-tighter mb-base">
            CineLog
          </span>
          <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">
            Tu viaje cinematográfico
          </p>
        </div>
        <RegisterForm />
      </div>

      <div className="absolute bottom-base left-1/2 -translate-x-1/2 flex items-center space-x-md text-on-surface-variant/30 select-none">
        <span className="material-symbols-outlined">movie</span>
        <span className="material-symbols-outlined">theater_comedy</span>
        <span className="material-symbols-outlined">camera_roll</span>
      </div>
    </main>
  );
};
