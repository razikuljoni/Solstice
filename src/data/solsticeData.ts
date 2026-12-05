export type ChapterKey = 'light' | 'climate' | 'calm';
export type PresetKey = 'evening' | 'focus' | 'sleep' | 'party';
export type TierKey = 'one' | 'sensor' | 'duo';
export type FinishName = 'Matte Charcoal' | 'Warm Stone' | 'Brushed Bronze';

export const IMAGES = {
  heroOrb: '/src/assets/images/solstice_orb_hero_1796481390857.jpg',
  explodedOrb: '/src/assets/images/solstice_orb_exploded_1796481391199.jpg',
  sceneEvening: '/src/assets/images/solstice_scene_evening_1796481393391.jpg',
  sceneFocus: '/src/assets/images/solstice_scene_focus_1796481393264.jpg',
  sceneSleep: '/src/assets/images/solstice_scene_sleep_1796481393111.jpg',
} as const;

export interface HardwareModule {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  specHighlight: string;
}

export const HARDWARE_MODULES: HardwareModule[] = [
  {
    id: 'light-module',
    indexLabel: '01 · Light module',
    title: 'Dual-channel dome',
    description:
      'Hand-frosted borosilicate glass diffuses flicker-free, 2200–6500K light evenly across walls and desks.',
    specHighlight: '3.3 borosilicate · 1100 lm',
  },
  {
    id: 'sensor-ring',
    indexLabel: '02 · Sensor ring',
    title: 'Optical sensor ring',
    description:
      'An anodized ring samples room brightness and solar angle every ten seconds without cameras or microphones.',
    specHighlight: '10 s cadence · Zero optics capture',
  },
  {
    id: 'climate-base',
    indexLabel: '03 · Climate base',
    title: 'Passive climate base',
    description:
      'Passive convection vents measure room temperature and relative humidity continuously at zero decibels.',
    specHighlight: '6061-T6 aluminum · 0 dBA',
  },
];

export interface ChapterItem {
  key: ChapterKey;
  tabLabel: string;
  cardIndex: string;
  cardSpecTag: string;
  cardTitle: string;
  cardBody: string;
  detailLeftLabel: string;
  detailLeftValue: string;
  detailRightLabel: string;
  detailRightValue: string;
  stageEyebrow: string;
  stageMetric: string;
  stageTitle: string;
  stageCopy: string;
  stageSpec: string;
}

export const CHAPTERS: ChapterItem[] = [
  {
    key: 'light',
    tabLabel: '01 Light',
    cardIndex: '01 · Light',
    cardSpecTag: '2200–6500K',
    cardTitle: 'Circadian scenes tuned to solar time',
    cardBody:
      'Solstice maps your latitude and indoor lux readings to build a continuous light curve. Morning light arrives cool and focused; evening light settles into warm amber so your eyes rest naturally.',
    detailLeftLabel: 'Spectrum',
    detailLeftValue: 'CRI 97+ R9 > 90',
    detailRightLabel: 'Transition',
    detailRightValue: 'Stepless 16-bit dim',
    stageEyebrow: 'Chapter 01 · Circadian light',
    stageMetric: '2700K · 180 lm',
    stageTitle: 'Circadian scenes that follow the window.',
    stageCopy:
      'From crisp 5600K morning clarity to warm 2200K ember light after dusk, Solstice shifts imperceptibly over hours rather than snapping between presets.',
    stageSpec: 'CRI 97+ · Zero flicker',
  },
  {
    key: 'climate',
    tabLabel: '02 Climate',
    cardIndex: '02 · Climate',
    cardSpecTag: '±0.1°C · ±1.5% RH',
    cardTitle: 'Temperature and humidity sensing in silence',
    cardBody:
      'A thermally isolated base chamber tracks temperature, relative humidity, and barometric shifts around your desk or bedside. When the air turns dry or stuffy, a subtle amber pulse signals you to open a window.',
    detailLeftLabel: 'Airflow',
    detailLeftValue: 'Passive convection',
    detailRightLabel: 'Cadence',
    detailRightValue: 'Every 10 seconds',
    stageEyebrow: 'Chapter 02 · Climate sensing',
    stageMetric: '21.4°C · 46% RH',
    stageTitle: 'Reads room air without a whisper.',
    stageCopy:
      'Precision thermal and humidity sensors sample passive airflow through the anodized base, alerting you with a quiet amber pulse when ventilation drops.',
    stageSpec: '±0.1°C accuracy · Fanless',
  },
  {
    key: 'calm',
    tabLabel: '03 Calm',
    cardIndex: '03 · Calm',
    cardSpecTag: '0 dBA · No screen',
    cardTitle: 'Silence, no screen, nothing asking for attention',
    cardBody:
      'There is no display to wake you at night, no speaker waiting for a wake word, and no cloud account required. Touch the frosted dome to dim or pause; Solstice handles the rest locally.',
    detailLeftLabel: 'Acoustic floor',
    detailLeftValue: '0 dBA fanless',
    detailRightLabel: 'Privacy',
    detailRightValue: 'Local-first processing',
    stageEyebrow: 'Chapter 03 · Silence & privacy',
    stageMetric: '0 dBA · Local',
    stageTitle: 'No screen, no chimes, no cloud.',
    stageCopy:
      'Designed to disappear into a nightstand or bookshelf. Tap the glass dome to dim or hold to pause; everything runs locally on the device.',
    stageSpec: 'No display · No microphone',
  },
];

