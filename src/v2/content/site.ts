export const navigation = [
  { id: "hero", label: "Início" },
  { id: "projetos", label: "Projetos" },
  { id: "lab", label: "Laboratório" },
  { id: "sobre", label: "Sobre" },
  { id: "contato", label: "Contato" },
] as const;

export const profile = {
  name: "Leonardo Landell",
  role: "Engenheiro de software",
  email: "contato@landell.studio",
  links: [
    { label: "LinkedIn", href: "https://linkedin.com", external: true },
    { label: "GitHub", href: "https://github.com", external: true },
    { label: "Download CV", href: "mailto:contato.studio?subject=Solicitação de CV", external: true },
  ],
  skills: ["Engenharia de frontend", "Engenharia de produto", "Sistemas de design", "UX/UI", "Movimento", "Desempenho"],
  timeline: [
    { period: "Agora", label: "Produtos digitais, sistemas e experiências" },
    { period: "2024—26", label: "Engenharia de frontend e produto" },
    { period: "Fundação", label: "Design, tecnologia e curiosidade" },
  ],
} as const;
