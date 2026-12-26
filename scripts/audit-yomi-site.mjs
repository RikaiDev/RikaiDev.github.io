#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = path.resolve(import.meta.dirname, '..');
const SITE = 'https://rikaidev.github.io';

const homeHreflang = {
  en: SITE + '/yomi/',
  'zh-Hant-TW': SITE + '/yomi/zh-tw/',
  'x-default': SITE + '/yomi/',
};
const guideHreflang = {
  en: SITE + '/yomi/line-mcp/',
  'zh-Hant-TW': SITE + '/yomi/zh-tw/line-mcp/',
  ja: SITE + '/ja/line-mcp/',
  'x-default': SITE + '/yomi/line-mcp/',
};
const clusterHreflang = (slug) => ({
  en: SITE + '/yomi/' + slug + '/',
  'zh-Hant-TW': SITE + '/yomi/zh-tw/' + slug + '/',
  'x-default': SITE + '/yomi/' + slug + '/',
});

const pages = [
  { file: 'yomi/index.html', lang: 'en', dataLocale: 'en', canonical: SITE + '/yomi/', kind: 'home', family: 'home', hreflang: homeHreflang },
  { file: 'yomi/zh-tw/index.html', lang: 'zh-Hant-TW', dataLocale: 'zh-Hant-TW', canonical: SITE + '/yomi/zh-tw/', kind: 'home', family: 'home', hreflang: homeHreflang },
  { file: 'yomi/line-mcp/index.html', lang: 'en', dataLocale: 'en', canonical: SITE + '/yomi/line-mcp/', kind: 'guide', family: 'guide', hasFaq: true, hreflang: guideHreflang },
  { file: 'yomi/zh-tw/line-mcp/index.html', lang: 'zh-Hant-TW', dataLocale: 'zh-Hant-TW', canonical: SITE + '/yomi/zh-tw/line-mcp/', kind: 'guide', family: 'guide', hasFaq: true, hreflang: guideHreflang },
  { file: 'ja/line-mcp/index.html', lang: 'ja', dataLocale: 'ja', canonical: SITE + '/ja/line-mcp/', kind: 'guide', family: 'guide', hasFaq: true, hreflang: guideHreflang },
];

const clusters = ['install', 'line-bot-mcp-vs-yomi', 'tools', 'security', 'changelog'];
for (const slug of clusters) {
  const hreflang = clusterHreflang(slug);
  for (const variant of [
    { key: 'en', lang: 'en', dataLocale: 'en', canonical: hreflang.en },
    { key: 'zh-Hant-TW', lang: 'zh-Hant-TW', dataLocale: 'zh-Hant-TW', canonical: hreflang['zh-Hant-TW'] },
  ]) {
    pages.push({
      file: (variant.lang === 'en' ? 'yomi/' : 'yomi/zh-tw/') + slug + '/index.html',
      lang: variant.lang,
      dataLocale: variant.dataLocale,
      canonical: variant.canonical,
      kind: 'article',
      family: 'cluster:' + slug,
      hasFaq: slug !== 'changelog',
      hasHowTo: slug === 'install',
      hreflang,
    });
  }
}

const errors = [];
const structures = new Map();
const homeSchemas = [];
const visibleVersions = [];
const count = (source, text) => source.split(text).length - 1;
const requireText = (source, text, file, message) => {
  if (!source.includes(text)) errors.push(file + ': ' + message);
};

function decodeEntities(text) {
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

const htmlText = (html) => decodeEntities(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

function visibleFaq(source, page) {
  const section = source.match(/<section id="faq"[\s\S]*?<\/section>/)?.[0];
  if (!section) return null;
  if (page.kind === 'home') {
    return {
      questions: Array.from(section.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)).map((match) => htmlText(match[1])),
      answers: Array.from(section.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)).map((match) => htmlText(match[1])),
    };
  }
  return {
    questions: Array.from(section.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)).map((match) => htmlText(match[1])),
    answers: Array.from(section.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)).map((match) => htmlText(match[1])),
  };
}

