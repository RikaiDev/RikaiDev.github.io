#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = path.resolve(import.meta.dirname, '..');
const pages = [
  { file: 'yomi/index.html', lang: 'en', canonical: 'https://rikaidev.github.io/yomi/', guide: false, family: 'home' },
  { file: 'yomi/zh-tw/index.html', lang: 'zh-Hant-TW', canonical: 'https://rikaidev.github.io/yomi/zh-tw/', guide: false, family: 'home' },
  { file: 'yomi/line-mcp/index.html', lang: 'en', canonical: 'https://rikaidev.github.io/yomi/line-mcp/', guide: true },
  { file: 'yomi/zh-tw/line-mcp/index.html', lang: 'zh-Hant-TW', canonical: 'https://rikaidev.github.io/yomi/zh-tw/line-mcp/', guide: true },
];

const errors = [];
const guideStructures = [];
const homeStructures = [];
const homeSchemas = [];
const count = (source, text) => source.split(text).length - 1;
const requireText = (source, text, file, message) => {
  if (!source.includes(text)) errors.push(`${file}: ${message}`);
};
const expectedLanguage = (page) => (page.lang === 'en' ? 'en' : 'zh-Hant-TW');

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
  if (page.guide) {
    return {
      questions: Array.from(section.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)).map((match) => htmlText(match[1])),
      answers: Array.from(section.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)).map((match) => htmlText(match[1])),
    };
  }
  const lang = page.lang === 'en' ? 'en' : 'zh';
  return {
    questions: Array.from(section.matchAll(new RegExp(`<h3[^>]*data-t lang="${lang}"[^>]*>([\\s\\S]*?)</h3>`, 'g'))).map((match) => htmlText(match[1])),
    answers: Array.from(section.matchAll(new RegExp(`<p[^>]*data-t lang="${lang}"[^>]*>([\\s\\S]*?)</p>`, 'g'))).map((match) => htmlText(match[1])),
  };
}

function checkFaq(page, source, faq) {
  const language = expectedLanguage(page);
  if (faq.inLanguage !== language) errors.push(`${page.file}: FAQPage inLanguage must be ${language}`);
  if (faq['@id'] !== `${page.canonical}#faq`) errors.push(`${page.file}: FAQPage @id must be ${page.canonical}#faq`);
  const visible = visibleFaq(source, page);
  if (!visible) {
    errors.push(`${page.file}: visible FAQ section is missing`);
    return;
  }
  const schemaQuestions = (faq.mainEntity || []).map((item) => htmlText(String(item.name || '')));
  const schemaAnswers = (faq.mainEntity || []).map((item) => htmlText(String(item.acceptedAnswer?.text || '')));
  if (JSON.stringify(schemaQuestions) !== JSON.stringify(visible.questions)) {
    errors.push(`${page.file}: FAQPage questions must match the visible FAQ`);
  }
  if (JSON.stringify(schemaAnswers) !== JSON.stringify(visible.answers)) {
    errors.push(`${page.file}: FAQPage answers must match the visible FAQ`);
  }
}

