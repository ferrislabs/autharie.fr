import type { Locale } from '../i18n'
import { solutionNav, type ProductSlug, type SolutionNav } from './nav'
import type { TopicId } from './topics'

export interface SolutionCopy {
  /** Page heading, two parts, the second in violet. */
  title: [string, string]
  lead: string
  /** Browser tab and search result. */
  description: string
}

interface SolutionDetails extends Record<Locale, SolutionCopy> {
  slug: string
  icon: string
  topics: TopicId[]
  products: ProductSlug[]
}

export interface Solution extends Omit<SolutionNav, Locale>, Omit<SolutionDetails, Locale> {
  en: SolutionNav['en'] & SolutionCopy
  fr: SolutionNav['fr'] & SolutionCopy
}

const details: SolutionDetails[] = [
  {
    slug: 'founders',
    icon: 'rocket',
    topics: ['growth-path', 'login-branding'],
    products: ['sign-in', 'ai-agents', 'identities'],
    en: {
      title: ['Sign in and security handled,', 'your time on the product.'],
      lead: 'Identity is a project nobody wants to start and everyone has to finish. Autharie gives you a sign in your customers trust and agents you can let work, so you spend your time on what you sell.',
      description: 'For founders: a sign in customers trust, accounts and security ready, AI agents under control, without hiring an identity specialist.',
    },
    fr: {
      title: ['Connexion et sécurité réglées,', 'votre temps sur le produit.'],
      lead: 'L’identité est un chantier que personne ne veut ouvrir et que tout le monde doit finir. Autharie vous donne une connexion à laquelle vos clients font confiance et des agents que vous pouvez laisser travailler, pour passer votre temps sur ce que vous vendez.',
      description: 'Pour les fondateurs : une connexion de confiance, comptes et sécurité prêts, agents IA sous contrôle, sans recruter de spécialiste de l’identité.',
    },
  },
  {
    slug: 'cto',
    icon: 'terminal',
    topics: ['dev-quickstart', 'manifest-apply'],
    products: ['identities', 'access-rules', 'observability'],
    en: {
      title: ['Standards in, no lock-in,', 'and nothing to operate.'],
      lead: 'OpenID Connect, SAML and MCP on the outside, Ferriskey open source on the inside. Your team plugs in the libraries it already uses, keeps rules as code if it wants to, and never wakes up for an identity upgrade.',
      description: 'For CTOs: an IAM on open standards and open source Ferriskey, rules as code, end to end traces, operated for you in Europe.',
    },
    fr: {
      title: ['Des standards, pas d’enfermement,', 'et rien à exploiter.'],
      lead: 'OpenID Connect, SAML et MCP à l’extérieur, Ferriskey open source à l’intérieur. Votre équipe branche les bibliothèques qu’elle utilise déjà, garde les règles en code si elle le souhaite, et n’est jamais réveillée pour une mise à jour d’identité.',
      description: 'Pour les CTO : un IAM sur des standards ouverts et Ferriskey open source, des règles en code, des traces de bout en bout, exploité pour vous en Europe.',
    },
  },
  {
    slug: 'product-owners',
    icon: 'layout-dashboard',
    topics: ['login-branding', 'secure'],
    products: ['sign-in', 'access-rules', 'ai-agents'],
    en: {
      title: ['Decide who sees what,', 'without opening a ticket.'],
      lead: 'Sign in pages that match your product, rules written as sentences you can read, and agents whose limits you set yourself. Changes that used to wait for an engineer take a few minutes.',
      description: 'For product owners: branded sign in, access rules as readable sentences and AI agents with limits you set yourself.',
    },
    fr: {
      title: ['Décidez qui voit quoi,', 'sans ouvrir de ticket.'],
      lead: 'Des pages de connexion à l’image de votre produit, des règles écrites en phrases lisibles, et des agents dont vous fixez vous-même les limites. Ce qui attendait un ingénieur prend quelques minutes.',
      description: 'Pour les product owners : une connexion à vos couleurs, des règles d’accès en phrases lisibles et des agents IA dont vous fixez les limites.',
    },
  },
  {
    slug: 'first-project',
    icon: 'rocket',
    topics: ['growth-path', 'dev-quickstart'],
    products: ['sign-in', 'identities', 'ai-agents'],
    en: {
      title: ['Look like a grown-up product', 'from day one.'],
      lead: 'Sign in, accounts and security are ready in about two minutes, free to start. You focus on your first customers, and the same space grows with you when they arrive.',
      description: 'For a first project: sign in, accounts and security ready in about two minutes, free to start, and room to grow without a rebuild.',
    },
    fr: {
      title: ['Ayez l’air d’un vrai produit', 'dès le premier jour.'],
      lead: 'Connexion, comptes et sécurité sont prêts en deux minutes environ, gratuitement pour démarrer. Vous allez chercher vos premiers clients, et le même espace grandit avec vous quand ils arrivent.',
      description: 'Pour un premier projet : connexion, comptes et sécurité prêts en deux minutes environ, gratuit pour démarrer, et de la place pour grandir sans reconstruire.',
    },
  },
  {
    slug: 'ai-startups',
    icon: 'zap',
    topics: ['audit-trail', 'secure'],
    products: ['ai-agents', 'access-rules', 'observability'],
    en: {
      title: ['Build fast with AI,', 'without leaving the door open.'],
      lead: 'Your product and your agents are built quickly with AI. Autharie gives every agent limited access and shows you what it did, even if nobody on the team is a security expert.',
      description: 'For startups building with AI: every agent with limited access, every action recorded, and a stop button, without a security expert on the team.',
    },
    fr: {
      title: ['Construisez vite avec l’IA,', 'sans laisser la porte ouverte.'],
      lead: 'Votre produit et vos agents se construisent vite, avec l’IA. Autharie donne à chaque agent des accès limités et vous montre ce qu’il a fait, même sans expert sécurité dans l’équipe.',
      description: 'Pour les startups qui construisent avec l’IA : des accès limités pour chaque agent, chaque action tracée et un bouton stop, sans expert sécurité dans l’équipe.',
    },
  },
  {
    slug: 'growing-companies',
    icon: 'users',
    topics: ['identity', 'four-eyes'],
    products: ['identities', 'security', 'access-rules'],
    en: {
      title: ['Bring AI into your teams,', 'safely.'],
      lead: 'Speed up with agents while keeping control: who may do what, a complete record of every action, and identity data that stays in Europe.',
      description: 'For growing companies: AI agents in your teams with clear rights, a complete audit trail, organisations by level and data hosted in Europe.',
    },
    fr: {
      title: ['Faites entrer l’IA dans vos équipes,', 'en sécurité.'],
      lead: 'Accélérez avec des agents en gardant le contrôle : qui peut faire quoi, une trace complète de chaque action, et des données d’identité qui restent en Europe.',
      description: 'Pour les PME qui accélèrent : des agents IA dans vos équipes avec des droits clairs, une piste d’audit complète, des organisations par niveau et des données hébergées en Europe.',
    },
  },
  {
    slug: 'ai-platform',
    icon: 'network',
    topics: ['secure', 'manifest-apply'],
    products: ['identities', 'access-rules', 'ai-agents'],
    en: {
      title: ['Identity and rules', 'for your in-house agents.'],
      lead: 'Your internal AI platform needs to know who each user and each agent is, and what they are allowed to do. Autharie and Ferriskey provide that layer, so your team builds the platform, not the plumbing.',
      description: 'For teams building an internal AI platform: identity, delegation and access rules for every user and agent, on open standards.',
    },
    fr: {
      title: ['Identité et règles', 'pour vos agents internes.'],
      lead: 'Votre plateforme IA interne doit savoir qui est chaque utilisateur et chaque agent, et ce qu’il a le droit de faire. Autharie et Ferriskey fournissent cette couche, votre équipe construit la plateforme, pas la tuyauterie.',
      description: 'Pour les équipes qui construisent une plateforme IA interne : identité, délégation et règles d’accès pour chaque utilisateur et chaque agent, sur des standards ouverts.',
    },
  },
  {
    slug: 'b2b-saas',
    icon: 'app-window',
    topics: ['tenant-sso', 'identity'],
    products: ['sign-in', 'identities', 'security'],
    en: {
      title: ['Close the deal', 'when the customer asks for SSO.'],
      lead: 'Larger customers ask for SSO with their own directory before they sign. Each customer organisation gets its own sign in, routed by email domain, and sees only its own users and settings.',
      description: 'For B2B SaaS: SSO per customer with SAML or OpenID Connect, routing by email domain and each customer isolated in its own organisation.',
    },
    fr: {
      title: ['Signez le contrat', 'quand le client demande le SSO.'],
      lead: 'Les gros clients demandent un SSO avec leur annuaire avant de signer. Chaque organisation cliente a sa propre connexion, orientée selon le domaine e-mail, et ne voit que ses utilisateurs et ses réglages.',
      description: 'Pour les SaaS B2B : SSO par client en SAML ou OpenID Connect, orientation selon le domaine e-mail et chaque client isolé dans sa propre organisation.',
    },
  },
  {
    slug: 'associations',
    icon: 'users',
    topics: ['member-sso', 'login-branding'],
    products: ['identities', 'sign-in', 'security'],
    en: {
      title: ['Open the right tools', 'to the right people.'],
      lead: 'People keep a single login across your tools, and you decide who opens which tool by role. When a volunteer leaves, one change closes every door.',
      description: 'For associations: one account across your tools for members, volunteers and staff, access by role, and backups and updates handled for you.',
    },
    fr: {
      title: ['Ouvrez les bons outils', 'aux bonnes personnes.'],
      lead: 'Chacun garde une seule connexion pour tous vos outils, et vous décidez par rôle qui ouvre quoi. Quand un bénévole part, un seul changement ferme toutes les portes.',
      description: 'Pour les associations : un seul compte pour tous vos outils, adhérents, bénévoles et salariés, des accès par rôle, sauvegardes et mises à jour prises en charge.',
    },
  },
  {
    slug: 'data-in-france',
    icon: 'database',
    topics: ['data-residency', 'regions'],
    products: ['identities', 'security', 'observability'],
    en: {
      title: ['Your users’ data,', 'kept in France.'],
      lead: 'Accounts, sessions and archives live in a cluster in France, ours or yours. Autharie sends instructions and reads status, and never holds your users.',
      description: 'For data that must stay in France: accounts, sessions and archives in a French cluster, ours or yours, operated by a French company.',
    },
    fr: {
      title: ['Les données de vos utilisateurs,', 'gardées en France.'],
      lead: 'Comptes, sessions et archives vivent dans un cluster en France, le nôtre ou le vôtre. Autharie envoie des instructions et lit un statut, sans jamais détenir vos utilisateurs.',
      description: 'Pour des données qui doivent rester en France : comptes, sessions et archives dans un cluster français, le nôtre ou le vôtre, exploité par une société française.',
    },
  },
  {
    slug: 'multi-site-groups',
    icon: 'network',
    topics: ['identity', 'identity-rightsizing'],
    products: ['identities', 'access-rules', 'security'],
    en: {
      title: ['One group, many sites,', 'one place to manage access.'],
      lead: 'A group with several brands, regions and sites keeps one realm. Each organisation manages its own people, applications and settings, and nothing outside it.',
      description: 'For groups with several brands, regions or sites: one realm, nested organisations, delegated administration and permissions reviewed over time.',
    },
    fr: {
      title: ['Un groupe, plusieurs sites,', 'un seul endroit pour les accès.'],
      lead: 'Un groupe avec plusieurs enseignes, régions et sites garde un seul realm. Chaque organisation gère ses utilisateurs, ses applications et ses réglages, et rien en dehors.',
      description: 'Pour les groupes à plusieurs enseignes, régions ou sites : un realm, des organisations imbriquées, une administration déléguée et des permissions revues dans le temps.',
    },
  },
]

/** Menu labels and page copy, in the menu order. */
export const solutions: Solution[] = solutionNav.map((nav) => {
  const page = details.find((d) => d.slug === nav.slug)
  if (!page) throw new Error(`No page copy for solution ${nav.slug}`)
  return { ...nav, ...page, en: { ...nav.en, ...page.en }, fr: { ...nav.fr, ...page.fr } }
})

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug)
