"use client";

import React, { useState, useEffect } from "react";
import {
  Calendar,
  MapPin,
  Ticket,
  ChevronLeft,
  ChevronRight,
  Play,
  Clock,
  QrCode,
  Music,
  Crown,
  Zap,
} from "lucide-react";

const HERO_EVENTS = [
  {
    id: 1,
    category: "CONCERT & MUSIC FESTIVAL",
    title: "QUANTUM HARMONY WORLD TOUR 2026",
    subtitle: "FEATURING GLOBAL HEADLINERS & SYMPHONY",
    date: "SEP 28 - OCT 02, 2026",
    time: "08:00 PM EST",
    location: "Nexus Arena, New York",
    price: "$120 - $550",
    image: "/images/concert.jpg",
    desc: "An extraordinary live concert experience blending futuristic electronic synthwave with a 70-piece live orchestra.",
    badge: "WORLD TOUR",
    gradient: "from-purple-950/85 via-black/60 to-black/95",
    countdown: { days: 14, hours: 8, mins: 42, secs: 19 },
    ticketType: "VIP FRONT ROW PASS",
    genreIcon: Music,
  },
  {
    id: 2,
    category: "LUXURY GALA & AWARD SHOW",
    title: "ROYAL CELESTIAL GALA & FILM AWARDS",
    subtitle: "A NIGHT OF HIGH ELEGANCE & RED CARPET",
    date: "NOV 14, 2026",
    time: "07:30 PM CET",
    location: "Palais de Grand Opera, Paris",
    price: "$450 - $1,800",
    image: "/images/gala.jpg",
    desc: "An exclusive black-tie gala featuring champagne receptions, celebrity red carpet arrivals, and world-class opera.",
    badge: "VIP EXCLUSIVE",
    gradient: "from-slate-900/90 via-black/60 to-black/95",
    countdown: { days: 45, hours: 12, mins: 15, secs: 8 },
    ticketType: "BLACK-TIE GALA PASS",
    genreIcon: Crown,
  },
  {
    id: 3,
    category: "SYNTHWAVE & LASER FESTIVAL",
    title: "SYNTHWAVE NIGHTS SUMMER FESTIVAL",
    subtitle: "3 DAYS OF NEON, SOUND & FIREWORKS",
    date: "DEC 08 - 10, 2026",
    time: "04:00 PM JST",
    location: "Outdoor Arena, Tokyo",
    price: "$180 - $720",
    image: "/images/festival.jpg",
    desc: "Immerse yourself in Japan's largest open-air neon synthwave festival with giant laser stages and fireworks.",
    badge: "EARLY BIRD",
    gradient: "from-rose-950/85 via-black/60 to-black/95",
    countdown: { days: 68, hours: 19, mins: 30, secs: 45 },
    ticketType: "ALL-ACCESS 3-DAY PASS",
    genreIcon: Zap,
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [animKey, setAnimKey] = useState(0);

  // Synchronize 1:1 image and text switch
  const handleSlideChange = (newIndex) => {
    setCurrentSlide(newIndex);
    setAnimKey((prev) => prev + 1);
  };

  // Auto-play timer loop
  useEffect(() => {
    if (!isAutoplay) return;
    const timer = setInterval(() => {
      handleSlideChange((currentSlide + 1) % HERO_EVENTS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [currentSlide, isAutoplay]);

  const current = HERO_EVENTS[currentSlide];
  const GenreIcon = current.genreIcon;

  return (
    <section
      className="relative min-h-[90vh] sm:min-h-[92vh] flex flex-col justify-between overflow-hidden select-none -mt-24 pt-24"
      onMouseEnter={() => setIsAutoplay(false)}
      onMouseLeave={() => setIsAutoplay(true)}
    >
      {/* 1. Synchronized Background Banner Image Transition */}
      {HERO_EVENTS.map((event, idx) => (
        <div
          key={event.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          {/* High Resolution Event Image with Subtle Zoom Effect */}
          <div
            className={`absolute inset-0 bg-cover bg-center transition-transform duration-10000 ease-linear ${
              idx === currentSlide ? "scale-105" : "scale-100"
            }`}
            style={{ backgroundImage: `url(${event.image})` }}
          />

          {/* Dark Glass & Gradient Overlays for Pure Text Legibility */}
          <div className={`absolute inset-0 bg-gradient-to-r ${event.gradient}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-black/50 to-black/75" />
          <div className="absolute inset-0 bg-black/25 backdrop-blur-[2px]" />
        </div>
      ))}

      {/* 2. Main Hero Grid: Text Content (Left) + Interactive Glass Ticket Card (Right) */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-8 w-full my-auto">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Synchronized Text & Headlines */}
          <div key={animKey} className="lg:col-span-7 space-y-5 animate-slide-up">
            
            {/* Category Pill & Badge */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold tracking-wider uppercase backdrop-blur-md">
                <GenreIcon className="w-3.5 h-3.5 text-slate-300" />
                <span>{current.category}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-white/10 text-white border border-white/20 text-[10px] font-extrabold tracking-widest uppercase backdrop-blur-md">
                {current.badge}
              </span>
            </div>

            {/* Event Name & Subtitle */}
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-semibold tracking-widest text-slate-300 uppercase font-sans">
                {current.subtitle}
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] drop-shadow-xl font-sans">
                {current.title}
              </h1>
            </div>

            {/* Event Date, Venue & Price Tags */}
            <div className="flex flex-wrap items-center gap-3 text-slate-200 text-xs sm:text-sm font-medium pt-1">
              <div className="flex items-center gap-2 bg-black/50 px-3.5 py-2 rounded-xl border border-white/15 backdrop-blur-md">
                <Calendar className="w-4 h-4 text-slate-300" />
                <span>{current.date}</span>
              </div>

              <div className="flex items-center gap-2 bg-black/50 px-3.5 py-2 rounded-xl border border-white/15 backdrop-blur-md">
                <MapPin className="w-4 h-4 text-slate-300" />
                <span>{current.location}</span>
              </div>

              <div className="flex items-center gap-2 bg-black/50 px-3.5 py-2 rounded-xl border border-white/15 backdrop-blur-md">
                <Ticket className="w-4 h-4 text-slate-300" />
                <span className="font-bold text-white">{current.price}</span>
              </div>
            </div>

            {/* Event Summary */}
            <p className="text-sm sm:text-base text-slate-300 font-normal max-w-2xl leading-relaxed drop-shadow">
              {current.desc}
            </p>

            {/* Live Countdown Clock */}
            <div className="pt-1">
              <div className="text-[11px] font-bold tracking-widest text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> EVENT COUNTDOWN
              </div>
              <div className="flex items-center gap-3 text-center">
                <div className="bg-black/60 border border-white/15 rounded-xl px-3.5 py-2 backdrop-blur-md">
                  <div className="text-lg font-black text-white">{current.countdown.days}</div>
                  <div className="text-[9px] text-slate-400 uppercase font-semibold">Days</div>
                </div>
                <div className="bg-black/60 border border-white/15 rounded-xl px-3.5 py-2 backdrop-blur-md">
                  <div className="text-lg font-black text-white">{current.countdown.hours}</div>
                  <div className="text-[9px] text-slate-400 uppercase font-semibold">Hours</div>
                </div>
                <div className="bg-black/60 border border-white/15 rounded-xl px-3.5 py-2 backdrop-blur-md">
                  <div className="text-lg font-black text-white">{current.countdown.mins}</div>
                  <div className="text-[9px] text-slate-400 uppercase font-semibold">Mins</div>
                </div>
                <div className="bg-black/60 border border-white/15 rounded-xl px-3.5 py-2 backdrop-blur-md">
                  <div className="text-lg font-black text-white">{current.countdown.secs}</div>
                  <div className="text-[9px] text-slate-400 uppercase font-semibold">Secs</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#signup"
                className="gold-btn px-7 py-3.5 rounded-full font-bold text-sm sm:text-base flex items-center gap-2 cursor-pointer shadow-2xl"
              >
                <Ticket className="w-4 h-4" />
                <span>Get Tickets Now</span>
              </a>

              <button
                type="button"
                className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm sm:text-base transition-all backdrop-blur-md flex items-center gap-2"
              >
                <Play className="w-4 h-4 fill-current text-white" />
                <span>Watch Trailer</span>
              </button>
            </div>
          </div>

          {/* Right Column: 3D Glass Ticket Pass Card */}
          <div key={`card-${animKey}`} className="lg:col-span-5 hidden lg:flex justify-center animate-slide-up">
            <div className="w-full max-w-sm glass-dropdown rounded-3xl p-6 border border-white/15 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                  OFFICIAL EVENT PASS
                </span>
                <span className="px-2 py-0.5 rounded bg-white text-black text-[10px] font-extrabold uppercase">
                  VERIFIED
                </span>
              </div>

              <div className="py-6 space-y-3">
                <div className="text-xl font-bold text-white leading-tight">
                  {current.title}
                </div>
                <div className="text-xs text-slate-300 font-semibold">
                  {current.ticketType}
                </div>

                <div className="bg-black/40 rounded-2xl p-4 border border-white/10 space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Date & Time:</span>
                    <span className="font-semibold text-white">{current.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Venue:</span>
                    <span className="font-semibold text-white">{current.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Seat Pass:</span>
                    <span className="font-semibold text-white">Section A • Gate 04</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                    Starting Price
                  </div>
                  <div className="text-xl font-extrabold text-white">
                    {current.price}
                  </div>
                </div>
                <QrCode className="w-10 h-10 text-white opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Hero Bottom Bar: Interactive Event Thumbnails & Controls */}
      <div className="relative z-20 w-full border-t border-white/15 bg-black/65 backdrop-blur-2xl py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Live Interactive Event Thumbnails Bar */}
          <div className="flex items-center gap-3 overflow-x-auto max-w-full pb-1 sm:pb-0">
            {HERO_EVENTS.map((event, idx) => (
              <button
                key={event.id}
                onClick={() => handleSlideChange(idx)}
                className={`flex items-center gap-3 p-2 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                  idx === currentSlide
                    ? "bg-white/20 border-white/60 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                    : "bg-white/5 border-white/10 hover:bg-white/15"
                }`}
              >
                <div
                  className="w-12 h-10 rounded-xl bg-cover bg-center flex-shrink-0 border border-white/20"
                  style={{ backgroundImage: `url(${event.image})` }}
                />
                <div className="hidden sm:block min-w-0 pr-2">
                  <div className="text-[11px] font-bold text-white truncate max-w-[140px]">
                    {event.title}
                  </div>
                  <div className="text-[9px] text-slate-300 font-medium">
                    {event.date}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Carousel Arrows & Slide Count */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <span className="text-xs font-extrabold tracking-widest text-white">
              0{currentSlide + 1} <span className="text-slate-500">/ 0{HERO_EVENTS.length}</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSlideChange((currentSlide - 1 + HERO_EVENTS.length) % HERO_EVENTS.length)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 hover:border-white/40 text-white transition-all backdrop-blur-md"
                aria-label="Previous event slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleSlideChange((currentSlide + 1) % HERO_EVENTS.length)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 hover:border-white/40 text-white transition-all backdrop-blur-md"
                aria-label="Next event slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
