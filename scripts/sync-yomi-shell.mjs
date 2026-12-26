#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = path.resolve(import.meta.dirname, '..');
const check = process.argv.includes('--check');
const localeRouterCode = fs.readFileSync(path.join(root, 'assets/locale-router.js'), 'utf8').trim();
const themeInitCode = fs.readFileSync(path.join(root, 'assets/theme-init.js'), 'utf8').trim();
const prePaint = `  <!-- YOMI_PREPAINT:START -->
  <script>
${localeRouterCode}
  </script>
  <script>
${themeInitCode}
  </script>
  <!-- YOMI_PREPAINT:END -->`;

const pages = [
  { file: 'yomi/index.html', locale: 'en', page: 'home', languageHref: '/yomi/zh-tw/', languageLabel: '繁中' },
  { file: 'yomi/zh-tw/index.html', locale: 'zh-Hant-TW', page: 'home', languageHref: '/yomi/', languageLabel: 'English' },
  { file: 'yomi/line-mcp/index.html', locale: 'en', page: 'guide', languageHref: '/yomi/zh-tw/line-mcp/', languageLabel: '繁中' },
  { file: 'yomi/zh-tw/line-mcp/index.html', locale: 'zh-Hant-TW', page: 'guide', languageHref: '/yomi/line-mcp/', languageLabel: 'English' },
  { file: 'ja/line-mcp/index.html', locale: 'ja', page: 'guide', languageHref: '/yomi/line-mcp/', languageLabel: 'English' },
  { file: 'yomi/install/index.html', locale: 'en', page: 'article', languageHref: '/yomi/zh-tw/install/', languageLabel: '繁中' },
  { file: 'yomi/zh-tw/install/index.html', locale: 'zh-Hant-TW', page: 'article', languageHref: '/yomi/install/', languageLabel: 'English' },
  { file: 'yomi/line-bot-mcp-vs-yomi/index.html', locale: 'en', page: 'article', languageHref: '/yomi/zh-tw/line-bot-mcp-vs-yomi/', languageLabel: '繁中' },
  { file: 'yomi/zh-tw/line-bot-mcp-vs-yomi/index.html', locale: 'zh-Hant-TW', page: 'article', languageHref: '/yomi/line-bot-mcp-vs-yomi/', languageLabel: 'English' },
  { file: 'yomi/tools/index.html', locale: 'en', page: 'article', languageHref: '/yomi/zh-tw/tools/', languageLabel: '繁中' },
  { file: 'yomi/zh-tw/tools/index.html', locale: 'zh-Hant-TW', page: 'article', languageHref: '/yomi/tools/', languageLabel: 'English' },
  { file: 'yomi/security/index.html', locale: 'en', page: 'article', languageHref: '/yomi/zh-tw/security/', languageLabel: '繁中' },
  { file: 'yomi/zh-tw/security/index.html', locale: 'zh-Hant-TW', page: 'article', languageHref: '/yomi/security/', languageLabel: 'English' },
  { file: 'yomi/changelog/index.html', locale: 'en', page: 'article', languageHref: '/yomi/zh-tw/changelog/', languageLabel: '繁中' },
  { file: 'yomi/zh-tw/changelog/index.html', locale: 'zh-Hant-TW', page: 'article', languageHref: '/yomi/changelog/', languageLabel: 'English' },
];

const STRINGS = {
  en: {
    homeHref: '/yomi/',
    guideHref: '/yomi/line-mcp/',
    installHref: '/yomi/install/',
    toolsHref: '/yomi/tools/',
    brandHome: 'Yomi home',
    siteControls: 'Site controls',
    displayControls: 'Display controls',
    install: 'Install',
    howShort: 'How it works',
    how: 'How it works',
    faq: 'FAQ',
    guide: 'LINE MCP guide',
    compare: 'Compare',
    compareApproaches: 'Compare approaches',
    productHome: 'Product home',
    menuTitleHome: 'Navigate · 導覽',
    menuTitleGuide: 'Yomi field guide',
    menuNoteHome: 'YOMI · PERSONAL LINE MCP · RIKAIDEV',
    menuNoteGuide: 'PERSONAL LINE · MODEL CONTEXT PROTOCOL',
    open: 'Open navigation menu',
    close: 'Close navigation menu',
    primaryNav: 'Primary navigation',
    mobileNav: 'Mobile navigation',
    tagline: 'Read your LINE — and the context around it.',
    tools: 'Tools',
  },
  zh: {
    homeHref: '/yomi/zh-tw/',
    guideHref: '/yomi/zh-tw/line-mcp/',
    installHref: '/yomi/zh-tw/install/',
    toolsHref: '/yomi/zh-tw/tools/',
    brandHome: 'Yomi 產品首頁',
    siteControls: '網站控制',
    displayControls: '顯示控制',
    install: '安裝',
    howShort: '運作',
    how: '運作方式',
    faq: '問答',
    guide: 'LINE MCP 指南',
    compare: '三種做法',
    compareApproaches: '三種做法',
    productHome: '產品首頁',
    menuTitleHome: 'Navigate · 導覽',
    menuTitleGuide: 'Yomi 使用指南',
    menuNoteHome: 'YOMI · PERSONAL LINE MCP · RIKAIDEV',
    menuNoteGuide: '個人 LINE · MODEL CONTEXT PROTOCOL',
    open: '開啟導覽選單',
    close: '關閉導覽選單',
    primaryNav: '主要導覽',
    mobileNav: '手機導覽',
    tagline: '讀懂你的 LINE，也讀懂脈絡。',
    tools: '工具',
  },
  ja: {
    homeHref: '/yomi/',
    guideHref: '/ja/line-mcp/',
    installHref: '/yomi/install/',
    toolsHref: '/yomi/tools/',
    brandHome: 'Yomi ホーム',
    siteControls: '表示設定',
    displayControls: '表示設定',
    install: 'インストール',
    howShort: '使い方',
    how: '使い方',
    faq: 'FAQ',
    guide: 'LINE MCP ガイド',
    compare: '比較',
    compareApproaches: '比較',
    productHome: '製品ホーム',
    menuTitleHome: 'Navigate · 導覽',
    menuTitleGuide: 'Yomi フィールドガイド',
    menuNoteHome: 'YOMI · PERSONAL LINE MCP · RIKAIDEV',
    menuNoteGuide: 'PERSONAL LINE · MODEL CONTEXT PROTOCOL',
    open: 'ナビゲーションメニューを開く',
    close: 'ナビゲーションメニューを閉じる',
    primaryNav: 'メインナビゲーション',
    mobileNav: 'モバイルナビゲーション',
    tagline: 'LINE を読み、文脈まで理解する。',
    tools: 'ツール',
  },
};

