import { cn } from '@explainer/ui'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { productNav, solutionGroups, solutionsIn, type ProductSlug, type SolutionGroup } from '../data/nav'
import { localePath, switchPath, useUi, type Locale } from '../i18n'
import { primaryCta } from '../platform'
import { MenuArt } from './menu-art'

interface SiteHeaderProps {
  docsUrl?: string
  consoleUrl?: string
  locale?: Locale
  pathname?: string
}

type MenuId = 'product' | 'solutions'

const tints: Record<ProductSlug, string> = {
  'ai-agents': 'from-violet-200 via-indigo-100 to-white',
  identities: 'from-fuchsia-200 via-violet-100 to-white',
  'sign-in': 'from-sky-200 via-indigo-100 to-white',
  'access-rules': 'from-indigo-200 via-violet-200 to-white',
  security: 'from-violet-300 via-fuchsia-100 to-white',
  observability: 'from-emerald-100 via-violet-100 to-white',
}

const stagger = (i: number) => ({ '--i': i }) as CSSProperties

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn('size-3.5 transition-transform duration-200', open && 'rotate-180')}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function GroupTitle({ children, index = 0 }: { children: ReactNode; index?: number }) {
  return (
    <p style={stagger(index)} className="menu-item mb-3 text-sm text-muted-foreground">
      {children}
    </p>
  )
}

function MenuLink({ href, label, index, onNavigate }: { href: string; label: string; index: number; onNavigate: () => void }) {
  return (
    <a
      href={href}
      onClick={onNavigate}
      style={stagger(index)}
      className="menu-item -mx-2 block rounded-lg px-2 py-1.5 text-[15px] font-medium text-foreground transition-colors hover:bg-accent/70 hover:text-primary"
    >
      {label}
    </a>
  )
}

