import React, { useState } from 'react';
import type { DesignStyle } from '../types/design';

type PreviewMode = 'landing' | 'dashboard' | 'uikit';

interface LivePreviewStageProps {
  styleItem: DesignStyle;
}

export const LivePreviewStage: React.FC<LivePreviewStageProps> = ({ styleItem }) => {
  const [mode, setMode] = useState<PreviewMode>('landing');
  const [inputVal, setInputVal] = useState('design.huny.dev');
  const { id, palette: p, typography: t, geometry: g, sampleCopy: c } = styleItem;

  const isChamfer = id === 'cyberpunk-hud';
  const isGlass = id === 'glass-spatial';
  const isBlueprint = id === 'blueprint-cad';
  const isTerminal = id === 'terminal-tui';
  const isY2K = id === 'y2k-chrome';
  const isMonochrome = id === 'vercel-monochrome';
  const isRetro = id === 'retro-os-95';
  const isWarmDot = id === 'warm-sticker-archive';
  const isToySynth = id === 'tactile-toy-synth';
  const isExhibition = id === 'spatial-exhibition';
  const isDuskRpg = id === 'pixel-dusk-portal';

  const chamferClip = isChamfer
    ? 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))'
    : undefined;

  const canvasClass = [
    isBlueprint ? 'pattern-blueprint' : '',
    isGlass ? 'pattern-mesh-glass' : '',
    isY2K ? 'pattern-y2k-chrome' : '',
    isMonochrome ? 'pattern-dots-light' : '',
    isWarmDot ? 'pattern-dots-warm' : '',
    isToySynth ? 'pattern-dots-toy' : '',
    isExhibition ? 'pattern-exhibition-glow' : '',
    isDuskRpg ? 'pattern-dusk-rpg' : '',
    isTerminal || isChamfer ? 'pattern-scanlines' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const cardRadius = id === 'horology-chrono' ? '16px' : g.radiusCard.split(' ')[0];
  const buttonRadius = g.radiusButton.split(' ')[0];
  const badgeRadius = g.radiusBadge.split(' ')[0];

  const cardStyle: React.CSSProperties = {
    background: p.surface,
    border: g.borderWidth === '0px' ? 'none' : `${g.borderWidth} solid ${p.border}`,
    borderRadius: cardRadius,
    boxShadow: g.shadowCard,
    backdropFilter: isGlass ? 'blur(18px) saturate(160%)' : undefined,
    clipPath: chamferClip,
  };

  const primaryBtnStyle: React.CSSProperties = {
    background: isRetro ? p.surface : p.accent,
    color: isRetro ? '#000000' : p.accentText,
    border:
      id === 'neo-brutalism'
        ? `2px solid ${p.border}`
        : id === 'editorial-luxury'
          ? `1px solid ${p.accent}`
          : 'none',
    borderRadius: buttonRadius,
    boxShadow: g.shadowButton,
    clipPath: isChamfer
      ? 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))'
      : undefined,
  };

  const secondaryBtnStyle: React.CSSProperties = {
    background: isGlass ? 'rgba(255,255,255,0.12)' : p.surface,
    color: p.text,
    border: g.borderWidth === '0px' ? `1px solid ${p.border}` : `${g.borderWidth} solid ${p.border}`,
    borderRadius: buttonRadius,
    boxShadow: isRetro ? g.shadowButton : undefined,
  };

  return (
    <div className="space-y-3">
      {/* Mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-neutral-100 p-1 text-xs font-medium">
          {(
            [
              { key: 'landing', label: '랜딩 히어로' },
              { key: 'dashboard', label: '대시보드 / 카드' },
              { key: 'uikit', label: 'UI 컴포넌트 시트' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setMode(tab.key)}
              className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                mode === tab.key
                  ? 'bg-white text-neutral-950 shadow-xs font-semibold'
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-neutral-400">
          Live CSS Render · {t.displayLabel}
        </span>
      </div>

      {/* Live Preview Canvas */}
      <div
        className={`relative overflow-hidden rounded-2xl border border-black/10 p-5 sm:p-7 transition-all ${canvasClass}`}
        style={{
          backgroundColor: p.bg,
          color: p.text,
          fontFamily: t.body,
          minHeight: '390px',
        }}
      >
        {/* Simulated Window Chrome for Retro OS */}
        {isRetro && (
          <div
            className="mb-4 px-2.5 py-1 flex items-center justify-between text-xs font-bold"
            style={{ background: p.accent, color: p.accentText, fontFamily: t.mono }}
          >
            <span>■ {c.brand} — Preview Window</span>
            <div className="flex gap-1">
              {['_', '□', '×'].map((s) => (
                <span
                  key={s}
                  className="w-4 h-4 flex items-center justify-center text-[10px]"
                  style={{ background: p.surface, color: '#000', boxShadow: g.shadowButton }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Simulated Navigation Bar */}
        <div
          className="flex items-center justify-between pb-4 mb-5"
          style={{
            borderBottom: g.borderWidth === '0px' ? `1px solid ${p.border}` : `${g.borderWidth} solid ${p.border}`,
          }}
        >
          <div className="flex items-center gap-2">
            <span
              className="text-sm font-bold tracking-tight"
              style={{ fontFamily: isTerminal || isRetro || isBlueprint ? t.mono : t.display }}
            >
              {c.brand}
            </span>
            <span
              className="px-2 py-0.5 text-[10px] font-semibold"
              style={{
                background: p.surfaceAlt,
                color:
                  id === 'bento-modular' || id === 'bauhaus-geometric' || id === 'warm-sticker-archive'
                    ? '#FFFFFF'
                    : id === 'analog-filmstrip' || id === 'korean-heritage'
                      ? '#141413'
                      : p.text,
                borderRadius: badgeRadius,
                border: id === 'neo-brutalism' ? `1.5px solid ${p.border}` : undefined,
                fontFamily: t.mono,
              }}
            >
              {c.badge}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs" style={{ color: p.textMuted }}>
            <span>Overview</span>
            <span>Tokens</span>
            <span>Components</span>
            <span
              className="px-3 py-1 text-[11px] font-semibold"
              style={primaryBtnStyle}
            >
              {c.ctaPrimary}
            </span>
          </div>
        </div>

        {/* MODE 1: LANDING HERO */}
        {mode === 'landing' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            <div className="md:col-span-7 flex flex-col justify-between space-y-4">
              <div>
                <div
                  className="text-[11px] uppercase tracking-[0.16em] mb-2"
                  style={{ color: id === 'editorial-luxury' ? p.accent : p.textMuted, fontFamily: t.mono }}
                >
                  {c.eyebrow}
                </div>
                <h2
                  className="text-2xl sm:text-3xl leading-[1.08]"
                  style={{
                    fontFamily: t.display,
                    fontWeight: t.headingWeight,
                    letterSpacing: t.headingTracking,
                  }}
                >
                  {c.headline}
                </h2>
                <p
                  className="mt-3 text-sm max-w-md"
                  style={{ color: p.textMuted, lineHeight: t.bodyLineHeight }}
                >
                  {c.subcopy}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  className="px-4 py-2 text-xs font-semibold transition active:translate-y-0.5 cursor-pointer"
                  style={primaryBtnStyle}
                >
                  {c.ctaPrimary}
                </button>
                <button
                  type="button"
                  className="px-4 py-2 text-xs font-semibold transition cursor-pointer"
                  style={secondaryBtnStyle}
                >
                  {c.ctaSecondary}
                </button>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-3">
              <div className="p-4 flex-1 flex flex-col justify-between" style={cardStyle}>
                <div className="flex items-center justify-between text-[11px]" style={{ fontFamily: t.mono, color: p.textMuted }}>
                  <span>{c.metricLabel}</span>
                  <span style={{ color: p.secondary }}>{c.metricDelta}</span>
                </div>
                <div
                  className="text-3xl font-bold my-2 tabular-nums"
                  style={{ fontFamily: isTerminal || isBlueprint || id === 'financial-dense' ? t.mono : t.display }}
                >
                  {c.metricValue}
                </div>
                <div className="h-1.5 w-full overflow-hidden" style={{ background: p.surfaceAlt, borderRadius: badgeRadius }}>
                  <div className="h-full w-4/5" style={{ background: p.accent }} />
                </div>
              </div>

              <div className="p-3.5 flex items-center justify-between text-xs" style={cardStyle}>
                <div>
                  <div className="font-semibold">AI Ready Spec</div>
                  <div className="text-[11px]" style={{ color: p.textMuted }}>
                    Radius {cardRadius} · Border {g.borderWidth}
                  </div>
                </div>
                <span
                  className="px-2 py-0.5 text-[10px] font-bold"
                  style={{ background: p.accent, color: p.accentText, borderRadius: badgeRadius, fontFamily: t.mono }}
                >
                  #{styleItem.index}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* MODE 2: DASHBOARD / CARDS */}
        {mode === 'dashboard' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: c.metricLabel, value: c.metricValue, delta: c.metricDelta },
                { label: 'ACTIVE TOKENS', value: '24', delta: 'SYNCED' },
                { label: 'CONTRAST', value: 'AAA', delta: 'VERIFIED' },
              ].map((kpi) => (
                <div key={kpi.label} className="p-3.5" style={cardStyle}>
                  <div className="text-[10px] uppercase tracking-wider" style={{ color: p.textMuted, fontFamily: t.mono }}>
                    {kpi.label}
                  </div>
                  <div className="mt-1.5 flex items-baseline justify-between">
                    <span className="text-xl font-bold tabular-nums" style={{ fontFamily: t.display }}>
                      {kpi.value}
                    </span>
                    <span className="text-[10px] font-semibold" style={{ color: p.secondary, fontFamily: t.mono }}>
                      {kpi.delta}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4" style={cardStyle}>
              <div className="flex items-center justify-between pb-2.5 mb-2.5 text-xs font-semibold" style={{ borderBottom: `1px solid ${p.border}` }}>
                <span>Recent Design Tasks</span>
                <span style={{ color: p.textMuted, fontFamily: t.mono }}>03 ITEMS</span>
              </div>
              <div className="space-y-2 text-xs">
                {[
                  { id: 'DS-01', title: 'Apply color tokens & surface hierarchy', status: 'DONE' },
                  { id: 'DS-02', title: 'Pair display typography & mono metadata', status: 'ACTIVE' },
                  { id: 'DS-03', title: 'Strip generic AI gradients & shadows', status: 'QUEUED' },
                ].map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between py-1.5 px-2"
                    style={{
                      background: p.surfaceAlt,
                      borderRadius: buttonRadius,
                      color:
                        id === 'bento-modular' || id === 'bauhaus-geometric' || id === 'warm-sticker-archive'
                          ? '#FFFFFF'
                          : id === 'analog-filmstrip' || id === 'korean-heritage'
                            ? '#141413'
                            : p.text,
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-[10px] opacity-70" style={{ fontFamily: t.mono }}>
                        {row.id}
                      </span>
                      <span className="truncate font-medium">{row.title}</span>
                    </div>
                    <span
                      className="shrink-0 px-2 py-0.5 text-[9px] font-bold"
                      style={{
                        background: row.status === 'ACTIVE' ? p.accent : 'transparent',
                        color: row.status === 'ACTIVE' ? p.accentText : 'inherit',
                        border: `1px solid ${p.border}`,
                        borderRadius: badgeRadius,
                        fontFamily: t.mono,
                      }}
                    >
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MODE 3: UI KIT SPECIMEN */}
        {mode === 'uikit' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 space-y-3" style={cardStyle}>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: p.textMuted, fontFamily: t.mono }}>
                TYPOGRAPHY SPECIMEN
              </div>
              <div
                className="text-2xl leading-tight"
                style={{ fontFamily: t.display, fontWeight: t.headingWeight, letterSpacing: t.headingTracking }}
              >
                Aa Bb 가나다 0123
              </div>
              <p className="text-xs" style={{ color: p.textMuted, lineHeight: t.bodyLineHeight }}>
                Display: {t.displayLabel} · Body: {t.bodyLabel} · Mono: {t.monoLabel}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-2.5 py-0.5 text-[10px] font-semibold" style={{ background: p.accent, color: p.accentText, borderRadius: badgeRadius }}>
                  Accent Badge
                </span>
                <span className="px-2.5 py-0.5 text-[10px] font-semibold" style={{ background: p.secondary, color: '#FFFFFF', borderRadius: badgeRadius }}>
                  Secondary
                </span>
                <span className="px-2.5 py-0.5 text-[10px] font-mono" style={{ border: `1px solid ${p.border}`, borderRadius: badgeRadius }}>
                  MONO-TAG
                </span>
              </div>
            </div>

            <div className="p-4 space-y-3" style={cardStyle}>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: p.textMuted, fontFamily: t.mono }}>
                INTERACTIVE CONTROLS
              </div>
              <div className="space-y-1.5">
                <label className="block text-[11px] font-medium" style={{ color: p.textMuted }}>
                  Workspace Domain
                </label>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs focus:outline-none"
                  style={{
                    background: isRetro ? '#FFFFFF' : p.bg,
                    color: isRetro ? '#111111' : p.text,
                    border: `${g.borderWidth === '0px' ? '1px' : g.borderWidth} solid ${p.border}`,
                    borderRadius: buttonRadius,
                    boxShadow: isRetro ? 'inset 1.5px 1.5px 0 #404040, inset -1.5px -1.5px 0 #FFFFFF' : undefined,
                  }}
                />
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <button type="button" className="px-3.5 py-1.5 text-xs font-semibold cursor-pointer" style={primaryBtnStyle}>
                  Primary Action
                </button>
                <button type="button" className="px-3.5 py-1.5 text-xs font-semibold cursor-pointer" style={secondaryBtnStyle}>
                  Secondary
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
