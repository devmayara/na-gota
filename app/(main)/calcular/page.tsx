import type { Metadata } from "next";
import { CalculatePage } from "@/components/pages/calculate-page";

export const metadata: Metadata = {
  title: "Calcular custo de viagem | NaGota",
  description:
    "Use a calculadora de viagem do NaGota para estimar o gasto de combustível e dividir o custo por passageiro.",
  alternates: {
    canonical: "/calcular",
  },
};

export default function CalcularRoutePage() {
  return <CalculatePage />;
}
