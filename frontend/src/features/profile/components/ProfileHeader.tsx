import { Edit2, X, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useProfile } from '../hooks/useProfile';

export const ProfileHeader = () => {
  const { profile, isLoading, isUpdating, error, updateProfile } = useProfile();
  const [isEditing, setIsEditing] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    username: "",
    bio: "",
    avatar_url: ""
  });

  useEffect(() => {
    if (profile) {
      void Promise.resolve().then(() => {
        setFormData({
          username: profile.username,
          bio: profile.bio || "",
          avatar_url: profile.avatarUrl || ""
        });
      });
    }
  }, [profile]);

  const handleSave = async () => {
    if (!profile) {
      return;
    }

    setFormError(null);
    const success = await updateProfile({
      username: formData.username || undefined,
      email: profile.email,
      password: profile.password,
      bio: formData.bio || null,
      avatar_url: formData.avatar_url || null
    });
    
    if (success) {
      setIsEditing(false);
    }
  };

  if (isLoading || !profile) {
    return (
      <header className="relative mb-xl flex justify-center items-center h-40">
        <Loader2 className="animate-spin text-primary" size={32} />
      </header>
    );
  }

  return (
    <>
      <header className="relative mb-xl flex flex-col md:flex-row items-center md:items-start gap-xl pt-4">
        <div className="relative group shrink-0">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-surface-container-high ring-1 ring-primary/20 shadow-2xl bg-surface-container-highest">
            {profile.avatarUrl ? (
              <img 
                className="w-full h-full object-cover" 
                src={profile.avatarUrl} 
                alt="Avatar de perfil" 
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-on-surface-variant font-label-caps tracking-widest text-[10px]">
                SIN FOTO
              </div>
            )}
          </div>
          <button 
            onClick={() => setIsEditing(true)}
            className="absolute bottom-0 right-0 bg-primary text-on-primary p-2 rounded-full shadow-lg hover:scale-105 transition-transform" 
            aria-label="Cambiar foto"
          >
            <Edit2 size={20} />
          </button>
        </div>
        
        <div className="flex-1 text-center md:text-left md:mt-4">
          <h1 className="font-display-lg text-display-lg text-on-surface leading-none">{profile.username}</h1>
          <p className="font-body-md text-on-surface-variant opacity-80 mt-sm max-w-2xl mx-auto md:mx-0">
            {profile.bio || 'Sin biografía.'}
          </p>
          {error && <p className="text-error text-sm mt-2">{error}</p>}
        </div>
        
        <div className="flex gap-sm md:mt-4">
          <button 
            onClick={() => {
              setFormError(null);
              setIsEditing(true);
            }}
            className="px-md py-sm bg-primary text-on-primary rounded-lg font-label-caps text-label-caps hover:opacity-90 transition-all shadow-lg shadow-primary/10"
          >
            Editar Perfil
          </button>
        </div>
      </header>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-[60] bg-background/90 backdrop-blur-md flex items-center justify-center p-margin">
          <div className="bg-surface-container-high w-full max-w-lg rounded-2xl p-xl shadow-2xl border border-white/10">
            <div className="flex justify-between items-center mb-lg">
              <h2 className="font-headline-md text-headline-md text-on-surface">Editar Perfil</h2>
              <button onClick={() => setIsEditing(false)} className="text-on-surface-variant hover:text-primary transition-colors disabled:opacity-50" disabled={isUpdating}>
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-md">
              <div className="flex flex-col items-center mb-md">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-sm border-2 border-primary bg-surface-container-highest flex items-center justify-center">
                  {formData.avatar_url ? (
                    <img className="w-full h-full object-cover" src={formData.avatar_url} alt="Vista previa" />
                  ) : (
                    <span className="text-on-surface-variant text-xs">Sin Foto</span>
                  )}
                </div>
                <button className="font-label-caps text-label-caps text-primary hover:underline">
                  Cambiar Foto
                </button>
              </div>

              <div>
                <label className="block font-label-caps text-label-caps text-on-surface-variant mb-xs">NOMBRE DE USUARIO</label>
                <input 
                  className="w-full bg-surface-container border border-outline-variant/30 rounded-lg p-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50" 
                  type="text" 
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  disabled={isUpdating}
                />
              </div>

              <div>
                <label className="block font-label-caps text-label-caps text-on-surface-variant mb-xs">URL DEL AVATAR (Temporal)</label>
                <input 
                  className="w-full bg-surface-container border border-outline-variant/30 rounded-lg p-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50" 
                  type="text" 
                  value={formData.avatar_url}
                  onChange={(e) => setFormData({ ...formData, avatar_url: e.target.value })}
                  placeholder="https://..."
                  disabled={isUpdating}
                />
              </div>

              <div>
                <label className="block font-label-caps text-label-caps text-on-surface-variant mb-xs">BIO</label>
                <textarea 
                  className="w-full bg-surface-container border border-outline-variant/30 rounded-lg p-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-24 resize-none disabled:opacity-50"
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  disabled={isUpdating}
                ></textarea>
              </div>

              {formError && <p className="text-error text-sm text-center">{formError}</p>}
              {error && <p className="text-error text-sm text-center">{error}</p>}

              <button 
                onClick={handleSave}
                disabled={isUpdating}
                className="w-full py-md bg-primary text-on-primary rounded-lg font-label-caps text-label-caps mt-md hover:opacity-90 transition-all disabled:opacity-50 flex justify-center items-center gap-2"
              >
                {isUpdating ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    Guardando...
                  </>
                ) : (
                  "Guardar Cambios"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
