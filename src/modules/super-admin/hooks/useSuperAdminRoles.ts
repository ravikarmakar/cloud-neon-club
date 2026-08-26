"use client";

import { useState, useCallback } from "react";
import { CustomRole } from "../types";

const INITIAL_ROLES: CustomRole[] = [
  { name: "Super Admin", slug: "super_admin", color: "amber", desc: "Full administrative control and user verification permissions" },
  { name: "Faculty Advisor", slug: "faculty", color: "purple", desc: "Project evaluations, student approvals, and workshop direction" },
  { name: "Student Member", slug: "student", color: "cyan", desc: "Access to hackathons, cloud labs, and project submissions" },
  { name: "Lab Coordinator", slug: "lab_coordinator", color: "emerald", desc: "Manages AWS and Kubernetes sandbox credentials" },
];

export function useSuperAdminRoles(isSuperAdmin: boolean, onActionMsg?: (msg: string) => void) {
  const [customRoles, setCustomRoles] = useState<CustomRole[]>(INITIAL_ROLES);
  const [newRoleName, setNewRoleName] = useState("");
  const [newRoleDesc, setNewRoleDesc] = useState("");
  const [newRoleColor, setNewRoleColor] = useState("cyan");

  const fetchCustomRoles = useCallback(async () => {
    if (!isSuperAdmin) return;
    try {
      const res = await fetch("/api/admin/roles");
      const data = await res.json();
      if (data.roles && Array.isArray(data.roles)) {
        setCustomRoles(
          data.roles.map((r: any) => ({
            name: r.name,
            slug: r.slug,
            color: r.color || "cyan",
            desc: r.description || "Custom dynamically generated role",
          }))
        );
      }
    } catch (err) {
      console.error("Failed to fetch custom roles", err);
    }
  }, [isSuperAdmin]);

  const handleCreateCustomRole = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoleName.trim()) return;

    const slug = newRoleName.toLowerCase().replace(/\s+/g, "_");

    try {
      const res = await fetch("/api/admin/roles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newRoleName,
          description: newRoleDesc,
          color: newRoleColor,
        }),
      });
      const data = await res.json();

      setCustomRoles((prev) => [
        ...prev.filter((r) => r.slug !== slug),
        { name: newRoleName, slug, color: newRoleColor, desc: newRoleDesc || "Custom dynamically generated role" },
      ]);

      setNewRoleName("");
      setNewRoleDesc("");
      if (onActionMsg) {
        onActionMsg(data.message || `New custom role '${newRoleName}' (${slug}) saved to database!`);
      }
    } catch (err: any) {
      if (onActionMsg) {
        onActionMsg(err.message || "Failed to save dynamic role to database");
      }
    }
  };

  return {
    customRoles,
    newRoleName,
    setNewRoleName,
    newRoleDesc,
    setNewRoleDesc,
    newRoleColor,
    setNewRoleColor,
    fetchCustomRoles,
    handleCreateCustomRole,
  };
}
