import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
});

export const { useSession, signIn, signUp, signOut, getSession } = authClient;

/**
 * Check if the user roles array includes a specific role (e.g., 'student' or 'faculty')
 */
export function hasRole(roles: string[] | undefined | null, targetRole: string): boolean {
  if (!roles) return false;
  if (Array.isArray(roles)) {
    return roles.includes(targetRole);
  }
  if (typeof roles === "string") {
    return (roles as string) === targetRole;
  }
  return false;
}

/**
 * Check if the user roles array includes any of the specified roles
 */
export function hasAnyRole(roles: string[] | undefined | null, targetRoles: string[]): boolean {
  if (!roles) return false;
  return targetRoles.some((r) => hasRole(roles, r));
}
