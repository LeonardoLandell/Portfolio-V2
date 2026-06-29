import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Leonardo Landell",
  description: "Frontend Engineer • Product Engineer • Interactive Experiences",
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