function stringsFor(config) {
  return config.locale === 'ja' ? STRINGS.ja : config.locale.startsWith('zh') ? STRINGS.zh : STRINGS.en;
}

function targetLocale(config) {
  return config.locale === 'en' ? 'zh-Hant-TW' : 'en';
}

function languageLink(config, attrs = '') {
  return `<a href="${config.languageHref}"${attrs}>${config.languageLabel}</a>`;
}

function controls(config, extraClass = '', themeOnly = false) {
  const s = stringsFor(config);
  const groupLabel = themeOnly ? s.displayControls : s.siteControls;
  const className = extraClass ? `rk-controls ${extraClass}` : 'rk-controls';
  if (themeOnly) return `<span class="${className}" role="group" aria-label="${groupLabel}" data-theme-only></span>`;
  return `<span class="${className}" role="group" aria-label="${groupLabel}" data-language-href="${config.languageHref}" data-language-label="${config.languageLabel}" data-language-locale="${targetLocale(config)}"></span>`;
}

function brand(config) {
  const s = stringsFor(config);
  return `<a href="${s.homeHref}" class="rk-shell-brand flex items-center gap-3" aria-label="${s.brandHome}">
      <img src="/logos/yomi.svg" alt="" width="28" height="28">
      <span class="font-mono font-bold text-[14px]">yomi · 読み</span>
    </a>`;
}

function homeNavigation(config) {
  const s = stringsFor(config);
  return `${controls(config)}
      <a href="#install" class="hidden md:inline hover:text-ink transition-colors">${s.install}</a>
      <a href="#how" class="hidden md:inline hover:text-ink transition-colors">${s.howShort}</a>
      <a href="#faq" class="hidden sm:inline hover:text-ink transition-colors">${s.faq}</a>
      <a href="${s.guideHref}" class="rk-wide-nav hover:text-ink transition-colors">${s.guide}</a>`;
}

function guideNavigation(config) {
  const s = stringsFor(config);
  return `${controls(config)}
      <a href="#compare" class="hidden sm:inline hover:text-ink">${s.compare}</a>
      <a href="#install" class="hidden sm:inline hover:text-ink">${s.install}</a>
      <a href="${s.homeHref}" class="rk-wide-nav hover:text-ink">${s.productHome}</a>`;
}

function articleNavigation(config) {
  const s = stringsFor(config);
  return `${controls(config)}
      <a href="${s.guideHref}" class="hidden sm:inline hover:text-ink">${s.guide}</a>
      <a href="${s.installHref}" class="hidden sm:inline hover:text-ink">${s.install}</a>
      <a href="${s.homeHref}" class="rk-wide-nav hover:text-ink">${s.productHome}</a>`;
}

function mobileLinks(config) {
  const s = stringsFor(config);
  const utilities = config.page === 'home'
    ? controls(config, 'rk-mobile-utilities')
    : controls(config, 'rk-mobile-utilities', true);
  if (config.page === 'home') {
    return `${utilities}
      <a href="#install">${s.install}</a>
      <a href="#how">${s.how}</a>
      <a href="#faq">${s.faq}</a>
      <a href="${s.guideHref}">${s.guide}</a>
      <a href="https://github.com/RikaiDev/yomi">GitHub</a>`;
  }
  if (config.page === 'article') {
    return `${utilities}
      <a href="${s.guideHref}">${s.guide}</a>
      <a href="${s.installHref}">${s.install}</a>
      <a href="${s.toolsHref}">${s.tools}</a>
      <a href="${s.homeHref}">${s.productHome}</a>
      ${languageLink(config, ` hreflang="${targetLocale(config)}" data-locale-target="${targetLocale(config)}"`)}
      <a href="https://github.com/RikaiDev/yomi">GitHub</a>`;
  }
  return `${utilities}
      <a href="#compare">${s.compareApproaches}</a>
      <a href="#install">${s.install}</a>
      <a href="${s.homeHref}">${s.productHome}</a>
      ${languageLink(config, ` hreflang="${targetLocale(config)}" data-locale-target="${targetLocale(config)}"`)}
      <a href="https://github.com/RikaiDev/yomi">GitHub</a>`;
}

