import type { Locale } from '../i18n'

export interface Strength {
  icon: string
  title: string
  text: string
  /** The mechanism behind the claim, one sentence. */
  how: string
}

export interface Question {
  q: string
  a: string
}

export interface PitchCopy {
  strengths: Strength[]
  faq: Question[]
}

export interface Pitch extends Record<Locale, PitchCopy> {
  /** Show the "encrypted to your browser" diagram. */
  sealed?: boolean
}

/**
 * What each audience gets from Autharie, in its own words. Every "how" names a
 * mechanism that exists in the product today; check the Autharie ADRs before
 * adding one.
 */
export const pitches: Record<string, Pitch> = {
  founders: {
    en: {
      strengths: [
        { icon: 'rocket', title: 'Ready before your first customer', text: 'A working sign in, accounts and roles in about two minutes, free to start.', how: 'Each free space is its own FerrisKey instance, with every feature available within a quota.' },
        { icon: 'shield', title: 'Security reviews you can pass', text: 'Passkeys, two-factor, SAML SSO and an audit log are there when a larger customer sends a questionnaire.', how: 'Every administrative change and access decision is recorded with its author and date, and exported in one step.' },
        { icon: 'zap', title: 'Agents that cannot go rogue', text: 'An assistant works with the rights you give it, and a stop button cuts it at once.', how: 'A blocked agent is refused at the gateway and its client is disabled, so it gets no new token.' },
        { icon: 'archive', title: 'No lock-in, even if we part ways', text: 'Your identity engine is open source and your data is ordinary Postgres.', how: 'Leaving means taking a database dump and the FerrisKey container image.' },
      ],
      faq: [
        { q: 'Do I need someone technical to set it up?', a: 'Someone who can paste an address into an OpenID Connect library is enough. Rules are written as sentences in the console, and we run upgrades, backups and monitoring.' },
        { q: 'What does it cost?', a: 'Starting is free, with no credit card. Premium adds capacity and higher quotas, and is available on request during the private beta.' },
        { q: 'What happens when we grow?', a: 'The same instance moves to more capacity or to your own cluster, with the same address and configuration. Your applications do not change.' },
      ],
    },
    fr: {
      strengths: [
        { icon: 'rocket', title: 'Prêt avant votre premier client', text: 'Une connexion qui fonctionne, des comptes et des rôles en deux minutes environ, gratuitement pour démarrer.', how: 'Chaque espace gratuit est sa propre instance FerrisKey, avec toutes les fonctions disponibles dans la limite d’un quota.' },
        { icon: 'shield', title: 'Des revues de sécurité réussies', text: 'Passkeys, double authentification, SSO SAML et journal d’audit sont là quand un gros client envoie son questionnaire.', how: 'Chaque changement d’administration et chaque décision d’accès est consigné avec son auteur et sa date, et exporté en une étape.' },
        { icon: 'zap', title: 'Des agents qui ne dérapent pas', text: 'Un assistant travaille avec les droits que vous lui donnez, et un bouton stop le coupe aussitôt.', how: 'Un agent bloqué est refusé par la passerelle et son client est désactivé : il n’obtient plus de jeton.' },
        { icon: 'archive', title: 'Aucun enfermement, même si on se quitte', text: 'Votre moteur d’identité est open source et vos données sont dans un Postgres ordinaire.', how: 'Partir, c’est prendre un dump de la base et l’image conteneur de FerrisKey.' },
      ],
      faq: [
        { q: 'Faut-il un profil technique pour l’installer ?', a: 'Quelqu’un qui sait coller une adresse dans une bibliothèque OpenID Connect suffit. Les règles s’écrivent en phrases dans la console, et nous gérons mises à jour, sauvegardes et supervision.' },
        { q: 'Combien ça coûte ?', a: 'Démarrer est gratuit, sans carte bancaire. Premium ajoute de la capacité et des quotas plus élevés, sur demande pendant la bêta privée.' },
        { q: 'Que se passe-t-il quand on grandit ?', a: 'La même instance passe à plus de capacité ou sur votre propre cluster, avec la même adresse et la même configuration. Vos applications ne changent pas.' },
      ],
    },
  },

  cto: {
    sealed: true,
    en: {
      strengths: [
        { icon: 'lock', title: 'End-to-end encryption to the browser', text: 'Users and applications read in the console are encrypted in your cluster for the browser that asked. Our servers relay ciphertext.', how: 'A one-time RSA-OAEP key per request, results sealed with AES-GCM, handed over once and deleted.' },
        { icon: 'server', title: 'No credential to your instance on our side', text: 'Our control plane cannot reach your instance. Your data plane pulls its instructions and reports status.', how: 'Pull model over the data plane bus: nothing inbound to your cluster, no admin token stored by Autharie.' },
        { icon: 'terminal', title: 'Agent policies in Cedar', text: 'Rules are written in an open policy language, reviewed and versioned like the rest of your code.', how: 'An MCP gateway enforces every call; FerrisKey evaluates the Cedar policy and the decision is logged with the rule.' },
        { icon: 'branch', title: 'Delegation on a standard', text: 'An agent acts for a person with fewer rights, and the chain is visible in every token.', how: 'OAuth 2.0 Token Exchange (RFC 8693) with the act claim, on top of OpenID Connect, DCR and CIMD.' },
        { icon: 'archive', title: 'Backups encrypted, keys in a key manager', text: 'Archives are encrypted at rest and their keys rotate without rewriting history.', how: 'Server-side encryption is mandatory; data keys are wrapped by OpenBao, Vault or a cloud KMS and versioned.' },
        { icon: 'cpu', title: 'Open source, written in Rust', text: 'The engine that decides who signs in can be read, audited and run without us.', how: 'FerrisKey is open source, ships as single binaries, and stores its data in Postgres.' },
      ],
      faq: [
        { q: 'Can Autharie read my users?', a: 'Our control plane never stores them and only relays sealed results. If your instance runs on our clusters, our operations team runs that infrastructure as any host does; if you need it excluded, the data plane runs in your own cluster.' },
        { q: 'Which protocols do my apps and agents use?', a: 'OpenID Connect and SAML for applications, MCP for agents, with dynamic client registration, client ID metadata documents, API keys and token exchange.' },
        { q: 'Can we manage instances as code?', a: 'Yes. Instances are Kubernetes custom resources reconciled by an operator, and the console uses the same API.' },
      ],
    },
    fr: {
      strengths: [
        { icon: 'lock', title: 'Chiffrement de bout en bout jusqu’au navigateur', text: 'Les utilisateurs et applications consultés dans la console sont chiffrés dans votre cluster pour le navigateur qui les demande. Nos serveurs relaient du chiffré.', how: 'Une clé RSA-OAEP à usage unique par requête, des résultats scellés en AES-GCM, remis une fois puis effacés.' },
        { icon: 'server', title: 'Aucun identifiant de votre instance chez nous', text: 'Notre control plane ne peut pas joindre votre instance. Votre data plane vient chercher ses instructions et remonte un statut.', how: 'Modèle pull sur le bus du data plane : rien d’entrant dans votre cluster, aucun jeton admin stocké par Autharie.' },
        { icon: 'terminal', title: 'Des politiques d’agents en Cedar', text: 'Les règles sont écrites dans un langage de politique ouvert, relues et versionnées comme le reste de votre code.', how: 'Une passerelle MCP applique chaque appel ; FerrisKey évalue la politique Cedar et la décision est consignée avec la règle.' },
        { icon: 'branch', title: 'Une délégation sur un standard', text: 'Un agent agit pour une personne avec moins de droits, et la chaîne est visible dans chaque jeton.', how: 'OAuth 2.0 Token Exchange (RFC 8693) avec la claim act, au-dessus d’OpenID Connect, DCR et CIMD.' },
        { icon: 'archive', title: 'Sauvegardes chiffrées, clés dans un KMS', text: 'Les archives sont chiffrées au repos et leurs clés tournent sans réécrire l’historique.', how: 'Chiffrement côté stockage obligatoire ; clés de données enveloppées par OpenBao, Vault ou un KMS cloud, et versionnées.' },
        { icon: 'cpu', title: 'Open source, écrit en Rust', text: 'Le moteur qui décide qui se connecte se lit, s’audite et tourne sans nous.', how: 'FerrisKey est open source, livré en binaires uniques, et stocke ses données dans Postgres.' },
      ],
      faq: [
        { q: 'Autharie peut-il lire mes utilisateurs ?', a: 'Notre control plane ne les stocke jamais et ne relaie que des résultats scellés. Si votre instance tourne sur nos clusters, notre équipe d’exploitation gère cette infrastructure comme tout hébergeur ; si vous voulez l’exclure, le data plane tourne dans votre propre cluster.' },
        { q: 'Quels protocoles pour mes applications et mes agents ?', a: 'OpenID Connect et SAML pour les applications, MCP pour les agents, avec enregistrement dynamique des clients, documents de métadonnées client, clés API et échange de jetons.' },
        { q: 'Peut-on gérer les instances en code ?', a: 'Oui. Les instances sont des ressources Kubernetes réconciliées par un opérateur, et la console utilise la même API.' },
      ],
    },
  },

  'product-owners': {
    en: {
      strengths: [
        { icon: 'layout-dashboard', title: 'Rules you write yourself', text: 'Who may do what, as a sentence built from blocks. No ticket, no query language.', how: 'The blocks and the code view are two editors of the same Cedar policy, so engineers review what you wrote.' },
        { icon: 'app-window', title: 'Your brand on every screen', text: 'Sign in, sign up, password reset and every email carry your logo, colours, language and wording.', how: 'The theme is applied per realm by the data plane, so each product can have its own.' },
        { icon: 'check', title: 'Agents approved before they work', text: 'Switch an agent space to approval mode: a new agent does nothing until someone says yes.', how: 'The gateway refuses any agent that is not on the approved list, and records the refusal with its reason.' },
        { icon: 'activity', title: 'See the effect of a change', text: 'Every decision shows the rule that made it, so you know what your change did.', how: 'Allowed and blocked decisions are kept with the matching rule in the decision log.' },
      ],
      faq: [
        { q: 'Can I change a rule without breaking production?', a: 'Test a version on a staging instance, then promote the same version to production in one step.' },
        { q: 'Can each of our products have its own look?', a: 'Yes. Colours, logo, language and wording are set per application and per realm.' },
        { q: 'Who sees what I changed?', a: 'Every change is in the audit log with its author and date, and can be reverted.' },
      ],
    },
    fr: {
      strengths: [
        { icon: 'layout-dashboard', title: 'Des règles que vous écrivez vous-même', text: 'Qui peut faire quoi, en une phrase construite avec des blocs. Pas de ticket, pas de langage de requête.', how: 'Les blocs et la vue code éditent la même politique Cedar : les ingénieurs relisent ce que vous avez écrit.' },
        { icon: 'app-window', title: 'Votre marque sur chaque écran', text: 'Connexion, inscription, réinitialisation et chaque e-mail portent votre logo, vos couleurs, votre langue et vos textes.', how: 'Le thème est appliqué par realm par le data plane : chaque produit peut avoir le sien.' },
        { icon: 'check', title: 'Des agents validés avant de travailler', text: 'Passez un espace en mode approbation : un nouvel agent ne fait rien tant que quelqu’un n’a pas dit oui.', how: 'La passerelle refuse tout agent absent de la liste approuvée, et consigne le refus avec sa raison.' },
        { icon: 'activity', title: 'Voyez l’effet d’un changement', text: 'Chaque décision montre la règle qui l’a prise : vous savez ce que votre changement a produit.', how: 'Les décisions autorisées et bloquées sont conservées avec la règle appliquée dans le journal des décisions.' },
      ],
      faq: [
        { q: 'Puis-je changer une règle sans casser la production ?', a: 'Testez une version sur une instance de préproduction, puis promouvez cette même version en production en une étape.' },
        { q: 'Chaque produit peut-il avoir son propre style ?', a: 'Oui. Couleurs, logo, langue et textes se règlent par application et par realm.' },
        { q: 'Qui voit ce que j’ai changé ?', a: 'Chaque changement est dans le journal d’audit avec son auteur et sa date, et peut être annulé.' },
      ],
    },
  },

  'first-project': {
    en: {
      strengths: [
        { icon: 'rocket', title: 'Two minutes to a working sign in', text: 'Create a space, point your app at its address, and your users can sign in.', how: 'Your free space is a FerrisKey instance of your own, discovered by any OpenID Connect library.' },
        { icon: 'smartphone', title: 'Grown-up features from day one', text: 'Passkeys, two-factor and Google sign in, without writing identity code.', how: 'All sign in methods are available on the free plan, within a quota.' },
        { icon: 'globe', title: 'Room to grow', text: 'When users arrive, add capacity or move to your own cluster without a rebuild.', how: 'The instance keeps its address and configuration at every step.' },
      ],
      faq: [
        { q: 'Is the free plan limited in features?', a: 'No feature is held back. CPU, memory and usage are capped, and each feature has a quota.' },
        { q: 'Do I need a credit card?', a: 'No. You request access, we open your space, and you start.' },
        { q: 'Which frameworks work with it?', a: 'Anything that speaks OpenID Connect, which covers the common web and mobile frameworks.' },
      ],
    },
    fr: {
      strengths: [
        { icon: 'rocket', title: 'Deux minutes pour une connexion qui marche', text: 'Créez un espace, pointez votre application vers son adresse, et vos utilisateurs peuvent se connecter.', how: 'Votre espace gratuit est votre propre instance FerrisKey, découverte par n’importe quelle bibliothèque OpenID Connect.' },
        { icon: 'smartphone', title: 'Des fonctions de grand dès le premier jour', text: 'Passkeys, double authentification et connexion Google, sans écrire de code d’identité.', how: 'Toutes les méthodes de connexion sont disponibles en gratuit, dans la limite d’un quota.' },
        { icon: 'globe', title: 'De la place pour grandir', text: 'Quand les utilisateurs arrivent, ajoutez de la capacité ou passez sur votre propre cluster sans reconstruire.', how: 'L’instance garde son adresse et sa configuration à chaque étape.' },
      ],
      faq: [
        { q: 'L’offre gratuite est-elle limitée en fonctions ?', a: 'Aucune fonction n’est retenue. Le CPU, la mémoire et l’usage sont plafonnés, et chaque fonction a un quota.' },
        { q: 'Faut-il une carte bancaire ?', a: 'Non. Vous demandez un accès, nous ouvrons votre espace, et vous démarrez.' },
        { q: 'Avec quels frameworks ça marche ?', a: 'Tout ce qui parle OpenID Connect, ce qui couvre les frameworks web et mobiles courants.' },
      ],
    },
  },

  'ai-startups': {
    en: {
      strengths: [
        { icon: 'key', title: 'Agents connect the standard way', text: 'Your agents reach your tools through MCP with their own identity, never a shared key.', how: 'Dynamic client registration and client ID metadata documents let an agent register itself, within your rules.' },
        { icon: 'zap', title: 'Block an agent in one click', text: 'A blocked agent is refused on its next call and cannot get a new token.', how: 'Blocking is enforced at the MCP gateway and also disables the agent’s FerrisKey client.' },
        { icon: 'lock', title: 'Secrets shown once', text: 'An autonomous agent’s secret is encrypted for your browser, shown once, then gone.', how: 'Sealed with a one-time RSA-OAEP key; our copy is deleted after delivery or after 15 minutes.' },
        { icon: 'scroll', title: 'Every action, its person and its rule', text: 'When an agent acts for a user, you see both, and the rule that allowed it.', how: 'Token exchange (RFC 8693) keeps the person in the act claim, and the gateway logs each decision.' },
      ],
      faq: [
        { q: 'Does Autharie run our agents?', a: 'No. Your agents run where they run today. Autharie gives them an identity, limits what they may do and records what they did.' },
        { q: 'Which agent frameworks are supported?', a: 'Any agent that can use MCP or OpenID Connect. There is no proprietary SDK to adopt.' },
        { q: 'Can a new agent start working without approval?', a: 'Only if you allow it. In approval mode, an agent that is not approved is refused at the gateway.' },
      ],
    },
    fr: {
      strengths: [
        { icon: 'key', title: 'Des agents connectés par les standards', text: 'Vos agents rejoignent vos outils via MCP avec leur propre identité, jamais une clé partagée.', how: 'L’enregistrement dynamique des clients et les documents de métadonnées client permettent à un agent de s’enregistrer, dans vos règles.' },
        { icon: 'zap', title: 'Bloquez un agent en un clic', text: 'Un agent bloqué est refusé à son prochain appel et ne peut plus obtenir de jeton.', how: 'Le blocage est appliqué par la passerelle MCP et désactive aussi le client FerrisKey de l’agent.' },
        { icon: 'lock', title: 'Des secrets montrés une seule fois', text: 'Le secret d’un agent autonome est chiffré pour votre navigateur, montré une fois, puis disparaît.', how: 'Scellé avec une clé RSA-OAEP à usage unique ; notre copie est effacée après remise ou au bout de 15 minutes.' },
        { icon: 'scroll', title: 'Chaque action, sa personne et sa règle', text: 'Quand un agent agit pour un utilisateur, vous voyez les deux, et la règle qui l’a permis.', how: 'L’échange de jetons (RFC 8693) garde la personne dans la claim act, et la passerelle consigne chaque décision.' },
      ],
      faq: [
        { q: 'Autharie fait-il tourner nos agents ?', a: 'Non. Vos agents tournent là où ils tournent aujourd’hui. Autharie leur donne une identité, limite ce qu’ils peuvent faire et trace ce qu’ils ont fait.' },
        { q: 'Quels frameworks d’agents sont pris en charge ?', a: 'Tout agent capable d’utiliser MCP ou OpenID Connect. Aucun SDK propriétaire à adopter.' },
        { q: 'Un nouvel agent peut-il travailler sans validation ?', a: 'Seulement si vous l’autorisez. En mode approbation, un agent non approuvé est refusé par la passerelle.' },
      ],
    },
  },

  'growing-companies': {
    en: {
      strengths: [
        { icon: 'network', title: 'Access that follows your org chart', text: 'Group, subsidiaries, branches and teams each manage their own people and apps.', how: 'Nested organisations in one realm, with administration delegated per level.' },
        { icon: 'users', title: 'Two people for sensitive access', text: 'A privileged role is approved by someone else and expires on its own.', how: 'Time-limited grants, with both the request and the approval in the audit log.' },
        { icon: 'shield', title: 'Seawatch keeps an eye on rights', text: 'Privilege escalations and unused permissions surface as findings you can act on.', how: 'Seawatch, the audit module of FerrisKey, reviews sensitive accounts and permission changes continuously.' },
        { icon: 'lock', title: 'Your users stay out of our database', text: 'Autharie never keeps a copy of your end users, even to show them in the console.', how: 'Console reads are encrypted in your cluster for your browser and deleted after delivery.' },
      ],
      faq: [
        { q: 'Can we bring AI agents in without losing control?', a: 'Yes. Each agent has its own identity and rules, can require approval, and can be stopped at any moment.' },
        { q: 'Where is our data hosted?', a: 'In Europe, on our clusters or in your own. Our company is French.' },
        { q: 'What do we hand to an auditor?', a: 'An export of the audit log: who changed what and when, and each access decision with the rule that applied.' },
      ],
    },
    fr: {
      strengths: [
        { icon: 'network', title: 'Des accès qui suivent l’organigramme', text: 'Groupe, filiales, agences et équipes gèrent chacun leurs utilisateurs et leurs applications.', how: 'Des organisations imbriquées dans un realm, avec une administration déléguée par niveau.' },
        { icon: 'users', title: 'Deux personnes pour un accès sensible', text: 'Un rôle privilégié est approuvé par quelqu’un d’autre et expire tout seul.', how: 'Des octrois limités dans le temps, avec la demande et l’approbation dans le journal d’audit.' },
        { icon: 'shield', title: 'Seawatch surveille les droits', text: 'Élévations de privilèges et permissions inutilisées remontent en constats sur lesquels agir.', how: 'Seawatch, le module d’audit de FerrisKey, passe en revue en continu les comptes sensibles et les changements de droits.' },
        { icon: 'lock', title: 'Vos utilisateurs restent hors de notre base', text: 'Autharie ne garde jamais de copie de vos utilisateurs finaux, même pour les afficher dans la console.', how: 'Les lectures de la console sont chiffrées dans votre cluster pour votre navigateur, puis effacées après remise.' },
      ],
      faq: [
        { q: 'Peut-on faire entrer l’IA sans perdre le contrôle ?', a: 'Oui. Chaque agent a sa propre identité et ses règles, peut exiger une approbation et peut être arrêté à tout moment.' },
        { q: 'Où sont hébergées nos données ?', a: 'En Europe, sur nos clusters ou sur les vôtres. Notre société est française.' },
        { q: 'Que remet-on à un auditeur ?', a: 'Un export du journal d’audit : qui a changé quoi et quand, et chaque décision d’accès avec la règle appliquée.' },
      ],
    },
  },

  'ai-platform': {
    sealed: true,
    en: {
      strengths: [
        { icon: 'branch', title: 'Delegation built into every token', text: 'An agent acts for a user with fewer rights, and every hop of the chain is kept.', how: 'OAuth 2.0 Token Exchange (RFC 8693) with the act claim, issued by FerrisKey.' },
        { icon: 'terminal', title: 'One policy language for people and agents', text: 'Your platform team writes rules once and every tool call is checked against them.', how: 'Cedar policies evaluated by FerrisKey, enforced by an MCP gateway in front of your tools.' },
        { icon: 'plug', title: 'Your MCP servers, reached safely', text: 'Agents call your own MCP servers with exchanged tokens, not long-lived keys.', how: 'The gateway exchanges the caller’s token for one scoped to the target server, over HTTPS.' },
        { icon: 'lock', title: 'Nothing readable in transit through us', text: 'Users, applications and agent secrets read from the console are sealed for the browser that asked.', how: 'Per-request RSA-OAEP keys, AES-GCM payloads, delivered once and deleted.' },
      ],
      faq: [
        { q: 'Can we self-host the data plane?', a: 'Yes. The data plane runs in your Kubernetes cluster, and our control plane holds no credential to it.' },
        { q: 'How do agents authenticate?', a: 'Through MCP and OpenID Connect, with dynamic client registration, client ID metadata documents, API keys or token exchange.' },
        { q: 'Can we declare everything as code?', a: 'Instances are Kubernetes custom resources and policies are Cedar, so both live in your repositories.' },
      ],
    },
    fr: {
      strengths: [
        { icon: 'branch', title: 'La délégation inscrite dans chaque jeton', text: 'Un agent agit pour un utilisateur avec moins de droits, et chaque maillon de la chaîne est conservé.', how: 'OAuth 2.0 Token Exchange (RFC 8693) avec la claim act, émis par FerrisKey.' },
        { icon: 'terminal', title: 'Un seul langage de politique pour personnes et agents', text: 'Votre équipe plateforme écrit les règles une fois, et chaque appel d’outil y est confronté.', how: 'Des politiques Cedar évaluées par FerrisKey, appliquées par une passerelle MCP devant vos outils.' },
        { icon: 'plug', title: 'Vos serveurs MCP, joints en sécurité', text: 'Les agents appellent vos propres serveurs MCP avec des jetons échangés, pas des clés à longue durée.', how: 'La passerelle échange le jeton de l’appelant contre un jeton limité au serveur cible, en HTTPS.' },
        { icon: 'lock', title: 'Rien de lisible ne transite par nous', text: 'Utilisateurs, applications et secrets d’agent lus dans la console sont scellés pour le navigateur qui les demande.', how: 'Des clés RSA-OAEP par requête, des contenus en AES-GCM, remis une fois puis effacés.' },
      ],
      faq: [
        { q: 'Peut-on héberger le data plane nous-mêmes ?', a: 'Oui. Le data plane tourne dans votre cluster Kubernetes, et notre control plane ne détient aucun identifiant pour y accéder.' },
        { q: 'Comment les agents s’authentifient-ils ?', a: 'Via MCP et OpenID Connect, avec enregistrement dynamique des clients, documents de métadonnées client, clés API ou échange de jetons.' },
        { q: 'Peut-on tout déclarer en code ?', a: 'Les instances sont des ressources Kubernetes et les politiques sont en Cedar : les deux vivent dans vos dépôts.' },
      ],
    },
  },

  'b2b-saas': {
    sealed: true,
    en: {
      strengths: [
        { icon: 'plug', title: 'SSO for each customer', text: 'Each customer signs in with its own directory, SAML or OpenID Connect, routed by email domain.', how: 'FerrisKey brokers each customer’s identity provider inside its own organisation.' },
        { icon: 'network', title: 'Customers kept apart', text: 'Each customer organisation sees only its own users, roles and settings.', how: 'Organisations isolate users and administration inside one realm.' },
        { icon: 'lock', title: 'An answer for the security questionnaire', text: 'Your customers’ users are never stored by Autharie, and console reads are encrypted end to end.', how: 'Results are sealed in your cluster for the browser that asked, then deleted after delivery.' },
        { icon: 'archive', title: 'Proof on request', text: 'Who changed what, and which rule decided each access, exported in one step.', how: 'Administrative changes and access decisions are recorded with author, date and rule.' },
      ],
      faq: [
        { q: 'How long does it take to onboard a customer on SSO?', a: 'Minutes: create the organisation, connect their directory, and route their email domain to it.' },
        { q: 'Can a customer see another customer’s users?', a: 'No. Each organisation sees only its own users, roles and settings.' },
        { q: 'Where is the data hosted?', a: 'In Europe, on our clusters or in your own cluster if a customer requires it.' },
      ],
    },
    fr: {
      strengths: [
        { icon: 'plug', title: 'Un SSO pour chaque client', text: 'Chaque client se connecte avec son propre annuaire, en SAML ou OpenID Connect, orienté selon le domaine e-mail.', how: 'FerrisKey relaie le fournisseur d’identité de chaque client dans sa propre organisation.' },
        { icon: 'network', title: 'Des clients bien séparés', text: 'Chaque organisation cliente ne voit que ses utilisateurs, ses rôles et ses réglages.', how: 'Les organisations isolent utilisateurs et administration au sein d’un même realm.' },
        { icon: 'lock', title: 'Une réponse au questionnaire de sécurité', text: 'Les utilisateurs de vos clients ne sont jamais stockés par Autharie, et les lectures de la console sont chiffrées de bout en bout.', how: 'Les résultats sont scellés dans votre cluster pour le navigateur qui les demande, puis effacés après remise.' },
        { icon: 'archive', title: 'Des preuves sur demande', text: 'Qui a changé quoi, et quelle règle a décidé chaque accès, exportés en une étape.', how: 'Changements d’administration et décisions d’accès consignés avec auteur, date et règle.' },
      ],
      faq: [
        { q: 'Combien de temps pour brancher un client en SSO ?', a: 'Quelques minutes : créez l’organisation, connectez son annuaire et orientez son domaine e-mail vers elle.' },
        { q: 'Un client peut-il voir les utilisateurs d’un autre ?', a: 'Non. Chaque organisation ne voit que ses utilisateurs, ses rôles et ses réglages.' },
        { q: 'Où sont hébergées les données ?', a: 'En Europe, sur nos clusters ou dans votre propre cluster si un client l’exige.' },
      ],
    },
  },

  associations: {
    en: {
      strengths: [
        { icon: 'users', title: 'One login for everyone', text: 'Members, volunteers and staff use one account across your tools.', how: 'Your tools connect through OpenID Connect or SAML to a single directory.' },
        { icon: 'rotate', title: 'Departures handled in one change', text: 'When someone leaves, disabling their account closes every tool at once.', how: 'Access is granted by role, so removing the account or the role removes everything.' },
        { icon: 'shield', title: 'Security without a security team', text: 'Two-factor, passkeys and alerts on suspicious sign ins come built in.', how: 'Seawatch flags unusual sign ins and privilege changes; alerts reach email or your chat.' },
      ],
      faq: [
        { q: 'Do we need an IT team?', a: 'No. We handle upgrades, backups and monitoring. You manage people and roles in the console.' },
        { q: 'Which tools can we connect?', a: 'Any tool that supports OpenID Connect or SAML sign in.' },
        { q: 'Can volunteers use their Google account?', a: 'Yes. Google and other providers can be offered next to a regular password or a passkey.' },
      ],
    },
    fr: {
      strengths: [
        { icon: 'users', title: 'Une seule connexion pour tous', text: 'Adhérents, bénévoles et salariés utilisent un seul compte pour tous vos outils.', how: 'Vos outils se branchent en OpenID Connect ou SAML sur un annuaire unique.' },
        { icon: 'rotate', title: 'Les départs gérés en un changement', text: 'Quand quelqu’un part, désactiver son compte ferme tous les outils d’un coup.', how: 'Les accès passent par les rôles : retirer le compte ou le rôle retire tout.' },
        { icon: 'shield', title: 'La sécurité sans équipe sécurité', text: 'Double authentification, passkeys et alertes sur les connexions suspectes sont inclus.', how: 'Seawatch signale les connexions inhabituelles et les changements de droits ; les alertes arrivent par e-mail ou dans votre messagerie.' },
      ],
      faq: [
        { q: 'Faut-il une équipe informatique ?', a: 'Non. Nous gérons mises à jour, sauvegardes et supervision. Vous gérez les personnes et les rôles dans la console.' },
        { q: 'Quels outils peut-on brancher ?', a: 'Tout outil qui accepte la connexion OpenID Connect ou SAML.' },
        { q: 'Les bénévoles peuvent-ils utiliser leur compte Google ?', a: 'Oui. Google et d’autres fournisseurs peuvent être proposés à côté d’un mot de passe ou d’une passkey.' },
      ],
    },
  },

  'data-in-france': {
    sealed: true,
    en: {
      strengths: [
        { icon: 'database', title: 'Identity data in your cluster', text: 'Accounts, sessions and archives live where you decide, ours or yours.', how: 'Each instance runs FerrisKey and Postgres in the data plane, in the cluster you choose.' },
        { icon: 'lock', title: 'Encrypted end to end through the console', text: 'Even when you browse users in the console, Autharie only relays ciphertext.', how: 'One-time RSA-OAEP keys per request, AES-GCM results, deleted after delivery.' },
        { icon: 'server', title: 'No way in from our side', text: 'Our control plane holds no credential to your instance and opens no connection to it.', how: 'Your data plane pulls instructions and reports status, nothing more.' },
        { icon: 'archive', title: 'Backups under managed keys', text: 'Archives are encrypted at rest, with keys held in a key manager and rotated.', how: 'Server-side encryption is required; data keys are wrapped by OpenBao, Vault or a cloud KMS.' },
      ],
      faq: [
        { q: 'Which providers can host the data plane?', a: 'Our clusters run at Scaleway. Your own data plane can run at OVHcloud or Scaleway.' },
        { q: 'Does any personal data leave the cluster?', a: 'Console reads leave only as sealed results for your browser, and our audit records who asked, never the content.' },
        { q: 'Can we move an instance later?', a: 'Yes. Move it between our clusters and yours, keeping its address and configuration.' },
      ],
    },
    fr: {
      strengths: [
        { icon: 'database', title: 'Les données d’identité dans votre cluster', text: 'Comptes, sessions et archives vivent là où vous le décidez, chez nous ou chez vous.', how: 'Chaque instance fait tourner FerrisKey et Postgres dans le data plane, dans le cluster de votre choix.' },
        { icon: 'lock', title: 'Chiffré de bout en bout dans la console', text: 'Même quand vous consultez vos utilisateurs dans la console, Autharie ne relaie que du chiffré.', how: 'Des clés RSA-OAEP à usage unique par requête, des résultats en AES-GCM, effacés après remise.' },
        { icon: 'server', title: 'Aucune porte d’entrée de notre côté', text: 'Notre control plane ne détient aucun identifiant de votre instance et n’ouvre aucune connexion vers elle.', how: 'Votre data plane vient chercher ses instructions et remonte un statut, rien de plus.' },
        { icon: 'archive', title: 'Des sauvegardes sous clés gérées', text: 'Les archives sont chiffrées au repos, avec des clés tenues dans un KMS et renouvelées.', how: 'Chiffrement côté stockage obligatoire ; clés de données enveloppées par OpenBao, Vault ou un KMS cloud.' },
      ],
      faq: [
        { q: 'Quels hébergeurs pour le data plane ?', a: 'Nos clusters tournent chez Scaleway. Votre propre data plane peut tourner chez OVHcloud ou Scaleway.' },
        { q: 'Des données personnelles sortent-elles du cluster ?', a: 'Les lectures de la console n’en sortent que scellées pour votre navigateur, et notre audit consigne qui a demandé, jamais le contenu.' },
        { q: 'Peut-on déplacer une instance plus tard ?', a: 'Oui. Déplacez-la entre nos clusters et les vôtres, en gardant son adresse et sa configuration.' },
      ],
    },
  },

  'multi-site-groups': {
    en: {
      strengths: [
        { icon: 'network', title: 'One realm, many organisations', text: 'Brands, regions and sites are nested organisations under one group.', how: 'Organisations and nested groups in FerrisKey mirror the company structure.' },
        { icon: 'users', title: 'Local admins, limited reach', text: 'A site manager runs their site and cannot see the others.', how: 'Administration is delegated per organisation, with no access to the realm itself.' },
        { icon: 'rotate', title: 'Rights cleaned up continuously', text: 'Roles unused for months are found and reduced in one approval.', how: 'Seawatch lists unused permissions per person; every reduction is recorded and reversible.' },
      ],
      faq: [
        { q: 'Can each site use its own directory?', a: 'Yes. Each organisation can connect its own identity provider, routed by email domain.' },
        { q: 'Who can see all sites?', a: 'Only the roles you grant at group level. Site administrators see their own site.' },
        { q: 'How do we prove access is under control?', a: 'Export the audit log and the permission reviews: who has what, who changed it, and when.' },
      ],
    },
    fr: {
      strengths: [
        { icon: 'network', title: 'Un realm, plusieurs organisations', text: 'Enseignes, régions et sites sont des organisations imbriquées sous un même groupe.', how: 'Les organisations et groupes imbriqués de FerrisKey reprennent la structure de l’entreprise.' },
        { icon: 'users', title: 'Des admins locaux, à portée limitée', text: 'Un directeur de site gère son site et ne voit pas les autres.', how: 'L’administration est déléguée par organisation, sans accès au realm lui-même.' },
        { icon: 'rotate', title: 'Des droits nettoyés en continu', text: 'Les rôles inutilisés depuis des mois sont repérés et réduits en une validation.', how: 'Seawatch liste les permissions inutilisées par personne ; chaque réduction est consignée et réversible.' },
      ],
      faq: [
        { q: 'Chaque site peut-il utiliser son propre annuaire ?', a: 'Oui. Chaque organisation peut brancher son fournisseur d’identité, orienté selon le domaine e-mail.' },
        { q: 'Qui voit tous les sites ?', a: 'Seulement les rôles que vous accordez au niveau du groupe. Les administrateurs de site voient leur site.' },
        { q: 'Comment prouver que les accès sont maîtrisés ?', a: 'Exportez le journal d’audit et les revues de permissions : qui a quoi, qui l’a changé, et quand.' },
      ],
    },
  },
}
