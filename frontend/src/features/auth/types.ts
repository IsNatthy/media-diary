export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  birthday: string;
}

export interface AuthUser {
  id: number;
  username: string;
  email: string;
}
