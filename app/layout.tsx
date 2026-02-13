import type React from "react";
import type { Metadata, Viewport } from "next";
import { Poppins, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

// New brand fonts
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "600", "700"] });

// Separate viewport export for Next.js 15+ compatibility
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title:
    "Noi te acoperim – Montaj, Reparații, Hidroizolații și Servicii Complete",
  description:
    "Noi te acoperim: servicii complete pentru acoperișuri, dulgherie, hidroizolații, mansardări, țiglă metalică și ceramică. Intervenții rapide 24/7 în București și în țară.",
  keywords:
    "noiteacoperim, montaj acoperis, reparatii acoperis, hidroizolatie, mansardari, dulgherie, tigla ceramica, tigla metalica, reparatii urgente",
  authors: [{ name: "Noi te acoperim" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: "https://noiteacoperim.ro/",
    siteName: "Noi te acoperim",
    title: "Noi te acoperim – Servicii Complete pentru Acoperișuri",
    description:
      "Servicii profesionale de montaj, reparații, hidroizolații și dulgherie. Urgențe 24/7 în București și Ilfov.",
  },
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <head>
        {/* Google tag (gtag.js) - loads Google Ads on every page */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17952447880"
          strategy="afterInteractive"
        />

        {/* Initialize gtag and configure Google Ads IDs */}
        <Script id="gtag-init" strategy="afterInteractive">
          {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'AW-17952447880');
    gtag('config', 'AW-444007051');
  `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Noi te acoperim",
              description:
                "Servicii profesionale pentru acoperișuri: montaj, reparații, hidroizolații, mansardări",
              url: "https://noiteacoperim.ro/",
              telephone: "+40734591048",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Strada Sfinții Constantin și Elena nr. 30, Sector 1",
                addressLocality: "București",
                addressRegion: "Municipiul București",
                postalCode: "",
                addressCountry: "RO",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "44.4760",
                longitude: "26.0430",
              },
              openingHours: "Mo-Su 00:00-24:00",
              priceRange: "$",
              serviceArea: {
                "@type": "GeoCircle",
                geoMidpoint: {
                  "@type": "GeoCoordinates",
                  latitude: "45.9432",
                  longitude: "24.9668",
                },
                geoRadius: "500000",
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Servicii Noi te acoperim",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Montaj acoperișuri",
                      description:
                        "Montaj profesional al tuturor tipurilor de învelitori",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Reparații acoperișuri",
                      description: "Reparații și întreținere acoperișuri",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Hidroizolații",
                      description:
                        "Membrane bituminoase și PVC pentru terase și acoperișuri",
                    },
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className={`${poppins.className}`}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
