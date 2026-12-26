#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = path.resolve(import.meta.dirname, '..');
const sourceFile = path.join(root, 'scripts/sources/yomi-home.html');
const targets = {
  en: path.join(root, 'yomi/index.html'),
  zh: path.join(root, 'yomi/zh-tw/index.html'),
};
const check = process.argv.includes('--check');
const zhCanonical = 'https://rikaidev.github.io/yomi/zh-tw/';
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

function normalizeShell(source) {
  return source
    .replace(/<!-- YOMI_SHELL:HEADER:START -->[\s\S]*?<!-- YOMI_SHELL:HEADER:END -->/, '{{HEADER}}')
    .replace(/<!-- YOMI_SHELL:FOOTER:START -->[\s\S]*?<!-- YOMI_SHELL:FOOTER:END -->/, '{{FOOTER}}')
    .replace(/  <!-- YOMI_PREPAINT:START -->[\s\S]*?  <!-- YOMI_PREPAINT:END -->/, '{{PREPAINT}}');
}

function replaceOrFail(source, search, replacement, label) {
  if (!source.includes(search)) {
    throw new Error(`yomi-home source is missing expected ${label}`);
  }
  return source.replace(search, replacement);
}

function decodeEntities(text) {
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

function htmlText(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
}

function visibleFaq(source, lang) {
  const section = source.match(/<section id="faq"[\s\S]*?<\/section>/)?.[0];
  if (!section) throw new Error('yomi-home source is missing the FAQ section');
  const questions = Array.from(section.matchAll(new RegExp(`<h3[^>]*data-t lang="${lang}"[^>]*>([\\s\\S]*?)</h3>`, 'g'))).map((match) => htmlText(match[1]));
  const answers = Array.from(section.matchAll(new RegExp(`<p[^>]*data-t lang="${lang}"[^>]*>([\\s\\S]*?)</p>`, 'g'))).map((match) => htmlText(match[1]));
  if (!questions.length || questions.length !== answers.length) {
    throw new Error(`yomi-home source FAQ block is incomplete for ${lang}`);
  }
  return questions.map((question, index) => ({ question, answer: answers[index] }));
}

function schemaForLocale(source, englishSchema) {
  const englishSoftware = englishSchema['@graph'].find((entry) => entry['@type'] === 'SoftwareApplication');
  const organization = englishSchema['@graph'].find((entry) => entry['@type'] === 'Organization');
  const description = source.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const name = source.match(/<meta property="og:title" content="([^"]+)"/)?.[1];
  if (!englishSoftware || !organization || !description || !name) {
    throw new Error('yomi-home source is missing schema inputs');
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${zhCanonical}#software`,
        name,
        alternateName: ['Yomi', '読み', '@rikaidev/yomi', '個人 LINE MCP server'],
        applicationCategory: englishSoftware.applicationCategory,
        applicationSubCategory: englishSoftware.applicationSubCategory,
        operatingSystem: englishSoftware.operatingSystem,
        softwareVersion: englishSoftware.softwareVersion,
        dateModified: englishSoftware.dateModified,
        inLanguage: 'zh-Hant-TW',
        description,
        url: zhCanonical,
        downloadUrl: englishSoftware.downloadUrl,
        installUrl: englishSoftware.installUrl,
        codeRepository: englishSoftware.codeRepository,
        releaseNotes: englishSoftware.releaseNotes,
        license: englishSoftware.license,
        isAccessibleForFree: englishSoftware.isAccessibleForFree,
        featureList: [
          '讀取未讀的 LINE 訊息',
          '回覆並傳送加密圖片',
          '在本機搜尋訊息',
          '整理各對話中需要你處理的事',
          '在裝置上解密 LINE Letter Sealing',
          '以 Claude Desktop MCPB 擴充套件安裝',
        ],
        author: englishSoftware.author,
        offers: englishSoftware.offers,
        sameAs: englishSoftware.sameAs,
        screenshot: englishSoftware.screenshot,
        softwareRequirements: '需要 Claude Desktop 或其他 MCP client；npm 路徑需要 Node.js 22.13 以上（不含 23.0–23.3）。',
      },
      {
        '@type': 'FAQPage',
        '@id': `${zhCanonical}#faq`,
        inLanguage: 'zh-Hant-TW',
        mainEntity: visibleFaq(source, 'zh').map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
      organization,
    ],
  };
}

