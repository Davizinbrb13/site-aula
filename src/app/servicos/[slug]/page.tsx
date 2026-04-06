import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import CabecalhoInstitucional from "@/components/Header";
import RodapeInstitucional from "@/components/Footer";
import {
  buscarServicoInstitucionalPorSlug,
  listarServicosInstitucionais,
} from "@/lib/servicos";

type PropriedadesPaginaServico = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const servicosInstitucionais = await listarServicosInstitucionais();

  return servicosInstitucionais.map((servicoInstitucional) => ({
    slug: servicoInstitucional.slug,
  }));
}

export async function generateMetadata({
  params,
}: PropriedadesPaginaServico): Promise<Metadata> {
  const { slug: slugDoServico } = await params;
  const servicoInstitucional = await buscarServicoInstitucionalPorSlug(slugDoServico);

  if (!servicoInstitucional) {
    return {
      title: "Servico nao encontrado | Meta Consultoria",
    };
  }

  return {
    title: `${servicoInstitucional.titulo} | Meta Consultoria`,
    description: servicoInstitucional.descricaoDetalhada,
    alternates: {
      canonical: `https://metaconsultoria.com.br/servicos/${servicoInstitucional.slug}`,
    },
  };
}

export default async function PaginaDetalheServicoInstitucional({
  params,
}: PropriedadesPaginaServico) {
  const { slug: slugDoServico } = await params;
  const servicoInstitucional = await buscarServicoInstitucionalPorSlug(slugDoServico);

  if (!servicoInstitucional) {
    notFound();
  }

  return (
    <>
      <CabecalhoInstitucional />

      <main>
        <section className="bg-primary py-24 text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="max-w-3xl space-y-6">
              <h1 className="text-4xl tracking-tighter md:text-6xl">
                {servicoInstitucional.titulo}
              </h1>
              <p className="text-xl leading-relaxed opacity-80 md:text-2xl">
                {servicoInstitucional.descricaoDetalhada}
              </p>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <div className="space-y-8">
              <article className="rounded-3xl border border-border bg-card p-8 shadow-sm">
                <h2 className="text-lg tracking-[0.2em] text-primary">O que entregamos</h2>
                <ul className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
                  {servicoInstitucional.resultadosEntregues.map((resultadoEntregue) => (
                    <li key={resultadoEntregue} className="flex gap-3">
                      <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-meta-highlight" />
                      <span>{resultadoEntregue}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-3xl border border-border bg-card p-8 shadow-sm">
                <h2 className="text-lg tracking-[0.2em] text-primary">Frentes desta area</h2>
                <p className="mt-4 text-sm leading-relaxed text-foreground/70">
                  Abaixo estao as solucoes tecnicas que compoem esta especialidade.
                </p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {servicoInstitucional.subservicosDisponiveis.map((subservicoDisponivel) => (
                    <article
                      key={subservicoDisponivel.titulo}
                      className="rounded-2xl border border-border bg-muted p-5"
                    >
                      <h3 className="text-sm tracking-[0.15em] text-primary">
                        {subservicoDisponivel.titulo}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {subservicoDisponivel.descricao}
                      </p>
                    </article>
                  ))}
                </div>
              </article>

            </div>

            <div className="space-y-8">
              <div className="overflow-hidden rounded-[2rem] border border-border bg-card p-3 shadow-xl">
                <Image
                  src={servicoInstitucional.imagemRepresentativa.src}
                  alt={servicoInstitucional.imagemRepresentativa.alt}
                  width={servicoInstitucional.imagemRepresentativa.width}
                  height={servicoInstitucional.imagemRepresentativa.height}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full rounded-[1.5rem]"
                />
              </div>

              <article className="rounded-3xl border border-border bg-card p-8 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-meta-highlight">
                  Apoio consultivo
                </p>
                <h2 className="mt-4 text-2xl tracking-tight text-primary">
                  Planejamento com execucao acompanhada
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Nossa equipe combina diagnostico tecnico, priorizacao e acompanhamento de
                  implementacao para transformar estrategia em acao consistente.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <RodapeInstitucional />
    </>
  );
}
