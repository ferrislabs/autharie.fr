import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import { thumbnailIntegration } from '@explainer/thumbnail/integration'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import { thumbnailPages } from './src/seo/thumbnail-pages'

/** Absolute URLs (canonical, Open Graph, sitemap) need the real origin. */
export const SITE = process.env.PUBLIC_WEBSITE_URL || 'https://autharie.fr'

/**
 * Pages from the first version of the site. A dynamic redirect needs the same
 * params on both sides, so each old slug is listed with where it goes now.
 */
const retiredPages: Record<string, Record<string, string>> = {
  products: {
    deploy: '/',
    identity: '/product/identities',
    operate: '/',
    observe: '/product/observability',
    secure: '/product/security',
    regions: '/solutions/data-in-france',
  },
  solutions: {
    'platform-engineers': '/solutions/cto',
    developers: '/solutions/cto',
    'security-compliance': '/product/security',
    'product-teams': '/solutions/product-owners',
    startups: '/solutions/ai-startups',
    enterprise: '/solutions/growing-companies',
    'financial-services': '/',
    healthcare: '/',
    'public-sector': '/solutions/data-in-france',
  },
}

const localized = (locale: '' | '/fr', path: string) => (path === '/' ? locale || '/' : `${locale}${path}`)

const retiredRedirects = Object.fromEntries(
  Object.entries(retiredPages).flatMap(([section, slugs]) =>
    Object.entries(slugs).flatMap(([slug, target]) => [
      [`/${section}/${slug}`, localized('', target)],
      [`/fr/${section}/${slug}`, localized('/fr', target)],
    ]),
  ),
)

export default defineConfig({
  site: SITE,
  redirects: {
    ...retiredRedirects,
    '/about': '/',
    '/fr/about': '/fr',
    '/europe': '/',
    '/fr/europe': '/fr',
    '/pricing': '/',
    '/fr/pricing': '/fr',
    '/simulator': '/',
    '/fr/simulator': '/fr',
  },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } },
      filter: (page) => !page.includes('/404'),
    }),
    thumbnailIntegration({
      appName: 'Autharie',
      variant: 'brand',
      content: { type: 'static', pages: thumbnailPages },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    envDir: '../../',
    optimizeDeps: {
      // Dependencies of the shared UI package. Vite finds them only when a page
      // first imports them, then re-optimizes mid-session; a running dev server
      // can be left serving pages that point at dependencies it no longer has
      // (504 Outdated Optimize Dep) and every React component stops working.
      // Declaring them keeps the set complete from the start.
      include: [
        '@explainer/ui > clsx',
        '@explainer/ui > tailwind-merge',
        '@explainer/ui > class-variance-authority',
        '@explainer/ui > @radix-ui/react-slot',
        '@explainer/ui > @radix-ui/react-dropdown-menu',
        '@explainer/ui > @iconify/react',
      ],
    },
  },
})
