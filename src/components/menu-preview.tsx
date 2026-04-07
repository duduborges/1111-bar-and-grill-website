"use client";

import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { GiHamburger, GiChickenLeg, GiBread, GiFrenchFries } from "react-icons/gi";
import { featuredItems } from "@/lib/data";
import ScrollReveal, { StaggerContainer, StaggerItem } from "./scroll-reveal";

const categoryIcons = [GiHamburger, GiChickenLeg, GiBread, GiFrenchFries];

export default function MenuPreview() {
  return (
    <section className="py-24 sm:py-32 bg-surface relative overflow-hidden">
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217,119,6,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="text-amber text-sm font-semibold uppercase tracking-[0.2em]">
              From Our Kitchen
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 mb-4 leading-[0.95]">
              FAN <span className="text-gradient">FAVORITES</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-muted max-w-lg mx-auto">
              Every item made fresh to order. Big portions, bold flavors, and
              zero shortcuts. Here are the dishes that keep people coming back.
            </p>
          </ScrollReveal>
        </div>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredItems.map((item, i) => {
            const Icon = categoryIcons[i];
            return (
              <StaggerItem key={item.name}>
                <div className="group bg-background border border-border rounded-xl p-6 hover:border-amber/40 transition-all duration-300 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-amber/10 flex items-center justify-center group-hover:bg-amber/20 transition-colors">
                      <Icon className="w-6 h-6 text-amber" />
                    </div>
                    {item.badge && (
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-amber bg-amber/10 px-2.5 py-1 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-xl text-foreground mb-1 tracking-wide">
                    {item.name}
                  </h3>
                  <p className="text-amber font-semibold mb-3">{item.price}</p>
                  <p className="text-sm text-muted leading-relaxed flex-1">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <ScrollReveal delay={0.3}>
          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 bg-amber hover:bg-amber-light text-background font-semibold px-8 py-3.5 rounded-lg transition-all hover:scale-105 active:scale-95 group"
            >
              View Full Menu
              <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
