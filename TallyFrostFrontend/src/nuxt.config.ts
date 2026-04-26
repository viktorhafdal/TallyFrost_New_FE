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
    '@/assets/css/main.css',
  ],

  components:
  [
    { path: '@/components/Buttons' },
    '~/components'
  ],

  modules: 
  [
    '@nuxt/ui',
    '@nuxt/a11y',
    '@nuxt/hints',
    '@pinia/nuxt',
  ],

  ui: {
    prefix: 'Nui',
    fonts: true,
    colorMode: false,
    theme: {
      colors: [
        'primary',
        'secondary',
        'info',
        'success',
        'warning',
        'error', 
      ],
    },
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
});
