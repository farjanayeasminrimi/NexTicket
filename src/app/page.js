"use client";

import React from "react";
import HeroCarousel from "@/components/Hero/HeroCarousel";
import FeaturedEvents from "@/components/Events/FeaturedEvents";
import PastEvents from "@/components/Events/PastEvents";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[var(--bg-main)] transition-colors duration-350">
      {/* Home / Hero Section Anchor */}
      <section id="home">
        <HeroCarousel />
      </section>

      {/* Featured Events Section (Latest to Older Launched Sequence) */}
      <FeaturedEvents />

      {/* Past Flagship Events Showcase Section */}
      <PastEvents />

      {/* Services Section Anchor */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-zinc-900/90 border border-slate-200 dark:border-white/10 text-center space-y-4 shadow-xl">
          <span className="inline-flex items-center px-4 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:bg-white/10 dark:text-slate-200 text-xs font-extrabold uppercase tracking-wider border border-amber-500/30 dark:border-white/15">
            Services Section
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Ticketing & Event Management Solutions
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 max-w-xl mx-auto font-normal">
            Smart ticketing, RFID access control, VIP concierge, and stage production.
          </p>
        </div>
      </section>

      {/* About Us Section Anchor */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-zinc-900/90 border border-slate-200 dark:border-white/10 text-center space-y-4 shadow-xl">
          <span className="inline-flex items-center px-4 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:bg-white/10 dark:text-slate-200 text-xs font-extrabold uppercase tracking-wider border border-amber-500/30 dark:border-white/15">
            About Us Section
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            About NexTicket
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 max-w-xl mx-auto font-normal">
            Empowering event creators and attendees worldwide with seamless ticketing and luxury event experiences.
          </p>
        </div>
      </section>

      {/* Contact Section Anchor */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-32">
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-zinc-900/90 border border-slate-200 dark:border-white/10 text-center space-y-4 shadow-xl">
          <span className="inline-flex items-center px-4 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:bg-white/10 dark:text-slate-200 text-xs font-extrabold uppercase tracking-wider border border-amber-500/30 dark:border-white/15">
            Contact Section
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Get In Touch
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 max-w-xl mx-auto font-normal">
            Have questions about hosting an event or purchasing tickets? Contact our 24/7 VIP support team.
          </p>
        </div>
      </section>
    </div>
  );
}
