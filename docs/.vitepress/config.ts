import { defineConfig } from 'vitepress'

const description =
  'A curated archive of real reporting on UAP and the search for extraterrestrial life — summarized accurately, linked to the original source.'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'Redacted Skies',
  description,
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['meta', { name: 'theme-color', content: '#0a0e14' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Redacted Skies' }],
    ['meta', { property: 'og:description', content: description }],
    // Placeholder social image — replace with a real asset when available
    ['meta', { property: 'og:image', content: '/og-placeholder.svg' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Redacted Skies' }],
    ['meta', { name: 'twitter:description', content: description }],
    ['meta', { name: 'twitter:image', content: '/og-placeholder.svg' }],
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }]
  ],

  themeConfig: {
    siteTitle: 'Redacted Skies',
    logo: '/logo.svg',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Archive', link: '/sources/' },
      { text: 'About', link: '/about' },
      { text: 'Contribute', link: '/sources/CONTRIBUTING' }
    ],

    sidebar: [
      {
        text: 'Archive',
        items: [
          { text: 'All sources', link: '/sources/' },
          {
            text: 'Fox/Yahoo — Unsealed UFO Files',
            link: '/sources/fox-yahoo-unsealed-ufo-files'
          },
          {
            text: 'Fox/Yahoo — Pentagon Nevada Bunker',
            link: '/sources/fox-yahoo-pentagon-nevada-bunker'
          },
          {
            text: 'House Oversight — UAP Hearing (2023)',
            link: '/sources/house-uap-hearing-2023-07-26'
          },
          {
            text: 'Daily Mail — Moshier Alien Claims',
            link: '/sources/daily-mail-moshier-aliens-among-us'
          },
          {
            text: 'AL.com — Amy Eskridge Scientists Investigation',
            link: '/sources/al-com-amy-eskridge-scientists-investigation'
          },
          {
            text: 'FOX 8 — Alaska Tentacled UFO',
            link: '/sources/fox8-alaska-tentacled-ufo'
          },
          {
            text: 'CNN — Beta Pictoris b Radio Emission',
            link: '/sources/cnn-radio-emission-beta-pictoris-b'
          },
          {
            text: 'Beta Pictoris b Radio Signals',
            link: '/sources/beta-pictoris-b-radio-signals'
          }
        ]
      },
      {
        text: 'Project',
        items: [
          { text: 'About', link: '/about' },
          { text: 'How to add a source', link: '/sources/CONTRIBUTING' }
        ]
      }
    ],

    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/Hallpoint-Systems-LLC/redacted-skies'
      }
    ],

    footer: {
      message:
        'Curated summaries of published reporting. Always read the original source.',
      copyright: 'Copyright © Redacted Skies'
    },

    search: {
      provider: 'local'
    },

    outline: {
      label: 'On this page'
    },

    docFooter: {
      prev: 'Previous entry',
      next: 'Next entry'
    },

    darkModeSwitchLabel: 'Appearance',
    lightModeSwitchTitle: 'Switch to day-ops mode',
    darkModeSwitchTitle: 'Switch to night-ops mode',
    returnToTopLabel: 'Return to top',
    sidebarMenuLabel: 'Archive menu'
  },

  // Prefer dark "dossier" appearance by default
  appearance: 'dark'
})
