import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bot,
  Check,
  GitCompareArrows,
  Github,
  LayoutGrid,
  Moon,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { CATEGORIES, DESIGN_STYLES, getStyleById } from './data/styles';
import type { DesignStyle, LayoutDensity, StyleCategory, SurfaceTone } from './types/design';
import { generateDesignMarkdown, generateQuickPrompt } from './utils/markdown';
import { StyleCard } from './components/StyleCard';
import { StyleDetailModal } from './components/StyleDetailModal';
import { CompareModal } from './components/CompareModal';
import { AgentGuideModal } from './components/AgentGuideModal';

export function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<StyleCategory | 'all'>('all');
  const [tone, setTone] = useState<SurfaceTone | 'all'>('all');
  const [density, setDensity] = useState<LayoutDensity | 'all'>('all');
  const [columns, setColumns] = useState<3 | 4>(3);
  const [darkShell, setDarkShell] = useState(false);

  const [selectedStyle, setSelectedStyle] = useState<DesignStyle | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [agentGuideOpen, setAgentGuideOpen] = useState(false);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.dataset.shell = darkShell ? 'dark' : 'light';
  }, [darkShell]);

  // Sync URL ?style=<id> on initial mount & popstate
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const id = params.get('style');
      if (id) {
        const found = getStyleById(id);
        if (found) setSelectedStyle(found);
      } else {
        setSelectedStyle(null);
      }
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const openDetail = useCallback((style: DesignStyle) => {
    setSelectedStyle(style);
    const url = new URL(window.location.href);
    url.searchParams.set('style', style.id);
    window.history.pushState({}, '', url.toString());
  }, []);

  const closeDetail = useCallback(() => {
    setSelectedStyle(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('style');
    window.history.pushState({}, '', url.toString());
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const copyText = useCallback(
    async (text: string, key: string, message: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedKey(key);
        showToast(message);
        window.setTimeout(() => {
          setCopiedKey((prev) => (prev === key ? null : prev));
        }, 1800);
      } catch {
        showToast('클립보드 복사에 실패했습니다.');
      }
    },
    [showToast],
  );

  const handleCopyMarkdown = useCallback(
    (style: DesignStyle) => {
      copyText(
        generateDesignMarkdown(style, 'general'),
        `md:${style.id}`,
        `${style.name} DESIGN.md 복사 완료`,
      );
    },
    [copyText],
  );

  const handleCopyPrompt = useCallback(
    (style: DesignStyle) => {
      copyText(
        generateQuickPrompt(style, 'general'),
        `prompt:${style.id}`,
        `${style.name} 요약 프롬프트 복사 완료`,
      );
    },
    [copyText],
  );

  const handleToggleCompare = useCallback(
    (id: string) => {
      setCompareIds((prev) => {
        if (prev.includes(id)) return prev.filter((item) => item !== id);
        if (prev.length >= 3) {
          showToast('비교 목록에는 최대 3개까지 담을 수 있습니다.');
          return prev;
        }
        return [...prev, id];
      });
    },
    [showToast],
  );

  const filteredStyles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESIGN_STYLES.filter((s) => {
      if (category !== 'all' && s.category !== category) return false;
      if (tone !== 'all' && s.tone !== tone) return false;
      if (density !== 'all' && s.density !== density) return false;
      if (!q) return true;
      const haystack = [
        s.id,
        s.name,
        s.nameKo,
        s.taglineKo,
        s.summaryKo,
        s.referenceVibe,
        ...s.keywords,
        ...s.bestFor,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category, tone, density]);

  const compareStyles = useMemo(
    () => compareIds.map((id) => getStyleById(id)).filter((s): s is DesignStyle => Boolean(s)),
    [compareIds],
  );

  const hasFilters = query.trim() !== '' || category !== 'all' || tone !== 'all' || density !== 'all';

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
    setTone('all');
    setDensity('all');
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        darkShell ? 'bg-[#0E0F12] text-neutral-100' : 'bg-[#F7F7F4] text-[#141413]'
      }`}
    >
      {/* Top Header */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${
          darkShell
            ? 'bg-[#0E0F12]/85 border-white/10'
            : 'bg-[#F7F7F4]/85 border-black/[0.08]'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <a href="/" className="flex items-center gap-2.5 group">
              <span className="grid h-7 w-7 grid-cols-2 grid-rows-2 gap-0.5 rounded-lg bg-[#141413] p-1.5 border border-white/15">
                <span className="rounded-[1.5px] bg-[#F8F8F6]" />
                <span className="rounded-full bg-[#E63926]" />
                <span className="rounded-[1.5px] bg-[#F4B400]" />
                <span className="rounded-[1.5px] border border-[#F8F8F6]/80" />
              </span>
              <span className="font-mono text-sm font-bold tracking-tight">
                design.huny.dev
              </span>
            </a>
            <span
              className={`hidden sm:inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
                darkShell ? 'bg-white/10 text-neutral-300' : 'bg-black/[0.06] text-neutral-600'
              }`}
            >
              {DESIGN_STYLES.length} STYLES
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAgentGuideOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                darkShell
                  ? 'border-white/15 bg-white/5 text-neutral-100 hover:bg-white/10'
                  : 'border-black/12 bg-white text-neutral-800 hover:bg-neutral-100'
              }`}
            >
              <Bot className="h-3.5 w-3.5" />
              <span>llms.txt / 에이전트 연동</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkShell((d) => !d)}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition cursor-pointer ${
                darkShell
                  ? 'border-white/15 bg-white/5 text-amber-300 hover:bg-white/10'
                  : 'border-black/12 bg-white text-neutral-700 hover:bg-neutral-100'
              }`}
              title={darkShell ? '라이트 갤러리 배경으로 전환' : '다크 갤러리 배경으로 전환'}
              aria-label="배경 테마 전환"
            >
              {darkShell ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="https://github.com/hunydev/design"
              target="_blank"
              rel="noreferrer"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                darkShell
                  ? 'border-white/15 bg-white/5 text-neutral-200 hover:bg-white/10'
                  : 'border-black/12 bg-white text-neutral-700 hover:bg-neutral-100'
              }`}
              title="GitHub Repository"
              aria-label="GitHub Repository"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Studio Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-9 pb-7 sm:px-6 sm:pt-12 sm:pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium mb-4 ${
                darkShell
                  ? 'border-white/12 bg-white/8 text-neutral-200'
                  : 'border-black/10 bg-white text-neutral-700 shadow-2xs'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              뻔한 AI 디자인을 끝내는 컨셉 카탈로그
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.15]">
              눈으로 디자인을 고르고,
              <br />
              <span className={darkShell ? 'text-neutral-400' : 'text-neutral-500'}>
                AI에게 DESIGN.md로 바로 넘기세요.
              </span>
            </h1>
            <p
              className={`mt-3.5 text-sm sm:text-[15px] leading-relaxed max-w-xl ${
                darkShell ? 'text-neutral-400' : 'text-neutral-600'
              }`}
            >
              비슷비슷한 기본 스타일 대신 뚜렷한 개성을 가진 {DESIGN_STYLES.length}개의 디자인 시스템을
              라이브 썸네일로 비교하세요. 색상 토큰, 타이포, 형태 규칙, 금지 패턴까지 정리된{' '}
              <code className="font-mono text-xs font-semibold">DESIGN.md</code>와 Raw URL을 원클릭으로
              복사할 수 있습니다.
            </p>
          </div>

          {/* Quick How-to Steps */}
          <div
            className={`grid grid-cols-3 gap-2.5 rounded-2xl border p-3.5 text-xs lg:w-[400px] shrink-0 ${
              darkShell ? 'border-white/10 bg-[#16171B]' : 'border-black/[0.08] bg-white'
            }`}
          >
            {[
              { step: '01', title: '탐색 & 비교', desc: '라이브 썸네일로 컨셉 선택' },
              { step: '02', title: '프리뷰 확인', desc: '랜딩·대시보드·UI 시트' },
              { step: '03', title: 'MD 전달', desc: '복사 또는 Raw URL 제공' },
            ].map((item) => (
              <div key={item.step} className="space-y-1">
                <span className="font-mono text-[10px] font-bold text-neutral-400">{item.step}</span>
                <div className="font-bold">{item.title}</div>
                <div className={`text-[11px] leading-snug ${darkShell ? 'text-neutral-400' : 'text-neutral-500'}`}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-6">
        <div
          className={`rounded-2xl border p-3.5 sm:p-4 space-y-3.5 ${
            darkShell ? 'border-white/10 bg-[#16171B]' : 'border-black/[0.08] bg-white shadow-xs'
          }`}
        >
          {/* Row 1: Search + Tone/Density/Columns */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="스타일, 분위기, 용도 검색 (예: 브루탈, 대시보드, 세리프, 터미널, Swiss, Bento...)"
                className={`w-full rounded-xl border py-2 pl-9 pr-8 text-sm focus:outline-none transition ${
                  darkShell
                    ? 'border-white/12 bg-[#0E0F12] text-white placeholder:text-neutral-500 focus:border-white/35'
                    : 'border-black/10 bg-[#F8F8F6] text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:bg-white'
                }`}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Surface Tone Filter */}
              <div
                className={`inline-flex items-center rounded-xl p-1 text-xs ${
                  darkShell ? 'bg-[#0E0F12] border border-white/10' : 'bg-[#F3F3EF]'
                }`}
              >
                {(
                  [
                    { id: 'all', label: '전체 톤' },
                    { id: 'light', label: 'Light' },
                    { id: 'dark', label: 'Dark' },
                    { id: 'colorful', label: 'Pop' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTone(item.id)}
                    className={`rounded-lg px-2.5 py-1 font-medium transition cursor-pointer ${
                      tone === item.id
                        ? darkShell
                          ? 'bg-white text-neutral-950 font-semibold'
                          : 'bg-white text-neutral-950 shadow-xs font-semibold'
                        : darkShell
                          ? 'text-neutral-400 hover:text-white'
                          : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Density Filter */}
              <div
                className={`inline-flex items-center rounded-xl p-1 text-xs ${
                  darkShell ? 'bg-[#0E0F12] border border-white/10' : 'bg-[#F3F3EF]'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5 mx-1.5 text-neutral-400" />
                {(
                  [
                    { id: 'all', label: '밀도 전체' },
                    { id: 'airy', label: '여유' },
                    { id: 'balanced', label: '균형' },
                    { id: 'dense', label: '고밀도' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDensity(item.id)}
                    className={`rounded-lg px-2 py-1 font-medium transition cursor-pointer ${
                      density === item.id
                        ? darkShell
                          ? 'bg-white text-neutral-950 font-semibold'
                          : 'bg-white text-neutral-950 shadow-xs font-semibold'
                        : darkShell
                          ? 'text-neutral-400 hover:text-white'
                          : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Column toggle (desktop) */}
              <div
                className={`hidden xl:inline-flex items-center rounded-xl p-1 text-xs ${
                  darkShell ? 'bg-[#0E0F12] border border-white/10' : 'bg-[#F3F3EF]'
                }`}
                title="그리드 열 수"
              >
                <LayoutGrid className="h-3.5 w-3.5 mx-1.5 text-neutral-400" />
                {([3, 4] as const).map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setColumns(col)}
                    className={`rounded-lg px-2 py-1 font-mono font-medium transition cursor-pointer ${
                      columns === col
                        ? darkShell
                          ? 'bg-white text-neutral-950 font-bold'
                          : 'bg-white text-neutral-950 shadow-xs font-bold'
                        : 'text-neutral-400 hover:text-neutral-700'
                    }`}
                  >
                    {col}열
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Category Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORIES.map((cat) => {
                const count =
                  cat.id === 'all'
                    ? DESIGN_STYLES.length
                    : DESIGN_STYLES.filter((s) => s.category === cat.id).length;
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? darkShell
                          ? 'bg-white text-neutral-950'
                          : 'bg-[#141413] text-white'
                        : darkShell
                          ? 'bg-white/6 text-neutral-300 hover:bg-white/12'
                          : 'bg-[#F3F3EF] text-neutral-600 hover:bg-neutral-200/80'
                    }`}
                  >
                    <span>{cat.labelKo}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        active ? 'opacity-70' : 'opacity-55'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className={darkShell ? 'text-neutral-400' : 'text-neutral-500'}>
                표시 중 <strong className="font-mono">{filteredStyles.length}</strong> / {DESIGN_STYLES.length}
              </span>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  초기화
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Style Cards Grid */}
      <main className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        {filteredStyles.length === 0 ? (
          <div
            className={`rounded-2xl border border-dashed py-16 text-center ${
              darkShell ? 'border-white/15 bg-[#16171B]' : 'border-black/15 bg-white'
            }`}
          >
            <p className="text-base font-bold">조건에 맞는 디자인 스타일이 없습니다.</p>
            <p className={`mt-1 text-sm ${darkShell ? 'text-neutral-400' : 'text-neutral-500'}`}>
              검색어나 톤·밀도 필터를 완화해 보세요.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#141413] px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              모든 스타일 보기
            </button>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-5 ${
              columns === 4 ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-3'
            }`}
          >
            {filteredStyles.map((styleItem) => (
              <StyleCard
                key={styleItem.id}
                styleItem={styleItem}
                isCompared={compareIds.includes(styleItem.id)}
                copiedKey={copiedKey}
                darkShell={darkShell}
                onOpenDetail={openDetail}
                onCopyMarkdown={handleCopyMarkdown}
                onCopyPrompt={handleCopyPrompt}
                onToggleCompare={handleToggleCompare}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        className={`border-t py-8 text-xs ${
          darkShell
            ? 'border-white/10 text-neutral-400'
            : 'border-black/[0.08] text-neutral-500'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-current">design.huny.dev</span>
            <span>·</span>
            <span>Curated Design Language & DESIGN.md Catalog for AI</span>
          </div>
          <div className="flex items-center gap-4 font-mono">
            <a href="/llms.txt" target="_blank" rel="noreferrer" className="hover:underline">
              /llms.txt
            </a>
            <a href="/prompts/index.json" target="_blank" rel="noreferrer" className="hover:underline">
              /prompts/index.json
            </a>
            <a
              href="https://github.com/hunydev/design"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              github.com/hunydev/design
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Compare Tray */}
      {compareStyles.length > 0 && (
        <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 w-[calc(100%-2rem)] max-w-xl">
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#141413] px-4 py-3 text-white shadow-2xl border border-white/15">
            <div className="flex items-center gap-2 min-w-0">
              <GitCompareArrows className="h-4 w-4 shrink-0 text-emerald-400" />
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {compareStyles.map((s) => (
                  <span
                    key={s.id}
                    className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-0.5 text-xs font-medium shrink-0"
                  >
                    <span
                      className="h-2 w-2 rounded-full border border-white/30"
                      style={{ background: s.palette.accent }}
                    />
                    {s.name}
                    <button
                      type="button"
                      onClick={() => handleToggleCompare(s.id)}
                      className="ml-0.5 text-white/60 hover:text-white cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="rounded-lg px-2 py-1.5 text-xs text-white/60 hover:text-white cursor-pointer"
              >
                비우기
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-bold text-neutral-950 hover:bg-emerald-300 transition cursor-pointer"
              >
                비교하기 ({compareStyles.length})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Inspector Modal */}
      {selectedStyle && (
        <StyleDetailModal
          styleItem={selectedStyle}
          copiedKey={copiedKey}
          onClose={closeDetail}
          onCopyText={copyText}
        />
      )}

      {/* Side-by-Side Compare Modal */}
      {compareOpen && compareStyles.length > 0 && (
        <CompareModal
          styles={compareStyles}
          copiedKey={copiedKey}
          onClose={() => setCompareOpen(false)}
          onRemove={handleToggleCompare}
          onCopyMarkdown={handleCopyMarkdown}
          onOpenDetail={openDetail}
        />
      )}

      {/* AI Agent Guide Modal */}
      {agentGuideOpen && (
        <AgentGuideModal
          copiedKey={copiedKey}
          onClose={() => setAgentGuideOpen(false)}
          onCopyText={copyText}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-18 right-5 z-[60] flex items-center gap-2 rounded-xl bg-[#141413] px-4 py-2.5 text-xs font-semibold text-white shadow-xl border border-white/15">
          <Check className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
