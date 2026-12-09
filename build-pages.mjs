// index.html / about.html / contact.html を生成する（共通のヘッダー・メニュー・カード枠を1箇所に持つため）
import { writeFileSync } from 'node:fs';

const LINKS = {
  youtube: 'https://www.youtube.com/@dokokichi',
  github: 'https://github.com/nakayoshi-friends',
  note: 'https://note.com/dokokichi',
  x: 'https://x.com/dokokichi_tube',
};

const h2 = 'font-crimson font-bold italic text-[28px] tracking-[2.4px] leading-none';
const body = 'font-kiwi text-[14px] font-medium leading-[28px]';

const youtubeBanner = `
  <a href="${LINKS.youtube}" target="_blank" rel="noopener" class="relative flex items-center justify-center">
    <img src="img/youtube-icon.svg" alt="" class="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
    <div class="absolute inset-0 bg-black/60"></div>
    <img src="img/dokokichi_youtube.png" alt="YouTube" width="500" height="300" class="object-contain w-full h-auto">
  </a>`;

const tile = (name, desc, links = '', tags = '') => `
    <div class="bg-[#171923] text-white px-6 py-6 flex flex-col gap-3">
      <h3 class="font-crimson font-bold italic text-[26px] tracking-[2px] leading-none">${name}</h3>
      <p class="font-kiwi text-[13px] leading-[24px] text-white/80">${desc}</p>
      ${links ? `<div class="flex flex-wrap gap-x-4 gap-y-1 text-[13px] underline">${links}</div>` : ''}
      ${tags ? `<div class="flex flex-wrap gap-1.5">${tags}</div>` : ''}
    </div>`;
const tag = (t) => `<span class="text-[11px] px-2.5 py-0.5 border border-white/40 rounded-full text-white/80">${t}</span>`;
const a = (href, t) => `<a href="${href}" target="_blank" rel="noopener">${t}</a>`;

const works = `
  <div class="px-7 py-9 flex flex-col gap-6">
    <h2 class="${h2}">Youtube/</h2>${youtubeBanner}
  </div>
  <div class="mx-7 border-t border-border-gray"></div>
  <div class="px-7 py-9 flex flex-col gap-6">
    <h2 class="${h2}">Products/</h2>
    <div class="flex flex-col gap-8">
      <a href="https://slack.com/apps/A06M1FDTTME-zen?tab=features" target="_blank" rel="noopener" class="relative flex items-center justify-center group" aria-label="zen">
        <div class="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
        <img src="img/zen_with_bg.png" alt="zen" width="500" height="300" class="object-contain w-full h-auto">
      </a>
      <p class="${body} -mt-4">Slack 上で投げ銭ができるアプリ。コミュニティで善い行いをした人を見つけたら /zen で投稿し、みんなが zen を送れます。
        ${a('https://note.com/dokokichi/n/nec3caa298350', 'note')} / ${a('https://github.com/nakayoshi-friends/zen', 'GitHub')}</p>
      ${tile('Sumuo', '物件サイトの情報をもとに「お得度」を予測し、ランキング表示するアプリ。開発中です。', '', tag('Next.js') + tag('Python'))}
      ${tile('Gijiro', 'Google Meet の字幕を書き出し、Notion に保存できる Chrome 拡張。', a('https://github.com/KoshiOsaki/docs/blob/main/gijiro/privacy.md', 'プライバシーポリシー'), tag('Chrome 拡張') + tag('React') + tag('TypeScript'))}
      ${tile('KAIDO', '期限を怪獣との距離で見る macOS アプリ。', a('https://koshiosaki.github.io/public-pages/kaido/index.html', '詳細'), tag('macOS'))}
      ${tile('SEKIMU', 'Confluence の文書ガバナンスを支える Atlassian Forge アプリ。',
        a('https://koshiosaki.github.io/public-pages/forge-apps/sekimu-documentation.html', 'ドキュメント') +
        a('https://koshiosaki.github.io/public-pages/forge-apps/sekimu-privacy.html', 'プライバシー') +
        a('https://koshiosaki.github.io/public-pages/forge-apps/sekimu-support.html', 'サポート'), tag('Atlassian Forge'))}
    </div>
  </div>`;

const about = `
  <div class="px-7 py-7 flex flex-col gap-6">
    <p class="${body} -mt-px">ドコキチはプロダクト開発のコミュニティです。プロダクトを100個作るまで引退できません。<br>
      エンジニア、デザイナー、マーケター...etc が所属しており、YouTube や note で発信したり、開発案件を受けたりしています。一緒に面白いものつくりましょう！<br>
      公開するプロダクトには、扱うデータとプライバシーポリシーを明記します。<br>
      興味ある方は X から DM、またはメールください。</p>${youtubeBanner}
  </div>`;

