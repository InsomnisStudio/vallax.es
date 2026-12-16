// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";
// https://astro.build/config
export default defineConfig({
  site: "https://vallax.es",
  base: "/",

  vite: {
    plugins: [tailwindcss()],
  },

  // Removed pages (paid-ads landing, feature proposals): old links land on the home.
  redirects: {
    "/proposals": "/es/",
    ...Object.fromEntries(
      ["es", "en", "fr", "it", "pl"].flatMap((lang) => [
        [`/${lang}/app`, `/${lang}/`],
        [`/${lang}/proposals`, `/${lang}/`],
      ]),
    ),
  },

  prefetch: {
    prefetchAll: true,
  },

  i18n: {
    locales: ["en", "es", "fr", "it", "pl"],
    defaultLocale: "es",
    routing: {
      prefixDefaultLocale: true,
    },
  },

  integrations: [
    sitemap(),
    starlight({
      title: "Vallax",
      favicon: "/favicon.svg",
      customCss: ["./src/assets/css/starlight.css"],
      logo: {
        dark: "./src/assets/vallax-logo.svg",
        light: "./src/assets/vallax-logo-light.svg",
        alt: "Vallax",
      },
      components: {
        Head: "./src/components/starlight/Head.astro",
        LanguageSelect: "./src/components/starlight/LanguageSelect.astro",
      },
      social: [
        {
          icon: "external",
          label: "Web de Vallax",
          href: "https://www.vallax.es",
        },
        {
          icon: "telegram",
          label: "Comunidad de Vallax",
          href: "https://t.me/vallax_group",
        },
        {
          icon: "instagram",
          label: "Instagram",
          href: "https://www.instagram.com/vallax.es/",
        },
        {
          icon: "youtube",
          label: "YouTube",
          href: "https://www.youtube.com/@vallax-app",
        },
      ],
      sidebar: [
        {
          label: "Primeros pasos",
          translations: { en: "Get started", fr: "Premiers pas", it: "Primi passi", pl: "Pierwsze kroki" },
          items: [{ slug: "docs/guides/start" }, { slug: "docs/guides/first-alert" }],
        },
        {
          label: "Usar Vallax",
          translations: { en: "Using Vallax", fr: "Utiliser Vallax", it: "Usare Vallax", pl: "Korzystanie z Vallax" },
          items: [
            { slug: "docs/guides/search-filters" },
            { slug: "docs/guides/alerts" },
            { slug: "docs/guides/price-check" },
            { slug: "docs/guides/ai-assistant" },
          ],
        },
        {
          label: "Tu cuenta",
          translations: { en: "Your account", fr: "Votre compte", it: "Il tuo account", pl: "Twoje konto" },
          items: [
            { slug: "docs/guides/plans" },
            { slug: "docs/guides/ai-tokens" },
            { slug: "docs/guides/points" },
          ],
        },
        {
          label: "Ayuda",
          translations: { en: "Help", fr: "Aide", it: "Aiuto", pl: "Pomoc" },
          items: [{ slug: "docs/guides/limits" }],
        },
      ],
    }),
  ],
});
