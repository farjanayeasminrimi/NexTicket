import {
  Sparkles,
  Calendar,
  Ticket,
  Building2,
  Music,
  Crown,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Events", href: "#events", dropdownKey: "events" },
  { label: "Services", href: "#services", dropdownKey: "services" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const EVENT_CATEGORIES = [
  {
    title: "Concerts & Music Festivals",
    desc: "Live performances by global headliners",
    icon: Music,
    badge: "HOT",
    href: "#music",
  },
  {
    title: "Corporate Summits & Expos",
    desc: "Executive galas, tech conferences & expos",
    icon: Building2,
    href: "#corporate",
  },
  {
    title: "Luxury Galas & Award Shows",
    desc: "Red carpet black-tie events & celebrations",
    icon: Crown,
    badge: "VIP",
    href: "#galas",
  },
  {
    title: "Private Parties & Weddings",
    desc: "Bespoke high-end event planning & execution",
    icon: Calendar,
    href: "#private",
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
