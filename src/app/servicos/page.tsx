import type { Metadata } from "next";
import Link from "next/link";
import CabecalhoInstitucional from "@/components/Header";
import RodapeInstitucional from "@/components/Footer";
import CartaoResumoServico from "@/components/service-card";
import { Button } from "@/components/ui/button";
import { listarServicosInstitucionais } from "@/lib/servicos";

export const metadata: Metadata = {
  title: "Servicos | Meta Consultoria",
  description:
    "Conheca todas as frentes de atuacao da Meta Consultoria em gestao, processos, financas, construcao, maquinas e tecnologia.",
  alternates: {
    canonical: "https://metaconsultoria.com.br/servicos",
  },
};

export default async function PaginaServicosMetaConsultoria() {
  const servicosInstitucionais = await listarServicosInstitucionais();
  const totalDeFrentes = servicosInstitucionais.length;
  const totalDeSubservicos = servicosInstitucionais.reduce(
    (totalAtual, servicoInstitucional) =>
      totalAtual + servicoInstitucional.subservicosDisponiveis.length,
    0
  );

  const indicadoresDeAmplitude = [
    {
      valorEmDestaque: `${totalDeFrentes}`,
      descricaoDoIndicador: "Frentes de consultoria",
    },
    {
      valorEmDestaque: `${totalDeSubservicos}+`,
      descricaoDoIndicador: "Solucoes especializadas",
    },
    {
      valorEmDestaque: "1:1",
      descricaoDoIndicador: "Acompanhamento proximo",
    },
  ] as const;

  return (
    <>
      <CabecalhoInstitucional />

      <main>
        <section className="bg-primary py-24 text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="max-w-3xl space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-meta-highlight">
                Solucoes para crescimento estruturado
              </p>
              <h1 className="text-4xl tracking-tighter md:text-6xl">
                Servicos com foco em <span className="text-meta-highlight">resultado real</span>
              </h1>
              <p className="text-xl leading-relaxed opacity-80 md:text-2xl">
                Reunimos frentes tecnicas e estrategicas para apoiar cada etapa do seu negocio,
                do planejamento a execucao, com clareza de prioridades e impacto pratico.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-meta-gradient py-12">
          <div className="container mx-auto grid grid-cols-1 gap-8 px-4 md:grid-cols-3 lg:px-6">
            {indicadoresDeAmplitude.map((indicadorDeAmplitude) => (
              <div key={indicadorDeAmplitude.descricaoDoIndicador} className="text-center text-white">
                <p className="text-6xl font-black">{indicadorDeAmplitude.valorEmDestaque}</p>
                <p className="text-lg font-bold uppercase tracking-widest opacity-70">
                  {indicadorDeAmplitude.descricaoDoIndicador}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 py-20 lg:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-meta-highlight">
              Catalogo completo
            </p>
            <h2 className="mt-4 text-2xl tracking-widest md:text-4xl">Escolha sua frente de apoio</h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/75">
              Cada area possui uma pagina detalhada com escopo, entregaveis e principais
              subservicos para orientar sua decisao.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {servicosInstitucionais.map((servicoInstitucional) => (
              <CartaoResumoServico
                key={servicoInstitucional.slug}
                tituloDoServico={servicoInstitucional.titulo}
                resumoDoServico={servicoInstitucional.resumo}
                rotaDeDetalhes={`/servicos/${servicoInstitucional.slug}`}
              />
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/#secao-contato-institucional">Falar com a Meta</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-meta-highlight text-primary hover:bg-meta-highlight/10"
            >
              <Link href="/">Voltar para a Home</Link>
            </Button>
          </div>
        </section>
      </main>

      <RodapeInstitucional />
    </>
  );
}