export interface DemoPreset {
  key: PresetKey;
  label: string;
  sceneLabel: string;
  kelvin: number;
  brightness: number;
  note: string;
  temp: string;
  humidity: string;
  airQuality: string;
}

export const DEMO_PRESETS: Record<PresetKey, DemoPreset> = {
  evening: {
    key: 'evening',
    label: 'Evening',
    sceneLabel: 'Evening',
    kelvin: 2700,
    brightness: 68,
    note: 'Warm amber · Dusk curve',
    temp: '21.4°C',
    humidity: '45%',
    airQuality: 'Good',
  },
  focus: {
    key: 'focus',
    label: 'Focus',
    sceneLabel: 'Focus',
    kelvin: 5600,
    brightness: 95,
    note: 'Cool daylight · High clarity',
    temp: '20.8°C',
    humidity: '44%',
    airQuality: 'Good',
  },
  sleep: {
    key: 'sleep',
    label: 'Sleep',
    sceneLabel: 'Sleep',
    kelvin: 2200,
    brightness: 18,
    note: 'Low ember · Night rest',
    temp: '19.6°C',
    humidity: '48%',
    airQuality: 'Optimal',
  },
  party: {
    key: 'party',
    label: 'Party',
    sceneLabel: 'Party',
    kelvin: 3200,
    brightness: 85,
    note: 'Warm glow · Social room',
    temp: '22.1°C',
    humidity: '47%',
    airQuality: 'Good',
  },
};

export interface LifestyleScene {
  id: PresetKey;
  timeMeta: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const LIFESTYLE_SCENES: LifestyleScene[] = [
  {
    id: 'evening',
    timeMeta: '19:30 · Evening · 2700K',
    title: 'Travertine shelf',
    description: 'Warm 2700K amber softens the living room as daylight fades.',
    image: IMAGES.sceneEvening,
    alt: 'Solstice One orb lamp glowing warm amber on a travertine and oak living room shelf at dusk',
  },
  {
    id: 'focus',
    timeMeta: '09:15 · Focus · 5600K',
    title: 'North-facing study',
    description: 'Balanced 5600K fill matches overcast window light without glare.',
    image: IMAGES.sceneFocus,
    alt: 'Solstice One orb lamp on a solid oak study desk by a north-facing window in crisp daylight',
  },
  {
    id: 'sleep',
    timeMeta: '22:45 · Sleep · 2200K',
    title: 'Bedside oak',
    description: 'Low 2200K ember fades out smoothly on a thirty-minute timer.',
    image: IMAGES.sceneSleep,
    alt: 'Solstice One orb lamp dimmed to a low warm ember glow on an oak bedroom nightstand',
  },
];

export interface SpecRow {
  label: string;
  value: string;
}

export const SPEC_ROWS: SpecRow[] = [
  { label: 'Colour temperature', value: '2200–6500K' },
  { label: 'Peak output', value: '1100 lumens' },
  { label: 'Colour rendering', value: 'CRI 95 (R9 > 90)' },
  { label: 'Connectivity', value: 'Matter + Thread + Wi-Fi + Bluetooth' },
  { label: 'Power input', value: 'USB-C 12W' },
  { label: 'Diameter', value: '148mm' },
  { label: 'Weight', value: '320g' },
];

export interface PricingTier {
  id: TierKey;
  tierLabel: string;
  name: string;
  price: number;
  description: string;
  buttonLabel: string;
  featured?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'one',
    tierLabel: 'Tier 01',
    name: 'One',
    price: 189,
    description:
      'Single Solstice One orb lamp with built-in ambient lux, temperature, and humidity sensing.',
    buttonLabel: 'Select One',
  },
  {
    id: 'sensor',
    tierLabel: 'Tier 02',
    name: 'One + Sensor',
    price: 249,
    description:
      'Solstice One paired with a wireless remote room puck for across-the-room thermal and light accuracy.',
    buttonLabel: 'Select One + Sensor',
    featured: true,
  },
  {
    id: 'duo',
    tierLabel: 'Tier 03',
    name: 'Duo',
    price: 329,
    description:
      'Two Solstice One units synced over Thread so bedroom and study follow the same calm daily curve.',
    buttonLabel: 'Select Duo',
  },
];

