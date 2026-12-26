export const SITE = 'https://rikaidev.github.io';
export const VERSION = '0.7.34';
export const DATE = '2026-12-26';

const RELEASE = (version) => 'https://github.com/RikaiDev/yomi/releases/tag/v' + version;
const COMPARE = (from, to) => 'https://github.com/RikaiDev/yomi/compare/v' + from + '...v' + to;

const TOOL_NAMES = {
  session: ['login', 'login_complete', 'logout'],
  reading: ['list_conversations', 'get_chat_messages', 'get_unread_digest', 'get_message_media', 'get_message_image', 'get_action_items', 'get_insight'],
  sending: ['send_message', 'send_image', 'send_file', 'send_audio', 'send_video', 'send_location', 'send_contact', 'send_sticker', 'list_stickers', 'search_stickers', 'preview_sticker', 'mark_read', 'react_message', 'cancel_reaction', 'unsend_message'],
  contacts: ['find_contact', 'search_contact', 'add_contact', 'list_contacts', 'get_group_members', 'rename_group', 'invite_member', 'kick_member', 'leave_group', 'create_group', 'add_friend', 'block_contact', 'unblock_contact', 'accept_invitation'],
  search: ['search_messages', 'collect_messages', 'exclude_chats', 'include_chats', 'list_excluded_chats', 'get_scope_policy'],
  style: ['get_style_profile', 'get_style_evidence', 'add_style_rule', 'get_style_rules', 'get_persona_graph', 'add_persona_fact', 'get_persona_evidence'],
};

const TOOL_GROUPS_EN = [
  {
    title: 'Session · 3 tools',
    blurb: 'Sign in on your own account and close the session cleanly.',
    items: [
      ['login', 'Log in to LINE with a device slot (primary or secondary) and a method (phone, email, or qr). Secondary is the default and coexists with the official desktop app.'],
      ['login_complete', 'Finish a login that login started, relay the PIN, and complete approval on your phone.'],
      ['logout', 'Revoke the current LINE session server-side and clear stored credentials.'],
    ],
  },
  {
    title: 'Reading and insight · 7 tools',
    blurb: 'Local reads of conversations, media, and what needs your attention.',
    items: [
      ['list_conversations', 'List chats, groups, and rooms with unread counts, a last-message preview, and the last message time.'],
      ['get_chat_messages', 'Read one conversation with E2EE decryption, pagination with before, and mention metadata when present.'],
      ['get_unread_digest', 'Fetch unread conversations and recent decrypted messages without marking anything read.'],
      ['get_message_media', 'Download and decrypt a media message of any downloadable type: image, video, audio, or file.'],
      ['get_message_image', 'Download and decrypt an image message; a legacy alias restricted to images.'],
      ['get_action_items', 'Analyze conversations for who likely needs to act next (ball in your court or theirs).'],
      ['get_insight', 'Assemble a local context summary: per-chat reply rhythm, conversations waiting on your reply, and connectors.'],
    ],
  },
  {
    title: 'Sending and reactions · 15 tools',
    blurb: 'Real write actions. Each call takes effect immediately in LINE.',
    items: [
      ['send_message', 'Send an E2EE text message immediately; optional mentions create real LINE mentions.'],
      ['send_image', 'Encrypt, upload, and send an E2EE image to a 1:1 chat, group, or room.'],
      ['send_file', 'Send an E2EE file attachment of any type through the same encrypt-upload-send pipeline.'],
      ['send_audio', 'Send an E2EE audio message from a file path or audio source.'],
      ['send_video', 'Send an E2EE video using LINE chunked video encryption so it plays natively.'],
      ['send_location', 'Send a map pin with latitude, longitude, and an optional place name and address.'],
      ['send_contact', 'Share a tappable LINE contact card for a contact MID.'],
      ['send_sticker', 'Send a sticker from a sticker package that your account owns.'],
      ['list_stickers', 'List the sticker packages this LINE account owns and can send.'],
      ['search_stickers', 'Search owned sticker packages by title and expand matches into sticker ids.'],
      ['preview_sticker', 'Show sticker preview images from the public sticker CDN before sending.'],
      ['mark_read', 'Send a LINE read receipt up to a message or up to the latest message.'],
      ['react_message', 'Add a reaction (LIKE, LOVE, LAUGH, SURPRISE, SAD, ANGRY) to a message.'],
      ['cancel_reaction', 'Remove this account reaction from a message.'],
      ['unsend_message', 'Retract one of your own messages for everyone; this cannot be undone.'],
    ],
  },
  {
    title: 'Contacts and groups · 14 tools',
    blurb: 'Look up people, manage friends, and administer groups and rooms.',
    items: [
      ['find_contact', 'Find LINE friends by display name substring and return their MIDs.'],
      ['search_contact', 'Read-only lookup by LINE ID, phone number, or invitation ticket.'],
      ['add_contact', 'Add people to your LINE friends by MID, LINE ID, or phone number.'],
      ['list_contacts', 'List the full LINE friend list with MIDs and display names.'],
      ['get_group_members', 'List the members of one group with MIDs and display names.'],
      ['rename_group', 'Rename a group or room; the new name is visible to every member.'],
      ['invite_member', 'Invite members into a group; invitees must accept before joining.'],
      ['kick_member', 'Remove members from a group; they lose access immediately.'],
      ['leave_group', 'Leave a group with this account; the account loses access to its history.'],
      ['create_group', 'Create a new group or room with the given members without sending a message.'],
      ['add_friend', 'Add a person to your LINE friends by MID.'],
      ['block_contact', 'Block a contact so they can no longer message you.'],
      ['unblock_contact', 'Unblock a previously blocked contact.'],
      ['accept_invitation', 'Accept a group or chat invitation and join the chat.'],
    ],
  },
  {
    title: 'Search and privacy scope · 6 tools',
    blurb: 'Local search over your indexed messages and controls over what is indexed.',
    items: [
      ['search_messages', 'Search indexed messages with hybrid FTS5 keyword and semantic ranking; reports which mode was used.'],
      ['collect_messages', 'Index recent messages into the local SQLite database; embeddings are added in the background.'],
      ['exclude_chats', 'Add chats to the privacy denylist and purge their already-indexed local data.'],
      ['include_chats', 'Remove chats from the denylist; deleted local data is not restored.'],
      ['list_excluded_chats', 'List the conversations currently on the privacy denylist.'],
      ['get_scope_policy', 'Return the data-capture privacy policy and excluded conversations; works without LINE login.'],
    ],
  },
  {
    title: 'Style and persona memory · 7 tools',
    blurb: 'Measured writing style, explicit rules, and persona notes with evidence.',
    items: [
      ['get_style_profile', 'Return measured writing statistics, saved style rules, and vocabulary seen in a conversation.'],
      ['get_style_evidence', 'Show the owner own messages used as evidence for style rules.'],
      ['add_style_rule', 'Save a writing rule with the owner sentence as evidence and its applicability.'],
      ['get_style_rules', 'List active style rules, optionally including superseded ones.'],
      ['get_persona_graph', 'Return a graph of the address forms and work styles used with people in your conversations.'],
      ['add_persona_fact', 'Record a conclusion about a person from persona evidence.'],
      ['get_persona_evidence', 'Read persisted persona evidence: address forms, delegated work, and supporting messages.'],
    ],
  },
];

