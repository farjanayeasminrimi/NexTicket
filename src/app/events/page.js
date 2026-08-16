"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Ticket,
  Sparkles,
  Clock,
  Search,
  Filter,
  ArrowLeft,
} from "lucide-react";
import { FEATURED_EVENTS } from "@/components/Events/FeaturedEvents";

function EventsContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "ALL";

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  // Sort events from latest launch to older launch
  const sortedEvents = [...FEATURED_EVENTS].sort(
    (a, b) => new Date(b.launchDate) - new Date(a.launchDate)
  );

  // Filter events based on active category tab & search query
  const filteredEvents = sortedEvents.filter((evt) => {
    const matchesCategory =
      selectedCategory === "ALL" || evt.category === selectedCategory;
    const matchesSearch =
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { key: "ALL", label: "All Events", count: sortedEvents.length },
    {
      key: "CONCERT",
      label: "Concerts & Music",
      count: sortedEvents.filter((e) => e.category === "CONCERT").length,
    },
    {
      key: "GALA",
      label: "Galas",
      count: sortedEvents.filter((e) => e.category === "GALA").length,
    },
    {
      key: "FESTIVAL",
      label: "Festivals",
      count: sortedEvents.filter((e) => e.category === "FESTIVAL").length,
    },
    {
      key: "CORPORATE",
      label: "Corporate",
      count: sortedEvents.filter((e) => e.category === "CORPORATE").length,
    },
    {
      key: "PRIVATE",
      label: "Private & VIP",
      count: sortedEvents.filter((e) => e.category === "PRIVATE").length,
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto transition-colors duration-300">
      {/* Breadcrumb & Navigation Back */}
      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Home</span>
        </Link>
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
          All Events Page
        </span>
      </div>

      {/* Main Page Title Header */}
      <div className="space-y-4 mb-10 border-b border-slate-200 dark:border-white/10 pb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/10 text-amber-900 dark:bg-white/10 dark:text-slate-200 text-xs font-extrabold uppercase tracking-wider border border-amber-500/30 dark:border-white/15">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-slate-300" />
          <span>Complete Event Catalog ({sortedEvents.length} Passes Available)</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight font-sans">
          All Upcoming Events
        </h1>

        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 max-w-3xl font-normal">
          Browse and filter all featured concerts, galas, festivals, and VIP summits. Select a category below to explore specific passes.
        </p>

        {/* Live Search Input */}
        <div className="pt-2 max-w-md">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, location, or festival..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white dark:bg-zinc-900 border border-slate-300 dark:border-white/15 text-xs text-slate-900 dark:text-white placeholder-slate-500 outline-none focus:border-amber-500 transition-colors shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Segment-Based Category Filter Bar */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 select-none no-scrollbar">
        {categories.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setSelectedCategory(tab.key)}
            className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-250 cursor-pointer flex-shrink-0 flex items-center gap-2 ${
              selectedCategory === tab.key
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-lg scale-105"
                : "bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-white/20 border border-slate-300/50 dark:border-white/10"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                selectedCategory === tab.key
                  ? "bg-white/20 text-white dark:bg-black/20 dark:text-black"
                  : "bg-slate-300/80 dark:bg-white/15 text-slate-600 dark:text-slate-400"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* All Events Cards Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="group bg-white dark:bg-zinc-900/90 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-xl hover:shadow-2xl transition-all duration-350 flex flex-col justify-between hover:-translate-y-1.5"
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
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-slate-200 transition-colors line-clamp-1">
                    {evt.title}
                  </h3>
                  <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-2 font-normal">
                    {evt.subtitle}
                  </p>
                </div>

                {/* Location */}
                <div className="pt-2 border-t border-slate-200 dark:border-white/10 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 truncate">
                    <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-slate-400 flex-shrink-0" />
                    <span className="truncate font-medium">{evt.location}</span>
                  </div>
                </div>

                {/* Price & Action Button */}
                <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-700 dark:text-slate-400 uppercase tracking-wider font-bold block">
                      Ticket Price
                    </span>
                    <span className="text-lg font-black text-slate-900 dark:text-white">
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
      ) : (
        <div className="py-20 text-center space-y-3 bg-white dark:bg-zinc-900/90 rounded-3xl border border-slate-200 dark:border-white/10 p-8 shadow-sm">
          <Filter className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            No events found in this category
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Try switching to another category or clear your search term.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("ALL");
              setSearchQuery("");
            }}
            className="px-4 py-2 rounded-full gold-btn text-xs font-bold mt-2"
          >
            Show All Events
          </button>
        </div>
      )}
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-slate-500">Loading events...</div>}>
      <EventsContent />
    </Suspense>
  );
}
