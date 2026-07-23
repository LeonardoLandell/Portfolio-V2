    # Auditoria Fase 0 — Estado Atual do Repositório

    Data: 19/07/2026
    Projeto: Leonardo Landell Portfolio
    Stack: Next.js 16.2.6 + React 19.2.4 + TypeScript Strict

    ---

    ## 1. Estrutura Geral

    ### Rotas ativas

    - `/(PORTIFOLIO)/page.tsx` → renderiza `PortfolioHome` (v2)
    - `/(PORTIFOLIO)/projects/[slug]/page.tsx` → rota de case study
    - `/dashboard/*` → CMS admin com autenticação

    ### Duas arquiteturas coexistem

    **`src/features/` + `src/components/` (modular, stalled)**

    - Components organizados por domínio: navigation, projects, lab, about, contact, footer
    - UI primitives: Button, Container, Grid, Heading, Section, Stack, Surface, Text, Badge
    - Motion: Reveal, ScrollProgress
    - Tokens centralizados em `src/styles/tokens/`

    **`src/v2/` (monolítico, ATIVO — o que renderiza o site)**

    - `PortfolioHome.tsx` — componente server que orquestra tudo
    - `StudioMotion.tsx` — motion engine custom via RAF + IntersectionObserver
    - `CinematicCanvas.tsx` — partículas canvas
    - `SmoothScroll.tsx` — smooth scroll wrapper
    - `ProjectCard.tsx` — card de projeto
    - CSS Module único com ~73 linhas de estilos complexos

    ---

    ## 2. O Que Já Funciona (Preservar)

    ### Infraestrutura

    - [x] Next.js App Router configurado e rodando
    - [x] TypeScript strict mode
    - [x] ESLint configurado
    - [x] PostCSS configurado
    - [x] CSS Token system: colors, typography, spacing, layout, radius, shadows, z-index, animation, breakpoints
    - [x] Fontes: Satoshi (variable, preload), Inter (preload), JetBrains Mono (lazy)
    - [x] Container system com `width: min(100% - 2rem, 88rem)`
    - [x] Metadata, Viewport, OpenGraph, Twitter Cards, robots, sitemap
    - [x] Error boundary e not-found page

    ### CMS

    - [x] File-based JSON persistence em `content/cms.json`
    - [x] Tipos: Project, Case, Lab (CmsProject, CmsCase, CmsLab)
    - [x] Repository pattern (JsonContentRepository)
    - [x] Admin dashboard com CRUD e autenticação
    - [x] Rotas: /dashboard, /dashboard/projects, /dashboard/cases, /dashboard/lab

    ### Acessibilidade

    - [x] Skip link visível ao foco
    - [x] `prefers-reduced-motion` detectado e respeitado
    - [x] Aria labels na navegação principal
    - [x] `aria-hidden="true"` em elementos decorativos
    - [x] `alt` text em imagens
    - [x] Roles semânticas em ícones

    ### Performance

    - [x] `next/font` com `display: swap`
    - [x] Imagens com `next/image`
    - [x] `preload: true` nas fontes críticas

    ### Motion (Vanilla JS — será migrado)

    - [x] Sistema de revelação por scroll (IntersectionObserver)
    - [x] Parallax por camadas no Hero
    - [x] Partículas via Canvas (emite partículas por seção)
    - [x] Transições de cena entre capítulos
    - [x] Cursor customizado com labels contextuais
    - [x] Botões magnéticos
    - [x] Progress bar de scroll
    - [x] Film grain overlay

    ---

    ## 3. Gaps vs Especificação (5 Volumes)

    ### Críticos — Fase 1

    | Item                      | Especificação                                                     | Estado Atual                                                             |
    | ------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------ |
    | Background único contínuo | Pintura digital vertical única, progressão cromática atmosférica  | Gradientes independentes por seção                                       |
    | Hero split layout         | Esquerda: editorial + CTAs + stack / Direita: workspace + skyline | Apenas texto com marquee animado. Sem cenário.                           |
    | Conteúdo PT-BR            | Primary language, copy editorial-técnico                          | Inglês (EN)                                                              |
    | Tokens de cor             | Ink/Mist + atmosféricos + semânticos                              | Paleta própria (bg-deep, bg-purple, neon-pink...) sem naming padronizado |
    | Glass surface system      | 3 níveis (soft/medium/strong) com backdrop-filter                 | Ausente                                                                  |
    | Tipografia                | Display (grotesca), Body (sans), Mono (labels)                    | Satoshi, Inter, JB Mono — compatível, precisa calibrar escala            |

    ### Motion — Fase 2

    | Item                 | Especificação                                 | Estado Atual                                   |
    | -------------------- | --------------------------------------------- | ---------------------------------------------- |
    | GSAP + ScrollTrigger | Timelines complexas, scroll-linked animations | Não instalado                                  |
    | Framer Motion        | Microinterações, presença, layout             | Não instalado                                  |
    | Lenis                | Smooth scroll progressivo                     | Não instalado (wrapper custom presente)        |
    | Load transition      | <2s, não bloqueia LCP                         | Intro animation existe, mas bloqueia interação |
    | Surprise animations  | 4-8 momentos variados                         | Ausente                                        |
    | View Transitions API | Conexão card → case                           | Não implementada                               |

    ### Conteúdo — Fase 3

    | Item                                     | Especificação                                             | Estado Atual                                      |
    | ---------------------------------------- | --------------------------------------------------------- | ------------------------------------------------- |
    | Projetos (CuraFlow, Lumos, Maison Noire) | Cards com thumbnail, vídeo hover, metadados, stack, papel | Array vazio (`projects: readonly Project[] = []`) |
    | Lab (SessionCare + experimentos)         | Cards técnicos com versão, status, progresso              | Array vazio (LabEntry vazio)                      |
    | About                                    | Manifesto, retrato, timeline, competências, filosofia     | Seção presente em EN, sem conteúdo PT-BR          |
    | Contact                                  | Disponibilidade, modalidades, email, LinkedIn, GitHub     | Placeholder (linkedin.com, github.com genéricos)  |

    ### SEO & i18n — Fase 4

    | Item              | Especificação                 | Estado Atual                  |
    | ----------------- | ----------------------------- | ----------------------------- |
    | Rotas localizadas | `/pt-br/...`, `/en/...`       | Não implementado              |
    | hreflang          | Alternates por idioma         | Ausente                       |
    | JSON-LD           | Person, WebSite, CreativeWork | Parcial (só Person implícito) |
    | Structured data   | BreadcrumbList nos cases      | Ausente                       |

    ### Testes & QA — Fase 5

    | Item                 | Especificação                                     | Estado Atual |
    | -------------------- | ------------------------------------------------- | ------------ |
    | Testes unitários     | Schemas, componentes críticos                     | Ausente      |
    | Testes de integração | Cards, menu, formulários                          | Ausente      |
    | Testes E2E           | Navegação completa                                | Ausente      |
    | Visual regression    | Capturas por breakpoint                           | Ausente      |
    | CI/CD                | Pipeline lint → typecheck → test → build → deploy | Ausente      |

    ---

    ## 4. Dívida Técnica Identificada

    1. **Duas implementações concorrentes**: `src/features/` (modular, stalled) e `src/v2/` (monolítico, ativo) — geram confusão de arquivos
    2. **CSS Module de 73 linhas**: `Home.module.css` contém todo o estilo do site inline, difícil de manter
    3. **Motion engine custom sem bibliotecas**: `StudioMotion.tsx` faz tudo manualmente (RAF + observers) — sem GSAP/Framer para animações complexas
    4. **Links sociais placeholder**: linkedin.com e github.com sem conta real
    5. **Background por seção**: Cada seção tem gradiente radial próprio, quebrando a narrativa contínua
    6. **Conteúdo vazio**: `projects.ts` e `lab.ts` exportam arrays vazios
    7. **Sem testes**: Nenhum teste configurado
    8. **Fontes conflitantes**: Satoshi + Inter + JetBrains Mono (3 famílias) — a especificação pede no máximo 3
    9. **Brand colors hardcoded**: Paleta definida inline no CSS Module, não via tokens

    ---

    ## 5. Plano de Migração

    ### O que será PRESERVADO (intocado)

    - `src/app/layout.tsx` — estrutura de layout, metadata, fonts
    - `src/app/error.tsx`, `not-found.tsx` — páginas de erro
    - `src/app/robots.ts`, `sitemap.ts`, `opengraph-image.tsx`, `twitter-image.tsx`, `icon.tsx`
    - `src/config/site.ts` — configuração do site
    - `src/cms/` — backend CMS (repository, service, auth, types)
    - `src/app/dashboard/` — admin dashboard
    - `src/styles/tokens/` — sistema de tokens (será expandido)
    - `src/hooks/useReducedMotion.ts`
    - `src/lib/seo.ts`, `css-tokens.ts`, `metadata-images.tsx`
    - `content/cms.json` — dados persistidos
    - Assets em `public/` (imagens, vídeos)

    ### O que será MIGRADO para a nova arquitetura

    - `src/v2/features/home/` → será refatorado para a nova estrutura modular
    - `src/v2/content/` → conteúdo tipado será expandido com dados reais
    - `src/v2/components/` → componentes reutilizáveis serão integrados

    ### O que será SUBSTITUÍDO

    - `src/v2/features/home/StudioMotion.tsx` → GSAP + ScrollTrigger + Framer Motion
    - `src/v2/features/home/CinematicCanvas.tsx` → WebGL/Three.js com fallback
    - `src/v2/features/home/SmoothScroll.tsx` → Lenis
    - Backgrounds por seção → background contínuo único

    ### O que será CRIADO

    - `src/app/[locale]/` — routing internacionalizado
    - `src/content/` — MDX ou CMS tipado para projects/lab
    - `src/tests/` — test suite
    - `src/styles/background/` — background contínuo
    - `src/motion/` — motion tokens e componentes base

    ---

    ## 6. Prioridade de Implementação (por Fase)

    **Fase 0** ← [ATUAL] Auditoria concluída ✅
    **Fase 1** — Fundação: Tokens expandidos, Fontes calibradas, Background contínuo inicial, Glass surfaces, Container + Grid, Acessibilidade base
    **Fase 2** — Navegação + Hero: Header, Mobile menu, Hero split layout, Load transition, Parallax, CTAs
    **Fase 3** — Projetos + Lab: Schemas, Dados reais, Cards, Hover video, Case routes, Prefetch
    **Fase 4** — Sobre + Contato: Manifesto PT-BR, Timeline, Retrato, Skills, Contato, Footer
    **Fase 5** — Motion Avançado: Conexões entre seções, Surprise animations, Iluminação dinâmica
    **Fase 6** — SEO + i18n + Performance: PT-BR completo, EN preparado, Metadata, JSON-LD, Testes
    **Fase 7** — QA Final: Matriz de dispositivos, Browsers, Teclado, Leitores assistivos, Pixel Perfect
