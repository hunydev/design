import type { DesignStyle, TargetAppContext } from '../types/design';

const CONTEXT_INSTRUCTIONS: Record<TargetAppContext, { label: string; guidance: string }> = {
  general: {
    label: '범용 / 전체 UI',
    guidance: 'Apply this design system consistently across layout, typography, surfaces, interactive states, and responsive breakpoints.',
  },
  landing: {
    label: '랜딩 페이지',
    guidance: 'Focus on a memorable above-the-fold hero, structured feature sections, social proof/metrics, and unmistakable primary CTAs following this aesthetic.',
  },
  dashboard: {
    label: '대시보드 / SaaS',
    guidance: 'Prioritize scannable navigation, KPI cards, filter bars, data tables/lists, and clear empty/loading/active states while preserving this exact visual identity.',
  },
  blog: {
    label: '블로그 / 문서',
    guidance: 'Optimize reading measure (65–72ch), heading hierarchy, code blocks, callouts, and table-of-contents navigation in this design language.',
  },
  mobile: {
    label: '모바일 웹 / 앱',
    guidance: 'Design mobile-first with generous 44px+ touch targets, bottom-friendly primary actions, clean card stacking, and zero horizontal overflow.',
  },
};

export const CONTEXT_OPTIONS: { id: TargetAppContext; label: string }[] = (
  Object.keys(CONTEXT_INSTRUCTIONS) as TargetAppContext[]
).map((id) => ({
  id,
  label: CONTEXT_INSTRUCTIONS[id].label,
}));

export function getPromptUrl(styleId: string): string {
  return `https://design.huny.dev/prompts/${styleId}.md`;
}

function getScrollbarSpec(style: DesignStyle, radiusCardClean: string) {
  if (style.id === 'retro-os-95') {
    return {
      width: '12px',
      radius: '0px',
      track: '#DFDFDF',
      thumb: '#C0C0C0',
      hover: '#A0A0A0',
      cssWidth: 'auto',
      note: '클래식 OS 느낌의 각진 스크롤바(트랙 `#DFDFDF`, 썸 `#C0C0C0`, 0px 직각)로 브라우저 기본 스타일을 대체합니다.',
    };
  }
  const isSharp = radiusCardClean === '0px' || radiusCardClean === '2px';
  const radius = isSharp ? '0px' : '999px';
  const useMutedThumb =
    style.palette.border.startsWith('rgba') ||
    style.id === 'clay-playful' ||
    style.id === 'bento-modular';
  const thumbVar = useMutedThumb ? 'var(--text-muted)' : 'var(--border)';
  const thumbHex = useMutedThumb ? style.palette.textMuted : style.palette.border;

  return {
    width: '6px',
    radius,
    track: style.palette.bg,
    thumb: thumbHex,
    thumbVar,
    hover: style.palette.textMuted,
    cssWidth: 'thin',
    note: `브라우저 기본 스크롤바 대신 테마에 맞춘 얇은 스크롤바(트랙 \`${style.palette.bg}\`, 썸 \`${thumbHex}\`, 모서리 \`${radius}\`)를 은은하게 적용합니다.`,
  };
}

