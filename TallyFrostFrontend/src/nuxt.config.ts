import { TallyPreset } from './theme/tallyTheme';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  runtimeConfig: 
  {
    public: {
      apiBaseUrl:
        'https://localhost:7173',
      frontendReturnUrl:
        'http://localhost:3000'
    },
  },

  app: 
  {
    head:
    {
      link:
      [
        {
          rel: 'stylesheet',
          href: 'https://fonts.cdnfonts.com/css/merge-one',
        },
      ],
    },
  },

  css:
  [
    '@/css/main.css',
  ],

  components:
  [
    { path: '~/components/Buttons' },
    '~/components'
  ],

  modules: 
  [
    '@nuxt/icon',
    '@nuxt/a11y',
    '@nuxt/fonts',
    '@nuxt/hints',
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss'
  ],

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
});