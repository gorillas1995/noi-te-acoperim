import type { Metadata } from "next";
import { HeroSection } from "@/components/hero-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Star,
  Users,
  Clock,
  Shield,
  Award,
  Phone,
  CheckCircle2,
  Clock3,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import { Poppins } from "next/font/google";

// Brand font
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: "Noi te acoperim | Servicii Complete Acoperișuri București",
  description:
    "Servicii profesionale pentru acoperișul tău în București și Ilfov. Montaj, reparații și întreținere la standarde înalte. Disponibili 24/7 pentru urgențe!",
  keywords:
    "acoperisuri bucuresti, reparatii acoperis, montaj acoperis, hidroizolatii, tigla ceramica, tigla metalica",
  openGraph: {
    title: "Noi te acoperim | Experți în Acoperișuri",
    description:
      "Servicii complete pentru acoperișul tău în București și Ilfov. Disponibili 24/7 pentru urgențe.",
    url: "https://noiteacoperim.ro/",
  },
};

export default function HomePage() {
  const services = [
    {
      title: "Montaj Acoperișuri",
      description:
        "Montăm orice tip de acoperiș cu materiale de calitate și garanție extinsă.",
      href: "/montaj-acoperisuri",
      image: "/montaj-acop.jpeg",
    },
    {
      title: "Reparații Rapide",
      description:
        "Rezolvăm rapid orice problemă: infiltrații, țigle sparte sau jgheaburi defecte.",
      href: "/reparatii-acoperisuri",
      image: "/rosiori-vede.jpeg",
    },
    {
      title: "Dulgherie",
      description:
        "Construim și reparăm structuri din lemn pentru acoperișul tău.",
      href: "/dulgherie-acoperis",
      image: "/acop-v.jpeg",
    },
    {
      title: "Țiglă Ceramică",
      description:
        "Montaj profesionist de țiglă ceramică cu finisaje perfecte.",
      href: "/servicii/montaj-tigla-ceramica",
      image: "/ceramik.jpeg",
    },
    {
      title: "Hidroizolații",
      description:
        "Protejăm terasa ta de infiltrații cu soluții moderne și durabile.",
      href: "/servicii/hidroizolatii",
      image: "/hidro-izo.jpeg",
    },
  ];

  const features = [
    {
      icon: <Users className="h-8 w-8 text-emerald-700" />,
      title: "5000+ Clienți Fericiți",
      description: "Sute de proiecte finalizate cu succes în ultimii ani",
    },
    {
      icon: <Clock className="h-8 w-8 text-emerald-700" />,
      title: "Mereu Disponibili",
      description: "Rezolvăm urgențele tale 24/7",
    },
    {
      icon: <Shield className="h-8 w-8 text-emerald-700" />,
      title: "Calitate Garantată",
      description: "Folosim doar materiale premium certificate",
    },
    {
      icon: <Award className="h-8 w-8 text-emerald-700" />,
      title: "20+ Ani Experiență",
      description: "Știm tot ce ține de acoperișuri",
    },
  ];

  const testimonials = [
    {
      name: "Ivascu Ana",
      location: "București",
      rating: 5,
      text: "Super mulțumită! Au venit rapid și au rezolvat totul profesionist. Recomand!",
    },
    {
      name: "Gheorghe Mihai.",
      location: "Voluntari",
      rating: 5,
      text: "Echipă serioasă, preț corect și treabă bine făcută. Mulțumesc!",
    },
    {
      name: "Ionita Mihnea",
      location: "București",
      rating: 5,
      text: "M-au salvat când aveam infiltrații în timpul ploii. Serviciu excelent!",
    },
  ];

  return (
    <>
      <Hero />
      <HeroSection
        title="Acoperișul tău, grija noastră"
        subtitle="Servicii complete în București și împrejurimi"
        description="Cu peste 20 de ani de experiență, suntem aici să îți oferim cele mai bune soluții pentru acoperișul tău. Calitate, rapiditate și prețuri corecte."
        features={[
          "Evaluare gratuită la fața locului",
          "Materiale premium garantate",
          "Echipă cu experiență dovedită",
          "Garanție pentru fiecare lucrare",
          "Disponibili oricând pentru urgențe",
        ]}
        imageSrc="/hero-img.jpeg"
        imageAlt="Servicii acoperișuri București"
      />

      {/* Quick Solutions Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2
              className={`${poppins.className} text-3xl lg:text-4xl font-bold text-gray-900 mb-4`}
            >
              Rezolvăm orice problemă de acoperiș
            </h2>
            <p
              className={`${poppins.className} text-lg text-gray-600 max-w-3xl mx-auto mb-8`}
            >
              De la reparații simple la proiecte complexe, suntem aici să te
              ajutăm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 mb-12">
            <div className="flex flex-col items-center p-6 bg-gradient-to-br from-emerald-700 to-emerald-900 rounded-lg border border-emerald-800/30 shadow hover:shadow-xl transition-shadow">
              <Clock3 className="h-12 w-12 text-white mb-4" />
              <h3
                className={`${poppins.className} text-xl font-semibold text-white mb-2 text-center`}
              >
                Răspuns Rapid
              </h3>
              <p className={`${poppins.className} text-emerald-50 text-center`}>
                Suntem acolo când ai nevoie
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-gradient-to-br from-emerald-700 to-emerald-900 rounded-lg border border-emerald-800/30 shadow hover:shadow-xl transition-shadow">
              <Shield className="h-12 w-12 text-white mb-4" />
              <h3
                className={`${poppins.className} text-xl font-semibold text-white mb-2 text-center`}
              >
                Calitate Garantată
              </h3>
              <p className={`${poppins.className} text-emerald-50 text-center`}>
                Fiecare lucrare este verificată temeinic
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-gradient-to-br from-emerald-700 to-emerald-900 rounded-lg border border-emerald-800/30 shadow hover:shadow-xl transition-shadow">
              <Wrench className="h-12 w-12 text-white mb-4" />
              <h3
                className={`${poppins.className} text-xl font-semibold text-white mb-2 text-center`}
              >
                Soluții Smart
              </h3>
              <p className={`${poppins.className} text-emerald-50 text-center`}>
                Personalizate pentru tine
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-gradient-to-br from-emerald-700 to-emerald-900 rounded-lg border border-emerald-800/30 shadow hover:shadow-xl transition-shadow">
              <CheckCircle2 className="h-12 w-12 text-white mb-4" />
              <h3
                className={`${poppins.className} text-xl font-semibold text-white mb-2 text-center`}
              >
                Promisiune Onorată
              </h3>
              <p className={`${poppins.className} text-emerald-50 text-center`}>
                Respectăm ce promitem
              </p>
            </div>
          </div>

          <div className="text-center max-w-3xl mx-auto px-4 sm:px-6">
            <h3
              className={`${poppins.className} text-2xl font-bold text-gray-900 mb-4`}
            >
              Facem treabă bună, de fiecare dată!
            </h3>
            <p className={`${poppins.className} text-lg text-gray-600 mb-8`}>
              Transparent, profesionist și fără surprize neplăcute.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4 ">
          <div className="text-center mb-12">
            <h2
              className={`${poppins.className} text-3xl lg:text-4xl font-bold text-gray-900 mb-4`}
            >
              Cum te putem ajuta?
            </h2>
            <p
              className={`${poppins.className} text-lg text-gray-600 max-w-2xl mx-auto`}
            >
              Servicii complete pentru un acoperiș perfect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>
                <CardHeader>
                  <CardTitle className={`${poppins.className} text-lg`}>
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className={`${poppins.className} text-gray-600 mb-4`}>
                    {service.description}
                  </p>
                  <Button
                    asChild
                    className={`${poppins.className} w-full bg-emerald-700 hover:bg-emerald-800 text-white transition-colors`}
                  >
                    <Link href={service.href}>Vezi Detalii</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2
              className={`${poppins.className} text-3xl lg:text-4xl font-bold text-gray-900 mb-4`}
            >
              De ce să lucrezi cu noi?
            </h2>
            <p
              className={`${poppins.className} text-lg text-gray-600 max-w-2xl mx-auto`}
            >
              Pentru că știm ce facem și ne pasă de rezultat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3
                  className={`${poppins.className} text-xl font-semibold text-gray-900 mb-2`}
                >
                  {feature.title}
                </h3>
                <p className={`${poppins.className} text-gray-600`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2
              className={`${poppins.className} text-3xl lg:text-4xl font-bold text-gray-900 mb-4`}
            >
              Părerea clienților contează
            </h2>
            <p
              className={`${poppins.className} text-lg text-gray-600 max-w-2xl mx-auto`}
            >
              Vezi ce spun cei care au lucrat cu noi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <p
                    className={`${poppins.className} text-gray-600 mb-4 italic`}
                  >
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p
                      className={`${poppins.className} font-semibold text-gray-900`}
                    >
                      {testimonial.name}
                    </p>
                    <p className={`${poppins.className} text-sm text-gray-500`}>
                      {testimonial.location}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
