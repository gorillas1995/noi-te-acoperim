import type { Metadata } from "next";
import { HeroSection } from "@/components/hero-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Mansardări | Proiectare și Execuție Mansarde | Recondiționări",
  description:
    "Proiectare și execuție mansarde: structură, termoizolație, ferestre de mansardă, finisaje. Recondiționare mansarde vechi.",
};

export default function Mansardari() {
  return (
    <>
      <HeroSection
        title="Mansardări profesionale"
        subtitle="Spațiu nou, confort sporit"
        description="Transformăm podul într-un spațiu util și luminos: structură, termoizolație, ferestre și finisaje."
        features={[
          "Proiectare tehnică și avizare",
          "Structură din lemn calculată",
          "Ferestre de mansardă (Velux/Roto)",
          "Izolație termică și fonică premium",
        ]}
        imageSrc="/dulgherie2.jpg"
        imageAlt="Mansardare București"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Structură & șarpantă",
              "Izolații & bariere vapori",
              "Ferestre mansardă",
              "Placări gips-carton & finisaje",
            ].map((t, i) => (
              <Card key={i}>
                <CardHeader>
                  <CardTitle className="text-lg">{t}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Soluții complete, adaptate proiectului tău.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
