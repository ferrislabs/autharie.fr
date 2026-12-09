import { cn } from '@explainer/ui'
import type { ProductSlug } from '../data/nav'
import type { Locale } from '../i18n'

const copy = {
  en: {
    agent: 'Accounting assistant',
    read: 'Read invoices',
    transfer: '€4,800 transfer',
    allowed: 'Allowed',
    blocked: 'Blocked',
    stop: 'Stop',
    people: [
      ['LM', 'Lea Martin', 'User'],
      ['AC', 'Accounting assistant', 'Agent'],
      ['BS', 'Billing service', 'Service'],
    ],
    signIn: 'Sign in to Acme',
    continue: 'Continue',
    passkey: 'Passkey',
    rule: ['Assistant can', 'read invoices', 'until', '8 pm'],
    alerts: [
      ['Privilege escalation', 'Blocked', 'bg-red-600'],
      ['Unusual sign in', 'Review', 'bg-amber-500'],
    ],
    requests: 'Requests today',
  },
  fr: {
    agent: 'Assistant compta',
    read: 'Lire les factures',
    transfer: 'Virement 4 800 €',
    allowed: 'Autorisé',
    blocked: 'Bloqué',
    stop: 'Stop',
    people: [
      ['LM', 'Léa Martin', 'Utilisatrice'],
      ['AC', 'Assistant compta', 'Agent'],
      ['SF', 'Service facturation', 'Service'],
    ],
    signIn: 'Connexion à Acme',
    continue: 'Continuer',
    passkey: 'Passkey',
    rule: ['Assistant peut', 'lire les factures', 'jusqu’à', '20 h'],
    alerts: [
      ['Élévation de privilège', 'Bloquée', 'bg-red-600'],
      ['Connexion inhabituelle', 'À revoir', 'bg-amber-500'],
    ],
    requests: 'Requêtes aujourd’hui',
  },
}

const panel = 'w-[88%] rounded-lg bg-white p-2.5 text-[11px] leading-tight text-ink shadow-raised ring-1 ring-black/5'

function Verdict({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span className={cn('rounded-full px-1.5 py-0.5 text-[10px] font-semibold text-white', ok ? 'bg-emerald-600' : 'bg-red-600')}>
      {label}
    </span>
  )
}

/** A small product moment on top of each Product menu card. */
export function MenuArt({ slug, locale }: { slug: ProductSlug; locale: Locale }) {
  const t = copy[locale]

  if (slug === 'ai-agents')
    return (
      <div className={panel}>
        <div className="flex items-center justify-between">
          <span className="font-semibold">{t.agent}</span>
          <span className="rounded border border-red-300 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">{t.stop}</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-muted-foreground">{t.read}</span>
          <Verdict ok label={t.allowed} />
        </div>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-muted-foreground">{t.transfer}</span>
          <Verdict ok={false} label={t.blocked} />
        </div>
      </div>
    )

  if (slug === 'identities')
    return (
      <div className={cn(panel, 'space-y-1.5')}>
        {t.people.map(([initials, name, kind]) => (
          <div key={name} className="flex items-center gap-2">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[9px] font-semibold text-primary">
              {initials}
            </span>
            <span className="flex-1 truncate font-medium">{name}</span>
            <span className="rounded-full border px-1.5 text-[10px] text-muted-foreground">{kind}</span>
          </div>
        ))}
      </div>
    )

  if (slug === 'sign-in')
    return (
      <div className={cn(panel, 'w-[70%]')}>
        <p className="font-semibold">{t.signIn}</p>
        <div className="mt-2 h-4 rounded border bg-surface" />
        <div className="mt-1.5 flex h-5 items-center justify-center rounded bg-primary text-[10px] font-semibold text-white">{t.continue}</div>
        <div className="mt-1.5 flex justify-center">
          <span className="rounded-full border px-1.5 text-[10px] text-muted-foreground">{t.passkey}</span>
        </div>
      </div>
    )

  if (slug === 'access-rules') {
    const [who, what, until, when] = t.rule
    return (
      <div className={cn(panel, 'flex flex-wrap items-center gap-1 text-[11.5px]')}>
        <span>{who}</span>
        <span className="rounded-full bg-primary/10 px-1.5 py-0.5 font-medium text-primary ring-1 ring-primary/25">{what}</span>
        <span>{until}</span>
        <span className="rounded-full bg-primary/10 px-1.5 py-0.5 font-medium text-primary ring-1 ring-primary/25">{when}</span>
      </div>
    )
  }

  if (slug === 'security')
    return (
      <div className={cn(panel, 'space-y-1.5')}>
        {t.alerts.map(([label, status, dot]) => (
          <div key={label} className="flex items-center gap-2">
            <span className={cn('size-1.5 shrink-0 rounded-full', dot)} />
            <span className="flex-1 truncate font-medium">{label}</span>
            <span className="text-[10px] text-muted-foreground">{status}</span>
          </div>
        ))}
      </div>
    )

  return (
    <div className={panel}>
      <p className="text-muted-foreground">{t.requests}</p>
      <svg viewBox="0 0 120 28" className="mt-1 h-7 w-full" aria-hidden="true">
        <path d="M0 22 L15 18 L28 20 L42 12 L56 15 L70 8 L84 11 L98 5 L120 9" fill="none" stroke="var(--color-primary)" strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M0 22 L15 18 L28 20 L42 12 L56 15 L70 8 L84 11 L98 5 L120 9 L120 28 L0 28 Z" fill="var(--color-primary)" opacity="0.1" />
      </svg>
    </div>
  )
}
