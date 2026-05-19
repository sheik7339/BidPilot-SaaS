"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { name: "Features", href: "/features" },
  { name: "Workflow", href: "/workflow" },
  { name: "Solutions", href: "/solutions" },
  { name: "Pricing", href: "/pricing" },
  { name: "Demo", href: "/demo" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-[#0a0d14]/80 backdrop-blur-xl border-b border-white/5 py-1 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent py-2 border-b border-transparent"
      )}
    >
      <div className="container mx-auto px-8 max-w-[1400px] flex items-center justify-between relative">
        {/* Left: Logo → always navigates to / */}
        <Link href="/" onClick={handleLogoClick} className="group flex items-center outline-none ml-16">
          <Logo className="w-80 h-24 transition-transform duration-300 group-hover:scale-105 brightness-110 contrast-125" />
        </Link>

        {/* Center: Links (Absolute Centered) */}
        <nav className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[13px] tracking-wide font-medium text-slate-300 hover:text-white transition-colors relative group outline-none uppercase"
            >
              {link.name}
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-brand-orange transition-all duration-300 group-hover:w-full rounded-full opacity-0 group-hover:opacity-100" />
            </Link>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-6 relative z-10">
          <Link
            href="/sign-in"
            className="hidden sm:block text-[13px] font-bold text-slate-300 hover:text-orange-500 transition-all duration-300 uppercase tracking-wide hover:-translate-y-0.5"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="px-8 py-3 rounded-xl bg-white text-black font-bold text-[13px] uppercase tracking-wide hover:bg-orange-500 hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(249,115,22,0.6)] hover:-translate-y-1 active:scale-95"
          >
            Start Free Trial
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
