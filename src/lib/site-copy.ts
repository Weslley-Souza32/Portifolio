export type Locale = "pt" | "en";

export const localeLabels: Record<Locale, string> = {
  pt: "PT",
  en: "EN",
};

export const siteCopy = {
  pt: {
    nav: {
      home: "Inicio",
      about: "Sobre",
      projects: "Projetos",
      contact: "Contato",
    },
    header: {
      availability: "Disponivel",
      switchLabel: "Alterar idioma para ingles",
    },
    hero: {
      eyebrow: "Software Developer",
      badge: "Disponivel para novas oportunidades",
      title:
        "Weslley Junio desenvolve produtos web com clareza visual e estrutura forte.",
      subtitle:
        "Desenvolvedor focado em .NET, React e TypeScript, construindo interfaces modernas e aplicacoes bem organizadas.",
      description:
        "Minha base combina experiencia com software corporativo, APIs, front-end moderno e uma preocupacao real com a qualidade da entrega.",
      primaryCta: "Ver projetos",
      secondaryCta: "Contato",
      metrics: [
        { label: "Stack principal", value: ".NET + React" },
        { label: "Perfil", value: "Full stack web" },
        { label: "Foco", value: "UX e estrutura" },
      ],
      identityTitle: "Identidade profissional",
      identityDescription:
        "Desenvolvimento com foco em organizacao tecnica, interfaces modernas e boa experiencia de uso.",
      focusAreas: [
        "Aplicacoes web bem estruturadas",
        "Front-end moderno com React",
        "Back-end robusto com .NET e C#",
      ],
      orbitStacks: [
        "React",
        ".NET",
        "TypeScript",
        "Next.js",
        "Tailwind",
        "GitHub",
      ],
    },
    about: {
      eyebrow: "Sobre mim",
      title:
        "Desenvolvimento com foco em clareza, estrutura e experiencia bem resolvida.",
      paragraphs: [
        "Sou Weslley Junio Moreira de Souza, desenvolvedor de software com foco em .NET, React e TypeScript. Tenho interesse em construir solucoes bem estruturadas, interfaces modernas e aplicacoes organizadas, pensando na qualidade da experiencia e na consistencia tecnica do projeto.",
        "Gosto de trabalhar com codigo limpo, componentes reutilizaveis e uma base que permita evolucao sem retrabalho desnecessario. Meu objetivo e desenvolver produtos que transmitam profissionalismo tanto na camada visual quanto na engenharia por tras dela.",
      ],
      highlights: [
        "Foco em .NET, React e TypeScript",
        "Interesse em interfaces modernas e aplicacoes organizadas",
        "Mentalidade de produto, qualidade visual e clareza tecnica",
      ],
      principles: [
        {
          title: "Estrutura antes de volume",
          description:
            "Prefiro construir interfaces e fluxos com base consistente, para que o projeto cresca sem virar manutencao cara.",
        },
        {
          title: "Visual com intencao",
          description:
            "Busco experiencias modernas, claras e profissionais, sem excesso visual e sem cair em layout generico.",
        },
        {
          title: "Organizacao tecnica",
          description:
            "Tenho interesse em solucoes bem divididas, componentes reutilizaveis e codigo que continue bom depois da primeira entrega.",
        },
      ],
    },
    tech: {
      eyebrow: "Tecnologias",
      title:
        "Stack organizada para construir produtos modernos com consistencia.",
      description:
        "Minha stack combina base solida de back-end com foco em interface moderna, componentizacao e codigo preparado para evolucao.",
      groups: [
        {
          title: "Base principal",
          description:
            "Tecnologias centrais para construir aplicacoes completas com boa organizacao e manutencao.",
          items: [".NET / C#", "React", "TypeScript"],
        },
        {
          title: "Camada de interface",
          description:
            "Ferramentas para criar experiencias modernas, componentes reutilizaveis e interfaces consistentes.",
          items: ["Next.js", "Tailwind", "MUI", "HTML", "CSS"],
        },
        {
          title: "Fluxo de desenvolvimento",
          description:
            "Recursos usados para versionamento, iteracao continua e sustentacao do projeto no dia a dia.",
          items: ["JavaScript", "Git / GitHub"],
        },
      ],
      technologies: [
        { name: ".NET / C#", category: "Back-end", featured: true },
        { name: "React", category: "Front-end", featured: true },
        { name: "TypeScript", category: "Front-end", featured: true },
        { name: "JavaScript", category: "Linguagem" },
        { name: "Next.js", category: "Framework" },
        { name: "HTML", category: "Markup" },
        { name: "CSS", category: "Estilo" },
        { name: "Tailwind", category: "UI Styling" },
        { name: "MUI", category: "Componentes" },
        { name: "Git / GitHub", category: "Versionamento" },
      ],
      featuredLabel: "Core stack",
      secondaryLabel: "Ferramenta complementar",
    },
    journey: {
      eyebrow: "Trajetoria profissional",
      title:
        "Evolucao construida entre base tecnica, desenvolvimento web e melhoria continua.",
      description:
        "Minha trajetoria profissional une formacao em Sistemas de Informacao, pos-graduacao em Engenharia de Software e experiencia pratica em desenvolvimento web com foco em .NET, React e TypeScript. Ao longo desse caminho, fui consolidando uma visao mais completa de software, da sustentacao tecnica a construcao de aplicacoes modernas e organizadas.",
      summaryEyebrow: "Direcao profissional",
      summaryTitle:
        "Desenvolvimento orientado por estrutura, aprendizado constante e qualidade de entrega.",
      summaryDescription:
        "O foco esta em construir sistemas e interfaces com organizacao, boa manutencao e criterio tecnico, combinando experiencia de back-end, front-end e uma base profissional que continua evoluindo.",
      pillars: [
        "Sistemas web e software corporativo",
        ".NET, React e TypeScript",
        "Boas praticas e evolucao continua",
      ],
      items: [
        {
          phase: "Base tecnica",
          emphasis: "Infraestrutura, suporte e visao de operacao",
          title:
            "Contato direto com ambiente real de TI e rotina de suporte ao usuario",
          description:
            "A trajetoria profissional comecou em um contexto tecnico de suporte e infraestrutura, fortalecendo a capacidade de diagnosticar problemas, entender ambiente de operacao e lidar com demandas reais de usuarios e sistemas.",
          highlights: [
            "Vivencia com suporte tecnico e infraestrutura de TI",
            "Contato com manutencao, rede e sustentacao de ambiente",
            "Base pratica para olhar software com senso de operacao e estabilidade",
          ],
        },
        {
          phase: "Transicao para desenvolvimento",
          emphasis: "Full stack com foco em software corporativo",
          title:
            "Evolucao para desenvolvimento de sistemas com .NET, React e TypeScript",
          description:
            "Com a consolidacao da formacao em Sistemas de Informacao e especializacao em Engenharia de Software, o foco passou para o desenvolvimento e manutencao de sistemas, criacao de novas funcionalidades, correcao de bugs e participacao na evolucao de aplicacoes corporativas.",
          highlights: [
            "Desenvolvimento com .NET e C#",
            "Interfaces com React, JavaScript e TypeScript",
            "Atuacao em manutencao, melhorias e evolucao de sistemas",
          ],
        },
        {
          phase: "Maturidade tecnica",
          emphasis: "Arquitetura, dados e aprendizado continuo",
          title:
            "Aprimoramento em APIs, bancos de dados e arquiteturas modernas",
          description:
            "A etapa atual da trajetoria combina experiencia em APIs, bancos de dados relacionais, microsservicos e integracoes orientadas a eventos, com uma busca constante por boas praticas, organizacao de codigo e solucoes cada vez mais bem estruturadas.",
          highlights: [
            "Experiencia com APIs, SQL Server, MongoDB e modelagem de dados",
            "Contato com microsservicos, arquitetura monolitica e comunicacao por eventos",
            "Aprendizado continuo guiado por qualidade tecnica e engenharia de software",
          ],
        },
      ],
      stageLabel: "Etapa",
    },
    projects: {
      eyebrow: "Projetos em destaque",
      title:
        "Projetos pensados para comunicar estrutura, criterio tecnico e cuidado com a experiencia.",
      description:
        "Esta secao usa dados mockados por enquanto, mas ja esta montada para receber projetos de fonte externa depois. O objetivo agora e construir uma vitrine forte, organizada e facil de manter.",
      featured: "Featured",
      productIdentity: "Interface com identidade visual de produto",
      repository: "Repositorio",
      demo: "Ver demo",
    },
    github: {
      eyebrow: "GitHub",
      title:
        "Repositorios publicos exibidos com leitura clara e criterio de destaque.",
      description:
        "A secao consome a API do GitHub por meio de um servico separado e aplica uma regra simples para destacar os melhores projetos automaticamente.",
      loadingProfile: "Perfil carregado",
      automaticHighlight: "Destaque automatico ativo",
      errorEyebrow: "Error state",
      errorTitle: "Nao foi possivel carregar os repositorios agora.",
      errorDescription:
        "Verifique a configuracao do username do GitHub ou tente novamente mais tarde.",
      errorDetail:
        "A secao agora trata falha sem disparar erro visual no desenvolvimento e sem quebrar o restante da pagina.",
      featuredBadge: "Melhor destaque",
      publicBadge: "Repositorio publico",
      repositoryButton: "Abrir repositorio",
      demoButton: "Abrir demo",
      loadMore: "Carregar mais repositorios",
      loadingMore: "Carregando mais...",
      noDescription: "Repositorio publico sem descricao informada.",
      noLanguage: "Sem linguagem principal",
      recentlyUpdated: "Atualizado recentemente",
      stars: "Stars",
      forks: "Forks",
      mainLanguage: "Main lang",
      githubLabel: "GitHub",
    },
    contact: {
      eyebrow: "Contato",
      title:
        "Vamos conversar sobre projetos, oportunidades e desenvolvimento de produto.",
      description:
        "Estou aberto a novas oportunidades e conexoes profissionais. Se voce busca um desenvolvedor com foco em .NET, React e TypeScript, este e o melhor ponto para iniciarmos uma conversa.",
      primary: "Enviar e-mail",
      secondary: "LinkedIn",
      cardEyebrow: "Canais principais",
      cardTitle: "Presenca profissional e acesso rapido.",
    },
    footer: {
      description: "Portfolio profissional em .NET, React e TypeScript.",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      contact: "Contact",
    },
    header: {
      availability: "Available",
      switchLabel: "Switch language to Portuguese",
    },
    hero: {
      eyebrow: "Software Developer",
      badge: "Available for new opportunities",
      title:
        "Weslley Junio builds web products with visual clarity and solid structure.",
      subtitle:
        "Developer focused on .NET, React and TypeScript, building modern interfaces and well-structured applications.",
      description:
        "My background combines experience with corporate software, APIs, modern front-end work and a real focus on delivery quality.",
      primaryCta: "View projects",
      secondaryCta: "Contact",
      metrics: [
        { label: "Main stack", value: ".NET + React" },
        { label: "Profile", value: "Full stack web" },
        { label: "Focus", value: "UX and structure" },
      ],
      identityTitle: "Professional identity",
      identityDescription:
        "Development focused on technical organization, modern interfaces and a solid user experience.",
      focusAreas: [
        "Well-structured web applications",
        "Modern front-end with React",
        "Robust back-end with .NET and C#",
      ],
      orbitStacks: [
        "React",
        ".NET",
        "TypeScript",
        "Next.js",
        "Tailwind",
        "GitHub",
      ],
    },
    about: {
      eyebrow: "About me",
      title:
        "Development focused on clarity, structure and well-crafted experiences.",
      paragraphs: [
        "I am Weslley Junio Moreira de Souza, a software developer focused on .NET, React and TypeScript. I am interested in building well-structured solutions, modern interfaces and organized applications with strong technical consistency.",
        "I enjoy working with clean code, reusable components and a foundation that can evolve without unnecessary rework. My goal is to build products that feel professional both visually and technically.",
      ],
      highlights: [
        "Focused on .NET, React and TypeScript",
        "Interest in modern interfaces and organized applications",
        "Product mindset, visual quality and technical clarity",
      ],
      principles: [
        {
          title: "Structure before volume",
          description:
            "I prefer building interfaces and flows on a solid foundation so the project can grow without turning into expensive maintenance.",
        },
        {
          title: "Intentional visuals",
          description:
            "I aim for modern, clear and professional experiences without visual noise or template-like layouts.",
        },
        {
          title: "Technical organization",
          description:
            "I am interested in well-separated solutions, reusable components and code that remains good after the first delivery.",
        },
      ],
    },
    tech: {
      eyebrow: "Technologies",
      title:
        "A structured stack for building modern products with consistency.",
      description:
        "My stack combines a strong back-end foundation with modern interface work, component-driven UI and code prepared to evolve.",
      groups: [
        {
          title: "Main foundation",
          description:
            "Core technologies used to build complete applications with organization and maintainability.",
          items: [".NET / C#", "React", "TypeScript"],
        },
        {
          title: "Interface layer",
          description:
            "Tools for modern experiences, reusable components and consistent interfaces.",
          items: ["Next.js", "Tailwind", "MUI", "HTML", "CSS"],
        },
        {
          title: "Development flow",
          description:
            "Resources used for versioning, continuous iteration and day-to-day project support.",
          items: ["JavaScript", "Git / GitHub"],
        },
      ],
      technologies: [
        { name: ".NET / C#", category: "Back-end", featured: true },
        { name: "React", category: "Front-end", featured: true },
        { name: "TypeScript", category: "Front-end", featured: true },
        { name: "JavaScript", category: "Language" },
        { name: "Next.js", category: "Framework" },
        { name: "HTML", category: "Markup" },
        { name: "CSS", category: "Styling" },
        { name: "Tailwind", category: "UI Styling" },
        { name: "MUI", category: "Components" },
        { name: "Git / GitHub", category: "Versioning" },
      ],
      featuredLabel: "Core stack",
      secondaryLabel: "Supporting tool",
    },
    journey: {
      eyebrow: "Professional journey",
      title:
        "Growth built through technical foundations, web development and continuous improvement.",
      description:
        "My professional journey combines an Information Systems degree, a postgraduate specialization in Software Engineering and hands-on web development experience focused on .NET, React and TypeScript. Along the way, I built a broader view of software, from technical support to modern application development.",
      summaryEyebrow: "Professional direction",
      summaryTitle:
        "Development guided by structure, constant learning and delivery quality.",
      summaryDescription:
        "The focus is on building systems and interfaces with organization, maintainability and technical clarity, combining back-end and front-end experience with a professional foundation that keeps evolving.",
      pillars: [
        "Web systems and corporate software",
        ".NET, React and TypeScript",
        "Best practices and continuous growth",
      ],
      items: [
        {
          phase: "Technical foundation",
          emphasis: "Infrastructure, support and operational perspective",
          title:
            "Direct contact with real IT environments and user support routines",
          description:
            "The professional journey started in a technical support and infrastructure context, strengthening the ability to diagnose problems, understand operational environments and handle real user and system demands.",
          highlights: [
            "Hands-on experience with technical support and IT infrastructure",
            "Exposure to maintenance, networking and environment support",
            "A practical base for viewing software with an operations mindset",
          ],
        },
        {
          phase: "Transition to development",
          emphasis: "Full stack with a focus on business software",
          title:
            "Growth toward system development with .NET, React and TypeScript",
          description:
            "With an Information Systems background and Software Engineering specialization, the focus shifted to system development and maintenance, new features, bug fixing and evolution of corporate applications.",
          highlights: [
            "Development with .NET and C#",
            "Interfaces with React, JavaScript and TypeScript",
            "Work on maintenance, improvements and system evolution",
          ],
        },
        {
          phase: "Technical maturity",
          emphasis: "Architecture, data and continuous learning",
          title: "Improvement in APIs, databases and modern architectures",
          description:
            "The current stage combines experience with APIs, relational databases, microservices and event-driven integrations with a constant search for best practices, code organization and better-structured solutions.",
          highlights: [
            "Experience with APIs, SQL Server, MongoDB and data modeling",
            "Exposure to microservices, monolithic architecture and event communication",
            "Continuous learning guided by technical quality and software engineering",
          ],
        },
      ],
      stageLabel: "Stage",
    },
    projects: {
      eyebrow: "Featured projects",
      title:
        "Projects designed to communicate structure, technical quality and care for the experience.",
      description:
        "This section still uses mocked data, but it is already prepared to receive external projects later. The goal now is to build a strong, organized and maintainable showcase.",
      featured: "Featured",
      productIdentity: "Product-driven visual identity",
      repository: "Repository",
      demo: "Live demo",
    },
    github: {
      eyebrow: "GitHub",
      title:
        "Public repositories displayed with clear reading and highlight criteria.",
      description:
        "This section consumes the GitHub API through a dedicated service and applies a simple rule to automatically highlight the strongest repositories.",
      loadingProfile: "Loaded profile",
      automaticHighlight: "Automatic highlight enabled",
      errorEyebrow: "Error state",
      errorTitle: "Repositories could not be loaded right now.",
      errorDescription:
        "Check the GitHub username configuration or try again later.",
      errorDetail:
        "This section now handles failures gracefully without breaking the rest of the page.",
      featuredBadge: "Top highlight",
      publicBadge: "Public repository",
      repositoryButton: "Open repository",
      demoButton: "Open demo",
      loadMore: "Load more repositories",
      loadingMore: "Loading more...",
      noDescription: "Public repository with no description provided.",
      noLanguage: "No main language",
      recentlyUpdated: "Recently updated",
      stars: "Stars",
      forks: "Forks",
      mainLanguage: "Main lang",
      githubLabel: "GitHub",
    },
    contact: {
      eyebrow: "Contact",
      title:
        "Let’s talk about projects, opportunities and product development.",
      description:
        "I am open to new opportunities and professional connections. If you are looking for a developer focused on .NET, React and TypeScript, this is the best place to start a conversation.",
      primary: "Send email",
      secondary: "LinkedIn",
      cardEyebrow: "Main channels",
      cardTitle: "Professional presence with quick access.",
    },
    footer: {
      description:
        "Professional portfolio focused on .NET, React and TypeScript.",
    },
  },
} as const;
