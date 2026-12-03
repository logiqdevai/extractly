export interface PublicUser {
  id: string;
  email: string;
  role: string;
  created_at: Date;
}

export interface AuthResult {
  access_token: string;
  expires_in: number;
  user: PublicUser;
}

export interface MessageResult {
  message: string;
}
