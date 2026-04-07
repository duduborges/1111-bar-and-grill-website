import Link from "next/link";
import { FaFacebook } from "react-icons/fa";
import { businessInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="font-display text-3xl text-amber">11:11</span>
              <span className="block text-xs uppercase tracking-[0.2em] text-muted">
                Bar & Grill
              </span>
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              Bay City&apos;s country bar and grill. Good food, cold drinks, and
              even better times.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg tracking-wide mb-4">
              Quick Links
            </h4>
            <nav className="space-y-2">
              <Link
                href="/"
                className="block text-sm text-muted hover:text-amber transition-colors"
              >
                Home
              </Link>
              <Link
                href="/menu"
                className="block text-sm text-muted hover:text-amber transition-colors"
              >
                Full Menu
              </Link>
              <Link
                href="/#events"
                className="block text-sm text-muted hover:text-amber transition-colors"
              >
                Events
              </Link>
              <Link
                href="/#contact"
                className="block text-sm text-muted hover:text-amber transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg tracking-wide mb-4">
              Contact
            </h4>
            <div className="space-y-2 text-sm text-muted">
              <p>{businessInfo.address}</p>
              <a
                href={businessInfo.phoneHref}
                className="block hover:text-amber transition-colors"
              >
                {businessInfo.phone}
              </a>
            </div>
          </div>

          {/* Social & Delivery */}
          <div>
            <h4 className="font-display text-lg tracking-wide mb-4">
              Follow Us
            </h4>
            <a
              href={businessInfo.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-amber transition-colors"
            >
              <FaFacebook className="w-5 h-5" />
              Facebook
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted/60">
            &copy; {new Date().getFullYear()} 11:11 Bar & Grill. All rights
            reserved.
          </p>
          <p className="text-xs text-muted/40">
            615 S Farragut St, Bay City, MI 48708
          </p>
        </div>
      </div>
    </footer>
  );
}
