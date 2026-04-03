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
    'primeicons/primeicons.css',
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
    '@primevue/nuxt-module',
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss'
  ],

  primevue: 
  {
    usePrimeVue: true,
    autoImport: true,
    options: {
      ripple: false,
      theme: {
        preset: TallyPreset,
        options: {
          darkModeSelector: 'system'
        }
      }
    },
    components: {
      prefix: 'Prime',
      include: '*' 
    },
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
});