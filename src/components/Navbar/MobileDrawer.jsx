"use client";

import React from "react";
import Link from "next/link";
import NextRLogo from "./NextRLogo";
import { EVENT_CATEGORIES, SERVICES_LIST } from "./navbarData";
import { ArrowRight } from "lucide-react";

/**
 * Mobile Drawer Menu Overlay Component (Light & Dark Theme Compatible)
 */
export default function MobileDrawer({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 lg:hidden flex flex-col bg-slate-50/98 dark:bg-black/95 backdrop-blur-2xl p-6 pt-24 text-slate-900 dark:text-white overflow-y-auto transition-colors duration-300">
      {/* Brand Identity */}
      <div className="my-4 flex justify-center">
        <NextRLogo layout="vertical" />
      </div>

      <div className="flex flex-col gap-2 mt-6">
        <Link
          href="/"
          onClick={onClose}
          className="px-4 py-3 rounded-xl text-base font-semibold bg-slate-900 text-white dark:bg-white/10 dark:text-white border border-slate-900 dark:border-white/20"
        >
          Home
        </Link>

        {/* Explore Events Section */}
        <div className="py-2">
          <div className="px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Explore Events
          </div>
          <div className="grid gap-1">
            {EVENT_CATEGORIES.map((cat, i) => (
              <Link
                key={i}
                href={cat.href}
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 flex items-center justify-between transition-colors font-medium"
              >
                <span>{cat.title}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className="py-2">
          <div className="px-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Services
          </div>
          <div className="grid gap-1">
            {SERVICES_LIST.map((srv, i) => (
              <Link
                key={i}
                href={srv.href || "/#services"}
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 transition-colors font-medium"
              >
                {srv.title}
              </Link>
            ))}
          </div>
        </div>

        <Link
          href="/#about"
          onClick={onClose}
          className="px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 transition-colors"
        >
          About Us
        </Link>

        <Link
          href="/#contact"
          onClick={onClose}
          className="px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 transition-colors"
        >
          Contact
        </Link>
      </div>

      {/* Footer Call to Actions */}
      <div className="mt-8 grid gap-3 pt-6 border-t border-slate-200 dark:border-white/10">
        <a
          href="#organizer"
          onClick={onClose}
          className="w-full text-center py-3 rounded-xl border border-slate-300 dark:border-white/20 bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-200 dark:hover:bg-white/10 transition-all"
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
