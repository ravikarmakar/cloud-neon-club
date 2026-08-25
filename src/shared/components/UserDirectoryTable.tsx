"use client";

import { useState } from "react";
import {
  Mail,
  CheckCircle2,
  Clock,
  MoreVertical,
  Check,
  User,
  Search,
  RefreshCw,
  Building,
  GraduationCap,
  Sparkles,
  IdCard,
  Copy,
  ShieldAlert,
  X,
  Plus,
  Lock,
} from "lucide-react";
import { formatRoleName, getRoleBadgeStyle } from "@/lib/auth-client";

export interface UserDirectoryRecord {
  id: string;
  name: string;
  email: string;
  department: string;
  semester: string;
  registrationId: string;
  roles: string[];
  isApproved?: boolean;
  createdAt: string;
}

interface UserDirectoryTableProps {
  title: string;
  subtitle?: string;
  users: UserDirectoryRecord[];
  type: "faculty" | "student" | "all";
  loading?: boolean;
  onRefresh?: () => void;
  onAction?: (userId: string, action: "approve" | "revoke") => void;
  accentColor?: "cyan" | "purple" | "amber";
}

export default function UserDirectoryTable({
  title,
  subtitle,
  users,
  type,
  loading = false,
  onRefresh,
  onAction,
  accentColor = "amber",
}: UserDirectoryTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  // Role Assignment Modal State
  const [assignUser, setAssignUser] = useState<UserDirectoryRecord | null>(null);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [assignLoading, setAssignLoading] = useState(false);
  const [assignMsg, setAssignMsg] = useState<string | null>(null);

  const CORE_FIXED_ROLES = ["super_admin", "faculty", "student"];

  const availableRoleOptions = [
    { slug: "super_admin", label: "Super Admin", color: "amber", isFixed: true },
    { slug: "faculty", label: "Faculty Advisor", color: "purple", isFixed: true },
    { slug: "student", label: "Student Member", color: "cyan", isFixed: true },
    { slug: "lab_coordinator", label: "Lab Coordinator", color: "emerald", isFixed: false },
    { slug: "event_manager", label: "Event Manager", color: "amber", isFixed: false },
    { slug: "treasurer", label: "Club Treasurer", color: "purple", isFixed: false },
  ];

  const handleOpenAssignModal = (u: UserDirectoryRecord) => {
    setAssignUser(u);
    setSelectedRoles(Array.isArray(u.roles) ? [...u.roles] : ["student"]);
    setAssignMsg(null);
    setOpenDropdownId(null);
  };

  const handleToggleRole = (roleSlug: string, isFixed?: boolean) => {
    // Core base roles (student, faculty, super_admin) assigned to the user cannot be unselected
    if (isFixed && assignUser?.roles?.includes(roleSlug)) {
      return;
    }

    if (selectedRoles.includes(roleSlug)) {
      if (selectedRoles.length === 1) return; // Must keep at least one role
      setSelectedRoles(selectedRoles.filter((r) => r !== roleSlug));
    } else {
      setSelectedRoles([...selectedRoles, roleSlug]);
    }
  };

  const handleSaveAssignedRoles = async () => {
    if (!assignUser) return;
    setAssignLoading(true);
    setAssignMsg(null);
    try {
      const res = await fetch("/api/admin/assign-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: assignUser.id,
          roleSlug: selectedRoles,
          action: "set",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setAssignMsg(`Updated roles for ${assignUser.name}!`);
        if (onRefresh) onRefresh();
        setTimeout(() => {
          setAssignUser(null);
          setAssignMsg(null);
        }, 1200);
      } else {
        setAssignMsg(data.error || "Failed to assign roles");
      }
    } catch (err: any) {
      setAssignMsg(err.message || "Failed to assign roles");
    } finally {
      setAssignLoading(false);
    }
  };

  // Filtered users by search term
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.registrationId && u.registrationId.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (u.department && u.department.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2000);
  };

  const getAccentStyles = () => {
    switch (accentColor) {
      case "purple":
        return {
          border: "border-purple-500/30",
          hoverBorder: "hover:border-purple-500/50",
          text: "text-purple-400",
          bg: "bg-purple-500/10",
        };
      case "cyan":
        return {
          border: "border-cyan-500/30",
          hoverBorder: "hover:border-cyan-500/50",
          text: "text-cyan-400",
          bg: "bg-cyan-500/10",
        };
      default:
        return {
          border: "border-amber-500/30",
          hoverBorder: "hover:border-amber-500/50",
          text: "text-amber-400",
          bg: "bg-amber-500/10",
        };
    }
  };

  const style = getAccentStyles();

  return (
    <div className={`bg-[#0a0e19] border ${style.border} rounded-3xl p-6 shadow-2xl space-y-5 font-sans`}>
      {/* Table Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-800 pb-4">
        <div>
          <h3 className="text-base font-mono font-bold text-white flex items-center gap-2">
            {type === "faculty" ? (
              <Building className={`w-5 h-5 ${style.text}`} />
            ) : type === "student" ? (
              <GraduationCap className={`w-5 h-5 ${style.text}`} />
            ) : (
              <IdCard className={`w-5 h-5 ${style.text}`} />
            )}
            {title} ({filteredUsers.length})
          </h3>
          {subtitle && <p className="text-gray-400 text-xs mt-0.5 font-mono">{subtitle}</p>}
        </div>

        {/* Search Input & Refresh Button */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={`Search ${type} name, email, ID...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#06080e] border border-gray-800 rounded-xl py-2 pl-9 pr-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 font-mono transition-all"
            />
          </div>

          {onRefresh && (
            <button
              onClick={onRefresh}
              className="p-2 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 transition-all shrink-0"
              title="Refresh directory"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-amber-400" : ""}`} />
            </button>
          )}
        </div>
      </div>

      {/* Reusable Data Table */}
      <div className="overflow-x-auto rounded-2xl border border-gray-800/80 bg-[#06080e] min-h-[320px] pb-16">
        <table className="w-full text-left border-collapse font-mono text-xs">
          <thead>
            <tr className="bg-[#080d19] text-gray-400 uppercase text-[10px] tracking-wider border-b border-gray-800">
              <th className="py-3.5 px-4 font-bold">User Details</th>
              <th className="py-3.5 px-4 font-bold">Department & ID</th>
              <th className="py-3.5 px-4 font-bold">Roles</th>
              <th className="py-3.5 px-4 font-bold">Verification Status</th>
              <th className="py-3.5 px-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/60">
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-10 text-center text-gray-500 font-mono">
                  No records found matching query "{searchTerm}".
                </td>
              </tr>
            ) : (
              filteredUsers.map((u) => {
                const userApproved = u.isApproved !== false;
                const isDropdownOpen = openDropdownId === u.id;
                const isFaculty = u.roles?.includes("faculty");

                return (
                  <tr key={u.id} className="hover:bg-gray-900/40 transition-colors group">
                    {/* User Details */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl ${
                            isFaculty ? "bg-purple-500/15 text-purple-400 border border-purple-500/30" : "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30"
                          } font-bold text-sm flex items-center justify-center shrink-0`}
                        >
                          {u.name ? u.name.charAt(0).toUpperCase() : "U"}
                        </div>
                        <div>
                          <div className="font-bold text-white text-sm group-hover:text-amber-400 transition-colors">
                            {u.name}
                          </div>
                          <div className="text-gray-400 text-xs flex items-center gap-1.5 mt-0.5">
                            <Mail className="w-3 h-3 text-cyan-400/80" />
                            {u.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Department & ID */}
                    <td className="py-3.5 px-4 text-gray-300">
                      <div className="font-semibold text-white">{u.department || "Master of Computer Applications"}</div>
                      <div className="text-gray-400 text-[11px] flex items-center gap-2 mt-0.5">
                        <span>ID: {u.registrationId || "MCA-MEMBER"}</span>
                        {u.semester && (
                          <span className="px-1.5 py-0.2 rounded-full bg-cyan-500/10 text-cyan-400 font-bold text-[9px] border border-cyan-500/30">
                            {u.semester}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Roles */}
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1">
                        {(Array.isArray(u.roles) ? u.roles : ["student"]).map((r) => {
                          const badgeStyle = getRoleBadgeStyle(r);
                          return (
                            <span
                              key={r}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeStyle.bg} ${badgeStyle.text} border ${badgeStyle.border}`}
                            >
                              {formatRoleName(r)}
                            </span>
                          );
                        })}
                      </div>
                    </td>

                    {/* Verification Status */}
                    <td className="py-3.5 px-4">
                      {isFaculty ? (
                        userApproved ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Verified Faculty
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30 animate-pulse">
                            <Clock className="w-3.5 h-3.5" /> Pending Approval
                          </span>
                        )
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Active Student
                        </span>
                      )}
                    </td>

                    {/* Actions Menu (3 Dots ⋮) */}
                    <td className="py-3.5 px-4 text-right relative">
                      <div className="relative inline-block text-left">
                        <button
                          onClick={() => setOpenDropdownId(isDropdownOpen ? null : u.id)}
                          className="p-2 rounded-xl bg-gray-800/80 hover:bg-gray-700 text-gray-300 border border-gray-700 transition-colors"
                          title="Options"
                        >
                          <MoreVertical className="w-4 h-4 text-amber-400" />
                        </button>

                        {/* Interactive Dropdown Menu Floating Above Rows */}
                        {isDropdownOpen && (
                          <div className="absolute right-0 top-full mt-1.5 w-56 bg-[#0c1324] border border-amber-500/40 rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.95)] z-[100] p-1.5 space-y-1 text-left animate-fadeIn">
                            <div className="px-3 py-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider border-b border-gray-800">
                              User Actions
                            </div>

                            {/* Approve / Revoke Option for Faculty */}
                            {isFaculty && onAction && (
                              !userApproved ? (
                                <button
                                  onClick={() => {
                                    setOpenDropdownId(null);
                                    onAction(u.id, "approve");
                                  }}
                                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-emerald-400 hover:bg-emerald-500/15 font-bold transition-colors"
                                >
                                  <Check className="w-4 h-4" />
                                  Approve & Verify Faculty
                                </button>
                              ) : (
                                <button
                                  onClick={() => {
                                    setOpenDropdownId(null);
                                    onAction(u.id, "revoke");
                                  }}
                                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-amber-400 hover:bg-amber-500/15 font-semibold transition-colors"
                                >
                                  <Clock className="w-4 h-4" />
                                  Set Pending Approval
                                </button>
                              )
                            )}

                            <button
                              onClick={() => handleOpenAssignModal(u)}
                              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-purple-400 hover:bg-purple-500/15 font-bold transition-colors"
                            >
                              <Sparkles className="w-4 h-4 text-purple-400" />
                              Assign Custom Role
                            </button>

                            <button
                              onClick={() => {
                                setOpenDropdownId(null);
                                handleCopyEmail(u.email);
                              }}
                              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-gray-200 hover:bg-gray-800 transition-colors"
                            >
                              <Copy className="w-4 h-4 text-cyan-400" />
                              {copiedEmail === u.email ? "Copied!" : "Copy Email"}
                            </button>

                            <div className="border-t border-gray-800 my-1" />

                            <div className="px-3 py-1 text-[10px] text-gray-500 truncate">
                              ID: {u.id}
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ========================================================= */}
      {/* INTERACTIVE ROLE ASSIGNMENT MODAL                          */}
      {/* ========================================================= */}
      {assignUser && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn font-mono">
          <div className="bg-[#0b101d] border border-amber-500/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-[0_0_50px_rgba(0,0,0,0.9)] space-y-5 relative">
            <button
              onClick={() => setAssignUser(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold bg-purple-500/15 text-purple-400 border border-purple-400/30 mb-2">
                👑 Super Admin RBAC Control
              </div>
              <h3 className="text-xl font-bold text-white">
                Assign Roles: <span className="text-amber-400">{assignUser.name}</span>
              </h3>
              <p className="text-gray-400 text-xs mt-1">
                Select roles to assign to <span className="text-cyan-400">{assignUser.email}</span>. Roles dictate access privileges across platform tools.
              </p>
            </div>

            {assignMsg && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs">
                {assignMsg}
              </div>
            )}

            {/* Role Options Selection Grid */}
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {availableRoleOptions.map((role) => {
                const isSelected = selectedRoles.includes(role.slug);
                const isFixedSystemRole = role.isFixed && assignUser.roles?.includes(role.slug);
                return (
                  <button
                    key={role.slug}
                    type="button"
                    disabled={isFixedSystemRole}
                    onClick={() => handleToggleRole(role.slug, role.isFixed)}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl border transition-all text-left ${
                      isFixedSystemRole
                        ? "bg-[#090d17] border-gray-800/80 text-gray-300 opacity-90 cursor-not-allowed"
                        : isSelected
                        ? "bg-amber-500/15 border-amber-400/50 text-white shadow-[0_0_15px_rgba(251,191,36,0.15)]"
                        : "bg-[#06080e] border-gray-800 text-gray-400 hover:border-gray-700"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                          isSelected ? "bg-amber-400 border-amber-400 text-black" : "border-gray-600"
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 font-bold" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-white">{role.label}</span>
                          {isFixedSystemRole && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-gray-800 text-gray-400 border border-gray-700 flex items-center gap-1">
                              <Lock className="w-2.5 h-2.5 text-amber-400" /> Fixed
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-gray-400">slug: {role.slug}</span>
                      </div>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        isFixedSystemRole
                          ? "bg-gray-800 text-gray-400 border border-gray-700"
                          : isSelected
                          ? "bg-amber-500/20 text-amber-400 border border-amber-400/40"
                          : "bg-gray-800 text-gray-500"
                      }`}
                    >
                      {isFixedSystemRole ? "🔒 Permanent Role" : isSelected ? "Active" : "Assign"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Modal Footer Actions */}
            <div className="pt-2 flex items-center gap-3 border-t border-gray-800">
              <button
                type="button"
                onClick={() => setAssignUser(null)}
                className="flex-1 py-2.5 rounded-xl font-mono text-xs font-semibold text-gray-300 bg-gray-800 hover:bg-gray-700 transition-all"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSaveAssignedRoles}
                disabled={assignLoading}
                className="flex-1 py-2.5 rounded-xl font-mono text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-all shadow-[0_0_15px_rgba(251,191,36,0.3)] disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {assignLoading && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                Save Roles in DB
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
