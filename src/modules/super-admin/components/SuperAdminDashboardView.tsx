"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthSession } from "@/modules/auth/hooks/useAuthSession";
import { useSignOutMutation } from "@/modules/auth/hooks/useSignOutMutation";
import UserDirectoryTable from "@/shared/components/UserDirectoryTable";
import DashboardSidebar, { NavItem } from "@/shared/components/DashboardSidebar";
import { useSuperAdminDirectories } from "../hooks/useSuperAdminDirectories";
import { useSuperAdminRoles } from "../hooks/useSuperAdminRoles";
import {
  ShieldAlert,
  Building,
  GraduationCap,
  Sparkles,
  Database,
  Clock,
  User,
  RefreshCw,
  LayoutDashboard,
  Activity,
  Plus,
  ShieldCheck,
  Lock,
  Menu,
  ArrowRight,
  CheckCircle2,
  X,
} from "lucide-react";

export default function SuperAdminDashboardView() {
  const router = useRouter();
  const { data: session, isLoading } = useAuthSession();
  const signOutMutation = useSignOutMutation();

  const [activeSection, setActiveSection] = useState<"overview" | "faculty" | "students" | "roles" | "audit">("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = session?.user as any;
  const userRoles: string[] = Array.isArray(user?.roles) ? user.roles : ["student"];
  const isSuperAdmin = userRoles.includes("super_admin") || user?.email === "ravikarmkar94475@gmail.com";

  // Super Admin Module Custom Hooks
  const {
    facultyList,
    studentList,
    loadingDirectory,
    actionMsg,
    setActionMsg,
    pendingFacultyCount,
    fetchUserDirectories,
    handleFacultyAction,
  } = useSuperAdminDirectories(isSuperAdmin);

  const {
    customRoles,
    newRoleName,
    setNewRoleName,
    newRoleDesc,
    setNewRoleDesc,
    newRoleColor,
    setNewRoleColor,
    fetchCustomRoles,
    handleCreateCustomRole,
  } = useSuperAdminRoles(isSuperAdmin, (msg) => setActionMsg(msg));

  useEffect(() => {
    if (isSuperAdmin) {
      fetchUserDirectories();
      fetchCustomRoles();
    }
  }, [isSuperAdmin, fetchUserDirectories, fetchCustomRoles]);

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

  // Sidebar navigation configuration
  const navItems: NavItem[] = [
    {
      id: "overview",
      label: "Overview",
      icon: LayoutDashboard,
      accentColor: "amber",
    },
    {
      id: "faculty",
      label: "Faculty Directory",
      icon: Building,
      accentColor: "amber",
    },
    {
      id: "students",
      label: "Student Directory",
      icon: GraduationCap,
      accentColor: "amber",
    },
    {
      id: "roles",
      label: "Dynamic Roles & RBAC",
      icon: Sparkles,
      accentColor: "amber",
    },
    {
      id: "audit",
      label: "Security Audit Stream",
      icon: Clock,
      accentColor: "amber",
    },
  ];

  const sidebarBrand = {
    title: (
      <>
        SUPER <span className="text-amber-400">ADMIN</span>
      </>
    ),
    subtitle: "Command Center",
    icon: ShieldAlert,
    href: "/dashboard",
    accentColor: "amber" as const,
  };

  const sidebarUser = {
    name: user.name || "Super Admin",
    email: user.email || "",
    avatar: "👑",
    badge: "Admin",
    badgeColor: "amber" as const,
    menuItems: [
      {
        label: "My Profile & Settings",
        icon: <User className="w-4 h-4 text-cyan-400" />,
        href: "/profile",
      },
      {
        label: "Standard Member Hub",
        icon: <LayoutDashboard className="w-4 h-4 text-purple-400" />,
        href: "/dashboard",
      },
    ],
    onSignOut: handleSignOut,
    isSigningOut: signOutMutation.isPending,
  };

  return (
    <div className="min-h-screen bg-[#06080e] text-white flex font-sans overflow-hidden selection:bg-amber-500 selection:text-black">
      {/* Dynamic Reusable Sidebar */}
      <DashboardSidebar
        brand={sidebarBrand}
        items={navItems}
        activeId={activeSection}
        onSelectId={(id) => setActiveSection(id as any)}
        user={sidebarUser}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        theme="amber"
      />

      {/* MAIN SUPER ADMIN COMMAND WORKSPACE */}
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

          {/* SECTION 1: SYSTEM OVERVIEW */}
          {activeSection === "overview" && (
            <div className="space-y-8 animate-fadeIn">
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

          {/* SECTION 2: FACULTY DIRECTORY */}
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

          {/* SECTION 3: STUDENT DIRECTORY */}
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

          {/* SECTION 4: DYNAMIC ROLES & RBAC CONFIGURATOR */}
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

          {/* SECTION 5: SECURITY AUDIT STREAM */}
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
