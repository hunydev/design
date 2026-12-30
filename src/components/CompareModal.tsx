import React, { useEffect } from 'react';
import { Check, FileCode2, Trash2, X } from 'lucide-react';
import type { DesignStyle } from '../types/design';
import { StyleThumbnail } from './StyleThumbnail';

interface CompareModalProps {
  styles: DesignStyle[];
  copiedKey: string | null;
  onClose: () => void;
  onRemove: (id: string) => void;
  onCopyMarkdown: (style: DesignStyle) => void;
  onOpenDetail: (style: DesignStyle) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  styles,
  copiedKey,
  onClose,
  onRemove,
  onCopyMarkdown,
  onOpenDetail,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="스타일 나란히 비교"
    >
      <div
        className="flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white text-[#141413] shadow-2xl border border-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/[0.08] px-6 py-4">
          <div>
            <h2 className="text-lg font-bold tracking-tight">스타일 나란히 비교 ({styles.length})</h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              라이브 썸네일, 팔레트, 타이포, 형태 규칙을 한눈에 비교하고 최종 스타일을 결정하세요.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="thin-scroll flex-1 overflow-auto p-6">
          <div
            className={`grid gap-5 ${
              styles.length === 1
                ? 'grid-cols-1 max-w-md mx-auto'
                : styles.length === 2
                  ? 'grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {styles.map((s) => {
              const mdCopied = copiedKey === `md:${s.id}`;
              return (
                <div
                  key={s.id}
                  className="flex flex-col rounded-2xl border border-black/[0.09] overflow-hidden bg-[#FAFAF8]"
                >
                  <div className="aspect-[16/10] w-full border-b border-black/[0.08]">
                    <StyleThumbnail styleItem={s} />
                  </div>

                  <div className="p-4 flex-1 flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-sm">{s.name}</div>
                        <div className="text-xs text-neutral-500">{s.nameKo}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(s.id)}
                        className="p-1 text-neutral-400 hover:text-rose-600 cursor-pointer"
                        title="비교에서 제거"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Palette strip */}
                    <div className="grid grid-cols-5 gap-1">
                      {[s.palette.bg, s.palette.surface, s.palette.text, s.palette.accent, s.palette.secondary].map(
                        (hex, i) => (
                          <div key={i} className="space-y-1">
                            <div
                              className="h-7 rounded-md border border-black/15"
                              style={{ background: hex }}
                            />
                            <div className="font-mono text-[9px] text-neutral-500 truncate text-center">
                              {hex}
                            </div>
                          </div>
                        ),
                      )}
                    </div>

                    <dl className="space-y-1.5 text-xs border-t border-black/[0.07] pt-3">
                      <div className="flex justify-between gap-2">
                        <dt className="text-neutral-500">Display</dt>
                        <dd className="font-medium text-right truncate">{s.typography.displayLabel}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-neutral-500">Card Radius</dt>
                        <dd className="font-mono text-right">{s.geometry.radiusCard}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-neutral-500">Border</dt>
                        <dd className="font-mono text-right">{s.geometry.borderWidth}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-neutral-500">Tone / Density</dt>
                        <dd className="font-mono text-right">
                          {s.tone} / {s.density}
                        </dd>
                      </div>
                    </dl>

                    <div className="border-t border-black/[0.07] pt-3">
                      <div className="text-[10px] font-bold uppercase text-neutral-500 mb-1.5">
                        Best For
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {s.bestFor.slice(0, 3).map((b) => (
                          <span
                            key={b}
                            className="rounded bg-white border border-black/10 px-1.5 py-0.5 text-[10px] text-neutral-700"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto pt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => onCopyMarkdown(s)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#141413] px-3 py-2 text-xs font-semibold text-white hover:bg-neutral-800 cursor-pointer"
                      >
                        {mdCopied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <FileCode2 className="h-3.5 w-3.5" />}
                        {mdCopied ? '복사됨' : 'DESIGN.md 복사'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenDetail(s);
                        }}
                        className="rounded-lg border border-black/15 px-3 py-2 text-xs font-medium hover:bg-white cursor-pointer"
                      >
                        상세
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
