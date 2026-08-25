"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuthSession } from "@/modules/auth/hooks/useAuthSession";
import { useUpdateProfileMutation } from "../hooks/useUpdateProfileMutation";
import Navbar from "@/shared/components/Navbar";
import Footer from "@/shared/components/Footer";
import { hasRole, formatRoleName, getRoleBadgeStyle } from "@/lib/auth-client";
import {
  User,
  Mail,
  Building,
  GraduationCap,
  IdCard,
  CheckCircle2,
  AlertCircle,
  Save,
  Lock,
  Camera,
  Sparkles,
  ArrowLeft,
  Calendar,
} from "lucide-react";

export default function UserProfileView() {
  const { data: session, isLoading } = useAuthSession();
  const updateProfileMutation = useUpdateProfileMutation();

  const user = session?.user as any;

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("Master of Computer Applications");
  const [year, setYear] = useState("1st Year");
  const [semester, setSemester] = useState("Sem-1");
  const [registrationId, setRegistrationId] = useState("");
  const [image, setImage] = useState("");

  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setDepartment(user.department || "Master of Computer Applications");
      setYear(user.year || "1st Year");
      setSemester(user.semester || "Sem-1");
      setRegistrationId(user.registrationId || "");
      setImage(user.image || "");
    }
  }, [user]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center font-sans">
        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-4 shadow-[0_0_20px_rgba(0,243,255,0.4)]" />
        <p className="font-mono text-cyan-400 text-sm animate-pulse">Loading Member Profile...</p>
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
            Please sign in to your Cloud Neon Club account to manage your profile details.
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

  const userRoles: string[] = Array.isArray(user.roles) ? user.roles : ["student"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      await updateProfileMutation.mutateAsync({
        name,
        department,
        year,
        semester,
        registrationId,
        image,
      });

      setSuccessMsg("Your profile details have been updated successfully!");
    } catch (err: any) {
      setErrorMsg(err?.message || "Failed to update profile details.");
    }
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-white flex flex-col font-sans relative overflow-hidden">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full relative z-10">
        {/* Back Link */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 font-mono text-xs text-gray-400 hover:text-cyan-400 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Profile Card Banner */}
        <div className="bg-gradient-to-r from-[#0b1324] via-[#0e172e] to-[#121935] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 mb-8 shadow-[0_0_40px_rgba(0,243,255,0.1)] relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
            {/* Avatar Display */}
            <div className="relative group">
              {image ? (
                <img
                  src={image}
                  alt={name}
                  className="w-24 h-24 rounded-2xl object-cover border-2 border-cyan-400 shadow-[0_0_20px_rgba(0,243,255,0.3)]"
                />
              ) : (
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-cyan-400 via-cyan-500 to-purple-600 flex items-center justify-center font-bold text-black text-4xl shadow-[0_0_25px_rgba(0,243,255,0.4)]">
                  {name ? name.charAt(0).toUpperCase() : "U"}
                </div>
              )}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white">
                  {name || user.name}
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
              <p className="text-gray-300 text-xs sm:text-sm flex items-center justify-center sm:justify-start gap-2 mb-2">
                <Mail className="w-4 h-4 text-cyan-400/70" />
                {user.email}
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 font-mono text-xs text-gray-400">
                <span className="bg-[#080c14] px-2.5 py-1 rounded-lg border border-gray-800">
                  {department}
                </span>
                {hasRole(userRoles, "student") && (
                  <span className="bg-[#080c14] px-2.5 py-1 rounded-lg border border-gray-800 text-cyan-400 font-bold">
                    {semester}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        {successMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-sm font-mono animate-fadeIn">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <div>{successMsg}</div>
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400 text-sm font-mono animate-fadeIn">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <div>{errorMsg}</div>
          </div>
        )}

        {/* Edit Form */}
        <div className="bg-[#0b1220] border border-cyan-500/20 rounded-3xl p-6 sm:p-8 shadow-xl">
          <h2 className="text-lg font-mono font-bold text-white mb-6 border-b border-gray-800 pb-3 flex items-center gap-2">
            <User className="w-5 h-5 text-cyan-400" />
            Edit Profile Details
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name & Avatar URL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-[#080c14] border border-cyan-500/30 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                  Avatar Image URL (Optional)
                </label>
                <div className="relative">
                  <Camera className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                  <input
                    type="url"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://example.com/avatar.jpg"
                    className="w-full bg-[#080c14] border border-cyan-500/30 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Academic Info Grid: Department, Semester, Year */}
            <div className={`grid grid-cols-1 ${hasRole(userRoles, "student") ? "sm:grid-cols-3" : "sm:grid-cols-2"} gap-4`}>
              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                  Course / Department
                </label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/70 pointer-events-none" />
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-[#080c14] border border-cyan-500/30 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-cyan-400 transition-all"
                  >
                    <option value="Master of Computer Applications">MCA (Master of Computer Apps)</option>
                    <option value="Computer Science & Engineering">CSE (Computer Science)</option>
                    <option value="Information Technology">IT (Information Tech)</option>
                    <option value="Faculty of Computer Studies">Faculty of Computer Studies</option>
                  </select>
                </div>
              </div>

              {hasRole(userRoles, "student") && (
                <div>
                  <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                    Semester (Default: Sem-1)
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/70 pointer-events-none" />
                    <select
                      value={semester}
                      onChange={(e) => setSemester(e.target.value)}
                      className="w-full bg-[#080c14] border border-cyan-500/30 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-cyan-400 transition-all font-mono font-semibold text-cyan-400"
                    >
                      <option value="Sem-1">Sem-1</option>
                      <option value="Sem-2">Sem-2</option>
                      <option value="Sem-3">Sem-3</option>
                      <option value="Sem-4">Sem-4</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                  Year of Study / Title
                </label>
                <div className="relative">
                  <GraduationCap className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/70 pointer-events-none" />
                  <select
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full bg-[#080c14] border border-cyan-500/30 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-cyan-400 transition-all"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="Faculty Mentor">Faculty Mentor</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Registration ID & Readonly Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                  Student Roll / Registration ID
                </label>
                <div className="relative">
                  <IdCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                  <input
                    type="text"
                    value={registrationId}
                    onChange={(e) => setRegistrationId(e.target.value)}
                    placeholder="e.g. MCA-2026-042"
                    className="w-full bg-[#080c14] border border-cyan-500/30 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                  Account Email (Protected)
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    disabled
                    value={user.email}
                    className="w-full bg-gray-900/60 border border-gray-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-400 cursor-not-allowed"
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              disabled={updateProfileMutation.isPending}
              className="w-full sm:w-auto px-6 py-3 rounded-xl font-mono text-xs font-bold text-black bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-400 hover:opacity-95 transition-all shadow-[0_0_20px_rgba(0,243,255,0.3)] flex items-center justify-center gap-2 disabled:opacity-50"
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
      </main>

      <Footer />
    </div>
  );
}