const TOOL_GROUPS_ZH = [
  {
    title: '工作階段 · 3 個工具',
    blurb: '在自己的帳號上登入，並乾淨地結束工作階段。',
    items: [
      ['login', '以裝置槽（primary 或 secondary）與方式（phone、email 或 qr）登入 LINE。預設為 secondary，可與官方桌面 App 並存。'],
      ['login_complete', '完成 login 開始的登入流程，傳遞 PIN 並在手機上完成核准。'],
      ['logout', '在伺服器端撤銷目前的 LINE 工作階段，並清除本機儲存的憑證。'],
    ],
  },
  {
    title: '讀取與洞察 · 7 個工具',
    blurb: '在本機讀取對話、媒體，以及需要你處理的事項。',
    items: [
      ['list_conversations', '列出聊天、群組與 room，包含未讀數、最後訊息預覽與最後訊息時間。'],
      ['get_chat_messages', '讀取單一對話，支援 E2EE 解密、以 before 分頁，並在存在時附上 mention 資訊。'],
      ['get_unread_digest', '取得未讀對話與近期已解密訊息，不會把任何訊息標為已讀。'],
      ['get_message_media', '下載並解密任何可下載類型的媒體訊息：圖片、影片、音訊或檔案。'],
      ['get_message_image', '下載並解密圖片訊息；僅限圖片的舊別名。'],
      ['get_action_items', '分析各對話中接下來較可能需要誰採取行動（球在你或對方手上）。'],
      ['get_insight', '彙整本機脈絡摘要：各對話回覆節奏、正在等你回覆的對話與連接器。'],
    ],
  },
  {
    title: '傳送與回應 · 15 個工具',
    blurb: '真實的寫入動作，每次呼叫都會立即在 LINE 生效。',
    items: [
      ['send_message', '立即傳送 E2EE 文字訊息；選填 mentions 會建立真正的 LINE 標註。'],
      ['send_image', '加密、上傳並傳送 E2EE 圖片到一對一、群組或 room。'],
      ['send_file', '以相同的加密、上傳、傳送流程傳送任意類型的 E2EE 檔案。'],
      ['send_audio', '從檔案路徑或音訊來源傳送 E2EE 音訊訊息。'],
      ['send_video', '以 LINE 分段影片加密傳送 E2EE 影片，讓對方原生播放。'],
      ['send_location', '傳送地圖座標，包含緯度、經度與選填的地名和地址。'],
      ['send_contact', '分享可點擊的 LINE 聯絡人名片（contact MID）。'],
      ['send_sticker', '傳送帳號擁有的貼圖包中的貼圖。'],
      ['list_stickers', '列出此 LINE 帳號擁有且可傳送的貼圖包。'],
      ['search_stickers', '以標題搜尋擁有的貼圖包，並展開為個別貼圖 id。'],
      ['preview_sticker', '從公開貼圖 CDN 顯示貼圖預覽，傳送前先確認。'],
      ['mark_read', '傳送 LINE 已讀回條，可指定到某則訊息或最新訊息。'],
      ['react_message', '對訊息加上回應（LIKE、LOVE、LAUGH、SURPRISE、SAD、ANGRY）。'],
      ['cancel_reaction', '移除此帳號對訊息加上的回應。'],
      ['unsend_message', '收回自己的一則訊息（對所有人）；無法復原。'],
    ],
  },
  {
    title: '聯絡人與群組 · 14 個工具',
    blurb: '查詢人物、管理好友，以及操作群組與 room。',
    items: [
      ['find_contact', '以顯示名稱子字串尋找 LINE 好友，並回傳 MID。'],
      ['search_contact', '以 LINE ID、電話號碼或邀請票券進行唯讀查詢。'],
      ['add_contact', '以 MID、LINE ID 或電話號碼把人加入 LINE 好友。'],
      ['list_contacts', '列出完整 LINE 好友名單，包含 MID 與顯示名稱。'],
      ['get_group_members', '列出單一群組的成員，包含 MID 與顯示名稱。'],
      ['rename_group', '重新命名群組或 room；新名稱對所有成員可見。'],
      ['invite_member', '邀請成員加入群組；受邀者必須接受才會加入。'],
      ['kick_member', '把成員移出群組；對方會立即失去存取權。'],
      ['leave_group', '讓此帳號離開群組，並失去該群組歷史的存取權。'],
      ['create_group', '以指定成員建立新的群組或 room，不會傳送訊息。'],
      ['add_friend', '以 MID 把人物加入 LINE 好友。'],
      ['block_contact', '封鎖聯絡人，對方無法再傳訊息給你。'],
      ['unblock_contact', '解除封鎖先前封鎖的聯絡人。'],
      ['accept_invitation', '接受群組或聊天邀請並加入聊天。'],
    ],
  },
  {
    title: '搜尋與隱私範圍 · 6 個工具',
    blurb: '在已索引訊息上本機搜尋，並控制哪些內容會被索引。',
    items: [
      ['search_messages', '以 FTS5 關鍵字與語意混合排序搜尋已索引訊息，並回報實際使用模式。'],
      ['collect_messages', '將近期訊息索引到本機 SQLite 資料庫，embedding 於背景補上。'],
      ['exclude_chats', '把對話加入隱私排除清單，並清除已索引的本機資料。'],
      ['include_chats', '把對話移出排除清單；已刪除的本機資料不會恢復。'],
      ['list_excluded_chats', '列出目前位於隱私排除清單中的對話。'],
      ['get_scope_policy', '回傳資料擷取隱私政策與排除的對話；不需 LINE 登入即可使用。'],
    ],
  },
  {
    title: '風格與人物記憶 · 7 個工具',
    blurb: '量化寫作風格、明確規則，以及附帶證據的人物筆記。',
    items: [
      ['get_style_profile', '回傳量化寫作統計、已儲存的風格規則，以及對話中觀察到的詞彙。'],
      ['get_style_evidence', '顯示作為風格規則證據的本人訊息原文。'],
      ['add_style_rule', '以本人句子作為證據，儲存寫作規則與適用範圍。'],
      ['get_style_rules', '列出生效中的風格規則，可選擇包含已被取代的規則。'],
      ['get_persona_graph', '回傳對話中與各人物相處時的稱呼方式與工作模式圖譜。'],
      ['add_persona_fact', '依人物證據記錄對某人的結論。'],
      ['get_persona_evidence', '直接讀取已保存的人物證據：稱呼方式、交付的工作與支持訊息。'],
    ],
  },
];

const CHANGELOG_GROUPS = {
  fixes: { en: 'Fixes', zh: '修正' },
  features: { en: 'Features', zh: '功能' },
  performance: { en: 'Performance', zh: '效能' },
  refactoring: { en: 'Refactoring', zh: '重構' },
};

function changelogEntries(lang) {
  const t = (en, zh) => (lang === 'zh' ? zh : en);
  const group = (key, items) => ({ label: CHANGELOG_GROUPS[key][lang], items });
  return [
    {
      version: '0.7.34',
      date: '2026-12-26',
      releaseUrl: RELEASE('0.7.34'),
      compareUrl: COMPARE('0.7.33', '0.7.34'),
      releaseLabel: t('Release', '版本發佈'),
      compareLabel: t('Compare', '比較變更'),
      summary: null,
      groups: [
        group('fixes', [t('mcp: use the exact RikaiDev org namespace for the MCP Registry name (cab12d3)', 'mcp：MCP Registry 名稱改用正確的 RikaiDev 組織命名空間（cab12d3）')]),
      ],
    },
    {
      version: '0.7.33',
      date: '2026-12-26',
      releaseUrl: RELEASE('0.7.33'),
      compareUrl: COMPARE('0.7.32', '0.7.33'),
      releaseLabel: t('Release', '版本發佈'),
      compareLabel: t('Compare', '比較變更'),
      summary: null,
      groups: [
        group('features', [t('mcp: add the MCP Registry server manifest and guide links (61380c3)', 'mcp：新增 MCP Registry server manifest 與指南連結（61380c3）')]),
        group('refactoring', [t('ci: publish the server manifest to the official MCP Registry via OIDC (c6dc9c5)', 'ci：透過 OIDC 將 server manifest 發佈到官方 MCP Registry（c6dc9c5）')]),
      ],
    },
    {
      version: '0.7.32',
      date: '2026-12-26',
      releaseUrl: RELEASE('0.7.32'),
      compareUrl: COMPARE('0.7.31', '0.7.32'),
      releaseLabel: t('Release', '版本發佈'),
      compareLabel: t('Compare', '比較變更'),
      summary: null,
      groups: [
        group('fixes', [t('hooks: check only staged added lines with one rg pass (bbd086a)', 'hooks：只檢查已暫存新增的列，改用一次 rg 掃描（bbd086a）')]),
        group('performance', [t('core: cache box, square, and contact lookups by sync revision (0d15705)', 'core：依同步修訂版快取 box、square 與聯絡人查詢（0d15705）')]),
        group('refactoring', [t('core: single-owner queries, daemon bridge, and one-owner guard (00977b3)', 'core：單一所有者查詢、daemon bridge 與 one-owner guard（00977b3）')]),
      ],
    },
    {
      version: '0.7.31',
      date: '2026-12-25',
      releaseUrl: RELEASE('0.7.31'),
      compareUrl: COMPARE('0.7.30', '0.7.31'),
      releaseLabel: t('Release', '版本發佈'),
      compareLabel: t('Compare', '比較變更'),
      summary: null,
      groups: [
        group('features', [t('mcp: include last message time in list_conversations (5b58280)', 'mcp：list_conversations 加入最後訊息時間（5b58280）')]),
      ],
    },
    {
      version: '0.7.30',
      date: '2026-12-23',
      releaseUrl: RELEASE('0.7.30'),
      compareUrl: COMPARE('0.7.29', '0.7.30'),
      releaseLabel: t('Release', '版本發佈'),
      compareLabel: t('Compare', '比較變更'),
      summary: t(
        'The background service no longer restarts itself every few minutes or each time the Mac wakes.',
        '背景服務不再每隔幾分鐘或每次 Mac 喚醒時自行重啟。',
      ),
      groups: [
        group('fixes', [t('daemon: stop the background service from restarting itself (c87856e)', 'daemon：停止背景服務自行重啟（c87856e）')]),
      ],
    },
    {
      version: '0.7.29',
      date: '2026-12-22',
      releaseUrl: RELEASE('0.7.29'),
      compareUrl: COMPARE('0.7.28', '0.7.29'),
      releaseLabel: t('Release', '版本發佈'),
      compareLabel: t('Compare', '比較變更'),
      summary: t(
        'The Mac app follows your language, keeps your chat list in view on every page, and adds Yomi to Codex without touching a tool other settings. Thanks to trave.',
        'Mac App 跟隨你的語言、在每個頁面都保留聊天列表，並能把 Yomi 加入 Codex，同時不改動工具的其他設定。感謝 trave。',
      ),
      groups: [
        group('features', [
          t('desktop: give the Mac app one page frame and one set of controls (e12800c)', 'desktop：Mac App 統一頁框與控制項（e12800c）'),
          t('desktop: start in the system language when none is chosen (f3008c0)', 'desktop：未選擇語言時以系統語言啟動（f3008c0）'),
        ]),
        group('fixes', [
          t('mcp: keep a tool settings when adding Yomi, and reach Codex (838b9a9)', 'mcp：新增 Yomi 時保留工具的其他設定，並能連到 Codex（838b9a9）'),
          t('desktop: format time labels and permission prompts in the UI language (f7e3a4c)', 'desktop：時間標籤與權限提示依 UI 語言顯示（f7e3a4c）'),
          t('desktop: translate the strings that were hard-coded in Chinese (e073809)', 'desktop：翻譯原本硬編碼的中文字串（e073809）'),
        ]),
      ],
    },
    {
      version: '0.7.28',
      date: '2026-12-22',
      releaseUrl: RELEASE('0.7.28'),
      compareUrl: COMPARE('0.7.27', '0.7.28'),
      releaseLabel: t('Release', '版本發佈'),
      compareLabel: t('Compare', '比較變更'),
      summary: t(
        'Login no longer prints tokens and keys, and received replies name the message they answer. Thanks to trave and pakapolch.',
        '登入不再輸出 token 與金鑰，收到的回覆也會標明它在回覆哪一則訊息。感謝 trave 與 pakapolch。',
      ),
      groups: [
        group('fixes', [
          t('messages: report which message a received reply answers (f942f38)', 'messages：回報收到的回覆是在回覆哪一則訊息（f942f38）'),
          t('login: keep reply bytes out of the remaining login output (898a49f)', 'login：不再把登入回覆位元組印到剩餘輸出（898a49f）'),
          t('login: stop dumping raw login replies to stderr (80b6fe1)', 'login：停止把原始登入回覆輸出到 stderr（80b6fe1）'),
        ]),
      ],
    },
    {
      version: '0.7.27',
      date: '2026-12-22',
      releaseUrl: RELEASE('0.7.27'),
      compareUrl: COMPARE('0.7.26', '0.7.27'),
      releaseLabel: t('Release', '版本發佈'),
      compareLabel: t('Compare', '比較變更'),
      summary: t(
        'The daemon no longer restarts in a loop while it indexes messages.',
        'daemon 在索引訊息時不再於迴圈中重啟。',
      ),
      groups: [
        group('fixes', [t('search: run the embedding model outside the server process (bb83d5c)', 'search：把 embedding 模型移到 server 程序外執行（bb83d5c）')]),
      ],
    },
  ];
}

