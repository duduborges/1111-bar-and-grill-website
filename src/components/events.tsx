"use client";

import { GiTacos, GiMicrophone, GiCowboyBoot, GiGuitar } from "react-icons/gi";
import { events } from "@/lib/data";
import ScrollReveal, { StaggerContainer, StaggerItem } from "./scroll-reveal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  taco: GiTacos,
  mic: GiMicrophone,
  music: GiCowboyBoot,
  guitar: GiGuitar,
};

const colorMap: Record<string, { bg: string; border: string; text: string }> = {
  taco: {
    bg: "bg-orange-500/10",
    border: "border-orange-500/20 hover:border-orange-500/40",
    text: "text-orange-400",
  },
  mic: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/20 hover:border-purple-500/40",
    text: "text-purple-400",
  },
  music: {
    bg: "bg-amber/10",
    border: "border-amber/20 hover:border-amber/40",
    text: "text-amber",
  },
  guitar: {
    bg: "bg-red-500/10",
    border: "border-red-500/20 hover:border-red-500/40",
    text: "text-red-400",
  },
};

export default function Events() {
  return (
    <section id="events" className="py-24 sm:py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217,119,6,0.03) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="text-amber text-sm font-semibold uppercase tracking-[0.2em]">
              What&apos;s Happening
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 mb-4 leading-[0.95]">
              WEEKLY <span className="text-gradient">EVENTS</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-muted max-w-lg mx-auto">
              There&apos;s always something going on at 11:11. Check our
              Facebook for this week&apos;s lineup and special announcements.
            </p>
          </ScrollReveal>
        </div>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {events.map((event) => {
            const Icon = iconMap[event.icon];
            const colors = colorMap[event.icon];
            return (
              <StaggerItem key={event.name}>
                <div
                  className={`bg-surface border ${colors.border} rounded-xl p-6 transition-all duration-300 h-full flex flex-col group`}
                >
                  <div
                    className={`w-14 h-14 rounded-xl ${colors.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className={`w-7 h-7 ${colors.text}`} />
                  </div>
                  <h3 className="font-display text-2xl text-foreground tracking-wide mb-1">
                    {event.name}
                  </h3>
                  <p className={`text-xs font-semibold uppercase tracking-wider ${colors.text} mb-3`}>
                    {event.day}
                  </p>
                  <p className="text-sm text-muted leading-relaxed flex-1">
                    {event.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <ScrollReveal delay={0.3}>
          <div className="text-center mt-12">
            <a
              href="https://www.facebook.com/p/1111-BAR-GRILL-61557219533072/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-amber hover:text-amber-light font-semibold transition-colors"
            >
              Follow us on Facebook for the latest events
              <span className="text-lg">&rarr;</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
