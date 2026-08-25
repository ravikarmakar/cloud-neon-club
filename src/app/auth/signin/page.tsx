"use client";

import SignInCard from "@/modules/auth/components/SignInCard";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-center items-center px-4 relative overflow-hidden font-sans">
      {/* Background glow ORBs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Auth Card */}
      <SignInCard />
    </div>
  );
}
