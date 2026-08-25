"use client";

import { Rocket, Target, Heart, Zap, GraduationCap, Users } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const sectionRef = useScrollReveal<HTMLElement>();

  const highlights = [
    {
      icon: Rocket,
      title: "Event Powerhouse",
      desc: "From hackathons to cultural nights — we organize it all for the MCA department.",
      color: "text-cyan-600 dark:text-neon-cyan",
    },
    {
      icon: Heart,
      title: "Built on Community",
      desc: "Not just a club, we're a family. We grow together, celebrate together.",
      color: "text-pink-600 dark:text-neon-pink",
    },
    {
      icon: GraduationCap,
      title: "Beyond Academics",
      desc: "Soft skills, leadership, networking — preparing you for life beyond college.",
      color: "text-purple-600 dark:text-neon-purple",
    },
    {
      icon: Zap,
      title: "Student-Led Energy",
      desc: "Run entirely by MCA students who are passionate about making a difference.",
      color: "text-amber-500 dark:text-amber-400",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 bg-slate-100/70 dark:bg-[#060910] border-t border-b border-slate-200 dark:border-gray-900 relative transition-colors duration-300"
    >
      <div className="glow-orb w-[350px] h-[350px] bg-emerald-500/10 dark:bg-emerald-500/5 top-10 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gradient-border p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center fade-in-up">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-neon-cyan text-xs font-mono">
              <Target className="w-3.5 h-3.5" />
              <span>WHO WE ARE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-mono font-bold text-slate-900 dark:text-white leading-tight">
              The{" "}
              <span className="text-cyan-600 dark:text-neon-cyan">Heart & Soul</span> of the{" "}
              <span className="text-purple-600 dark:text-neon-purple">MCA Department</span>
            </h2>
            <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed font-sans">
              Cloud Neon Club is the official MCA department student club. We don&apos;t just host events — we create <strong className="text-slate-900 dark:text-white">experiences</strong>. Whether it&apos;s a coding hackathon, a cultural evening, a sports tournament, or an alumni networking session, we bring the MCA community together and make every semester memorable.
            </p>
            <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed font-sans">
              Founded by students, for students — our mission is to enrich college life beyond textbooks. We represent the MCA department in all inter-department activities and bring national-level event experiences to our campus.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 stagger-children">
            {highlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="fade-in-up p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-white/5 space-y-2 hover:border-cyan-500/40 dark:hover:border-neon-cyan/20 transition-all duration-300 group card-shine shadow-sm dark:shadow-none"
                >
                  <Icon className={`w-6 h-6 ${item.color} group-hover:scale-110 transition-transform`} />
                  <h4 className="font-mono text-sm font-bold text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-gray-400 leading-snug">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Marquee Banner */}
        <div className="mt-12 overflow-hidden rounded-2xl glass-panel py-4 border border-slate-200 dark:border-white/5">
          <div className="marquee-track">
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex items-center gap-8 px-4 whitespace-nowrap">
                {[
                  "🎉 Hackathons",
                  "🎤 Tech Talks",
                  "🎶 Cultural Nights",
                  "⚽ Sports Fest",
                  "💻 Workshops",
                  "🤝 Alumni Meets",
                  "📸 Photography Walks",
                  "🏆 Competitions",
                  "🎭 Open Mic",
                  "🍕 Food Fests",
                  "🎮 Gaming Tournaments",
                  "📚 Study Jams",
                ].map((item, i) => (
                  <span
                    key={`${setIndex}-${i}`}
                    className="text-sm font-mono text-slate-600 dark:text-gray-300 flex items-center gap-2 hover:text-cyan-600 dark:hover:text-neon-cyan transition-colors cursor-default"
                  >
                    {item}
                    <span className="text-cyan-500/40 dark:text-neon-cyan/30">•</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
