export interface UserProfile {
  id: string;
  name: string;
  email: string;
  preferredTrackId: string;
}

export interface Session {
  token: string;
  user: UserProfile;
  expiresAt: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  preferredTrackId?: string;
}
