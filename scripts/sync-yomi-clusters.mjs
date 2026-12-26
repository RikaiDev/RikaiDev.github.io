#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { SITE, VERSION, DATE, CLUSTERS } from './sources/yomi-cluster-content.mjs';

const root = path.resolve(import.meta.dirname, '..');
const check = process.argv.includes('--check');

const LOCALES = {
  en: {
    lang: 'en',
    dataLocale: 'en',
    ogLocale: 'en_US',
    alternateLocale: 'zh-Hant-TW',
    alternateLabel: '繁中',
  },
  zh: {
    lang: 'zh-Hant-TW',
    dataLocale: 'zh-Hant-TW',
    ogLocale: 'zh_TW',
    alternateLocale: 'en',
    alternateLabel: 'English',
  },
};

const decodeEntities = (text) =>
  text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

const stripTags = (html) => decodeEntities(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

function jsonLd(graph) {
  return '  <script type="application/ld+json">\n' +
    JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/^/gm, '  ') +
    '\n  </script>';
}

function head(page, key, loc) {
  const locale = LOCALES[key];
  const canonical = SITE + page.paths[key];
  const alternateHref = page.paths[key === 'en' ? 'zh' : 'en'];
  const howToCard = loc.sections.find((section) => section.type === 'cards' && section.id === 'setup');
  const breadcrumbHome = key === 'zh' ? '/yomi/zh-tw/' : '/yomi/';
  const graph = [
    {
      '@type': 'TechArticle',
      '@id': canonical + '#article',
      headline: loc.schemaHeadline,
      description: loc.description,
      inLanguage: locale.lang,
      datePublished: DATE,
      dateModified: DATE,
      mainEntityOfPage: canonical,
      author: { '@type': 'Organization', name: 'RikaiDev', url: SITE + '/' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'RikaiDev', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Yomi', item: SITE + breadcrumbHome },
        { '@type': 'ListItem', position: 3, name: loc.breadcrumbName, item: canonical },
      ],
    },
  ];
  if (loc.faq) {
    graph.push({
      '@type': 'FAQPage',
      '@id': canonical + '#faq',
      inLanguage: locale.lang,
      mainEntity: loc.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }
  if (howToCard) {
    graph.push({
      '@type': 'HowTo',
      '@id': canonical + '#howto',
      name: loc.hero.h1,
      description: loc.schemaHeadline,
      inLanguage: locale.lang,
      totalTime: 'PT5M',
      step: howToCard.items.map((item, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: item.title,
        text: stripTags(item.body),
        url: canonical + '#setup',
      })),
    });
  }
  const alternateLines = [
    `  <link rel="alternate" hreflang="en" href="${SITE + page.paths.en}">`,
    `  <link rel="alternate" hreflang="zh-Hant-TW" href="${SITE + page.paths.zh}">`,
    `  <link rel="alternate" hreflang="x-default" href="${SITE + page.paths.en}">`,
  ].join('\n');
  const htmlLangAttr = key === 'en'
    ? `<html lang="en" data-page-language-mode="route" data-locale="en" data-locale-autodetect data-locale-alternate="${alternateHref}">`
    : `<html lang="zh-Hant-TW" data-page-language-mode="route" data-locale="zh-Hant-TW" data-locale-alternate="${alternateHref}">`;
  const ogImage = key === 'zh' ? SITE + '/assets/og-yomi-zh.png' : SITE + '/assets/og-yomi.png';
  return `<!DOCTYPE html>
${htmlLangAttr}
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${loc.title}</title>
  <meta name="description" content="${loc.description}">
  <meta name="keywords" content="${loc.keywords}">
  <meta name="author" content="RikaiDev">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#F2EEE5" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#17150F" media="(prefers-color-scheme: dark)">
  <link rel="canonical" href="${canonical}">
${alternateLines}
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="${locale.ogLocale}">
  <meta property="og:site_name" content="RikaiDev">
  <meta property="og:title" content="${loc.ogTitle}">
  <meta property="og:description" content="${loc.ogDescription}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${loc.ogImageAlt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${loc.twitterTitle}">
  <meta name="twitter:description" content="${loc.twitterDescription}">
  <meta name="twitter:image" content="${ogImage}">
  <meta name="twitter:image:alt" content="${loc.twitterTitle}">
${jsonLd(graph)}
  <link rel="preload" href="/assets/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/${key === 'zh' ? 'noto-sans-tc' : 'zen-kaku-regular'}.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/fonts.css?v=20261226-1">
  <link rel="stylesheet" href="/assets/app.css">
  <link rel="stylesheet" href="/assets/site.css?v=20261226-2">
  <!-- YOMI_PREPAINT:START -->
  <!-- YOMI_PREPAINT:END -->
</head>`;
}

function renderHero(page, key, loc) {
  return `      <section class="guide-hero mx-auto max-w-[960px] px-6 md:px-10 pt-16 md:pt-24 pb-16">
        <nav class="font-mono text-[11px] text-sub tracking-[0.08em] mb-8" aria-label="${loc.breadcrumbAria}">
          <a href="/">RikaiDev</a> / <a href="${loc.homeHref}">Yomi</a> / ${loc.breadcrumbName}
        </nav>
        <p class="font-mono text-[12px] tracking-[0.22em] uppercase text-accent mb-5">${loc.hero.eyebrow}</p>
        <h1 class="font-serif font-semibold text-[clamp(40px,7vw,76px)] leading-[1.08] tracking-[-0.01em] mb-7">${loc.hero.h1}</h1>
        <p class="font-sans text-[clamp(17px,2vw,21px)] leading-[1.85] text-inksoft max-w-[780px] mb-8">${loc.hero.lead}</p>
        <div class="guide-answer border-l-4 border-accent bg-paper2 px-6 py-5 font-sans leading-[1.85] text-sub">
          <strong class="text-ink">${loc.hero.answerLabel}</strong> ${loc.hero.answerText}
        </div>
      </section>`;
}

function renderText(block) {
  const idAttr = block.id ? ` id="${block.id}"` : '';
  const eyebrow = block.eyebrow
    ? `\n          <p class="font-mono text-[12px] tracking-[0.22em] uppercase text-accent mb-4">${block.eyebrow}</p>`
    : '';
  const paragraphs = (block.paragraphs || [])
    .map((paragraph) => `\n          <p class="font-sans text-[16px] leading-[1.95] text-sub">${paragraph}</p>`)
    .join('');
  const code = block.code
    ? `\n          <pre class="guide-code"><code>${block.code}</code></pre>`
    : '';
  const bullets = block.bullets
    ? `\n          <ul class="guide-list font-sans text-[16px] leading-[2] text-sub mb-14">${block.bullets.map((item) => `\n            <li>${item}</li>`).join('')}\n          </ul>`
    : '';
  return `      <section${idAttr} class="guide-section guide-section--article mx-auto max-w-[960px] px-6 md:px-10 py-16 md:py-20">${eyebrow}
          <h2 class="font-serif font-medium text-[clamp(30px,4vw,50px)] mb-8">${block.heading}</h2>${paragraphs}${code}${bullets}
      </section>`;
}

function renderCompare(block) {
  const id = block.id || 'compare';
  const headCells = block.headers.map((cell) => `<th class="p-5 border-b border-line">${cell}</th>`).join('');
  const rows = block.rows
    .map((row) => {
      const cells = row
        .map((cell, index) => (index === 0
          ? `<th class="p-5 border-b border-line text-ink">${cell}</th>`
          : `<td class="p-5 border-b border-line">${cell}</td>`))
        .join('');
      return `                <tr>${cells}</tr>`;
    })
    .join('\n');
  return `      <section id="${id}" class="border-y border-line bg-paper2">
        <div class="guide-section guide-section--wide mx-auto max-w-[1100px] px-6 md:px-10 py-16 md:py-20">
          <p class="font-mono text-[12px] tracking-[0.22em] uppercase text-accent mb-4">${block.eyebrow}</p>
          <h2 class="font-serif font-medium text-[clamp(30px,4vw,50px)] mb-10">${block.heading}</h2>
          <div class="guide-table-wrap overflow-x-auto border border-line bg-card">
            <table class="guide-table w-full min-w-[760px] border-collapse text-left">
              <thead class="font-mono text-[12px] tracking-[0.06em]">
                <tr>${headCells}</tr>
              </thead>
              <tbody class="font-sans text-[14px] leading-[1.75] text-sub">
${rows}
              </tbody>
            </table>
          </div>
        </div>
      </section>`;
}

function renderCards(block) {
  const idAttr = block.id ? ` id="${block.id}"` : '';
  const eyebrow = block.eyebrow
    ? `\n          <p class="font-mono text-[12px] tracking-[0.22em] uppercase text-accent mb-4">${block.eyebrow}</p>`
    : '';
  const items = block.items
    .map((item) => `            <div class="bg-card p-7"><p class="font-mono text-accent text-[12px] mb-3">${item.label}</p><h3 class="font-serif text-[21px] mb-3">${item.title}</h3><p class="text-sub leading-[1.8]">${item.body}</p></div>`)
    .join('\n');
  return `      <section${idAttr} class="guide-section guide-section--article mx-auto max-w-[960px] px-6 md:px-10 py-16 md:py-20">${eyebrow}
          <h2 class="font-serif font-medium text-[clamp(30px,4vw,50px)] mb-8">${block.heading}</h2>
          <div class="guide-steps grid md:grid-cols-2 gap-px bg-line border border-line mb-14">
${items}
          </div>
      </section>`;
}

function renderTools(block) {
  const groups = block.groups
    .map((group) => {
      const headerCells = block.tableHeaders.map((cell) => `<th>${cell}</th>`).join('');
      const rows = group.items
        .map(([name, description]) => `                  <tr><th><code>${name}</code></th><td>${description}</td></tr>`)
        .join('\n');
      return `        <div class="tools-group">
          <h3 class="font-serif text-[24px] mb-2">${group.title}</h3>
          <p class="font-sans text-[15px] leading-[1.8] text-sub mb-4">${group.blurb}</p>
          <div class="guide-table-wrap overflow-x-auto border border-line bg-card mb-10">
            <table class="tools-table">
              <thead><tr>${headerCells}</tr></thead>
              <tbody>
${rows}
              </tbody>
            </table>
          </div>
        </div>`;
    })
    .join('\n');
  return `      <section class="guide-section guide-section--article mx-auto max-w-[960px] px-6 md:px-10 py-16 md:py-20">
          <h2 class="font-serif font-medium text-[clamp(30px,4vw,50px)] mb-8">${block.heading}</h2>
${groups}
      </section>`;
}

function renderChangelog(block) {
  const entries = block.entries
    .map((entry) => {
      const summary = entry.summary
        ? `\n            <p class="changelog__summary">${entry.summary}</p>`
        : '';
      const groups = entry.groups
        .map((group) => `            <div class="changelog__group">
              <p class="changelog__group-label">${group.label}</p>
              <ul>${group.items.map((item) => `<li>${item}</li>`).join('')}</ul>
            </div>`)
        .join('\n');
      return `          <li class="changelog__entry">
            <div class="changelog__meta"><span class="changelog__version">v${entry.version}</span> <time datetime="${entry.date}">${entry.date}</time> <a class="guide-link" href="${entry.releaseUrl}">${entry.releaseLabel}</a> <a class="guide-link" href="${entry.compareUrl}">${entry.compareLabel}</a></div>${summary}
${groups}
          </li>`;
    })
    .join('\n');
  return `      <section class="guide-section guide-section--article mx-auto max-w-[960px] px-6 md:px-10 py-16 md:py-20">
          <h2 class="font-serif font-medium text-[clamp(30px,4vw,50px)] mb-8">${block.heading}</h2>
          <ol class="changelog">
${entries}
          </ol>
      </section>`;
}

function renderFaq(faq) {
  const items = faq.items
    .map((item) => `          <details>
            <summary>${item.q}</summary>
            <p>${item.a}</p>
          </details>`)
    .join('\n');
  return `      <section id="faq" class="guide-section guide-section--article mx-auto max-w-[960px] px-6 md:px-10 py-16 md:py-20">
          <h2 class="font-serif font-medium text-[clamp(30px,4vw,50px)] mb-8">${faq.heading}</h2>
          <div class="guide-faq">
${items}
          </div>
      </section>`;
}

function renderCta(cta) {
  return `      <section id="install" class="guide-cta yomi-cta">
        <div class="mx-auto max-w-[900px] px-6 md:px-10 py-20 text-center">
          <p class="font-mono text-[12px] tracking-[0.22em] mb-4">${cta.eyebrow}</p>
          <h2 class="font-serif font-semibold text-[clamp(34px,6vw,64px)] leading-[1.1] mb-6">${cta.heading}</h2>
          <p class="font-sans text-[16px] leading-[1.8] max-w-[680px] mx-auto mb-8">${cta.text}</p>
          <div class="flex gap-3 justify-center flex-wrap">
            <a href="https://github.com/RikaiDev/yomi/releases/latest" class="yomi-cta__primary font-mono font-medium text-[14px] px-6 py-[13px] rounded-[6px]">${cta.primary}</a>
            <a href="https://github.com/RikaiDev/yomi" class="yomi-cta__secondary font-mono font-medium text-[14px] px-6 py-[13px] rounded-[6px]">${cta.secondary}</a>
          </div>
        </div>
      </section>`;
}

function renderSection(block) {
  if (block.type === 'text') return renderText(block);
  if (block.type === 'compare') return renderCompare(block);
  if (block.type === 'cards') return renderCards(block);
  if (block.type === 'tools') return renderTools(block);
  if (block.type === 'changelog') return renderChangelog(block);
  throw new Error(`Unknown section type ${block.type}`);
}

function renderPage(page, key) {
  const loc = page.locales[key];
  const sections = loc.sections.map(renderSection);
  const parts = [renderHero(page, key, loc), ...sections];
  if (loc.faq) parts.push(renderFaq(loc.faq));
  parts.push(renderCta(loc.cta));
  return `${head(page, key, loc)}
<body class="guide-page bg-paper text-ink font-sans">
  <div class="grain"></div>
<!-- YOMI_SHELL:HEADER:START -->
  <header class="site-header" data-mobile-nav>
    <a href="${loc.homeHref}" class="rk-shell-brand">yomi</a>
    <nav class="rk-desktop-nav" aria-label="Primary navigation"></nav>
  </header>
  <!-- YOMI_SHELL:HEADER:END -->

  <main>
    <article>
${parts.join('\n\n')}
    </article>
  </main>

<!-- YOMI_SHELL:FOOTER:START -->
  <footer class="guide-footer">
    <div><p>yomi</p></div>
  </footer>
  <!-- YOMI_SHELL:FOOTER:END -->
  <script src="/assets/ui.js" defer></script>
  <script src="/assets/yomi-release.js" defer></script>
</body>
</html>
`;
}

function normalizeShell(source) {
  return source
    .replace(/<!-- YOMI_SHELL:HEADER:START -->[\s\S]*?<!-- YOMI_SHELL:HEADER:END -->/, '{{HEADER}}')
    .replace(/<!-- YOMI_SHELL:FOOTER:START -->[\s\S]*?<!-- YOMI_SHELL:FOOTER:END -->/, '{{FOOTER}}')
    .replace(/  <!-- YOMI_PREPAINT:START -->[\s\S]*?  <!-- YOMI_PREPAINT:END -->/, '{{PREPAINT}}');
}

const targets = [];
for (const page of CLUSTERS) {
  for (const key of ['en', 'zh']) {
    targets.push({
      file: page.paths[key].slice(1) + 'index.html',
      content: renderPage(page, key),
    });
  }
}

let stale = false;
for (const target of targets) {
  const file = path.join(root, target.file);
  if (!fs.existsSync(file)) {
    if (check) {
      console.error(`${target.file} is missing`);
      stale = true;
    } else {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, target.content);
      console.log(`created ${target.file}`);
    }
    continue;
  }
  const original = fs.readFileSync(file, 'utf8');
  if (normalizeShell(original) === normalizeShell(target.content)) continue;
  if (check) {
    console.error(`${target.file} is stale; run scripts/sync-yomi-clusters.mjs`);
    stale = true;
  } else {
    fs.writeFileSync(file, target.content);
    console.log(`updated ${target.file}`);
  }
}

if (stale) process.exit(1);
if (check) console.log(`Yomi cluster pages are current (${targets.length} pages)`);
