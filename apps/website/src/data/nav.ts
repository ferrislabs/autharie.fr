import type { Locale } from '../i18n'

/**
 * What the header menus need, and nothing more: the header ships to every page,
 * so the page copy stays in products.ts and solutions.ts.
 */

export type ProductSlug = 'ai-agents' | 'identities' | 'sign-in' | 'access-rules' | 'security' | 'observability'

export type SolutionGroup = 'role' | 'stage' | 'need'

export const solutionGroups: SolutionGroup[] = ['role', 'stage', 'need']

export interface ProductNav extends Record<Locale, { name: string; tagline: string }> {
  slug: ProductSlug
  isNew?: boolean
}

export interface SolutionNav extends Record<Locale, { menu: string }> {
  slug: string
  group: SolutionGroup
}

export const productNav: ProductNav[] = [
  {
    slug: 'ai-agents',
    isNew: true,
    en: { name: 'AI agents', tagline: 'Limited rights, full record and a stop button' },
    fr: { name: 'Agents IA', tagline: 'Droits limités, traces et bouton stop' },
  },
  {
    slug: 'identities',
    en: { name: 'Identities', tagline: 'Users, services and agents in one directory' },
    fr: { name: 'Identités', tagline: 'Utilisateurs, services et agents dans un annuaire' },
  },
  {
    slug: 'sign-in',
    en: { name: 'Sign in', tagline: 'Passkeys, two-factor, SAML SSO, OpenID Connect' },
    fr: { name: 'Connexion', tagline: 'Passkeys, 2FA, SSO SAML, OpenID Connect' },
  },
  {
    slug: 'access-rules',
    en: { name: 'Access rules', tagline: 'As blocks for everyone, as code for your tech team' },
    fr: { name: 'Règles d’accès', tagline: 'En blocs pour tous, en code pour la tech' },
  },
  {
    slug: 'security',
    en: { name: 'Security', tagline: 'Privilege escalation and audits with Seawatch' },
    fr: { name: 'Sécurité', tagline: 'Élévations de privilèges et audit avec Seawatch' },
  },
  {
    slug: 'observability',
    en: { name: 'Observability', tagline: 'Logs, traces and alerts, end to end' },
    fr: { name: 'Observabilité', tagline: 'Journaux, traces et alertes' },
  },
]

export const solutionNav: SolutionNav[] = [
  { slug: 'founders', group: 'role', en: { menu: 'Founders' }, fr: { menu: 'Fondateurs' } },
  { slug: 'cto', group: 'role', en: { menu: 'CTOs' }, fr: { menu: 'CTO' } },
  { slug: 'product-owners', group: 'role', en: { menu: 'Product owners' }, fr: { menu: 'Product owners' } },
  { slug: 'first-project', group: 'stage', en: { menu: 'A first project' }, fr: { menu: 'Un premier projet' } },
  { slug: 'ai-startups', group: 'stage', en: { menu: 'Startups building with AI' }, fr: { menu: 'Startups qui construisent avec l’IA' } },
  { slug: 'growing-companies', group: 'stage', en: { menu: 'Growing companies' }, fr: { menu: 'PME qui accélèrent' } },
  { slug: 'ai-platform', group: 'stage', en: { menu: 'Your own AI platform' }, fr: { menu: 'Votre propre plateforme IA' } },
  { slug: 'b2b-saas', group: 'need', en: { menu: 'B2B SaaS' }, fr: { menu: 'SaaS B2B' } },
  { slug: 'associations', group: 'need', en: { menu: 'Associations' }, fr: { menu: 'Associations' } },
  { slug: 'data-in-france', group: 'need', en: { menu: 'Data in France' }, fr: { menu: 'Données en France' } },
  { slug: 'multi-site-groups', group: 'need', en: { menu: 'Multi-site groups' }, fr: { menu: 'Groupes multi-sites' } },
]

export const solutionsIn = (group: SolutionGroup) => solutionNav.filter((s) => s.group === group)
