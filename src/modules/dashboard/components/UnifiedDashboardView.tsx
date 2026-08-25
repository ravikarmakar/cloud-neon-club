"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  hasRole,
  formatRoleName,
  getRoleBadgeStyle,
} from "@/lib/auth-client";
import { useAuthSession } from "@/modules/auth/hooks/useAuthSession";
import { useSignOutMutation } from "@/modules/auth/hooks/useSignOutMutation";
import { useUpdateProfileMutation } from "@/modules/profile/hooks/useUpdateProfileMutation";
import FacultyPendingApprovalView from "./FacultyPendingApprovalView";
import {
  Cloud,
  LayoutDashboard,
  GraduationCap,
  Building,
  ShieldAlert,
  User,
  LogOut,
  Sparkles,
  Mail,
  IdCard,
  CheckCircle2,
  Lock,
  Menu,
  X,
  Award,
  Code,
  BookOpen,
  ArrowRight,
  FileCheck,
  Users,
  Database,
  KeyRound,
  Save,
  Clock,
  AlertTriangle,
  AlertCircle,
  RefreshCw,
  Check,
  MoreVertical,
  Search,
  XCircle,
  ShieldCheck,
  ChevronUp,
  Settings,
} from "lucide-react";

interface UnifiedDashboardViewProps {
  defaultTab?: "overview" | "student" | "faculty" | "admin" | "profile";
}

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

