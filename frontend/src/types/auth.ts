// Auth types — TS mirrors of backend app/routers/auth.py.

export interface UserPublic {
  id: string
  email: string
  role: string
  created_at: string
  // when the account accepted the privacy notice and the terms of use, and which version
  terms_accepted_at: string | null
  terms_version: string | null
  // the accepted version is the one in force; false asks the user to accept again
  terms_current: boolean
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
  // the box "I have read the privacy notice and accept the terms of use"
  accept_terms: boolean
}

/** GET /api/auth/me/summary: the cases this account owns (what the export holds
 * and the deletion removes). */
export interface AccountSummary {
  case_count: number
  shared_count: number
}
