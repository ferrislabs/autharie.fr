import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve, dirname } from 'node:path'
import satori from 'satori'

const __dirname = dirname(fileURLToPath(import.meta.url))

const font = (weight: number) => readFileSync(resolve(__dirname, `assets/Figtree-${weight}.woff`))
const fonts = [400, 600, 700, 800].map((weight) => ({
  name: 'Figtree',
  data: font(weight),
  weight: weight as 400 | 600 | 700 | 800,
  style: 'normal' as const,
}))

// The site's tokens (apps/website/src/styles/globals.css), from the brand kit.
const PRIMARY = '#5b3ce6'
const BACKGROUND = '#ffffff'
const INK = '#1a1446'
const MUTED = '#5b577a'
const BORDER = '#e4e0f5'
const SURFACE = '#f7f6fc'
// The light cut of the brand pattern (apps/website/public/brand/pattern-light.svg).
const PATTERN_DOT = '#e2dcff'
const PATTERN_DASH = '#eae6fb'

// The horizontal logo from the brand kit. The name is part of the file, never retyped.
const LOGO = `data:image/svg+xml;base64,${readFileSync(resolve(__dirname, 'assets/logo-horizontal.svg')).toString('base64')}`

export const BRAND_WIDTH = 1200
export const BRAND_HEIGHT = 630

export interface BrandThumbnailOptions {
  /** Small uppercase label above the title, e.g. "Product". */
  eyebrow?: string
  title: string
  /** Second line of the title, drawn in the brand colour. */
  accent?: string
  description?: string
  locale?: 'en' | 'fr'
}

const flag = (
  <div style={{ display: 'flex', width: 24, height: 16, borderRadius: 3, overflow: 'hidden' }}>
    <div style={{ width: 8, height: 16, background: '#0055a4' }} />
    <div style={{ width: 8, height: 16, background: '#ffffff', borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}` }} />
    <div style={{ width: 8, height: 16, background: '#ef4135' }} />
  </div>
)

const logo = (height: number) => <img src={LOGO} width={Math.round((height * 676.9) / 200)} height={height} alt="Autharie" />

// Cut at a word boundary, never in the middle of a word.
const clamp = (text: string | undefined, max: number) => {
  if (!text || text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\s]+$/, '')}…`
}

type Tone = 'ok' | 'blocked'

function Row({ initials, name, kind, status, tone, agent }: { initials: string; name: string; kind: string; status: string; tone: Tone; agent?: boolean }) {
  const pill = tone === 'ok' ? { bg: '#ecfdf5', border: '#a7f3d0', text: '#047857' } : { bg: '#fef2f2', border: '#fecaca', text: '#b91c1c' }
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '14px 0', borderTop: `1px solid ${BORDER}` }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 40,
          height: 40,
          borderRadius: 10,
          background: agent ? INK : 'rgba(91,60,230,0.1)',
          color: agent ? '#ffffff' : PRIMARY,
          fontSize: 15,
          fontWeight: 600,
        }}
      >
        {initials}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 14, flexGrow: 1 }}>
        <div style={{ fontSize: 19, fontWeight: 600, color: INK }}>{name}</div>
        <div style={{ fontSize: 15, color: MUTED, marginTop: 2 }}>{kind}</div>
      </div>
      <div style={{ display: 'flex', padding: '5px 11px', borderRadius: 7, background: pill.bg, border: `1px solid ${pill.border}`, color: pill.text, fontSize: 15, fontWeight: 600 }}>
        {status}
      </div>
    </div>
  )
}