function checkFaq(page, source, faq) {
  if (faq.inLanguage !== page.lang) errors.push(page.file + ': FAQPage inLanguage must be ' + page.lang);
  if (faq['@id'] !== page.canonical + '#faq') errors.push(page.file + ': FAQPage @id must be ' + page.canonical + '#faq');
  const visible = visibleFaq(source, page);
  if (!visible) {
    errors.push(page.file + ': visible FAQ section is missing');
    return;
  }
  const schemaQuestions = (faq.mainEntity || []).map((item) => htmlText(String(item.name || '')));
  const schemaAnswers = (faq.mainEntity || []).map((item) => htmlText(String(item.acceptedAnswer?.text || '')));
  if (JSON.stringify(schemaQuestions) !== JSON.stringify(visible.questions)) {
    errors.push(page.file + ': FAQPage questions must match the visible FAQ');
  }
  if (JSON.stringify(schemaAnswers) !== JSON.stringify(visible.answers)) {
    errors.push(page.file + ': FAQPage answers must match the visible FAQ');
  }
}

function structureOf(main) {
  return Array.from(main.matchAll(/<(\/)?([a-z0-9-]+)([^>]*)>/gi)).map(function (match) {
    const attrs = match[3];
    const id = attrs.match(/\sid="([^"]+)"/)?.[1] || '';
    const classes = attrs.match(/\sclass="([^"]+)"/)?.[1] || '';
    return (match[1] ? '/' : '') + match[2].toLowerCase() + '#' + id + '.' + classes;
  });
}

const sitemapSource = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const sitemapDates = new Map();
for (const block of sitemapSource.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const loc = block[1].match(/<loc>([^<]+)<\/loc>/)?.[1];
  const lastmod = block[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] || '';
  if (loc) sitemapDates.set(loc, lastmod);
}

