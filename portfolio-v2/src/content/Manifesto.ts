import type { IconName } from "../components/LucidIcon";

type PrincipleContent = {
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
  icon: IconName;
};

export const manifestoContent = {
  quote:
    "A tecnologia mais avançada deve parecer invisível para quem a usa, manifestando-se apenas como encantamento e pura utilidade.",

  aboutMe: {
    title: "Quem Sou",
    paragraphs: [
      "Sou Leonardo Landell, um engenheiro híbrido que opera na intersecção crucial entre Engenharia de Software, Product Thinking e UI/UX Design. Minha obsessão é construir produtos digitais que não apenas resolvem problemas de negócios reais com excelência técnica, mas que também despertam emoções através de um acabamento estético sofisticado.",
      "Com profunda experiência em arquiteturas reativas, modelagem de estado complexo e computação gráfica de alto desempenho para a web, vejo o navegador como uma tela infinita para expressar criatividade e rigor técnico. Não me considero apenas um programador, mas um arquiteto de experiências interativas.",
      "Acredito que o código limpo, a performance de carregamento excepcional e a acessibilidade não são bônus, mas obrigações éticas de um bom engenheiro de produto.",
    ],
  },

  philosophy: {
    title: "Como Penso",
    paragraphs: [
      "Para mim, um grande software é fruto de um refinamento contínuo, onde o design e a engenharia conversam em perfeita harmonia. Eu desenho as interfaces que programo, e programo pensando nas restrições físicas e elásticas do design.",
      "Rejeito o clichê das caixas cinzas e dos templates pré-prontos. Cada projeto merece uma identidade única, construída sobre grid proporcional, tipografia autoritária e motion design que guia e delicia o usuário.",
    ],
  },

  principles: [
    {
      title: "Visão de Produto",
      subtitle: "Product Thinking",
      description:
        "Entender profundamente o 'porquê' antes do 'como'. Alinho cada recurso técnico às metas de retenção, aquisição e satisfação do cliente, garantindo que o software construído gere valor comercial tangível.",
      gradient: "from-cyan-400 to-blue-500",
      icon: "Briefcase",
    },
    {
      title: "UX/UI Cirúrgico",
      subtitle: "Interação e Estética",
      description:
        "A engenharia refinada falha se a interface causar atrito cognitivo. Crio designs baseados em ritmo, espaçamento intencional e hierarquia tipográfica contrastante para prender a atenção com elegância.",
      gradient: "from-violet-500 to-magenta-500",
      icon: "PenTool",
    },
    {
      title: "Engenharia de Elite",
      subtitle: "Código como Artesanato",
      description:
        "Modularidade rigorosa, tipagem estrita com TypeScript e gerenciamento de estado previsível. Escrevo códigos autossuficientes e fáceis de depurar, garantindo manutenibilidade a longo prazo.",
      gradient: "from-blue-600 to-cyan-400",
      icon: "Cpu",
    },
    {
      title: "Performance Absoluta",
      subtitle: "Foco no Tempo de Resposta",
      description:
        "A velocidade é o recurso UX mais importante de um produto. Otimizo bundles de arquivos, renderizações na GPU, orquestro lazy loading e faço profiling de quadros para entregar 60 FPS consistentes.",
      gradient: "from-magenta-500 to-amber-500",
      icon: "Gauge",
    },
    {
      title: "Escalabilidade Robusta",
      subtitle: "Arquitetura Futura",
      description:
        "Modelagem de dados flexível e padrões de design extensíveis. Preparo o software para crescer horizontalmente, suportando milhares de requisições simultâneas e equipes de desenvolvimento paralelas.",
      gradient: "from-amber-400 to-red-500",
      icon: "Layers",
    },
  ] satisfies PrincipleContent[],

  processes: [
    {
      step: "01",
      name: "Descoberta",
      desc: "Mergulho de cabeça no ecossistema do cliente e do usuário final. Entendo a raiz do problema, analiso competidores e defino o escopo funcional mínimo viável.",
    },
    {
      step: "02",
      name: "Estratégia",
      desc: "Desenho da arquitetura técnica inicial, escolha fundamentada da stack tecnológica, modelagem do fluxo de dados e definição de métricas chaves de sucesso.",
    },
    {
      step: "03",
      name: "Design Imersivo",
      desc: "Prototipagem de alta fidelidade focada em ritmo tipográfico, paleta de cores atmosférica e definição preliminar das dinâmicas elásticas de movimento.",
    },
    {
      step: "04",
      name: "Construção Ágil",
      desc: "Codificação do software sob padrões estritos de tipagem, componentização extensível, testes de estresse e polimento incremental contínuo.",
    },
    {
      step: "05",
      name: "Evolução",
      desc: "Análise contínua das métricas de telemetria reais, refatorações oportunas de infraestrutura e otimizações adicionais na experiência final do produto.",
    },
  ],
};
export default manifestoContent;
