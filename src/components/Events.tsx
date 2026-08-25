"use client";

import { Calendar, Clock, MapPin, Users, Ticket, CheckCircle2, Sparkles } from "lucide-react";
import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Events() {
  const sectionRef = useScrollReveal<HTMLElement>();
  const [rsvpState, setRsvpState] = useState<{ [key: string]: boolean }>({});

  const events = [
    {
      id: "event-1",
      title: "Tech Talk: AI in Everyday Life",
      date: "SEPTEMBER 15, 2026",
      time: "2:00 PM - 4:00 PM",
      location: "MCA Seminar Hall",
      speaker: "Guest Lecture by Industry Experts",
      category: "TECH TALK",
      seats: "80 Seats",
      accent: "border-cyan-500/40",
      badgeColor: "bg-cyan-500/10 text-cyan-600 dark:text-neon-cyan border-cyan-500/30",
      emoji: "🎤",
    },
    {
      id: "event-2",
      title: "Cloud Neon Hackathon 2026",
      date: "OCTOBER 20-21, 2026",
      time: "24-Hour Challenge",
      location: "MCA Lab & Auditorium",
      speaker: "Prizes + Certificates + Goodies",
      category: "HACKATHON",
      seats: "Teams of 3-4",
      accent: "border-purple-500/40",
      badgeColor: "bg-purple-500/10 text-purple-600 dark:text-neon-purple border-purple-500/30",
      emoji: "🏆",
    },
    {
      id: "event-3",
      title: "Workshop: Web Dev with React & Next.js",
      date: "NOVEMBER 05, 2026",
      time: "10:00 AM - 1:00 PM",
      location: "Computer Lab 3, MCA Block",
      speaker: "Hands-on with Manoj & Rohith (IT Coordinators)",
      category: "WORKSHOP",
      seats: "40 Seats",
      accent: "border-pink-500/40",
      badgeColor: "bg-pink-500/10 text-pink-600 dark:text-neon-pink border-pink-500/30",
      emoji: "💻",
    },
    {
      id: "event-4",
      title: "Cultural Night — Neon Fest",
      date: "DECEMBER 12, 2026",
      time: "5:00 PM Onwards",
      location: "Open Air Auditorium",
      speaker: "Music • Performances • Food Stalls",
      category: "CULTURAL",
      seats: "Open for All",
      accent: "border-amber-500/40",
      badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30",
      emoji: "🎶",
    },
    {
      id: "event-5",
      title: "Alumni Connect: Career Guidance Session",
      date: "JANUARY 18, 2027",
      time: "3:00 PM - 5:00 PM",
      location: "MCA Conference Room",
      speaker: "MCA Alumni from Top Companies",
      category: "NETWORKING",
      seats: "60 Seats",
      accent: "border-emerald-500/40",
      badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-neon-emerald border-emerald-500/30",
      emoji: "🤝",
    },
    {
      id: "event-6",
      title: "Inter-Department Sports Fest",
      date: "FEBRUARY 08, 2027",
      time: "9:00 AM - 6:00 PM",
      location: "College Sports Ground",
      speaker: "Cricket • Badminton • Football • Chess",
      category: "SPORTS",
      seats: "Open Registration",
      accent: "border-blue-500/40",
      badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30",
      emoji: "⚽",
    },
  ];

  const handleRSVP = (id: string) => {
    setRsvpState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="events"
      ref={sectionRef}
      className="py-24 relative bg-slate-100/60 dark:bg-[#080c14] border-t border-b border-slate-200 dark:border-gray-900 transition-colors duration-300"
    >
      {/* Background */}
      <div className="glow-orb w-[500px] h-[500px] bg-purple-500/10 dark:bg-purple-500/5 top-0 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 fade-in-up">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md glass-panel text-purple-600 dark:text-neon-purple text-xs font-mono">
              <Calendar className="w-3.5 h-3.5" />
              <span>MARK YOUR CALENDAR</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-mono font-extrabold text-slate-900 dark:text-white">
              Our{" "}
              <span className="text-shimmer">
                Events & Activities
              </span>
            </h2>
          </div>
          <p className="text-slate-600 dark:text-gray-400 max-w-md text-sm">
            From hackathons to cultural nights — we do it all! Check out what&apos;s coming up and reserve your spot.
          </p>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {events.map((evt) => (
            <div
              key={evt.id}
              className="fade-in-up gradient-border card-shine p-6 flex flex-col justify-between hover:scale-[1.02] transition-all duration-300 relative overflow-hidden group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono border ${evt.badgeColor}`}
                  >
                    {evt.category}
                  </span>
                  <span className="text-2xl group-hover:scale-125 transition-transform duration-300">
                    {evt.emoji}
                  </span>
                </div>

                <h3 className="text-lg font-mono font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-neon-cyan transition-colors leading-snug">
                  {evt.title}
                </h3>

                <div className="space-y-2 text-xs font-mono text-slate-600 dark:text-gray-300 pt-1">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-cyan-600 dark:text-neon-cyan shrink-0" />
                    <span>{evt.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-cyan-600 dark:text-neon-cyan shrink-0" />
                    <span>{evt.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-cyan-600 dark:text-neon-cyan shrink-0" />
                    <span>{evt.location}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-white/5 text-xs text-slate-600 dark:text-gray-300 font-sans">
                  <span className="font-semibold text-slate-900 dark:text-white">Highlight:</span> {evt.speaker}
                </div>

                <div className="flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-gray-400">
                  <Users className="w-3.5 h-3.5" />
                  {evt.seats}
                </div>
              </div>

              <button
                onClick={() => handleRSVP(evt.id)}
                className={`mt-5 w-full py-3 rounded-xl font-mono text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                  rsvpState[evt.id]
                    ? "bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                    : "bg-gradient-to-r from-neon-cyan to-purple-500 text-slate-950 hover:opacity-90 shadow-[0_0_15px_rgba(0,243,255,0.3)]"
                }`}
              >
                {rsvpState[evt.id] ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    I&apos;M IN!
                  </>
                ) : (
                  <>
                    <Ticket className="w-4 h-4" />
                    RESERVE SPOT
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
