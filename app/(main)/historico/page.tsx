import type { Metadata } from "next";
import { HistoryPage } from "@/components/pages/history-page";

export const metadata: Metadata = {
  title: "Histórico de viagens | NaGota",
  description:
    "Consulte o histórico de cálculos de custo de viagem salvo no seu navegador.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function HistoricoPage() {
  return <HistoryPage />;
}