export function generateDesignMarkdown(style: DesignStyle, context: TargetAppContext = 'general'): string {
  const ctx = CONTEXT_INSTRUCTIONS[context];
  const radiusCardClean = style.geometry.radiusCard.split(' ')[0];
  const radiusButtonClean = style.geometry.radiusButton.split(' ')[0];
  const radiusBadgeClean = style.geometry.radiusBadge.split(' ')[0];
  const sb = getScrollbarSpec(style, radiusCardClean);

  return `# DESIGN.md — ${style.name} (${style.nameKo})

> Source: https://design.huny.dev/?style=${style.id}
> Raw Guide URL: ${getPromptUrl(style.id)}
> Category: \`${style.category}\` | Tone: \`${style.tone}\` | Density: \`${style.density}\`

## 1. Visual Essence & Aesthetic Direction

- **One-line Feel**: ${style.taglineKo}
- **Concept**: ${style.summaryKo}
- **Reference Vibe**: ${style.referenceVibe}
- **Target Context (${ctx.label})**: ${ctx.guidance}
- **Best For**: ${style.bestFor.join(', ')}
- **Avoid For**: ${style.avoidFor.join(', ')}

### Signature Traits (Must Implement)
${style.signatureTraits.map((item) => `- ${item}`).join('\n')}

---

## 2. Color System & Semantic Tokens

| Token | Value | Role |
| --- | --- | --- |
| \`--color-bg\` | \`${style.palette.bg}\` | Main page canvas background |
| \`--color-surface\` | \`${style.palette.surface}\` | Primary card / panel surface |
| \`--color-surface-alt\` | \`${style.palette.surfaceAlt}\` | Secondary container / subtle contrast block |
| \`--color-text\` | \`${style.palette.text}\` | Primary headings & body ink |
| \`--color-text-muted\` | \`${style.palette.textMuted}\` | Captions, metadata, secondary labels |
| \`--color-border\` | \`${style.palette.border}\` | Structural dividers & component borders |
| \`--color-accent\` | \`${style.palette.accent}\` | Primary CTA & focal highlight |
| \`--color-accent-text\` | \`${style.palette.accentText}\` | Foreground text on accent surface |
| \`--color-secondary\` | \`${style.palette.secondary}\` | Supporting accent / semantic signal |

---

## 3. Typography Hierarchy

- **Display / Headings**: \`${style.typography.display}\` (Weight: \`${style.typography.headingWeight}\`, Tracking: \`${style.typography.headingTracking}\`)
- **Body / UI**: \`${style.typography.body}\` (Line-height: \`${style.typography.bodyLineHeight}\`)
- **Monospace / Meta**: \`${style.typography.mono}\`
- **Type Scale**: ${style.typography.scaleRatio}

---

## 4. Geometry, Borders & Elevation

- **Card Radius**: \`${style.geometry.radiusCard}\`
- **Button Radius**: \`${style.geometry.radiusButton}\`
- **Badge Radius**: \`${style.geometry.radiusBadge}\`
- **Border Width**: \`${style.geometry.borderWidth}\`
- **Card Shadow**: \`${style.geometry.shadowCard}\`
- **Button Shadow**: \`${style.geometry.shadowButton}\`

---

## 5. Layout & Composition Rules

${style.layoutRules.map((item) => `- ${item}`).join('\n')}

---

## 6. Component Anatomy

- **Buttons**: ${style.componentRules.buttons}
- **Cards**: ${style.componentRules.cards}
- **Inputs**: ${style.componentRules.inputs}
- **Navigation**: ${style.componentRules.navigation}
- **Motion & Interaction**: ${style.motionSpec}
- **Scrollbars**: ${sb.note}

---

## 7. Do's & Don'ts (Anti-AI-Slop Guardrails)

### DO
${style.dos.map((item) => `- [x] ${item}`).join('\n')}

### DON'T
${style.donts.map((item) => `- [ ] ${item}`).join('\n')}

---

## 8. Drop-in CSS Tokens (\`:root\` / Tailwind v4 \`@theme\`)

\`\`\`css
:root {
  --bg: ${style.palette.bg};
  --surface: ${style.palette.surface};
  --surface-alt: ${style.palette.surfaceAlt};
  --text: ${style.palette.text};
  --text-muted: ${style.palette.textMuted};
  --border: ${style.palette.border};
  --accent: ${style.palette.accent};
  --accent-text: ${style.palette.accentText};
  --secondary: ${style.palette.secondary};

  --font-display: ${style.typography.display};
  --font-body: ${style.typography.body};
  --font-mono: ${style.typography.mono};

  --radius-card: ${radiusCardClean};
  --radius-button: ${radiusButtonClean};
  --radius-badge: ${radiusBadgeClean};
  --border-width: ${style.geometry.borderWidth};
  --shadow-card: ${style.geometry.shadowCard};
  --shadow-button: ${style.geometry.shadowButton};
}

/* Theme-matched subtle scrollbars */
* {
  scrollbar-width: ${sb.cssWidth};
  scrollbar-color: ${sb.thumb} ${sb.track};
}
::-webkit-scrollbar { width: ${sb.width}; height: ${sb.width}; }
::-webkit-scrollbar-track { background: ${sb.track}; }
::-webkit-scrollbar-thumb { background: ${sb.thumb}; border-radius: ${sb.radius}; }
::-webkit-scrollbar-thumb:hover { background: ${sb.hover}; }
\`\`\`

\`\`\`css
/* Tailwind CSS v4 @theme snippet */
@theme {
  --color-canvas: ${style.palette.bg};
  --color-surface: ${style.palette.surface};
  --color-ink: ${style.palette.text};
  --color-muted: ${style.palette.textMuted};
  --color-accent: ${style.palette.accent};
  --color-secondary: ${style.palette.secondary};
}
\`\`\`
`;
}

export function generateQuickPrompt(style: DesignStyle, context: TargetAppContext = 'general'): string {
  const ctx = CONTEXT_INSTRUCTIONS[context];
  const sb = getScrollbarSpec(style, style.geometry.radiusCard.split(' ')[0]);
  return [
    `Apply the "${style.name}" (${style.nameKo}) design system to this ${ctx.label} UI.`,
    `Core aesthetic: ${style.taglineKo}. Reference vibe: ${style.referenceVibe}.`,
    `Palette: bg=${style.palette.bg}, surface=${style.palette.surface}, text=${style.palette.text}, muted=${style.palette.textMuted}, border=${style.palette.border}, accent=${style.palette.accent}, secondary=${style.palette.secondary}.`,
    `Typography: display=${style.typography.displayLabel} (weight ${style.typography.headingWeight}, tracking ${style.typography.headingTracking}), body=${style.typography.bodyLabel}, mono=${style.typography.monoLabel}.`,
    `Geometry: card radius=${style.geometry.radiusCard}, button radius=${style.geometry.radiusButton}, border=${style.geometry.borderWidth}, card shadow=${style.geometry.shadowCard}; style thin scrollbars to match the theme (track=${sb.track}, thumb=${sb.thumb}, radius=${sb.radius}) instead of default OS scrollbars.`,
    `Must-haves: ${style.signatureTraits.join(' / ')}.`,
    `Strict avoid (no generic AI defaults): ${style.donts.join(' / ')}.`,
    `Full specification reference: ${getPromptUrl(style.id)}`,
  ].join('\n');
}
