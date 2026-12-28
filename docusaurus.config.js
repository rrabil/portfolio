// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';
import {GlobExcludeDefault} from '@docusaurus/utils';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Richard Rabil',
  tagline: 'Principal Technical Writer · Knowledge Architecture · Content Engineering',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://portfolio.richardrabil.com',
  baseUrl: '/',

  organizationName: 'rrabil',
  projectName: 'portfolio',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // docs/ holds the Work page (index.md) and its project stories, so
          // their addresses are /work and /work/<story>. Must match the docs/
          // prefix in scripts/lib/pages.mjs.
          routeBasePath: 'work',
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/rrabil/portfolio/tree/main/',
        },
        pages: {
          // home.md is a hand-authored Markdown twin of index.js for the
          // machine-readable content layer (see scripts/generate-llm-content.mjs),
          // not a page Docusaurus should route/render on its own.
          exclude: [...GlobExcludeDefault, 'home.md'],
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    [
      // Forwards the addresses used before 2026-12-28 to the new ones, so old
      // links and bookmarks keep working. Any #section is kept.
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {from: '/docs/portfolio/samples', to: '/work'},
          {
            from: '/docs/portfolio/projects/dita-to-markdown-migration',
            to: '/work/dita-to-markdown',
          },
          {
            from: '/docs/portfolio/projects/agent-ready-docs-framework',
            to: '/work/agent-ready-docs',
          },
          {
            from: '/docs/portfolio/projects/intelligent-customer-assistant-docs',
            to: '/work/ai-bill-assistant',
          },
        ],
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Social preview (Open Graph / Twitter card) shown when any page is
      // shared on LinkedIn, Slack, X, etc. Docusaurus emits og:image and
      // twitter:image from this; the twitter:card size is set in metadata.
      // Source design: 1200×630, the size LinkedIn and X expect.
      image: 'img/social-card.jpg',
      metadata: [
        {name: 'twitter:card', content: 'summary_large_image'},
        {property: 'og:image:width', content: '1200'},
        {property: 'og:image:height', content: '630'},
        {
          property: 'og:image:alt',
          content:
            'Richard Rabil, Principal Technical Writer, with practices in knowledge architecture and content engineering: delivering useful technical knowledge at scale, for humans and agents.',
        },
      ],
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Richard Rabil',
        items: [
          {to: '/', label: 'Home', position: 'left'},
          {to: '/about', label: 'About Me', position: 'left'},
          {
            type: 'docSidebar',
            sidebarId: 'portfolioSidebar',
            label: 'Work',
            position: 'left',
          },
          {to: '/resume', label: 'Resume', position: 'left'},
          {to: '/how-i-built-this', label: 'How I Built This', position: 'left'},
          {
            href: 'https://richardrabil.com',
            label: 'Blog',
            position: 'right',
          },
          {
            href: 'https://www.linkedin.com/in/rrabil/',
            label: 'Contact',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Site',
            items: [
              {label: 'Home', to: '/'},
              {label: 'About Me', to: '/about'},
              {label: 'Work', to: '/work'},
              {label: 'Resume', to: '/resume'},
            ],
          },
          {
            title: 'More',
            items: [
              {label: 'How I Built This', to: '/how-i-built-this'},
              {label: 'Blog', href: 'https://richardrabil.com'},
              {label: 'Contact (LinkedIn)', href: 'https://www.linkedin.com/in/rrabil/'},
            ],
          },
          {
            title: 'Source',
            items: [
              {label: 'GitHub', href: 'https://github.com/rrabil/portfolio'},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Richard Rabil. Built with Docusaurus — lint, link-check, build, and deploy all gate this site's own pipeline.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
