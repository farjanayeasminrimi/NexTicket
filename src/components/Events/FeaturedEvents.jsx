"use client";

import React, { useState } from "react";
import {
  Calendar,
  MapPin,
  Ticket,
  ArrowRight,
  Sparkles,
  Clock,
  ChevronRight,
  Filter,
} from "lucide-react";

/**
 * Featured Events Data (Sequenced from Latest Launch to Oldest Launch)
 */
export const FEATURED_EVENTS = [
  {
    id: "evt-01",
    title: "CyberPulse Electronic Symphony 2027",
    subtitle: "Futuristic Laser & Synthesizer Festival",
    launchDate: "2026-12-15", // Latest Launch
    eventDate: "JAN 18, 2027",
    time: "09:00 PM EST",
    location: "Neo Horizon Dome, Los Angeles",
    price: "$140 - $680",
    category: "CONCERT",
    image: "/images/concert.jpg",
    statusTag: "JUST LAUNCHED",
    isNew: true,
  },
  {
    id: "evt-02",
    title: "Global Tech Executive Summit 2026",
    subtitle: "AI Infrastructure & Leadership Expo",
    launchDate: "2026-11-20",
    eventDate: "DEC 05, 2026",
    time: "09:00 AM PST",
    location: "Silicon Convention Center, San Francisco",
    price: "$290 - $1,200",
    category: "CORPORATE",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop",
    statusTag: "NEW LAUNCH",
    isNew: true,
  },
  {
    id: "evt-03",
    title: "Royal Celestial Gala & Opera",
    subtitle: "Black-Tie Symphony & Dinner Reception",
    launchDate: "2026-10-10",
    eventDate: "NOV 14, 2026",
    time: "07:30 PM CET",
    location: "Palais de Grand Opera, Paris",
    price: "$450 - $1,800",
    category: "GALA",
    image: "/images/gala.jpg",
    statusTag: "FEATURED",
    isNew: false,
  },
  {
    id: "evt-04",
    title: "Quantum Harmony World Tour",
    subtitle: "70-Piece Orchestra with Synthwave Beats",
    launchDate: "2026-09-01",
    eventDate: "SEP 28, 2026",
    time: "08:00 PM EST",
    location: "Nexus Arena, New York",
    price: "$120 - $550",
    category: "CONCERT",
    image: "/images/concert.jpg",
    statusTag: "POPULAR",
    isNew: false,
  },
  {
    id: "evt-05",
    title: "Synthwave Nights Summer Fest",
    subtitle: "3 Days of Neon, Laser & Stage Pyrotechnics",
    launchDate: "2026-08-10",
    eventDate: "DEC 08, 2026",
    time: "04:00 PM JST",
    location: "Outdoor Arena, Tokyo",
    price: "$180 - $720",
    category: "FESTIVAL",
    image: "/images/festival.jpg",
    statusTag: "SELLING FAST",
    isNew: false,
  },
  {
    id: "evt-06",
    title: "Midnight Jazz & Culinary Soirée",
    subtitle: "Intimate Waterfront Live Performances",
    launchDate: "2026-07-22",
    eventDate: "AUG 30, 2026",
    time: "08:30 PM EST",
    location: "Harbor Promenade, Miami",
    price: "$95 - $320",
    category: "PRIVATE",
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1200&auto=format&fit=crop",
    statusTag: "LIMITED",
    isNew: false,
  },
];

export default function FeaturedEvents() {
  const [showAll, setShowAll] = useState(false);

  // Sort events chronologically from latest launched date to older sequences
  const sortedEvents = [...FEATURED_EVENTS].sort(
    (a, b) => new Date(b.launchDate) - new Date(a.launchDate)
  );

  // Show only 3 cards by default, or all when toggled
  const displayedEvents = showAll ? sortedEvents : sortedEvents.slice(0, 3);

  return (
    <section id="events" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-slate-200 dark:border-white/10 pb-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 text-xs font-bold uppercase tracking-wider border border-slate-200 dark:border-white/15">
            <Sparkles className="w-3.5 h-3.5 text-slate-500 dark:text-slate-300" />
            <span>Latest Event Launches</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight font-sans">
            Featured Events
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl font-light">
            Discover newly launched concerts, galas, and festivals ordered from latest to older releases.
          </p>
        </div>

        {/* View All Toggle / Link */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 dark:border-white/20 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-900 dark:text-white font-semibold text-xs transition-all backdrop-blur-md cursor-pointer"
          >
            <span>{showAll ? "Show Top 3 Events" : `View All Events (${sortedEvents.length})`}</span>
            <ChevronRight className={`w-4 h-4 transition-transform ${showAll ? "rotate-90" : ""}`} />
          </button>
        </div>
      </div>

      {/* 3 Visible Cards Grid (Latest to Older sequence) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayedEvents.map((evt, idx) => (
          <div
            key={evt.id}
            className="group glass-dropdown rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-lg hover:shadow-2xl transition-all duration-350 flex flex-col justify-between hover:-translate-y-1.5"
          >
            {/* Top Card Image & Tags */}
            <div className="relative h-56 w-full overflow-hidden bg-slate-900">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${evt.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Status Tag Pill */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-slate-900/90 text-white dark:bg-white dark:text-black shadow-md backdrop-blur-md">
                  {evt.statusTag}
                </span>
                {evt.isNew && (
                  <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-emerald-500/90 text-white shadow-sm">
                    NEW
                  </span>
                )}
              </div>

              {/* Category Pill */}
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 text-slate-200 border border-white/20 backdrop-blur-md">
                  {evt.category}
                </span>
              </div>

              {/* Date & Time Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                <div className="flex items-center gap-1.5 bg-black/60 px-3 py-1.5 rounded-xl border border-white/15 backdrop-blur-md">
                  <Calendar className="w-3.5 h-3.5 text-slate-300" />
                  <span className="font-semibold">{evt.eventDate}</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] bg-black/60 px-2.5 py-1 rounded-lg border border-white/10 backdrop-blur-md text-slate-300">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>{evt.time}</span>
                </div>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors line-clamp-1">
                  {evt.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 font-normal">
                  {evt.subtitle}
                </p>
              </div>

              {/* Location */}
              <div className="pt-2 border-t border-slate-200 dark:border-white/10 text-xs">
                <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 truncate">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span className="truncate font-medium">{evt.location}</span>
                </div>
              </div>

              {/* Price & Action Button */}
              <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold block">
                    Ticket Price
                  </span>
                  <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {evt.price}
                  </span>
                </div>

                <a
                  href="#signup"
                  className="gold-btn px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  <span>Get Ticket</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Link to Event Page */}
      {!showAll && (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer group"
          >
            <span>Showing 3 of {sortedEvents.length} latest launches. Click to view all event passes</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      )}
    </section>
  );
}
