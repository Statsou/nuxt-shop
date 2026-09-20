// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['~/assets/scss/main.scss'],
  devtools: { enabled: true },

  devServer: {
    port: 8083,
    host: '127.0.0.1'
  },

  modules: [
    '@nuxt/a11y',
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    '@pinia/nuxt'
  ],

  icon: {
    customCollections: [
      {
        prefix: 'custom',
        dir: './app/assets/icons',
      },
    ],
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/scss/global/_colors.scss" as *;
            @use "~/assets/scss/global/_mixins.scss" as *;
          `,
        },
      },
    },
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'ru'
      }
    },
    pageTransition: {
      name: 'page',
      mode: 'out-in'
    },
    layoutTransition: {
      name: 'layout',
      mode: 'out-in'
    }
  },

  fonts: {
    families: [
      {
        name: 'Poppins',
        provider: 'fontsource',
        // 700 под вопросом
        weights: [400, 500, 600],
      },
    ],
  },
})