export function SiteHeader({
  docsUrl = '',
  consoleUrl = '#',
  locale = 'en',
  pathname: initialPath = '/',
}: SiteHeaderProps) {
  const t = useUi(locale)
  const href = (path: string) => localePath(locale, path)
  const cta = primaryCta(locale, consoleUrl)

  const productLinks = productNav.map((p) => ({
    slug: p.slug,
    name: p[locale].name,
    tagline: p[locale].tagline,
    isNew: !!p.isNew,
    href: href(`/product/${p.slug}`),
  }))
  const features = [
    { label: t('featureBranding'), href: href('/product/sign-in#branding') },
    { label: t('featureOrganisations'), href: href('/product/identities#organisations') },
    { label: t('featureAudit'), href: href('/product/security#audit') },
    { label: t('featureRegions'), href: href('/technology#dataplane') },
  ]
  const interfaces = [
    { label: t('interfaceConsole'), href: href('/#how') },
    { label: t('interfaceApi'), href: docsUrl ? `${docsUrl}/api` : href('/solutions/cto') },
    { label: t('interfaceManifests'), href: href('/technology#kubernetes') },
  ]
  const groupLabels: Record<SolutionGroup, string> = { role: t('byRole'), stage: t('byStage'), need: t('byNeed') }
  const solutionLinks = (group: SolutionGroup) =>
    solutionsIn(group).map((s) => ({ slug: s.slug, label: s[locale].menu, href: href(`/solutions/${s.slug}`) }))

  const links = [
    { label: t('plans'), href: href('/#plans') },
    { label: t('vision'), href: href('/#vision') },
    { label: t('technology'), href: href('/technology') },
    { label: 'GitHub', href: 'https://github.com/ferriskey' },
  ]

  const otherLocale: Locale = locale === 'en' ? 'fr' : 'en'
  const [pathname, setPathname] = useState(initialPath)
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState<MenuId | null>(null)
  const [mobileSection, setMobileSection] = useState<MenuId | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const mobileButtonRef = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const triggerRefs = useRef<Record<MenuId, HTMLButtonElement | null>>({ product: null, solutions: null })
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hoverOpenedAt = useRef(0)

  // The header persists across page transitions, so menus close on every navigation.
  useEffect(() => {
    const sync = () => {
      setPathname(window.location.pathname)
      setMenu(null)
      setOpen(false)
    }
    sync()
    document.addEventListener('astro:page-load', sync)
    return () => document.removeEventListener('astro:page-load', sync)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      mobileButtonRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      triggerRefs.current[menu]?.focus()
      setMenu(null)
    }
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMenu(null)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onDown)
    }
  }, [menu])

  const openMenu = (id: MenuId) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setMenu((current) => {
      if (current !== id) hoverOpenedAt.current = Date.now()
      return id
    })
  }
  // A click right after the pointer opened the menu confirms it instead of closing it.
  const toggleMenu = (id: MenuId) =>
    setMenu((current) => (current === id && Date.now() - hoverOpenedAt.current > 400 ? null : id))
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setMenu(null), 150)
  }
  const closeMenu = () => setMenu(null)
  const hover = (id: MenuId) => ({ onMouseEnter: () => openMenu(id), onMouseLeave: scheduleClose })

  const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`)
  const isCurrent = (target: string) => !target.includes('#') && withSlash(target) === withSlash(pathname)
  const sectionCurrent = (prefix: string) => pathname.includes(prefix)

  const trigger = (id: MenuId, label: string, prefix: string) => (
    <button
      type="button"
      ref={(el) => {
        triggerRefs.current[id] = el
      }}
      aria-expanded={menu === id}
      aria-controls={`${id}-menu`}
      onClick={() => toggleMenu(id)}
      {...hover(id)}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors hover:bg-accent/70 hover:text-foreground',
        menu === id || sectionCurrent(prefix) ? 'text-foreground' : 'text-muted-foreground',
        menu === id && 'bg-accent/70',
      )}
    >
      {label}
      <Chevron open={menu === id} />
    </button>
  )

  const panelClass =
    'menu-panel absolute inset-x-0 top-full hidden border-b border-border bg-background shadow-[0_32px_64px_-32px_rgb(30_20_80/0.28)] lg:block'
  const backdrop = menu === null ? 'blur(18px) saturate(160%)' : 'none'

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-[border-color,box-shadow] duration-300',
        scrolled || menu !== null ? 'border-border' : 'border-transparent',
        scrolled && menu === null && 'shadow-[0_8px_24px_-16px_rgb(30_20_80/0.2)]',
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: menu !== null ? 'var(--color-background)' : 'color-mix(in oklab, var(--color-background) 92%, transparent)',
          backdropFilter: backdrop,
          WebkitBackdropFilter: backdrop,
        }}
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href={href('/')} className="group flex items-center gap-2.5">
          <img
            src="/brand/logo-horizontal.svg"
            width={122}
            height={36}
            alt="Autharie"
            className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
          />
        </a>

        <nav aria-label={t('mainNav')} className="hidden items-center gap-0.5 lg:flex">
          {trigger('product', t('product'), '/product/')}
          {trigger('solutions', t('solutions'), '/solutions/')}
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={isCurrent(link.href) ? 'page' : undefined}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent/70 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={cta.href}
            aria-current={isCurrent(cta.href) ? 'page' : undefined}
            className="inline-flex h-9 items-center whitespace-nowrap rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm shadow-primary/30 transition-all hover:bg-primary/90 hover:shadow-md hover:shadow-primary/30"
          >
            <span className="sm:hidden">{cta.label === t('earlyAccess') ? t('earlyAccessShort') : cta.label}</span>
            <span className="hidden sm:inline">{cta.label}</span>
          </a>
          <a
            href={switchPath(pathname, otherLocale)}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={otherLocale === 'fr' ? 'FR, Français' : 'EN, English'}
            className="rounded-full px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground transition-colors hover:bg-accent/70 hover:text-foreground max-[359px]:hidden"
          >
            {otherLocale}
          </a>
          <button
            type="button"
            ref={mobileButtonRef}
            onClick={() => setOpen(!open)}
            aria-label={t('menu')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-accent lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menu === 'product' && (
        <div id="product-menu" className={panelClass} {...hover('product')}>
          <div className="mx-auto grid max-w-6xl grid-cols-[1fr_240px] gap-10 px-5 py-8">
            <ul className="grid grid-cols-3 gap-x-6 gap-y-7">
              {productLinks.map((p, i) => (
                <li key={p.slug}>
                  <a
                    href={p.href}
                    onClick={closeMenu}
                    aria-current={isCurrent(p.href) ? 'page' : undefined}
                    style={stagger(i)}
                    className="menu-item group block"
                  >
                    <span className="flex items-center gap-2 text-[15px] font-semibold text-foreground group-hover:text-primary">
                      {p.name}
                      {p.isNew && (
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">{t('isNew')}</span>
                      )}
                    </span>
                    <span className="mt-0.5 block min-h-[2lh] text-[13px] leading-snug text-muted-foreground">{p.tagline}</span>
                    <span
                      className={cn(
                        'mt-3 flex h-[104px] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ring-1 ring-black/5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-raised group-hover:ring-primary/30',
                        tints[p.slug],
                      )}
                    >
                      <MenuArt slug={p.slug} locale={locale} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="space-y-7 border-l pl-8">
              <div>
                <GroupTitle index={2}>{t('features')}</GroupTitle>
                <ul className="space-y-0.5">
                  {features.map((item, i) => (
                    <li key={item.label}>
                      <MenuLink href={item.href} label={item.label} index={i + 3} onNavigate={closeMenu} />
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <GroupTitle index={6}>{t('interfaces')}</GroupTitle>
                <ul className="space-y-0.5">
                  {interfaces.map((item, i) => (
                    <li key={item.label}>
                      <MenuLink href={item.href} label={item.label} index={i + 7} onNavigate={closeMenu} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {menu === 'solutions' && (
        <div id="solutions-menu" className={panelClass} {...hover('solutions')}>
          <div className="mx-auto grid max-w-6xl grid-cols-[1fr_1fr_1fr_260px] gap-8 px-5 py-8">
            {solutionGroups.map((group, g) => (
              <div key={group}>
                <GroupTitle index={g}>{groupLabels[group]}</GroupTitle>
                <ul className="space-y-0.5">
                  {solutionLinks(group).map((item, i) => (
                    <li key={item.slug}>
                      <MenuLink href={item.href} label={item.label} index={g + i + 1} onNavigate={closeMenu} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div style={stagger(4)} className="menu-item self-start rounded-2xl bg-violet-wash p-5 ring-1 ring-primary/10">
              <p className="text-[15px] font-semibold text-foreground">{t('notSure')}</p>
              <a
                href={href('/contact')}
                onClick={closeMenu}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                {t('talkToUs')}
                <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}

      {open && (
        <div id="mobile-menu" className="menu-panel max-h-[calc(100dvh-4rem)] overflow-y-auto border-t bg-background px-5 py-4 lg:hidden">
          <nav aria-label={t('mobileNav')} className="flex flex-col">
            {(['product', 'solutions'] as const).map((id) => (
              <div key={id} className="border-b border-border/60">
                <button
                  type="button"
                  aria-expanded={mobileSection === id}
                  aria-controls={`mobile-${id}`}
                  onClick={() => setMobileSection((v) => (v === id ? null : id))}
                  className="flex w-full items-center justify-between py-3 text-sm font-medium"
                >
                  {id === 'product' ? t('product') : t('solutions')}
                  <Chevron open={mobileSection === id} />
                </button>
                {mobileSection === id && (
                  <div id={`mobile-${id}`} className="pb-3">
                    {id === 'product'
                      ? productLinks.map((p, i) => (
                          <a key={p.slug} href={p.href} onClick={() => setOpen(false)} style={stagger(i)} className="menu-item block py-2">
                            <span className="flex items-center gap-2 text-sm font-medium">
                              {p.name}
                              {p.isNew && (
                                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">{t('isNew')}</span>
                              )}
                            </span>
                            <span className="block text-[13px] text-muted-foreground">{p.tagline}</span>
                          </a>
                        ))
                      : solutionGroups.map((group) => (
                          <div key={group} className="py-1.5">
                            <p className="py-1 text-xs text-muted-foreground">{groupLabels[group]}</p>
                            {solutionLinks(group).map((item) => (
                              <a key={item.slug} href={item.href} onClick={() => setOpen(false)} className="block py-1.5 text-sm font-medium">
                                {item.label}
                              </a>
                            ))}
                          </div>
                        ))}
                  </div>
                )}
              </div>
            ))}
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(link.href) ? 'page' : undefined}
                className="border-b border-border/60 py-3 text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href={switchPath(pathname, otherLocale)}
              hrefLang={otherLocale}
              lang={otherLocale}
              onClick={() => setOpen(false)}
              className="py-3 text-sm font-medium text-muted-foreground"
            >
              {otherLocale === 'fr' ? 'Français' : 'English'}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
