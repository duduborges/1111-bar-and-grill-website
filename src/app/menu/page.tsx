"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HiArrowLeft, HiStar } from "react-icons/hi";
import { menuCategories } from "@/lib/data";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ScrollReveal, { StaggerContainer, StaggerItem } from "@/components/scroll-reveal";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(
    menuCategories[0].slug
  );

  return (
    <>
      <Header />
      <main className="pt-24 sm:pt-28 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <ScrollReveal>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-amber transition-colors mb-8"
            >
              <HiArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="text-center mb-12">
              <span className="text-amber text-sm font-semibold uppercase tracking-[0.2em]">
                11:11 Bar & Grill
              </span>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl mt-3 mb-4 leading-[0.9]">
                OUR <span className="text-gradient">MENU</span>
              </h1>
              <p className="text-muted max-w-md mx-auto">
                Made fresh to order. Big portions, bold flavors, zero
                shortcuts. All burgers are smash-style.
              </p>
            </div>
          </ScrollReveal>

          {/* Category nav */}
          <ScrollReveal delay={0.2}>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {menuCategories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeCategory === cat.slug
                      ? "bg-amber text-background"
                      : "bg-surface border border-border text-muted hover:text-foreground hover:border-amber/40"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Menu items */}
          <AnimatePresence mode="wait">
            {menuCategories
              .filter((cat) => cat.slug === activeCategory)
              .map((cat) => (
                <motion.div
                  key={cat.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {cat.items.map((item) => (
                      <StaggerItem key={item.name}>
                        <div className="bg-surface border border-border rounded-xl p-5 hover:border-amber/30 transition-colors h-full flex flex-col group">
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <h3 className="font-display text-lg text-foreground tracking-wide group-hover:text-amber transition-colors">
                              {item.name}
                            </h3>
                            <span className="font-semibold text-amber whitespace-nowrap">
                              {item.price}
                            </span>
                          </div>
                          {item.badge && (
                            <span className="inline-block self-start text-[10px] uppercase tracking-wider font-semibold text-amber bg-amber/10 px-2 py-0.5 rounded-full mb-2">
                              {item.badge}
                            </span>
                          )}
                          {item.description && (
                            <p className="text-sm text-muted leading-relaxed flex-1">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </motion.div>
              ))}
          </AnimatePresence>

          {/* Bottom CTA */}
          <ScrollReveal delay={0.2}>
            <div className="mt-16 text-center">
              <div className="bg-surface border border-border rounded-xl p-8 max-w-2xl mx-auto">
                <div className="flex items-center justify-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <HiStar
                      key={i}
                      className={`w-5 h-5 ${i < 4 ? "text-amber" : "text-amber/30"}`}
                    />
                  ))}
                </div>
                <h3 className="font-display text-2xl mb-2 tracking-wide">
                  Ready to Order?
                </h3>
                <p className="text-muted text-sm mb-6">
                  Call us for dine-in, takeout, or order delivery through your
                  favorite platform.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href="tel:+19894391003"
                    className="bg-amber hover:bg-amber-light text-background font-semibold px-6 py-3 rounded-lg transition-all hover:scale-105 active:scale-95 w-full sm:w-auto text-center"
                  >
                    Call (989) 439-1003
                  </a>
                  <a
                    href="https://www.doordash.com/en/store/11:11-bar-and-grill-bay-city-28134655/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-amber/40 hover:border-amber text-amber hover:text-amber-light font-semibold px-6 py-3 rounded-lg transition-all hover:scale-105 active:scale-95 w-full sm:w-auto text-center"
                  >
                    Order on DoorDash
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
