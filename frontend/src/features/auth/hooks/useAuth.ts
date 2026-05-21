import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import type { LoginRequest, RegisterRequest } from '../types';
import { setUserId, removeUserId } from '../../../lib/auth';

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const login = async (credentials: LoginRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await authService.login(credentials);
      setUserId(response.id);
      navigate('/diary');
    } catch (err: any) {
      if (err?.message === 'USER_NOT_FOUND') {
        setError('No se encontró un usuario con ese correo.');
      } else {
        setError('No se pudo iniciar sesión. Intenta nuevamente.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await authService.register(data);
      setUserId(response.id);
      navigate('/diary');
    } catch (err: any) {
      setError('Hubo un problema al crear la cuenta. Verifica tus datos o intenta con otro correo.');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    removeUserId();
    navigate('/login');
  };

  return { login, register, logout, isLoading, error, setError };
};
