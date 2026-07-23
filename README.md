# Landell Studio

Versão 1.0 do portfólio Landell Studio, construída sobre a Landell Design Language (LDL). A aplicação organiza conteúdo, interface, movimento e experiência 3D como partes de um único sistema tipado e orientado por tokens.

## Fundamentos

- Next.js 16 com App Router, React 19 e TypeScript estrito.
- CSS Modules e Design Tokens para todas as decisões visuais.
- Satoshi para display, Inter para interface e JetBrains Mono para conteúdo técnico.
- React Three Fiber e Drei para o Prism, carregado sob demanda.
- Componentes acessíveis, responsivos e compatíveis com `prefers-reduced-motion`.

## Arquitetura

```text
src/
├── app/                  # composição, metadata e arquivos especiais do Next.js
├── components/
│   ├── brand/            # assinatura visual compartilhada
│   ├── motion/           # primitivas de movimento LDL
│   ├── sections/         # padrões editoriais compartilhados
│   └── ui/               # Core UI tipada
├── config/               # configuração pública do produto
├── features/             # navegação, hero, seções e rodapé
├── hooks/                # comportamento reutilizável
├── lib/                  # utilitários de infraestrutura
└── styles/
    ├── globals/          # reset, base e utilidades globais
    └── tokens/           # única fonte de verdade visual da LDL
```

Os componentes não definem cores, espaçamentos, tipografia, raios, sombras, camadas, breakpoints ou parâmetros de movimento diretamente. Essas decisões pertencem aos tokens em `src/styles/tokens`.

## Desenvolvimento

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

A aplicação fica disponível em `http://localhost:3000`.

## Configuração

Copie `.env.example` para `.env.local` quando o endereço canônico for diferente do padrão:

```bash
NEXT_PUBLIC_SITE_URL=https://landell.studio
```

Essa variável alimenta metadata, URL canônica, Open Graph, JSON-LD, `robots.txt` e `sitemap.xml`.

## Verificação de produção

```bash
npm run type-check
npm run lint
npm run build
npm audit
```

O Prism preserva uma representação visual estática antes do carregamento do WebGL e quando movimento reduzido está ativo. A experiência principal permanece legível e navegável sem depender da camada 3D.

A Satoshi é distribuída pelo Fontshare sob os termos incluídos em `src/app/fonts/FFL.txt`.