const CTA_EN = {
  eyebrow: 'YOMI v<span data-yomi-version>' + VERSION + '</span> · OPEN SOURCE',
  heading: 'Connect your personal LINE to an AI agent',
  text: 'Claude Desktop can install the MCPB extension for your operating system. Claude Code and other local MCP clients can run the npm package.',
  primary: 'Download latest release →',
  secondary: 'View on GitHub ↗',
};

const CTA_ZH = {
  eyebrow: 'YOMI v<span data-yomi-version>' + VERSION + '</span> · OPEN SOURCE',
  heading: '把你的個人 LINE 接上 AI agent',
  text: 'Claude Desktop 可安裝對應作業系統的 MCPB 擴充套件；Claude Code 與其他本機 MCP client 可執行 npm 套件。',
  primary: '下載最新版本 →',
  secondary: '在 GitHub 檢視 ↗',
};

export const CLUSTERS = [
  {
    slug: 'install',
    priority: '0.9',
    paths: { en: '/yomi/install/', zh: '/yomi/zh-tw/install/' },
    locales: {
      en: {
        title: 'Install Yomi — LINE MCP Server for Claude Desktop and Claude Code',
        description: 'Install the open-source Yomi LINE MCP server: one-click .mcpb for Claude Desktop, npx for Claude Code and other MCP clients, then sign in to your own LINE account.',
        keywords: 'install Yomi, LINE MCP server install, Claude Desktop MCP, Claude Code MCP, npx @rikaidev/yomi, .mcpb',
        ogTitle: 'Install Yomi — personal LINE MCP server',
        ogDescription: 'Install the .mcpb bundle in Claude Desktop, or run npx for Claude Code and other local MCP clients.',
        ogImageAlt: 'Install Yomi — personal LINE MCP server',
        twitterTitle: 'Install Yomi — personal LINE MCP server',
        twitterDescription: 'Claude Desktop bundle, npx for Claude Code, then sign in to your own LINE account.',
        schemaHeadline: 'Install Yomi — LINE MCP Server for Claude Desktop and Claude Code',
        breadcrumbName: 'Install',
        breadcrumbAria: 'Breadcrumb',
        homeHref: '/yomi/',
        hero: {
          eyebrow: 'INSTALL · CLAUDE DESKTOP · CLAUDE CODE',
          h1: 'Install the personal LINE MCP server',
          lead: 'Yomi runs on your own computer and connects Claude Desktop, Claude Code, or another MCP client to your personal LINE account. No bot account, no Messaging API, no browser automation.',
          answerLabel: 'The short answer:',
          answerText: 'Use the one-click .mcpb bundle for Claude Desktop, or run npx @rikaidev/yomi from Claude Code and other local MCP clients. You need your own LINE account and a supported Node.js version for the npm path.',
        },
        sections: [
          {
            type: 'text',
            heading: 'What you need',
            paragraphs: [
              'Yomi runs on your own computer. It needs a LINE account that you can approve from the LINE app on your phone, and a local MCP client that can start a stdio server.',
              'The Claude Desktop bundle includes its own runtime. The npm path needs Node.js v22.13 or newer, except v23.0–v23.3, because search uses Node built-in SQLite module.',
            ],
            bullets: [
              'LINE account with Allow login on other devices enabled: Settings → Account → Allow login on other devices.',
              'A local MCP client: Claude Desktop, Claude Code, Cursor, VS Code, Codex, or another stdio MCP client.',
              'Node.js v22.13 or newer (except v23.0–v23.3) only when you install through npx.',
            ],
          },
          {
            type: 'cards',
            id: 'setup',
            eyebrow: 'SETUP',
            heading: 'Two ways to install',
            items: [
              { label: '01 · CLAUDE DESKTOP', title: 'Install the .mcpb bundle', body: 'Download the bundle for your machine from the latest GitHub release: yomi-darwin-arm64.mcpb for macOS Apple Silicon, yomi-win32-x64.mcpb for Windows, or yomi-linux-x64.mcpb for Linux x64. Open Claude Desktop, go to Settings → Extensions, drag the file in, review permissions, and click Install.' },
              { label: '02 · CLAUDE CODE', title: 'Add the npm package', body: 'Run claude mcp add yomi -- npx @rikaidev/yomi and start a new session. Inside a clone of the repository, use @rikaidev/yomi@latest.' },
              { label: '03 · OTHER CLIENTS', title: 'Use the standard MCP config', body: 'Add a stdio server named yomi with command npx and args ["@rikaidev/yomi"] to your client MCP configuration.' },
              { label: '04 · VERIFY', title: 'Check the runtime and sign in', body: 'Call get_scope_policy from your client to confirm the local database can open without logging in to LINE, then call login with method email (recommended) or qr. On your phone, enable Settings → Account → Allow login on other devices first.' },
            ],
          },
          {
            type: 'text',
            heading: 'Manual config for Claude Desktop',
            paragraphs: [
              'If you prefer npx, add Yomi to claude_desktop_config.json under mcpServers with your absolute npx path, then restart Claude Desktop and confirm Yomi appears under Settings → Developer.',
              'Claude Code users can run claude mcp add yomi -- npx @rikaidev/yomi and start a new session. If login works but search reports a missing node:sqlite module, put a supported Node version first in PATH for the server entry.',
            ],
            code: `{
  "mcpServers": {
    "yomi": {
      "command": "/opt/homebrew/bin/npx",
      "args": ["@rikaidev/yomi"]
    }
  }
}`,
          },
          {
            type: 'text',
            heading: 'Verify, update, and sign out',
            paragraphs: [
              'To confirm the install, call get_scope_policy from your MCP client. It does not need a LINE login and proves the local database can open. Running npx @rikaidev/yomi status also reports the runtime state.',
              'To update, download the newest .mcpb bundle or let npx fetch the latest npm release. To revoke the session and clear stored credentials, call logout or run npx @rikaidev/yomi logout.',
            ],
          },
        ],
        faq: {
          heading: 'Frequently asked questions',
          items: [
            { q: 'Does the Claude Desktop bundle require Node.js?', a: 'No. Claude Desktop includes its own Node runtime for the .mcpb bundle. The npm path (npx @rikaidev/yomi) requires Node.js v22.13 or newer, except v23.0–v23.3.' },
            { q: 'Which platforms have a one-click bundle?', a: 'The latest release publishes yomi-darwin-arm64.mcpb for macOS Apple Silicon, yomi-win32-x64.mcpb for Windows, and yomi-linux-x64.mcpb for Linux x64. Other platforms can use the npm path.' },
            { q: 'How do I log in to LINE with Yomi?', a: 'Call login with method email or qr and identity secondary. On your phone, enable Settings → Account → Allow login on other devices first. Call login_complete to finish the flow; the email form never accepts your password as a tool argument.' },
            { q: 'Is Yomi free?', a: 'Yes. Yomi is MIT-licensed open source on GitHub and free to install from npm.' },
            { q: 'Can I use Yomi with Claude Code, Cursor, or Codex?', a: 'Yes. Any local client that runs stdio MCP servers can start npx @rikaidev/yomi. The README includes copy-ready snippets for Claude Code, Cursor, VS Code, opencode, Codex, Cline, Windsurf, Amp, Goose, and Grok.' },
          ],
        },
        cta: CTA_EN,
      },
      zh: {
        title: '安裝 Yomi — Claude Desktop 與 Claude Code 的個人 LINE MCP Server',
        description: '安裝開源 Yomi LINE MCP server：Claude Desktop 用一鍵 .mcpb，Claude Code 與其他 MCP client 用 npx，再登入自己的 LINE 帳號。',
        keywords: '安裝 Yomi, LINE MCP 安裝, Claude Desktop MCP, Claude Code MCP, npx @rikaidev/yomi, .mcpb',
        ogTitle: '安裝 Yomi — 個人 LINE MCP server',
        ogDescription: 'Claude Desktop 一鍵安裝 .mcpb，或用 npx 接上 Claude Code 與其他本機 MCP client。',
        ogImageAlt: '安裝 Yomi — 個人 LINE MCP server',
        twitterTitle: '安裝 Yomi — 個人 LINE MCP server',
        twitterDescription: 'Claude Desktop 用 .mcpb，Claude Code 用 npx，接上自己的 LINE 帳號。',
        schemaHeadline: '安裝 Yomi — Claude Desktop 與 Claude Code 的個人 LINE MCP Server',
        breadcrumbName: '安裝',
        breadcrumbAria: '麵包屑',
        homeHref: '/yomi/zh-tw/',
        hero: {
          eyebrow: 'INSTALL · CLAUDE DESKTOP · CLAUDE CODE',
          h1: '安裝個人 LINE MCP server',
          lead: 'Yomi 在你的電腦上執行，把 Claude Desktop、Claude Code 或其他 MCP client 連到你的個人 LINE 帳號。不需要 Bot 帳號、Messaging API 或瀏覽器自動化。',
          answerLabel: '快速結論：',
          answerText: 'Claude Desktop 用一鍵 .mcpb 套件；Claude Code 與其他本機 MCP client 用 npx @rikaidev/yomi。你需要自己的 LINE 帳號，走 npm 路徑還需要支援的 Node.js 版本。',
        },
        sections: [
          {
            type: 'text',
            heading: '你需要準備什麼',
            paragraphs: [
              'Yomi 在你的電腦上執行。你需要一個能用手機 LINE App 核准登入的 LINE 帳號，以及能啟動 stdio server 的本機 MCP client。',
              'Claude Desktop 套件內含執行環境；npm 路徑需要 Node.js v22.13 以上（不含 v23.0–v23.3），因為搜尋使用 Node 內建的 SQLite 模組。',
            ],
            bullets: [
              '已開啟「允許自其他裝置登入」的 LINE 帳號：設定 › 我的帳號 › 允許自其他裝置登入。',
              '本機 MCP client：Claude Desktop、Claude Code、Cursor、VS Code、Codex 或其他 stdio MCP client。',
              '只有透過 npx 安裝時才需要 Node.js v22.13 以上（不含 v23.0–v23.3）。',
            ],
          },
          {
            type: 'cards',
            id: 'setup',
            eyebrow: 'SETUP',
            heading: '兩種安裝方式',
            items: [
              { label: '01 · CLAUDE DESKTOP', title: '安裝 .mcpb 套件', body: '從最新 GitHub release 下載對應你機器的套件：macOS Apple Silicon 用 yomi-darwin-arm64.mcpb、Windows 用 yomi-win32-x64.mcpb、Linux x64 用 yomi-linux-x64.mcpb。開啟 Claude Desktop，前往設定 → Extensions，把檔案拖進去，檢視權限後按 Install。' },
              { label: '02 · CLAUDE CODE', title: '加入 npm 套件', body: '執行 claude mcp add yomi -- npx @rikaidev/yomi，然後開啟新的工作階段。若在專案 clone 內執行，請改用 @rikaidev/yomi@latest。' },
              { label: '03 · 其他 CLIENT', title: '使用標準 MCP 設定', body: '在 client 的 MCP 設定加入名為 yomi 的 stdio server，command 為 npx，args 為 ["@rikaidev/yomi"]。' },
              { label: '04 · 驗證', title: '確認執行環境並登入', body: '從 client 呼叫 get_scope_policy，確認不需登入 LINE 就能開啟本機資料庫，再以 method email（建議）或 qr 呼叫 login。開始前請先在手機開啟設定 › 我的帳號 › 允許自其他裝置登入。' },
            ],
          },
          {
            type: 'text',
            heading: 'Claude Desktop 手動設定',
            paragraphs: [
              '若偏好使用 npx，請把 Yomi 加入 claude_desktop_config.json 的 mcpServers，command 填你的 npx 絕對路徑，重新啟動 Claude Desktop，並在設定 → Developer 確認 Yomi 出現。',
              'Claude Code 使用者可執行 claude mcp add yomi -- npx @rikaidev/yomi 後開啟新的工作階段。若登入正常但搜尋回報缺少 node:sqlite 模組，請把支援的 Node 版本目錄放在 server 項目的 PATH 最前面。',
            ],
            code: `{
  "mcpServers": {
    "yomi": {
      "command": "/opt/homebrew/bin/npx",
      "args": ["@rikaidev/yomi"]
    }
  }
}`,
          },
          {
            type: 'text',
            heading: '驗證、更新與登出',
            paragraphs: [
              '若要確認安裝成功，從 MCP client 呼叫 get_scope_policy。它不需要 LINE 登入，能證明本機資料庫可以開啟。執行 npx @rikaidev/yomi status 也會回報執行環境狀態。',
              '更新時下載最新的 .mcpb 套件，或讓 npx 取得最新 npm 版本。若要撤銷工作階段並清除儲存的憑證，呼叫 logout 或執行 npx @rikaidev/yomi logout。',
            ],
          },
        ],
        faq: {
          heading: '常見問題',
          items: [
            { q: 'Claude Desktop 套件需要 Node.js 嗎？', a: '不需要。Claude Desktop 為 .mcpb 套件內含自己的 Node 執行環境。npm 路徑（npx @rikaidev/yomi）則需要 Node.js v22.13 以上（不含 v23.0–v23.3）。' },
            { q: '哪些平台有一鍵套件？', a: '最新 release 提供 macOS Apple Silicon 的 yomi-darwin-arm64.mcpb、Windows 的 yomi-win32-x64.mcpb 與 Linux x64 的 yomi-linux-x64.mcpb。其他平台可使用 npm 路徑。' },
            { q: '如何用 Yomi 登入 LINE？', a: '以 method email 或 qr、identity secondary 呼叫 login。開始前請先在手機開啟設定 › 我的帳號 › 允許自其他裝置登入。再呼叫 login_complete 完成流程；email 表單不會把你的密碼當作工具參數傳入。' },
            { q: 'Yomi 免費嗎？', a: '是。Yomi 是 MIT 授權的開源專案，原始碼在 GitHub，也可從 npm 免費安裝。' },
            { q: 'Yomi 可以用在 Claude Code、Cursor 或 Codex 嗎？', a: '可以。任何能執行 stdio MCP server 的本機 client 都能啟動 npx @rikaidev/yomi。README 提供 Claude Code、Cursor、VS Code、opencode、Codex、Cline、Windsurf、Amp、Goose 與 Grok 的可直接複製設定。' },
          ],
        },
        cta: CTA_ZH,
      },
    },
  },
  {
    slug: 'line-bot-mcp-vs-yomi',
    priority: '0.9',
    paths: { en: '/yomi/line-bot-mcp-vs-yomi/', zh: '/yomi/zh-tw/line-bot-mcp-vs-yomi/' },
    locales: {
      en: {
        title: 'LINE Bot MCP vs Yomi — Which LINE MCP Server Fits Your Account?',
        description: 'Compare LINE official Bot MCP server with Yomi. The official Bot MCP works with LINE Official Accounts and the Messaging API; Yomi works with your own personal LINE account.',
        keywords: 'LINE Bot MCP, LINE MCP server, LINE Official Account, Yomi, personal LINE, Messaging API, LINE AI agent',
        ogTitle: 'LINE Bot MCP vs Yomi — which fits your account?',
        ogDescription: 'The official LINE Bot MCP works with LINE Official Accounts. Yomi connects your own personal LINE account to a local AI agent.',
        ogImageAlt: 'LINE Bot MCP vs Yomi',
        twitterTitle: 'LINE Bot MCP vs Yomi — which fits your account?',
        twitterDescription: 'Official Bot MCP for Official Accounts; Yomi for your personal LINE chats.',
        schemaHeadline: 'LINE Bot MCP vs Yomi: Which LINE MCP Server Fits Your Account?',
        breadcrumbName: 'LINE Bot MCP vs Yomi',
        breadcrumbAria: 'Breadcrumb',
        homeHref: '/yomi/',
        hero: {
          eyebrow: 'COMPARISON · LINE BOT MCP VS YOMI',
          h1: 'LINE Bot MCP vs Yomi: which one connects your account?',
          lead: 'Both are LINE MCP servers, but they connect AI agents to different things. The official Bot MCP server operates a LINE Official Account through the Messaging API. Yomi signs in to your own personal LINE account.',
          answerLabel: 'The short answer:',
          answerText: 'Use the official LINE Bot MCP when you run a LINE Official Account with the Messaging API. Use Yomi when a local AI agent needs to read, search, and reply to conversations in your existing personal LINE account.',
        },
        sections: [
          {
            type: 'compare',
            id: 'compare',
            eyebrow: 'COMPARISON',
            heading: 'Official Bot MCP vs Yomi',
            headers: ['Aspect', 'Official LINE Bot MCP', 'Yomi', 'Practical impact'],
            rows: [
              ['LINE account', 'LINE Official Account (bot)', 'Your personal LINE account', 'The Bot MCP cannot read existing personal chats; Yomi reads the chats you already have.'],
              ['Connection', 'Messaging API with channel access token and webhook', 'Secondary device login; Yomi speaks LINE protocol directly', 'Yomi needs no bot account, channel token, or webhook.'],
              ['AI client', 'An MCP client connected to the bot tooling', 'Local MCP client such as Claude Desktop, Claude Code, Cursor, or Codex', 'Yomi runs on your own computer and exposes 52 MCP tools over stdio.'],
              ['Message encryption', 'Messages handled through the Messaging API', 'Letter Sealing (E2EE) decrypted on your device', 'Yomi keeps decryption and its search index local.'],
              ['History', 'Events delivered to the bot through the API', 'Conversations visible to a secondary device; older 1:1 history may be missing', 'Yomi reports missing decryption material instead of inventing content.'],
              ['Account risk', 'Governed by LINE Official Account and Messaging API policies', 'Unofficial; an extra client may conflict with LINE Terms of Service', 'Use Yomi with your own account and evaluate the risk.'],
            ],
          },
          {
            type: 'text',
            heading: 'What the official LINE Bot MCP is for',
            paragraphs: [
              'The official LINE Bot MCP server is built around LINE Official Accounts and the Messaging API. It lets an AI agent work with a brand or service bot: replies, pushes, rich menus, and broadcasts to users who added the Official Account.',
              'That model is excellent for customer service, notifications, and bot workflows. It does not connect to the personal chats in your own LINE app, because those conversations are not delivered through the Messaging API.',
            ],
          },
          {
            type: 'text',
            heading: 'What Yomi is for',
            paragraphs: [
              'Yomi is an open-source personal LINE MCP server. It logs in as a secondary device on your own account, handles LINE protocol and Letter Sealing (E2EE) messages directly, and exposes your conversations to a local AI agent through 52 MCP tools.',
              'With Yomi, an agent can summarize unread conversations, search across chats, read and send encrypted media, manage read receipts and reactions, and look up the context around a message. The search index and decryption stay on your computer.',
            ],
          },
          {
            type: 'text',
            heading: 'When each one fits',
            paragraphs: [],
            bullets: [
              'Choose the official LINE Bot MCP for a LINE Official Account, customer support automation, or broadcast notifications driven by the Messaging API.',
              'Choose Yomi when the AI agent should work with your existing personal LINE chats on your own machine.',
              'Choose desktop UI automation only if you must drive the LINE desktop app itself; it depends on window state and is fragile compared with an explicit MCP tool surface.',
              'You can use both: an Official Account bot for your business and Yomi for your personal account.',
            ],
          },
          {
            type: 'text',
            heading: 'Limits and risk',
            paragraphs: [
              'Yomi is an independent, unofficial project and is not affiliated with or endorsed by LINE. Running an additional client may conflict with LINE Terms of Service and can carry rate-limiting or account-suspension risk.',
              'LINE may withhold older one-to-one history or superseded group encryption keys from a secondary device. Yomi returns an explicit missing_decrypt_material error instead of fabricating placeholders.',
            ],
          },
        ],
        faq: {
          heading: 'Frequently asked questions',
          items: [
            { q: 'Can the official LINE Bot MCP read my personal LINE chats?', a: 'No. The official Bot MCP works with LINE Official Accounts through the Messaging API. Your existing personal chats are not part of that channel.' },
            { q: 'Does Yomi need a LINE Official Account or a bot?', a: 'No. Yomi logs in as a secondary device on your own LINE account. There is no bot account, channel access token, or webhook to create.' },
            { q: 'Can I use the official Bot MCP and Yomi at the same time?', a: 'Yes. They connect to different accounts: the Bot MCP works with a LINE Official Account, and Yomi works with your personal LINE account.' },
            { q: 'Which one should I choose for reading unread personal messages?', a: 'Yomi. The official Bot MCP does not see personal chats; Yomi exposes unread conversations, message search, and replies from your own account to your local MCP client.' },
          ],
        },
        cta: CTA_EN,
      },
      zh: {
        title: 'LINE Bot MCP 與 Yomi 差在哪？官方 Bot 與個人 LINE 的比較',
        description: '比較 LINE 官方 Bot MCP 與 Yomi：官方 Bot MCP 透過 Messaging API 操作 LINE Official Account，Yomi 則連接你自己的個人 LINE 帳號。',
        keywords: 'LINE Bot MCP, LINE MCP server, LINE Official Account, Yomi, 個人 LINE, Messaging API, LINE AI agent',
        ogTitle: 'LINE Bot MCP 與 Yomi 差在哪？',
        ogDescription: '官方 LINE Bot MCP 操作 LINE Official Account；Yomi 把你自己的個人 LINE 帳號接給本機 AI agent。',
        ogImageAlt: 'LINE Bot MCP 與 Yomi 的比較',
        twitterTitle: 'LINE Bot MCP 與 Yomi 差在哪？',
        twitterDescription: '官方 Bot MCP 對應 Official Account；Yomi 對應個人 LINE 對話。',
        schemaHeadline: 'LINE Bot MCP 與 Yomi：哪一種 LINE MCP Server 適合你的帳號？',
        breadcrumbName: 'LINE Bot MCP 與 Yomi',
        breadcrumbAria: '麵包屑',
        homeHref: '/yomi/zh-tw/',
        hero: {
          eyebrow: 'COMPARISON · LINE BOT MCP VS YOMI',
          h1: 'LINE Bot MCP 與 Yomi 差在哪？',
          lead: '兩者都是 LINE MCP server，但連接的對象不同：官方 Bot MCP server 透過 Messaging API 操作 LINE Official Account；Yomi 以次要裝置登入你自己的個人 LINE 帳號。',
          answerLabel: '快速結論：',
          answerText: '經營 LINE Official Account 並使用 Messaging API 時選官方 Bot MCP；要讓本機 AI agent 讀取、搜尋、回覆你既有個人 LINE 對話時選 Yomi。',
        },
        sections: [
          {
            type: 'compare',
            id: 'compare',
            eyebrow: 'COMPARISON',
            heading: '官方 Bot MCP 與 Yomi 的差異',
            headers: ['面向', 'LINE 官方 Bot MCP', 'Yomi', '實際影響'],
            rows: [
              ['LINE 帳號', 'LINE Official Account（機器人）', '你自己的個人 LINE 帳號', 'Bot MCP 無法讀取既有的個人聊天；Yomi 讀取你原本就有的對話。'],
              ['連接方式', 'Messaging API，搭配 channel access token 與 webhook', '以次要裝置登入；Yomi 直接處理 LINE 協定', 'Yomi 不需要 Bot 帳號、channel token 或 webhook。'],
              ['AI client', '連到機器人工具鏈的 MCP client', '本機 MCP client，如 Claude Desktop、Claude Code、Cursor 或 Codex', 'Yomi 在你自己的電腦執行，透過 stdio 提供 52 個 MCP 工具。'],
              ['訊息加密', '透過 Messaging API 處理訊息', 'Letter Sealing（E2EE）在你的裝置上解密', 'Yomi 將解密與搜尋索引留在本機。'],
              ['歷史記錄', 'API 送給機器人的事件', '次要裝置可看到的對話；較舊的一對一歷史可能缺少', 'Yomi 明確回報缺少解密材料，不捏造內容。'],
              ['帳號風險', '受 LINE Official Account 與 Messaging API 政策規範', '非官方；額外用戶端可能違反 LINE 服務條款', '請只用於自己的帳號並自行評估風險。'],
            ],
          },
          {
            type: 'text',
            heading: 'LINE 官方 Bot MCP 適合什麼',
            paragraphs: [
              'LINE 官方 Bot MCP server 圍繞 LINE Official Account 與 Messaging API 設計，讓 AI agent 操作品牌或服務機器人：回覆、推播、圖文選單，以及對加入 Official Account 的使用者廣播。',
              '這個模式非常適合客服、通知與機器人流程，但它不會連接你個人 LINE App 裡的聊天，因為那些對話不會透過 Messaging API 傳送。',
            ],
          },
          {
            type: 'text',
            heading: 'Yomi 適合什麼',
            paragraphs: [
              'Yomi 是開源的個人 LINE MCP server，以次要裝置登入你自己的帳號，直接處理 LINE 協定與 Letter Sealing（E2EE）訊息，並透過 52 個 MCP 工具把你既有的對話提供給本機 AI agent。',
              '有了 Yomi，agent 可以摘要未讀對話、跨聊天搜尋、讀取與傳送加密媒體、處理已讀回條與回應，並查看訊息前後的脈絡。搜尋索引與解密都留在你的電腦上。',
            ],
          },
          {
            type: 'text',
            heading: '各自適合的情況',
            paragraphs: [],
            bullets: [
              '需要 LINE Official Account、客服自動化或 Messaging API 廣播通知時，選官方 LINE Bot MCP。',
              '希望 AI agent 在自己電腦上處理既有個人 LINE 對話時，選 Yomi。',
              '只有必須直接操作 LINE 桌面 App 時才考慮桌面 UI 自動化；它依賴視窗狀態，比明確的 MCP 工具介面脆弱。',
              '兩者可以並用：官方帳號機器人用於業務，Yomi 用於個人帳號。',
            ],
          },
          {
            type: 'text',
            heading: '限制與風險',
            paragraphs: [
              'Yomi 是獨立的非官方專案，與 LINE 沒有關聯或背書。使用額外用戶端可能違反 LINE 服務條款，並帶來限流或帳號停權風險。',
              'LINE 不一定會把較舊的一對一歷史或已輪替的群組加密金鑰提供給次要裝置。Yomi 會明確回報 missing_decrypt_material 錯誤，不會捏造佔位內容。',
            ],
          },
        ],
        faq: {
          heading: '常見問題',
          items: [
            { q: 'LINE 官方 Bot MCP 能讀取我的個人 LINE 聊天嗎？', a: '不能。官方 Bot MCP 透過 Messaging API 操作 LINE Official Account，你既有的個人聊天不屬於那個通道。' },
            { q: 'Yomi 需要 LINE Official Account 或機器人嗎？', a: '不需要。Yomi 以次要裝置登入你自己的 LINE 帳號，不需建立 Bot 帳號、channel access token 或 webhook。' },
            { q: '可以同時使用官方 Bot MCP 與 Yomi 嗎？', a: '可以。兩者連接不同帳號：Bot MCP 對應 LINE Official Account，Yomi 對應你的個人 LINE 帳號。' },
            { q: '只想讀取個人未讀訊息，該選哪一個？', a: '選 Yomi。官方 Bot MCP 看不到個人聊天；Yomi 會把你個人帳號的未讀對話、訊息搜尋與回覆提供給本機 MCP client。' },
          ],
        },
        cta: CTA_ZH,
      },
    },
  },
  {
    slug: 'tools',
    priority: '0.9',
    paths: { en: '/yomi/tools/', zh: '/yomi/zh-tw/tools/' },
    locales: {
      en: {
        title: 'Yomi MCP Tools Reference — 52 LINE Tools for AI Agents',
        description: 'Reference for all 52 Yomi MCP tools: reading unread LINE chats, searching messages, sending encrypted media, managing contacts and groups, style rules, and persona memory.',
        keywords: 'Yomi MCP tools, LINE MCP server tools, MCP tool list, search_messages, get_unread_digest, LINE AI agent',
        ogTitle: 'Yomi MCP tools — 52 LINE tools for AI agents',
        ogDescription: 'All 52 Yomi MCP tools grouped by session, reading, sending, contacts, search, and style memory.',
        ogImageAlt: 'Yomi MCP tools reference',
        twitterTitle: 'Yomi MCP tools reference — 52 tools',
        twitterDescription: 'Session, reading, sending, contacts, search, and style tools in one reference.',
        schemaHeadline: 'Yomi MCP Tools Reference — 52 LINE Tools for AI Agents',
        breadcrumbName: 'Tools reference',
        breadcrumbAria: 'Breadcrumb',
        homeHref: '/yomi/',
        hero: {
          eyebrow: 'REFERENCE · 52 MCP TOOLS',
          h1: 'The 52 MCP tools Yomi exposes to your AI agent',
          lead: 'Yomi gives an MCP client explicit, typed tools instead of screen scraping. Read tools use TOON to keep large results compact; small status and write results return compact JSON.',
          answerLabel: 'The short answer:',
          answerText: 'Yomi ships 52 MCP tools across six groups: session, reading and insight, sending and reactions, contacts and groups, search and privacy scope, and style or persona memory.',
        },
        sections: [
          {
            type: 'tools',
            heading: 'Tool reference by group',
            tableHeaders: ['Tool', 'What it does'],
            groups: TOOL_GROUPS_EN,
          },
        ],
        faq: {
          heading: 'Frequently asked questions',
          items: [
            { q: 'How many tools does Yomi provide?', a: 'Yomi provides 52 MCP tools across six groups: session, reading and insight, sending and reactions, contacts and groups, search and privacy scope, and style or persona memory.' },
            { q: 'Do the tools run through LINE or locally?', a: 'Reading and sending tools communicate with LINE through your logged-in session. Search, scope, and privacy tools operate on Yomi local SQLite database; get_scope_policy works without a LINE login.' },
            { q: 'What format do tool results use?', a: 'Large read results use TOON to reduce tokens. Small status and write results return compact JSON, and errors are plain text.' },
            { q: 'Are sending tools real actions?', a: 'Yes. Sending, editing, reaction, and group tools take effect immediately in LINE. Decide with your client permission model which tools an agent may call.' },
          ],
        },
        cta: CTA_EN,
      },
      zh: {
        title: 'Yomi MCP 工具參考 — 52 個 LINE 工具完整列表',
        description: 'Yomi 全部 52 個 MCP 工具參考：讀取未讀 LINE 對話、搜尋訊息、傳送加密媒體、管理聯絡人與群組、風格規則與人物記憶。',
        keywords: 'Yomi MCP 工具, LINE MCP server 工具, MCP 工具列表, search_messages, get_unread_digest, LINE AI agent',
        ogTitle: 'Yomi MCP 工具參考 — 52 個 LINE 工具',
        ogDescription: '52 個 Yomi MCP 工具，依工作階段、讀取、傳送、聯絡人、搜尋與風格記憶分組。',
        ogImageAlt: 'Yomi MCP 工具參考',
        twitterTitle: 'Yomi MCP 工具參考 — 52 個工具',
        twitterDescription: '工作階段、讀取、傳送、聯絡人、搜尋與風格工具一次看完。',
        schemaHeadline: 'Yomi MCP 工具參考 — 52 個 LINE 工具完整列表',
        breadcrumbName: '工具參考',
        breadcrumbAria: '麵包屑',
        homeHref: '/yomi/zh-tw/',
        hero: {
          eyebrow: 'REFERENCE · 52 MCP TOOLS',
          h1: 'Yomi 提供給 AI agent 的 52 個 MCP 工具',
          lead: 'Yomi 提供明確、具型的 MCP 工具介面，而不是模擬畫面操作。大量讀取結果以 TOON 壓縮，小型狀態與寫入結果回傳精簡 JSON。',
          answerLabel: '快速結論：',
          answerText: 'Yomi 提供 52 個 MCP 工具，分為六組：工作階段、讀取與洞察、傳送與回應、聯絡人與群組、搜尋與隱私範圍、風格與人物記憶。',
        },
        sections: [
          {
            type: 'tools',
            heading: '各組工具參考',
            tableHeaders: ['工具', '功能'],
            groups: TOOL_GROUPS_ZH,
          },
        ],
        faq: {
          heading: '常見問題',
          items: [
            { q: 'Yomi 提供多少個工具？', a: 'Yomi 提供 52 個 MCP 工具，分為六組：工作階段、讀取與洞察、傳送與回應、聯絡人與群組、搜尋與隱私範圍、風格與人物記憶。' },
            { q: '這些工具是透過 LINE 還是在本機執行？', a: '讀取與傳送工具會透過你已登入的工作階段與 LINE 通訊。搜尋、範圍與隱私工具則操作 Yomi 的本機 SQLite 資料庫；get_scope_policy 不需 LINE 登入即可使用。' },
            { q: '工具結果使用什麼格式？', a: '大量讀取結果使用 TOON 以減少 token；小型狀態與寫入結果回傳精簡 JSON，錯誤則為純文字。' },
            { q: '傳送類工具會真的改變 LINE 內容嗎？', a: '會。傳送、編輯、回應與群組工具會立即在 LINE 生效。請透過你的 client 權限模型決定 agent 可以呼叫哪些工具。' },
          ],
        },
        cta: CTA_ZH,
      },
    },
  },
  {
    slug: 'security',
    priority: '0.8',
    paths: { en: '/yomi/security/', zh: '/yomi/zh-tw/security/' },
    locales: {
      en: {
        title: 'Yomi Security and E2EE — How Your LINE Data Stays Local',
        description: 'How Yomi handles LINE Letter Sealing (E2EE), local decryption on your device, the on-device SQLite search index, credential storage, and chat-level privacy denylists.',
        keywords: 'Yomi security, LINE E2EE, Letter Sealing, local-first MCP server, LINE privacy, on-device decryption',
        ogTitle: 'Yomi security and E2EE — your LINE data stays local',
        ogDescription: 'Letter Sealing decryption, a local SQLite search index, and chat-level privacy controls.',
        ogImageAlt: 'Yomi security and E2EE',
        twitterTitle: 'Yomi security and E2EE',
        twitterDescription: 'Local decryption, local search index, and chat-level privacy controls.',
        schemaHeadline: 'Yomi Security and E2EE — How Your LINE Data Stays Local',
        breadcrumbName: 'Security',
        breadcrumbAria: 'Breadcrumb',
        homeHref: '/yomi/',
        hero: {
          eyebrow: 'SECURITY · LOCAL-FIRST · E2EE',
          h1: 'Your LINE messages are decrypted on your device',
          lead: 'Yomi is local-first by design: it signs in as a secondary device on your own account, decrypts Letter Sealing messages on your computer, and indexes them in a local SQLite database that stays on disk.',
          answerLabel: 'The short answer:',
          answerText: 'Messages and media are decrypted and indexed locally. Yomi talks to LINE to access your account, and the optional one-time embedding model download fetches weights only. No message content is uploaded by Yomi.',
        },
        sections: [
          {
            type: 'text',
            heading: 'What stays on your computer',
            paragraphs: [
              'Yomi decrypts LINE Letter Sealing (E2EE) messages and media on your device and stores its cross-conversation search index in a local SQLite file (data/search-index.db). The database is gitignored and never uploaded by Yomi.',
              'Credentials live in the platform credential store where available (macOS Keychain), with a local JSON fallback. Session tokens, refresh tokens, certificates, and the E2EE keychain are only used to talk to LINE from your machine.',
              'When multiple MCP clients connect, Yomi runs one shared local daemon over a Unix socket or Windows named pipe so it does not open duplicate LINE sessions.',
            ],
          },
          {
            type: 'cards',
            heading: 'How decryption works',
            items: [
              { label: '01 · SECONDARY DEVICE', title: 'Sign in with your own account', body: 'Yomi signs in as a secondary device (or primary if you choose). It does not create or rotate LINE group keys.' },
              { label: '02 · LETTER SEALING', title: 'Decrypt E2EE locally', body: 'Pairwise and group messages decrypt on your device with keys synced during pairing. Media decrypts through the same account keychain.' },
              { label: '03 · HONEST ERRORS', title: 'Report missing keys', body: 'When LINE withholds an older key epoch or older 1:1 history, Yomi returns an explicit missing_decrypt_material error instead of inventing placeholders.' },
              { label: '04 · LOCAL INDEX', title: 'Search without the cloud', body: 'Search uses SQLite FTS5 keyword ranking and optional local embeddings. Nothing leaves your machine; the query runs on your CPU.' },
            ],
          },
          {
            type: 'text',
            heading: 'The one network call outside LINE',
            paragraphs: [
              'The first semantic search or indexing run may download the embedding model onnx-community/embeddinggemma-2-ONNX (about 90 MB) from HuggingFace and cache it locally. The download carries model weights only: no message content and no LINE data. After that, search runs offline, and inference runs locally in a separate process while the machine is idle.',
              'For an air-gapped setup, pre-populate the transformers.js cache before the first search, or stay with keyword search.',
            ],
          },
          {
            type: 'text',
            heading: 'Chat-level privacy controls',
            paragraphs: [
              'Yomi indexes conversations locally by default so search works across chats. You can exclude any conversation with exclude_chats: excluded chats are skipped by collection and search, and already-indexed local data is deleted.',
              'include_chats re-allows a chat for future capture but does not restore purged data. list_excluded_chats shows the current denylist, and get_scope_policy returns the data-capture policy without requiring a LINE login.',
            ],
          },
          {
            type: 'text',
            heading: 'Limits and risks you should know',
            paragraphs: [
              'Yomi is unofficial and not affiliated with LINE. Running an additional client may conflict with LINE Terms of Service and can carry rate-limiting or account-suspension risk. Use it only with your own account.',
              'LINE may not give a secondary device older one-to-one history or superseded group encryption keys. Yomi reports missing decryption material instead of fabricating content.',
              'Read PRIVACY.md and call get_scope_policy in the repository for the full data-capture disclosure.',
            ],
          },
        ],
        faq: {
          heading: 'Frequently asked questions',
          items: [
            { q: 'Does Yomi send LINE messages to the cloud?', a: 'No. Yomi decrypts messages and media on your device and keeps its search index local. It communicates with LINE to access your account; the only optional third-party call downloads embedding model weights from HuggingFace, with no LINE content.' },
            { q: 'Where does Yomi store credentials?', a: 'In the platform credential store where available (macOS Keychain), with a local JSON fallback. logout revokes the session server-side and clears stored credentials.' },
            { q: 'Can I exclude a chat from local indexing?', a: 'Yes. exclude_chats adds a chat to the privacy denylist and deletes its already-indexed local data; list_excluded_chats and get_scope_policy show the current policy.' },
            { q: 'Why do some messages fail to decrypt?', a: 'A secondary device may not receive older one-to-one history or superseded group encryption keys. Yomi returns an explicit missing_decrypt_material error instead of inventing content.' },
            { q: 'Is Yomi official?', a: 'No. Yomi is an independent open-source project, not affiliated with or endorsed by LINE. Using it may conflict with LINE Terms of Service.' },
          ],
        },
        cta: CTA_EN,
      },
      zh: {
        title: 'Yomi 安全性與 E2EE — LINE 資料如何留在本機',
        description: 'Yomi 如何處理 LINE Letter Sealing（E2EE）、裝置端解密、本機 SQLite 搜尋索引、憑證儲存與對話層級隱私排除清單。',
        keywords: 'Yomi 安全性, LINE E2EE, Letter Sealing, local-first MCP server, LINE 隱私, 裝置端解密',
        ogTitle: 'Yomi 安全性與 E2EE — 你的 LINE 資料留在本機',
        ogDescription: 'Letter Sealing 解密、本機 SQLite 搜尋索引與對話層級隱私控制。',
        ogImageAlt: 'Yomi 安全性與 E2EE',
        twitterTitle: 'Yomi 安全性與 E2EE',
        twitterDescription: '本機解密、本機搜尋索引與對話層級隱私控制。',
        schemaHeadline: 'Yomi 安全性與 E2EE — LINE 資料如何留在本機',
        breadcrumbName: '安全性',
        breadcrumbAria: '麵包屑',
        homeHref: '/yomi/zh-tw/',
        hero: {
          eyebrow: 'SECURITY · LOCAL-FIRST · E2EE',
          h1: '你的 LINE 訊息在裝置上解密',
          lead: 'Yomi 採 local-first 設計：以次要裝置登入你自己的 LINE 帳號，在電腦上解密 Letter Sealing 訊息，並寫入留在本機磁碟的 SQLite 資料庫。',
          answerLabel: '快速結論：',
          answerText: '訊息與媒體都在本機解密與索引。Yomi 會與 LINE 通訊以存取帳號；唯一非 LINE 的連線是選擇性下載 embedding 模型權重，不包含任何訊息內容。',
        },
        sections: [
          {
            type: 'text',
            heading: '什麼留在你的電腦上',
            paragraphs: [
              'Yomi 在你的裝置上解密 LINE Letter Sealing（E2EE）訊息與媒體，並把跨對話搜尋索引存放在本機 SQLite 檔案（data/search-index.db）。資料庫已列入 gitignore，Yomi 不會上傳它。',
              '憑證儲存在平台提供的憑證存放區（macOS 為 Keychain），並有本機 JSON 備援。Session token、refresh token、憑證與 E2EE keychain 只用來從你的機器與 LINE 通訊。',
              '多個 MCP client 連線時，Yomi 會透過 Unix socket 或 Windows named pipe 共用一個本機 daemon，避免開啟重複的 LINE 工作階段。',
            ],
          },
          {
            type: 'cards',
            heading: '解密如何運作',
            items: [
              { label: '01 · SECONDARY DEVICE', title: '使用自己的帳號登入', body: 'Yomi 以次要裝置登入（也可選擇 primary）。它不會建立或輪替 LINE 群組金鑰。' },
              { label: '02 · LETTER SEALING', title: '在本機解密 E2EE', body: '一對一與群組訊息以配對時同步的金鑰在你的裝置上解密；媒體也透過同一帳號 keychain 解密。' },
              { label: '03 · HONEST ERRORS', title: '缺金鑰就明確回報', body: '當 LINE 未提供較舊的金鑰週期或舊的一對一歷史，Yomi 回傳明確的 missing_decrypt_material 錯誤，不會捏造佔位內容。' },
              { label: '04 · LOCAL INDEX', title: '不經雲端完成搜尋', body: '搜尋使用 SQLite FTS5 關鍵字排序與可選的本機 embedding。沒有任何資料離開你的機器，查詢在你的 CPU 上執行。' },
            ],
          },
          {
            type: 'text',
            heading: 'LINE 之外唯一的網路連線',
            paragraphs: [
              '第一次語意搜尋或索引時，可能會從 HuggingFace 下載 embedding 模型 onnx-community/embeddinggemma-2-ONNX（約 90 MB）並快取在本機。下載的只有模型權重，不含訊息內容與 LINE 資料。之後搜尋可離線執行，推論會在機器閒置時於獨立程序於本機執行。',
              '若需要氣隙環境，可在第一次搜尋前預先放入 transformers.js 快取，或只使用關鍵字搜尋。',
            ],
          },
          {
            type: 'text',
            heading: '對話層級的隱私控制',
            paragraphs: [
              'Yomi 預設會在本機索引對話，讓搜尋能跨聊天使用。你可以用 exclude_chats 排除任何對話：被排除的對話會跳過收集與搜尋，且已索引的本機資料會被刪除。',
              'include_chats 會重新允許未來擷取該對話，但不會恢復已清除的資料。list_excluded_chats 顯示目前的排除清單，get_scope_policy 則回傳資料擷取政策，且不需 LINE 登入。',
            ],
          },
          {
            type: 'text',
            heading: '使用前必須知道的限制與風險',
            paragraphs: [
              'Yomi 是非官方專案，與 LINE 沒有關聯。使用額外用戶端可能違反 LINE 服務條款，並帶來限流或帳號停權風險。請只用於自己的帳號。',
              'LINE 不一定會把較舊的一對一歷史或已輪替的群組加密金鑰提供給次要裝置。Yomi 會回報缺少解密材料，不會捏造內容。',
              '完整的資料擷取揭露請閱讀 repository 中的 PRIVACY.md，並呼叫 get_scope_policy。',
            ],
          },
        ],
        faq: {
          heading: '常見問題',
          items: [
            { q: 'Yomi 會把 LINE 訊息送到雲端嗎？', a: '不會。Yomi 在你的裝置上解密訊息與媒體，搜尋索引也留在本機。它會與 LINE 通訊以存取帳號；唯一可能連到第三方的動作是從 HuggingFace 下載 embedding 模型權重，不包含 LINE 內容。' },
            { q: 'Yomi 把憑證存在哪裡？', a: '存在平台提供的憑證存放區（macOS 為 Keychain），並有本機 JSON 備援。logout 會在伺服器端撤銷工作階段並清除儲存的憑證。' },
            { q: '可以排除某個對話不被本機索引嗎？', a: '可以。exclude_chats 會把對話加入隱私排除清單並刪除已索引的本機資料；list_excluded_chats 與 get_scope_policy 會顯示目前政策。' },
            { q: '為什麼有些訊息無法解密？', a: '次要裝置可能拿不到較舊的一對一歷史或已輪替的群組加密金鑰。Yomi 會回傳明確的 missing_decrypt_material 錯誤，不會捏造內容。' },
            { q: 'Yomi 是官方專案嗎？', a: '不是。Yomi 是獨立的開源專案，與 LINE 沒有關聯或背書。使用它可能違反 LINE 服務條款。' },
          ],
        },
        cta: CTA_ZH,
      },
    },
  },
  {
    slug: 'changelog',
    priority: '0.6',
    paths: { en: '/yomi/changelog/', zh: '/yomi/zh-tw/changelog/' },
    locales: {
      en: {
        title: 'Yomi Changelog — Release History for the LINE MCP Server',
        description: 'Release notes for Yomi, the personal LINE MCP server: version history from v0.7.34 back to v0.7.27, with features, fixes, performance work, and refactors.',
        keywords: 'Yomi changelog, Yomi releases, LINE MCP server updates, @rikaidev/yomi versions',
        ogTitle: 'Yomi changelog — release history',
        ogDescription: 'Version history from v0.7.34 back to v0.7.27 for the personal LINE MCP server.',
        ogImageAlt: 'Yomi changelog',
        twitterTitle: 'Yomi changelog — release history',
        twitterDescription: 'Recent Yomi releases, fixes, and performance work.',
        schemaHeadline: 'Yomi Changelog — Release History for the LINE MCP Server',
        breadcrumbName: 'Changelog',
        breadcrumbAria: 'Breadcrumb',
        homeHref: '/yomi/',
        hero: {
          eyebrow: 'CHANGELOG · RELEASE HISTORY',
          h1: 'What changed in Yomi',
          lead: 'Every release ships as an npm package and GitHub release with Claude Desktop bundles. This page lists the recent release notes; the latest version is always on GitHub.',
          answerLabel: 'Latest release:',
          answerText: 'v0.7.34 on 2026-12-26: publish the manifest to the official MCP Registry under the exact RikaiDev namespace.',
        },
        sections: [
          {
            type: 'changelog',
            heading: 'Recent releases',
            entries: changelogEntries('en'),
          },
        ],
        faq: null,
        cta: CTA_EN,
      },
      zh: {
        title: 'Yomi 更新紀錄 — LINE MCP Server 版本歷史',
        description: 'Yomi 個人 LINE MCP server 的版本更新紀錄：從 v0.7.34 回溯至 v0.7.27，包含功能、修正、效能與重構。',
        keywords: 'Yomi 更新紀錄, Yomi releases, LINE MCP server 更新, @rikaidev/yomi 版本',
        ogTitle: 'Yomi 更新紀錄 — 版本歷史',
        ogDescription: '個人 LINE MCP server 從 v0.7.34 回溯至 v0.7.27 的版本歷史。',
        ogImageAlt: 'Yomi 更新紀錄',
        twitterTitle: 'Yomi 更新紀錄 — 版本歷史',
        twitterDescription: 'Yomi 近期版本、修正與效能工作。',
        schemaHeadline: 'Yomi 更新紀錄 — LINE MCP Server 版本歷史',
        breadcrumbName: '更新紀錄',
        breadcrumbAria: '麵包屑',
        homeHref: '/yomi/zh-tw/',
        hero: {
          eyebrow: 'CHANGELOG · RELEASE HISTORY',
          h1: 'Yomi 的版本更新',
          lead: '每次發佈同步提供 npm 套件、GitHub release 與 Claude Desktop 套件。本頁整理近期版本說明，最新版本請見 GitHub。',
          answerLabel: '最新版本：',
          answerText: 'v0.7.34（2026-12-26）：以正確的 RikaiDev 命名空間在官方 MCP Registry 發佈 manifest。',
        },
        sections: [
          {
            type: 'changelog',
            heading: '近期版本',
            entries: changelogEntries('zh'),
          },
        ],
        faq: null,
        cta: CTA_ZH,
      },
    },
  },
];

export const TOOL_NAME_GROUPS = TOOL_NAMES;