const contact = `
  <div class="px-7 py-7">
    <dl class="${body} -mt-px grid grid-cols-[6em_1fr] gap-x-3 gap-y-2 break-all">
      <dt class="text-text-black/60">運営者</dt><dd>Koshi Osaki</dd>
      <dt class="text-text-black/60">メール</dt><dd><a class="underline" href="mailto:k.osaki@dokokichi.com">k.osaki@dokokichi.com</a></dd>
      <dt class="text-text-black/60">YouTube</dt><dd><a class="underline" href="${LINKS.youtube}">youtube.com/@dokokichi</a></dd>
      <dt class="text-text-black/60">note</dt><dd><a class="underline" href="${LINKS.note}">note.com/dokokichi</a></dd>
      <dt class="text-text-black/60">X</dt><dd><a class="underline" href="${LINKS.x}">@dokokichi_tube</a></dd>
      <dt class="text-text-black/60">GitHub</dt><dd><a class="underline" href="${LINKS.github}">nakayoshi-friends</a></dd>
    </dl>
  </div>`;

const navLink = (href, t) =>
  `<a href="${href}" class="font-barlow font-semibold tracking-[0.05em] text-[30px] leading-tight">${t}</a>`;

const page = ({ file, title, desc, content }) => `<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${file === 'index' ? 'dokokichi｜プロダクト開発コミュニティ' : `${title}｜dokokichi`}</title>
  <meta name="description" content="dokokichi は、Slack アプリ・Chrome 拡張・macOS アプリなどの小さなプロダクトを作って公開している開発コミュニティです。">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600&family=Crimson+Text:ital,wght@1,700&family=Kiwi+Maru:wght@500&family=Lato&family=Noto+Sans+JP:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body class="bg-bg-black text-text-black font-body leading-none">
  <div class="min-h-dvh w-full flex flex-col items-center">
    <header class="absolute z-20 w-full max-w-[480px] h-[70px] px-5 bg-bg-gray flex items-center justify-between">
      <a href="index.html" class="font-barlow font-semibold text-[32px]">DOKOKICHI</a>
      <button id="menu-open" aria-label="メニュー" class="p-2 rounded hover:bg-black/10">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
      </button>
    </header>
    <main class="relative mt-[70px] w-full max-w-[480px] min-h-[calc(100dvh-70px)] bg-bg-gray px-6 pt-[52px] pb-[60px]">
      <div class="absolute top-[10px] md:top-[12px] left-6 bg-white rounded-t-lg px-6 py-2 flex items-center shadow-[2px_4px_4px_rgba(0,0,0,0.25)]">
        <h1 class="font-barlow font-semibold text-[20px] tracking-[0.05em]">${title}</h1>
      </div>
      <div class="relative w-full bg-white flex flex-col rounded-[0_8px_8px_8px]">
        <div class="absolute -top-9 right-5 bg-bg-darkgray rounded-t-lg px-3 py-[7px] flex gap-3">
          <a href="${LINKS.note}" target="_blank" rel="noopener" aria-label="note"><img src="img/note.svg" alt="" width="22" height="22"></a>
          <a href="${LINKS.github}" target="_blank" rel="noopener" aria-label="GitHub"><img src="img/github.svg" alt="" width="21" height="22"></a>
          <a href="${LINKS.x}" target="_blank" rel="noopener" aria-label="X"><img src="img/x.svg" alt="" width="17" height="18" class="my-[2px]"></a>
        </div>${content}
      </div>
    </main>
  </div>

  <div id="drawer" class="hidden fixed inset-0 z-50">
    <div id="drawer-overlay" class="absolute inset-0 bg-black/40"></div>
    <aside class="absolute right-0 top-0 h-full w-[320px] max-w-full bg-white px-8 py-12 shadow-xl">
      <button id="menu-close" aria-label="閉じる" class="absolute top-3 right-3 p-2 rounded hover:bg-black/10 text-lg leading-none">✕</button>
      <nav class="flex flex-col gap-4 mt-6">
        ${navLink('index.html', 'WORKS')}
        ${navLink('about.html', 'ABOUT')}
        ${navLink('contact.html', 'CONTACT')}
      </nav>
    </aside>
  </div>
  <script src="main.js"></script>
</body>
</html>
`;

const pages = [
  { file: 'index', title: 'WORKS', content: works },
  { file: 'about', title: 'ABOUT', content: about },
  { file: 'contact', title: 'CONTACT', content: contact },
];
for (const p of pages) writeFileSync(`${p.file}.html`, page(p));
