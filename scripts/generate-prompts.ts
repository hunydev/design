import fs from 'node:fs';
import path from 'node:path';
import { DESIGN_STYLES } from '../src/data/styles';
import { generateDesignMarkdown, getPromptUrl } from '../src/utils/markdown';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const PROMPTS_DIR = path.join(PUBLIC_DIR, 'prompts');

fs.mkdirSync(PROMPTS_DIR, { recursive: true });

const nowIso = new Date().toISOString();
const todayDate = nowIso.slice(0, 10);

const indexItems = DESIGN_STYLES.map((style) => {
  const md = generateDesignMarkdown(style, 'general');
  const mdPath = path.join(PROMPTS_DIR, `${style.id}.md`);
  fs.writeFileSync(mdPath, md, 'utf-8');

  return {
    id: style.id,
    index: style.index,
    name: style.name,
    nameKo: style.nameKo,
    category: style.category,
    tone: style.tone,
    density: style.density,
    taglineKo: style.taglineKo,
    referenceVibe: style.referenceVibe,
    bestFor: style.bestFor,
    palette: style.palette,
    promptUrl: getPromptUrl(style.id),
    pageUrl: `https://design.huny.dev/?style=${style.id}`,
  };
});

fs.writeFileSync(
  path.join(PROMPTS_DIR, 'index.json'),
  JSON.stringify(
    {
      site: 'https://design.huny.dev',
      updatedAt: nowIso,
      count: indexItems.length,
      styles: indexItems,
    },
    null,
    2,
  ) + '\n',
  'utf-8',
);

const llmsTxt = [
  '# design.huny.dev — AI Design Language & DESIGN.md Catalog',
  '',
  `> Curated catalog of ${DESIGN_STYLES.length} distinct UI design systems ready to feed directly to AI coding agents.`,
  '> Each link below serves a standalone Markdown (`DESIGN.md`) specification with exact color tokens, typography, geometry, layout rules, CSS variables, and anti-AI-slop guardrails.',
  '',
  '## Machine-Readable Index',
  '- Catalog JSON: https://design.huny.dev/prompts/index.json',
  '',
  '## Design System Guides',
  ...DESIGN_STYLES.map(
    (s) =>
      `- [${s.index}. ${s.name} (${s.nameKo})](${getPromptUrl(s.id)}): ${s.taglineKo} — Best for: ${s.bestFor.join(', ')}`,
  ),
  '',
].join('\n');

fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsTxt, 'utf-8');

const sitemapUrls = [
  { loc: 'https://design.huny.dev/', priority: '1.0', changefreq: 'weekly' },
  { loc: 'https://design.huny.dev/llms.txt', priority: '0.8', changefreq: 'weekly' },
  { loc: 'https://design.huny.dev/prompts/index.json', priority: '0.7', changefreq: 'weekly' },
  ...DESIGN_STYLES.map((s) => ({
    loc: `https://design.huny.dev/?style=${s.id}`,
    priority: '0.8',
    changefreq: 'monthly',
  })),
  ...DESIGN_STYLES.map((s) => ({
    loc: getPromptUrl(s.id),
    priority: '0.7',
    changefreq: 'monthly',
  })),
];

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map(
    (u) =>
      `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${todayDate}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`,
  ),
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

console.log(`Generated ${DESIGN_STYLES.length} DESIGN.md files, prompts/index.json, llms.txt, and sitemap.xml`);
