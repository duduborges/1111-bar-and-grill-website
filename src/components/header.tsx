"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { businessInfo } from "@/lib/data";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Events", href: "/#events" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link href="/" className="flex items-center gap-1 group">
              <span className="font-display text-3xl sm:text-4xl tracking-wide text-amber transition-colors group-hover:text-amber-light">
                11:11
              </span>
              <span className="hidden sm:block text-xs font-body uppercase tracking-[0.2em] text-muted mt-1">
                Bar & Grill
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-muted hover:text-foreground transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-amber after:transition-all hover:after:w-full"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={businessInfo.doordash}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber hover:bg-amber-light text-background font-semibold text-sm px-5 py-2.5 rounded-lg transition-all hover:scale-105 active:scale-95"
              >
                Order Online
              </a>
            </nav>

            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 text-foreground"
              aria-label="Open menu"
            >
              <HiOutlineMenuAlt3 className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/98 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col h-full px-6 py-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl text-amber">11:11</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-foreground"
                  aria-label="Close menu"
                >
                  <HiX className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col items-center justify-center flex-1 gap-8">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="font-display text-4xl text-foreground hover:text-amber transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <a
                    href={businessInfo.doordash}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-amber hover:bg-amber-light text-background font-semibold px-8 py-3 rounded-lg text-lg transition-colors"
                  >
                    Order Online
                  </a>
                </motion.div>
              </nav>

              <div className="text-center text-muted text-sm">
                <a href={businessInfo.phoneHref} className="hover:text-amber transition-colors">
                  {businessInfo.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