for (const page of pages) {
  const source = fs.readFileSync(path.join(root, page.file), 'utf8');
  requireText(source, '<html lang="' + page.lang + '" data-page-language-mode="route" data-locale="' + page.dataLocale + '"', page.file, 'expected route language mode for ' + page.lang);
  requireText(source, '<link rel="canonical" href="' + page.canonical + '">', page.file, 'canonical URL is missing or wrong');
  for (const [code, href] of Object.entries(page.hreflang)) {
    requireText(source, '<link rel="alternate" hreflang="' + code + '" href="' + href + '">', page.file, 'hreflang ' + code + ' is missing or wrong');
  }
  requireText(source, '<!-- YOMI_SHELL:HEADER:START -->', page.file, 'generated header marker missing');
  requireText(source, '<!-- YOMI_SHELL:FOOTER:START -->', page.file, 'generated footer marker missing');
  requireText(source, 'data-mobile-nav', page.file, 'mobile navigation contract missing');
  requireText(source, 'id="yomi-mobile-menu"', page.file, 'standard mobile menu id missing');
  requireText(source, '/assets/ui.js', page.file, 'shared UI runtime missing');
  requireText(source, '<!-- YOMI_PREPAINT:START -->', page.file, 'inline prepaint bootstrap start marker missing');
  requireText(source, '<!-- YOMI_PREPAINT:END -->', page.file, 'inline prepaint bootstrap end marker missing');
  if (source.includes('src="/assets/locale-router.js"') || source.includes('src="/assets/theme-init.js"')) {
    errors.push(page.file + ': prepaint bootstrap scripts must be inlined, not loaded as blocking files');
  }
  const headHtml = source.match(/<head>([\s\S]*?)<\/head>/)?.[1] || '';
  if (/<script[^>]+src=/.test(headHtml)) errors.push(page.file + ': head must not contain blocking external scripts');
  const prepaintPos = source.indexOf('<!-- YOMI_PREPAINT:START -->');
  const preloadPos = source.indexOf('<link rel="preload" href="/assets/fonts/');
  if (!(prepaintPos > -1 && preloadPos > -1 && prepaintPos < preloadPos)) {
    errors.push(page.file + ': prepaint bootstrap must run before font preloads');
  }
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(source)) errors.push(page.file + ': third-party font hosts are not allowed');
  requireText(source, '/assets/fonts.css', page.file, 'self-hosted font stylesheet missing');
  requireText(source, '<link rel="preload" href="/assets/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>', page.file, 'Fraunces preload missing');
  const cjkFont = page.lang === 'zh-Hant-TW' ? 'noto-sans-tc' : 'zen-kaku-regular';
  const otherCjkFont = page.lang === 'zh-Hant-TW' ? 'zen-kaku-regular' : 'noto-sans-tc';
  requireText(source, '<link rel="preload" href="/assets/fonts/' + cjkFont + '.woff2" as="font" type="font/woff2" crossorigin>', page.file, 'preload for ' + cjkFont + ' is missing');
  if (source.includes('/assets/fonts/' + otherCjkFont + '.woff2" as="font"')) {
    errors.push(page.file + ': preloads the CJK font that this locale does not use');
  }
  requireText(source, 'data-locale-alternate=', page.file, 'locale alternate route missing');
  const htmlTag = source.match(/<html[^>]*>/)?.[0] || '';
  if (page.lang === 'en' && !htmlTag.includes('data-locale-autodetect')) errors.push(page.file + ': English entry must auto-detect locale');
  if (page.lang !== 'en' && htmlTag.includes('data-locale-autodetect')) errors.push(page.file + ': only English entry pages may auto-detect locale');
  requireText(source, '/assets/yomi-release.js', page.file, 'live release metadata runtime missing');
  requireText(source, 'data-language-href=', page.file, 'route-based language switch missing');
  if (/\sdata-t(?=[\s>])/.test(source)) errors.push(page.file + ': pages must not embed the alternate language in the DOM');
  requireText(source, '<meta name="color-scheme" content="light dark">', page.file, 'color-scheme meta missing');
  if (count(source, '<header ') !== 1) errors.push(page.file + ': expected exactly one header');
  if (count(source, '<footer ') !== 1) errors.push(page.file + ': expected exactly one footer');

  const ogImage = source.match(/<meta property="og:image" content="([^"]+)"/)?.[1] || '';
  if (!ogImage.endsWith('.png')) errors.push(page.file + ': og:image must point to a raster PNG');

  const h1s = source.match(/<h1\b[^>]*>/g) || [];
  if (h1s.length !== 1) errors.push(page.file + ': expected exactly one h1, found ' + h1s.length);
  if (!sitemapDates.has(page.canonical)) errors.push(page.file + ': canonical URL is missing from sitemap.xml');
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(sitemapDates.get(page.canonical))) errors.push(page.file + ': sitemap lastmod must be YYYY-MM-DD');

  const versions = Array.from(source.matchAll(/data-yomi-version>([^<]+)</g)).map((match) => match[1]);
  if (!versions.length) errors.push(page.file + ': visible version label is missing');
  for (const version of versions) visibleVersions.push(version);

  const rawMain = source.match(/<main>([\s\S]*?)<\/main>/)?.[1] || '';

  if (page.kind === 'home') {
    const langCode = page.lang === 'en' ? 'en' : 'zh';
    if (h1s.length === 1 && !h1s[0].includes('yomi-hero__title--' + langCode)) {
      errors.push(page.file + ': h1 must be the visible ' + langCode + ' heading');
    }
    if (!source.includes('rk-marquee-toggle')) errors.push(page.file + ': marquee pause control is missing');

    const schemaMatch = source.match(/<script id="yomi-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!schemaMatch) {
      errors.push(page.file + ': yomi-schema JSON-LD block is missing');
    } else {
      let graph = null;
      try {
        graph = JSON.parse(schemaMatch[1])['@graph'] || [];
      } catch (error) {
        errors.push(page.file + ': yomi-schema is not valid JSON (' + error.message + ')');
      }
      if (graph) {
        const software = graph.find((entry) => entry['@type'] === 'SoftwareApplication');
        const faq = graph.find((entry) => entry['@type'] === 'FAQPage');
        const organization = graph.find((entry) => entry['@type'] === 'Organization');
        if (!software) {
          errors.push(page.file + ': SoftwareApplication schema is missing');
        } else {
          if (!versions.length || versions.some((version) => version !== software.softwareVersion)) {
            errors.push(page.file + ': visible version labels must match schema softwareVersion');
          }
          if (software.url !== page.canonical) errors.push(page.file + ': schema url must equal the canonical URL');
          if (software['@id'] !== page.canonical + '#software') errors.push(page.file + ': schema @id must be ' + page.canonical + '#software');
          if (software.inLanguage !== page.lang) errors.push(page.file + ': schema inLanguage must be ' + page.lang);
          if (!/^\d{4}-\d{2}-\d{2}$/.test(software.dateModified || '')) {
            errors.push(page.file + ': schema dateModified must be YYYY-MM-DD');
          } else if (sitemapDates.get(page.canonical) !== software.dateModified) {
            errors.push(page.file + ': sitemap lastmod must match schema dateModified (' + software.dateModified + ')');
          }
          if (!Array.isArray(software.sameAs) || software.sameAs.length < 2) {
            errors.push(page.file + ': schema sameAs must list at least two profiles');
          } else {
            if (!software.sameAs.some((url) => String(url).includes('github.com/RikaiDev/yomi'))) errors.push(page.file + ': schema sameAs must include the GitHub repository');
            if (!software.sameAs.some((url) => String(url).includes('npmjs.com/package/@rikaidev/yomi'))) errors.push(page.file + ': schema sameAs must include the npm package');
          }
          if (typeof software.screenshot !== 'string' || !software.screenshot.includes('og-yomi')) {
            errors.push(page.file + ': schema screenshot must reference the social preview image');
          }
          if (typeof software.softwareRequirements !== 'string' || software.softwareRequirements.length < 10) {
            errors.push(page.file + ': schema softwareRequirements is missing');
          }
          if ('codeRepository' in software) {
            errors.push(page.file + ': SoftwareApplication must not use codeRepository (use sameAs)');
          }
          if (!organization) {
            errors.push(page.file + ': Organization schema is missing');
          } else {
            if (organization['@id'] !== SITE + '/#organization') errors.push(page.file + ': Organization @id must be ' + SITE + '/#organization');
            if (!Array.isArray(organization.sameAs) || organization.sameAs.length < 2) errors.push(page.file + ': Organization sameAs must list at least two profiles');
            if (!software.author || software.author['@id'] !== organization['@id']) errors.push(page.file + ': SoftwareApplication author must reference the Organization');
          }
          homeSchemas.push({ file: page.file, softwareVersion: software.softwareVersion, dateModified: software.dateModified });
        }
        if (!faq) errors.push(page.file + ': FAQPage schema is missing');
        else checkFaq(page, source, faq);
      }
    }

    const main = rawMain.replace(/<(h1|p)\b[^>]*class="yomi-hero__title[^"]*"[^>]*>[\s\S]*?<\/\1>/g, '');
    const list = structures.get(page.family) || [];
    list.push({ file: page.file, structure: structureOf(main) });
    structures.set(page.family, list);
    continue;
  }

  if (source.includes('data-t lang=')) errors.push(page.file + ': content must not use client-side language swapping');
  const schemaMatch = source.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!schemaMatch) {
    errors.push(page.file + ': JSON-LD block is missing');
  } else {
    try {
      const graph = JSON.parse(schemaMatch[1])['@graph'] || [];
      const article = graph.find((entry) => entry['@type'] === 'TechArticle');
      const breadcrumb = graph.find((entry) => entry['@type'] === 'BreadcrumbList');
      const faq = graph.find((entry) => entry['@type'] === 'FAQPage');
      const howTo = graph.find((entry) => entry['@type'] === 'HowTo');
      if (!article) {
        errors.push(page.file + ': TechArticle schema is missing');
      } else {
        if (article['@id'] !== page.canonical + '#article') errors.push(page.file + ': TechArticle @id must be ' + page.canonical + '#article');
        if (article.inLanguage !== page.lang) errors.push(page.file + ': TechArticle inLanguage must be ' + page.lang);
        if (article.mainEntityOfPage !== page.canonical) errors.push(page.file + ': TechArticle mainEntityOfPage must equal the canonical URL');
        if (!/^\d{4}-\d{2}-\d{2}$/.test(article.dateModified || '')) {
          errors.push(page.file + ': TechArticle dateModified must be YYYY-MM-DD');
        } else if (sitemapDates.get(page.canonical) !== article.dateModified) {
          errors.push(page.file + ': sitemap lastmod must match TechArticle dateModified (' + article.dateModified + ')');
        }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(article.datePublished || '')) errors.push(page.file + ': TechArticle datePublished must be YYYY-MM-DD');
      }
      if (!breadcrumb) {
        errors.push(page.file + ': BreadcrumbList schema is missing');
      } else {
        const items = breadcrumb.itemListElement || [];
        const last = items[items.length - 1];
        if (!last || last.item !== page.canonical) errors.push(page.file + ': BreadcrumbList must end at the canonical URL');
      }
      if (page.hasFaq) {
        if (!faq) errors.push(page.file + ': FAQPage schema is missing');
        else checkFaq(page, source, faq);
      } else {
        if (faq) errors.push(page.file + ': FAQPage schema must be omitted when the page has no visible FAQ');
        if (source.includes('id="faq"')) errors.push(page.file + ': pages without FAQPage must not include a FAQ section');
      }
      if (page.hasHowTo) {
        if (!howTo) {
          errors.push(page.file + ': HowTo schema is missing');
        } else {
          if (howTo.inLanguage !== page.lang) errors.push(page.file + ': HowTo inLanguage must be ' + page.lang);
          const setup = source.match(/<section id="setup"[\s\S]*?<\/section>/)?.[0] || '';
          const cardTitles = Array.from(setup.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)).map((match) => htmlText(match[1]));
          const cardBodies = Array.from(setup.matchAll(/<p class="text-sub leading-\[1\.8\]">([\s\S]*?)<\/p>/g)).map((match) => htmlText(match[1]));
          const steps = howTo.step || [];
          const stepNames = steps.map((step) => htmlText(String(step.name || '')));
          const stepTexts = steps.map((step) => htmlText(String(step.text || '')));
          if (JSON.stringify(stepNames) !== JSON.stringify(cardTitles)) errors.push(page.file + ': HowTo step names must match the visible setup cards');
          if (JSON.stringify(stepTexts) !== JSON.stringify(cardBodies)) errors.push(page.file + ': HowTo step text must match the visible setup cards');
        }
      } else if (howTo) {
        errors.push(page.file + ': unexpected HowTo schema on a page without setup steps');
      }
    } catch (error) {
      errors.push(page.file + ': JSON-LD is not valid JSON (' + error.message + ')');
    }
  }
  const list = structures.get(page.family) || [];
  list.push({ file: page.file, structure: structureOf(rawMain) });
  structures.set(page.family, list);
}

