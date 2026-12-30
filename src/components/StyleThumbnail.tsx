import React from 'react';
import type { DesignStyle } from '../types/design';

interface StyleThumbnailProps {
  styleItem: DesignStyle;
}

export const StyleThumbnail: React.FC<StyleThumbnailProps> = ({ styleItem }) => {
  const { id, palette: p, typography: t, geometry: g, sampleCopy: c } = styleItem;

  // Bespoke miniature compositions so every design language is unmistakable at a glance
  switch (id) {
    case 'swiss-editorial':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none flex flex-col justify-between"
          style={{ background: p.bg, color: p.text, fontFamily: t.body }}
        >
          {/* Top hairline header */}
          <div
            className="flex items-center justify-between px-3.5 py-2 text-[9px] tracking-[0.14em] uppercase"
            style={{ borderBottom: `1px solid ${p.border}`, fontFamily: t.mono }}
          >
            <span className="font-semibold">{c.brand}</span>
            <span style={{ color: p.accent }}>● {c.badge}</span>
          </div>

          {/* Swiss 12-col asymmetric grid */}
          <div className="grid grid-cols-12 flex-1">
            <div
              className="col-span-8 p-3.5 flex flex-col justify-between"
              style={{ borderRight: `1px solid ${p.border}` }}
            >
              <div className="text-[8px] uppercase tracking-[0.16em]" style={{ color: p.textMuted, fontFamily: t.mono }}>
                {c.eyebrow}
              </div>
              <div
                className="text-[20px] leading-[1.02] font-bold mt-1"
                style={{ fontFamily: t.display, letterSpacing: t.headingTracking }}
              >
                {c.headline}
              </div>
              <div className="mt-2.5 flex items-center gap-1.5">
                <span
                  className="px-2 py-1 text-[8px] font-semibold tracking-[0.1em] uppercase"
                  style={{ background: p.text, color: p.surface }}
                >
                  {c.ctaPrimary}
                </span>
                <span
                  className="px-2 py-1 text-[8px] font-semibold tracking-[0.1em] uppercase"
                  style={{ border: `1px solid ${p.border}` }}
                >
                  01—04
                </span>
              </div>
            </div>
            <div className="col-span-4 flex flex-col justify-between">
              <div className="p-2.5 flex-1 flex flex-col justify-between" style={{ borderBottom: `1px solid ${p.border}` }}>
                <span className="text-[8px]" style={{ fontFamily: t.mono, color: p.textMuted }}>
                  01
                </span>
                <div>
                  <div className="text-[14px] font-bold leading-none" style={{ fontFamily: t.mono }}>
                    {c.metricValue}
                  </div>
                  <div className="text-[7px] mt-0.5 uppercase" style={{ color: p.textMuted }}>
                    {c.metricLabel}
                  </div>
                </div>
              </div>
              <div className="p-2.5 flex items-center justify-between" style={{ background: p.accent, color: p.accentText }}>
                <span className="text-[8px] font-semibold tracking-[0.12em]" style={{ fontFamily: t.mono }}>
                  GRID
                </span>
                <span className="text-[10px]">↗</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'japanese-zen':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-5 flex flex-col justify-between"
          style={{ background: p.bg, color: p.text, fontFamily: t.body }}
        >
          <div className="flex items-center justify-between text-[8px] tracking-[0.2em] uppercase" style={{ color: p.textMuted }}>
            <span>{c.brand}</span>
            <span className="px-1.5 py-0.5" style={{ border: `1px solid ${p.border}`, color: p.accent }}>
              間 MA
            </span>
          </div>

          <div className="my-auto py-1">
            <div
              className="text-[24px] leading-[1.12] font-normal"
              style={{ fontFamily: t.display }}
            >
              Quiet <span className="italic" style={{ color: p.secondary }}>craft</span> for
              <br />
              everyday rituals.
            </div>
            <div className="mt-2.5 h-[1px] w-10" style={{ background: p.accent }} />
          </div>

          <div className="flex items-end justify-between pt-2" style={{ borderTop: `1px solid ${p.border}` }}>
            <span className="text-[8px] tracking-[0.08em]" style={{ color: p.textMuted }}>
              {c.eyebrow}
            </span>
            <span
              className="px-2.5 py-1 text-[8px] tracking-[0.12em] uppercase"
              style={{ background: p.accent, color: p.accentText, borderRadius: g.radiusButton }}
            >
              {c.ctaPrimary}
            </span>
          </div>
        </div>
      );

    case 'nordic-quiet':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3 flex gap-2.5"
          style={{ background: p.bg, color: p.text, fontFamily: t.body }}
        >
          {/* Quiet sidebar */}
          <div
            className="w-16 rounded-lg p-2 flex flex-col justify-between shrink-0"
            style={{ background: p.surfaceAlt }}
          >
            <div className="space-y-1.5">
              <div className="text-[9px] font-semibold tracking-tight">{c.brand}</div>
              <div className="h-3.5 rounded px-1.5 flex items-center text-[7px] font-medium" style={{ background: p.surface, color: p.accent }}>
                Today
              </div>
              <div className="h-3 px-1.5 flex items-center text-[7px]" style={{ color: p.textMuted }}>
                Notes
              </div>
              <div className="h-3 px-1.5 flex items-center text-[7px]" style={{ color: p.textMuted }}>
                Calm
              </div>
            </div>
            <div className="text-[7px]" style={{ color: p.secondary }}>
              ● {c.badge}
            </div>
          </div>

          {/* Main clean card */}
          <div className="flex-1 flex flex-col gap-2">
            <div
              className="flex-1 p-3 flex flex-col justify-between"
              style={{
                background: p.surface,
                border: `1px solid ${p.border}`,
                borderRadius: g.radiusCard,
                boxShadow: g.shadowCard,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-medium" style={{ color: p.textMuted }}>
                  {c.metricLabel}
                </span>
                <span
                  className="text-[7px] px-1.5 py-0.5 font-medium"
                  style={{ background: '#EEF2FF', color: p.accent, borderRadius: g.radiusBadge }}
                >
                  {c.metricDelta}
                </span>
              </div>
              <div className="text-[15px] font-semibold leading-snug tracking-tight mt-1">
                {c.headline}
              </div>
              <div className="flex items-center justify-between mt-2">
                <span
                  className="px-2.5 py-1 text-[8px] font-medium"
                  style={{ background: p.accent, color: p.accentText, borderRadius: g.radiusButton }}
                >
                  {c.ctaPrimary}
                </span>
                <span className="text-[12px] font-semibold" style={{ color: p.secondary }}>
                  {c.metricValue}
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'linear-precision':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3.5 flex flex-col justify-between"
          style={{
            background: `radial-gradient(circle at 50% -15%, rgba(124,108,255,0.22), transparent 58%), ${p.bg}`,
            color: p.text,
            fontFamily: t.body,
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ background: p.accent }} />
              <span className="text-[9px] font-semibold tracking-tight">{c.brand}</span>
            </div>
            <span
              className="px-1.5 py-0.5 text-[8px]"
              style={{
                background: p.surfaceAlt,
                border: `1px solid ${p.border}`,
                borderRadius: g.radiusBadge,
                color: p.textMuted,
                fontFamily: t.mono,
              }}
            >
              ⌘K
            </span>
          </div>

          <div
            className="p-3 my-auto"
            style={{
              background: p.surface,
              borderRadius: g.radiusCard,
              boxShadow: g.shadowCard,
            }}
          >
            <div className="flex items-center justify-between text-[8px]" style={{ fontFamily: t.mono, color: p.textMuted }}>
              <span>{c.badge}</span>
              <span style={{ color: p.secondary }}>{c.metricValue}</span>
            </div>
            <div
              className="text-[15px] font-semibold mt-1 leading-tight bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(180deg, #FFFFFF 0%, #9CA3AF 100%)',
                letterSpacing: t.headingTracking,
              }}
            >
              {c.headline}
            </div>
            <div className="mt-2.5 flex items-center gap-2">
              <span
                className="px-2.5 py-1 text-[8px] font-medium"
                style={{
                  background: p.accent,
                  color: p.accentText,
                  borderRadius: g.radiusButton,
                  boxShadow: g.shadowButton,
                }}
              >
                {c.ctaPrimary}
              </span>
              <span
                className="px-2 py-1 text-[8px]"
                style={{
                  background: p.surfaceAlt,
                  border: `1px solid ${p.border}`,
                  borderRadius: g.radiusButton,
                  color: p.textMuted,
                }}
              >
                {c.ctaSecondary}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[7.5px]" style={{ color: p.textMuted, fontFamily: t.mono }}>
            <span>● In Progress</span>
            <span>{c.metricDelta}</span>
          </div>
        </div>
      );

    case 'bento-modular':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3 grid grid-cols-12 grid-rows-6 gap-2"
          style={{ background: p.bg, color: p.text, fontFamily: t.body }}
        >
          {/* Large Hero Bento Tile */}
          <div
            className="col-span-7 row-span-6 p-3 flex flex-col justify-between"
            style={{ background: p.surface, borderRadius: '18px', boxShadow: g.shadowCard }}
          >
            <span className="text-[8px] font-bold tracking-tight" style={{ color: p.accent }}>
              {c.brand}
            </span>
            <div
              className="text-[15px] font-bold leading-[1.12]"
              style={{ fontFamily: t.display, letterSpacing: t.headingTracking }}
            >
              {c.headline}
            </div>
            <span
              className="self-start px-2.5 py-1 text-[8px] font-semibold"
              style={{ background: p.accent, color: p.accentText, borderRadius: g.radiusButton }}
            >
              {c.ctaPrimary}
            </span>
          </div>

          {/* Dark Inverted Metric Tile */}
          <div
            className="col-span-5 row-span-3 p-2.5 flex flex-col justify-between"
            style={{ background: p.surfaceAlt, color: '#FFFFFF', borderRadius: '16px' }}
          >
            <span className="text-[7px] uppercase tracking-wider opacity-65">{c.metricLabel}</span>
            <div className="text-[20px] font-extrabold leading-none" style={{ fontFamily: t.display }}>
              {c.metricValue}
            </div>
          </div>

          {/* Accent Pill Tile */}
          <div
            className="col-span-5 row-span-3 p-2.5 flex flex-col justify-between"
            style={{ background: p.secondary, color: '#FFFFFF', borderRadius: '16px' }}
          >
            <span className="text-[7px] font-semibold uppercase tracking-wider opacity-90">{c.badge}</span>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold">Bento Grid</span>
              <span className="text-[10px]">→</span>
            </div>
          </div>
        </div>
      );

    case 'vercel-monochrome':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3.5 flex flex-col justify-between pattern-dots-light"
          style={{ backgroundColor: p.bg, color: p.text, fontFamily: t.body }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold tracking-tight">{c.brand}</span>
            <span
              className="px-2 py-0.5 text-[7.5px] font-medium flex items-center gap-1"
              style={{ background: p.bg, border: `1px solid ${p.border}`, borderRadius: g.radiusBadge }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.secondary }} />
              {c.metricValue}
            </span>
          </div>

          <div
            className="p-3 my-auto"
            style={{ background: p.bg, border: `1px solid ${p.border}`, borderRadius: g.radiusCard }}
          >
            <div
              className="text-[16px] font-bold leading-[1.1]"
              style={{ fontFamily: t.display, letterSpacing: t.headingTracking }}
            >
              {c.headline}
            </div>
            <div
              className="mt-2 px-2 py-1 text-[8px] flex items-center justify-between"
              style={{ background: p.text, color: '#FFFFFF', borderRadius: g.radiusButton, fontFamily: t.mono }}
            >
              <span>$ npx axiom init</span>
              <span className="opacity-60">↵</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px]">
            <span style={{ color: p.textMuted }}>Zero decorative chrome</span>
            <span className="font-semibold" style={{ fontFamily: t.mono }}>
              {c.badge}
            </span>
          </div>
        </div>
      );

    case 'neo-brutalism':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3.5 flex flex-col justify-between"
          style={{ background: p.bg, color: p.text, fontFamily: t.body }}
        >
          <div className="flex items-center justify-between">
            <span
              className="px-2 py-0.5 text-[9px] font-extrabold tracking-tight"
              style={{
                background: p.surfaceAlt,
                border: `2px solid ${p.border}`,
                boxShadow: '2px 2px 0 #111',
                fontFamily: t.display,
              }}
            >
              {c.brand}
            </span>
            <span
              className="px-1.5 py-0.5 text-[7.5px] font-bold -rotate-3"
              style={{ background: p.secondary, border: `2px solid ${p.border}` }}
            >
              {c.badge}
            </span>
          </div>

          <div
            className="p-3 my-auto"
            style={{
              background: p.surface,
              border: `2.5px solid ${p.border}`,
              borderRadius: g.radiusCard,
              boxShadow: '4px 4px 0 #111111',
            }}
          >
            <div
              className="text-[17px] font-extrabold leading-[1.06]"
              style={{ fontFamily: t.display, letterSpacing: t.headingTracking }}
            >
              {c.headline}
            </div>
            <div className="mt-2.5 flex items-center gap-2">
              <span
                className="px-2.5 py-1 text-[8px] font-extrabold"
                style={{
                  background: p.accent,
                  color: p.accentText,
                  border: `2px solid ${p.border}`,
                  borderRadius: '4px',
                  boxShadow: '2px 2px 0 #111111',
                }}
              >
                {c.ctaPrimary}
              </span>
              <span className="text-[9px] font-bold" style={{ fontFamily: t.mono }}>
                {c.metricValue}
              </span>
            </div>
          </div>
        </div>
      );

    case 'retro-os-95':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3 flex flex-col justify-between"
          style={{ background: p.bg, color: p.text, fontFamily: t.mono }}
        >
          {/* Classic OS Window */}
          <div
            className="flex-1 flex flex-col"
            style={{ background: p.surface, boxShadow: g.shadowCard }}
          >
            {/* Title bar */}
            <div
              className="px-2 py-1 flex items-center justify-between text-[8px] font-bold"
              style={{ background: p.accent, color: p.accentText }}
            >
              <span>■ {c.brand}</span>
              <div className="flex gap-0.5">
                {['_', '□', '×'].map((sym) => (
                  <span
                    key={sym}
                    className="w-3.5 h-3.5 flex items-center justify-center text-[8px] leading-none"
                    style={{ background: p.surface, color: '#000', boxShadow: g.shadowButton }}
                  >
                    {sym}
                  </span>
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="p-2.5 flex-1 flex flex-col justify-between">
              <div
                className="p-2 text-[9px] leading-snug"
                style={{
                  background: '#FFFFFF',
                  boxShadow: 'inset 1.5px 1.5px 0 #404040, inset -1.5px -1.5px 0 #FFFFFF',
                }}
              >
                <div className="font-bold text-[10px]">{c.headline}</div>
                <div className="text-[7.5px] mt-0.5" style={{ color: p.textMuted }}>
                  {c.eyebrow}
                </div>
              </div>

              <div className="flex items-center justify-between mt-2">
                <div className="flex gap-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className="w-2 h-2.5" style={{ background: i < 4 ? p.accent : '#999' }} />
                  ))}
                </div>
                <div className="flex gap-1.5">
                  <span className="px-3 py-0.5 text-[8px] font-bold" style={{ background: p.surface, boxShadow: g.shadowButton }}>
                    {c.ctaPrimary}
                  </span>
                  <span className="px-2 py-0.5 text-[8px]" style={{ background: p.surface, boxShadow: g.shadowButton }}>
                    {c.ctaSecondary}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'bauhaus-geometric':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none grid grid-cols-12"
          style={{ background: p.bg, color: p.text, fontFamily: t.body }}
        >
          {/* Left constructivist typography */}
          <div
            className="col-span-7 p-3.5 flex flex-col justify-between"
            style={{ borderRight: `2px solid ${p.border}` }}
          >
            <span className="text-[8px] font-bold tracking-[0.16em]" style={{ fontFamily: t.mono }}>
              {c.brand}
            </span>
            <div
              className="text-[18px] font-extrabold leading-[1.02] uppercase"
              style={{ fontFamily: t.display }}
            >
              Form
              <br />
              Follows
              <br />
              Grid.
            </div>
            <span
              className="self-start px-2.5 py-1 text-[8px] font-bold uppercase tracking-wider"
              style={{ background: p.text, color: p.bg, borderRadius: g.radiusButton }}
            >
              {c.ctaPrimary}
            </span>
          </div>

          {/* Right primary geometric art */}
          <div className="col-span-5 grid grid-rows-3">
            <div
              className="row-span-1 flex items-center justify-center"
              style={{ background: '#F4B400', borderBottom: `2px solid ${p.border}` }}
            >
              <div className="w-6 h-6 rounded-full" style={{ background: p.text }} />
            </div>
            <div
              className="row-span-1 flex items-center justify-center"
              style={{ background: p.accent, borderBottom: `2px solid ${p.border}` }}
            >
              <div className="w-8 h-3" style={{ background: p.bg }} />
            </div>
            <div
              className="row-span-1 flex items-center justify-center"
              style={{ background: p.secondary }}
            >
              <div
                className="w-0 h-0"
                style={{
                  borderLeft: '10px solid transparent',
                  borderRight: '10px solid transparent',
                  borderBottom: `16px solid ${p.bg}`,
                }}
              />
            </div>
          </div>
        </div>
      );

    case 'y2k-chrome':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3.5 flex flex-col justify-between pattern-y2k-chrome"
          style={{ color: p.text, fontFamily: t.body }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-[9px] font-extrabold tracking-widest bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(180deg, #FFFFFF 0%, #94A3B8 100%)',
                fontFamily: t.display,
              }}
            >
              {c.brand}
            </span>
            <span
              className="px-2 py-0.5 text-[7.5px] font-bold"
              style={{
                border: `1px solid ${p.secondary}`,
                color: p.secondary,
                borderRadius: g.radiusBadge,
                fontFamily: t.mono,
              }}
            >
              {c.badge}
            </span>
          </div>

          <div
            className="p-3 my-auto"
            style={{
              background: 'linear-gradient(160deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03))',
              border: `1px solid ${p.border}`,
              borderRadius: g.radiusCard,
              boxShadow: g.shadowCard,
            }}
          >
            <div
              className="text-[17px] font-extrabold leading-[1.06] bg-clip-text text-transparent"
              style={{
                fontFamily: t.display,
                backgroundImage: 'linear-gradient(180deg, #FFFFFF 20%, #A5B4FC 100%)',
              }}
            >
              {c.headline}
            </div>
            <div className="mt-2.5 flex items-center justify-between">
              <span
                className="px-3 py-1 text-[8px] font-extrabold uppercase tracking-wider"
                style={{
                  background: p.accent,
                  color: p.accentText,
                  borderRadius: g.radiusButton,
                  boxShadow: g.shadowButton,
                }}
              >
                {c.ctaPrimary}
              </span>
              <span className="text-[9px] font-bold" style={{ color: p.secondary, fontFamily: t.mono }}>
                {c.metricValue}
              </span>
            </div>
          </div>
        </div>
      );

    case 'terminal-tui':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3 flex flex-col justify-between pattern-scanlines"
          style={{ backgroundColor: p.bg, color: p.text, fontFamily: t.mono }}
        >
          <div className="flex items-center justify-between text-[8px]" style={{ color: p.textMuted }}>
            <span style={{ color: p.accent }}>{c.brand}</span>
            <span style={{ color: p.secondary }}>[ {c.badge} ]</span>
          </div>

          <div className="p-2.5 my-1.5 flex-1 flex flex-col justify-between" style={{ border: `1px solid ${p.border}`, background: p.surface }}>
            <div className="text-[7.5px]" style={{ color: p.textMuted }}>
              {c.eyebrow}
            </div>
            <div className="text-[13px] font-bold leading-snug" style={{ color: p.accent }}>
              {c.headline}
              <span className="inline-block w-1.5 h-3 ml-1 align-middle" style={{ background: p.accent }} />
            </div>
            <div className="text-[8px] flex items-center justify-between">
              <span style={{ color: p.textMuted }}>MEM [██████░░] 78%</span>
              <span style={{ color: p.accent }}>{c.metricDelta}</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px]">
            <span className="px-2 py-0.5 font-bold" style={{ background: p.accent, color: p.accentText }}>
              {c.ctaPrimary}
            </span>
            <span style={{ color: p.textMuted }}>[j/k] nav [/] find</span>
          </div>
        </div>
      );

    case 'blueprint-cad':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3 flex flex-col justify-between pattern-blueprint"
          style={{ backgroundColor: p.bg, color: p.text, fontFamily: t.mono }}
        >
          <div className="flex items-center justify-between text-[7.5px] tracking-widest">
            <span>+ {c.brand}</span>
            <span style={{ color: p.secondary }}>{c.badge}</span>
          </div>

          <div
            className="relative p-3 my-auto"
            style={{ border: `1px solid ${p.border}`, background: 'rgba(11, 45, 99, 0.55)' }}
          >
            {/* Crosshair markers */}
            <span className="absolute -top-1.5 -left-1 text-[9px] leading-none">+</span>
            <span className="absolute -top-1.5 -right-1 text-[9px] leading-none">+</span>
            <span className="absolute -bottom-1.5 -left-1 text-[9px] leading-none">+</span>
            <span className="absolute -bottom-1.5 -right-1 text-[9px] leading-none">+</span>

            <div className="text-[7px] uppercase tracking-widest" style={{ color: p.textMuted }}>
              {c.eyebrow}
            </div>
            <div
              className="text-[14px] font-bold uppercase mt-1 leading-tight"
              style={{ fontFamily: t.display, letterSpacing: t.headingTracking }}
            >
              {c.headline}
            </div>
            <div className="mt-2 pt-1.5 flex items-center justify-between text-[7.5px]" style={{ borderTop: `1px dashed ${p.border}` }}>
              <span style={{ color: p.secondary }}>◀── 240.0mm ──▶</span>
              <span>{c.metricValue}</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[7.5px]" style={{ color: p.textMuted }}>
            <span>REV 4.2</span>
            <span className="px-2 py-0.5 font-bold" style={{ background: p.accent, color: p.accentText }}>
              {c.ctaPrimary}
            </span>
          </div>
        </div>
      );

    case 'financial-dense':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3 flex flex-col justify-between"
          style={{ background: p.bg, color: p.text, fontFamily: t.body }}
        >
          <div className="flex items-center justify-between text-[8px]">
            <span className="font-bold tracking-tight" style={{ fontFamily: t.mono }}>
              {c.brand}
            </span>
            <span
              className="px-1.5 py-0.5 font-semibold"
              style={{ background: 'rgba(16,185,129,0.14)', color: p.accent, borderRadius: g.radiusBadge, fontFamily: t.mono }}
            >
              {c.metricValue}
            </span>
          </div>

          <div
            className="p-2.5 my-1.5 flex-1 flex flex-col justify-between"
            style={{ background: p.surface, border: `1px solid ${p.border}`, borderRadius: g.radiusCard }}
          >
            <div className="flex items-baseline justify-between">
              <span className="text-[17px] font-semibold tabular-nums" style={{ fontFamily: t.mono }}>
                {c.headline}
              </span>
              <span className="text-[8px] tabular-nums" style={{ color: p.accent, fontFamily: t.mono }}>
                {c.metricDelta}
              </span>
            </div>

            {/* Crisp inline sparkline SVG */}
            <svg viewBox="0 0 180 34" className="w-full h-8 overflow-visible my-1">
              <polyline
                fill="none"
                stroke={p.accent}
                strokeWidth="1.8"
                points="0,28 22,25 40,29 62,18 85,20 108,11 132,14 155,6 180,3"
              />
              <circle cx="180" cy="3" r="2.5" fill={p.accent} />
            </svg>

            <div className="grid grid-cols-3 gap-1 pt-1.5 text-[7.5px] tabular-nums" style={{ borderTop: `1px solid ${p.border}`, fontFamily: t.mono }}>
              <div>
                <div style={{ color: p.textMuted }}>VOL</div>
                <div>1.42B</div>
              </div>
              <div>
                <div style={{ color: p.textMuted }}>BID</div>
                <div style={{ color: p.accent }}>48,918</div>
              </div>
              <div className="text-right">
                <div style={{ color: p.textMuted }}>ASK</div>
                <div style={{ color: p.secondary }}>48,922</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'editorial-luxury':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3.5 flex flex-col justify-between"
          style={{ background: p.bg, color: p.text, fontFamily: t.body }}
        >
          <div
            className="h-full w-full p-3.5 flex flex-col justify-between text-center"
            style={{ border: `1px solid ${p.border}` }}
          >
            <div className="text-[7px] uppercase tracking-[0.26em]" style={{ color: p.accent }}>
              {c.brand}
            </div>

            <div className="my-auto">
              <div
                className="text-[20px] leading-[1.12] font-medium"
                style={{ fontFamily: t.display }}
              >
                Timeless <span className="italic" style={{ color: p.accent }}>restraint</span>
                <br />
                in every detail.
              </div>
              <div className="mx-auto mt-2 h-[1px] w-8" style={{ background: p.accent }} />
            </div>

            <div className="flex items-center justify-center">
              <span
                className="px-3 py-1 text-[7px] uppercase tracking-[0.22em]"
                style={{ border: `1px solid ${p.accent}`, color: p.accent }}
              >
                {c.ctaPrimary}
              </span>
            </div>
          </div>
        </div>
      );

    case 'glass-spatial':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3.5 flex flex-col justify-between pattern-mesh-glass"
          style={{ color: p.text, fontFamily: t.body }}
        >
          <div className="flex items-center justify-between text-[8px]">
            <span className="font-semibold tracking-tight">{c.brand}</span>
            <span
              className="px-2 py-0.5 text-[7px] font-medium"
              style={{
                background: 'rgba(255,255,255,0.14)',
                border: `1px solid ${p.border}`,
                borderRadius: g.radiusBadge,
                backdropFilter: 'blur(12px)',
              }}
            >
              {c.badge}
            </span>
          </div>

          <div
            className="p-3 my-auto"
            style={{
              background: p.surface,
              border: `1px solid ${p.border}`,
              borderRadius: '18px',
              backdropFilter: 'blur(16px)',
              boxShadow: g.shadowCard,
            }}
          >
            <div className="text-[15px] font-semibold leading-tight" style={{ fontFamily: t.display }}>
              {c.headline}
            </div>
            <div className="mt-2.5 flex items-center gap-1.5">
              <span
                className="px-2.5 py-1 text-[8px] font-semibold"
                style={{ background: '#FFFFFF', color: '#0F172A', borderRadius: g.radiusButton }}
              >
                {c.ctaPrimary}
              </span>
              <span
                className="px-2.5 py-1 text-[8px]"
                style={{ background: 'rgba(255,255,255,0.14)', borderRadius: g.radiusButton }}
              >
                {c.ctaSecondary}
              </span>
            </div>
          </div>

          {/* Floating spatial dock */}
          <div className="flex justify-center">
            <div
              className="px-3 py-1 flex items-center gap-2"
              style={{
                background: 'rgba(255,255,255,0.14)',
                border: `1px solid ${p.border}`,
                borderRadius: '999px',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/45" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/45" />
            </div>
          </div>
        </div>
      );

    case 'clay-playful':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3.5 flex flex-col justify-between"
          style={{ background: p.bg, color: p.text, fontFamily: t.body }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-extrabold tracking-tight" style={{ fontFamily: t.display }}>
              {c.brand}
            </span>
            <span
              className="px-2 py-0.5 text-[7.5px] font-bold"
              style={{
                background: p.secondary,
                color: '#FFFFFF',
                borderRadius: g.radiusBadge,
                boxShadow: '0 4px 10px rgba(251,113,133,0.32), inset 1px 2px 4px rgba(255,255,255,0.45)',
              }}
            >
              {c.badge}
            </span>
          </div>

          <div
            className="p-3.5 my-auto"
            style={{
              background: p.surface,
              borderRadius: '22px',
              boxShadow: g.shadowCard,
            }}
          >
            <div className="text-[15px] font-extrabold leading-tight" style={{ fontFamily: t.display }}>
              {c.headline}
            </div>
            <div className="mt-2 h-2 w-full rounded-full overflow-hidden" style={{ background: p.surfaceAlt }}>
              <div className="h-full w-4/5 rounded-full" style={{ background: p.accent }} />
            </div>
            <div className="mt-2.5 flex items-center justify-between">
              <span
                className="px-3 py-1 text-[8px] font-bold"
                style={{
                  background: p.accent,
                  color: p.accentText,
                  borderRadius: '12px',
                  boxShadow: g.shadowButton,
                }}
              >
                {c.ctaPrimary}
              </span>
              <span className="text-[9px] font-extrabold" style={{ color: p.accent }}>
                {c.metricDelta}
              </span>
            </div>
          </div>
        </div>
      );

    case 'botanical-organic':
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3.5 grid grid-cols-12 gap-2.5"
          style={{ background: p.bg, color: p.text, fontFamily: t.body }}
        >
          <div className="col-span-7 flex flex-col justify-between py-0.5">
            <span className="text-[8px] font-semibold tracking-[0.18em] uppercase">{c.brand}</span>
            <div
              className="text-[18px] leading-[1.1] font-semibold"
              style={{ fontFamily: t.display }}
            >
              Rooted in <span className="italic">warm</span> craft.
            </div>
            <span
              className="self-start px-2.5 py-1 text-[8px] font-medium"
              style={{ background: p.accent, color: p.accentText, borderRadius: g.radiusButton }}
            >
              {c.ctaPrimary}
            </span>
          </div>

          {/* Botanical arch card */}
          <div
            className="col-span-5 p-2.5 flex flex-col justify-between items-center text-center"
            style={{
              background: p.secondary,
              color: p.bg,
              borderRadius: '60px 60px 14px 14px',
            }}
          >
            <div className="w-6 h-6 rounded-full mt-2" style={{ background: p.accent }} />
            <div>
              <div className="text-[13px] font-semibold leading-none" style={{ fontFamily: t.display }}>
                {c.metricValue}
              </div>
              <div className="text-[6.5px] uppercase tracking-[0.16em] mt-1 opacity-75">
                {c.badge}
              </div>
            </div>
          </div>
        </div>
      );

    case 'cyberpunk-hud':
    default:
      return (
        <div
          className="relative h-full w-full overflow-hidden select-none p-3 flex flex-col justify-between pattern-scanlines"
          style={{ backgroundColor: p.bg, color: p.text, fontFamily: t.mono }}
        >
          <div className="flex items-center justify-between text-[7.5px] tracking-widest">
            <span style={{ color: p.accent }}>{c.brand}</span>
            <span className="px-1.5 py-0.5 font-bold" style={{ background: p.secondary, color: '#FFFFFF' }}>
              {c.badge}
            </span>
          </div>

          <div
            className="relative p-3 my-auto"
            style={{
              background: p.surface,
              border: `1px solid ${p.border}`,
              clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
              boxShadow: g.shadowCard,
            }}
          >
            <div className="text-[7px] uppercase tracking-[0.18em]" style={{ color: p.textMuted }}>
              {c.eyebrow}
            </div>
            <div
              className="text-[14px] font-bold uppercase mt-1 leading-tight"
              style={{ fontFamily: t.display, letterSpacing: t.headingTracking }}
            >
              {c.headline}
            </div>
            <div className="mt-2.5 flex items-center justify-between">
              <span
                className="px-2.5 py-1 text-[7.5px] font-bold uppercase tracking-wider"
                style={{
                  background: p.accent,
                  color: p.accentText,
                  clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))',
                }}
              >
                {c.ctaPrimary}
              </span>
              <span className="text-[10px] font-bold" style={{ color: p.accent }}>
                {c.metricValue}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <span
                key={i}
                className="h-1 flex-1"
                style={{ background: i < 6 ? p.accent : i === 6 ? p.secondary : p.surfaceAlt }}
              />
            ))}
          </div>
        </div>
      );
  }
};
