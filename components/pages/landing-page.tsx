"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Fuel,
  MapPin,
  Route,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { landingFaqs } from "@/lib/landing-content";

const steps = [
  {
    icon: Route,
    title: "Informe o trecho",
    body: "Escolha a origem e o destino ou informe a distância manualmente.",
  },
  {
    icon: Fuel,
    title: "Ajuste os dados",
    body: "Selecione o combustível e informe o preço do litro e o consumo.",
  },
  {
    icon: Users,
    title: "Divida com o grupo",
    body: "Confira o custo total, por quilômetro e por passageiro.",
  },
];

export function LandingPage() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <section className="relative isolate overflow-hidden bg-[#f4f1e8] px-4 py-14 text-[#20262e] dark:bg-[#021a0b] dark:text-[#eef7f0] sm:px-6 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-56 left-[42%] size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(118,187,42,0.12),transparent_68%)]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div className="landing-hero-copy relative z-10 max-w-xl">
            <p className="mb-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.19em] text-primary uppercase dark:text-secondary-300">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-secondary-500"
              />
              Viagem leve. Conta clara.
            </p>
            <h1 className="font-heading text-[clamp(3rem,6.6vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.06em] text-balance">
              Calcule o custo da viagem
              <span className="mt-1 block text-primary-500 dark:text-secondary-300">
                e divida por pessoa.
              </span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg">
              Estime o gasto de combustível com a distância, o consumo do
              veículo e o preço por litro. Veja o total e quanto cada passageiro
              paga.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button
                asChild
                size="lg"
                className="min-h-12 rounded-full bg-primary px-6 text-primary-foreground shadow-[0_8px_24px_rgba(7,59,26,0.18)] hover:bg-primary-700 dark:bg-secondary-500 dark:text-primary-900 dark:hover:bg-secondary-400"
              >
                <Link href="/calcular">
                  Calcular minha viagem
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Link
                href="/historico"
                className="group inline-flex min-h-11 items-center gap-1 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-500 dark:text-secondary-300 dark:hover:text-secondary-200 sm:self-auto"
              >
                Ver histórico
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          <figure
            aria-label="Prévia ilustrativa do custo da viagem dividido entre três passageiros"
            className="landing-route-art relative mx-auto h-[430px] w-full max-w-[600px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#073b1a] text-white shadow-[0_28px_70px_rgba(7,59,26,0.2)] sm:h-[500px] lg:h-[520px]"
          >
            <svg
              aria-hidden="true"
              className="absolute inset-0 size-full"
              viewBox="0 0 640 520"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
            >
              <defs>
                <pattern
                  id="route-grid"
                  width="42"
                  height="42"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 42 0 L 0 0 0 42"
                    stroke="white"
                    strokeOpacity=".055"
                    strokeWidth="1"
                  />
                </pattern>
                <radialGradient id="route-glow" cx="0" cy="0" r="1">
                  <stop stopColor="#76bb2a" stopOpacity=".18" />
                  <stop offset="1" stopColor="#76bb2a" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path fill="url(#route-grid)" d="M0 0h640v520H0z" />
              <circle cx="480" cy="110" r="240" fill="url(#route-glow)" />
              <g
                stroke="white"
                strokeLinecap="round"
                strokeOpacity=".12"
                strokeWidth="2"
              >
                <path d="M-25 122c91 38 134-20 209 11s107 51 174 8 133-35 311 9" />
                <path d="M-32 174c74 24 126-9 183 19s108 69 189 24 163-47 322-3" />
                <path d="M-28 390c115-66 168-56 239-34s130 52 208 22 117-37 241-10" />
                <path d="M62-25c-12 104 22 131 17 197s-28 98 0 153 38 111 19 219" />
                <path d="M540-24c-40 99-2 151-19 220s-34 90-13 147 30 92 16 204" />
              </g>
              <path
                d="M66 324c69 3 83-95 165-96 74-1 90 82 164 83 61 1 77-67 180-73"
                stroke="#76bb2a"
                strokeOpacity=".18"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M66 324c69 3 83-95 165-96 74-1 90 82 164 83 61 1 77-67 180-73"
                stroke="#b5db6b"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="7 9"
              />
              <circle cx="66" cy="324" r="12" fill="#b5db6b" />
              <circle cx="66" cy="324" r="5" fill="#073b1a" />
              <circle cx="575" cy="238" r="12" fill="#f4ad78" />
              <circle cx="575" cy="238" r="5" fill="#073b1a" />
            </svg>

            <div className="absolute inset-x-6 top-6 flex items-start justify-between gap-4 sm:inset-x-8 sm:top-8">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-white/55 uppercase">
                  NaGota · viagem
                </p>
                <p className="mt-2 font-heading text-lg font-semibold tracking-tight sm:text-xl">
                  Uma rota. Todo mundo na conta.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-medium tracking-wide text-white/75 uppercase">
                <MapPin aria-hidden="true" className="size-3" />
                Exemplo
              </span>
            </div>

            <div className="absolute inset-x-6 top-[43%] flex justify-between text-[9px] font-semibold tracking-[0.16em] text-white/65 uppercase sm:inset-x-8">
              <span>Saída</span>
              <span>Chegada</span>
            </div>

            <div className="absolute inset-x-4 bottom-4 rounded-[1.4rem] border border-white/70 bg-[#fafaf7] p-5 text-[#20262e] shadow-[0_16px_40px_rgba(0,0,0,0.2)] sm:inset-x-6 sm:bottom-6 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-neutral-500 uppercase">
                  Prévia ilustrativa
                </p>
                <span className="rounded-full bg-[#eef7f0] px-2.5 py-1 text-[10px] font-semibold text-primary-700">
                  3 passageiros
                </span>
              </div>
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-neutral-500">Custo total</p>
                  <p className="mt-1 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                    R$ 76,40
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-neutral-500">Por pessoa</p>
                  <p className="mt-1 font-heading text-xl font-semibold tracking-tight text-primary-600 sm:text-2xl">
                    R$ 25,47
                  </p>
                </div>
              </div>
            </div>
          </figure>
        </div>
      </section>

      <section
        id="como-funciona"
        className="border-t border-border bg-background px-4 py-14 md:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-[11px] font-semibold tracking-[0.18em] text-primary-500 uppercase dark:text-secondary-300">
                Como funciona
              </p>
              <h2 className="font-heading text-3xl leading-tight font-semibold tracking-[-0.04em] text-foreground text-balance sm:text-4xl">
                Da rota ao rateio.
                <span className="text-primary-500 dark:text-secondary-300">
                  {" "}
                  Sem complicação.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
              Três passos para entender o custo e combinar a divisão antes de
              pegar a estrada.
            </p>
          </div>

          <ol className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {steps.map(({ icon: Icon, title, body }, index) => (
              <li
                key={title}
                className="border-t border-border pt-5 sm:pt-6"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.12em] text-muted-foreground">
                    0{index + 1}
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary/8 text-primary dark:bg-secondary/15 dark:text-secondary-300">
                    <Icon aria-hidden="true" className="size-[18px]" />
                  </span>
                </div>
                <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                  {title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="duvidas"
        className="border-t border-border bg-background px-4 py-14 md:px-6 md:py-20"
      >
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-[11px] font-semibold tracking-[0.18em] text-primary-500 uppercase dark:text-secondary-300">
            Dúvidas frequentes
          </p>
          <h2 className="mb-8 font-heading text-3xl leading-tight font-semibold tracking-[-0.04em] text-foreground text-balance sm:text-4xl">
            Entenda o cálculo antes de pegar a estrada.
          </h2>
          <div className="divide-y divide-border border-y border-border">
            {landingFaqs.map(({ question, answer }) => (
              <details key={question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-foreground marker:hidden sm:text-lg">
                  <span>{question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 shrink-0 transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
