"use client";

import React from "react";

/**
 * Interlocking 'N' and 'T' Aesthetic Emblem SVG
 * Dynamic theme adaptation via CSS color variables
 */
function LogoEmblem({ size = 36 }) {
  return (
    <div className="relative group cursor-pointer flex-shrink-0">
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-105"
        style={{ filter: "drop-shadow(var(--logo-glow-shadow))" }}
        aria-label="NexTicket Logo Emblem"
      >
        <defs>
          {/* Main Gold Metallic Gradient (Adapts to Dark / Light Theme variables) */}
          <linearGradient id="ntGoldPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--logo-gold-1)" />
            <stop offset="50%" stopColor="var(--logo-gold-2)" />
            <stop offset="100%" stopColor="var(--logo-gold-3)" />
          </linearGradient>

          {/* Accent Gold Gradient */}
          <linearGradient id="ntGoldSecondary" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--logo-gold-1)" />
            <stop offset="100%" stopColor="var(--logo-gold-3)" />
          </linearGradient>

          {/* Silver/Slate Accent Gradient */}
          <linearGradient id="ntSilver" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--logo-silver-1)" />
            <stop offset="100%" stopColor="var(--logo-silver-2)" />
          </linearGradient>
        </defs>

        {/* Ambient Halo Ring */}
        <circle cx="100" cy="100" r="85" fill="var(--logo-halo-fill)" />

        {/* 'N' Left Stem */}
        <polygon points="35,160 35,45 62,45 62,160" fill="url(#ntGoldPrimary)" />

        {/* 'N' Diagonal Stem */}
        <polygon points="35,45 125,160 152,160 62,45" fill="url(#ntGoldSecondary)" />

        {/* 'T' Top Roof */}
        <polygon points="80,45 175,45 175,70 80,70" fill="url(#ntGoldPrimary)" />

        {/* 'T' Silver/Slate Vertical Stem Overlay */}
        <polygon
          points="115,70 142,70 142,160 115,160"
          fill="url(#ntSilver)"
          filter="drop-shadow(2px 4px 6px rgba(0,0,0,0.3))"
        />

        {/* Sparkle Diamond Accent at Junction */}
        <path
          d="M128.5 50 L131 57.5 L138.5 60 L131 62.5 L128.5 70 L126 62.5 L118.5 60 L126 57.5 Z"
          fill="var(--logo-gold-1)"
        />
      </svg>
    </div>
  );
}

/**
 * NexTicket Logo Component
 * - Fully customizable & theme-adaptive wordmark + emblem
 */
export default function NextRLogo({ layout = "horizontal", className = "", iconOnly = false }) {
  const isVertical = layout === "vertical";
  const emblemSize = isVertical ? 68 : 36;

  return (
    <div
      className={`inline-flex items-center gap-2 select-none ${
        isVertical ? "flex-col text-center" : "flex-row"
      } ${className}`}
    >
      <LogoEmblem size={emblemSize} />

      {!iconOnly && (
        <div className="flex items-baseline tracking-tight font-sans">
          <span
            className={`font-bold logo-nex-text ${
              isVertical ? "text-3xl sm:text-4xl" : "text-2xl"
            }`}
          >
            Nex
          </span>
          <span
            className={`font-extrabold logo-ticket-text ml-[1px] ${
              isVertical ? "text-3xl sm:text-4xl" : "text-2xl"
            }`}
          >
            Ticket
          </span>
        </div>
      )}
    </div>
  );
}
