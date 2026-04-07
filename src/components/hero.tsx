"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HiChevronDown } from "react-icons/hi";
import { businessInfo } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(217, 119, 6, 0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 40% at 30% 60%, rgba(217, 119, 6, 0.04) 0%, transparent 60%)",
        }}
      />
      {/* Decorative lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-amber/20 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-t from-transparent via-amber/20 to-transparent" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block text-xs sm:text-sm uppercase tracking-[0.3em] text-amber border border-amber/30 px-4 py-1.5 rounded-full">
            Bay City, Michigan
          </span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display leading-[0.85] mb-4"
        >
          <span
            className="block text-[18vw] sm:text-[14vw] md:text-[10vw] lg:text-[9rem] text-gradient"
            style={{ letterSpacing: "0.05em" }}
          >
            11:11
          </span>
          <span className="block text-[6vw] sm:text-[4.5vw] md:text-[3.5vw] lg:text-[3rem] text-foreground tracking-[0.15em] mt-[-0.5rem]">
            BAR & GRILL
          </span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="w-24 h-px bg-amber mx-auto my-6"
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="font-display text-xl sm:text-2xl md:text-3xl tracking-[0.1em] text-muted mb-10"
        >
          {businessInfo.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/menu"
            className="bg-amber hover:bg-amber-light text-background font-semibold px-8 py-3.5 rounded-lg text-base transition-all hover:scale-105 active:scale-95 w-full sm:w-auto text-center"
          >
            View Our Menu
          </Link>
          <a
            href={businessInfo.doordash}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-amber/40 hover:border-amber text-amber hover:text-amber-light font-semibold px-8 py-3.5 rounded-lg text-base transition-all hover:scale-105 active:scale-95 w-full sm:w-auto text-center"
          >
            Order Delivery
          </a>
        </motion.div>

        {/* Quick info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted"
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Open Today
          </span>
          <span className="hidden sm:block w-px h-4 bg-border" />
          <a
            href={businessInfo.phoneHref}
            className="hover:text-amber transition-colors"
          >
            {businessInfo.phone}
          </a>
          <span className="hidden sm:block w-px h-4 bg-border" />
          <span>615 S Farragut St</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <HiChevronDown className="w-6 h-6 text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
