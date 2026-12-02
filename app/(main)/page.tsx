import type { Metadata } from "next";
import { LandingPage } from "@/components/pages/landing-page";
import { landingFaqs } from "@/lib/landing-content";

export const metadata: Metadata = {
  title: "Calculadora de custo de viagem e combustível | NaGota",
  description:
    "Calcule quanto sua viagem vai gastar de combustível e divida o valor por passageiro. Informe a rota ou a distância, o consumo do veículo e o preço por litro.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Calculadora de custo de viagem e combustível | NaGota",
    description:
      "Estime o gasto de combustível da viagem e descubra quanto cada passageiro paga.",
    url: "/",
    siteName: "NaGota",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/brand/logo-full-512.png",
        alt: "NaGota — calculadora de custo de viagem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calculadora de custo de viagem e combustível | NaGota",
    description:
      "Estime o gasto de combustível da viagem e descubra quanto cada passageiro paga.",
    images: ["/brand/logo-full-512.png"],
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "NaGota",
        url: "https://na-gota.vercel.app/",
        inLanguage: "pt-BR",
      },
      {
        "@type": "WebApplication",
        name: "NaGota",
        url: "https://na-gota.vercel.app/",
        description:
          "Calculadora online que estima o custo de combustível da viagem e divide o valor por passageiro.",
        applicationCategory: "TravelApplication",
        operatingSystem: "Any",
        inLanguage: "pt-BR",
        featureList: [
          "Calcular a distância da rota ou informar os quilômetros manualmente",
          "Estimar o gasto de combustível pelo consumo médio e preço por litro",
          "Dividir o custo estimado entre os passageiros",
          "Consultar o histórico de cálculos no navegador",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: landingFaqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <LandingPage />
    </>
  );
}
