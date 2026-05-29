"use client";

import { AMDIS_PORTAL_URL, NAV_LINKS } from "@/lib/constants";
import { AnimatePresence, motion } from "framer-motion";
import { Globe2, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <Link href="#home" className="flex items-center gap-3 group">
          <div
            className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              scrolled ? "bg-primary" : "bg-white/20 backdrop-blur-sm"
            }`}
          >
            <Globe2
              className={`w-6 h-6 ${scrolled ? "text-white" : "text-white"}`}
              aria-hidden
            />
          </div>
          <div className="hidden sm:block">
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Flag_of_ASEAN.svg/320px-Flag_of_ASEAN.svg.png"
              alt="ASEAN emblem"
              width={48}
              height={32}
              className="h-8 w-auto object-contain"
              priority
            />
          </div>
          <span
            className={`font-bold text-sm md:text-base tracking-tight ${
              scrolled ? "text-primary" : "text-white"
            }`}
          >
            AMDIS
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  scrolled
                    ? "text-slate-700 hover:text-primary hover:bg-primary/5"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <motion.a
            href={AMDIS_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="hidden md:inline-flex items-center px-4 py-2 rounded-lg bg-accent-gold text-white text-sm font-semibold shadow-lg hover:bg-[#b88914] transition-colors"
          >
            Enter Portal
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg ${
              scrolled ? "text-primary" : "text-white"
            }`}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 shadow-xl overflow-hidden"
          >
            <ul className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-slate-700 font-medium rounded-lg hover:bg-primary/5 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={AMDIS_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center px-4 py-3 rounded-lg bg-primary text-white font-semibold"
                >
                  Enter AMDIS Portal
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
