"use client";

import React from "react";
import { Search, X } from "lucide-react";

/**
 * Search Modal Popover Dialog (Light & Dark Theme Compatible)
 */
export default function SearchModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/65 backdrop-blur-xl animate-fadeIn">
      <div className="w-full max-w-2xl glass-dropdown rounded-3xl p-6 border border-slate-200 dark:border-white/15 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          aria-label="Close search"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
          <Search className="w-6 h-6 text-slate-600 dark:text-slate-300" />
          <input
            type="text"
            placeholder="Search concerts, galas, festivals, artists..."
            className="w-full bg-transparent text-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 outline-none font-medium"
            autoFocus
          />
        </div>

        <div className="mt-4">
          <div className="text-xs font-extrabold text-slate-800 dark:text-slate-400 uppercase tracking-widest mb-3">
            Trending Searches
          </div>
          <div className="flex flex-wrap gap-2">
            {["Neon Gala 2026", "Summer Music Fest", "VIP Pass", "Tech Summit"].map((tag, i) => (
              <button
                key={i}
                type="button"
                className="px-3 py-1.5 rounded-full text-xs font-bold bg-slate-200/70 hover:bg-slate-300/80 dark:bg-white/10 dark:hover:bg-white/20 text-slate-900 dark:text-slate-200 border border-slate-300 dark:border-white/15 transition-all cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
