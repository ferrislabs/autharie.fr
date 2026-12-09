import type { Locale } from '../i18n'
import { productNav, type ProductNav, type ProductSlug } from './nav'
import type { TopicId } from './topics'

export type { ProductSlug }

/** A live product moment shown under the page header. */
export type ProductShowcase = 'agent-control' | 'identity-panel' | 'agent-policy'

export interface Capability {
  icon: string
  title: string
  text: string
}

export interface ProductCopy {
  /** Page heading, two parts, the second in violet. */
  title: [string, string]
  lead: string
  /** Browser tab and search result. */
  description: string
  capabilities: Capability[]
}

export interface ProductTopic {
  id: TopicId
  /** Anchor the menu can link to. */
  anchor?: string
}

interface ProductDetails extends Record<Locale, ProductCopy> {
  slug: ProductSlug
  showcase?: ProductShowcase
  topics: ProductTopic[]
}

export interface Product extends Omit<ProductNav, Locale>, Omit<ProductDetails, Locale> {
  en: ProductNav['en'] & ProductCopy
  fr: ProductNav['fr'] & ProductCopy
}

const details: ProductDetails[] = [
  {
    slug: 'ai-agents',
    showcase: 'agent-control',
    topics: [{ id: 'audit-trail' }, { id: 'observe-alerts' }],
    en: {
      title: ['Let your agents work,', 'and keep the last word.'],
      lead: 'Each agent gets its own identity and only the access its task needs. You see every action it takes, and you can stop it by hand or automatically before it causes damage.',
      description: 'An identity, limited rights, a complete record and a stop button for every AI agent. Autharie never runs your agents, it controls what they may do.',
      capabilities: [
        { icon: 'key', title: 'An identity per agent', text: 'Each agent signs in as itself, acting for a person or a service, never with a shared key.' },
        { icon: 'lock', title: 'Only the access it needs', text: 'Rights scoped to the task and for a limited time, granted by delegation from a real person.' },
        { icon: 'scroll', title: 'Every action recorded', text: 'Who asked, which agent acted, which tool it called, and the rule that allowed or blocked it.' },
        { icon: 'zap', title: 'A stop button that works', text: 'Cut an agent or a sub-agent by hand, or let a rule cut it as soon as it goes beyond its limits.' },
      ],
    },
    fr: {
      title: ['Laissez vos agents travailler,', 'gardez le dernier mot.'],
      lead: 'Chaque agent a sa propre identité et seulement les accès dont sa tâche a besoin. Vous voyez chacune de ses actions, et vous pouvez l’arrêter à la main ou automatiquement avant qu’il ne fasse de dégâts.',
      description: 'Une identité, des droits limités, des traces complètes et un bouton stop pour chaque agent IA. Autharie ne fait pas tourner vos agents, il contrôle ce qu’ils ont le droit de faire.',
      capabilities: [
        { icon: 'key', title: 'Une identité par agent', text: 'Chaque agent se connecte en son nom, pour une personne ou un service, jamais avec une clé partagée.' },
        { icon: 'lock', title: 'Seulement les accès utiles', text: 'Des droits limités à la tâche et dans le temps, délégués par une vraie personne.' },
        { icon: 'scroll', title: 'Chaque action tracée', text: 'Qui a demandé, quel agent a agi, quel outil il a appelé, et la règle qui l’a autorisé ou bloqué.' },
        { icon: 'zap', title: 'Un bouton stop qui marche', text: 'Coupez un agent ou un sous-agent à la main, ou laissez une règle le couper dès qu’il dépasse ses limites.' },
      ],
    },
  },
  {
    slug: 'identities',
    showcase: 'identity-panel',
    topics: [{ id: 'identity', anchor: 'organisations' }, { id: 'tenant-sso' }, { id: 'identity-growth' }],
    en: {
      title: ['Users, services and agents,', 'in one directory.'],
      lead: 'People, the applications that call your APIs and the AI agents that act for them each get their own identity, their own rights and a clear line of delegation.',
      description: 'One directory for users, service accounts and AI agents, with organisations, roles and delegation. Built on Ferriskey, hosted in Europe.',
      capabilities: [
        { icon: 'users', title: 'Users', text: 'Accounts, groups and roles, with the sign in methods your customers expect.' },
        { icon: 'server', title: 'Service accounts', text: 'Your applications and jobs call your APIs with their own credentials, not a person’s.' },
        { icon: 'branch', title: 'Delegation', text: 'An agent acts for someone, with fewer rights than that person, and the link is kept.' },
        { icon: 'network', title: 'Organisations', text: 'Group, subsidiaries, branches and teams, each one managing its own people and apps.' },
      ],
    },
    fr: {
      title: ['Utilisateurs, services et agents,', 'dans un seul annuaire.'],
      lead: 'Les personnes, les applications qui appellent vos API et les agents IA qui agissent pour elles ont chacun leur identité, leurs droits et une délégation claire.',
      description: 'Un seul annuaire pour vos utilisateurs, comptes de service et agents IA, avec organisations, rôles et délégation. Construit sur Ferriskey, hébergé en Europe.',
      capabilities: [
        { icon: 'users', title: 'Utilisateurs', text: 'Comptes, groupes et rôles, avec les méthodes de connexion qu’attendent vos clients.' },
        { icon: 'server', title: 'Comptes de service', text: 'Vos applications et vos tâches appellent vos API avec leurs propres accès, pas ceux d’une personne.' },
        { icon: 'branch', title: 'Délégation', text: 'Un agent agit pour quelqu’un, avec moins de droits que cette personne, et le lien est conservé.' },
        { icon: 'network', title: 'Organisations', text: 'Groupe, filiales, agences et équipes, chacun gère ses utilisateurs et ses applications.' },
      ],
    },
  },
  {
    slug: 'sign-in',
    topics: [{ id: 'login-branding', anchor: 'branding' }, { id: 'auth-flow' }, { id: 'dev-quickstart' }],
    en: {
      title: ['The sign in demanding customers expect,', 'ready on day one.'],
      lead: 'Passkeys, two-factor, single sign on with SAML, Google and company directories, on pages and emails that carry your brand. Your team keeps shipping the product.',
      description: 'Passkeys, two-factor, SAML SSO, OpenID Connect, social sign in and identity providers, with your theme on sign in pages and emails.',
      capabilities: [
        { icon: 'smartphone', title: 'Passkeys and two-factor', text: 'Sign in without a password, or add a second factor where the risk calls for it.' },
        { icon: 'plug', title: 'SSO with SAML and OpenID Connect', text: 'Your customers bring their company directory, your apps use the standard they already know.' },
        { icon: 'globe', title: 'Google and identity providers', text: 'Social sign in and existing providers, brokered by Ferriskey, with user federation.' },
        { icon: 'app-window', title: 'Your theme everywhere', text: 'Logo, colours, language and wording on sign in, sign up, reset and every email.' },
      ],
    },
    fr: {
      title: ['La connexion qu’attendent les clients exigeants,', 'prête dès le premier jour.'],
      lead: 'Passkeys, double authentification, SSO avec SAML, Google et annuaires d’entreprise, sur des pages et des e-mails à vos couleurs. Votre équipe continue de livrer le produit.',
      description: 'Passkeys, double authentification, SSO SAML, OpenID Connect, connexion sociale et fournisseurs d’identité, avec votre thème sur les pages de connexion et les e-mails.',
      capabilities: [
        { icon: 'smartphone', title: 'Passkeys et double authentification', text: 'Connexion sans mot de passe, ou un second facteur là où le risque l’impose.' },
        { icon: 'plug', title: 'SSO avec SAML et OpenID Connect', text: 'Vos clients apportent leur annuaire d’entreprise, vos applications utilisent le standard qu’elles connaissent.' },
        { icon: 'globe', title: 'Google et fournisseurs d’identité', text: 'Connexion sociale et fournisseurs existants, relayés par Ferriskey, avec fédération d’utilisateurs.' },
        { icon: 'app-window', title: 'Votre thème partout', text: 'Logo, couleurs, langue et textes sur la connexion, l’inscription, la réinitialisation et chaque e-mail.' },
      ],
    },
  },
  {
    slug: 'access-rules',
    showcase: 'agent-policy',
    topics: [{ id: 'secure' }, { id: 'four-eyes' }],
    en: {
      title: ['Write who may do what,', 'in plain sentences.'],
      lead: 'Who, under which conditions, what it may do and what it may never do. A rule is checked on every action, for people and agents alike, and every decision keeps the rule that made it.',
      description: 'Access rules for users and AI agents, built as blocks or kept as policy as code. Every decision is explained and recorded.',
      capabilities: [
        { icon: 'layout-dashboard', title: 'Blocks for everyone', text: 'Build a rule as a sentence: who, if, then. No query language to learn.' },
        { icon: 'terminal', title: 'Code for your tech team', text: 'The same rules kept as policy as code, reviewed and versioned with the rest.' },
        { icon: 'clock', title: 'Conditions that matter', text: 'Identity, network, time of day, device: access follows the context.' },
        { icon: 'check', title: 'Decisions explained', text: 'Allowed or blocked, always with the reason and the rule that applied.' },
      ],
    },
    fr: {
      title: ['Écrivez qui peut faire quoi,', 'en phrases simples.'],
      lead: 'Qui, sous quelles conditions, ce qu’il peut faire et ce qu’il ne fera jamais. Une règle se vérifie à chaque action, pour les personnes comme pour les agents, et chaque décision garde la règle qui l’a prise.',
      description: 'Des règles d’accès pour vos utilisateurs et vos agents IA, construites en blocs ou gardées en policy as code. Chaque décision est expliquée et tracée.',
      capabilities: [
        { icon: 'layout-dashboard', title: 'Des blocs pour tous', text: 'Construisez une règle comme une phrase : qui, si, alors. Aucun langage à apprendre.' },
        { icon: 'terminal', title: 'Du code pour la tech', text: 'Les mêmes règles en policy as code, relues et versionnées avec le reste.' },
        { icon: 'clock', title: 'Les conditions qui comptent', text: 'Identité, réseau, heure, appareil : l’accès suit le contexte.' },
        { icon: 'check', title: 'Des décisions expliquées', text: 'Autorisé ou bloqué, toujours avec la raison et la règle appliquée.' },
      ],
    },
  },
  {
    slug: 'security',
    topics: [{ id: 'secure-governance' }, { id: 'identity-rightsizing' }, { id: 'audit-trail', anchor: 'audit' }],
    en: {
      title: ['Security that keeps watch,', 'so your team does not have to.'],
      lead: 'Seawatch, the audit module of Ferriskey, reviews sensitive accounts and permission changes continuously. What looks wrong becomes a finding you can act on, and every change stays on record.',
      description: 'Event analysis, privilege escalation prevention, permission audits with Seawatch and a complete audit log, for users, services and agents.',
      capabilities: [
        { icon: 'shield', title: 'Privilege escalation blocked', text: 'A role granted outside the usual path is flagged as it happens, and can be reverted.' },
        { icon: 'activity', title: 'Unusual sign ins', text: 'An admin in two countries at once, a burst of failures: the signal reaches you.' },
        { icon: 'rotate', title: 'Permissions nobody uses', text: 'Roles left unused for months, listed by person, reduced in one approval.' },
        { icon: 'archive', title: 'An audit log you can export', text: 'Who changed what and when, filtered and exported in one step.' },
      ],
    },
    fr: {
      title: ['Une sécurité qui veille,', 'pour que votre équipe n’ait pas à le faire.'],
      lead: 'Seawatch, le module d’audit de Ferriskey, passe en revue en continu les comptes sensibles et les changements de droits. Ce qui cloche devient un constat sur lequel agir, et chaque changement reste consigné.',
      description: 'Analyse des événements, prévention des élévations de privilèges, audit des permissions avec Seawatch et journal d’audit complet, pour utilisateurs, services et agents.',
      capabilities: [
        { icon: 'shield', title: 'Élévations de privilèges bloquées', text: 'Un rôle accordé hors du circuit habituel est signalé au moment où il l’est, et peut être annulé.' },
        { icon: 'activity', title: 'Connexions inhabituelles', text: 'Un admin dans deux pays à la fois, une rafale d’échecs : le signal vous parvient.' },
        { icon: 'rotate', title: 'Les permissions inutilisées', text: 'Les rôles oubliés depuis des mois, listés par personne, réduits en une validation.' },
        { icon: 'archive', title: 'Un journal d’audit exportable', text: 'Qui a changé quoi et quand, filtré et exporté en une étape.' },
      ],
    },
  },
  {
    slug: 'observability',
    topics: [{ id: 'observe-logs' }, { id: 'observe-alerts' }, { id: 'observe-load' }],
    en: {
      title: ['Follow every request,', 'from the person to the tool.'],
      lead: 'Logs, traces and metrics for every sign in and every agent action, end to end. The events that matter reach your team in Slack, Discord, by email or through a webhook.',
      description: 'Logs, traces, metrics and alerts for your users, services and AI agents, with notifications in Slack, Discord, email or webhooks.',
      capabilities: [
        { icon: 'scroll', title: 'Logs', text: 'Live view and history, filtered by level, client or user.' },
        { icon: 'branch', title: 'Traces', text: 'One request followed from the person to the agent to the tool it called.' },
        { icon: 'cpu', title: 'Metrics', text: 'Load per instance, sign ins by application, most active people.' },
        { icon: 'zap', title: 'Alerts', text: 'Rules on the signals that matter, sent where your team already reads.' },
      ],
    },
    fr: {
      title: ['Suivez chaque requête,', 'de la personne jusqu’à l’outil.'],
      lead: 'Journaux, traces et métriques pour chaque connexion et chaque action d’agent, de bout en bout. Les événements importants arrivent à votre équipe dans Slack, Discord, par e-mail ou par webhook.',
      description: 'Journaux, traces, métriques et alertes pour vos utilisateurs, services et agents IA, avec notifications dans Slack, Discord, par e-mail ou par webhook.',
      capabilities: [
        { icon: 'scroll', title: 'Journaux', text: 'Vue en direct et historique, filtrés par niveau, client ou utilisateur.' },
        { icon: 'branch', title: 'Traces', text: 'Une requête suivie de la personne à l’agent, jusqu’à l’outil appelé.' },
        { icon: 'cpu', title: 'Métriques', text: 'Charge par instance, connexions par application, personnes les plus actives.' },
        { icon: 'zap', title: 'Alertes', text: 'Des règles sur les signaux qui comptent, envoyées là où votre équipe lit déjà.' },
      ],
    },
  },
]

/** Menu labels and page copy, in the menu order. */
export const products: Product[] = productNav.map((nav) => {
  const page = details.find((d) => d.slug === nav.slug)
  if (!page) throw new Error(`No page copy for product ${nav.slug}`)
  return { ...nav, ...page, en: { ...nav.en, ...page.en }, fr: { ...nav.fr, ...page.fr } }
})

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug)
