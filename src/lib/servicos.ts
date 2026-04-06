import "server-only";
import { cacheLife, cacheTag } from "next/cache";

export type ServicoInstitucional = {
  slug: string;
  titulo: string;
  resumo: string;
  descricaoDetalhada: string;
  resultadosEntregues: readonly string[];
  subservicosDisponiveis: readonly {
    titulo: string;
    descricao: string;
  }[];
  imagemRepresentativa: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

const colecaoServicosInstitucionais: readonly ServicoInstitucional[] = [
  {
    slug: "gestao-de-negocios",
    titulo: "Gestao de negocios",
    resumo:
      "Area voltada para quem esta estruturando, validando ou reposicionando um negocio e precisa de mais clareza estrategica para decidir com seguranca.",
    descricaoDetalhada:
      "A frente de Gestao de Negocios da Meta Consultoria reune servicos que ajudam empresas a compreender mercado, fortalecer posicionamento e transformar objetivos em planos executaveis. A proposta e sair da intencao e chegar a uma direcao estrategica mais clara.",
    resultadosEntregues: [
      "Leitura mais precisa do mercado e do publico-alvo",
      "Definicao de prioridades estrategicas para o crescimento",
      "Maior consistencia entre marca, proposta de valor e operacao",
      "Base analitica para decisoes menos intuitivas e mais sustentaveis",
    ],
    subservicosDisponiveis: [
      {
        titulo: "Analise de mercado",
        descricao:
          "Investiga publico, concorrencia e oportunidades para validar ideias e orientar decisoes com base em dados do nicho em que a empresa atua.",
      },
      {
        titulo: "Posicionamento de marca",
        descricao:
          "Estrutura direcionamentos para fortalecer a presenca da marca, atrair o publico correto e construir autoridade de forma mais consistente no ambiente digital.",
      },
      {
        titulo: "Planejamento estrategico",
        descricao:
          "Organiza metas, prioridades e acoes a partir da analise do ambiente interno e externo da empresa, conectando visao de futuro com execucao pratica.",
      },
    ],
    imagemRepresentativa: {
      src: "/assets/servicos/gestao-de-negocios.svg",
      alt: "Ilustracao representando gestao de negocios e definicao de estrategia",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "otimizacao-de-processos",
    titulo: "Otimizacao de processos",
    resumo:
      "Indicada para empresas que precisam organizar rotinas, eliminar gargalos e transformar a operacao em uma estrutura mais previsivel e eficiente.",
    descricaoDetalhada:
      "A area de Otimizacao de Processos atende desde pequenas ate grandes empresas que desejam organizar suas operacoes e aproveitar melhor seus recursos. O foco esta em diagnosticar fluxos, corrigir desperdicios e implementar melhorias aplicaveis ao dia a dia.",
    resultadosEntregues: [
      "Reducao de gargalos e retrabalhos operacionais",
      "Melhor distribuicao de papeis, responsabilidades e fluxos",
      "Processos mais padronizados e faceis de acompanhar",
      "Mais produtividade com uso mais inteligente dos recursos disponiveis",
    ],
    subservicosDisponiveis: [
      {
        titulo: "Mapeamento de processos",
        descricao:
          "Documenta e analisa cada etapa da operacao para tornar o fluxo visivel, identificar travas e abrir caminho para padronizacao e ganho de eficiencia.",
      },
      {
        titulo: "Pesquisa de clima",
        descricao:
          "Levanta a percepcao dos colaboradores para revelar pontos de melhoria na cultura, na comunicacao e nas condicoes de trabalho.",
      },
      {
        titulo: "Estruturacao organizacional",
        descricao:
          "Reorganiza funcoes, fluxos e responsabilidades para dar mais solidez ao crescimento e melhorar a tomada de decisao interna.",
      },
      {
        titulo: "Gestao de estoque",
        descricao:
          "Revisa rotinas e controles do estoque para reduzir perdas, melhorar giro e garantir suporte mais estavel a operacao.",
      },
      {
        titulo: "Estudo de tempo",
        descricao:
          "Mede e avalia atividades para identificar desperdicios de tempo, padronizar tarefas e aumentar a performance operacional.",
      },
      {
        titulo: "Simulacao de processos",
        descricao:
          "Testa cenarios e melhorias de forma antecipada para reduzir riscos de implementacao e apoiar decisoes com mais seguranca.",
      },
    ],
    imagemRepresentativa: {
      src: "/assets/servicos/otimizacao-de-processos.svg",
      alt: "Ilustracao com fluxo operacional e etapas conectadas",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "planejamento-financeiro",
    titulo: "Planejamento financeiro",
    resumo:
      "Voltado para empresas que querem entender cenarios, proteger caixa, precificar melhor e tomar decisoes com apoio de analise financeira.",
    descricaoDetalhada:
      "A area de Planejamento Financeiro apoia a organizacao das financas, a projecao de cenarios e a definicao de estrategias mais solidas. A intencao e oferecer controle, clareza e mais seguranca para decisoes de investimento e crescimento.",
    resultadosEntregues: [
      "Visao mais clara sobre custos, receitas e retorno esperado",
      "Criterios objetivos para investir, precificar ou priorizar projetos",
      "Modelos de analise para decisoes estrategicas recorrentes",
      "Mais confianca para crescer com rentabilidade e sustentabilidade",
    ],
    subservicosDisponiveis: [
      {
        titulo: "Viabilidade economica",
        descricao:
          "Analisa custos, receitas, riscos e potencial de retorno para verificar se uma ideia ou expansao faz sentido antes do investimento.",
      },
      {
        titulo: "Precificacao de produtos",
        descricao:
          "Estrutura precos com base em custos, mercado e valor percebido para equilibrar competitividade, margem e posicionamento.",
      },
      {
        titulo: "FP&A",
        descricao:
          "Organiza projecoes, cenarios e analises de desempenho para transformar dados financeiros em decisoes estrategicas mais consistentes.",
      },
    ],
    imagemRepresentativa: {
      src: "/assets/servicos/planejamento-financeiro.svg",
      alt: "Ilustracao de planejamento financeiro com graficos e crescimento",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "construcao-e-energia",
    titulo: "Construcao e energia",
    resumo:
      "Pensada para quem vai construir, reformar, regularizar imoveis ou implantar solucoes tecnicas com mais seguranca e conformidade.",
    descricaoDetalhada:
      "Os servicos de Construcao e Energia atendem demandas ligadas a projeto, regularizacao, instalacoes e desempenho tecnico de edificacoes. A proposta e unir seguranca, economia, atendimento as normas e viabilidade de execucao.",
    resultadosEntregues: [
      "Projetos mais seguros e alinhados as normas tecnicas",
      "Maior previsibilidade de custos, etapas e documentacao",
      "Reducao de riscos ligados a obra, instalacoes e regularizacao",
      "Melhor desempenho tecnico e energetico da edificacao",
    ],
    subservicosDisponiveis: [
      {
        titulo: "Projeto arquitetonico",
        descricao:
          "Desenvolve propostas que equilibram funcionalidade, estetica, viabilidade e exigencias urbanisticas para diferentes tipos de uso.",
      },
      {
        titulo: "Calculo estrutural",
        descricao:
          "Dimensiona estruturas para garantir estabilidade, economia de materiais e conformidade com criterios tecnicos de seguranca.",
      },
      {
        titulo: "Instalacoes hidrossanitarias",
        descricao:
          "Planeja redes de agua, esgoto e drenagem para assegurar abastecimento, uso eficiente de recursos e durabilidade da construcao.",
      },
      {
        titulo: "Regularizacao de imoveis e terrenos",
        descricao:
          "Cuida da legalizacao tecnica e documental para reduzir riscos juridicos, valorizar o patrimonio e facilitar obras ou negociacoes.",
      },
      {
        titulo: "Orcamento de obras",
        descricao:
          "Estrutura uma visao de materiais, mao de obra, etapas e custos para aumentar previsibilidade e evitar surpresas financeiras.",
      },
      {
        titulo: "Vistoria tecnica",
        descricao:
          "Avalia condicoes da edificacao, identifica falhas e aponta encaminhamentos para reformas, regularizacoes ou negociacoes.",
      },
      {
        titulo: "Projeto fotovoltaico",
        descricao:
          "Dimensiona solucoes de energia solar para reduzir custos, melhorar eficiencia e apoiar metas de sustentabilidade.",
      },
      {
        titulo: "Estudo luminotecnico",
        descricao:
          "Analisa distribuicao e intensidade da luz para melhorar conforto, seguranca e uso racional de recursos nos ambientes.",
      },
      {
        titulo: "Instalacoes eletricas",
        descricao:
          "Desenvolve projetos eletricos com foco em seguranca, funcionalidade e conformidade para sistemas mais confiaveis.",
      },
    ],
    imagemRepresentativa: {
      src: "/assets/servicos/construcao-e-energia.svg",
      alt: "Ilustracao com elementos de construcao, energia e planejamento tecnico",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "desenvolvimento-de-maquinas",
    titulo: "Desenvolvimento de maquinas",
    resumo:
      "Area orientada ao desenvolvimento de produtos, pecas e equipamentos com apoio tecnico desde a concepcao ate a documentacao.",
    descricaoDetalhada:
      "A frente de Desenvolvimento de Maquinas e focada em apoiar a criacao de produtos, pecas e maquinas com base em projeto mecanico. Ela ajuda a transformar ideias em solucoes viaveis, fabricaveis e bem documentadas.",
    resultadosEntregues: [
      "Projetos mais claros para fabricacao e validacao tecnica",
      "Escolhas de materiais e solucoes mais compativeis com a aplicacao",
      "Reducao de falhas por falta de detalhamento ou documentacao",
      "Mais seguranca para evoluir de conceito para produto real",
    ],
    subservicosDisponiveis: [
      {
        titulo: "Desenho mecanico",
        descricao:
          "Produz desenhos tecnicos completos para facilitar fabricacao, comunicacao entre equipes e confiabilidade do projeto.",
      },
      {
        titulo: "Estudo de materiais",
        descricao:
          "Avalia opcoes de materiais considerando desempenho, resistencia, custo e viabilidade para a solucao proposta.",
      },
      {
        titulo: "Prototipagem e desenvolvimento de produto",
        descricao:
          "Acelera a validacao da ideia por meio de modelagem, prototipagem e refinamento tecnico antes da producao final.",
      },
      {
        titulo: "Analise estrutural",
        descricao:
          "Verifica resistencia e estabilidade do produto para reduzir riscos, otimizar recursos e elevar durabilidade.",
      },
      {
        titulo: "Manuais tecnicos",
        descricao:
          "Organiza documentacao de operacao, manutencao e pecas para aumentar seguranca, eficiencia e longevidade do equipamento.",
      },
    ],
    imagemRepresentativa: {
      src: "/assets/servicos/desenvolvimento-de-maquinas.svg",
      alt: "Ilustracao com desenho mecanico, engrenagens e documentacao tecnica",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "tecnologia",
    titulo: "Tecnologia",
    resumo:
      "Voltada para marcas que querem fortalecer presenca digital, automatizar rotinas e usar tecnologia como alavanca de crescimento.",
    descricaoDetalhada:
      "A area de Tecnologia reune solucoes digitais para presenca online, mobilidade, automacao e aquisicao organica. O objetivo e combinar desempenho tecnico, experiencia do usuario e ganho operacional em projetos digitais.",
    resultadosEntregues: [
      "Presenca digital mais forte e alinhada a estrategia da marca",
      "Solucoes tecnologicas mais uteis, escalaveis e orientadas a resultado",
      "Reducao de tarefas repetitivas com automacao aplicada",
      "Maior capacidade de atrair trafego e gerar oportunidades online",
    ],
    subservicosDisponiveis: [
      {
        titulo: "Desenvolvimento de site",
        descricao:
          "Cria sites responsivos, rapidos e coerentes com a identidade da marca, com foco em usabilidade, conversao e visibilidade organica.",
      },
      {
        titulo: "Desenvolvimento de aplicativo",
        descricao:
          "Desenvolve solucoes mobile personalizadas com atencao a usabilidade, desempenho, inovacao e escalabilidade.",
      },
      {
        titulo: "Automacao de processos",
        descricao:
          "Aplica tecnologia para reduzir tarefas repetitivas, erros e desperdicios, conectando gestao e execucao com mais agilidade.",
      },
      {
        titulo: "Otimizacao de sites (SEO)",
        descricao:
          "Estrutura acoes para ampliar trafego organico, autoridade digital e geracao de leads qualificados por mecanismos de busca.",
      },
    ],
    imagemRepresentativa: {
      src: "/assets/servicos/tecnologia.svg",
      alt: "Ilustracao com interface digital, automacao e crescimento online",
      width: 1200,
      height: 800,
    },
  },
];

export async function listarServicosInstitucionais(): Promise<readonly ServicoInstitucional[]> {
  "use cache";

  // Skill next-cache-components: o catalogo institucional muda pouco e pode
  // ser entregue por cache de longa duracao no Next 16.
  cacheLife("days");
  cacheTag("catalogo-servicos-institucionais");

  return colecaoServicosInstitucionais;
}

export async function buscarServicoInstitucionalPorSlug(
  slugDoServico: string
): Promise<ServicoInstitucional | undefined> {
  const servicosInstitucionais = await listarServicosInstitucionais();
  return servicosInstitucionais.find(
    (servicoInstitucional) => servicoInstitucional.slug === slugDoServico
  );
}
