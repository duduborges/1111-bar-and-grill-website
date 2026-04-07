"use client";

import { HiStar } from "react-icons/hi";
import { reviews } from "@/lib/data";
import ScrollReveal, { StaggerContainer, StaggerItem } from "./scroll-reveal";

export default function Reviews() {
  return (
    <section className="py-24 sm:py-32 bg-surface relative overflow-hidden">
      <div
        className="absolute top-0 right-1/4 w-96 h-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217,119,6,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="text-amber text-sm font-semibold uppercase tracking-[0.2em]">
              What People Say
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 mb-4 leading-[0.95]">
              REAL <span className="text-gradient">REVIEWS</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <HiStar
                    key={i}
                    className={`w-5 h-5 ${i < 4 ? "text-amber" : "text-amber/40"}`}
                  />
                ))}
              </div>
              <span className="text-muted text-sm">
                4.2 out of 5 from 223+ reviews
              </span>
            </div>
          </ScrollReveal>
        </div>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map((review) => (
            <StaggerItem key={review.author}>
              <div className="bg-background border border-border rounded-xl p-6 h-full flex flex-col hover:border-amber/30 transition-colors">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <HiStar
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating ? "text-amber" : "text-amber/20"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted leading-relaxed flex-1 italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <span className="text-sm font-medium text-foreground">
                    {review.author}
                  </span>
                  <span className="text-xs text-muted/60 uppercase tracking-wider">
                    {review.source}
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
