import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  Link2,
  Palette,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import type { DesignStyle, TargetAppContext } from '../types/design';
import {
  CONTEXT_OPTIONS,
  generateDesignMarkdown,
  generateQuickPrompt,
  getPromptUrl,
} from '../utils/markdown';
import { LivePreviewStage } from './LivePreviewStage';

type DetailTab = 'preview' | 'tokens' | 'markdown';

interface StyleDetailModalProps {
  styleItem: DesignStyle;
  onClose: () => void;
  onCopyText: (text: string, key: string, toastMsg: string) => void;
  copiedKey: string | null;
}

export const StyleDetailModal: React.FC<StyleDetailModalProps> = ({
  styleItem,
  onClose,
  onCopyText,
  copiedKey,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('preview');
  const [context, setContext] = useState<TargetAppContext>('general');
  const [mdFormat, setMdFormat] = useState<'full' | 'prompt'>('full');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const markdownContent = useMemo(
    () => generateDesignMarkdown(styleItem, context),
    [styleItem, context],
  );

  const quickPromptContent = useMemo(
    () => generateQuickPrompt(styleItem, context),
    [styleItem, context],
  );

  const rawPromptUrl = getPromptUrl(styleItem.id);
  const activeCodeText = mdFormat === 'full' ? markdownContent : quickPromptContent;

  const handleDownloadMd = () => {
    const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DESIGN-${styleItem.id}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const paletteEntries = [
    { key: '--color-bg', label: 'Canvas BG', value: styleItem.palette.bg },
    { key: '--color-surface', label: 'Surface', value: styleItem.palette.surface },
    { key: '--color-surface-alt', label: 'Surface Alt', value: styleItem.palette.surfaceAlt },
    { key: '--color-text', label: 'Primary Ink', value: styleItem.palette.text },
    { key: '--color-text-muted', label: 'Muted Ink', value: styleItem.palette.textMuted },
    { key: '--color-border', label: 'Border', value: styleItem.palette.border },
    { key: '--color-accent', label: 'Accent CTA', value: styleItem.palette.accent },
    { key: '--color-secondary', label: 'Secondary', value: styleItem.palette.secondary },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${styleItem.name} 상세 가이드`}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white text-[#141413] shadow-2xl border border-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/[0.08] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-neutral-900 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                #{styleItem.index}
              </span>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">{styleItem.name}</h2>
              <span className="text-sm text-neutral-500">{styleItem.nameKo}</span>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-neutral-600">{styleItem.taglineKo}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onCopyText(
                  markdownContent,
                  `modal-md:${styleItem.id}`,
                  `${styleItem.name} DESIGN.md 복사 완료`,
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#141413] px-3 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 transition cursor-pointer"
            >
              {copiedKey === `modal-md:${styleItem.id}` ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <FileCode2 className="h-3.5 w-3.5" />
              )}
              DESIGN.md 복사
            </button>

            <button
              type="button"
              onClick={handleDownloadMd}
              className="inline-flex items-center gap-1.5 rounded-lg border border-black/15 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 transition cursor-pointer"
              title="DESIGN.md 파일 다운로드"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">.md 저장</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onCopyText(
                  `${window.location.origin}/?style=${styleItem.id}`,
                  `share:${styleItem.id}`,
                  '스타일 공유 링크가 복사되었습니다',
                )
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/12 text-neutral-600 hover:bg-neutral-100 transition cursor-pointer"
              title="스타일 링크 복사"
            >
              {copiedKey === `share:${styleItem.id}` ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Link2 className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition cursor-pointer"
              aria-label="닫기"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-black/[0.08] bg-[#FAFAF8] px-5 sm:px-6">
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'preview', label: '라이브 프리뷰', icon: Sparkles },
                { id: 'tokens', label: '토큰 & 가이드', icon: Palette },
                { id: 'markdown', label: 'DESIGN.md (AI 전달)', icon: FileCode2 },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-1.5 px-3.5 py-3 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    isActive ? 'text-[#141413]' : 'text-neutral-500 hover:text-neutral-800'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-[#141413]" />
                  )}
                </button>
              );
            })}
          </div>

          <span className="hidden md:inline-block text-xs text-neutral-400">
            Ref: {styleItem.referenceVibe}
          </span>
        </div>

        {/* Scrollable Content */}
        <div className="thin-scroll flex-1 overflow-y-auto p-5 sm:p-6">
          {/* TAB 1: LIVE PREVIEW */}
          {activeTab === 'preview' && (
            <div className="space-y-6">
              <LivePreviewStage styleItem={styleItem} />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="md:col-span-7 rounded-xl border border-black/[0.08] bg-[#FAFAF8] p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    컨셉 요약 & 핵심 DNA
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                    {styleItem.summaryKo}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {styleItem.signatureTraits.map((trait) => (
                      <li key={trait} className="flex items-start gap-2 text-xs text-neutral-700">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-neutral-900 shrink-0" />
                        <span>{trait}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5 rounded-xl border border-black/[0.08] p-4 space-y-3">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      추천 프로젝트 (Best For)
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {styleItem.bestFor.map((item) => (
                        <span
                          key={item}
                          className="rounded-md bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 text-xs font-medium text-emerald-800"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-black/[0.06]">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700">
                      피해야 할 경우 (Avoid For)
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {styleItem.avoidFor.map((item) => (
                        <span
                          key={item}
                          className="rounded-md bg-rose-50 border border-rose-200/80 px-2 py-0.5 text-xs font-medium text-rose-800"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-black/[0.06]">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      모션 시그니처
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                      {styleItem.motionSpec}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TOKENS & DESIGN GUIDE */}
          {activeTab === 'tokens' && (
            <div className="space-y-6">
              {/* Color Palette Swatches */}
              <section>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold">컬러 팔레트 (클릭하여 코드 복사)</h3>
                  <span className="font-mono text-xs text-neutral-400">Semantic Tokens</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {paletteEntries.map((swatch) => {
                    const key = `swatch:${styleItem.id}:${swatch.key}`;
                    const isCopied = copiedKey === key;
                    return (
                      <button
                        key={swatch.key}
                        type="button"
                        onClick={() =>
                          onCopyText(swatch.value, key, `${swatch.label} (${swatch.value}) 복사됨`)
                        }
                        className="group flex items-center gap-2.5 rounded-xl border border-black/[0.08] p-2.5 text-left hover:border-black/25 transition cursor-pointer"
                      >
                        <span
                          className="h-9 w-9 shrink-0 rounded-lg border border-black/15 shadow-xs"
                          style={{ background: swatch.value }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold truncate">{swatch.label}</div>
                          <div className="font-mono text-[11px] text-neutral-500 truncate">
                            {isCopied ? '복사됨!' : swatch.value}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Typography & Geometry */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-black/[0.08] p-4 space-y-2.5">
                  <h3 className="text-sm font-bold">타이포그래피</h3>
                  <dl className="space-y-2 text-xs">
                    <div className="flex justify-between gap-3">
                      <dt className="text-neutral-500">Display</dt>
                      <dd className="font-semibold text-right">{styleItem.typography.displayLabel}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-neutral-500">Body</dt>
                      <dd className="font-semibold text-right">{styleItem.typography.bodyLabel}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-neutral-500">Mono</dt>
                      <dd className="font-mono text-right">{styleItem.typography.monoLabel}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-neutral-500">Heading Weight / Tracking</dt>
                      <dd className="font-mono text-right">
                        {styleItem.typography.headingWeight} / {styleItem.typography.headingTracking}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-neutral-500">Type Scale</dt>
                      <dd className="text-right">{styleItem.typography.scaleRatio}</dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-xl border border-black/[0.08] p-4 space-y-2.5">
                  <h3 className="text-sm font-bold">형태 & 입체감 (Geometry)</h3>
                  <dl className="space-y-2 text-xs">
                    <div className="flex justify-between gap-3">
                      <dt className="text-neutral-500">Card Radius</dt>
                      <dd className="font-mono text-right">{styleItem.geometry.radiusCard}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-neutral-500">Button Radius</dt>
                      <dd className="font-mono text-right">{styleItem.geometry.radiusButton}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-neutral-500">Border Width</dt>
                      <dd className="font-mono text-right">{styleItem.geometry.borderWidth}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-neutral-500">Card Shadow</dt>
                      <dd className="font-mono text-right truncate max-w-[240px]" title={styleItem.geometry.shadowCard}>
                        {styleItem.geometry.shadowCard}
                      </dd>
                    </div>
                  </dl>
                </div>
              </section>

              {/* Component Anatomy */}
              <section className="rounded-xl border border-black/[0.08] bg-[#FAFAF8] p-4">
                <h3 className="text-sm font-bold mb-3">컴포넌트 설계 규칙</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {(
                    [
                      ['Buttons', styleItem.componentRules.buttons],
                      ['Cards', styleItem.componentRules.cards],
                      ['Inputs', styleItem.componentRules.inputs],
                      ['Navigation', styleItem.componentRules.navigation],
                    ] as const
                  ).map(([title, desc]) => (
                    <div key={title} className="rounded-lg bg-white border border-black/[0.06] p-3">
                      <div className="font-mono text-[11px] font-bold uppercase text-neutral-500">
                        {title}
                      </div>
                      <p className="mt-1 leading-relaxed text-neutral-700">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Anti-AI-Slop Do's & Don'ts */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <h3 className="flex items-center gap-1.5 text-sm font-bold text-emerald-900">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    DO — 반드시 반영할 디테일
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-emerald-950/85">
                    {styleItem.dos.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="font-bold text-emerald-600">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
                  <h3 className="flex items-center gap-1.5 text-sm font-bold text-rose-900">
                    <XCircle className="h-4 w-4 text-rose-600" />
                    DON&apos;T — AI가 흔히 망치는 실수 방지
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-rose-950/85">
                    {styleItem.donts.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="font-bold text-rose-600">✕</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>
          )}

          {/* TAB 3: AI MARKDOWN & PROMPT */}
          {activeTab === 'markdown' && (
            <div className="space-y-4">
              {/* Target App Context + Format Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/[0.08] bg-[#FAFAF8] p-3.5">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                    적용할 프로젝트 맥락 선택
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {CONTEXT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setContext(opt.id)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                          context === opt.id
                            ? 'bg-[#141413] text-white'
                            : 'bg-white border border-black/10 text-neutral-600 hover:text-neutral-950'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="inline-flex rounded-lg bg-neutral-200/70 p-1 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setMdFormat('full')}
                    className={`rounded-md px-3 py-1 transition cursor-pointer ${
                      mdFormat === 'full' ? 'bg-white text-neutral-950 shadow-xs font-semibold' : 'text-neutral-600'
                    }`}
                  >
                    전체 DESIGN.md
                  </button>
                  <button
                    type="button"
                    onClick={() => setMdFormat('prompt')}
                    className={`rounded-md px-3 py-1 transition cursor-pointer ${
                      mdFormat === 'prompt' ? 'bg-white text-neutral-950 shadow-xs font-semibold' : 'text-neutral-600'
                    }`}
                  >
                    요약 프롬프트
                  </button>
                </div>
              </div>

              {/* Direct Raw URL Bar for AI Agents */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-black/20 bg-neutral-50 px-3.5 py-2.5 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="shrink-0 rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                    RAW MD URL
                  </span>
                  <code className="truncate font-mono text-neutral-700">{rawPromptUrl}</code>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onCopyText(
                        `Read ${rawPromptUrl} and strictly apply this design system to my project.`,
                        `agent-url:${styleItem.id}`,
                        'AI 에이전트용 URL 지시문이 복사되었습니다',
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-md bg-white border border-black/15 px-2.5 py-1 text-[11px] font-semibold text-neutral-800 hover:bg-neutral-100 cursor-pointer"
                  >
                    {copiedKey === `agent-url:${styleItem.id}` ? (
                      <Check className="h-3 w-3 text-emerald-600" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    에이전트 지시문 복사
                  </button>
                  <a
                    href={`/prompts/${styleItem.id}.md`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-black/12 px-2 py-1 text-[11px] text-neutral-600 hover:bg-neutral-100"
                    title="Raw Markdown 새 탭에서 열기"
                  >
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Code Preview Block */}
              <div className="relative overflow-hidden rounded-xl border border-black/15 bg-[#111214] text-neutral-100">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs">
                  <span className="font-mono text-neutral-400">
                    {mdFormat === 'full' ? `DESIGN-${styleItem.id}.md` : `${styleItem.id}.prompt.txt`}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onCopyText(
                          activeCodeText,
                          `code:${styleItem.id}:${mdFormat}`,
                          mdFormat === 'full'
                            ? 'DESIGN.md 전문이 복사되었습니다'
                            : '요약 프롬프트가 복사되었습니다',
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-neutral-950 hover:bg-neutral-200 transition cursor-pointer"
                    >
                      {copiedKey === `code:${styleItem.id}:${mdFormat}` ? (
                        <Check className="h-3 w-3 text-emerald-600" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      복사하기
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadMd}
                      className="inline-flex items-center gap-1 rounded-md border border-white/20 px-2.5 py-1 text-[11px] text-neutral-200 hover:bg-white/10 transition cursor-pointer"
                    >
                      <Download className="h-3 w-3" />
                      다운로드
                    </button>
                  </div>
                </div>
                <pre className="thin-scroll max-h-[380px] overflow-auto p-4 font-mono text-xs leading-relaxed text-neutral-200 whitespace-pre-wrap">
                  {activeCodeText}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
