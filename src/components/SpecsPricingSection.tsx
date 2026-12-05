import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  FAQ_ITEMS,
  FIELD_NOTES,
  FINISH_OPTIONS,
  FinishName,
  PRICING_TIERS,
  SPEC_ROWS,
  TierKey,
} from '../data/solsticeData';

interface SpecsPricingSectionProps {
  selectedTier: TierKey;
  selectedFinish: FinishName;
  quantity: number;
  onSelectTier: (tier: TierKey) => void;
  onSelectFinish: (finish: FinishName) => void;
  onChangeQuantity: (qty: number) => void;
  onOpenOrderDrawer: () => void;
}

export function SpecsPricingSection({
  selectedTier,
  selectedFinish,
  quantity,
  onSelectTier,
  onSelectFinish,
  onChangeQuantity,
  onOpenOrderDrawer,
}: SpecsPricingSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeTierObj = PRICING_TIERS.find((t) => t.id === selectedTier) ?? PRICING_TIERS[1];
  const liveTotal = activeTierObj.price * quantity;

  return (
    <>
      <div className="max-w-6xl w-full mx-auto px-6 py-16 md:py-20 flex flex-col gap-16">
        {/* Section 1: Technical Specifications Table */}
        <section id="specs" className="scroll-mt-24 flex flex-col gap-8">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="font-label text-[12px] text-muted tracking-[0.06em]">
              Specifications · Solstice One
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.02em] font-semibold text-ink text-balance">
              Measured down to the gram.
            </h2>
          </div>

          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <dl className="divide-y divide-border">
              {SPEC_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="px-6 md:px-8 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline"
                >
                  <dt className="sm:col-span-4 font-label text-[12px] text-muted">{row.label}</dt>
                  <dd className="sm:col-span-8 font-title text-[16px] font-semibold text-ink tabular-nums">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Section 2: Pricing (3 Tiers) + Finish/Quantity Configurator */}
        <section id="pricing" className="scroll-mt-24 pt-8 border-t border-border flex flex-col gap-8">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="font-label text-[12px] text-muted tracking-[0.06em]">
              Pricing · Direct
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.02em] font-semibold text-ink text-balance">
              Simple hardware, no subscription.
            </h2>
            <p className="font-body text-[17px] md:text-[18px] leading-[28px] text-muted text-pretty">
              Every unit includes a two-metre braided linen USB-C cable, universal power adapter,
              and a two-year hardware warranty.
            </p>
          </div>

          {/* 3 Pricing Tiers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PRICING_TIERS.map((tier) => {
              const isSelected = selectedTier === tier.id;
              return (
                <article
                  key={tier.id}
                  className={`bg-card text-on-card rounded-xl p-8 h-full flex flex-col justify-between gap-6 transition-colors duration-150 ${
                    isSelected
                      ? 'border-2 border-ink'
                      : tier.featured
                        ? 'border border-accent'
                        : 'border border-border'
                  }`}
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[12px] text-muted">{tier.tierLabel}</span>
                      {tier.featured && (
                        <span className="font-label text-[11px] text-ink font-medium">
                          Most chosen
                        </span>
                      )}
                    </div>
                    <h3 className="font-headline text-[26px] leading-[32px] font-semibold text-ink">
                      {tier.name}
                    </h3>
                    <p className="font-display text-[34px] leading-[40px] font-semibold text-ink tabular-nums">
                      ${tier.price}
                    </p>
                    <p className="font-body text-[15px] leading-[23px] text-muted text-pretty pt-1">
                      {tier.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTier(tier.id)}
                    aria-pressed={isSelected}
                    className={`rounded px-5 py-2.5 font-label text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                      isSelected
                        ? 'bg-primary text-on-primary'
                        : tier.featured
                          ? 'bg-accent text-on-accent hover:opacity-90'
                          : 'bg-paper text-ink border border-border hover:border-ink'
                    }`}
                  >
                    {isSelected ? `${tier.name} selected` : tier.buttonLabel}
                  </button>
                </article>
              );
            })}
          </div>

          {/* Finish / Quantity Configurator with Live Price */}
          <div className="bg-card border border-border rounded-xl p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] text-muted">Configure your order</span>
                <h3 className="font-title text-[20px] font-semibold text-ink">
                  {activeTierObj.name} · {selectedFinish}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Finish Selector */}
                <div className="flex flex-col gap-2">
                  <span className="font-label text-[11px] text-muted">Base finish</span>
                  <div className="flex flex-wrap gap-2">
                    {FINISH_OPTIONS.map((option) => {
                      const active = selectedFinish === option.name;
                      return (
                        <button
                          key={option.name}
                          type="button"
                          onClick={() => onSelectFinish(option.name)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-2 rounded px-3.5 py-2 font-label text-[12px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                            active
                              ? 'bg-primary text-on-primary border border-primary'
                              : 'bg-paper text-ink border border-border hover:border-ink'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="w-3 h-3 rounded-full border border-black/20 shrink-0"
                            style={{ backgroundColor: option.swatchHex }}
                          />
                          <span>{option.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity Stepper */}
                <div className="flex flex-col gap-2">
                  <span className="font-label text-[11px] text-muted">Quantity</span>
                  <div className="inline-flex items-center gap-4 bg-paper border border-border rounded px-3 py-1.5 w-fit">
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 flex items-center justify-center rounded text-ink hover:bg-card disabled:opacity-40 font-label text-[14px] cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      −
                    </button>
                    <span className="font-title text-[16px] font-semibold text-ink tabular-nums min-w-[2ch] text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(Math.min(10, quantity + 1))}
                      disabled={quantity >= 10}
                      aria-label="Increase quantity"
                      className="w-8 h-8 flex items-center justify-center rounded text-ink hover:bg-card disabled:opacity-40 font-label text-[14px] cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Total & Order CTA */}
            <div className="lg:col-span-4 bg-paper border border-border rounded-xl p-6 flex flex-col gap-4">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-label text-[12px] text-muted">Total</span>
                <span className="font-headline text-[30px] leading-[36px] font-semibold text-ink tabular-nums">
                  ${liveTotal}
                </span>
              </div>
              <span className="font-body text-[13px] text-muted">
                Ships in 3 business days. Free 30-day home trial.
              </span>
              <button
                type="button"
                onClick={onOpenOrderDrawer}
                className="w-full inline-flex items-center justify-center bg-accent text-on-accent rounded px-5 py-3 font-label text-[13px] font-medium whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Order Solstice
              </button>
            </div>
          </div>
        </section>

        {/* Section 3: Field Notes */}
        <section aria-label="Early owner notes" className="pt-8 border-t border-border flex flex-col gap-6">
          <span className="font-label text-[12px] text-muted tracking-[0.06em]">Field notes</span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {FIELD_NOTES.map((note) => (
              <blockquote
                key={note.author}
                className="bg-card border border-border rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <p className="font-body text-[15px] leading-[23px] text-ink text-pretty">
                  {note.quote}
                </p>
                <footer className="font-label text-[11px] text-muted">{note.author}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* Section 4: FAQ Accordion */}
        <section
          id="faq"
          className="scroll-mt-24 pt-8 border-t border-border grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-4 flex flex-col gap-2">
            <span className="font-label text-[12px] text-muted tracking-[0.06em]">FAQ</span>
            <h2 className="font-headline text-[28px] leading-[34px] font-semibold text-ink">
              Common questions.
            </h2>
            <p className="font-body text-[15px] leading-[23px] text-muted">
              Plain answers on setup, materials, and local privacy.
            </p>
          </div>

          <div className="lg:col-span-8 bg-card border border-border rounded-xl divide-y divide-border">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-paper/60 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-ink"
                  >
                    <span className="font-title text-[16px] font-semibold text-ink">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-muted shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5">
                      <p className="font-body text-[15px] leading-[23px] text-muted text-pretty">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 5: Closing CTA */}
        <section className="bg-hero-surface text-on-hero-surface rounded-xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-[12px] text-accent">Solstice One</span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] tracking-[-0.02em] font-semibold text-on-hero-surface text-balance">
              Light that knows the room.
            </h2>
            <p className="font-body text-[15px] text-[#D6D1C7]">
              Thirty-day home trial. Free shipping and two-year warranty.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenOrderDrawer}
              className="inline-flex items-center justify-center bg-accent text-on-accent rounded px-5 py-2.5 font-label text-[13px] font-medium whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Get Solstice
            </button>
            <a
              href="#demo"
              className="inline-flex items-center justify-center bg-hero-surface text-on-hero-surface border border-muted rounded px-5 py-2.5 font-label text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-on-hero-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-hero-surface"
            >
              Try the light
            </a>
          </div>
        </section>
      </div>

      {/* Complete Footer (matches Hero shell) */}
      <footer className="w-full bg-hero-surface text-on-hero-surface border-t border-ink">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display text-[16px] font-semibold text-on-hero-surface">
                Solstice
              </span>
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
              <span className="font-label text-[11px] text-[#D6D1C7]">
                Solstice One · Designed for calm rooms.
              </span>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
              <a href="#light" className="font-body text-[13px] text-[#D6D1C7] hover:text-on-hero-surface">
                Light
              </a>
              <a href="#climate" className="font-body text-[13px] text-[#D6D1C7] hover:text-on-hero-surface">
                Climate
              </a>
              <a href="#demo" className="font-body text-[13px] text-[#D6D1C7] hover:text-on-hero-surface">
                Demo
              </a>
              <a href="#specs" className="font-body text-[13px] text-[#D6D1C7] hover:text-on-hero-surface">
                Specs
              </a>
              <a href="#pricing" className="font-body text-[13px] text-[#D6D1C7] hover:text-on-hero-surface">
                Pricing
              </a>
              <a href="#faq" className="font-body text-[13px] text-[#D6D1C7] hover:text-on-hero-surface">
                FAQ
              </a>
            </nav>
          </div>

          <div className="pt-4 border-t border-ink flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <span className="font-label text-[11px] text-[#D6D1C7]">
              Free shipping · 30-day home trial · 2-year warranty
            </span>
            <span className="font-label text-[11px] text-[#D6D1C7]">
              Local-first · Matter 1.3 & Thread
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