export default function UnifiedDashboardView({ defaultTab = "overview" }: UnifiedDashboardViewProps) {
  const router = useRouter();
  const { data: session, isLoading, refetch: refetchSession } = useAuthSession();
  const signOutMutation = useSignOutMutation();
  const updateProfileMutation = useUpdateProfileMutation();

  const [activeTab, setActiveTab] = useState<string>(defaultTab);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Profile Form & Roles
  const user = session?.user as any;
  let userRoles: string[] = Array.isArray(user?.roles) ? user.roles : ["student"];

  if (user?.email === "ravikarmkar94475@gmail.com" && !userRoles.includes("super_admin")) {
    userRoles = [...userRoles, "super_admin"];
  }

  const isStudent = hasRole(userRoles, "student");
  const isFaculty = hasRole(userRoles, "faculty");
  const isSuperAdmin = hasRole(userRoles, "super_admin");
  const isApproved = user?.isApproved !== false;

  // Directory Data States for Super Admin Console
  const [facultyList, setFacultyList] = useState<UserDirectoryRecord[]>([]);
  const [studentList, setStudentList] = useState<UserDirectoryRecord[]>([]);
  const [loadingDirectory, setLoadingDirectory] = useState(false);
  const [activeAdminTab, setActiveAdminTab] = useState<"faculty" | "students">("faculty");
  const [searchTerm, setSearchTerm] = useState("");
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  // Active 3-dots dropdown menu state
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  // Profile Edit States
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("Master of Computer Applications");
  const [year, setYear] = useState("1st Year");
  const [semester, setSemester] = useState("Sem-1");
  const [registrationId, setRegistrationId] = useState("");
  const [image, setImage] = useState("");
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  useEffect(() => {
    if (user && !name && user.name) {
      setName(user.name || "");
      setDepartment(user.department || "Master of Computer Applications");
      setYear(user.year || "1st Year");
      setSemester(user.semester || "Sem-1");
      setRegistrationId(user.registrationId || "");
      setImage(user.image || "");
    }
  }, [user]);

  // Fetch full user directories for Super Admin
  const fetchUserDirectories = async () => {
    if (!isSuperAdmin) return;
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

  useEffect(() => {
    if (isSuperAdmin && activeTab === "admin") {
      fetchUserDirectories();
    }
  }, [isSuperAdmin, activeTab]);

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

  const handleSignOut = async () => {
    await signOutMutation.mutateAsync();
    router.push("/auth/signin");
    router.refresh();
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess(null);
    setProfileError(null);

    try {
      await updateProfileMutation.mutateAsync({
        name,
        department,
        year,
        semester,
        registrationId,
        image,
      });

      setProfileSuccess("Your profile details have been updated successfully!");
    } catch (err: any) {
      setProfileError(err?.message || "Failed to update profile details.");
    }
  };

  // Filtered Lists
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center font-sans">
        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-4 shadow-[0_0_20px_rgba(0,243,255,0.4)]" />
        <p className="font-mono text-cyan-400 text-sm animate-pulse">Loading Cloud Neon Dashboard...</p>
      </div>
    );
  }

  if (!session || !user) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
        <div className="bg-[#0b1220] border border-cyan-500/30 rounded-3xl p-8 max-w-md text-center shadow-2xl relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center mx-auto mb-4 text-cyan-400">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-mono font-bold text-white mb-2">Access Restricted</h2>
          <p className="text-gray-400 text-sm mb-6">
            Please sign in to access your Cloud Neon Club dashboard.
          </p>
          <Link
            href="/auth/signin"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-mono text-xs font-bold text-black bg-cyan-400 hover:bg-cyan-300 transition-all shadow-[0_0_15px_rgba(0,243,255,0.3)]"
          >
            Sign In Now
          </Link>
        </div>
      </div>
    );
  }

  // Gatekeeper: Redirect and render dedicated status view for unapproved faculty members
  if (isFaculty && !isApproved && !isSuperAdmin) {
    if (typeof window !== "undefined" && !window.location.pathname.startsWith("/status")) {
      router.push("/status/pending-verification");
    }
    return <FacultyPendingApprovalView user={user} onRefresh={refetchSession} />;
  }

  return (
    <div className="min-h-screen bg-[#080c14] text-white flex font-sans overflow-hidden">
      {/* ========================================================= */}
      {/* LEFT SIDEBAR LAYOUT                                       */}
      {/* ========================================================= */}
      <aside
        className={`fixed lg:static top-0 left-0 bottom-0 z-50 w-72 bg-[#0b1220]/95 backdrop-blur-xl border-r border-cyan-500/20 flex flex-col justify-between transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="p-6 border-b border-gray-800/80 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 p-[1px] shadow-[0_0_15px_rgba(0,243,255,0.4)]">
                <div className="w-full h-full bg-[#080c14] rounded-[11px] flex items-center justify-center">
                  <Cloud className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="font-mono text-base font-bold tracking-tight text-white">
                CLOUD <span className="text-cyan-400">NEON</span>
              </span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sidebar Menu Items */}
          <nav className="px-3 py-4 space-y-1.5 font-mono text-xs">
            <button
              onClick={() => {
                setActiveTab("overview");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all ${
                activeTab === "overview"
                  ? "bg-cyan-500/15 border border-cyan-400/40 text-cyan-400 font-bold shadow-[0_0_15px_rgba(0,243,255,0.15)]"
                  : "text-gray-300 hover:text-white hover:bg-gray-800/60"
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-cyan-400" />
              Overview
            </button>

            {isStudent && (
              <button
                onClick={() => {
                  setActiveTab("student");
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all ${
                  activeTab === "student"
                    ? "bg-cyan-500/15 border border-cyan-400/40 text-cyan-400 font-bold shadow-[0_0_15px_rgba(0,243,255,0.15)]"
                    : "text-gray-300 hover:text-white hover:bg-gray-800/60"
                }`}
              >
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                Student Workspace
              </button>
            )}

            {isFaculty && (
              <button
                onClick={() => {
                  setActiveTab("faculty");
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all ${
                  activeTab === "faculty"
                    ? "bg-purple-500/15 border border-purple-400/40 text-purple-400 font-bold shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                    : "text-gray-300 hover:text-white hover:bg-gray-800/60"
                }`}
              >
              </button>
            )}

            <button
              onClick={() => {
                setActiveTab("profile");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all ${
                activeTab === "profile"
                  ? "bg-cyan-500/15 border border-cyan-400/40 text-cyan-400 font-bold shadow-[0_0_15px_rgba(0,243,255,0.15)]"
                  : "text-gray-300 hover:text-white hover:bg-gray-800/60"
              }`}
            >
              <User className="w-4 h-4 text-cyan-400" />
              My Profile & Settings
            </button>
          </nav>
        </div>

        {/* Sidebar Footer User Account Button & Menu */}
        <div className="p-4 border-t border-gray-800/80 relative">
          {/* User Account Menu Popup Modal */}
          {userMenuOpen && (
            <div className="absolute bottom-16 left-4 right-4 bg-[#0d1526] border border-cyan-500/30 rounded-2xl p-2 shadow-[0_0_30px_rgba(0,0,0,0.9)] z-50 space-y-1 font-mono text-xs animate-fadeIn">
              <div className="px-3 py-2 border-b border-gray-800">
                <p className="font-bold text-white truncate">{user.name}</p>
                <p className="text-[10px] text-gray-400 truncate">{user.email}</p>
              </div>

              <button
                onClick={() => {
                  setUserMenuOpen(false);
                  setActiveTab("profile");
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-gray-200 hover:text-white hover:bg-cyan-500/10 transition-colors text-left"
              >
                <User className="w-4 h-4 text-purple-400" />
                My Profile & Settings
              </button>

              {isSuperAdmin && (
                <Link
                  href="/dashboard/admin"
                  onClick={() => setUserMenuOpen(false)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-amber-400 font-bold hover:bg-amber-500/15 transition-colors text-left"
                >
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  Super Admin Console →
                </Link>
              )}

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
            className="w-full bg-[#080c14] hover:bg-[#0c1220] border border-cyan-500/20 hover:border-cyan-500/40 p-2.5 rounded-2xl flex items-center transition-all group"
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 to-purple-600 text-black font-bold font-mono text-xs flex items-center justify-center shrink-0">
                {user.name ? user.name.charAt(0).toUpperCase() : "U"}
              </div>
              <div className="min-w-0 text-left flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-xs font-bold text-white truncate group-hover:text-cyan-400 transition-colors">
                    {user.name}
                  </span>
                  {isFaculty ? (
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-purple-500/15 text-purple-400 border border-purple-400/40 shrink-0">
                      Faculty
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-400/40 shrink-0">
                      Student
                    </span>
                  )}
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
      {/* MAIN DASHBOARD CONTENT AREA                               */}
      {/* ========================================================= */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto h-screen">
        {/* Mobile Header Bar */}
        <header className="lg:hidden bg-[#0b1220] border-b border-cyan-500/20 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="text-cyan-400">
              <Menu className="w-6 h-6" />
            </button>
            <span className="font-mono text-sm font-bold text-white">CLOUD NEON</span>
          </div>
          <span className="font-mono text-xs text-cyan-400 uppercase font-bold">{activeTab}</span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {/* ======================================================= */}
          {/* TAB 1: OVERVIEW HUB                                     */}
          {/* ======================================================= */}
          {activeTab === "overview" && (
            <div className="space-y-8 animate-fadeIn">
              {/* Profile Banner */}
              <div className="bg-gradient-to-r from-[#0b1324] via-[#0e172e] to-[#121935] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(0,243,255,0.1)] relative overflow-hidden">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
                  <div className="flex items-center gap-4 sm:gap-6">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-cyan-400 via-cyan-500 to-purple-600 flex items-center justify-center font-bold text-black text-2xl sm:text-3xl shadow-[0_0_25px_rgba(0,243,255,0.4)]">
                      {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h1 className="text-xl sm:text-3xl font-mono font-extrabold text-white">
                          {user.name}
                        </h1>
                        {userRoles.map((roleSlug) => {
                          const style = getRoleBadgeStyle(roleSlug);
                          return (
                            <span
                              key={roleSlug}
                              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-semibold ${style.bg} ${style.text} border ${style.border}`}
                            >
                              <Sparkles className="w-3 h-3" />
                              {formatRoleName(roleSlug)}
                            </span>
                          );
                        })}
                      </div>
                      <p className="text-gray-300 text-xs sm:text-sm flex items-center gap-2">
                        <Mail className="w-4 h-4 text-cyan-400/70" />
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab("profile")}
                    className="px-4 py-2 rounded-xl font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-400/30 hover:bg-cyan-500/20 transition-all flex items-center gap-1.5"
                  >
                    Edit Profile Details →
                  </button>
                </div>
              </div>

              {/* Quick Navigation Cards */}
              <div>
                <h2 className="text-lg font-mono font-bold text-white mb-4 flex items-center gap-2">
                  <LayoutDashboard className="w-5 h-5 text-cyan-400" />
                  Your Dashboard Workspaces
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {isStudent && (
                    <button
                      onClick={() => setActiveTab("student")}
                      className="group bg-[#0b1220] border border-cyan-500/30 hover:border-cyan-400 rounded-3xl p-6 transition-all text-left flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                          <GraduationCap className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-mono font-bold text-white mb-1 group-hover:text-cyan-400">
                          Student Workspace →
                        </h3>
                        <p className="text-gray-400 text-xs sm:text-sm">
                          Access MCA hackathons, cloud lab credentials, and project submissions.
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-between font-mono text-xs text-cyan-400 font-bold">
                        <span>Open Workspace</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  )}

                  {isFaculty && (
                    <button
                      onClick={() => setActiveTab("faculty")}
                      className="group bg-[#0b1220] border border-purple-500/30 hover:border-purple-400 rounded-3xl p-6 transition-all text-left flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-400/30 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                          <Building className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-mono font-bold text-white mb-1 group-hover:text-purple-400">
                          Faculty Advisor Portal →
                        </h3>
                        <p className="text-gray-400 text-xs sm:text-sm">
                          Review student proposals, evaluate submissions, and direct MCA events.
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-between font-mono text-xs text-purple-400 font-bold">
                        <span>Open Faculty Portal</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  )}
                </div>
              </div>

              {/* Account Details Card */}
              <div className="bg-[#0b1220] border border-cyan-500/20 rounded-3xl p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                  <h3 className="text-base font-mono font-bold text-white flex items-center gap-2">
                    <IdCard className="w-5 h-5 text-cyan-400" />
                    Member Account Info
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
                  <div className="bg-[#080c14] p-3.5 rounded-xl border border-gray-800">
                    <span className="text-gray-400 block font-mono uppercase text-[10px] mb-1">Registration ID</span>
                    <span className="font-semibold text-white">{user.registrationId || "MCA-2026-MEMBER"}</span>
                  </div>
                  <div className="bg-[#080c14] p-3.5 rounded-xl border border-gray-800">
                    <span className="text-gray-400 block font-mono uppercase text-[10px] mb-1">Course / Dept</span>
                    <span className="font-semibold text-white">{user.department || "Master of Computer Applications"}</span>
                  </div>
                  <div className="bg-[#080c14] p-3.5 rounded-xl border border-gray-800">
                    <span className="text-gray-400 block font-mono uppercase text-[10px] mb-1">Semester</span>
                    <span className="font-semibold text-cyan-400 font-mono">{user.semester || "Sem-1"}</span>
                  </div>
                  <div className="bg-[#080c14] p-3.5 rounded-xl border border-gray-800">
                    <span className="text-gray-400 block font-mono uppercase text-[10px] mb-1">Status</span>
                    <span className={`font-semibold flex items-center gap-1 ${isApproved ? "text-emerald-400" : "text-amber-400"}`}>
                      {isApproved ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> Authenticated
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-3.5 h-3.5" /> Pending Verification
                        </>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================= */}
          {/* TAB 2: STUDENT WORKSPACE                                */}
          {/* ======================================================= */}
          {activeTab === "student" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-r from-[#0a1528] via-[#0d1d3a] to-[#121838] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(0,243,255,0.1)]">
                <h1 className="text-2xl font-mono font-extrabold text-white flex items-center gap-2 mb-2">
                  <GraduationCap className="w-7 h-7 text-cyan-400" />
                  Student Member Workspace
                </h1>
                <p className="text-gray-300 text-xs sm:text-sm">
                  Welcome to your MCA Cloud Neon learning tracks, hackathon sprints, and cloud credentials.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#0b1220] border border-cyan-500/20 rounded-2xl p-5 hover:border-cyan-500/40 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <Award className="w-6 h-6 text-cyan-400" />
                    <h3 className="font-mono text-base font-bold text-white">Upcoming Hackathons</h3>
                  </div>
                  <p className="text-xs text-gray-400 mb-4">
                    Join the Cloud Neon 48-Hour AI & Cloud Sprint. Submit your project repository!
                  </p>
                  <span className="text-xs font-mono text-cyan-400 flex items-center gap-1 font-bold">
                    Active Sprint <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="bg-[#0b1220] border border-cyan-500/20 rounded-2xl p-5 hover:border-cyan-500/40 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <Code className="w-6 h-6 text-purple-400" />
                    <h3 className="font-mono text-base font-bold text-white">Cloud Labs & Sandbox</h3>
                  </div>
                  <p className="text-xs text-gray-400 mb-4">
                    Access AWS, Supabase PostgreSQL, and Kubernetes lab credentials.
                  </p>
                  <span className="text-xs font-mono text-purple-400 flex items-center gap-1 font-bold">
                    Open Lab Credentials <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="bg-[#0b1220] border border-cyan-500/20 rounded-2xl p-5 hover:border-cyan-500/40 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <BookOpen className="w-6 h-6 text-emerald-400" />
                    <h3 className="font-mono text-base font-bold text-white">Project Submissions</h3>
                  </div>
                  <p className="text-xs text-gray-400 mb-4">
                    Upload your MCA Cloud semester project repo for faculty evaluation.
                  </p>
                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1 font-bold">
                    View Submissions <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================= */}
          {/* TAB 3: FACULTY ADVISOR PORTAL                            */}
          {/* ======================================================= */}
          {activeTab === "faculty" && (
            <div className="space-y-8 animate-fadeIn">
              {/* UNAPPROVED FACULTY STATUS SCREEN */}
              {!isApproved && !isSuperAdmin ? (
                <div className="bg-[#0b1220] border border-amber-500/40 rounded-3xl p-8 shadow-2xl text-center relative overflow-hidden">
                  <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-400/40 flex items-center justify-center mx-auto mb-4 text-amber-400">
                    <AlertTriangle className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-mono font-bold text-white mb-2">
                    Faculty Account Pending Super Admin Approval ⏳
                  </h2>
                  <p className="text-gray-300 text-sm max-w-lg mx-auto mb-6">
                    Hello <span className="text-cyan-400 font-semibold">{user.name}</span>, your registration details have been submitted. For security reasons, all Faculty accounts require manual verification by an MCA Super Admin before portal access is granted.
                  </p>

                  <div className="bg-[#080c14] border border-gray-800 rounded-2xl p-5 max-w-md mx-auto mb-6 text-left space-y-3 font-mono text-xs">
                    <div className="flex justify-between border-b border-gray-800 pb-2">
                      <span className="text-gray-400">Faculty Member:</span>
                      <span className="text-white font-bold">{user.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-800 pb-2">
                      <span className="text-gray-400">Department:</span>
                      <span className="text-white">{user.department || "Faculty of Computer Studies"}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-800 pb-2">
                      <span className="text-gray-400">Faculty ID:</span>
                      <span className="text-white">{user.registrationId || "FAC-PENDING"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Approval Status:</span>
                      <span className="text-amber-400 font-bold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Pending Verification
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-4">
                    <button
                      onClick={() => refetchSession()}
                      className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold text-black bg-cyan-400 hover:bg-cyan-300 transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(0,243,255,0.3)]"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Refresh Verification Status
                    </button>
                    <button
                      onClick={handleSignOut}
                      className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold text-gray-300 bg-gray-800 hover:bg-gray-700 transition-all border border-gray-700 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                /* APPROVED FACULTY PORTAL */
                <>
                  <div className="bg-gradient-to-r from-[#180e29] via-[#201036] to-[#281245] border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(168,85,247,0.1)]">
                    <h1 className="text-2xl font-mono font-extrabold text-white flex items-center gap-2 mb-2">
                      <Building className="w-7 h-7 text-purple-400" />
                      Faculty Advisor Portal
                    </h1>
                    <p className="text-gray-300 text-xs sm:text-sm">
                      Manage student workshop proposals, evaluate project submissions, and guide MCA tracks.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-[#0b1220] border border-purple-500/20 rounded-2xl p-5 hover:border-purple-500/40 transition-all">
                      <div className="flex items-center gap-3 mb-3">
                        <FileCheck className="w-6 h-6 text-purple-400" />
                        <h3 className="font-mono text-base font-bold text-white">Workshop Approvals</h3>
                      </div>
                      <p className="text-xs text-gray-400 mb-4">
                        Review upcoming student cloud workshop requests and cloud lab budgets.
                      </p>
                      <span className="text-xs font-mono text-purple-400 flex items-center gap-1 font-bold">
                        Review Requests <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="bg-[#0b1220] border border-purple-500/20 rounded-2xl p-5 hover:border-purple-500/40 transition-all">
                      <div className="flex items-center gap-3 mb-3">
                        <BookOpen className="w-6 h-6 text-cyan-400" />
                        <h3 className="font-mono text-base font-bold text-white">Project Evaluations</h3>
                      </div>
                      <p className="text-xs text-gray-400 mb-4">
                        Evaluate MCA student cloud project submissions and issue certifications.
                      </p>
                      <span className="text-xs font-mono text-cyan-400 flex items-center gap-1 font-bold">
                        Evaluate Submissions <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="bg-[#0b1220] border border-purple-500/20 rounded-2xl p-5 hover:border-purple-500/40 transition-all">
                      <div className="flex items-center gap-3 mb-3">
                        <Users className="w-6 h-6 text-emerald-400" />
                        <h3 className="font-mono text-base font-bold text-white">Student Roster</h3>
                      </div>
                      <p className="text-xs text-gray-400 mb-4">
                        View active MCA students registered across 1st and 2nd year batches.
                      </p>
                      <span className="text-xs font-mono text-emerald-400 flex items-center gap-1 font-bold">
                        View Members <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ======================================================= */}
          {/* TAB 4: SUPER ADMIN CONSOLE                               */}
          {/* ======================================================= */}
          {activeTab === "admin" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-r from-[#291e0a] via-[#38260b] to-[#452d0b] border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(251,191,36,0.12)]">
                <h1 className="text-2xl font-mono font-extrabold text-white flex items-center gap-2 mb-2">
                  <ShieldAlert className="w-7 h-7 text-amber-400" />
                  Super Admin Governance Console
                </h1>
                <p className="text-gray-300 text-xs sm:text-sm">
                  Full system governance, dynamic user directories, faculty approval 3-dot verification, and security controls.
                </p>
              </div>

              {actionMsg && (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-sm font-mono animate-fadeIn">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <div>{actionMsg}</div>
                </div>
              )}

              {/* USER DIRECTORIES CONTAINER (FACULTY & STUDENTS) */}
              <div className="bg-[#0b1220] border border-amber-500/30 rounded-3xl p-6 shadow-xl space-y-6">
                {/* Header Toolbar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-800 pb-4">
                  {/* Directory Tabs */}
                  <div className="flex items-center gap-2 bg-[#080c14] p-1.5 rounded-2xl border border-gray-800 font-mono text-xs">
                    <button
                      onClick={() => setActiveAdminTab("faculty")}
                      className={`px-4 py-2 rounded-xl transition-all font-bold flex items-center gap-2 ${
                        activeAdminTab === "faculty"
                          ? "bg-purple-500/20 text-purple-400 border border-purple-500/40 shadow-sm"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      <Building className="w-4 h-4" />
                      Faculty Directory ({facultyList.length})
                    </button>
                    <button
                      onClick={() => setActiveAdminTab("students")}
                      className={`px-4 py-2 rounded-xl transition-all font-bold flex items-center gap-2 ${
                        activeAdminTab === "students"
                          ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-sm"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      <GraduationCap className="w-4 h-4" />
                      Student Directory ({studentList.length})
                    </button>
                  </div>

                  {/* Search Bar & Refresh */}
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="text"
                        placeholder="Search name, email, ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-[#080c14] border border-gray-800 rounded-xl py-2 pl-9 pr-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 font-mono"
                      />
                    </div>
                    <button
                      onClick={fetchUserDirectories}
                      className="p-2 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 transition-all shrink-0"
                      title="Refresh Directory"
                    >
                      <RefreshCw className={`w-4 h-4 ${loadingDirectory ? "animate-spin" : ""}`} />
                    </button>
                  </div>
                </div>

                {/* ========================================= */}
                {/* DIRECTORY TAB 1: FACULTY DIRECTORY        */}
                {/* ========================================= */}
                {activeAdminTab === "faculty" && (
                  <div className="space-y-3 font-mono text-xs">
                    {filteredFaculty.length === 0 ? (
                      <div className="bg-[#080c14] p-8 rounded-2xl border border-gray-800 text-center text-gray-400">
                        No faculty accounts found matching search criteria.
                      </div>
                    ) : (
                      filteredFaculty.map((fac) => {
                        const isFacApproved = fac.isApproved !== false;
                        const isDropdownOpen = openDropdownId === fac.id;

                        return (
                          <div
                            key={fac.id}
                            className="bg-[#080c14] border border-purple-500/20 p-4 rounded-2xl flex items-center justify-between gap-4 hover:border-purple-500/40 transition-all relative"
                          >
                            <div className="flex items-center gap-4 min-w-0">
                              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 font-bold text-sm flex items-center justify-center shrink-0">
                                {fac.name ? fac.name.charAt(0).toUpperCase() : "F"}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span className="font-bold text-white text-sm truncate">{fac.name}</span>
                                  {isFacApproved ? (
                                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                                      <CheckCircle2 className="w-3 h-3" /> Verified Faculty
                                    </span>
                                  ) : (
                                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                                      <Clock className="w-3 h-3 animate-pulse" /> Pending Approval
                                    </span>
                                  )}
                                </div>
                                <p className="text-gray-400 text-xs truncate flex items-center gap-2">
                                  <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                                  {fac.email}
                                </p>
                                <p className="text-gray-500 text-[11px] mt-0.5">
                                  Dept: {fac.department || "Faculty of Computer Studies"} | ID: {fac.registrationId || "FAC-MEMBER"}
                                </p>
                              </div>
                            </div>

                            {/* THREE DOTS (⋮) ACTIONS DROPDOWN */}
                            <div className="relative shrink-0">
                              <button
                                onClick={() => setOpenDropdownId(isDropdownOpen ? null : fac.id)}
                                className="p-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700 transition-colors"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </button>

                              {/* Dropdown Menu Modal */}
                              {isDropdownOpen && (
                                <div className="absolute right-0 top-10 w-52 bg-[#0d1526] border border-cyan-500/30 rounded-2xl shadow-2xl z-50 p-1.5 space-y-1 font-mono text-xs animate-fadeIn">
                                  {!isFacApproved ? (
                                    <button
                                      onClick={() => handleFacultyAction(fac.id, "approve")}
                                      className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-emerald-400 hover:bg-emerald-500/15 font-bold transition-colors"
                                    >
                                      <Check className="w-4 h-4" />
                                      Approve & Verify
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => handleFacultyAction(fac.id, "revoke")}
                                      className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-amber-400 hover:bg-amber-500/15 font-semibold transition-colors"
                                    >
                                      <Clock className="w-4 h-4" />
                                      Set Pending Approval
                                    </button>
                                  )}

                                  <div className="border-t border-gray-800 my-1" />

                                  <button
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      setActiveTab("profile");
                                    }}
                                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-gray-300 hover:bg-gray-800 transition-colors"
                                  >
                                    <User className="w-4 h-4 text-cyan-400" />
                                    View Details
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}

                {/* ========================================= */}
                {/* DIRECTORY TAB 2: STUDENT DIRECTORY        */}
                {/* ========================================= */}
                {activeAdminTab === "students" && (
                  <div className="space-y-3 font-mono text-xs">
                    {filteredStudents.length === 0 ? (
                      <div className="bg-[#080c14] p-8 rounded-2xl border border-gray-800 text-center text-gray-400">
                        No student accounts found matching search criteria.
                      </div>
                    ) : (
                      filteredStudents.map((std) => (
                        <div
                          key={std.id}
                          className="bg-[#080c14] border border-cyan-500/20 p-4 rounded-2xl flex items-center justify-between gap-4 hover:border-cyan-500/40 transition-all"
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold text-sm flex items-center justify-center shrink-0">
                              {std.name ? std.name.charAt(0).toUpperCase() : "S"}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 mb-0.5">
                                <span className="font-bold text-white text-sm truncate">{std.name}</span>
                                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                                  {std.semester || "Sem-1"}
                                </span>
                              </div>
                              <p className="text-gray-400 text-xs truncate flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                                {std.email}
                              </p>
                              <p className="text-gray-500 text-[11px] mt-0.5">
                                Course: {std.department || "Master of Computer Applications"} | Roll ID: {std.registrationId || "MCA-STUDENT"}
                              </p>
                            </div>
                          </div>

                          <span className="px-3 py-1 rounded-xl text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 shrink-0">
                            Active Student
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Security Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-[#0b1220] border border-amber-500/20 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Faculty Count</span>
                    <Building className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="text-2xl font-mono font-extrabold text-white">{facultyList.length}</div>
                </div>

                <div className="bg-[#0b1220] border border-amber-500/20 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Student Count</span>
                    <GraduationCap className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div className="text-2xl font-mono font-extrabold text-white">{studentList.length}</div>
                </div>

                <div className="bg-[#0b1220] border border-amber-500/20 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Database Status</span>
                    <Database className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-mono font-extrabold text-emerald-400">Operational</div>
                </div>

                <div className="bg-[#0b1220] border border-amber-500/20 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Governance</span>
                    <KeyRound className="w-5 h-5 text-amber-400" />
                  </div>
                  <div className="text-2xl font-mono font-extrabold text-white">Super Admin</div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================= */}
          {/* TAB 5: MY PROFILE & SETTINGS                             */}
          {/* ======================================================= */}
          {activeTab === "profile" && (
            <div className="space-y-8 animate-fadeIn">
              {profileSuccess && (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-sm font-mono">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <div>{profileSuccess}</div>
                </div>
              )}

              {profileError && (
                <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400 text-sm font-mono">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <div>{profileError}</div>
                </div>
              )}

              <div className="bg-[#0b1220] border border-cyan-500/20 rounded-3xl p-6 sm:p-8 shadow-xl">
                <h2 className="text-lg font-mono font-bold text-white mb-6 border-b border-gray-800 pb-3 flex items-center gap-2">
                  <User className="w-5 h-5 text-cyan-400" />
                  Edit Profile & Academic Details
                </h2>

                <form onSubmit={handleProfileSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#080c14] border border-cyan-500/30 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                        Avatar Image URL
                      </label>
                      <input
                        type="url"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        placeholder="https://example.com/avatar.jpg"
                        className="w-full bg-[#080c14] border border-cyan-500/30 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                        Department
                      </label>
                      <select
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full bg-[#080c14] border border-cyan-500/30 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-cyan-400"
                      >
                        <option value="Master of Computer Applications">MCA (Computer Apps)</option>
                        <option value="Computer Science & Engineering">CSE (Computer Science)</option>
                        <option value="Information Technology">IT (Information Tech)</option>
                        <option value="Faculty of Computer Studies">Faculty of Computer Studies</option>
                      </select>
                    </div>

                    {isStudent && (
                      <div>
                        <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                          Semester
                        </label>
                        <select
                          value={semester}
                          onChange={(e) => setSemester(e.target.value)}
                          className="w-full bg-[#080c14] border border-cyan-500/30 rounded-xl py-2.5 px-3 text-sm text-cyan-400 font-mono font-bold focus:outline-none focus:border-cyan-400"
                        >
                          <option value="Sem-1">Sem-1</option>
                          <option value="Sem-2">Sem-2</option>
                          <option value="Sem-3">Sem-3</option>
                          <option value="Sem-4">Sem-4</option>
                        </select>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                        Year / Title
                      </label>
                      <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="w-full bg-[#080c14] border border-cyan-500/30 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-cyan-400"
                      >
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="Faculty Mentor">Faculty Mentor</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                        Registration ID
                      </label>
                      <input
                        type="text"
                        value={registrationId}
                        onChange={(e) => setRegistrationId(e.target.value)}
                        className="w-full bg-[#080c14] border border-cyan-500/30 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                        Account Email (Protected)
                      </label>
                      <input
                        type="email"
                        disabled
                        value={user.email}
                        className="w-full bg-gray-900/60 border border-gray-800 rounded-xl py-2.5 px-4 text-sm text-gray-400 cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={updateProfileMutation.isPending}
                    className="px-6 py-3 rounded-xl font-mono text-xs font-bold text-black bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-400 hover:opacity-95 transition-all shadow-[0_0_20px_rgba(0,243,255,0.3)] flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {updateProfileMutation.isPending ? (
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        Save Profile Changes
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
