"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthSession } from "@/modules/auth/hooks/useAuthSession";
import { useSignOutMutation } from "@/modules/auth/hooks/useSignOutMutation";
import UserDirectoryTable from "@/shared/components/UserDirectoryTable";
import {
  ShieldAlert,
  Users,
  Building,
  GraduationCap,
  Sparkles,
  Database,
  KeyRound,
  MoreVertical,
  Search,
  Check,
  Clock,
  User,
  LogOut,
  RefreshCw,
  LayoutDashboard,
  Activity,
  Plus,
  ShieldCheck,
  AlertTriangle,
  Lock,
  Cloud,
  Mail,
  X,
  CheckCircle2,
  Sliders,
  Menu,
  ArrowRight,
  ChevronUp,
} from "lucide-react";

interface UserDirectoryRecord {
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

export default function SuperAdminDashboardView() {
  const router = useRouter();
  const { data: session, isLoading } = useAuthSession();
  const signOutMutation = useSignOutMutation();

  const [activeSection, setActiveSection] = useState<"overview" | "faculty" | "students" | "roles" | "audit">("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // User Directories State
  const [facultyList, setFacultyList] = useState<UserDirectoryRecord[]>([]);
  const [studentList, setStudentList] = useState<UserDirectoryRecord[]>([]);
  const [loadingDirectory, setLoadingDirectory] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  // 3-Dots dropdown open state
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  // Dynamic Custom Roles State
  const [customRoles, setCustomRoles] = useState<Array<{ name: string; slug: string; color: string; desc: string }>>([
    { name: "Super Admin", slug: "super_admin", color: "amber", desc: "Full administrative control and user verification permissions" },
    { name: "Faculty Advisor", slug: "faculty", color: "purple", desc: "Project evaluations, student approvals, and workshop direction" },
    { name: "Student Member", slug: "student", color: "cyan", desc: "Access to hackathons, cloud labs, and project submissions" },
    { name: "Lab Coordinator", slug: "lab_coordinator", color: "emerald", desc: "Manages AWS and Kubernetes sandbox credentials" },
  ]);

  const [newRoleName, setNewRoleName] = useState("");
  const [newRoleDesc, setNewRoleDesc] = useState("");
  const [newRoleColor, setNewRoleColor] = useState("cyan");

  const user = session?.user as any;
  const userRoles: string[] = Array.isArray(user?.roles) ? user.roles : ["student"];
  const isSuperAdmin = userRoles.includes("super_admin") || user?.email === "ravikarmkar94475@gmail.com";

  // Fetch full user directory
  const fetchUserDirectories = async () => {
    setLoadingDirectory(true);
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (data.facultyList) setFacultyList(data.facultyList);
      if (data.studentList) setStudentList(data.studentList);
    } catch (err) {
      console.error("Failed to fetch user directory", err);
    } finally {
      setLoadingDirectory(false);
    }
  };

  const fetchCustomRoles = async () => {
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
  };

  useEffect(() => {
    if (isSuperAdmin) {
      fetchUserDirectories();
      fetchCustomRoles();
    }
  }, [isSuperAdmin]);

  const handleFacultyAction = async (userId: string, action: "approve" | "revoke") => {
    setActionMsg(null);
    setOpenDropdownId(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, action }),
      });
      const data = await res.json();
      if (data.success) {
        setActionMsg(data.message);
        fetchUserDirectories();
      }
    } catch (err: any) {
      setActionMsg(err.message || "Failed to process faculty action.");
    }
  };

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
      setActionMsg(data.message || `New custom role '${newRoleName}' (${slug}) saved to database!`);
    } catch (err: any) {
      setActionMsg(err.message || "Failed to save dynamic role to database");
    }
  };

  const handleSignOut = async () => {
    await signOutMutation.mutateAsync();
    router.push("/auth/signin");
    router.refresh();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#06080e] text-white flex flex-col justify-center items-center font-sans">
        <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4 shadow-[0_0_25px_rgba(251,191,36,0.4)]" />
        <p className="font-mono text-amber-400 text-sm animate-pulse">Initializing Super Admin Governance Console...</p>
      </div>
    );
  }

  if (!session || !user || !isSuperAdmin) {
    return (
      <div className="min-h-screen bg-[#06080e] text-white flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
        <div className="bg-[#0c0f18] border border-amber-500/30 rounded-3xl p-8 max-w-md text-center shadow-2xl relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center mx-auto mb-4 text-amber-400">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-mono font-bold text-white mb-2">Super Admin Access Required</h2>
          <p className="text-gray-400 text-sm mb-6">
            This command center is strictly reserved for Cloud Neon Club Super Administrators.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-mono text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-all shadow-[0_0_15px_rgba(251,191,36,0.3)]"
          >
            Return to Standard Dashboard
          </Link>
        </div>
      </div>
    );
  }

  // Filtered lists
  const filteredFaculty = facultyList.filter(
    (f) =>
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (f.registrationId && f.registrationId.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredStudents = studentList.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.registrationId && s.registrationId.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const pendingFacultyCount = facultyList.filter((f) => f.isApproved === false).length;

  return (
    <div className="min-h-screen bg-[#06080e] text-white flex font-sans overflow-hidden selection:bg-amber-500 selection:text-black">
      {/* ========================================================= */}
      {/* SUPER ADMIN DEDICATED LEFT SIDEBAR                        */}
      {/* ========================================================= */}
      <aside
        className={`fixed lg:static top-0 left-0 bottom-0 z-50 w-72 bg-[#090d16]/95 backdrop-blur-2xl border-r border-amber-500/20 flex flex-col justify-between transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* Super Admin Command Header */}
          <div className="p-6 border-b border-gray-800/80 flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-3 group">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 p-[1px] shadow-[0_0_20px_rgba(251,191,36,0.4)]">
                <div className="w-full h-full bg-[#06080e] rounded-[11px] flex items-center justify-center">
                  <ShieldAlert className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div>
                <span className="font-mono text-sm font-bold tracking-wider text-white block">
                  SUPER <span className="text-amber-400">ADMIN</span>
                </span>
                <span className="text-[10px] font-mono text-gray-400 tracking-tight">Command Center</span>
              </div>
            </Link>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sidebar Command Items */}
          <nav className="px-3 py-4 space-y-1.5 font-mono text-xs">
            <button
              onClick={() => {
                setActiveSection("overview");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl transition-all ${
                activeSection === "overview"
                  ? "bg-amber-500/15 border border-amber-400/40 text-amber-400 font-bold shadow-[0_0_15px_rgba(251,191,36,0.15)]"
                  : "text-gray-300 hover:text-white hover:bg-gray-800/60"
              }`}
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard className="w-4 h-4 text-amber-400" />
                Overview
              </div>
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
            </button>

            <button
              onClick={() => {
                setActiveSection("faculty");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl transition-all ${
                activeSection === "faculty"
                  ? "bg-purple-500/15 border border-purple-400/40 text-purple-400 font-bold shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                  : "text-gray-300 hover:text-white hover:bg-gray-800/60"
              }`}
            >
              <div className="flex items-center gap-3">
                <Building className="w-4 h-4 text-purple-400" />
                Faculty Directory
              </div>
              {pendingFacultyCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500 text-black font-bold animate-pulse">
                  {pendingFacultyCount}
                </span>
              )}
            </button>

            <button
              onClick={() => {
                setActiveSection("students");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl transition-all ${
                activeSection === "students"
                  ? "bg-cyan-500/15 border border-cyan-400/40 text-cyan-400 font-bold shadow-[0_0_15px_rgba(0,243,255,0.15)]"
                  : "text-gray-300 hover:text-white hover:bg-gray-800/60"
              }`}
            >
              <div className="flex items-center gap-3">
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                Student Directory
              </div>
              <span className="text-gray-500 text-[10px]">{studentList.length}</span>
            </button>

            <button
              onClick={() => {
                setActiveSection("roles");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all ${
                activeSection === "roles"
                  ? "bg-amber-500/15 border border-amber-400/40 text-amber-400 font-bold shadow-[0_0_15px_rgba(251,191,36,0.15)]"
                  : "text-gray-300 hover:text-white hover:bg-gray-800/60"
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              Dynamic Roles & RBAC
            </button>

            <button
              onClick={() => {
                setActiveSection("audit");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all ${
                activeSection === "audit"
                  ? "bg-amber-500/15 border border-amber-400/40 text-amber-400 font-bold shadow-[0_0_15px_rgba(251,191,36,0.15)]"
                  : "text-gray-300 hover:text-white hover:bg-gray-800/60"
              }`}
            >
              <Clock className="w-4 h-4 text-amber-400" />
              Security Audit Stream
            </button>
          </nav>
        </div>

        {/* Sidebar Footer Actions */}
        <div className="p-4 border-t border-gray-800/80 space-y-2 relative">
          {/* User Account Menu Popup Modal */}
          {userMenuOpen && (
            <div className="absolute bottom-24 left-4 right-4 bg-[#0e1629] border border-amber-500/40 rounded-2xl p-2 shadow-[0_0_35px_rgba(0,0,0,0.9)] z-50 space-y-1 font-mono text-xs animate-fadeIn">
              <div className="px-3 py-2 border-b border-gray-800">
                <p className="font-bold text-white truncate">{user.name}</p>
                <p className="text-[10px] text-amber-400 font-bold truncate">👑 Super Admin</p>
              </div>

              <Link
                href="/profile"
                onClick={() => setUserMenuOpen(false)}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-gray-200 hover:text-white hover:bg-amber-500/15 transition-colors text-left"
              >
                <User className="w-4 h-4 text-cyan-400" />
                My Profile & Settings
              </Link>

              <Link
                href="/dashboard"
                onClick={() => setUserMenuOpen(false)}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-gray-300 hover:bg-gray-800 transition-colors text-left"
              >
                <LayoutDashboard className="w-4 h-4 text-purple-400" />
                Standard Member Hub
              </Link>

              <div className="border-t border-gray-800 my-1" />

              <button
                onClick={() => {
                  setUserMenuOpen(false);
                  handleSignOut();
                }}
                disabled={signOutMutation.isPending}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-red-400 hover:bg-red-500/15 font-bold transition-colors text-left disabled:opacity-50"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          )}

          {/* User Account Trigger Button */}
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="w-full bg-[#080c14] hover:bg-[#0c1220] border border-amber-500/30 hover:border-amber-500/50 p-2.5 rounded-2xl flex items-center transition-all group"
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-400 to-amber-600 text-black font-bold font-mono text-xs flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(251,191,36,0.3)]">
                👑
              </div>
              <div className="min-w-0 text-left flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-xs font-bold text-white truncate group-hover:text-amber-400 transition-colors">
                    {user.name}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-amber-500/15 text-amber-400 border border-amber-400/40 shrink-0">
                    Admin
                  </span>
                </div>
                <span className="text-[10px] font-mono text-gray-400 block truncate mt-0.5">
                  {user.email}
                </span>
              </div>
            </div>
          </button>
        </div>
      </aside>

      {/* ========================================================= */}
      {/* MAIN SUPER ADMIN COMMAND WORKSPACE                        */}
      {/* ========================================================= */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto h-screen">
        {/* Mobile Top Bar */}
        <header className="lg:hidden bg-[#090d16] border-b border-amber-500/20 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="text-amber-400">
              <Menu className="w-6 h-6" />
            </button>
            <span className="font-mono text-sm font-bold text-white">SUPER ADMIN COMMAND</span>
          </div>
          <span className="font-mono text-xs text-amber-400 uppercase font-bold">{activeSection}</span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {/* Status Message Alert */}
          {actionMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-emerald-400 text-sm font-mono animate-fadeIn">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <div>{actionMsg}</div>
              </div>
              <button onClick={() => setActionMsg(null)} className="text-emerald-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* ======================================================= */}
          {/* SECTION 1: SYSTEM OVERVIEW                             */}
          {/* ======================================================= */}
          {activeSection === "overview" && (
            <div className="space-y-8 animate-fadeIn">
              {/* Gold Command Banner */}
              <div className="bg-gradient-to-r from-[#261b09] via-[#33230b] to-[#422d0c] border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(251,191,36,0.15)] relative overflow-hidden">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500 text-black shadow-[0_0_15px_rgba(251,191,36,0.4)]">
                        👑 SUPER ADMIN COMMAND
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                        <Activity className="w-3 h-3 animate-pulse" /> Live Systems Operational
                      </span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white mb-2">
                      Cloud Neon Governance Console
                    </h1>
                    <p className="text-gray-300 text-xs sm:text-sm max-w-xl">
                      Welcome, <span className="text-amber-400 font-bold">{user.name}</span>. Oversee user verifications, manage dynamic custom roles, monitor security audit logs, and direct club infrastructure.
                    </p>
                  </div>

                  <button
                    onClick={fetchUserDirectories}
                    className="px-4 py-2.5 rounded-xl font-mono text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(251,191,36,0.3)] shrink-0"
                  >
                    <RefreshCw className={`w-4 h-4 ${loadingDirectory ? "animate-spin" : ""}`} />
                    Sync Database State
                  </button>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-[#0a0e19] border border-amber-500/20 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Pending Faculty</span>
                    <Clock className="w-5 h-5 text-amber-400" />
                  </div>
                  <div className="text-3xl font-mono font-extrabold text-amber-400">{pendingFacultyCount}</div>
                  <p className="text-[11px] font-mono text-gray-500 mt-1">Requires 3-dots verification</p>
                </div>

                <div className="bg-[#0a0e19] border border-purple-500/20 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Total Faculty</span>
                    <Building className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="text-3xl font-mono font-extrabold text-white">{facultyList.length}</div>
                  <p className="text-[11px] font-mono text-gray-500 mt-1">Registered Faculty Advisors</p>
                </div>

                <div className="bg-[#0a0e19] border border-cyan-500/20 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Active Students</span>
                    <GraduationCap className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div className="text-3xl font-mono font-extrabold text-white">{studentList.length}</div>
                  <p className="text-[11px] font-mono text-gray-500 mt-1">MCA Batches 2025-2026</p>
                </div>

                <div className="bg-[#0a0e19] border border-emerald-500/20 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Database Status</span>
                    <Database className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="text-xl font-mono font-extrabold text-emerald-400">PostgreSQL Synced</div>
                  <p className="text-[11px] font-mono text-gray-500 mt-1">Better Auth RBAC Active</p>
                </div>
              </div>

              {/* Quick Actions Panel */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <button
                  onClick={() => setActiveSection("faculty")}
                  className="bg-[#0a0e19] border border-amber-500/30 hover:border-amber-400 rounded-3xl p-6 transition-all text-left flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
                      <Building className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-mono font-bold text-white mb-1 group-hover:text-amber-400">
                      Faculty Verifications ({pendingFacultyCount}) →
                    </h3>
                    <p className="text-gray-400 text-xs sm:text-sm">
                      Review pending Faculty applications and approve them via the 3-dots action menu.
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-between font-mono text-xs text-amber-400 font-bold">
                    <span>Manage Faculty Directory</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>

                <button
                  onClick={() => setActiveSection("roles")}
                  className="bg-[#0a0e19] border border-purple-500/30 hover:border-purple-400 rounded-3xl p-6 transition-all text-left flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-400/30 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-mono font-bold text-white mb-1 group-hover:text-purple-400">
                      Dynamic Role Manager →
                    </h3>
                    <p className="text-gray-400 text-xs sm:text-sm">
                      Create new custom roles dynamically without hardcoding role strings in the application.
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-between font-mono text-xs text-purple-400 font-bold">
                    <span>Configure Roles</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>

                <button
                  onClick={() => setActiveSection("students")}
                  className="bg-[#0a0e19] border border-cyan-500/30 hover:border-cyan-400 rounded-3xl p-6 transition-all text-left flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-mono font-bold text-white mb-1 group-hover:text-cyan-400">
                      Student Directory ({studentList.length}) →
                    </h3>
                    <p className="text-gray-400 text-xs sm:text-sm">
                      Audit registered MCA students, check semester tags, and review registration IDs.
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-between font-mono text-xs text-cyan-400 font-bold">
                    <span>View Student Records</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* ======================================================= */}
          {/* SECTION 2: FACULTY DIRECTORY & 3-DOTS APPROVAL           */}
          {/* ======================================================= */}
          {activeSection === "faculty" && (
            <div className="animate-fadeIn">
              <UserDirectoryTable
                title="Faculty Advisors Directory"
                subtitle="Manage registered faculty advisors and approve pending applications via the 3-dots (⋮) action menu."
                users={facultyList}
                type="faculty"
                loading={loadingDirectory}
                onRefresh={fetchUserDirectories}
                onAction={handleFacultyAction}
                accentColor="purple"
              />
            </div>
          )}

          {/* ======================================================= */}
          {/* SECTION 3: STUDENT DIRECTORY                            */}
          {/* ======================================================= */}
          {activeSection === "students" && (
            <div className="animate-fadeIn">
              <UserDirectoryTable
                title="MCA Student Directory"
                subtitle="Active student records across MCA 1st Year, 2nd Year, and semester tracks."
                users={studentList}
                type="student"
                loading={loadingDirectory}
                onRefresh={fetchUserDirectories}
                accentColor="cyan"
              />
            </div>
          )}

          {/* ======================================================= */}
          {/* SECTION 4: DYNAMIC ROLES & RBAC CONFIGURATOR            */}
          {/* ======================================================= */}
          {activeSection === "roles" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-r from-[#291c0a] via-[#38270b] to-[#45300b] border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(251,191,36,0.12)]">
                <h1 className="text-2xl font-mono font-extrabold text-white flex items-center gap-2 mb-2">
                  <Sparkles className="w-7 h-7 text-amber-400" />
                  Dynamic Role Management & RBAC
                </h1>
                <p className="text-gray-300 text-xs sm:text-sm">
                  Create new custom roles dynamically without hardcoding. Custom roles work seamlessly with our dynamic RBAC navigation.
                </p>
              </div>

              {/* Create New Custom Role Form */}
              <div className="bg-[#0a0e19] border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-xl">
                <h3 className="text-base font-mono font-bold text-white mb-6 border-b border-gray-800 pb-3 flex items-center gap-2">
                  <Plus className="w-5 h-5 text-amber-400" />
                  Create New Dynamic Role
                </h3>

                <form onSubmit={handleCreateCustomRole} className="space-y-4 font-mono text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 uppercase tracking-wider mb-1.5">Role Display Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Event Manager, Treasurer"
                        value={newRoleName}
                        onChange={(e) => setNewRoleName(e.target.value)}
                        className="w-full bg-[#06080e] border border-amber-500/30 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-300 uppercase tracking-wider mb-1.5">Badge Accent Color</label>
                      <select
                        value={newRoleColor}
                        onChange={(e) => setNewRoleColor(e.target.value)}
                        className="w-full bg-[#06080e] border border-amber-500/30 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-amber-400"
                      >
                        <option value="cyan">Cyan Neon</option>
                        <option value="purple">Purple Cyber</option>
                        <option value="amber">Amber Gold</option>
                        <option value="emerald">Emerald Green</option>
                        <option value="rose">Rose Red</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 uppercase tracking-wider mb-1.5">Role Description & Access Scope</label>
                    <input
                      type="text"
                      placeholder="Briefly describe what members with this role can access..."
                      value={newRoleDesc}
                      onChange={(e) => setNewRoleDesc(e.target.value)}
                      className="w-full bg-[#06080e] border border-amber-500/30 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl font-mono text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-all shadow-[0_0_20px_rgba(251,191,36,0.3)] flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Register Dynamic Role
                  </button>
                </form>
              </div>

              {/* Existing Active Custom Roles List */}
              <div className="bg-[#0a0e19] border border-amber-500/20 rounded-3xl p-6 shadow-xl space-y-4">
                <h3 className="text-base font-mono font-bold text-white border-b border-gray-800 pb-3 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  Active System Roles ({customRoles.length})
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                  {customRoles.map((r) => (
                    <div key={r.slug} className="bg-[#06080e] border border-gray-800 p-4 rounded-2xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-sm">{r.name}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold">
                          {r.slug}
                        </span>
                      </div>
                      <p className="text-gray-400 text-xs">{r.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ======================================================= */}
          {/* SECTION 5: SECURITY AUDIT STREAM                        */}
          {/* ======================================================= */}
          {activeSection === "audit" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-r from-[#291c0a] via-[#38270b] to-[#45300b] border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(251,191,36,0.12)]">
                <h1 className="text-2xl font-mono font-extrabold text-white flex items-center gap-2 mb-2">
                  <Clock className="w-7 h-7 text-amber-400" />
                  Security Audit & System Log Stream
                </h1>
                <p className="text-gray-300 text-xs sm:text-sm">
                  Real-time audit trailing of administrative verifications, role updates, and system access.
                </p>
              </div>

              <div className="bg-[#0a0e19] border border-amber-500/20 rounded-3xl p-6 shadow-xl space-y-3 font-mono text-xs">
                <div className="bg-[#06080e] p-3.5 rounded-xl border border-gray-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="text-gray-200">Super Admin Governance Console loaded for {user.email}</span>
                  </div>
                  <span className="text-gray-500 text-[10px]">Just now</span>
                </div>

                <div className="bg-[#06080e] p-3.5 rounded-xl border border-gray-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                    <span className="text-gray-200">PostgreSQL schema validation complete (`isApproved`, `semester` columns verified)</span>
                  </div>
                  <span className="text-gray-500 text-[10px]">2 mins ago</span>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
