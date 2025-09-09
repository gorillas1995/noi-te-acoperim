"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ChevronDown, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Poppins } from "next/font/google";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

// Brand font configuration for optimized rendering
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  // Enhanced phone call handler with device detection for better UX
  const handlePhoneCall = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const phoneNumber = "+40734591048";

    // Check if device is mobile for optimal calling experience
    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      window.location.href = `tel:${phoneNumber}`;
    } else {
      // Show confirmation dialog on desktop
      if (window.confirm("Doriți să apelați numărul " + phoneNumber + "?")) {
        window.location.href = `tel:${phoneNumber}`;
      }
    }
  };

  // Randomized service items for better content discovery
  const serviciiItems = [
    {
      title: "Montaj Țiglă Metalică",
      href: "/servicii/montaj-tigla-metalica",
      description: "Sisteme moderne, greutate redusă, montaj rapid",
    },
    {
      title: "Hidroizolații Terase",
      href: "/servicii/hidroizolatii",
      description: "Membrane bituminoase/PVC – remedieri infiltrații",
    },
    {
      title: "Reparații Urgență 24/7",
      href: "/servicii/reparatii-urgenta",
      description: "Intervenții rapide pentru situații de urgență",
    },

    {
      title: "Montaj Țiglă Ceramică",
      href: "/servicii/montaj-tigla-ceramica",
      description: "Montaj țiglă ceramică cu finisaje premium",
    },
    {
      title: "Carton bituminos",
      href: "/servicii/carton-bituminos",
      description: "Soluții accesibile pentru hidroizolație",
    },

    {
      title: "Montaj Sistem Pluvial",
      href: "/servicii/montaj-sistem-pluvial",
      description: "Jgheaburi și burlane – proiectare și instalare",
    },
  ];

  return (
    <>
      {/* Top Bar with emergency contact info */}
      <div className="bg-emerald-700 text-white py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center justify-between w-full">
            <div
              className={`${poppins.className} flex items-center gap-2 cursor-pointer`}
              onClick={() => {
                navigator.clipboard.writeText("+40734591048");
                // Show toast/popup message
                alert("Numărul a fost copiat!"); // You may want to use a proper toast component
              }}
            >
              <Phone className="h-4 w-4" />
              <span className="text-sm sm:text-base">0734 591 048</span>
            </div>
            <div className={`${poppins.className} text-sm sm:text-base`}>
              Disponibil 24/7 Urgențe
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation - sticky header for better UX */}
      <header className="bg-white/90 backdrop-blur shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo with brand identity */}
            <Link
              href="/"
              className={`${poppins.className} flex items-center space-x-2`}
            >
              <div className="bg-emerald-700 text-white p-2 rounded">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Abstract roof shape */}
                  <path
                    d="M4 14L12 6L20 14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Minimalist protective arc */}
                  <path
                    d="M7 12C7 12 12 8 17 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {/* Abstract shield element */}
                  <path
                    d="M12 10V18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <div className="font-bold text-gray-900">Noi te acoperim</div>
                <div className="text-xs text-gray-600">
                  Servicii complete acoperișuri
                </div>
              </div>
            </Link>

            {/* Desktop Navigation - optimized for larger screens */}
            <NavigationMenu className={`${poppins.className} hidden lg:flex`}>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/"
                      className="group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-gray-800 hover:text-emerald-700"
                    >
                      Acasă
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/montaj-acoperisuri"
                      className="group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-gray-800 hover:text-emerald-700"
                    >
                      Montaj Acoperisuri
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/reparatii-acoperisuri"
                      className="group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-gray-800 hover:text-emerald-700"
                    >
                      Reparații Acoperișuri
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/servicii/hidroizolatii"
                      className="group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-gray-800 hover:text-emerald-700"
                    >
                      Hidroizolații
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/dulgherie-acoperis"
                      className="group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-gray-800 hover:text-emerald-700"
                    >
                      Dulgherie
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-gray-800 hover:text-emerald-700">
                    Servicii
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[600px] grid-cols-2 gap-3 p-4">
                      {serviciiItems.map((item) => (
                        <NavigationMenuLink key={item.href} asChild>
                          <Link
                            href={item.href}
                            className="group grid h-auto w-full items-center justify-start gap-1 rounded-md p-4 text-sm font-medium transition-colors hover:bg-emerald-50"
                          >
                            <div className="text-sm font-medium leading-none group-hover:underline text-gray-900">
                              {item.title}
                            </div>
                            <div className="line-clamp-2 text-sm leading-snug text-gray-600">
                              {item.description}
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* CTA Buttons - dual contact options */}
            <div className="hidden lg:flex items-center gap-2">
              <Button asChild className="bg-emerald-700 hover:bg-emerald-800">
                <Link href="tel:+40734591048">
                  <Phone className="h-4 w-4 mr-2" />
                  <span className={poppins.className}>Sună acum</span>
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="tel:+40734591048">
                  <Phone className="h-4 w-4 mr-2" /> 0734 591 048
                </Link>
              </Button>
            </div>

            {/* Mobile Menu - optimized for touch interactions */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden bg-transparent"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className={`${poppins.className} w-[320px] overflow-y-auto`}
              >
                <div className="flex flex-col gap-4 mt-8 pb-20">
                  <Link
                    href="/"
                    className="text-lg font-medium py-2 text-gray-900"
                    onClick={() => setIsOpen(false)}
                  >
                    Acasă
                  </Link>

                  {/* Services dropdown positioned after Home as requested */}
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center justify-between w-full text-lg font-medium py-2 text-gray-900">
                      Toate Serviciile
                      <ChevronDown className="h-4 w-4" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pl-4 space-y-2">
                      {serviciiItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block py-2 text-sm text-gray-700 hover:text-emerald-700 transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.title}
                        </Link>
                      ))}
                    </CollapsibleContent>
                  </Collapsible>

                  <Link
                    href="/dulgherie-acoperis"
                    className="text-lg font-medium py-2 text-gray-900"
                    onClick={() => setIsOpen(false)}
                  >
                    Dulgherie
                  </Link>
                  <Link
                    href="/reparatii-acoperisuri"
                    className="text-lg font-medium py-2 text-gray-900"
                    onClick={() => setIsOpen(false)}
                  >
                    Reparații Acoperișuri
                  </Link>
                  <Link
                    href="/montaj-acoperisuri"
                    className="text-lg font-medium py-2 text-gray-900"
                    onClick={() => setIsOpen(false)}
                  >
                    Montaj Acoperisuri
                  </Link>

                  {/* Mobile CTA buttons */}
                  <Button
                    asChild
                    className="bg-emerald-700 hover:bg-emerald-800 mt-4"
                  >
                    <Link href="tel:+40734591048">
                      <Phone className="h-4 w-4 mr-2" />
                      <span className={poppins.className}>Sună acum</span>
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="tel:+40734591048">
                      <Phone className="h-4 w-4 mr-2" /> 0734 591 048
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Floating Phone Button - enhanced accessibility */}
      <a
        href="tel:+40734591048"
        onClick={handlePhoneCall}
        className="fixed bottom-6 right-6 bg-emerald-700 hover:bg-emerald-800 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50"
        aria-label="Apelează acum"
      >
        <Phone className="h-6 w-6" />
      </a>
    </>
  );
}