for (const [family, list] of structures) {
  if (list.length < 2) continue;
  const first = JSON.stringify(list[0].structure);
  for (let index = 1; index < list.length; index += 1) {
    if (JSON.stringify(list[index].structure) !== first) {
      errors.push(list[index].file + ' and ' + list[0].file + ': localized structures in ' + family + ' have drifted');
    }
  }
}

if (new Set(visibleVersions).size > 1) errors.push('visible version labels disagree across pages: ' + Array.from(new Set(visibleVersions)).join(', '));
if (homeSchemas.length === 2) {
  if (homeSchemas[0].softwareVersion !== homeSchemas[1].softwareVersion) {
    errors.push('localized home pages disagree on softwareVersion');
  }
  if (homeSchemas[0].dateModified !== homeSchemas[1].dateModified) {
    errors.push('localized home pages disagree on dateModified');
  }
  for (const item of homeSchemas) {
    if (visibleVersions.length && !visibleVersions.includes(item.softwareVersion)) {
      errors.push(item.file + ': schema softwareVersion has no matching visible version label');
    }
  }
}

for (const fontFile of ['assets/fonts/fraunces.woff2', 'assets/fonts/zen-kaku-regular.woff2', 'assets/fonts/zen-kaku-bold.woff2', 'assets/fonts/noto-sans-tc.woff2']) {
  const fontPath = path.join(root, fontFile);
  if (!fs.existsSync(fontPath)) errors.push(fontFile + ': self-hosted font file is missing');
  else if (fs.statSync(fontPath).size < 10000) errors.push(fontFile + ': font subset is unexpectedly small');
}
const fontsCss = fs.readFileSync(path.join(root, 'assets/fonts.css'), 'utf8');
if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(fontsCss)) errors.push('assets/fonts.css: third-party font hosts are not allowed');
if (!fontsCss.includes('font-size-adjust')) errors.push('assets/fonts.css: font-size-adjust metric override is missing');
if (!fontsCss.includes('--font-mono:') || !fontsCss.includes('ui-monospace')) errors.push('assets/fonts.css: mono font must use the system stack');
const fontFamilies = Array.from(new Set(Array.from(fontsCss.matchAll(/font-family:\s*'([^']+)'/g)).map((match) => match[1])));
const allowedFamilies = ['Fraunces', 'Zen Kaku Gothic New', 'Noto Sans TC'];
for (const family of fontFamilies) {
  if (!allowedFamilies.includes(family)) errors.push('assets/fonts.css: unexpected font family ' + family);
}
for (const sharedFile of ['index.html', 'brand/index.html']) {
  const shared = fs.readFileSync(path.join(root, sharedFile), 'utf8');
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(shared)) errors.push(sharedFile + ': third-party font hosts are not allowed');
  if (!shared.includes('/assets/fonts.css')) errors.push(sharedFile + ': self-hosted font stylesheet missing');
  if (!shared.includes('/assets/fonts/fraunces.woff2')) errors.push(sharedFile + ': Fraunces preload missing');
  if (sharedFile === 'index.html' && shared.includes('"codeRepository"')) {
    errors.push(sharedFile + ': SoftwareApplication must not use codeRepository (use sameAs)');
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Yomi architecture audit passed (' + pages.length + ' pages)');
