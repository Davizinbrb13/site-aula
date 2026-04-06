import CabecalhoInstitucional from "@/components/Header";
import CartaoResumoServico from "@/components/service-card";
import RodapeInstitucional from "@/components/Footer";
import { listarServicosInstitucionais } from "@/lib/servicos";

const indicadoresDeCredibilidadeInstitucional = [
  {
    valorEmDestaque: "600+",
    descricaoDoIndicador: "Projetos realizados",
  },
  {
    valorEmDestaque: "30+",
    descricaoDoIndicador: "Anos de experiencia",
  },
  {
    valorEmDestaque: "95%",
    descricaoDoIndicador: "Satisfacao",
  },
] as const;

export default async function PaginaInicialMetaConsultoria() {
  const servicosInstitucionais = await listarServicosInstitucionais();

  return (
    <>
      <CabecalhoInstitucional />

      <main>
        <section
          id="secao-apresentacao-institucional"
          className="bg-primary py-24 text-primary-foreground"
        >
          <div className="container mx-auto px-4 lg:px-6">
            <div className="max-w-3xl space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-meta-highlight">
                Consultoria empresarial com base em estrategia e execucao
              </p>
              <h1 className="text-4xl tracking-tighter md:text-6xl">
                Estrategia, inteligencia e <span className="text-meta-highlight">proposito</span>
              </h1>
              <p className="text-xl leading-relaxed opacity-80 md:text-2xl">
                A Meta Consultoria oferece solucoes em consultoria empresarial com foco em
                Engenharia e Gestao de Negocios, impulsionando o crescimento e a eficiencia de
                empresas que querem liderar o proprio futuro.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-meta-gradient py-12">
          <div className="container mx-auto grid grid-cols-1 gap-8 px-4 md:grid-cols-3 lg:px-6">
            {indicadoresDeCredibilidadeInstitucional.map((indicadorInstitucional) => (
              <div
                key={indicadorInstitucional.descricaoDoIndicador}
                className="text-center text-white"
              >
                <p className="text-6xl font-black">{indicadorInstitucional.valorEmDestaque}</p>
                <p className="text-lg font-bold uppercase tracking-widest opacity-70">
                  {indicadorInstitucional.descricaoDoIndicador}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="secao-servicos-institucionais"
          className="container mx-auto px-4 py-20 lg:px-6"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-meta-highlight">
              Solucoes especializadas
            </p>
            <h2 className="mt-4 text-2xl tracking-widest md:text-4xl">Nossas solucoes</h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/75">
              Cada frente de atuacao ganhou uma pagina dedicada para facilitar a navegacao e
              detalhar como podemos apoiar o seu negocio.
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
        </section>
      </main>

      <RodapeInstitucional />
    </>
  );
}
