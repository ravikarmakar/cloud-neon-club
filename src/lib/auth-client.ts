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

/**
 * Dynamically format any role slug into a human-readable title
 * Examples: 'super_admin' -> 'Super Admin', 'lead_organizer' -> 'Lead Organizer'
 */
export function formatRoleName(roleSlug: string): string {
  if (!roleSlug) return "";
  if (roleSlug === "super_admin") return "Super Admin";
  return roleSlug
    .split(/[-_]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

/**
 * Dynamically get Tailwind styling for any role badge
 */
export function getRoleBadgeStyle(roleSlug: string): { bg: string; text: string; border: string } {
  switch (roleSlug) {
    case "super_admin":
    case "admin":
      return { bg: "bg-amber-500/15", text: "text-amber-400", border: "border-amber-400/40" };
    case "faculty":
      return { bg: "bg-purple-500/15", text: "text-purple-400", border: "border-purple-400/40" };
    case "student":
      return { bg: "bg-cyan-500/15", text: "text-cyan-400", border: "border-cyan-400/40" };
    default:
      return { bg: "bg-emerald-500/15", text: "text-emerald-400", border: "border-emerald-400/40" };
  }
}

/**
 * Dynamically resolve the dashboard route path for any role
 */
export function getRoleDashboardPath(roleSlug: string): string {
  if (roleSlug === "super_admin" || roleSlug === "admin") return "/dashboard/admin";
  return `/dashboard/${roleSlug}`;
}

/**
 * Get dynamic default description for role dashboard card
 */
export function getRoleDescription(roleSlug: string): string {
  switch (roleSlug) {
    case "student":
      return "Access MCA hackathons, learning tracks, and cloud lab credentials.";
    case "faculty":
      return "Review student proposals, evaluate project submissions, and direct MCA events.";
    case "super_admin":
    case "admin":
      return "Full platform governance, user role management, system health, and database audits.";
    default:
      return `Access custom privileges, assignments, and tools for ${formatRoleName(roleSlug)}.`;
  }
}
