import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login({ email, password });
  };

  return (
    <form className="space-y-md" onSubmit={handleSubmit}>
      {error && (
        <div className="bg-error-container text-on-error-container p-sm rounded-lg text-body-md text-center">
          {error}
        </div>
      )}

      <div className="space-y-xs">
        <label className="font-label-caps text-label-caps text-outline ml-xs" htmlFor="login-email">
          Correo Electrónico
        </label>
        <div className="relative group">
          <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">
            mail
          </span>
          <input
            id="login-email"
            type="email"
            placeholder="cinefilo@ejemplo.com"
            className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-md pl-xl pr-base text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="space-y-xs">
        <label className="font-label-caps text-label-caps text-outline ml-xs" htmlFor="login-password">
          Contraseña
        </label>
        <div className="relative group">
          <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">
            lock
          </span>
          <input
            id="login-password"
            type="password"
            placeholder="••••••••"
            className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-md pl-xl pr-base text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="flex items-center justify-between py-xs">
        <label className="flex items-center cursor-pointer">
          <input
            className="w-4 h-4 rounded border-outline-variant bg-surface-container-low text-primary focus:ring-primary"
            type="checkbox"
          />
          <span className="ml-base font-body-md text-label-caps text-on-surface-variant">Recordarme</span>
        </label>
        <a className="font-label-caps text-label-caps text-primary hover:underline transition-all" href="#">
          ¿Olvidaste tu contraseña?
        </a>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-primary-container text-on-primary-container font-label-caps text-label-caps py-md rounded-lg shadow-lg shadow-primary-container/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 font-bold uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Entrando...' : 'Entrar'}
      </button>

      <div className="mt-lg pt-lg border-t border-outline-variant/10 text-center">
        <p className="font-body-md text-body-md text-on-surface-variant">
          ¿No tienes una cuenta?{' '}
          <Link className="text-primary font-bold hover:underline" to="/register">
            Regístrate
          </Link>
        </p>
      </div>
    </form>
  );
};
