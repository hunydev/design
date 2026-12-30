export type StyleCategory =
  | 'minimal-editorial'
  | 'modern-saas'
  | 'bold-retro'
  | 'tech-data'
  | 'mood-luxury';

export type SurfaceTone = 'light' | 'dark' | 'colorful';
export type LayoutDensity = 'airy' | 'balanced' | 'dense';

export type TargetAppContext =
  | 'general'
  | 'landing'
  | 'dashboard'
  | 'blog'
  | 'mobile';

export interface ColorPalette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  accent: string;
  accentText: string;
  secondary: string;
}

export interface TypographySpec {
  display: string;
  displayLabel: string;
  body: string;
  bodyLabel: string;
  mono: string;
  monoLabel: string;
  headingWeight: number;
  headingTracking: string;
  bodyLineHeight: string;
  scaleRatio: string;
}

export interface GeometrySpec {
  radiusCard: string;
  radiusButton: string;
  radiusBadge: string;
  borderWidth: string;
  shadowCard: string;
  shadowButton: string;
}

export interface DesignStyle {
  id: string;
  index: string;
  name: string;
  nameKo: string;
  category: StyleCategory;
  tone: SurfaceTone;
  density: LayoutDensity;
  taglineKo: string;
  summaryKo: string;
  referenceVibe: string;
  keywords: string[];
  bestFor: string[];
  avoidFor: string[];
  palette: ColorPalette;
  typography: TypographySpec;
  geometry: GeometrySpec;
  signatureTraits: string[];
  layoutRules: string[];
  componentRules: {
    buttons: string;
    cards: string;
    inputs: string;
    navigation: string;
  };
  motionSpec: string;
  dos: string[];
  donts: string[];
  sampleCopy: {
    brand: string;
    eyebrow: string;
    headline: string;
    subcopy: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metricLabel: string;
    metricValue: string;
    metricDelta: string;
    badge: string;
  };
}

export interface CategoryMeta {
  id: StyleCategory | 'all';
  labelKo: string;
  labelEn: string;
  description: string;
}