export async function generateBrandThumbnail(options: BrandThumbnailOptions): Promise<string> {
  const { eyebrow, accent, locale = 'en' } = options
  const title = options.title
  const total = title.length + (accent?.length ?? 0)
  // Longer titles get smaller type, and the description is dropped when there is no room for it.
  const titleSize = total <= 40 ? 66 : total <= 60 ? 58 : 50
  const description = total > 64 ? undefined : clamp(options.description, total > 48 ? 90 : 130)
  const copy =
    locale === 'fr'
      ? {
          directory: 'Identités',
          tabs: ['Utilisateurs', 'Services', 'Agents IA'],
          user: ['LM', 'Léa Martin', 'Utilisatrice · passkey et 2FA', 'Active'],
          service: ['SF', 'Service facturation', 'Compte de service · clé API', 'Actif'],
          agent: ['AC', 'Assistant compta', 'Agent IA · a tenté un virement', 'Bloqué'],
          made: 'Conçu en France · 100 % européen',
        }
      : {
          directory: 'Identities',
          tabs: ['Users', 'Services', 'AI agents'],
          user: ['LM', 'Lea Martin', 'User · passkey and two-factor', 'Active'],
          service: ['BS', 'Billing service', 'Service account · API key', 'Active'],
          agent: ['AA', 'Accounting assistant', 'AI agent · tried a transfer', 'Blocked'],
          made: 'Made in France · 100% European',
        }

  return satori(
    <div
      style={{
        position: 'relative',
        display: 'flex',
        width: BRAND_WIDTH,
        height: BRAND_HEIGHT,
        background: BACKGROUND,
        fontFamily: 'Figtree',
        overflow: 'hidden',
      }}
    >
      {/* The brand pattern (eyes and whiskers, from the identity kit), fading out toward the bottom, and a soft brand glow */}
      <svg
        width={BRAND_WIDTH}
        height={BRAND_HEIGHT}
        viewBox={`0 0 ${BRAND_WIDTH} ${BRAND_HEIGHT}`}
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        {Array.from({ length: Math.ceil(BRAND_WIDTH / 72) }, (_, col) =>
          Array.from({ length: Math.ceil(BRAND_HEIGHT / 72) }, (_, row) => (
            <g key={`${col}-${row}`} transform={`translate(${col * 72} ${row * 72}) scale(0.75)`}>
              <circle cx={24} cy={24} r={6} fill={PATTERN_DOT} />
              <circle cx={72} cy={72} r={6} fill={PATTERN_DOT} />
              <rect x={56} y={18} width={26} height={4} rx={2} fill={PATTERN_DASH} />
              <rect x={56} y={28} width={26} height={4} rx={2} fill={PATTERN_DASH} />
              <rect x={8} y={66} width={26} height={4} rx={2} fill={PATTERN_DASH} />
              <rect x={8} y={76} width={26} height={4} rx={2} fill={PATTERN_DASH} />
            </g>
          )),
        )}
      </svg>
      <div
        style={{
          position: 'absolute',
          top: -300,
          left: 60,
          width: 1000,
          height: 700,
          backgroundImage: 'radial-gradient(circle, rgba(91,60,230,0.22) 0%, rgba(91,60,230,0) 66%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: BRAND_WIDTH,
          height: BRAND_HEIGHT,
          backgroundImage: `linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 45%, ${BACKGROUND} 85%)`,
        }}
      />

      {/* Brand */}
      <div style={{ position: 'absolute', top: 52, left: 72, display: 'flex', alignItems: 'center' }}>
        {logo(52)}
      </div>

      {/* Title block */}
      <div style={{ position: 'absolute', top: 120, left: 72, width: 650, height: 400, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {eyebrow && (
          <div style={{ display: 'flex', fontSize: 20, fontWeight: 600, letterSpacing: 3, color: PRIMARY, textTransform: 'uppercase', marginBottom: 22 }}>
            {eyebrow}
          </div>
        )}
        <div style={{ display: 'flex', fontSize: titleSize, fontWeight: 800, lineHeight: 1.06, letterSpacing: -2, color: INK }}>
          {title}
        </div>
        {accent && (
          <div style={{ display: 'flex', fontSize: titleSize, fontWeight: 800, lineHeight: 1.06, letterSpacing: -2, color: PRIMARY }}>
            {accent}
          </div>
        )}
        {description && (
          <div style={{ display: 'flex', marginTop: 28, fontSize: 25, lineHeight: 1.35, color: MUTED, maxWidth: 600 }}>
            {description}
          </div>
        )}
      </div>

      {/* The identity directory: a user, a service and an agent, cropped by the bottom edge */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 760,
          width: 440,
          height: 560,
          display: 'flex',
          flexDirection: 'column',
          background: '#ffffff',
          border: `1px solid ${BORDER}`,
          borderRadius: 18,
          boxShadow: '0 30px 60px -20px rgba(40,30,110,0.28), 0 2px 6px rgba(0,0,0,0.05)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', height: 58, padding: '0 20px', borderBottom: `1px solid ${BORDER}` }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, borderRadius: 7, background: PRIMARY, color: '#fff', fontSize: 16, fontWeight: 600 }}>A</div>
          <div style={{ margin: '0 11px', color: '#b5b5bd', fontSize: 18 }}>/</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24, borderRadius: 12, border: `1px solid ${BORDER}`, fontSize: 12, fontWeight: 600, color: INK }}>A</div>
          <div style={{ marginLeft: 8, fontSize: 17, fontWeight: 600, color: INK }}>Acme</div>
          <div style={{ margin: '0 11px', color: '#b5b5bd', fontSize: 18 }}>/</div>
          <div style={{ fontSize: 17, color: MUTED }}>{copy.directory}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', padding: '20px 22px 0' }}>
          <div style={{ display: 'flex', padding: 4, borderRadius: 999, border: `1px solid ${BORDER}`, background: SURFACE, marginBottom: 14, alignSelf: 'flex-start' }}>
            {copy.tabs.map((tab, i) => (
              <div
                key={tab}
                style={{
                  display: 'flex',
                  padding: '6px 14px',
                  borderRadius: 999,
                  fontSize: 15,
                  fontWeight: 600,
                  background: i === 0 ? PRIMARY : 'transparent',
                  color: i === 0 ? '#ffffff' : MUTED,
                }}
              >
                {tab}
              </div>
            ))}
          </div>
          <Row initials={copy.user[0]} name={copy.user[1]} kind={copy.user[2]} status={copy.user[3]} tone="ok" />
          <Row initials={copy.service[0]} name={copy.service[1]} kind={copy.service[2]} status={copy.service[3]} tone="ok" />
          <Row initials={copy.agent[0]} name={copy.agent[1]} kind={copy.agent[2]} status={copy.agent[3]} tone="blocked" agent />
        </div>
      </div>

      {/* Footer line */}
      <div style={{ position: 'absolute', left: 72, bottom: 48, display: 'flex', alignItems: 'center' }}>
        {flag}
        <div style={{ marginLeft: 12, fontSize: 21, fontWeight: 600, color: MUTED }}>
          {copy.made}
        </div>
        <div style={{ marginLeft: 22, paddingLeft: 22, borderLeft: `1px solid ${BORDER}`, fontSize: 21, fontWeight: 600, color: INK }}>autharie.fr</div>
      </div>
    </div>,
    { width: BRAND_WIDTH, height: BRAND_HEIGHT, fonts },
  )
}
