import { Star } from 'lucide-react'
import type { Testimonial } from '../content/testimonials'

function Stars({ rating, compact }: { rating: number; compact: boolean }) {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className={`flex gap-0.5 ${compact ? 'mb-2.5' : 'mb-4'}`}>
      {[1, 2, 3, 4, 5].map((n) => {
        // How much of this star is gold: 1, 0.5 or 0.
        const filled = Math.min(1, Math.max(0, rating - (n - 1)))
        return (
          <span key={n} aria-hidden="true" className={`relative ${compact ? 'size-3.5' : 'size-4'}`}>
            <Star strokeWidth={1.5} className="absolute inset-0 size-full fill-transparent text-white/20" />
            {filled > 0 ? (
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${filled * 100}%` }}>
                <Star strokeWidth={1.5} className={`${compact ? 'size-3.5' : 'size-4'} fill-win-400 text-win-400`} />
              </span>
            ) : null}
          </span>
        )
      })}
    </span>
  )
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')

export function TestimonialCard({ testimonial, className = '', compact = false }: { testimonial: Testimonial; className?: string; compact?: boolean }) {
  const { quote, name, role, avatar, sample, rating } = testimonial
  return (
    <figure className={`relative flex flex-col rounded-[1.25rem] ${compact ? 'p-4.5' : 'p-6 md:p-7'} ${className}`}>
      {sample ? <span className="setup-tag mb-3 self-start">Sample</span> : null}
      {rating ? <Stars rating={rating} compact={compact} /> : null}
      <blockquote className={`tracking-[-0.012em] text-pretty text-fg ${compact ? 'text-[0.92rem] leading-[1.42]' : 'text-[1.05rem] leading-[1.5] md:text-[1.12rem]'}`}>
        {sample ? quote : `“${quote}”`}
      </blockquote>
      <figcaption className={`flex items-center gap-3 ${compact ? 'mt-3.5' : 'mt-6'}`}>
        {avatar ? (
          <img src={avatar} alt="" loading="lazy" width={36} height={36} className="size-9 rounded-full object-cover" />
        ) : (
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-white/8 font-mono text-[0.68rem] font-medium text-fg-muted">
            {initials(name)}
          </span>
        )}
        <span className="min-w-0 text-[0.83rem] leading-tight">
          <span className="block font-medium text-fg">{name}</span>
          {role ? <span className="mt-0.5 block text-fg-dim">{role}</span> : null}
        </span>
      </figcaption>
    </figure>
  )
}
