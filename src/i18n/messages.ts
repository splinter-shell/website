import { getRelativeLocaleUrl } from 'astro:i18n';

export const locales = {
  en: { name: 'English' },
  'pt-BR': { name: 'Português (Brasil)' },
  es: { name: 'Español' },
} as const;

export type Locale = keyof typeof locales;

const en = {
  description: 'A TypeScript framework for Wayland shells.',
  subtitle: 'Wayland shell framework',
  mainNavigation: 'Main navigation',
  documentation: 'Documentation',
  language: 'Language',
  docs: 'Docs',
  fieldGuide: 'Field guide',
  links: ['Overview', 'Capabilities', 'Architecture', 'Configuration', 'Roadmap', 'Shell Plugin Protocol'],
  footer: 'Made for the wonderfully weird Linux desktop.',
  github: 'Find us on GitHub',
  status: 'In active development',
  heroTitle: 'Make the desktop',
  heroEmphasis: 'your dojo.',
  heroDescription: 'Splinter is a framework for building native Wayland shells with TypeScript. Build the desktop you imagine, on a foundation that handles the system plumbing.',
  exploreDocs: 'Explore the docs',
  seeRoadmap: 'See the roadmap',
  imageAlt: 'An orange rat in a robe holding a green turtle shell',
  vision: 'The framework vision',
  featuresTitle: 'Everything under one shell.',
  featuresIntro: 'Splinter is being built to support complete desktop experiences, with reusable building blocks and room for your own ideas.',
  features: [
    ['Build your own shell.', 'Bars, dashboards, launchers, notifications, overlays and lock screens are surfaces you can compose around your own design.'],
    ['Bring your own UI.', 'A framework-neutral TypeScript SDK connects your interface to the runtime. UI integrations can evolve independently.'],
    ['Talk to the system.', 'A typed bus brings workspace state, audio, battery, media, network and other native services into your UI.'],
    ['Render natively.', 'QuickJS, Blitz and Vello power native Wayland surfaces in a Rust runtime, with an event-driven design.'],
    ['Make it configurable.', 'Declare surfaces and settings in TOML, with user overrides and planned Lua scripting for more complex configuration.'],
    ['Extend with plugins.', 'The proposed SPP integration connects independent plugin backends to your shell through a shared protocol.'],
  ],
  exploreCapabilities: 'Explore planned capabilities',
  protocolEyebrow: 'Open protocol · Working draft',
  protocolTitle: 'One backend. Many shells.',
  protocolDescription: 'SPP explores how plugin services can work across different desktop shells, each with its own frontend. A little teamwork goes a long way.',
  meetSpp: 'Meet SPP',
  journeyEyebrow: 'The road ahead',
  journeyTitle: 'Building from the ground up.',
  journeyDescription: 'The roadmap spans the runtime, native system services, extensibility, advanced desktop surfaces and a first release.',
  followRoadmap: 'Follow the roadmap',
};

const ptBR: typeof en = {
  description: 'Um framework TypeScript para shells Wayland.',
  subtitle: 'framework para shells Wayland',
  mainNavigation: 'Navegação principal',
  documentation: 'Documentação',
  language: 'Idioma',
  docs: 'Docs',
  fieldGuide: 'Guia de referência',
  links: ['Visão geral', 'Recursos', 'Arquitetura', 'Configuração', 'Roteiro', 'Shell Plugin Protocol'],
  footer: 'Feito para o maravilhosamente peculiar desktop Linux.',
  github: 'Encontre-nos no GitHub',
  status: 'Em desenvolvimento ativo',
  heroTitle: 'Faça do desktop',
  heroEmphasis: 'seu dojo.',
  heroDescription: 'Splinter é um framework para criar shells Wayland nativos com TypeScript. Construa o desktop que você imagina sobre uma base que cuida da integração com o sistema.',
  exploreDocs: 'Explore a documentação',
  seeRoadmap: 'Veja o roteiro',
  imageAlt: 'Um rato laranja de roupão segurando um casco verde de tartaruga',
  vision: 'A visão do framework',
  featuresTitle: 'Tudo sob um único shell.',
  featuresIntro: 'Splinter está sendo desenvolvido para oferecer experiências desktop completas, com componentes reutilizáveis e espaço para suas próprias ideias.',
  features: [
    ['Crie seu próprio shell.', 'Barras, painéis, lançadores, notificações, sobreposições e telas de bloqueio são superfícies que você pode compor de acordo com seu próprio design.'],
    ['Traga sua própria interface.', 'Um SDK TypeScript independente de frameworks conecta sua interface ao runtime. As integrações de interface podem evoluir de forma independente.'],
    ['Comunique-se com o sistema.', 'Um barramento tipado leva estado das áreas de trabalho, áudio, bateria, mídia, rede e outros serviços nativos à sua interface.'],
    ['Renderize nativamente.', 'QuickJS, Blitz e Vello dão suporte a superfícies Wayland nativas em um runtime Rust orientado a eventos.'],
    ['Torne-o configurável.', 'Declare superfícies e configurações em TOML, com personalização pelo usuário e suporte planejado a scripts Lua para configurações mais complexas.'],
    ['Estenda com plugins.', 'A integração proposta com SPP conecta backends de plugins independentes ao seu shell por meio de um protocolo compartilhado.'],
  ],
  exploreCapabilities: 'Explore os recursos planejados',
  protocolEyebrow: 'Protocolo aberto · Em elaboração',
  protocolTitle: 'Um backend. Muitos shells.',
  protocolDescription: 'SPP explora como serviços de plugins podem funcionar em diferentes shells desktop, cada um com seu próprio frontend. Um pouco de colaboração faz a diferença.',
  meetSpp: 'Conheça o SPP',
  journeyEyebrow: 'O caminho à frente',
  journeyTitle: 'Construindo desde a base.',
  journeyDescription: 'O roteiro abrange o runtime, os serviços nativos do sistema, a extensibilidade, superfícies desktop avançadas e uma primeira versão.',
  followRoadmap: 'Acompanhe o roteiro',
};

