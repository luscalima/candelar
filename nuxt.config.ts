export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    'shadcn-nuxt',
    '@nuxt/eslint',
    '@nuxt/test-utils/module',
    '@nuxt/icon/module',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxtjs/i18n',
  ],
  i18n: {
    locales: [
      {
        code: 'pt-BR',
        language: 'pt-BR',
        name: 'Portuguese',
      },
    ],
    defaultLocale: 'pt-BR',
    strategy: 'prefix_except_default',
    customRoutes: 'meta',
  },
  fonts: {
    families: [
      { name: 'Playfair Display', provider: 'google', weights: [500, 600], subsets: ['latin'] },
      { name: 'Raleway', provider: 'google', weights: [400, 500, 600], subsets: ['latin'] },
      { name: 'Red Hat Mono', provider: 'google', weights: [500], subsets: ['latin'] },
    ],
  },
  shadcn: {
    prefix: 'App',
    componentDir: '@/components/ui',
  },
  nitro: {
    ignore: ['modules/**'],
  },
  icon: {
    mode: 'svg',
    serverBundle: {
      collections: ['ph'],
    },
  },
  app: {
    head: {
      titleTemplate: '%s — Candelar',
      htmlAttrs: {
        lang: 'pt-BR',
      },
      script: [
        {
          key: 'theme-init',
          tagPosition: 'head',
          innerHTML: `(function(){try{var s=localStorage.getItem('candelar-theme');var d=s==='dark'||(s!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light'}catch(e){}})()`,
        },
      ],
      meta: [
        { name: 'robots', content: 'index, follow' },
        { property: 'og:site_name', content: 'Candelar' },
        { property: 'og:locale', content: 'pt_BR' },
        { name: 'twitter:card', content: 'summary' },
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '16x16',
          href: '/favicon_light_16.png',
          media: '(prefers-color-scheme: light)',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          href: '/favicon_light_32.png',
          media: '(prefers-color-scheme: light)',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '16x16',
          href: '/favicon_dark_16.png',
          media: '(prefers-color-scheme: dark)',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          href: '/favicon_dark_32.png',
          media: '(prefers-color-scheme: dark)',
        },
      ],
    },
  },
  runtimeConfig: {
    appUrl: process.env.APP_URL,
    database: {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      name: process.env.DB_NAME,
    },
    mail: {
      from: process.env.MAIL_FROM,
      host: process.env.MAIL_HOST,
      port: Number(process.env.MAIL_PORT),
      user: process.env.MAIL_USER,
      password: process.env.MAIL_PASSWORD,
    },
  },
})
