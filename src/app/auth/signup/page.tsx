"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signUp } from "@/lib/auth-client";
import { UserPlus, Mail, Lock, User, GraduationCap, Building, IdCard, AlertCircle, Eye, EyeOff } from "lucide-react";

export default function SignUpPage() {
  const router = useRouter();

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<"student" | "faculty">("student");
  const [department, setDepartment] = useState("Master of Computer Applications");
  const [year, setYear] = useState("1st Year");
  const [registrationId, setRegistrationId] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const res = await signUp.email({
        email: email.trim(),
        password,
        name,
        roles: [selectedRole],
        department,
        year,
        registrationId,
        callbackURL: "/dashboard",
      } as any);

      if (res?.error) {
        setError(res.error.message || "Registration failed. Please check details.");
      } else {
        router.push(selectedRole === "faculty" ? "/dashboard/faculty" : "/dashboard/student");
        router.refresh();
      }
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred during registration.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden font-sans">
      {/* Background glow ORBs */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-lg relative z-10">
        {/* Header */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2 group mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-black text-xl shadow-[0_0_20px_rgba(0,243,255,0.4)] group-hover:scale-105 transition-transform">
              ⚡
            </div>
            <span className="font-mono text-xl font-bold tracking-wider text-white">
              CLOUD<span className="text-cyan-400">NEON</span>
            </span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white tracking-tight">
            Join <span className="text-cyan-400">The Club</span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Register your MCA Cloud Neon Club Account
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#0b1220]/90 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(0,243,255,0.08)]">
          {error && (
            <div className="mb-5 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-400 text-xs sm:text-sm">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>{error}</div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Single Role Picker (Radio Buttons) */}
            <div>
              <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-2">
                Account Type (Select One)
              </label>
              <div className="grid grid-cols-2 gap-3">
                {/* Student Radio Option (Default) */}
                <button
                  type="button"
                  onClick={() => setSelectedRole("student")}
                  className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all relative overflow-hidden ${
                    selectedRole === "student"
                      ? "bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_15px_rgba(0,243,255,0.2)]"
                      : "bg-[#080c14] border-gray-800 text-gray-400 hover:border-gray-700"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      selectedRole === "student"
                        ? "border-cyan-400 bg-cyan-400"
                        : "border-gray-600 bg-transparent"
                    }`}
                  >
                    {selectedRole === "student" && (
                      <div className="w-2 h-2 rounded-full bg-black" />
                    )}
                  </div>
                  <div>
                    <div className="font-mono text-xs font-bold text-white flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                      Student
                    </div>
                    <div className="text-[10px] text-gray-400">Default Member</div>
                  </div>
                </button>

                {/* Faculty Radio Option */}
                <button
                  type="button"
                  onClick={() => setSelectedRole("faculty")}
                  className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all relative overflow-hidden ${
                    selectedRole === "faculty"
                      ? "bg-purple-500/15 border-purple-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                      : "bg-[#080c14] border-gray-800 text-gray-400 hover:border-gray-700"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      selectedRole === "faculty"
                        ? "border-purple-400 bg-purple-400"
                        : "border-gray-600 bg-transparent"
                    }`}
                  >
                    {selectedRole === "faculty" && (
                      <div className="w-2 h-2 rounded-full bg-black" />
                    )}
                  </div>
                  <div>
                    <div className="font-mono text-xs font-bold text-white flex items-center gap-1">
                      <Building className="w-3.5 h-3.5 text-purple-400" />
                      Faculty
                    </div>
                    <div className="text-[10px] text-gray-400">Mentor / Advisor</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Name */}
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
                  placeholder="e.g. Alex Morgan"
                  className="w-full bg-[#080c14]/90 border border-cyan-500/30 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                />
              </div>
            </div>

            {/* Email & Password Grid with Eye Toggle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@college.edu"
                    className="w-full bg-[#080c14]/90 border border-cyan-500/30 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#080c14]/90 border border-cyan-500/30 rounded-xl py-2.5 pl-10 pr-11 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400 transition-colors p-1"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Department & Roll / ID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                  Department
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full bg-[#080c14]/90 border border-cyan-500/30 rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                >
                  <option value="Master of Computer Applications">MCA (Master of Computer Apps)</option>
                  <option value="Computer Science & Engineering">CSE (Computer Science)</option>
                  <option value="Information Technology">IT (Information Technology)</option>
                  <option value="Faculty of Computer Studies">Faculty of Computer Studies</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-1.5">
                  {selectedRole === "faculty" ? "Faculty ID Number" : "Student Roll / Reg. ID"}
                </label>
                <div className="relative">
                  <IdCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                  <input
                    type="text"
                    value={registrationId}
                    onChange={(e) => setRegistrationId(e.target.value)}
                    placeholder={selectedRole === "faculty" ? "e.g. FAC-2025-012" : "e.g. MCA-2025-042"}
                    className="w-full bg-[#080c14]/90 border border-cyan-500/30 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-4 rounded-xl font-mono text-sm font-bold text-black bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-400 hover:opacity-95 transition-all duration-200 shadow-[0_0_25px_rgba(0,243,255,0.4)] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  CREATE {selectedRole.toUpperCase()} ACCOUNT
                </>
              )}
            </button>
          </form>

          {/* Footer Note */}
          <div className="mt-6 pt-5 border-t border-gray-800/60 text-center">
            <p className="text-xs text-gray-400">
              Already have an account?{" "}
              <Link href="/auth/signin" className="text-cyan-400 hover:underline font-mono font-semibold">
                Sign In
              </Link>
            </p>
          </div>
        </div>

        {/* Back link */}
        <div className="text-center mt-6">
          <Link href="/" className="text-xs text-gray-400 hover:text-white transition-colors font-mono">
            ← Return to Cloud Neon Club Home
          </Link>
        </div>
      </div>
    </div>
  );
}
