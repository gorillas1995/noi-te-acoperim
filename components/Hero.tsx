"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { Poppins } from "next/font/google";

// Brand font
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });

// Hero section component with background image and overlaid content
export default function Hero() {
  // Handle phone call based on device type
  const handlePhoneCall = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const phoneNumber = "+40734591048";

    // Check if device is mobile
    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      window.location.href = `tel:${phoneNumber}`;
    } else {
      // Show confirmation dialog on desktop
      if (window.confirm("Doriți să apelați numărul " + phoneNumber + "?")) {
        window.location.href = `tel:${phoneNumber}`;
      }
    }
  };

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {/* Background image with blur effect */}
      <div className="absolute inset-0">
        <Image
          src="/asta5555.jpeg"
          alt="Montaj Acoperisuri Background"
          fill
          className="object-cover brightness-80 lg:object-[center_80%]"
          priority
          quality={100}
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
      </div>

      {/* Content container */}
      <div className="relative flex h-full flex-col items-center justify-center px-4 text-center text-white">
        {/* Main heading with responsive text sizes */}
        <h1
          className={`${poppins.className} mb-2 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl`}
        >
          NOI TE ACOPERIM
        </h1>

        {/* Secondary heading */}
        <h2
          className={`${poppins.className} mb-2 text-2xl font-semibold tracking-wide sm:text-3xl md:text-4xl`}
        >
          ACOPERIȘURI, HIDROIZOLAȚII, DULGHERIE
        </h2>

        {/* Third heading */}
        <h3
          className={`${poppins.className} mb-8 text-xl font-medium sm:text-2xl md:text-3xl`}
        >
          Servicii complete
        </h3>

        {/* Description text */}
        <p
          className={`${poppins.className} mb-10 max-w-2xl text-base sm:text-lg md:text-xl`}
        >
          Specialiști în montaj și reparații acoperișuri, hidroizolații și
          dulgherie. Consultanță, materiale și execuție profesionistă – totul
          pentru un acoperiș sigur și durabil.
        </p>

        {/* Call to action button with click handler */}
        <div className="py-10">
          <Button
            asChild
            className={`${poppins.className} bg-emerald-700 hover:bg-emerald-800 px-8 py-6 text-lg rounded-2xl font-semibold text-white`}
          >
            <a href="tel:+40734591048" onClick={handlePhoneCall}>
              Sună acum – Ofertă gratuită
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
