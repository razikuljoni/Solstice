import { Network, Radio, ShieldCheck, SlidersHorizontal, Zap } from 'lucide-react';

const MARQUEE_TOKENS = [
  '2700K · 6500K · 21°C · 45% RH',
  'CRI 95 · R9 > 90 · 1100 lm',
  '0 dBA Fanless · Local-first',
  'Matter 1.3 · Thread · USB-C 12W',
];

export function BentoFeaturesSection() {
  return (
    <div id="climate" className="scroll-mt-16">
      {/* Velocity Marquee Strip */}
      <div
        className="w-full bg-hero-surface text-on-hero-surface border-y border-ink overflow-hidden py-4"
        aria-label="Solstice optical and climate specifications"
      >
        <div className="marquee-track items-center gap-8">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1}
              className="flex items-center gap-8 pr-8 whitespace-nowrap"
            >
              {MARQUEE_TOKENS.map((item, idx) => (
                <span
                  key={`${loopIndex}-${idx}`}
                  className={`font-label text-[13px] tabular-nums ${
                    idx % 2 === 0 ? 'text-accent' : 'text-[#D6D1C7]'
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 6-Tile Bento Features Grid */}
      <section className="max-w-6xl w-full mx-auto px-6 py-16 md:py-20 flex flex-col gap-8">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-[12px] text-muted tracking-[0.06em]">
            Capabilities · Six systems
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.02em] font-semibold text-ink text-balance">
            Built to sense, never to interrupt.
          </h2>
          <p className="font-body text-[17px] md:text-[18px] leading-[28px] text-muted text-pretty">
            Every component inside Solstice One works quietly in the background—pairing precision
            room sensing with local-first control and enduring materials.
          </p>
        </div>

        {/* Mixed-Size 12-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Tile 1: Sensor (7 cols) */}
          <article className="md:col-span-7 bg-card text-on-card border border-border rounded-xl p-8 h-full flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-[12px] text-muted">01 · Sensor</span>
                <Radio className="w-5 h-5 text-ink" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-[24px] leading-[30px] md:text-[28px] md:leading-[34px] tracking-[-0.015em] font-semibold text-ink">
                Ambient lux and thermal array
              </h3>
              <p className="font-body text-[15px] leading-[23px] text-muted text-pretty max-w-xl">
                An optical photodiode and solid-state hygrometer sample room light, temperature, and
                humidity every ten seconds without a camera or microphone.
              </p>
            </div>
            <div className="pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <span className="font-label text-[11px] text-muted block">Colour range</span>
                <span className="font-title text-[16px] font-semibold text-ink tabular-nums">
                  2200–6500K
                </span>
              </div>
              <div>
                <span className="font-label text-[11px] text-muted block">Thermal</span>
                <span className="font-title text-[16px] font-semibold text-ink tabular-nums">
                  ±0.1°C
                </span>
              </div>
              <div>
                <span className="font-label text-[11px] text-muted block">Humidity</span>
                <span className="font-title text-[16px] font-semibold text-ink tabular-nums">
                  ±1.5% RH
                </span>
              </div>
            </div>
          </article>

          {/* Tile 2: App (5 cols, dark contrast card) */}
          <article className="md:col-span-5 bg-hero-surface text-on-hero-surface rounded-xl p-8 h-full flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-[12px] text-accent">02 · App</span>
                <SlidersHorizontal className="w-5 h-5 text-accent" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-[24px] leading-[30px] md:text-[28px] md:leading-[34px] tracking-[-0.015em] font-semibold text-on-hero-surface">
                Optional companion, never required
              </h3>
              <p className="font-body text-[15px] leading-[23px] text-[#D6D1C7] text-pretty">
                Set your wake window once or leave it automatic. Tap the glass dome to dim or hold
                to pause without opening your phone.
              </p>
            </div>
            <div className="pt-4 border-t border-ink flex items-center justify-between gap-4">
              <span className="font-label text-[12px] text-[#D6D1C7] tabular-nums">
                07:00 Morning · 21:30 Dusk
              </span>
              <span className="font-label text-[11px] text-accent">Autonomous</span>
            </div>
          </article>

          {/* Tile 3: Matter (4 cols) */}
          <article className="md:col-span-4 bg-card text-on-card border border-border rounded-xl p-6 h-full flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-[12px] text-muted">03 · Matter</span>
                <Network className="w-5 h-5 text-ink" aria-hidden="true" />
              </div>
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-ink">
                Native Thread & Matter 1.3
              </h3>
              <p className="font-body text-[15px] leading-[23px] text-muted text-pretty">
                Pairs directly with Apple Home, Home Assistant, and local border routers over an
                encrypted mesh—no proprietary bridge needed.
              </p>
            </div>
            <span className="font-label text-[11px] text-muted pt-3 border-t border-border">
              Works offline on LAN
            </span>
          </article>

          {/* Tile 4: Energy (4 cols) */}
          <article className="md:col-span-4 bg-card text-on-card border border-border rounded-xl p-6 h-full flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-[12px] text-muted">04 · Energy</span>
                <Zap className="w-5 h-5 text-ink" aria-hidden="true" />
              </div>
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-ink">
                4.2W typical draw
              </h3>
              <p className="font-body text-[15px] leading-[23px] text-muted text-pretty">
                High-efficacy dual-channel LEDs and an ultra-low-power sensing core draw less
                electricity in a year than a single kettle boil.
              </p>
            </div>
            <span className="font-label text-[11px] text-muted pt-3 border-t border-border tabular-nums">
              USB-C PD · 0.3W standby
            </span>
          </article>

          {/* Tile 5: Privacy (4 cols) */}
          <article className="md:col-span-4 bg-card text-on-card border border-border rounded-xl p-6 h-full flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-[12px] text-muted">05 · Privacy</span>
                <ShieldCheck className="w-5 h-5 text-ink" aria-hidden="true" />
              </div>
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-ink">
                Local-first by hardware
              </h3>
              <p className="font-body text-[15px] leading-[23px] text-muted text-pretty">
                No microphones, no cameras, and no mandatory cloud account. Every circadian
                calculation and sensor log stays inside your home.
              </p>
            </div>
            <span className="font-label text-[11px] text-muted pt-3 border-t border-border">
              Zero telemetry upload
            </span>
          </article>

          {/* Tile 6: Materials (12 cols) */}
          <article className="md:col-span-12 bg-card text-on-card border border-border rounded-xl p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-[12px] text-muted">06 · Materials</span>
              <h3 className="font-headline text-[24px] leading-[30px] md:text-[28px] md:leading-[34px] tracking-[-0.015em] font-semibold text-ink">
                Hand-frosted glass and bead-blasted aluminum
              </h3>
              <p className="font-body text-[15px] leading-[23px] text-muted text-pretty">
                Built without painted plastics or glued seams. The borosilicate dome twists off
                cleanly for dusting or future servicing, resting on CNC-machined 6061-T6 aluminum.
              </p>
            </div>
            <div className="font-label text-[12px] text-ink flex flex-wrap items-center gap-2 shrink-0">
              <span>Borosilicate 3.3</span>
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
              <span>6061-T6 Aluminum</span>
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
              <span>Braided linen cord</span>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
