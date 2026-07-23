import { Project, ManifestoParagraph, ContactLink } from "./types";

export const projects: Project[] = [
  {
    id: "curaflow",
    title: "Curaflow",
    category: "Product Design & Front-End Engineering",
    description:
      "A digital health interface transforming clinical workflows. Merging clinical precision with fluid, calm, and reassuring interface systems.",
    tags: [
      "Product Strategy",
      "React",
      "TypeScript",
      "System Architecture",
      "UX/UI",
    ],
    year: "2025",
    color: "#5B5BFF",
    accentColor: "#EAEAFF",
    caseContent: {
      heroText:
        "Redefining clinical productivity through empathetic engineering.",
      overview:
        "Curaflow was conceived to address a critical challenge in modern healthcare: administrative fatigue. By building a high-performance workspace interface, we reduced patient data entry times while creating an atmosphere of focus and calm for clinicians.",
      role: "Lead Product Engineer & Interaction Designer",
      challenge:
        "Medical software is notoriously cluttered, slow, and stressful to use. Our challenge was to take complex medical records, real-time patient telemetry, and scheduling schedules, and synthesize them into a modular, responsive single-screen workspace that loads in under 200ms and requires zero training.",
      solution:
        "We designed a spatial grid layout that dynamically adapts to the clinician's active task. We integrated a fast local database caching layer, instant text command shortcuts, and subtle micro-interactions that validate input without flashing aggressive red errors. The result was a design that felt like an extension of the clinician's thoughts.",
      technologies: [
        "React 19",
        "TypeScript",
        "IndexedDB",
        "Custom Math Physics Engine",
        "Canvas 2D",
      ],
      metrics: [
        "42% Reduction in average session time",
        "180ms Interaction latency ceiling",
        "98.4% Clinician satisfaction score",
      ],
    },
  },
  {
    id: "forecast-os",
    title: "ForecastOS",
    category: "Creative Technology & Software Engineering",
    description:
      "An advanced planetary climate simulator and forecasting platform. Running complex physics equations and grid mathematics directly in the browser.",
    tags: [
      "WebGL",
      "Three.js",
      "Mathematical Models",
      "UI Design",
      "High-Performance CSS",
    ],
    year: "2025",
    color: "#00D4FF",
    accentColor: "#E0FAFF",
    caseContent: {
      heroText:
        "Visualizing planetary climate dynamics through math and pixels.",
      overview:
        "ForecastOS is an open-source research initiative that makes complex atmospheric fluid dynamics accessible to the public. Using browser-based shader computations, researchers can simulate climate feedback loops in real time.",
      role: "Creative Technologist & WebGL Engineer",
      challenge:
        "Rendering millions of climate vectors (wind vectors, thermal gradients, precipitation density) in real time on mobile devices without melting the battery or dropping below 60 frames per second.",
      solution:
        "We developed a custom GPGPU (General-Purpose Computing on GPUs) pipeline in Three.js and custom GLSL fragment shaders. The weather simulation is processed as an image texture, and particle fields are animated on the GPU. The interface overlays this simulation with high-contrast, Swiss-inspired typography that ensures absolute legibility of scientific data.",
      technologies: [
        "Three.js",
        "GLSL Shaders",
        "Web Audio API",
        "Svelte/Vite",
        "Mathematical Simulations",
      ],
      metrics: [
        "1.2 Million particles rendered at 60 FPS",
        "Real-time interactive fluid solvers",
        "Zero battery thermal throttling in mobile tests",
      ],
    },
  },
  {
    id: "project-os",
    title: "Project OS",
    category: "UX/UI Design & Front-End Engineering",
    description:
      "A minimalist spatial desktop ecosystem. Redefining human-computer interfaces with physics-based windows, gestural physics, and canvas-based multitasking.",
    tags: [
      "Human-Computer Interaction",
      "Physics Solvers",
      "Framer Motion",
      "React Context",
      "Aesthetics",
    ],
    year: "2024",
    color: "#FF6B4A",
    accentColor: "#FFEBE5",
    caseContent: {
      heroText: "Reimagining our daily relationship with computing screens.",
      overview:
        "Project OS is a speculative design exploration that turns the static, traditional folder-file desktop into an organic, liquid canvas. It explores tactile UI components that respond to cursor speed, gesture vectors, and custom physical spring boundaries.",
      role: "Lead HCI Researcher & Front-End Architect",
      challenge:
        "Modern operating systems feel rigid. Files are locked in grid lists, and windows move as stiff boxes. We asked: What if files behaved like physical elements? What if they had mass, inertia, and gravities that allowed organic sorting?",
      solution:
        "Built a fully browser-native desktop interface with a custom spring-physics layout solver. Windows can be flung across the screen with natural deceleration. Icons clump together based on usage frequency (simulating a natural 'gravity' of relevance). It proves that utility and emotional design can coexist harmoniously.",
      technologies: [
        "React 19",
        "Framer Motion API",
        "Web API Gestures",
        "Custom Spring Solvers",
        "Local Storage Ecosystem",
      ],
      metrics: [
        "Fully functional in-browser sandboxed applet",
        "Physics solved purely in requestAnimationFrame loops",
        "Selected for prominent interactive design showcases",
      ],
    },
  },
  {
    id: "maison-noire",
    title: "Maison Noire",
    category: "Art Direction & Creative Front-End",
    description:
      "Cinematic, interactive e-commerce platform for an avant-garde fashion house. A seamless blend of high-contrast editorial photography and immersive interactive physics.",
    tags: [
      "Art Direction",
      "Immersive Commerce",
      "Image Distortion Shaders",
      "Page Transitions",
      "Typography",
    ],
    year: "2024",
    color: "#111111",
    accentColor: "#F6F4EF",
    caseContent: {
      heroText: "An digital runway where couture meets WebGL interaction.",
      overview:
        "Maison Noire requested a commerce experience that felt like visiting a physical high-fashion gallery in Paris. Instead of boring square product grids, products are discovered through an interactive runway grid with fluid visual distortions on hover.",
      role: "Design Director & Interactive Engineer",
      challenge:
        "Commerce platforms usually compromise design for performance and SEO. We had to create a deeply immersive, visually heavy experience that maintains flawless accessibility, instant pages loading, and simple checkout checkout flows.",
      solution:
        "We engineered an editorial grid that uses custom image distortion shaders when items are hovered, giving a tactile fabric-rippling effect. Page transitions are completely custom: clicking an item morphs the thumbnail into the full detail-page layout smoothly, preserving spatial orientation. The checkout is integrated as a seamless sliding sheet.",
      technologies: [
        "React",
        "Custom WebGL Distortions",
        "CSS Variables Architecture",
        "Instrument Serif Typography",
        "SEO Optimization Engine",
      ],
      metrics: [
        "180% Increase in customer digital dwell time",
        "85% Lighthouse performance score on visual-heavy pages",
        "Recipient of three major digital design accolades",
      ],
    },
  },
];

