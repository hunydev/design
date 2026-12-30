import React, { useEffect } from 'react';
import { Bot, Check, Copy, ExternalLink, X } from 'lucide-react';

interface AgentGuideModalProps {
  copiedKey: string | null;
  onClose: () => void;
  onCopyText: (text: string, key: string, toastMsg: string) => void;
}

export const AgentGuideModal: React.FC<AgentGuideModalProps> = ({
  copiedKey,
  onClose,
  onCopyText,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const llmsSnippet = `https://design.huny.dev/llms.txt`;
  const curlSnippet = `curl -s https://design.huny.dev/prompts/swiss-editorial.md -o DESIGN.md`;
  const agentPromptSnippet = `Read https://design.huny.dev/prompts/linear-precision.md and strictly follow its color tokens, typography, geometry, and anti-AI-slop rules when building this UI.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="AI 에이전트 연동 가이드"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white text-[#141413] shadow-2xl border border-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/[0.08] px-6 py-4">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            <h2 className="text-base font-bold">AI 에이전트 직접 연동 (llms.txt & Raw MD)</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-sm">
          <p className="text-neutral-600 leading-relaxed">
            <code className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-neutral-900">
              design.huny.dev
            </code>
            의 모든 디자인 스타일은 정적 Markdown 파일과 <code className="font-mono text-xs">llms.txt</code>로
            제공됩니다. Cursor, Claude Code, Antigravity, Codex 등 AI 에이전트에게 URL만 넘겨도
            디자인 시스템을 그대로 적용할 수 있습니다.
          </p>

          <div className="space-y-3">
            {/* 1. llms.txt */}
            <div className="rounded-xl border border-black/[0.09] bg-[#FAFAF8] p-3.5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold">1. 전체 카탈로그 인덱스 (llms.txt)</span>
                <div className="flex items-center gap-2">
                  <a
                    href="/llms.txt"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-neutral-500 hover:text-neutral-900"
                  >
                    열기 <ExternalLink className="h-3 w-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onCopyText(llmsSnippet, 'guide-llms', 'llms.txt URL이 복사되었습니다')}
                    className="inline-flex items-center gap-1 rounded-md bg-white border border-black/15 px-2 py-0.5 text-[11px] font-semibold cursor-pointer"
                  >
                    {copiedKey === 'guide-llms' ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                    복사
                  </button>
                </div>
              </div>
              <code className="block font-mono text-xs text-neutral-700">{llmsSnippet}</code>
            </div>

            {/* 2. curl to DESIGN.md */}
            <div className="rounded-xl border border-black/[0.09] bg-[#FAFAF8] p-3.5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold">2. 프로젝트 루트에 DESIGN.md 바로 받기</span>
                <button
                  type="button"
                  onClick={() => onCopyText(curlSnippet, 'guide-curl', 'curl 명령어가 복사되었습니다')}
                  className="inline-flex items-center gap-1 rounded-md bg-white border border-black/15 px-2 py-0.5 text-[11px] font-semibold cursor-pointer"
                >
                  {copiedKey === 'guide-curl' ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  복사
                </button>
              </div>
              <code className="block font-mono text-xs text-neutral-700 break-all">{curlSnippet}</code>
            </div>

            {/* 3. Prompt example */}
            <div className="rounded-xl border border-black/[0.09] bg-[#FAFAF8] p-3.5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold">3. AI 에이전트 지시 프롬프트 예시</span>
                <button
                  type="button"
                  onClick={() => onCopyText(agentPromptSnippet, 'guide-prompt', '에이전트 지시문이 복사되었습니다')}
                  className="inline-flex items-center gap-1 rounded-md bg-white border border-black/15 px-2 py-0.5 text-[11px] font-semibold cursor-pointer"
                >
                  {copiedKey === 'guide-prompt' ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  복사
                </button>
              </div>
              <code className="block font-mono text-xs text-neutral-700 leading-relaxed">
                {agentPromptSnippet}
              </code>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 text-xs text-neutral-500">
            <span>JSON API: <a href="/prompts/index.json" target="_blank" rel="noreferrer" className="underline hover:text-neutral-900">/prompts/index.json</a></span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-[#141413] px-4 py-1.5 font-semibold text-white hover:bg-neutral-800 cursor-pointer"
            >
              확인
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
