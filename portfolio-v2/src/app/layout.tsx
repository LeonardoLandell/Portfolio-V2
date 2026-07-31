import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Leonardo Landell | Frontend Product Engineer",
  description:
    "Portfólio de Leonardo Landell — product design, front-end e engenharia de interfaces interativas.",
  viewport: { width: "device-width", initialScale: 1 },
  keywords: [
    "Leonardo Landell",
    "front-end",
    "product engineer",
    "interface",
    "UX",
    "Next.js",
    "WebGL",
    "portfólio",
  ],
  authors: [{ name: "Leonardo Landell" }],
  themeColor: "#030712",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt-BR",
    title: "Leonardo Landell | Frontend Product Engineer",
    description:
      "Portfólio de Leonardo Landell — product design, front-end e engenharia de interfaces interativas.",
    siteName: "Leonardo Landell",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leonardo Landell | Frontend Product Engineer",
    description:
      "Portfólio de Leonardo Landell — product design, front-end e engenharia de interfaces interativas.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
