import type { Metadata } from "next";
import { HeroSection } from "@/components/hero-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Montaj Acoperisuri de Calitate - Solutii Durabile pentru Casa Ta",
  description:
    "Servicii profesionale de montaj acoperișuri în București și Ilfov. Echipă cu experiență, materiale premium, garanție extinsă. Solicită acum o evaluare gratuită!",
  keywords:
    "montaj acoperis, acoperisuri bucuresti, montaj tigla, montaj tabla, reparatii acoperis, firma montaj acoperisuri",
};

export default function MontajAcoperisuri() {
  const services = [
    {
      title: "Montaj Tigla Metalica",
      description:
        "Solutii moderne si durabile pentru acoperisul tau, cu materiale premium.",
      href: "/servicii/montaj-tigla-metalica",
      image: "/pazie-tabl.jpeg",
    },
    {
      title: "Montaj Tigla Ceramica",
      description:
        "Eleganta traditionala combinata cu tehnologii moderne de montaj.",
      href: "/servicii/montaj-tigla-ceramica",
      image: "/ceramik2.jpeg",
    },
    {
      title: "Sistem Pluvial Complet",
      description:
        "Sisteme integrate pentru managementul eficient al apelor pluviale.",
      href: "/servicii/montaj-sistem-pluvial",
      image: "/sistplv.jpeg",
    },
    {
      title: "Sageac Metalic Modern",
      description:
        "Finisaje contemporane pentru un aspect arhitectural deosebit.",
      href: "/servicii/montaj-sageac-metalic",
      image: "/sageac-metalic1.jpg",
    },
    {
      title: "Pazie Decorativa",
      description:
        "Elemente decorative care completeaza perfect aspectul acoperisului.",
      href: "/servicii/montaj-pazie-lemn",
      image: "/pazie-decorativa.webp",
    },
    {
      title: "Vopsit Acoperis",
      description:
        "Servicii complete de renovare si intretinere pentru acoperisuri.",
      href: "/servicii/vopsit-acoperis",
      image: "/vopk.jpeg",
    },
    {
      title: "Sageac Traditional",
      description: "Solutii clasice din lemn pentru un aspect rustic autentic.",
      href: "/servicii/montaj-sageac-lemn",
      image: "/sagac-lemn.jpeg",
    },
    {
      title: "Pazie Metalica",
      description:
        "Sisteme moderne din tabla pentru protectie si aspect impecabil.",
      href: "/servicii/montaj-pazie-din-tabla",
      image: "/pazie12.jpeg",
    },
  ];

  const process = [
    {
      step: "1",
      title: "Consultanta Initiala",
      description: "Analiza proiectului si evaluare la fata locului",
    },
    {
      step: "2",
      title: "Propunere Tehnica",
      description: "Plan detaliat de executie si estimare costuri",
    },
    {
      step: "3",
      title: "Organizare Proiect",
      description: "Planificare etape si aprovizionare materiale",
    },
    {
      step: "4",
      title: "Implementare",
      description: "Executie conform standardelor de calitate",
    },
    {
      step: "5",
      title: "Garantie Lucrare",
      description: "Certificat de garantie si suport post-montaj",
    },
  ];

  return (
    <>
      <HeroSection
        title="Expertiza in Montaj Acoperisuri"
        subtitle="Calitate si Profesionalism"
        description="Transformam viziunea ta in realitate cu servicii complete de montaj"
        features={[
          "Solutii personalizate pentru orice tip de constructie",
          "Echipa specializata cu peste 15 ani experienta",
          "Materiale certificate de la producatori de top",
          "Garantie extinsa pentru toate lucrarile",
          "Servicii complete de la proiectare la executie",
        ]}
        imageSrc="/acop-premium.jpeg"
        imageAlt="Montaj acoperis profesional"
      />

      {/* Services Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Servicii Specializate de Montaj
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oferim solutii complete pentru acoperisul tau, de la structura de
              baza pana la cele mai fine detalii de finisaj.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Button
                    asChild
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    <Link href={service.href}>Detalii Complete</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Etapele Proiectului
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Abordare metodica si transparenta pentru rezultate exceptionale in
              fiecare proiect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {process.map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                De Ce Sa Alegi Serviciile Noastre
              </h2>
              <div className="space-y-4">
                {[
                  "Tehnologii moderne pentru eficienta maxima",
                  "Sisteme complete de izolare termica si hidro",
                  "Materiale premium cu certificare internationala",
                  "Design personalizat pentru fiecare proiect",
                  "Respectarea stricta a normelor de constructie",
                  "Suport tehnic pe toata durata garantiei",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="/decece.jpeg"
                alt="Calitate in montaj acoperisuri"
                width={500}
                height={400}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