export interface FinishOption {
  name: FinishName;
  swatchHex: string;
}

export const FINISH_OPTIONS: FinishOption[] = [
  { name: 'Matte Charcoal', swatchHex: '#252422' },
  { name: 'Warm Stone', swatchHex: '#D5CFC3' },
  { name: 'Brushed Bronze', swatchHex: '#7B6753' },
];

export interface FieldNote {
  quote: string;
  author: string;
}

export const FIELD_NOTES: FieldNote[] = [
  {
    quote:
      '“The only smart object in our apartment that never asks to be looked at. It simply warms the room as dusk settles.”',
    author: 'Maren Lindholm · Architect, Copenhagen',
  },
  {
    quote:
      '“Having 5600K fill at my desk that actually matches the north window makes late-afternoon reading effortless.”',
    author: 'Kenji Takahashi · Industrial Designer',
  },
  {
    quote:
      '“Paired over Thread with Home Assistant in under two minutes. Zero cloud dependency, zero fan hum.”',
    author: 'Nadia Okafor · Systems Engineer',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Does Solstice require an app or cloud account?',
    answer:
      'No. Out of the box, Solstice runs its circadian curve locally and responds to touch on the glass dome. The optional companion app and Matter integration are there if you want custom schedules.',
  },
  {
    question: 'How does the climate sensor stay accurate near a warm lamp?',
    answer:
      'The thermal and humidity chamber sits at the bottom of the anodized base, thermally isolated from the upper LED heatsink and ventilated through passive micro-perforations.',
  },
  {
    question: 'Can I use Solstice with Apple Home or Home Assistant?',
    answer:
      'Yes. Solstice One ships with Matter 1.3 over Thread and Wi-Fi, exposing both light controls and temperature/humidity readings directly to your local hub.',
  },
  {
    question: 'What is included in the 30-day home trial?',
    answer:
      'Live with Solstice for thirty days. If it does not earn its place on your desk or nightstand, return it with a prepaid label for a full refund.',
  },
];

/**
 * Interpolates a realistic orb color across 2200K (deep warm ember) -> 2700K (warm amber)
 * -> 4000K (neutral alabaster) -> 5600K–6500K (crisp daylight / moonlight).
 */
export function kelvinToColorHex(kelvin: number): string {
  const stops: Array<{ k: number; rgb: [number, number, number] }> = [
    { k: 2200, rgb: [217, 121, 37] },
    { k: 2700, rgb: [232, 163, 61] },
    { k: 3800, rgb: [242, 212, 162] },
    { k: 5000, rgb: [194, 217, 232] },
    { k: 6500, rgb: [127, 179, 213] },
  ];

  const clamped = Math.max(2200, Math.min(6500, kelvin));
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (clamped >= a.k && clamped <= b.k) {
      const t = (clamped - a.k) / (b.k - a.k);
      const r = Math.round(a.rgb[0] + (b.rgb[0] - a.rgb[0]) * t);
      const g = Math.round(a.rgb[1] + (b.rgb[1] - a.rgb[1]) * t);
      const bl = Math.round(a.rgb[2] + (b.rgb[2] - a.rgb[2]) * t);
      return `rgb(${r}, ${g}, ${bl})`;
    }
  }
  return '#E8A33D';
}
