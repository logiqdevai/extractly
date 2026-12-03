export interface AuthenticatedUser {
  id: string;
  role: string;
  session_id: string;
}

export interface JwtPayload {
  sub: string;
  role: string;
  sid: string;
}
