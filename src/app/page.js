"use client";

import React from "react";
import HeroCarousel from "@/components/Hero/HeroCarousel";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#09090b]">
      {/* Home / Hero Section Anchor */}
      <section id="home">
        <HeroCarousel />
      </section>

      {/* Featured Events Section Anchor */}
      <section id="events" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl glass-dropdown border border-slate-200 dark:border-white/10 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 text-xs font-bold uppercase tracking-wider border border-slate-200 dark:border-white/15">
            Events Section
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Upcoming Concerts & Experiences
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto font-light">
            Scroll up or click navbar links to test smooth scrolling and the sticky floating glass header.
          </p>
        </div>
      </section>

      {/* Services Section Anchor */}
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl glass-dropdown border border-slate-200 dark:border-white/10 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 text-xs font-bold uppercase tracking-wider border border-slate-200 dark:border-white/15">
            Services Section
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Ticketing & Event Management Solutions
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto font-light">
            Smart ticketing, RFID access control, VIP concierge, and stage production.
          </p>
        </div>
      </section>

      {/* About Us Section Anchor */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl glass-dropdown border border-slate-200 dark:border-white/10 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 text-xs font-bold uppercase tracking-wider border border-slate-200 dark:border-white/15">
            About Us Section
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            About NexTicket
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto font-light">
            Empowering event creators and attendees worldwide with seamless ticketing and luxury event experiences.
          </p>
        </div>
      </section>

      {/* Contact Section Anchor */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-32">
        <div className="p-8 sm:p-12 rounded-3xl glass-dropdown border border-slate-200 dark:border-white/10 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 text-xs font-bold uppercase tracking-wider border border-slate-200 dark:border-white/15">
            Contact Section
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Get In Touch
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto font-light">
            Have questions about hosting an event or purchasing tickets? Contact our 24/7 VIP support team.
          </p>
        </div>
      </section>
    </div>
  );
}
