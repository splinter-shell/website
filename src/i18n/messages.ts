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
  status: 'Live services and native popouts',
  heroTitle: 'Make the desktop',
  heroEmphasis: 'your dojo.',
  heroDescription: 'Splinter is a framework for building native Wayland shells with TypeScript. Build the desktop you imagine, on a foundation that handles the system plumbing.',
  exploreDocs: 'Explore the docs',
  seeRoadmap: 'See the roadmap',
  imageAlt: 'An orange rat in a robe holding a green turtle shell',
  vision: 'The framework in action',
  featuresTitle: 'Everything under one shell.',
  featuresIntro: 'The foundations are working, from native surfaces to typed state. There is plenty of room for your own ideas as the rest of the desktop takes shape.',
  features: [
    ['Build your own shell.', 'Build native bars, OSDs, overlays and anchored popouts across your monitors.'],
    ['Bring your own UI.', 'A framework-neutral TypeScript SDK connects your interface to the runtime. Start with the working Svelte integration and Vite preset.'],
    ['Talk to the system.', 'A typed bus gives your UI live workspace, audio, media, battery and connectivity data.'],
    ['Render natively.', 'QuickJS, Blitz and Vello power native Wayland surfaces in a Rust runtime, with CPU and GPU rendering and fractional scaling.'],
    ['Make it configurable.', 'Declare surfaces and settings in TOML, with live user-configuration reload and planned Lua scripting for more complex configuration.'],
    ['Extend with plugins.', 'Run trusted executable services with Splinter’s first SPP adapter. The Python example exchanges state and commands with the live shell.'],
  ],
  exploreCapabilities: 'Explore the capabilities',
  protocolEyebrow: 'Open protocol · Working draft',
  protocolTitle: 'One backend. Many shells.',
  protocolDescription: 'SPP explores how plugin services can work across different desktop shells, each with its own frontend. A little teamwork goes a long way.',
  meetSpp: 'Meet SPP',
  journeyEyebrow: 'The road ahead',
  journeyTitle: 'From the foundations up.',
  journeyDescription: 'The Caelestia port runs its bar, dashboard and popouts with live data. Next come window management, session locking and more desktop integrations.',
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
  status: 'Serviços do sistema e popouts nativos',
  heroTitle: 'Faça do desktop',
  heroEmphasis: 'seu dojo.',
  heroDescription: 'Splinter é um framework para criar shells Wayland nativos com TypeScript. Construa o desktop que você imagina sobre uma base que cuida da integração com o sistema.',
  exploreDocs: 'Explore a documentação',
  seeRoadmap: 'Veja o roteiro',
  imageAlt: 'Um rato laranja de roupão segurando um casco verde de tartaruga',
  vision: 'O framework em ação',
  featuresTitle: 'Tudo sob um único shell.',
  featuresIntro: 'A base já funciona, das superfícies nativas ao estado tipado. Há espaço para suas próprias ideias enquanto o restante do desktop ganha forma.',
  features: [
    ['Crie seu próprio shell.', 'Crie barras, OSDs, sobreposições e popouts ancorados nos seus monitores.'],
    ['Traga sua própria interface.', 'Um SDK TypeScript independente de frameworks conecta sua interface ao runtime. Comece com a integração Svelte e o preset Vite.'],
    ['Comunique-se com o sistema.', 'Um barramento tipado leva dados reais de áreas de trabalho, áudio, mídia, bateria e conectividade à sua interface.'],
    ['Renderize nativamente.', 'QuickJS, Blitz e Vello dão vida a superfícies Wayland nativas em um runtime Rust, com renderização por CPU e GPU e escala fracionária.'],
    ['Torne-o configurável.', 'Declare superfícies e configurações em TOML, com recarga da configuração do usuário e suporte planejado a scripts Lua para configurações mais complexas.'],
    ['Estenda com plugins.', 'Execute serviços confiáveis com o primeiro adaptador SPP do Splinter. O exemplo em Python publica estado e responde a comandos do shell.'],
  ],
  exploreCapabilities: 'Explore os recursos',
  protocolEyebrow: 'Protocolo aberto · Em elaboração',
  protocolTitle: 'Um backend. Muitos shells.',
  protocolDescription: 'SPP explora como serviços de plugins podem funcionar em diferentes shells desktop, cada um com seu próprio frontend. Um pouco de colaboração faz a diferença.',
  meetSpp: 'Conheça o SPP',
  journeyEyebrow: 'O caminho à frente',
  journeyTitle: 'A partir de uma base sólida.',
  journeyDescription: 'O port do Caelestia já executa a barra, o painel e os popouts com dados reais. A seguir vêm o gerenciamento de janelas, o bloqueio de sessão e outras integrações com o desktop.',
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
  status: 'Servicios del sistema y ventanas emergentes nativas',
  heroTitle: 'Haz del escritorio',
  heroEmphasis: 'tu dojo.',
  heroDescription: 'Splinter es un framework para crear shells Wayland nativos con TypeScript. Construye el escritorio que imaginas sobre una base que se encarga de la integración con el sistema.',
  exploreDocs: 'Explora la documentación',
  seeRoadmap: 'Consulta la hoja de ruta',
  imageAlt: 'Una rata naranja con túnica que sostiene un caparazón verde de tortuga',
  vision: 'El framework en acción',
  featuresTitle: 'Todo bajo un mismo shell.',
  featuresIntro: 'Los cimientos ya funcionan, desde las superficies nativas hasta el estado tipado. Hay espacio para tus propias ideas mientras el resto del escritorio toma forma.',
  features: [
    ['Crea tu propio shell.', 'Crea barras, OSD, superposiciones y ventanas emergentes ancladas en tus monitores.'],
    ['Trae tu propia interfaz.', 'Un SDK TypeScript independiente de frameworks conecta tu interfaz al runtime. Empieza con la integración Svelte y el preset de Vite.'],
    ['Comunícate con el sistema.', 'Un bus tipado lleva datos reales de espacios de trabajo, audio, multimedia, batería y conectividad a tu interfaz.'],
    ['Renderiza de forma nativa.', 'QuickJS, Blitz y Vello impulsan superficies Wayland nativas en un runtime Rust, con renderizado por CPU y GPU y escalado fraccionario.'],
    ['Hazlo configurable.', 'Declara superficies y ajustes en TOML, con recarga de la configuración del usuario y soporte previsto para scripts Lua en configuraciones más complejas.'],
    ['Amplía con plugins.', 'Ejecuta servicios de confianza con el primer adaptador SPP de Splinter. El ejemplo en Python publica estado y responde a comandos del shell.'],
  ],
  exploreCapabilities: 'Explora las funcionalidades',
  protocolEyebrow: 'Protocolo abierto · Borrador de trabajo',
  protocolTitle: 'Un backend. Muchos shells.',
  protocolDescription: 'SPP explora cómo los servicios de plugins pueden funcionar en distintos shells de escritorio, cada uno con su propio frontend. Un poco de colaboración marca la diferencia.',
  meetSpp: 'Conoce SPP',
  journeyEyebrow: 'El camino por delante',
  journeyTitle: 'A partir de los cimientos.',
  journeyDescription: 'La adaptación de Caelestia ya ejecuta su barra, panel y ventanas emergentes con datos reales. Los siguientes pasos incluyen la gestión de ventanas, el bloqueo de sesión y más integraciones con el escritorio.',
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