function selectLanguage(html, lang) {
  const tokens = html.match(/<[^>]*>|[^<]+/g) || [];
  let output = '';
  let skippingTag = null;
  let skipDepth = 0;
  for (const token of tokens) {
    if (skippingTag) {
      if (token.startsWith('</')) {
        const name = token.match(/^<\/\s*([a-zA-Z0-9-]+)/)?.[1]?.toLowerCase();
        if (name === skippingTag) {
          skipDepth -= 1;
          if (skipDepth === 0) skippingTag = null;
        }
      } else if (token.startsWith('<')) {
        const name = token.match(/^<\s*([a-zA-Z0-9-]+)/)?.[1]?.toLowerCase();
        if (name === skippingTag && !token.endsWith('/>') && !VOID_TAGS.has(name)) skipDepth += 1;
      }
      continue;
    }
    if (token.startsWith('<') && !token.startsWith('</') && !token.startsWith('<!')) {
      const name = token.match(/^<\s*([a-zA-Z0-9-]+)/)?.[1]?.toLowerCase();
      const dataLang = token.match(/\sdata-t(?=\s|>)[^>]*\slang="(en|zh)"/)?.[1];
      if (dataLang && dataLang !== lang) {
        if (!token.endsWith('/>') && !VOID_TAGS.has(name)) {
          skippingTag = name;
          skipDepth = 1;
        }
        continue;
      }
      if (dataLang === lang) {
        output += token.replace(/\sdata-t(?=\s|>)/, '').replace(/\slang="(?:en|zh)"/, '');
        continue;
      }
    }
    output += token;
  }
  return output;
}

