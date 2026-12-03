// Auth types — TS mirrors of backend app/routers/auth.py.

export interface UserPublic {
  id: string
  email: string
  role: string
  created_at: string
}

export interface TokenResponse {
  access_token: string
  token_type: string
  user: UserPublic
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
}

/** GET /api/auth/me/summary: the cases this account owns (what the export holds
 * and the deletion removes). */
export interface AccountSummary {
  case_count: number
  shared_count: number
}
