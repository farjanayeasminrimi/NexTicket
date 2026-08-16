import {
  Sparkles,
  Calendar,
  Ticket,
  Building2,
  Music,
  Crown,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events", dropdownKey: "events" },
  { label: "Services", href: "/#services", dropdownKey: "services" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const EVENT_CATEGORIES = [
  {
    title: "All Events",
    desc: "View all upcoming concerts, galas & festivals",
    icon: Sparkles,
    badge: "ALL",
    categoryKey: "ALL",
    href: "/events?category=ALL",
  },
  {
    title: "Concerts & Music Festivals",
    desc: "Live synthwave, EDM & orchestra performances",
    icon: Music,
    badge: "HOT",
    categoryKey: "CONCERT",
    href: "/events?category=CONCERT",
  },
  {
    title: "Luxury Galas & Award Shows",
    desc: "Red carpet black-tie galas & celebrations",
    icon: Crown,
    badge: "VIP",
    categoryKey: "GALA",
    href: "/events?category=GALA",
  },
  {
    title: "Festivals & Raves",
    desc: "Multi-day neon sound, lasers & fireworks",
    icon: Calendar,
    categoryKey: "FESTIVAL",
    href: "/events?category=FESTIVAL",
  },
  {
    title: "Corporate Summits & Expos",
    desc: "AI infrastructure, tech summits & expos",
    icon: Building2,
    categoryKey: "CORPORATE",
    href: "/events?category=CORPORATE",
  },
  {
    title: "Private & VIP Soirées",
    desc: "Intimate waterfront live performances & dining",
    icon: Ticket,
    categoryKey: "PRIVATE",
    href: "/events?category=PRIVATE",
  },
];

export const SERVICES_LIST = [
  {
    title: "End-to-End Event Planning",
    desc: "Full conceptualization, logistics & design",
    icon: Sparkles,
    href: "#planning",
  },
  {
    title: "Smart Ticketing & Pass System",
    desc: "RFID, QR access control & fast check-in",
    icon: Ticket,
    href: "#ticketing",
  },
  {
    title: "VIP Concierge & Hospitality",
    desc: "Artist management & luxury guest experience",
    icon: Crown,
    href: "#concierge",
  },
  {
    title: "Venue Sourcing & Production",
    desc: "World-class staging, lighting & acoustics",
    icon: Building2,
    href: "#production",
  },
];