function localizeHead(html) {
  let next = html;
  next = replaceOrFail(next, '<html lang="en" data-page-language-mode="route" data-locale="en" data-locale-autodetect data-locale-alternate="/yomi/zh-tw/">', '<html lang="zh-Hant-TW" data-page-language-mode="route" data-locale="zh-Hant-TW" data-locale-alternate="/yomi/" data-lang="zh">', 'route language attributes');
  next = replaceOrFail(next, '<title>LINE MCP Server for Personal Chats — Yomi by RikaiDev</title>', '<title>個人 LINE MCP Server — Yomi by RikaiDev</title>', 'title');
  next = replaceOrFail(next, 'content="Yomi is the open-source personal LINE MCP server for Claude and local AI agents. Read, reply, send images, and search existing LINE conversations with local E2EE decryption."', 'content="Yomi 是開源的個人 LINE MCP server，讓 Claude 與本機 AI agent 讀取、回覆、傳圖並搜尋既有 LINE 對話，E2EE 全程在本機解密。"', 'meta description');
  next = replaceOrFail(next, '<link rel="canonical" href="https://rikaidev.github.io/yomi/">', `<link rel="canonical" href="${zhCanonical}">`, 'canonical link');
  next = replaceOrFail(next, '<meta property="og:title" content="Yomi — the personal LINE MCP server">', '<meta property="og:title" content="Yomi — 個人 LINE MCP server">', 'og:title');
  next = replaceOrFail(next, '<meta property="og:locale" content="en_US">', '<meta property="og:locale" content="zh_TW">', 'og:locale');
  next = replaceOrFail(next, '<meta property="og:description" content="Connect Claude or another local AI agent to your personal LINE chats. Read, reply, send images, and search conversations locally.">', '<meta property="og:description" content="把 Claude 或其他本機 AI agent 接上你的個人 LINE，讀取、回覆、傳圖並在本機搜尋對話。">', 'og:description');
  next = replaceOrFail(next, '<meta property="og:url" content="https://rikaidev.github.io/yomi/">', `<meta property="og:url" content="${zhCanonical}">`, 'og:url');
  next = replaceOrFail(next, '<meta name="twitter:title" content="Yomi — the personal LINE MCP server">', '<meta name="twitter:title" content="Yomi — 個人 LINE MCP server">', 'twitter:title');
  next = replaceOrFail(next, '<meta name="twitter:description" content="One-file Claude Desktop install. Read, reply, send images, and search your own LINE from an AI agent. Open source and local-first.">', '<meta name="twitter:description" content="一個檔案安裝到 Claude Desktop，讓 AI agent 讀取、回覆、傳圖並搜尋你的個人 LINE。開源且 local-first。">', 'twitter:description');
  next = replaceOrFail(next, '<meta property="og:image" content="https://rikaidev.github.io/assets/og-yomi.png">', '<meta property="og:image" content="https://rikaidev.github.io/assets/og-yomi-zh.png">', 'og:image');
  next = replaceOrFail(next, '<meta property="og:image:alt" content="Yomi — the personal LINE MCP server">', '<meta property="og:image:alt" content="Yomi — 個人 LINE MCP server">', 'og:image:alt');
  next = replaceOrFail(next, '<meta name="twitter:image" content="https://rikaidev.github.io/assets/og-yomi.png">', '<meta name="twitter:image" content="https://rikaidev.github.io/assets/og-yomi-zh.png">', 'twitter:image');
  next = replaceOrFail(next, '<meta name="twitter:image:alt" content="Yomi — the personal LINE MCP server">', '<meta name="twitter:image:alt" content="Yomi — 個人 LINE MCP server">', 'twitter:image:alt');
  next = replaceOrFail(next, '  <link rel="preload" href="/assets/fonts/zen-kaku-regular.woff2" as="font" type="font/woff2" crossorigin>', '  <link rel="preload" href="/assets/fonts/noto-sans-tc.woff2" as="font" type="font/woff2" crossorigin>', 'zh font preload');
  return next;
}

const bilingual = fs.readFileSync(sourceFile, 'utf8');
const schemaPattern = /<script id="yomi-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/;
const schemaMatch = bilingual.match(schemaPattern);
if (!schemaMatch) throw new Error('yomi-home source is missing the yomi-schema block');
const englishSchema = JSON.parse(schemaMatch[1]);

const rendered = {};
rendered.en = selectLanguage(bilingual, 'en');

let zhSource = localizeHead(bilingual);
const zhSchema = schemaForLocale(zhSource, englishSchema);
const zhSchemaBlock = `<script id="yomi-schema" type="application/ld+json">\n${JSON.stringify(zhSchema, null, 2).replace(/^/gm, '  ')}\n  </script>`;
zhSource = zhSource.replace(schemaPattern, () => zhSchemaBlock);
rendered.zh = selectLanguage(zhSource, 'zh');

for (const [lang, result] of Object.entries(rendered)) {
  if (result.includes('data-t')) throw new Error(`rendered ${lang} page still contains data-t markup`);
}

if (check) {
  let stale = false;
  for (const [lang, target] of Object.entries(targets)) {
    if (!fs.existsSync(target)) {
      console.error(`${path.relative(root, target)} is missing`);
      stale = true;
      continue;
    }
    const actual = fs.readFileSync(target, 'utf8');
    if (normalizeShell(actual) !== normalizeShell(rendered[lang])) {
      console.error(`${path.relative(root, target)} is stale; run scripts/sync-yomi-home-locale.mjs`);
      stale = true;
    }
  }
  if (stale) process.exit(1);
} else {
  for (const [lang, target] of Object.entries(targets)) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, rendered[lang]);
    console.log(`updated ${path.relative(root, target)}`);
  }
}
