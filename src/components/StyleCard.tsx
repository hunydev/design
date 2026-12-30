import React from 'react';
import { Check, Copy, Expand, FileCode2, GitCompareArrows } from 'lucide-react';
import type { DesignStyle } from '../types/design';
import { StyleThumbnail } from './StyleThumbnail';

interface StyleCardProps {
  styleItem: DesignStyle;
  isCompared: boolean;
  copiedKey: string | null;
  darkShell: boolean;
  onOpenDetail: (style: DesignStyle) => void;
  onCopyMarkdown: (style: DesignStyle) => void;
  onCopyPrompt: (style: DesignStyle) => void;
  onToggleCompare: (styleId: string) => void;
}

const TONE_LABELS: Record<DesignStyle['tone'], string> = {
  light: 'Light',
  dark: 'Dark',
  colorful: 'Pop',
};

const DENSITY_LABELS: Record<DesignStyle['density'], string> = {
  airy: '여유',
  balanced: '균형',
  dense: '고밀도',
};

export const StyleCard: React.FC<StyleCardProps> = ({
  styleItem,
  isCompared,
  copiedKey,
  darkShell,
  onOpenDetail,
  onCopyMarkdown,
  onCopyPrompt,
  onToggleCompare,
}) => {
  const mdCopied = copiedKey === `md:${styleItem.id}`;
  const promptCopied = copiedKey === `prompt:${styleItem.id}`;

  const swatches = [
    styleItem.palette.bg,
    styleItem.palette.surface,
    styleItem.palette.text,
    styleItem.palette.accent,
    styleItem.palette.secondary,
  ];

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 ${
        darkShell
          ? 'bg-[#16171B] border-white/10 hover:border-white/25 hover:shadow-[0_14px_34px_rgba(0,0,0,0.45)]'
          : 'bg-white border-black/[0.08] hover:border-black/25 hover:shadow-[0_12px_30px_rgba(17,17,17,0.08)]'
      }`}
    >
      {/* Live Miniature Thumbnail (100% unobstructed) */}
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden border-b ${
          darkShell ? 'border-white/10' : 'border-black/[0.07]'
        }`}
      >
        <button
          type="button"
          onClick={() => onOpenDetail(styleItem)}
          className="block h-full w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900"
          aria-label={`${styleItem.nameKo} 상세 보기`}
        >
          <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
            <StyleThumbnail styleItem={styleItem} />
          </div>
        </button>

        {/* Subtle bottom-right inspect pill on hover only */}
        <button
          type="button"
          onClick={() => onOpenDetail(styleItem)}
          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/78 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition duration-200 group-hover:opacity-100 cursor-pointer"
        >
          <Expand className="h-3 w-3" />
          라이브 보기
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        {/* Clean meta header row outside thumbnail */}
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span
              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                darkShell ? 'bg-white/10 text-neutral-200' : 'bg-[#F3F3EF] text-neutral-700'
              }`}
            >
              #{styleItem.index}
            </span>
            <span
              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                darkShell ? 'bg-white/6 text-neutral-400' : 'bg-neutral-100 text-neutral-500'
              }`}
            >
              {TONE_LABELS[styleItem.tone]} · {DENSITY_LABELS[styleItem.density]}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(styleItem.id);
            }}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold transition cursor-pointer ${
              isCompared
                ? 'bg-emerald-500 text-neutral-950'
                : darkShell
                  ? 'bg-white/8 text-neutral-300 hover:bg-white/15'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
            title="비교 목록에 담기 (최대 3개)"
          >
            <GitCompareArrows className="h-3 w-3" />
            {isCompared ? '비교 담김' : '비교'}
          </button>
        </div>

        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => onOpenDetail(styleItem)}
            className="text-left cursor-pointer"
          >
            <h3
              className={`text-[15px] font-bold tracking-tight leading-snug ${
                darkShell ? 'text-white' : 'text-[#141413]'
              }`}
            >
              {styleItem.name}
            </h3>
            <p className={`text-xs mt-0.5 ${darkShell ? 'text-neutral-400' : 'text-neutral-500'}`}>
              {styleItem.nameKo}
            </p>
          </button>

          {/* Compact Palette Swatches */}
          <div className="flex items-center -space-x-1 pt-0.5 shrink-0" title="핵심 컬러 팔레트">
            {swatches.map((color, idx) => (
              <span
                key={`${styleItem.id}-sw-${idx}`}
                className="h-4 w-4 rounded-full border border-black/15 shadow-xs"
                style={{ background: color }}
              />
            ))}
          </div>
        </div>

        <p
          className={`mt-2.5 text-[13px] leading-relaxed line-clamp-2 ${
            darkShell ? 'text-neutral-300' : 'text-neutral-600'
          }`}
        >
          {styleItem.taglineKo}
        </p>

        {/* Best-for tags */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {styleItem.bestFor.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                darkShell ? 'bg-white/6 text-neutral-400' : 'bg-neutral-100/90 text-neutral-600'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Quick Handoff Action Bar */}
        <div
          className={`mt-4 pt-3 border-t flex items-center gap-1.5 ${
            darkShell ? 'border-white/10' : 'border-black/[0.07]'
          }`}
        >
          <button
            type="button"
            onClick={() => onCopyMarkdown(styleItem)}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              mdCopied
                ? 'bg-emerald-600 text-white'
                : darkShell
                  ? 'bg-white text-neutral-950 hover:bg-neutral-200'
                  : 'bg-[#141413] text-white hover:bg-neutral-800'
            }`}
          >
            {mdCopied ? <Check className="h-3.5 w-3.5" /> : <FileCode2 className="h-3.5 w-3.5" />}
            {mdCopied ? 'MD 복사됨' : 'DESIGN.md'}
          </button>

          <button
            type="button"
            onClick={() => onCopyPrompt(styleItem)}
            className={`inline-flex items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
              promptCopied
                ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600'
                : darkShell
                  ? 'border-white/15 text-neutral-200 hover:bg-white/10'
                  : 'border-black/12 text-neutral-700 hover:bg-neutral-100'
            }`}
            title="AI 채팅에 바로 붙여넣을 수 있는 요약 프롬프트 복사"
          >
            {promptCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {promptCopied ? '복사됨' : '프롬프트'}
          </button>

          <button
            type="button"
            onClick={() => onOpenDetail(styleItem)}
            className={`inline-flex items-center justify-center rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
              darkShell
                ? 'border-white/15 text-neutral-300 hover:bg-white/10'
                : 'border-black/12 text-neutral-600 hover:bg-neutral-100'
            }`}
          >
            상세
          </button>
        </div>
      </div>
    </article>
  );
};