function header(config) {
  const s = stringsFor(config);
  const nav = config.page === 'home' ? homeNavigation(config) : config.page === 'article' ? articleNavigation(config) : guideNavigation(config);
  const menuTitle = config.page === 'home' ? s.menuTitleHome : s.menuTitleGuide;
  const menuNote = config.page === 'home' ? s.menuNoteHome : s.menuNoteGuide;
  return `<!-- YOMI_SHELL:HEADER:START -->
  <header class="site-header sticky top-0 z-30 flex items-center justify-between px-6 md:px-10 py-[15px] backdrop-blur-md border-b border-line" data-mobile-nav data-shell-page="${config.page}" data-shell-locale="${config.locale}">
    ${brand(config)}
    <nav class="rk-desktop-nav flex items-center gap-4 sm:gap-6 font-mono text-[12px] tracking-[0.06em] text-sub" aria-label="${s.primaryNav}">
      ${nav}
      <a href="https://github.com/RikaiDev/yomi" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 bg-ink text-paper px-[13px] py-[7px] rounded-[5px] hover:opacity-90 transition-opacity">★ GitHub</a>
    </nav>
    <button class="rk-menu-toggle" type="button" aria-expanded="false" aria-controls="yomi-mobile-menu" aria-label="${s.open}" data-label-open="${s.open}" data-label-close="${s.close}"><span class="rk-menu-icon" aria-hidden="true"></span></button>
    <nav class="rk-mobile-menu" id="yomi-mobile-menu" aria-label="${s.mobileNav}" data-menu-title="${menuTitle}" data-menu-note="${menuNote}" hidden>
      ${mobileLinks(config)}
    </nav>
  </header>
  <!-- YOMI_SHELL:HEADER:END -->`;
}

function footer(config) {
  const s = stringsFor(config);
  const homeLink = `<a href="${s.homeHref}" class="hover:text-accent">${s.productHome}</a>`;
  const languageLinkHtml = `<a href="${config.languageHref}" class="hover:text-accent" data-locale-target="${targetLocale(config)}">${config.languageLabel}</a>`;
  return `<!-- YOMI_SHELL:FOOTER:START -->
  <footer class="guide-footer bg-deep2 text-ondarksub">
    <div class="mx-auto max-w-[1100px] px-6 md:px-10 py-12 flex justify-between flex-wrap gap-6">
      <div>
        <p class="font-mono text-[13px] text-ondark">yomi · 読み</p>
        <p class="font-mono text-[11px] mt-2">${s.tagline}</p>
      </div>
      <p class="font-mono text-[11.5px]">${homeLink} · ${languageLinkHtml} · <a href="https://github.com/RikaiDev/yomi" class="hover:text-accent">GitHub</a> · MIT</p>
    </div>
  </footer>
  <!-- YOMI_SHELL:FOOTER:END -->`;
}

function replaceRegion(source, name, rendered) {
  const pattern = new RegExp(`(?:<!-- YOMI_SHELL:${name}:START -->\\n)?  <${name === 'HEADER' ? 'header' : 'footer'}[\\s\\S]*?</${name === 'HEADER' ? 'header' : 'footer'}>(?:\\n  <!-- YOMI_SHELL:${name}:END -->)?`);
  if (!pattern.test(source)) throw new Error(`Missing ${name.toLowerCase()} region in page`);
  return source.replace(pattern, rendered);
}

function replacePrePaint(source) {
  const pattern = /  <!-- YOMI_PREPAINT:START -->[\s\S]*?  <!-- YOMI_PREPAINT:END -->/;
  if (!pattern.test(source)) throw new Error('Missing prepaint region in page');
  return source.replace(pattern, () => prePaint);
}

let stale = false;
for (const config of pages) {
  const file = path.join(root, config.file);
  if (!fs.existsSync(file)) {
    console.error(`${config.file} is missing`);
    stale = true;
    continue;
  }
  const original = fs.readFileSync(file, 'utf8');
  let next = replaceRegion(original, 'HEADER', header(config));
  next = replaceRegion(next, 'FOOTER', footer(config));
  next = replacePrePaint(next);
  if (next === original) continue;
  if (check) {
    console.error(`${config.file} has stale generated shell markup`);
    stale = true;
  } else {
    fs.writeFileSync(file, next);
    console.log(`updated ${config.file}`);
  }
}

if (stale) process.exit(1);
