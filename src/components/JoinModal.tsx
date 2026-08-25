"use client";

import { useState } from "react";
import { X, Sparkles, CheckCircle2, Send, PartyPopper } from "lucide-react";

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function JoinModal({ isOpen, onClose }: JoinModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    studentId: "",
    email: "",
    year: "1st Year MCA",
    interest: "Technical Events",
    reason: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl glass-panel rounded-3xl border border-cyan-500/40 p-6 sm:p-8 shadow-2xl dark:shadow-[0_0_50px_rgba(0,243,255,0.2)] overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 dark:bg-neon-cyan/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-500 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close Join Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-neon-cyan text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>JOIN THE CLUB</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-mono font-bold text-slate-900 dark:text-white">
                Join <span className="text-cyan-600 dark:text-neon-cyan">Cloud Neon</span> Club
              </h2>
              <p className="text-xs text-slate-600 dark:text-gray-400 font-sans">
                Fill out the form below. Membership is open to all MCA students. Let&apos;s make your college life awesome!
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 dark:text-gray-300 mb-1">FULL NAME *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ravi Kumar"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-300 dark:border-gray-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 dark:focus:border-neon-cyan transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-gray-300 mb-1">STUDENT ID / ROLL NO *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. MCA2025001"
                    value={formData.studentId}
                    onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-300 dark:border-gray-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 dark:focus:border-neon-cyan transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 dark:text-gray-300 mb-1">EMAIL *</label>
                  <input
                    type="email"
                    required
                    placeholder="student@college.edu"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-300 dark:border-gray-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 dark:focus:border-neon-cyan transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-gray-300 mb-1">YEAR OF STUDY *</label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-300 dark:border-gray-700 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 dark:focus:border-neon-cyan transition-colors"
                  >
                    <option>1st Year MCA</option>
                    <option>2nd Year MCA</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-gray-300 mb-1">AREA OF INTEREST *</label>
                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-300 dark:border-gray-700 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 dark:focus:border-neon-cyan transition-colors"
                >
                  <option>Technical Events</option>
                  <option>Cultural & Creative</option>
                  <option>Sports & Gaming</option>
                  <option>Event Management</option>
                  <option>Content & Social Media</option>
                  <option>All of the Above!</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-gray-300 mb-1">WHAT EXCITES YOU ABOUT THE CLUB? *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us what activities or events you'd love to see, or why you want to join..."
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-300 dark:border-gray-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 dark:focus:border-neon-cyan transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-mono text-xs font-bold text-slate-950 bg-gradient-to-r from-neon-cyan to-purple-400 hover:from-cyan-300 hover:to-purple-300 transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0.5)] flex items-center justify-center gap-2 active:scale-95"
              >
                <Send className="w-4 h-4" />
                SUBMIT APPLICATION
              </button>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 text-emerald-600 dark:text-neon-emerald flex items-center justify-center border border-emerald-500/40">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-mono font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
                Welcome Aboard! <PartyPopper className="w-6 h-6 text-amber-500 dark:text-amber-400" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-gray-300 max-w-md mx-auto font-sans leading-relaxed">
                Hey <span className="text-cyan-600 dark:text-neon-cyan font-semibold">{formData.fullName}</span>! 🎉
                You&apos;re now part of the Cloud Neon Club family. We&apos;ll reach out to you at{" "}
                <span className="text-slate-900 dark:text-white font-medium">{formData.email}</span> with details about upcoming events and our WhatsApp group.
              </p>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-3 rounded-xl font-mono text-xs font-bold text-slate-950 bg-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.4)] hover:scale-105 transition-all"
            >
              AWESOME, THANKS!
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
