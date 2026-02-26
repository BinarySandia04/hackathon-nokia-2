// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      apiUrl: process.env.NUXT_PUBLIC_API_BASE || 'https://hackaton.es'
    }
  },

  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@vueuse/nuxt',
    '@nuxtjs/i18n',
    'nuxt-mapbox'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/api/**': {
      cors: true
    }
  },

  compatibilityDate: '2024-07-11',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  i18n: {
    locales: [
      { code: 'en', iso: 'en-US', name: 'English', file: 'en.json' },
      { code: 'es', iso: 'es-ES', name: 'Spanish', file: 'es.json' }
    ],
    defaultLocale: 'en',
    langDir: 'locales/'
  },
  
  mapbox: {
    accessToken: 'pk.eyJ1IjoicHJvcGVyYXRlIiwiYSI6ImNsMXdvcmk0bTAyNHkzanFwbDF4NXVsY3YifQ.ze75ncd4hTN1pMIlY0DuJA'
  },
})