import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "11:11 Bar & Grill | Bay City, MI",
  description:
    "Bay City's favorite country bar and grill. Smash burgers, wings, cold beer, and good times. Taco Tuesday, karaoke, line dancing, and live music every week.",
  keywords: [
    "11:11 Bar and Grill",
    "Bay City MI",
    "bar and grill",
    "smash burgers",
    "wings",
    "country bar",
    "Bay City restaurant",
    "live music Bay City",
    "karaoke Bay City",
  ],
  openGraph: {
    title: "11:11 Bar & Grill | Bay City, MI",
    description:
      "Smash burgers, cold beer, and good times. Bay City's country bar and grill.",
    type: "website",
    locale: "en_US",
    siteName: "11:11 Bar & Grill",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BarOrPub",
              name: "11:11 Bar & Grill",
              image: [],
              address: {
                "@type": "PostalAddress",
                streetAddress: "615 S Farragut St",
                addressLocality: "Bay City",
                addressRegion: "MI",
                postalCode: "48708",
                addressCountry: "US",
              },
              telephone: "+1-989-439-1003",
              url: "",
              servesCuisine: ["American", "Bar Food", "Burgers"],
              priceRange: "$$",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.2",
                reviewCount: "223",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                  ],
                  opens: "11:00",
                  closes: "23:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Friday", "Saturday"],
                  opens: "11:00",
                  closes: "01:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Sunday",
                  opens: "12:00",
                  closes: "21:00",
                },
              ],
              hasMenu: "",
              acceptsReservations: "True",
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
