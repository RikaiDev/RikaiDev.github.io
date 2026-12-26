#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = path.resolve(import.meta.dirname, '..');
const sourceFile = path.join(root, 'yomi/index.html');
const targetFile = path.join(root, 'yomi/zh-tw/index.html');
const check = process.argv.includes('--check');
const zhCanonical = 'https://rikaidev.github.io/yomi/zh-tw/';

function normalizeShell(source) {
  return source
    .replace(/<!-- YOMI_SHELL:HEADER:START -->[\s\S]*?<!-- YOMI_SHELL:HEADER:END -->/, '{{HEADER}}')
    .replace(/<!-- YOMI_SHELL:FOOTER:START -->[\s\S]*?<!-- YOMI_SHELL:FOOTER:END -->/, '{{FOOTER}}');
}

function shellFrom(source, name) {
  return source.match(new RegExp(`<!-- YOMI_SHELL:${name}:START -->[\\s\\S]*?<!-- YOMI_SHELL:${name}:END -->`))?.[0] || '';
}

function replaceOrFail(source, search, replacement, label) {
  if (!source.includes(search)) {
    throw new Error(`yomi/index.html is missing expected ${label}`);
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
  if (!section) throw new Error('yomi/index.html is missing the FAQ section');
  const questions = Array.from(section.matchAll(new RegExp(`<h3[^>]*data-t lang="${lang}"[^>]*>([\\s\\S]*?)</h3>`, 'g'))).map((match) => htmlText(match[1]));
  const answers = Array.from(section.matchAll(new RegExp(`<p[^>]*data-t lang="${lang}"[^>]*>([\\s\\S]*?)</p>`, 'g'))).map((match) => htmlText(match[1]));
  if (!questions.length || questions.length !== answers.length) {
    throw new Error(`yomi/index.html FAQ block is incomplete for ${lang}`);
  }
  return questions.map((question, index) => ({ question, answer: answers[index] }));
}

function schemaForLocale(source, englishSchema) {
  const englishSoftware = englishSchema['@graph'].find((entry) => entry['@type'] === 'SoftwareApplication');
  const description = source.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const name = source.match(/<meta property="og:title" content="([^"]+)"/)?.[1];
  if (!englishSoftware || !description || !name) {
    throw new Error('yomi/index.html is missing schema inputs');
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
    ],
  };
}

const english = fs.readFileSync(sourceFile, 'utf8');
let expected = english;

expected = replaceOrFail(
  expected,
  '<html lang="en" data-page-language-mode="route" data-locale="en" data-locale-autodetect data-locale-alternate="/yomi/zh-tw/">',
  '<html lang="zh-Hant-TW" data-page-language-mode="route" data-locale="zh-Hant-TW" data-locale-alternate="/yomi/" data-lang="zh">',
  'route language attributes',
);
expected = replaceOrFail(
  expected,
  '<title>LINE MCP Server for Personal Chats — Yomi by RikaiDev</title>',
  '<title>個人 LINE MCP Server — Yomi by RikaiDev</title>',
  'title',
);
expected = replaceOrFail(
  expected,
  'content="Yomi is the open-source personal LINE MCP server for Claude and local AI agents. Read, reply, send images, and search existing LINE conversations with local E2EE decryption."',
  'content="Yomi 是開源的個人 LINE MCP server，讓 Claude 與本機 AI agent 讀取、回覆、傳圖並搜尋既有 LINE 對話，E2EE 全程在本機解密。"',
  'meta description',
);
expected = replaceOrFail(
  expected,
  '<link rel="canonical" href="https://rikaidev.github.io/yomi/">',
  `<link rel="canonical" href="${zhCanonical}">`,
  'canonical link',
);
expected = replaceOrFail(
  expected,
  '<meta property="og:title" content="Yomi — the personal LINE MCP server">',
  '<meta property="og:title" content="Yomi — 個人 LINE MCP server">',
  'og:title',
);
expected = replaceOrFail(
  expected,
  '<meta property="og:locale" content="en_US">',
  '<meta property="og:locale" content="zh_TW">',
  'og:locale',
);
expected = replaceOrFail(
  expected,
  '<meta property="og:description" content="Connect Claude or another local AI agent to your personal LINE chats. Read, reply, send images, and search conversations locally.">',
  '<meta property="og:description" content="把 Claude 或其他本機 AI agent 接上你的個人 LINE，讀取、回覆、傳圖並在本機搜尋對話。">',
  'og:description',
);
expected = replaceOrFail(
  expected,
  '<meta property="og:url" content="https://rikaidev.github.io/yomi/">',
  `<meta property="og:url" content="${zhCanonical}">`,
  'og:url',
);
expected = replaceOrFail(
  expected,
  '<meta name="twitter:title" content="Yomi — the personal LINE MCP server">',
  '<meta name="twitter:title" content="Yomi — 個人 LINE MCP server">',
  'twitter:title',
);
expected = replaceOrFail(
  expected,
  '<meta name="twitter:description" content="One-file Claude Desktop install. Read, reply, send images, and search your own LINE from an AI agent. Open source and local-first.">',
  '<meta name="twitter:description" content="一個檔案安裝到 Claude Desktop，讓 AI agent 讀取、回覆、傳圖並搜尋你的個人 LINE。開源且 local-first。">',
  'twitter:description',
);

