export const siteConfig = {
  name: "Landell Studio",
  version: "1.0",
  title: "Landell Studio — Engenharia de produto e interface",
  headline: "Clareza para produtos que precisam evoluir.",
  description:
    "Interfaces e produtos digitais construídos com clareza, desempenho e atenção à experiência humana.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://landell.studio").replace(
    /\/$/,
    "",
  ),
  email: "contato@landell.studio",
} as const;
