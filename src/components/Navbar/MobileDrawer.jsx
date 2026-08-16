"use client";

import React from "react";
import NextRLogo from "./NextRLogo";
import { EVENT_CATEGORIES, SERVICES_LIST } from "./navbarData";
import { ArrowRight } from "lucide-react";

/**
 * Mobile Drawer Menu Overlay Component (Light & Dark Theme Compatible)
 */
export default function MobileDrawer({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 lg:hidden flex flex-col bg-slate-900/95 dark:bg-black/95 backdrop-blur-2xl p-6 pt-24 text-white overflow-y-auto">
      {/* Brand Identity */}
      <div className="my-4 flex justify-center">
        <NextRLogo layout="vertical" />
      </div>

      <div className="flex flex-col gap-2 mt-6">
        <a
          href="#home"
          onClick={onClose}
          className="px-4 py-3 rounded-xl text-base font-semibold bg-white/10 text-white border border-white/20"
        >
          Home
        </a>

        {/* Explore Events Section */}
        <div className="py-2">
          <div className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Explore Events
          </div>
          <div className="grid gap-1">
            {EVENT_CATEGORIES.map((cat, i) => (
              <a
                key={i}
                href={cat.href}
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-between transition-colors"
              >
                <span>{cat.title}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className="py-2">
          <div className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Services
          </div>
          <div className="grid gap-1">
            {SERVICES_LIST.map((srv, i) => (
              <a
                key={i}
                href={srv.href || "#services"}
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                {srv.title}
              </a>
            ))}
          </div>
        </div>

        <a
          href="#about"
          onClick={onClose}
          className="px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
        >
          About Us
        </a>

        <a
          href="#contact"
          onClick={onClose}
          className="px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
        >
          Contact
        </a>
      </div>

      {/* Footer Call to Actions */}
      <div className="mt-8 grid gap-3 pt-6 border-t border-white/10">
        <a
          href="#organizer"
          onClick={onClose}
          className="w-full text-center py-3 rounded-xl border border-white/20 bg-white/5 text-slate-200 font-semibold hover:bg-white/10 transition-all"
        >
          Join As Organizer
        </a>
        <a
          href="#signup"
          onClick={onClose}
          className="w-full text-center py-3 rounded-xl gold-btn font-bold"
        >
          Get Tickets Now
        </a>
      </div>
    </div>
  );
}
