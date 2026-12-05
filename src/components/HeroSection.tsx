import { IMAGES } from '../data/solsticeData';
import { ImageWithFallback } from './ImageWithFallback';

export function HeroSection() {
  return (
    <section
      id="top"
      className="w-full bg-hero-surface text-on-hero-surface px-6 py-16 md:py-24 flex flex-col items-center justify-center border-b border-ink"
    >
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-6">
        {/* Mono Eyebrow */}
        <span className="font-label text-[12px] tracking-[0.08em] text-accent">
          Solstice One · 2200–6500K
        </span>

        {/* Centered Product Render */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center rounded-xl overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-accent/15 blur-2xl pointer-events-none"
          />
          <ImageWithFallback
            src={IMAGES.heroOrb}
            alt="Solstice One frosted glass orb lamp emitting a warm amber glow on a matte charcoal base"
            className="relative w-full h-full object-cover"
            fallbackTitle="Solstice One · 2700K Amber"
            darkFallback
          />
        </div>

        {/* Headline & Subline */}
        <div className="flex flex-col items-center gap-4">
          <h1 className="font-display text-[36px] leading-[1.12] md:text-[56px] md:leading-[62px] tracking-[-0.02em] font-semibold text-on-hero-surface text-balance">
            Light that knows the room.
          </h1>
          <p className="font-body text-[17px] md:text-[18px] leading-[28px] text-[#D6D1C7] max-w-2xl text-pretty">
            Solstice reads the room — its light, its air, its hour — and answers with the right
            glow. No screen. No noise. Just light that follows your day.
          </p>
        </div>

        {/* Two CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="#demo"
            className="inline-flex items-center justify-center bg-accent text-on-accent rounded px-6 py-3 font-label text-[13px] font-medium whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Try the light
          </a>
          <a
            href="#architecture"
            className="inline-flex items-center justify-center bg-hero-surface text-on-hero-surface border border-muted rounded px-6 py-3 font-label text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-on-hero-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-hero-surface"
          >
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