expected = replaceOrFail(
  expected,
  '<meta property="og:image" content="https://rikaidev.github.io/assets/og-yomi.png">',
  '<meta property="og:image" content="https://rikaidev.github.io/assets/og-yomi-zh.png">',
  'og:image',
);
expected = replaceOrFail(
  expected,
  '<meta property="og:image:alt" content="Yomi — the personal LINE MCP server">',
  '<meta property="og:image:alt" content="Yomi — 個人 LINE MCP server">',
  'og:image:alt',
);
expected = replaceOrFail(
  expected,
  '<meta name="twitter:image" content="https://rikaidev.github.io/assets/og-yomi.png">',
  '<meta name="twitter:image" content="https://rikaidev.github.io/assets/og-yomi-zh.png">',
  'twitter:image',
);
expected = replaceOrFail(
  expected,
  '<meta name="twitter:image:alt" content="Yomi — the personal LINE MCP server">',
  '<meta name="twitter:image:alt" content="Yomi — 個人 LINE MCP server">',
  'twitter:image:alt',
);

// The page-language hero stays the only h1; the alternate language is a paragraph.
const heroTitlePattern = /<h1 class="(yomi-hero__title yomi-hero__title--en[^"]*)" data-t lang="en">([\s\S]*?)<\/h1>\s*<p class="(yomi-hero__title yomi-hero__title--zh[^"]*)" data-t lang="zh">([\s\S]*?)<\/p>/;
if (!heroTitlePattern.test(expected)) {
  throw new Error('yomi/index.html is missing the expected hero title pair');
}
expected = expected.replace(
  heroTitlePattern,
  '<p class="$1" data-t lang="en">$2</p>\n        <h1 class="$3" data-t lang="zh">$4</h1>',
);

// Rebuild the JSON-LD graph for Traditional Chinese from the English facts and zh FAQ copy.
const schemaPattern = /<script id="yomi-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/;
const schemaMatch = english.match(schemaPattern);
if (!schemaMatch) throw new Error('yomi/index.html is missing the yomi-schema block');
const englishSchema = JSON.parse(schemaMatch[1]);
const zhSchema = schemaForLocale(expected, englishSchema);
const zhSchemaBlock = `<script id="yomi-schema" type="application/ld+json">\n${JSON.stringify(zhSchema, null, 2).replace(/^/gm, '  ')}\n  </script>`;
expected = expected.replace(schemaPattern, () => zhSchemaBlock);

if (check) {
  if (!fs.existsSync(targetFile)) {
    console.error('yomi/zh-tw/index.html is missing');
    process.exit(1);
  }
  const actual = fs.readFileSync(targetFile, 'utf8');
  if (normalizeShell(actual) !== normalizeShell(expected)) {
    console.error('yomi/zh-tw/index.html is stale; regenerate the localized home page');
    process.exit(1);
  }
} else {
  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  const header = shellFrom(english, 'HEADER');
  const footer = shellFrom(english, 'FOOTER');
  expected = expected.replace(shellFrom(expected, 'HEADER'), header).replace(shellFrom(expected, 'FOOTER'), footer);
  fs.writeFileSync(targetFile, expected);
  console.log('updated yomi/zh-tw/index.html');
}
