import { useState, useEffect } from 'react';
import { profileService } from '../services/profileService';
import type { UserProfile, UpdateProfileRequest } from '../types';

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
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Error al cargar el perfil');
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
      return true; // Éxito
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Error al actualizar el perfil');
      return false; // Fallo
    } finally {
      setIsUpdating(false);
    }
  };

  useEffect(() => {
    fetchProfile();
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
