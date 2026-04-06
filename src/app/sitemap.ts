import { MetadataRoute } from "next";
import { listarServicosInstitucionais } from "@/lib/servicos";

export default async function gerarMapaDoSite(): Promise<MetadataRoute.Sitemap> {
  const servicosInstitucionais = await listarServicosInstitucionais();
  const dataDeAtualizacaoDoMapa = new Date();

  return [
    {
      url: "https://metaconsultoria.com.br",
      lastModified: dataDeAtualizacaoDoMapa,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://metaconsultoria.com.br/servicos",
      lastModified: dataDeAtualizacaoDoMapa,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...servicosInstitucionais.map((servicoInstitucional) => ({
      url: `https://metaconsultoria.com.br/servicos/${servicoInstitucional.slug}`,
      lastModified: dataDeAtualizacaoDoMapa,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
