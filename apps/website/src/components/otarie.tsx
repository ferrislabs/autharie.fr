import { logoColors, logoSmall, logoViewBox } from './logo-paths'

/** The sea lion for React islands, in its one-colour small-size cut (under 32 px). */
export function Otarie({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox={logoViewBox} className={className} aria-hidden="true">
      <path fill={logoColors.violet} fillRule="evenodd" d={logoSmall} />
    </svg>
  )
}