const es: typeof en = {
  description: 'Un framework TypeScript para shells Wayland.',
  subtitle: 'framework para shells Wayland',
  mainNavigation: 'Navegación principal',
  documentation: 'Documentación',
  language: 'Idioma',
  docs: 'Docs',
  fieldGuide: 'Guía de referencia',
  links: ['Descripción general', 'Funcionalidades', 'Arquitectura', 'Configuración', 'Hoja de ruta', 'Shell Plugin Protocol'],
  footer: 'Hecho para el maravillosamente peculiar escritorio Linux.',
  github: 'Encuéntranos en GitHub',
  status: 'En desarrollo activo',
  heroTitle: 'Haz del escritorio',
  heroEmphasis: 'tu dojo.',
  heroDescription: 'Splinter es un framework para crear shells Wayland nativos con TypeScript. Construye el escritorio que imaginas sobre una base que se encarga de la integración con el sistema.',
  exploreDocs: 'Explora la documentación',
  seeRoadmap: 'Consulta la hoja de ruta',
  imageAlt: 'Una rata naranja con túnica que sostiene un caparazón verde de tortuga',
  vision: 'La visión del framework',
  featuresTitle: 'Todo bajo un mismo shell.',
  featuresIntro: 'Splinter se está desarrollando para ofrecer experiencias de escritorio completas, con componentes reutilizables y espacio para tus propias ideas.',
  features: [
    ['Crea tu propio shell.', 'Barras, paneles, lanzadores, notificaciones, superposiciones y pantallas de bloqueo son superficies que puedes componer según tu propio diseño.'],
    ['Trae tu propia interfaz.', 'Un SDK TypeScript independiente de frameworks conecta tu interfaz al runtime. Las integraciones de interfaz pueden evolucionar de forma independiente.'],
    ['Comunícate con el sistema.', 'Un bus tipado lleva el estado de los espacios de trabajo, audio, batería, multimedia, red y otros servicios nativos a tu interfaz.'],
    ['Renderiza de forma nativa.', 'QuickJS, Blitz y Vello impulsan superficies Wayland nativas en un runtime Rust orientado a eventos.'],
    ['Hazlo configurable.', 'Declara superficies y ajustes en TOML, con personalización por parte del usuario y soporte previsto para scripts Lua en configuraciones más complejas.'],
    ['Amplía con plugins.', 'La integración propuesta con SPP conecta backends de plugins independientes a tu shell mediante un protocolo compartido.'],
  ],
  exploreCapabilities: 'Explora las funcionalidades previstas',
  protocolEyebrow: 'Protocolo abierto · Borrador de trabajo',
  protocolTitle: 'Un backend. Muchos shells.',
  protocolDescription: 'SPP explora cómo los servicios de plugins pueden funcionar en distintos shells de escritorio, cada uno con su propio frontend. Un poco de colaboración marca la diferencia.',
  meetSpp: 'Conoce SPP',
  journeyEyebrow: 'El camino por delante',
  journeyTitle: 'Construyendo desde los cimientos.',
  journeyDescription: 'La hoja de ruta abarca el runtime, los servicios nativos del sistema, la extensibilidad, superficies de escritorio avanzadas y una primera versión.',
  followRoadmap: 'Sigue la hoja de ruta',
};

export const messages = { en, 'pt-BR': ptBR, es };

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function getLocale(currentLocale: string | undefined): Locale {
  return currentLocale && Object.hasOwn(locales, currentLocale) ? currentLocale as Locale : 'en';
}

export function getPagePath(pathname: string, locale: Locale): string {
  const root = localizePath(locale, '/').replace(/\/$/, '');
  return pathname.slice(root.length).replace(/\/$/, '') || '/';
}

export function localizePath(locale: Locale, path: string): string {
  return getRelativeLocaleUrl(locale, path).replace(/\/$/, '') + '/';
}
