/**
 * RequestUser — Shape of the user object attached to the request by JwtStrategy.
 * Available via `req.user` after JwtAuthGuard runs.
 */
export interface RequestUser {
  /** User UUID (from JWT subject claim) */
  uuid: string;
  /** User email address */
  email: string;
  /** User display name */
  name: string;
  /** Role name string (e.g. "ADMIN", "USER") */
  role: string;
}
