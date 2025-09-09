import type { Metadata } from "next";
import { HeroSection } from "@/components/hero-section";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Clock, Shield, Wrench } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title:
    "Reparații Acoperișuri Profesionale | Intervenții Rapide | Servicii Complete",
  description:
    "Servicii profesionale de reparații acoperișuri în București și Ilfov. Echipă specializată, intervenții prompte, materiale premium. Solicită acum o evaluare gratuită!",
  keywords:
    "reparatii acoperisuri, reparatii urgente acoperis, infiltratii acoperis, tigla sparta, reparatii jgheaburi, reparatii acoperis bucuresti",
};

export default function ReparatiiAcoperisuri() {
  const commonProblems = [
    {
      title: "Infiltrații de Apă",
      description:
        "Soluții profesionale pentru eliminarea infiltrațiilor și prevenirea deteriorărilor",
      icon: <AlertTriangle className="h-8 w-8 text-green-600" />,
      urgency: "Prioritate Maximă",
    },
    {
      title: "Țigle Deteriorate",
      description: "Înlocuire și reparații cu materiale premium compatibile",
      icon: <Wrench className="h-8 w-8 text-green-600" />,
      urgency: "Intervenție Necesară",
    },
    {
      title: "Sistem Pluvial",
      description: "Întreținere și reparații pentru jgheaburi și burlane",
      icon: <Clock className="h-8 w-8 text-green-600" />,
      urgency: "Mentenanță",
    },
    {
      title: "Probleme Structurale",
      description: "Expertiză tehnică și consolidări profesionale",
      icon: <Shield className="h-8 w-8 text-green-600" />,
      urgency: "Consultație Tehnică",
    },
  ];

  const emergencyServices = [
    "Echipă mobilă pentru intervenții prompte",
    "Disponibilitate extinsă pentru urgențe",
    "Protecție imediată împotriva infiltrațiilor",
    "Consultație tehnică gratuită",
    "Documentație foto completă",
  ];

  const repairTypes = [
    {
      title: "Reparații Simple",
      description: "Intervenții punctuale și mentenanță preventivă",
      timeframe: "2-4 ore",
      price: "începând de la 500 lei",
    },
    {
      title: "Reparații Complexe",
      description: "Renovări parțiale și reparații extinse",
      timeframe: "1-2 zile",
      price: "începând de la 1500 lei",
    },
    {
      title: "Renovări Complete",
      description: "Reabilitare structurală și modernizare",
      timeframe: "3-7 zile",
      price: "evaluare la fața locului",
    },
  ];

  return (
    <>
      <HeroSection
        title="Reparații Profesionale Acoperișuri"
        subtitle="Soluții Complete și Durabile"
        description="Oferim servicii complete de reparații și întreținere pentru acoperișul dumneavoastră. Echipa noastră de specialiști asigură intervenții prompte și soluții durabile pentru orice tip de problemă."
        features={[
          "Intervenții prompte pentru urgențe",
          "Echipă specializată cu experiență vastă",
          "Evaluare tehnică gratuită",
          "Soluții personalizate pentru fiecare situație",
          "Garanție pentru toate lucrările executate",
        ]}
        ctaText="Programează o Evaluare"
        imageSrc="rosiori-vede.jpeg"
        imageAlt="Servicii profesionale de reparații acoperișuri"
      />

      {/* Emergency Alert */}
      <section className="bg-green-600 text-white py-4">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-lg font-semibold">
              🏠 AVEȚI NEVOIE DE REPARAȚII? Contactați-ne: +40 734 591 048 -
              Evaluare Gratuită!
            </p>
          </div>
        </div>
      </section>

      {/* Common Problems */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Servicii Specializate de Reparații
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Abordăm profesionist orice tip de deteriorare, oferind soluții
              eficiente și durabile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commonProblems.map((problem, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="flex justify-center mb-4">{problem.icon}</div>
                  <CardTitle className="text-lg">{problem.title}</CardTitle>
                  <div className="text-sm font-medium text-green-600">
                    {problem.urgency}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{problem.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Servicii Complete de Reparații
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Asigurăm intervenții profesionale pentru toate tipurile de
                probleme, cu focus pe calitate și durabilitate.
              </p>
              <div className="space-y-3">
                {emergencyServices.map((service, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="bg-green-600 text-white rounded-full p-1 mt-1">
                      <Clock className="h-4 w-4" />
                    </div>
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="/asta5555.jpeg"
                alt="Servicii profesionale de reparații acoperișuri"
                width={500}
                height={400}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Repair Types */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Soluții Personalizate
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Adaptăm serviciile noastre în funcție de complexitatea lucrării și
              cerințele specifice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {repairTypes.map((type, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-center">
                    {type.title}
                  </CardTitle>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {type.price}
                    </div>
                    <div className="text-sm text-gray-500">
                      Durată estimată: {type.timeframe}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center">
                    {type.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Procesul Nostru de Lucru
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Contact Inițial",
                desc: "Evaluare preliminară telefonică",
              },
              {
                step: "2",
                title: "Inspecție Tehnică",
                desc: "Analiză detaliată la fața locului",
              },
              {
                step: "3",
                title: "Propunere Soluție",
                desc: "Plan de intervenție personalizat",
              },
              {
                step: "4",
                title: "Implementare",
                desc: "Execuție profesională garantată",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
