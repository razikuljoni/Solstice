import { useState } from 'react';
import {
  CHAPTERS,
  ChapterKey,
  HARDWARE_MODULES,
  IMAGES,
} from '../data/solsticeData';
import { ImageWithFallback } from './ImageWithFallback';

export function ProductRevealSection() {
  const [activeModuleId, setActiveModuleId] = useState<string>(HARDWARE_MODULES[0].id);
  const [activeChapter, setActiveChapter] = useState<ChapterKey>('light');

  const currentChapter = CHAPTERS.find((c) => c.key === activeChapter) ?? CHAPTERS[0];

  return (
    <>
      {/* Section 1: Product Reveal (Exploded View) */}
      <section
        id="architecture"
        className="max-w-6xl mx-auto px-6 py-16 md:py-20 flex flex-col gap-8"
      >
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-[12px] text-muted tracking-[0.06em]">
            Architecture · Three modules
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.02em] font-semibold text-ink text-balance">
            Three quiet layers inside one sphere.
          </h2>
          <p className="font-body text-[17px] md:text-[18px] leading-[28px] text-muted text-pretty">
            Solstice One separates into a hand-frosted glass diffuser, an optical sensor ring, and
            a solid-state climate base. No moving parts, no exposed fasteners.
          </p>
        </div>

        {/* Exploded Product Render */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <ImageWithFallback
            src={IMAGES.explodedOrb}
            alt="Exploded view of the Solstice One orb lamp separated into top frosted glass light dome, middle optical sensor ring, and bottom perforated climate base"
            className="w-full h-auto max-h-[480px] object-cover"
            fallbackTitle="Solstice One · Exploded 3-layer hardware view"
          />
        </div>

        {/* Three Module Breakdown Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {HARDWARE_MODULES.map((mod) => {
            const isSelected = mod.id === activeModuleId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveModuleId(mod.id)}
                aria-pressed={isSelected}
                className={`text-left bg-card text-on-card rounded-xl p-6 h-full flex flex-col justify-between gap-4 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  isSelected
                    ? 'border border-ink'
                    : 'border border-border hover:border-muted'
                }`}
              >
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] text-muted">{mod.indexLabel}</span>
                  <h3 className="font-title text-[20px] leading-[28px] font-semibold text-ink">
                    {mod.title}
                  </h3>
                </div>
                <p className="font-body text-[15px] leading-[23px] text-muted text-pretty">
                  {mod.description}
                </p>
                <span className="font-label text-[12px] text-ink pt-3 border-t border-border w-full tabular-nums">
                  {mod.specHighlight}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 2: Sticky-Split Chapters */}
      <section className="border-t border-border bg-paper">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] text-muted tracking-[0.06em]">
                How it behaves
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.02em] font-semibold text-ink text-balance">
                Three quiet rhythms.
              </h2>
            </div>

            {/* Chapter Switcher Tabs */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Solstice chapters"
            >
              {CHAPTERS.map((chapter) => {
                const active = chapter.key === activeChapter;
                return (
                  <button
                    key={chapter.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveChapter(chapter.key)}
                    className={`rounded px-4 py-2 font-label text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                      active
                        ? 'bg-primary text-on-primary border border-primary'
                        : 'bg-card text-ink border border-border hover:border-ink'
                    }`}
                  >
                    {chapter.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Sticky Active Readout Card */}
            <div className="bg-hero-surface text-on-hero-surface rounded-xl p-8 flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-ink pb-4">
                <span className="font-label text-[12px] text-accent">
                  {currentChapter.stageEyebrow}
                </span>
                <span className="font-label text-[12px] text-[#D6D1C7] tabular-nums">
                  {currentChapter.stageMetric}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-[26px] leading-[32px] tracking-[-0.015em] font-semibold text-on-hero-surface text-balance">
                  {currentChapter.stageTitle}
                </h3>
                <p className="font-body text-[15px] leading-[23px] text-[#D6D1C7] text-pretty">
                  {currentChapter.stageCopy}
                </p>
              </div>

              <div className="pt-4 border-t border-ink flex items-center justify-between gap-4">
                <span className="font-label text-[11px] text-[#D6D1C7] tracking-wide">
                  {currentChapter.stageSpec}
                </span>
                <span className="font-label text-[11px] text-accent">Active</span>
              </div>
            </div>
          </div>

          {/* Right Scrollable Chapters */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {CHAPTERS.map((chapter) => {
              const active = chapter.key === activeChapter;
              return (
                <article
                  key={chapter.key}
                  id={chapter.key}
                  onClick={() => setActiveChapter(chapter.key)}
                  className={`scroll-mt-24 bg-card text-on-card rounded-xl p-8 flex flex-col gap-4 transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'border border-ink'
                      : 'border border-border hover:border-muted'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-label text-muted">
                    <span>{chapter.cardIndex}</span>
                    <span className="tabular-nums text-ink">{chapter.cardSpecTag}</span>
                  </div>

                  <h3 className="font-headline text-[24px] leading-[30px] md:text-[28px] md:leading-[34px] tracking-[-0.015em] font-semibold text-ink text-balance">
                    {chapter.cardTitle}
                  </h3>

                  <p className="font-body text-[15px] leading-[23px] text-muted text-pretty">
                    {chapter.cardBody}
                  </p>

                  <div className="pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="font-label text-[11px] text-muted block">
                        {chapter.detailLeftLabel}
                      </span>
                      <span className="font-title text-[16px] font-semibold text-ink tabular-nums">
                        {chapter.detailLeftValue}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-[11px] text-muted block">
                        {chapter.detailRightLabel}
                      </span>
                      <span className="font-title text-[16px] font-semibold text-ink tabular-nums">
                        {chapter.detailRightValue}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
