import type { Metadata } from "next";
import { HeroSection } from "@/components/hero-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Carton bituminos | Acoperișuri & Terase | Soluție accesibilă",
  description:
    "Montaj carton bituminos pentru acoperișuri și terase. Soluție accesibilă pentru hidroizolație de bază.",
};

export default function CartonBituminos() {
  return (
    <>
      <HeroSection
        title="Carton bituminos"
        subtitle="Soluție accesibilă pentru hidroizolații"
        description="Montaj carton bituminos cu ardezie sau nisip, strat simplu sau dublu – pentru protecție de bază împotriva apei."
        features={[
          "Pregătire suport",
          "Aplicare la cald",
          "Îmbinări etanșe",
          "Garanție lucrări",
        ]}
        imageSrc="/h1dro.jpeg"
        imageAlt="Carton bituminos acoperiș"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Strat simplu sau dublu",
              "Compatibil cu membrane bituminoase",
            ].map((t, i) => (
              <Card key={i}>
                <CardHeader>
                  <CardTitle className="text-lg">{t}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Aplicare conform fișelor tehnice ale producătorului.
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
