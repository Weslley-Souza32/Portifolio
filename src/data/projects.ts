import { ProjectItem } from "@/types";

export const featuredProjects: ProjectItem[] = [
  {
    name: "Painel de Operacoes",
    description:
      "Dashboard com foco em monitoramento operacional, visualizacao de indicadores e experiencia clara para acompanhamento de fluxos criticos.",
    stack: [".NET", "React", "TypeScript", "Tailwind"],
    repositoryUrl: "https://github.com/weslleyjunio/painel-operacoes",
    demoUrl: "https://painel-operacoes-demo.vercel.app",
    featured: true,
    status: "Projeto destaque",
    accent: "emerald",
    image: {
      eyebrow: "Dashboard",
      title: "Operacoes em tempo real",
      caption: "Painel administrativo com foco em leitura rapida e organizacao visual.",
    },
  },
  {
    name: "Portal de Atendimento",
    description:
      "Aplicacao voltada para gestao de chamados e atendimento, com estrutura pensada para escalar componentes e manter navegacao objetiva.",
    stack: ["Next.js", "React", "TypeScript", "MUI"],
    repositoryUrl: "https://github.com/weslleyjunio/portal-atendimento",
    featured: true,
    status: "Case de produto",
    accent: "cyan",
    image: {
      eyebrow: "Workflow",
      title: "Chamados e filas",
      caption: "Experiencia orientada a produtividade, filtros e priorizacao de tarefas.",
    },
  },
  {
    name: "Hub de Conteudo Tecnico",
    description:
      "Projeto de interface moderna para centralizar conteudo, artigos e trilhas, com forte atencao a organizacao visual e componentizacao.",
    stack: ["Next.js", "TypeScript", "Tailwind", "GitHub"],
    repositoryUrl: "https://github.com/weslleyjunio/hub-conteudo-tecnico",
    demoUrl: "https://hub-conteudo-demo.vercel.app",
    featured: true,
    status: "Projeto conceitual",
    accent: "amber",
    image: {
      eyebrow: "Content hub",
      title: "Navegacao editorial",
      caption: "Estrutura modular para conteudo tecnico com identidade de produto digital.",
    },
  },
];
