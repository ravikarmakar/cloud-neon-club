"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "@/lib/auth-client";
import { LogIn, Mail, Lock, ArrowRight, AlertCircle, UserX, UserPlus, Eye, EyeOff } from "lucide-react";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorInfo, setErrorInfo] = useState<{
    message: string;
    isNotRegistered?: boolean;
  } | null>(null);

  const validate = () => {
    if (!email || !email.includes("@")) {
      setErrorInfo({ message: "Please enter a valid email address." });
      return false;
    }
    if (!password) {
      setErrorInfo({ message: "Please enter your password." });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setErrorInfo(null);

    try {
      const res = await signIn.email({
        email: email.trim(),
        password,
        callbackURL: "/dashboard",
      });

      if (res.error) {
        const rawMsg = res.error.message || "";
        const isNotFound =
          rawMsg.toLowerCase().includes("user not found") ||
          rawMsg.toLowerCase().includes("not found") ||
          res.error.status === 401 && rawMsg.toLowerCase().includes("user");

        if (isNotFound) {
          setErrorInfo({
            message: `The email "${email}" is not registered in Cloud Neon Club.`,
            isNotRegistered: true,
          });
        } else if (rawMsg.toLowerCase().includes("invalid")) {
          setErrorInfo({
            message: "Invalid password or email address. Please check your credentials.",
          });
        } else {
          setErrorInfo({
            message: rawMsg || "Failed to sign in. Please verify your details and try again.",
          });
        }
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err: any) {
      setErrorInfo({
        message: err?.message || "An unexpected network error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center px-4 relative overflow-hidden font-sans">
      {/* Background glow ORBs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-md relative z-10">
        {/* Header Logo & Title */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-black text-xl shadow-[0_0_20px_rgba(0,243,255,0.4)] group-hover:scale-105 transition-transform">
              ⚡
            </div>
            <span className="font-mono text-xl font-bold tracking-wider text-white">
              CLOUD<span className="text-cyan-400">NEON</span>
            </span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white tracking-tight">
            Welcome <span className="text-cyan-400">Back</span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Access your MCA Cloud Neon Club Portal
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#0b1220]/90 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(0,243,255,0.08)]">
          {errorInfo && (
            <div
              className={`mb-6 p-4 rounded-2xl border flex flex-col gap-3 text-xs sm:text-sm ${
                errorInfo.isNotRegistered
                  ? "bg-amber-500/10 border-amber-500/40 text-amber-300"
                  : "bg-red-500/10 border-red-500/30 text-red-400"
              }`}
            >
              <div className="flex items-start gap-3">
                {errorInfo.isNotRegistered ? (
                  <UserX className="w-5 h-5 shrink-0 mt-0.5 text-amber-400" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
                )}
                <div>
                  <p className="font-semibold">{errorInfo.message}</p>
                </div>
              </div>

              {errorInfo.isNotRegistered && (
                <div className="pt-2 border-t border-amber-500/20 flex items-center justify-between">
                  <span className="text-xs text-gray-300">Need an account?</span>
                  <Link
                    href="/auth/signup"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 text-black text-xs font-mono font-bold hover:bg-amber-300 transition-colors"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    Register Account
                  </Link>
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@college.edu"
                  className="w-full bg-[#080c14]/90 border border-cyan-500/30 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                />
              </div>
            </div>

            {/* Password Input with Eye Toggle */}
            <div>
              <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#080c14]/90 border border-cyan-500/30 rounded-xl py-3 pl-10 pr-11 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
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
                  <LogIn className="w-4 h-4" />
                  SIGN IN TO PORTAL
                  <ArrowRight className="w-4 h-4 ml-auto" />
                </>
              )}
            </button>
          </form>

          {/* Footer Note */}
          <div className="mt-6 pt-5 border-t border-gray-800/60 text-center">
            <p className="text-xs text-gray-400">
              Don't have an account yet?{" "}
              <Link href="/auth/signup" className="text-cyan-400 hover:underline font-mono font-semibold">
                Register Member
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
