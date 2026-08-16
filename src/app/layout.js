import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "NextR | Premier Event Management & Ticketing",
  description:
    "Experience luxury event management, concert ticketing, corporate galas, and VIP passes with NextR Event Management.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-[#09090b] text-slate-100 selection:bg-white selection:text-black">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
