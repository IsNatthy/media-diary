import { useState, useEffect } from 'react';
import axios from 'axios';
import { profileService } from '../services/profileService';
import type { UserProfile, UpdateProfileRequest } from '../types';

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message || 'Error al cargar el perfil';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Error al cargar el perfil';
};

export const useProfile = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await profileService.getProfile();
      setProfile(data);
    } catch (error: unknown) {
      setError(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (data: UpdateProfileRequest) => {
    setIsUpdating(true);
    setError(null);
    try {
      const updatedData = await profileService.updateProfile(data);
      setProfile(updatedData);
      return true;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.message || error.message || 'Error al actualizar el perfil');
      } else if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Error al actualizar el perfil');
      }
      return false; // Fallo
    } finally {
      setIsUpdating(false);
    }
  };

  useEffect(() => {
    void Promise.resolve().then(() => fetchProfile());
  }, []);

  return {
    profile,
    isLoading,
    isUpdating,
    error,
    updateProfile,
    refreshProfile: fetchProfile
  };
};
