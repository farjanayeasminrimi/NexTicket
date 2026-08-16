"use client";

import React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

/**
 * Dropdown Menu Item Component (High Legibility List Card)
 */
function MenuItem({ item }) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href || "/#services"}
      className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-200/90 dark:hover:bg-slate-800/90 border border-transparent hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 group"
    >
      <div className="p-2 rounded-lg bg-slate-200/60 dark:bg-white/10 border border-slate-300/60 dark:border-white/15 text-slate-800 dark:text-slate-200 group-hover:scale-105 transition-transform flex-shrink-0">
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-black dark:group-hover:text-white transition-colors">
            {item.title}
          </span>
          {item.badge && (
            <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-slate-900 text-white dark:bg-white dark:text-black">
              {item.badge}
            </span>
          )}
        </div>
        <p className="text-xs text-slate-700 dark:text-slate-300 truncate mt-0.5 font-medium">
          {item.desc}
        </p>
      </div>
    </Link>
  );
}

/**
 * MegaMenu Dropdown Component with High Contrast Backdrop Blur List
 */
export default function MegaMenu({ label, items, headerTitle, isActive, onSelect }) {
  return (
    <div className="dropdown dropdown-hover dropdown-bottom">
      <div
        tabIndex={0}
        role="button"
        onClick={onSelect}
        className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide cursor-pointer transition-all duration-250 ${
          isActive ? "nav-link-active" : "nav-link"
        }`}
      >
        {label}
        <ChevronDown className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover:rotate-180" />
      </div>

      <div
        tabIndex={0}
        className="dropdown-content z-[1] p-3.5 glass-dropdown rounded-2xl w-80 sm:w-96 shadow-2xl mt-2 backdrop-blur-2xl"
      >
        <div className="text-[10px] font-extrabold tracking-widest text-slate-800 dark:text-slate-300 uppercase px-3 py-1 mb-1 font-sans">
          {headerTitle}
        </div>
        <div className="grid gap-1">
          {items.map((item, idx) => (
            <MenuItem key={idx} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