export const manifestoParagraphs: ManifestoParagraph[] = [
  {
    id: 1,
    tag: "A FILOSOFIA",
    title: "A Unificação de Disciplinas",
    text: "Não acredito em separar design, produto e tecnologia. As melhores experiências surgem quando estratégia, engenharia e estética trabalham de mãos dadas, desde o primeiro rascunho de código até o ajuste final de milissegundos nas animações. Quando criamos silos entre estas disciplinas, as ideias perdem alma.",
  },
  {
    id: 2,
    tag: "A ENGENHARIA",
    title: "Performance como Direção de Arte",
    text: "O código não deve apenas funcionar; ele deve se mover com graça e carregar de forma instantânea. Um site lento é um erro de design. Eu vejo cada linha de TypeScript, cada shader de WebGL e cada cálculo de física de mola como ferramentas fundamentais para construir engajamento, satisfação e confiança no usuário final.",
  },
  {
    id: 3,
    tag: "O DESIGN",
    title: "Interação Humana e Sensibilidade",
    text: "Interfaces digitais devem ser humanas, intuitivas e repletas de alma. Ao invés de adotar os padrões estéreis de SaaS corporativos genéricos, busco trazer o rigor do design editorial impresso, a força da tipografia contemporânea e a expressividade do motion design cinematográfico para o ambiente web moderno.",
  },
  {
    id: 4,
    tag: "O RESULTADO",
    title: "Sistemas Complexos em Fluxos Intuitivos",
    text: "O verdadeiro valor do trabalho de produto reside na simplificação. O meu papel é absorver regras de negócios complexas, bases de dados densas e gargalos de processamento, e destilar tudo isso em uma coreografia visual fluida e óbvia para quem interage. Transformar o complexo em algo memorável.",
  },
];

export const contactLinks: ContactLink[] = [
  {
    name: "Email",
    url: "mailto:leonardolandell2000@gmail.com",
    iconName: "Mail",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/leonardolandell",
    iconName: "Linkedin",
  },
  {
    name: "GitHub",
    url: "https://github.com/leonardolandell",
    iconName: "Github",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/5511999999999", // Placeholder/indicative, can be styled beautifully
    iconName: "MessageSquare",
  },
];
