export interface UserProfile {
  id: string | number;
  username: string;
  email: string;
  password?: string;
  bio?: string | null;
  avatar_url?: string | null;
  created_at?: string;
}

export interface UpdateProfileRequest {
  username?: string;
  email?: string;
  password?: string;
  bio?: string | null;
  avatar_url?: string | null;
}
