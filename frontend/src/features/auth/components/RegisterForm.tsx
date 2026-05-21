import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const RegisterForm = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [birthday, setBirthday] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const { register, isLoading, error, setError } = useAuth();

  const validatePassword = (pass: string) => {
    return (
      pass.length >= 8 &&
      /[A-Z]/.test(pass) &&
      /[a-z]/.test(pass) &&
      /\d/.test(pass)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setError(null);

    if (password !== confirmPassword) {
      setValidationError('Las contraseñas no coinciden.');
      return;
    }
    if (!validatePassword(password)) {
      setValidationError('La contraseña debe tener mínimo 8 caracteres, una mayúscula, una minúscula y un número.');
      return;
    }

    await register({ username, email, password, birthday });
  };

  const inputClass =
    'w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-md pl-xl pr-base text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300';

  return (
    <form className="space-y-md" onSubmit={handleSubmit}>
      {(error || validationError) && (
        <div className="bg-error-container text-on-error-container p-sm rounded-lg text-body-md text-center">
          {validationError || error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
        {/* Username */}
        <div className="space-y-xs">
          <label className="font-label-caps text-label-caps text-outline ml-xs" htmlFor="reg-username">
            Nombre de Usuario
          </label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">
              person
            </span>
            <input
              id="reg-username"
              type="text"
              placeholder="Ej. John Doe"
              className={inputClass}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-xs">
          <label className="font-label-caps text-label-caps text-outline ml-xs" htmlFor="reg-email">
            Correo Electrónico
          </label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">
              mail
            </span>
            <input
              id="reg-email"
              type="email"
              placeholder="tu@email.com"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Birthday */}
        <div className="space-y-xs">
          <label className="font-label-caps text-label-caps text-outline ml-xs" htmlFor="reg-birthday">
            Fecha de Nacimiento
          </label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">
              calendar_month
            </span>
            <input
              id="reg-birthday"
              type="date"
              className={inputClass}
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-xs">
          <label className="font-label-caps text-label-caps text-outline ml-xs" htmlFor="reg-password">
            Contraseña
          </label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">
              lock
            </span>
            <input
              id="reg-password"
              type="password"
              placeholder="••••••••"
              className={inputClass}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (validationError) setValidationError(null);
              }}
              required
            />
          </div>
        </div>

        {/* Confirm Password */}
        <div className="space-y-xs">
          <label className="font-label-caps text-label-caps text-outline ml-xs" htmlFor="reg-confirm-password">
            Confirmar Contraseña
          </label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">
              password
            </span>
            <input
              id="reg-confirm-password"
              type="password"
              placeholder="••••••••"
              className={inputClass}
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (validationError) setValidationError(null);
              }}
              required
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center py-xs">
        <label className="flex items-center cursor-pointer group space-x-base">
          <input
            id="reg-terms"
            type="checkbox"
            className="w-4 h-4 rounded border-outline-variant bg-surface-container-low text-primary focus:ring-primary"
            required
          />
          <span className="font-body-md text-label-caps text-on-surface-variant group-hover:text-on-surface transition-colors">
            Acepto los Términos y la Política de Privacidad.
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-primary-container text-on-primary-container font-label-caps text-label-caps py-md rounded-lg shadow-lg shadow-primary-container/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 font-bold uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Registrando...' : 'Registrarse'}
      </button>

      <div className="mt-lg pt-lg border-t border-outline-variant/10 text-center">
        <p className="font-body-md text-body-md text-on-surface-variant">
          ¿Ya tienes una cuenta?{' '}
          <Link className="text-primary font-bold hover:underline" to="/login">
            Inicia sesión
          </Link>
        </p>
      </div>
    </form>
  );
};
