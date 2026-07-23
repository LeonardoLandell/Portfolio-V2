export const navigationItems = [
  { id: "inicio", label: "Início" },
  { id: "projetos", label: "Projetos" },
  { id: "laboratorio", label: "Laboratório" },
  { id: "historia", label: "Minha história" },
  { id: "contato", label: "Contato" },
] as const;

export type NavigationSectionId = (typeof navigationItems)[number]["id"];
