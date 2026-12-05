import { useState } from 'react';
import {
  DEMO_PRESETS,
  kelvinToColorHex,
  LIFESTYLE_SCENES,
  PresetKey,
} from '../data/solsticeData';
import { ImageWithFallback } from './ImageWithFallback';

const PRESET_ORDER: PresetKey[] = ['evening', 'focus', 'sleep', 'party'];

export function InteractiveDemoSection() {
  const [activePreset, setActivePreset] = useState<PresetKey | 'custom'>('evening');
  const [kelvin, setKelvin] = useState<number>(DEMO_PRESETS.evening.kelvin);
  const [brightness, setBrightness] = useState<number>(DEMO_PRESETS.evening.brightness);
  const [domePaused, setDomePaused] = useState<boolean>(false);

  const effectiveBrightness = domePaused ? 12 : brightness;
  const orbColor = kelvinToColorHex(kelvin);
  const isCool = kelvin >= 4500;

  const currentClimate =
    activePreset !== 'custom'
      ? DEMO_PRESETS[activePreset]
      : {
          temp: kelvin >= 4500 ? '20.9°C' : '21.4°C',
          humidity: kelvin >= 4500 ? '44%' : '46%',
          airQuality: 'Good',
        };

  const sceneLabel =
    activePreset !== 'custom' ? DEMO_PRESETS[activePreset].sceneLabel : 'Custom';

  const spectrumNote = domePaused
    ? 'Touch-paused · 12% rest ember'
    : activePreset !== 'custom'
      ? DEMO_PRESETS[activePreset].note
      : isCool
        ? 'Cool daylight · Custom'
        : 'Warm amber · Custom';

  function selectPreset(key: PresetKey) {
    const preset = DEMO_PRESETS[key];
    setActivePreset(key);
    setKelvin(preset.kelvin);
    setBrightness(preset.brightness);
    setDomePaused(false);
  }

  function handleKelvinChange(nextKelvin: number) {
    setActivePreset('custom');
    setKelvin(nextKelvin);
    setDomePaused(false);
  }

  function handleBrightnessChange(nextBrightness: number) {
    setActivePreset('custom');
    setBrightness(nextBrightness);
    setDomePaused(false);
  }

  const glowAlpha = Math.max(0.18, effectiveBrightness / 100);

  return (
    <div className="max-w-6xl w-full mx-auto px-6 py-16 md:py-20 flex flex-col gap-16">
      {/* Section 1: Interactive Demo ("Try the light") */}
      <section id="demo" className="scroll-mt-24 flex flex-col gap-8">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-[12px] text-muted tracking-[0.06em]">
            Interactive demo · Try the light
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.02em] font-semibold text-ink text-balance">
            Tune the room in real time.
          </h2>
          <p className="font-body text-[17px] md:text-[18px] leading-[28px] text-muted text-pretty">
            Shift between warm evening amber and crisp daylight, or select a room preset to see how
            Solstice responds. Tap the dome to test touch-dimming.
          </p>
        </div>

        {/* Demo Widget Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Live Orb Preview Widget */}
          <div className="lg:col-span-5 bg-hero-surface text-on-hero-surface rounded-xl p-8 flex flex-col justify-between gap-8">
            <div className="flex items-center justify-between gap-4 border-b border-ink pb-4">
              <span
                className={`font-label text-[12px] ${
                  isCool ? 'text-moonlight' : 'text-accent'
                }`}
              >
                Scene · {sceneLabel}
              </span>
              <span
                className={`font-label text-[12px] rounded px-2.5 py-0.5 tabular-nums font-medium ${
                  isCool ? 'bg-moonlight text-on-moonlight' : 'bg-accent text-on-accent'
                }`}
              >
                {kelvin}K
              </span>
            </div>

            {/* Live Frosted Orb Dome (tap to toggle touch-pause) */}
            <div className="flex flex-col items-center justify-center py-4 gap-3">
              <button
                type="button"
                onClick={() => setDomePaused((prev) => !prev)}
                aria-pressed={domePaused}
                aria-label={
                  domePaused
                    ? 'Resume Solstice orb brightness'
                    : 'Tap dome to dim Solstice orb to 12% rest mode'
                }
                className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent rounded-full"
              >
                <div
                  className="w-44 h-44 rounded-full transition-all duration-200 flex flex-col items-center justify-center shadow-lg"
                  style={{
                    backgroundColor: orbColor,
                    opacity: 0.35 + glowAlpha * 0.65,
                    boxShadow: `0 0 ${Math.round(16 + glowAlpha * 48)}px ${orbColor}`,
                  }}
                >
                  <span className="font-title text-[22px] font-semibold text-on-accent tabular-nums">
                    {effectiveBrightness}%
                  </span>
                  <span className="font-label text-[11px] text-on-accent/80 mt-0.5">
                    {domePaused ? 'Tap to resume' : 'Tap dome'}
                  </span>
                </div>
                {/* Anodized aluminum base */}
                <div className="w-28 h-4 -mt-1.5 rounded-b bg-[#2B2927] border-t border-white/10" />
              </button>
            </div>

            <div className="pt-4 border-t border-ink flex items-center justify-between gap-4">
              <span className="font-label text-[12px] text-[#D6D1C7]">{spectrumNote}</span>
              <span className="font-label text-[11px] text-[#D6D1C7] tabular-nums">
                CRI 95 · 0 dBA
              </span>
            </div>
          </div>

          {/* Right: Control Panel + Climate Readout */}
          <div className="lg:col-span-7 bg-card text-on-card border border-border rounded-xl p-8 flex flex-col justify-between gap-8">
            {/* 4 Scene Preset Buttons */}
            <div className="flex flex-col gap-2.5">
              <span className="font-label text-[12px] text-muted">Scene presets</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PRESET_ORDER.map((key) => {
                  const preset = DEMO_PRESETS[key];
                  const active = activePreset === key && !domePaused;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => selectPreset(key)}
                      aria-pressed={active}
                      className={`rounded px-4 py-2.5 font-label text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                        active
                          ? 'bg-primary text-on-primary border border-primary'
                          : 'bg-paper text-ink border border-border hover:border-ink'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sliders */}
            <div className="flex flex-col gap-6">
              {/* Colour Temperature Slider */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="kelvin-slider" className="font-title text-[16px] font-semibold text-ink">
                    Colour temperature
                  </label>
                  <span className="font-label text-[13px] text-ink tabular-nums">{kelvin}K</span>
                </div>
                <input
                  id="kelvin-slider"
                  type="range"
                  min={2200}
                  max={6500}
                  step={50}
                  value={kelvin}
                  onChange={(e) => handleKelvinChange(Number(e.target.value))}
                  className="solstice-slider"
                />
                <div className="flex items-center justify-between">
                  <span className="font-label text-[11px] text-muted tabular-nums">
                    2200K Warm
                  </span>
                  <span className="font-label text-[11px] text-muted tabular-nums">
                    6500K Daylight
                  </span>
                </div>
              </div>

              {/* Brightness Slider */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="brightness-slider" className="font-title text-[16px] font-semibold text-ink">
                    Brightness
                  </label>
                  <span className="font-label text-[13px] text-ink tabular-nums">
                    {effectiveBrightness}%
                  </span>
                </div>
                <input
                  id="brightness-slider"
                  type="range"
                  min={5}
                  max={100}
                  step={1}
                  value={effectiveBrightness}
                  onChange={(e) => handleBrightnessChange(Number(e.target.value))}
                  className="solstice-slider"
                />
                <div className="flex items-center justify-between">
                  <span className="font-label text-[11px] text-muted tabular-nums">5% Ember</span>
                  <span className="font-label text-[11px] text-muted tabular-nums">100% Full</span>
                </div>
              </div>
            </div>

            {/* Climate Readout */}
            <div className="pt-6 border-t border-border flex flex-col gap-3">
              <span className="font-label text-[12px] text-muted">Live room climate</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-paper border border-border rounded-lg p-4 flex flex-col gap-1">
                  <span className="font-label text-[11px] text-muted">Temperature</span>
                  <span className="font-title text-[20px] font-semibold text-ink tabular-nums">
                    {currentClimate.temp}
                  </span>
                </div>
                <div className="bg-paper border border-border rounded-lg p-4 flex flex-col gap-1">
                  <span className="font-label text-[11px] text-muted">Humidity</span>
                  <span className="font-title text-[20px] font-semibold text-ink tabular-nums">
                    {currentClimate.humidity}
                  </span>
                </div>
                <div className="bg-paper border border-border rounded-lg p-4 flex flex-col gap-1">
                  <span className="font-label text-[11px] text-muted">Air quality</span>
                  <span className="font-title text-[20px] font-semibold text-ink">
                    {currentClimate.airQuality}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Horizontal Lifestyle Gallery (3 Scenes) */}
      <section aria-label="Lifestyle scenes gallery" className="pt-8 border-t border-border flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] text-muted tracking-[0.06em]">In the room</span>
            <h3 className="font-headline text-[24px] leading-[30px] md:text-[28px] md:leading-[34px] tracking-[-0.015em] font-semibold text-ink">
              Three hours, three rooms.
            </h3>
          </div>
          <span className="font-label text-[12px] text-muted tabular-nums">
            Click a room to load its light curve
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {LIFESTYLE_SCENES.map((scene) => {
            const isSelected = activePreset === scene.id;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => selectPreset(scene.id)}
                className={`text-left bg-card text-on-card rounded-xl overflow-hidden h-full flex flex-col transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  isSelected
                    ? 'border border-ink -translate-y-0.5'
                    : 'border border-border hover:border-muted hover:-translate-y-0.5'
                }`}
              >
                <div className="w-full aspect-[4/3] overflow-hidden bg-paper">
                  <ImageWithFallback
                    src={scene.image}
                    alt={scene.alt}
                    className="w-full h-full object-cover"
                    fallbackTitle={scene.title}
                  />
                </div>
                <div className="p-6 flex flex-col gap-1.5">
                  <span className="font-label text-[11px] text-muted tabular-nums">
                    {scene.timeMeta}
                  </span>
                  <h4 className="font-title text-[20px] font-semibold text-ink">{scene.title}</h4>
                  <p className="font-body text-[14px] leading-[21px] text-muted text-pretty">
                    {scene.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
