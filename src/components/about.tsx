"use client";

import { HiStar, HiUsers, HiClock, HiLocationMarker } from "react-icons/hi";
import ScrollReveal, { StaggerContainer, StaggerItem } from "./scroll-reveal";

const stats = [
  { icon: HiStar, value: "4.2", label: "Google Rating" },
  { icon: HiUsers, value: "223+", label: "Reviews" },
  { icon: HiClock, value: "7", label: "Days a Week" },
  { icon: HiLocationMarker, value: "1", label: "Great Location" },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Subtle ambient */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(217,119,6,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <ScrollReveal>
              <span className="text-amber text-sm font-semibold uppercase tracking-[0.2em]">
                Our Story
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 mb-6 leading-[0.95]">
                WHERE THE GOOD
                <br />
                <span className="text-gradient">TIMES ROLL</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  Tucked into the south side of Bay City on Farragut Street,
                  11:11 Bar & Grill is the kind of place where strangers become
                  regulars and regulars become family. Country-themed, no
                  pretense, just honest food, cold drinks, and a crowd that
                  knows how to have a good time.
                </p>
                <p>
                  We built our reputation on smash burgers that hit different, wings
                  with the perfect sauce-to-crisp ratio, and a Philly cheesesteak
                  that people drive across town for. Our kitchen doesn't cut
                  corners, and our bartenders don't water down your drinks.
                </p>
                <p>
                  Whether you're coming for Taco Tuesday, singing your heart out at
                  karaoke, two-stepping at line dancing night, or just grabbing a
                  cold one after work, there's always something happening at 11:11.
                  Pull up a chair. You're in the right place.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Stats */}
          <div>
            <StaggerContainer className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="bg-surface border border-border rounded-xl p-6 text-center hover:border-amber/40 transition-colors group">
                    <stat.icon className="w-6 h-6 text-amber mx-auto mb-3 group-hover:scale-110 transition-transform" />
                    <div className="font-display text-3xl sm:text-4xl text-foreground mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted">{stat.label}</div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <ScrollReveal delay={0.4}>
              <div className="mt-6 bg-surface border border-border rounded-xl p-6">
                <div className="flex items-start gap-3">
                  <div className="flex gap-0.5 mt-0.5">
                    {[...Array(5)].map((_, i) => (
                      <HiStar
                        key={i}
                        className={`w-4 h-4 ${i < 4 ? "text-amber" : "text-amber/30"}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted italic leading-relaxed">
                    &ldquo;We stumbled on this place after a baseball game and
                    wow. Super cold beer, killer burgers, and the staff treated us
                    like regulars from the start.&rdquo;
                  </p>
                </div>
                <p className="text-xs text-muted/60 mt-3 text-right">
                  - Jen M., Google Review
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
