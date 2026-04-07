"use client";

import {
  HiLocationMarker,
  HiPhone,
  HiClock,
  HiExternalLink,
} from "react-icons/hi";
import { SiDoordash, SiUbereats } from "react-icons/si";
import { businessInfo } from "@/lib/data";
import ScrollReveal, { StaggerContainer, StaggerItem } from "./scroll-reveal";

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="text-amber text-sm font-semibold uppercase tracking-[0.2em]">
              Visit Us
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 mb-4 leading-[0.95]">
              FIND <span className="text-gradient">US HERE</span>
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Hours */}
          <ScrollReveal delay={0.1}>
            <div className="bg-surface border border-border rounded-xl p-6 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center">
                  <HiClock className="w-5 h-5 text-amber" />
                </div>
                <h3 className="font-display text-xl tracking-wide">Hours</h3>
              </div>
              <div className="space-y-3">
                {businessInfo.hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted">{h.day}</span>
                    <span className="text-foreground font-medium">
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-border">
                <p className="text-xs text-muted">
                  Open late Fri & Sat until 1 AM
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Map */}
          <ScrollReveal delay={0.2}>
            <div className="bg-surface border border-border rounded-xl overflow-hidden h-full flex flex-col">
              <div className="flex items-center gap-3 p-6 pb-4">
                <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center">
                  <HiLocationMarker className="w-5 h-5 text-amber" />
                </div>
                <div>
                  <h3 className="font-display text-xl tracking-wide">
                    Location
                  </h3>
                  <p className="text-sm text-muted">{businessInfo.address}</p>
                </div>
              </div>
              <div className="flex-1 min-h-[250px] relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2881.5!2d-83.8822!3d43.5842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8823e10041e7bebd%3A0x74a4887ec7fdd51!2s11%3A11%20Bar%20and%20Grill!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="11:11 Bar and Grill location"
                  className="absolute inset-0"
                />
              </div>
              <div className="p-4">
                <a
                  href={businessInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-sm text-amber hover:text-amber-light transition-colors"
                >
                  Get Directions
                  <HiExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact + Order */}
          <ScrollReveal delay={0.3}>
            <div className="space-y-6 h-full flex flex-col">
              <div className="bg-surface border border-border rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center">
                    <HiPhone className="w-5 h-5 text-amber" />
                  </div>
                  <h3 className="font-display text-xl tracking-wide">
                    Contact
                  </h3>
                </div>
                <a
                  href={businessInfo.phoneHref}
                  className="block text-2xl font-display text-amber hover:text-amber-light transition-colors tracking-wide mb-4"
                >
                  {businessInfo.phone}
                </a>
                <p className="text-sm text-muted mb-2">
                  Call for reservations, catering, or large party bookings.
                </p>
                <p className="text-sm text-muted">Free parking available.</p>
              </div>

              <StaggerContainer className="flex-1">
                <div className="bg-surface border border-border rounded-xl p-6 h-full">
                  <h3 className="font-display text-xl tracking-wide mb-4">
                    Order Delivery
                  </h3>
                  <div className="space-y-3">
                    <StaggerItem>
                      <a
                        href={businessInfo.doordash}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-amber/40 transition-colors group"
                      >
                        <SiDoordash className="w-5 h-5 text-red-500" />
                        <span className="text-sm font-medium text-foreground group-hover:text-amber transition-colors">
                          DoorDash
                        </span>
                        <HiExternalLink className="w-4 h-4 text-muted ml-auto" />
                      </a>
                    </StaggerItem>
                    <StaggerItem>
                      <a
                        href={businessInfo.ubereats}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-amber/40 transition-colors group"
                      >
                        <SiUbereats className="w-5 h-5 text-green-500" />
                        <span className="text-sm font-medium text-foreground group-hover:text-amber transition-colors">
                          Uber Eats
                        </span>
                        <HiExternalLink className="w-4 h-4 text-muted ml-auto" />
                      </a>
                    </StaggerItem>
                    <StaggerItem>
                      <a
                        href={businessInfo.postmates}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-amber/40 transition-colors group"
                      >
                        <span className="w-5 h-5 rounded-full bg-black border border-surface-light flex items-center justify-center text-[10px] font-bold text-white">
                          P
                        </span>
                        <span className="text-sm font-medium text-foreground group-hover:text-amber transition-colors">
                          Postmates
                        </span>
                        <HiExternalLink className="w-4 h-4 text-muted ml-auto" />
                      </a>
                    </StaggerItem>
                  </div>
                </div>
              </StaggerContainer>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
