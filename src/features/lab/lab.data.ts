export const experiments = [
  {
    index: "EXP.01",
    status: "Em produção",
    title: "Refração em tempo real",
    description:
      "Material físico transparente, iluminação reduzida e geometria simples para preservar a presença visual sem pressionar o dispositivo.",
    output: "Three.js · GPU",
  },
  {
    index: "EXP.02",
    status: "Ativo",
    title: "Movimento adaptativo",
    description:
      "Animações ambientais desaceleram ou param quando a preferência por movimento reduzido está ativa, sem perder composição ou hierarquia.",
    output: "prefers-reduced-motion",
  },
  {
    index: "EXP.03",
    status: "Fundação",
    title: "Responsividade por tokens",
    description:
      "Mudanças de layout são centralizadas na LDL. Componentes recebem decisões sem repetir breakpoints ou medidas arbitrárias.",
    output: "CSS Custom Properties",
  },
] as const;
