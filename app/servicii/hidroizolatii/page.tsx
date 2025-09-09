import type { Metadata } from "next";
import { HeroSection } from "@/components/hero-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Hidroizolații Terase și Acoperișuri | Membrane Bituminoase & PVC",
  description:
    "Hidroizolații profesionale pentru terase și acoperișuri: membrane bituminoase, PVC/TPO, remedieri infiltrații, garanție lucrări.",
};

export default function Hidroizolatii() {
  const solutions = [
    {
      title: "Membrană bituminoasă",
      description:
        "Soluție accesibilă și durabilă pentru terase și acoperișuri plate",
    },
    {
      title: "Membrană PVC/TPO",
      description:
        "Hidroizolație modernă, rezistență UV și durată de viață extinsă",
    },
    {
      title: "Strat de difuzie și termoizolație",
      description: "Sisteme complete cu barieră de vapori și termoizolație",
    },
  ];

  return (
    <>
      <HeroSection
        title="Hidroizolații Profesionale"
        subtitle="Terase, acoperișuri plate și fundații"
        description="Sisteme moderne de hidroizolații pentru protecție totală împotriva infiltrațiilor. Execuție rapidă, garanție extinsă."
        features={[
          "Diagnosticare și ofertă gratuită",
          "Membrane certificate – Bramac, Bauder, Sika",
          "Remedieri infiltrații în regim de urgență",
          "Garanție pentru manoperă și materiale",
        ]}
        imageSrc="/hidro-izo.jpeg"
        imageAlt="Hidroizolații terase București"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solutions.map((s, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{s.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{s.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