function structureOf(main) {
  return Array.from(main.matchAll(/<(\/)?([a-z0-9-]+)([^>]*)>/gi)).map(function (match) {
    const attrs = match[3];
    const id = attrs.match(/\sid="([^"]+)"/)?.[1] || '';
    const classes = attrs.match(/\sclass="([^"]+)"/)?.[1] || '';
    return `${match[1] ? '/' : ''}${match[2].toLowerCase()}#${id}.${classes}`;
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
  requireText(source, `<html lang="${page.lang}" data-page-language-mode="route" data-locale="${page.lang === 'en' ? 'en' : 'zh-Hant-TW'}"`, page.file, `expected route language mode for ${page.lang}`);
  requireText(source, `<link rel="canonical" href="${page.canonical}">`, page.file, 'canonical URL is missing or wrong');
  requireText(source, '<!-- YOMI_SHELL:HEADER:START -->', page.file, 'generated header marker missing');
  requireText(source, '<!-- YOMI_SHELL:FOOTER:START -->', page.file, 'generated footer marker missing');
  requireText(source, 'data-mobile-nav', page.file, 'mobile navigation contract missing');
  requireText(source, 'id="yomi-mobile-menu"', page.file, 'standard mobile menu id missing');
  requireText(source, '/assets/ui.js', page.file, 'shared UI runtime missing');
  requireText(source, '/assets/theme-init.js', page.file, 'shared pre-paint preference bootstrap missing');
  requireText(source, '/assets/locale-router.js', page.file, 'shared locale router missing');
  requireText(source, 'data-locale-alternate=', page.file, 'locale alternate route missing');
  if (page.lang === 'en') requireText(source, 'data-locale-autodetect', page.file, 'English entry must auto-detect locale');
  requireText(source, '/assets/yomi-release.js', page.file, 'live release metadata runtime missing');
  requireText(source, 'hreflang="en"', page.file, 'English hreflang missing');
  requireText(source, 'hreflang="zh-Hant-TW"', page.file, 'Traditional Chinese hreflang missing');
  requireText(source, 'hreflang="x-default"', page.file, 'x-default hreflang missing');
  requireText(source, 'data-language-href=', page.file, 'route-based language switch missing');
  requireText(source, '<meta name="color-scheme" content="light dark">', page.file, 'color-scheme meta missing');
  if (count(source, '<header ') !== 1) errors.push(`${page.file}: expected exactly one header`);
  if (count(source, '<footer ') !== 1) errors.push(`${page.file}: expected exactly one footer`);

  const ogImage = source.match(/<meta property="og:image" content="([^"]+)"/)?.[1] || '';
  if (!ogImage.endsWith('.png')) errors.push(`${page.file}: og:image must point to a raster PNG`);

  const h1s = source.match(/<h1\b[^>]*>/g) || [];
  if (h1s.length !== 1) errors.push(`${page.file}: expected exactly one h1, found ${h1s.length}`);
  if (!sitemapDates.has(page.canonical)) errors.push(`${page.file}: canonical URL is missing from sitemap.xml`);

  if (page.guide) {
    if (source.includes('data-t lang=')) errors.push(`${page.file}: guide content must not use client-side language swapping`);
    const schemaMatch = source.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!schemaMatch) {
      errors.push(`${page.file}: JSON-LD block is missing`);
    } else {
      try {
        const graph = JSON.parse(schemaMatch[1])['@graph'] || [];
        const article = graph.find((entry) => entry['@type'] === 'TechArticle');
        const faq = graph.find((entry) => entry['@type'] === 'FAQPage');
        const language = expectedLanguage(page);
        if (!article) {
          errors.push(`${page.file}: TechArticle schema is missing`);
        } else {
          if (article.inLanguage !== language) errors.push(`${page.file}: TechArticle inLanguage must be ${language}`);
          if (!/^\d{4}-\d{2}-\d{2}$/.test(article.dateModified || '')) {
            errors.push(`${page.file}: TechArticle dateModified must be YYYY-MM-DD`);
          } else if (sitemapDates.get(page.canonical) !== article.dateModified) {
            errors.push(`${page.file}: sitemap lastmod must match TechArticle dateModified (${article.dateModified})`);
          }
        }
        if (!faq) errors.push(`${page.file}: FAQPage schema is missing`);
        else checkFaq(page, source, faq);
      } catch (error) {
        errors.push(`${page.file}: JSON-LD is not valid JSON (${error.message})`);
      }
    }
    const main = source.match(/<main>([\s\S]*?)<\/main>/)?.[1] || '';
    guideStructures.push({ file: page.file, structure: structureOf(main) });
  } else if (page.family === 'home') {
    const langCode = page.lang === 'en' ? 'en' : 'zh';
    if (h1s.length === 1 && !new RegExp(`<h1\\b[^>]*data-t lang="${langCode}"`).test(h1s[0])) {
      errors.push(`${page.file}: h1 must be the visible ${langCode} heading`);
    }
    if (!source.includes('rk-marquee-toggle')) errors.push(`${page.file}: marquee pause control is missing`);

    const schemaMatch = source.match(/<script id="yomi-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!schemaMatch) {
      errors.push(`${page.file}: yomi-schema JSON-LD block is missing`);
    } else {
      let graph = null;
      try {
        graph = JSON.parse(schemaMatch[1])['@graph'] || [];
      } catch (error) {
        errors.push(`${page.file}: yomi-schema is not valid JSON (${error.message})`);
      }
      if (graph) {
        const software = graph.find((entry) => entry['@type'] === 'SoftwareApplication');
        const faq = graph.find((entry) => entry['@type'] === 'FAQPage');
        if (!software) {
          errors.push(`${page.file}: SoftwareApplication schema is missing`);
        } else {
          const versions = Array.from(source.matchAll(/data-yomi-version>([^<]+)</g)).map((match) => match[1]);
          if (!versions.length || versions.some((version) => version !== software.softwareVersion)) {
            errors.push(`${page.file}: visible version labels must match schema softwareVersion`);
          }
          if (software.url !== page.canonical) errors.push(`${page.file}: schema url must equal the canonical URL`);
          if (software['@id'] !== `${page.canonical}#software`) errors.push(`${page.file}: schema @id must be ${page.canonical}#software`);
          if (software.inLanguage !== expectedLanguage(page)) errors.push(`${page.file}: schema inLanguage must be ${expectedLanguage(page)}`);
          if (!/^\d{4}-\d{2}-\d{2}$/.test(software.dateModified || '')) {
            errors.push(`${page.file}: schema dateModified must be YYYY-MM-DD`);
          } else if (sitemapDates.get(page.canonical) !== software.dateModified) {
            errors.push(`${page.file}: sitemap lastmod must match schema dateModified (${software.dateModified})`);
          }
          homeSchemas.push({ file: page.file, softwareVersion: software.softwareVersion, dateModified: software.dateModified });
        }
        if (!faq) errors.push(`${page.file}: FAQPage schema is missing`);
        else checkFaq(page, source, faq);
      }
    }

    const rawMain = source.match(/<main>([\s\S]*?)<\/main>/)?.[1] || '';
    const main = rawMain.replace(/<(h1|p)\b[^>]*class="yomi-hero__title[^"]*"[^>]*>[\s\S]*?<\/\1>/g, '');
    homeStructures.push({ file: page.file, structure: structureOf(main) });
  }
}

if (guideStructures.length === 2 && JSON.stringify(guideStructures[0].structure) !== JSON.stringify(guideStructures[1].structure)) {
  errors.push(`${guideStructures[0].file} and ${guideStructures[1].file}: localized guide structures have drifted`);
}
if (homeStructures.length === 2 && JSON.stringify(homeStructures[0].structure) !== JSON.stringify(homeStructures[1].structure)) {
  errors.push(`${homeStructures[0].file} and ${homeStructures[1].file}: localized home structures have drifted`);
}
if (homeSchemas.length === 2) {
  if (homeSchemas[0].softwareVersion !== homeSchemas[1].softwareVersion) {
    errors.push('localized home pages disagree on softwareVersion');
  }
  if (homeSchemas[0].dateModified !== homeSchemas[1].dateModified) {
    errors.push('localized home pages disagree on dateModified');
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Yomi architecture audit passed (${pages.length} pages)`);
