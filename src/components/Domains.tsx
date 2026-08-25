"use client";

import { Lightbulb, Code2, Palette, Gamepad2, Megaphone, Brain, ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Domains() {
  const sectionRef = useScrollReveal<HTMLElement>();

  const domains = [
    {
      id: "technical",
      icon: Code2,
      title: "Technical Events",
      tags: ["Hackathons", "Coding Contests", "Workshops", "Tech Talks"],
      color: "from-cyan-500 to-blue-600",
      accentColor: "text-cyan-600 dark:text-neon-cyan",
      borderColor: "hover:border-cyan-500/50 dark:hover:border-neon-cyan/50",
      description:
        "Hands-on coding workshops, hackathons, and guest lectures that sharpen your technical edge. Learn real-world skills beyond the classroom.",
    },
    {
      id: "creative",
      icon: Palette,
      title: "Creative & Cultural",
      tags: ["Cultural Night", "Art", "Photography", "Open Mic"],
      color: "from-purple-500 to-indigo-600",
      accentColor: "text-purple-600 dark:text-neon-purple",
      borderColor: "hover:border-purple-500/50 dark:hover:border-neon-purple/50",
      description:
        "Express yourself! From art competitions and photography walks to cultural performances — Cloud Neon Club celebrates creativity in all forms.",
    },
    {
      id: "sports",
      icon: Gamepad2,
      title: "Sports & Gaming",
      tags: ["Cricket", "Football", "Badminton", "E-Sports"],
      color: "from-pink-500 to-rose-600",
      accentColor: "text-pink-600 dark:text-neon-pink",
      borderColor: "hover:border-pink-500/50 dark:hover:border-neon-pink/50",
      description:
        "Inter-department tournaments, e-sports competitions, and friendly matches that build team spirit and keep the competitive fire alive.",
    },
    {
      id: "leadership",
      icon: Brain,
      title: "Leadership & Growth",
      tags: ["Seminars", "Alumni Talks", "Career Guidance", "Soft Skills"],
      color: "from-emerald-500 to-teal-600",
      accentColor: "text-emerald-600 dark:text-neon-emerald",
      borderColor: "hover:border-emerald-500/50 dark:hover:border-neon-emerald/50",
      description:
        "Personality development, alumni networking, placement preparation, and leadership workshops that prepare you for the real world.",
    },
  ];

  return (
    <section
      id="domains"
      ref={sectionRef}
      className="py-24 relative bg-slate-50 dark:bg-[#060910] transition-colors duration-300"
    >
      <div className="glow-orb w-[400px] h-[400px] bg-cyan-500/10 dark:bg-cyan-500/5 bottom-0 right-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center space-y-4 mb-16 fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md glass-panel text-cyan-600 dark:text-neon-cyan text-xs font-mono">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>WHAT WE DO</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-mono font-extrabold text-slate-900 dark:text-white">
            Our{" "}
            <span className="text-shimmer">
              Activity Domains
            </span>
          </h2>
          <p className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Cloud Neon Club isn&apos;t just about tech. We cover everything — technical, creative, sports, and personal growth — all on behalf of the MCA department.
          </p>
        </div>

        {/* Domains Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 stagger-children">
          {domains.map((domain) => {
            const Icon = domain.icon;
            return (
              <div
                key={domain.id}
                className={`fade-in-up gradient-border card-shine p-8 ${domain.borderColor} transition-all duration-300 group hover:-translate-y-1`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${domain.color} p-[1px] shadow-md group-hover:scale-110 transition-transform duration-300`}
                  >
                    <div className="w-full h-full bg-white dark:bg-[#080c14] rounded-[15px] flex items-center justify-center transition-colors">
                      <Icon className={`w-7 h-7 ${domain.accentColor}`} />
                    </div>
                  </div>
                  <span className="text-slate-400 dark:text-gray-600 group-hover:text-cyan-600 dark:group-hover:text-neon-cyan group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                    <ArrowUpRight className="w-6 h-6" />
                  </span>
                </div>

                <h3 className="text-2xl font-mono font-bold text-slate-900 dark:text-white mb-3 group-hover:text-cyan-600 dark:group-hover:text-neon-cyan transition-colors">
                  {domain.title}
                </h3>
                <p className="text-slate-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                  {domain.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200 dark:border-gray-800/80">
                  {domain.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-gray-700/50 hover:border-cyan-500/40 dark:hover:border-neon-cyan/30 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
