"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NextRLogo from "./NextRLogo";
import MegaMenu from "./MegaMenu";
import SearchModal from "./SearchModal";
import MobileDrawer from "./MobileDrawer";
import { EVENT_CATEGORIES, SERVICES_LIST } from "./navbarData";
import { Search, Sun, Moon, Sparkles, Menu as MenuIcon, X, ArrowRight } from "lucide-react";

/**
 * NexTicket Minimalist Navbar Component
 */
export default function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState("dark");
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Synchronize Dark/Light Theme with HTML data-theme attribute & dark class
  useEffect(() => {
    const savedTheme = localStorage.getItem("nextr_theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("nextr_theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  };

  // Scroll detection for minimal floating glass container transition
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Compute active navigation states dynamically from Next.js pathname
  const isEventsRoute = pathname?.startsWith("/events");
  const isHomeRoute = pathname === "/" && activeTab === "Home";
  const isAboutRoute = pathname === "/" && activeTab === "About";
  const isContactRoute = pathname === "/" && activeTab === "Contact";

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-350 ${
          isScrolled ? "py-3 px-4 sm:px-8" : "py-5 px-4 sm:px-8"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl transition-all duration-350 rounded-full glass-panel ${
            isScrolled
              ? "shadow-[0_12px_40px_rgba(0,0,0,0.5)] border-slate-300 dark:border-white/20"
              : "border-slate-200 dark:border-white/10"
          }`}
        >
          <div className="px-5 sm:px-7 h-16 sm:h-18 flex items-center justify-between gap-6">
            
            {/* Left: NexTicket Brand Logo */}
            <Link href="/" className="flex items-center">
              <NextRLogo layout="horizontal" />
            </Link>

            {/* Center: Navigation Bar Links & Dropdowns */}
            <nav
              className="hidden lg:flex items-center gap-1.5 p-1 rounded-full border border-slate-200 dark:border-white/10 backdrop-blur-md"
              style={{ backgroundColor: "var(--nav-inner-bg)" }}
            >
              <Link
                href="/"
                onClick={() => setActiveTab("Home")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-250 ${
                  isHomeRoute && !isEventsRoute ? "nav-link-active" : "nav-link"
                }`}
              >
                Home
              </Link>

              {/* Events Dropdown */}
              <MegaMenu
                label="Events"
                items={EVENT_CATEGORIES}
                headerTitle="Featured Categories"
                isActive={isEventsRoute}
                onSelect={() => setActiveTab("Events")}
              />

              {/* Services Dropdown */}
              <MegaMenu
                label="Services"
                items={SERVICES_LIST}
                headerTitle="Management Solutions"
                isActive={pathname === "/" && activeTab === "Services"}
                onSelect={() => setActiveTab("Services")}
              />

              <Link
                href="/#about"
                onClick={() => setActiveTab("About")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-250 ${
                  isAboutRoute && !isEventsRoute ? "nav-link-active" : "nav-link"
                }`}
              >
                About Us
              </Link>

              <Link
                href="/#contact"
                onClick={() => setActiveTab("Contact")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-250 ${
                  isContactRoute && !isEventsRoute ? "nav-link-active" : "nav-link"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Right Side: Action Controls & Buttons */}
            <div className="flex items-center gap-2.5">
              
              {/* Search Toggle Button */}
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="icon-btn p-2.5 rounded-full"
                aria-label="Open search dialog"
                title="Search"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Theme Toggle Button */}
              <button
                type="button"
                onClick={toggleTheme}
                className="icon-btn p-2.5 rounded-full"
                aria-label="Toggle theme"
                title={theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme"}
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-slate-300" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-700" />
                )}
              </button>

              {/* Join as Organizer Badge Button */}
              <a
                href="#organizer"
                className="organizer-badge hidden xl:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5 text-slate-500 dark:text-slate-300" />
                Join As Organizer
              </a>

              <div className="h-4 w-[1px] bg-slate-300 dark:bg-white/15 hidden sm:block mx-0.5" />

              {/* Log In Link */}
              <a
                href="#login"
                className="hidden sm:inline-flex px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Log in
              </a>

              {/* Get Tickets Primary CTA */}
              <a
                href="#signup"
                className="gold-btn px-4 sm:px-5 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <span>Get Tickets</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="icon-btn p-2 rounded-xl lg:hidden"
                aria-label="Toggle mobile menu"
              >
                {isMobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Popover & Mobile Drawer Overlays */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <MobileDrawer isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  );
}
