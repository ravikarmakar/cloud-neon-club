import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
});

export const { useSession, signIn, signUp, signOut, getSession } = authClient;

export type UserRole = "student" | "faculty" | "super_admin";

export const USER_ROLES = {
  STUDENT: "student",
  FACULTY: "faculty",
  SUPER_ADMIN: "super_admin",
} as const;

/**
 * Check if the user roles array includes a specific role (e.g., 'student', 'faculty', or 'super_admin')
 */
export function hasRole(roles: string[] | undefined | null, targetRole: UserRole | string): boolean {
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
export function hasAnyRole(roles: string[] | undefined | null, targetRoles: (UserRole | string)[]): boolean {
  if (!roles) return false;
  return targetRoles.some((r) => hasRole(roles, r));
}
