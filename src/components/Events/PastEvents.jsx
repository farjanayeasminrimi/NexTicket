"use client";

import React, { useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  Users,
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Trophy,
} from "lucide-react";

export const PAST_EVENTS_DATA = [
  {
    id: "past-01",
    title: "Coke Studio Live Real Magic",
    subtitle: "Flagship Outdoor Concert Experience",
    date: "NOV 10, 2023",
    venue: "Army Stadium, Dhaka",
    stats: "25,000+ Tickets Sold",
    badge: "SOLD OUT IN 20 MINS",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop",
    color: "from-red-600/30 to-black/80",
  },
  {
    id: "past-02",
    title: "Art & Music Festival 2024",
    subtitle: "3-Day Visual Arts & Live Band Showcase",
    date: "OCT 15, 2024",
    venue: "ICCB Expo Hall 4",
    stats: "18,000+ Attendees",
    badge: "FLAGSHIP SUCCESS",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop",
    color: "from-blue-600/30 to-black/80",
  },
  {
    id: "past-03",
    title: "Dhaka Makers Art & Design Fest 2025",
    subtitle: "Creatives & Innovation Exhibition",
    date: "JAN 30 - FEB 03, 2025",
    venue: "Aloki Pavilion, Tejgaon",
    stats: "30,000+ Visitors",
    badge: "RECORD BREAKING",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop",
    color: "from-amber-500/30 to-black/80",
  },
  {
    id: "past-04",
    title: "BPL Grand Youth Music Fest 2025",
    subtitle: "Celebration Youth Stadium Concert",
    date: "FEB 14, 2025",
    venue: "National Army Stadium",
    stats: "40,000+ Fans",
    badge: "SOLD OUT",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1200&auto=format&fit=crop",
    color: "from-purple-600/30 to-black/80",
  },
  {
    id: "past-05",
    title: "Falgun Flow Spring Carnival",
    subtitle: "Open-Air Music & Cultural Festival",
    date: "FEB 13, 2025",
    venue: "Chef's Table Courts",
    stats: "12,000+ Passes Issued",
    badge: "SUCCESSFUL",
    image:
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1200&auto=format&fit=crop",
    color: "from-pink-600/30 to-black/80",
  },
  {
    id: "past-06",
    title: "Darshan Raval Live Acoustic Night",
    subtitle: "International Solo Artist Soirée",
    date: "SEP 14, 2024",
    venue: "ICCB Expo Arena",
    stats: "15,000+ Attendees",
    badge: "SOLD OUT",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200&auto=format&fit=crop",
    color: "from-emerald-600/30 to-black/80",
  },
];

export default function PastEvents() {
  const [activeTab, setActiveTab] = useState(0);

  const nextSlide = () => {
    setActiveTab((prev) => (prev + 1) % PAST_EVENTS_DATA.length);
  };

  const prevSlide = () => {
    setActiveTab(
      (prev) => (prev - 1 + PAST_EVENTS_DATA.length) % PAST_EVENTS_DATA.length
    );
  };

  return (
    <section id="past-events" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Section Title Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-900 dark:bg-white/10 dark:text-slate-200 text-xs font-extrabold uppercase tracking-wider border border-amber-500/30 dark:border-white/15 shadow-sm">
          <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>Flagship Success Stories</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight font-sans">
          Flagship Events in Review: Made Easy with NexTicket
        </h2>

        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-normal leading-relaxed">
          We&apos;re proud to showcase the success of our previous flagship events, where NexTicket provided exceptional ticketing solutions from start to finish.
        </p>
      </div>

      {/* 1. Dual-Row Smooth Marquee Showcase */}
      <div className="space-y-6 relative">
        {/* Soft edge blur overlays for seamless infinite scroll aesthetic */}
        <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[var(--bg-main)] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[var(--bg-main)] to-transparent z-10 pointer-events-none" />

        {/* Top Marquee Row (Scroll Left) */}
        <div className="flex gap-6 overflow-hidden select-none">
          <div className="flex gap-6 animate-marquee flex-nowrap shrink-0">
            {PAST_EVENTS_DATA.concat(PAST_EVENTS_DATA).map((item, idx) => (
              <div
                key={`row1-${idx}`}
                className="group relative w-80 sm:w-96 h-56 sm:h-64 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/15 shadow-xl hover:shadow-2xl transition-all duration-350 shrink-0 hover:scale-[1.02] cursor-pointer bg-slate-900"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${item.image})` }}
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-emerald-500/90 text-white shadow-md backdrop-blur-md flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>COMPLETED</span>
                  </span>

                  <span className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-black/60 text-amber-300 border border-amber-500/30 backdrop-blur-md">
                    {item.badge}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-4 left-4 right-4 z-10 space-y-2">
                  <div className="space-y-0.5">
                    <div className="text-xs text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{item.date}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-white line-clamp-1 leading-tight group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs text-slate-300">
                    <div className="flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span className="truncate">{item.venue}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] font-bold text-amber-300 bg-black/50 px-2 py-0.5 rounded-lg border border-white/10 shrink-0">
                      <Users className="w-3 h-3" />
                      <span>{item.stats}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Marquee Row (Scroll Right - Reverse) */}
        <div className="flex gap-6 overflow-hidden select-none">
          <div className="flex gap-6 animate-marquee-reverse flex-nowrap shrink-0">
            {PAST_EVENTS_DATA.slice()
              .reverse()
              .concat(PAST_EVENTS_DATA.slice().reverse())
              .map((item, idx) => (
                <div
                  key={`row2-${idx}`}
                  className="group relative w-80 sm:w-96 h-56 sm:h-64 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/15 shadow-xl hover:shadow-2xl transition-all duration-350 shrink-0 hover:scale-[1.02] cursor-pointer bg-slate-900"
                >
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />

                  {/* Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-emerald-500/90 text-white shadow-md backdrop-blur-md flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>COMPLETED</span>
                    </span>

                    <span className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-black/60 text-amber-300 border border-amber-500/30 backdrop-blur-md">
                      {item.badge}
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 space-y-2">
                    <div className="space-y-0.5">
                      <div className="text-xs text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{item.date}</span>
                      </div>
                      <h3 className="text-lg font-extrabold text-white line-clamp-1 leading-tight group-hover:text-amber-300 transition-colors">
                        {item.title}
                      </h3>
                    </div>

                    <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs text-slate-300">
                      <div className="flex items-center gap-1 truncate">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{item.venue}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] font-bold text-amber-300 bg-black/50 px-2 py-0.5 rounded-lg border border-white/10 shrink-0">
                        <Users className="w-3 h-3" />
                        <span>{item.stats}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
