"use client";

import Link from "next/link";
import { Cloud, ArrowLeft, Home, LayoutDashboard, Sparkles, AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#080c14] text-white flex flex-col justify-between font-sans relative overflow-hidden selection:bg-cyan-500 selection:text-black">
      {/* Background Decorative Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <header className="p-6 max-w-7xl w-full mx-auto flex items-center justify-between relative z-10">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 p-[1px] shadow-[0_0_15px_rgba(0,243,255,0.4)]">
            <div className="w-full h-full bg-[#080c14] rounded-[11px] flex items-center justify-center">
              <Cloud className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <span className="font-mono text-lg font-bold tracking-tight text-white">
            CLOUD <span className="text-cyan-400">NEON</span>
          </span>
        </Link>
      </header>

      {/* Main 404 Content */}
      <main className="flex-1 flex flex-col justify-center items-center px-4 text-center relative z-10 py-12">
        <div className="max-w-md w-full bg-[#0b1220]/90 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8 sm:p-10 shadow-[0_0_50px_rgba(0,243,255,0.15)] relative overflow-hidden">
          {/* Top Icon Badge */}
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-cyan-500/20 border border-cyan-400/40 flex items-center justify-center mx-auto mb-6 text-cyan-400 shadow-[0_0_25px_rgba(0,243,255,0.25)]">
            <AlertTriangle className="w-10 h-10 animate-pulse text-cyan-400" />
          </div>

          {/* 404 Glitch Number */}
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-400/40 mb-3 tracking-widest uppercase">
            ERROR 404
          </span>

          <h1 className="text-3xl sm:text-4xl font-mono font-extrabold text-white mb-3 tracking-tight">
            Signal Lost in <span className="text-cyan-400">Cloud Neon</span>
          </h1>

          <p className="text-gray-300 text-xs sm:text-sm mb-8 leading-relaxed">
            The page or route you are attempting to reach does not exist or has been relocated within the network.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 font-mono text-xs font-bold">
            <button
              onClick={() => {
                if (typeof window !== "undefined" && window.history.length > 1) {
                  window.history.back();
                } else {
                  window.location.href = "/";
                }
              }}
              className="w-full sm:flex-1 py-3 px-4 rounded-xl text-black bg-cyan-400 hover:bg-cyan-300 transition-all shadow-[0_0_20px_rgba(0,243,255,0.3)] flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>

            <Link
              href="/#events"
              className="w-full sm:flex-1 py-3 px-4 rounded-xl text-gray-200 hover:text-white bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              Browse Events
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center font-mono text-xs text-gray-500 relative z-10">
        © {new Date().getFullYear()} Cloud Neon Club. All rights reserved.
      </footer>
    </div>
  );
}
