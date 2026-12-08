(() => {
  const SUPPORT_EMAIL = "manao290495@gmail.com";

  const LANGUAGES = [
    { code: "en", short: "EN", label: "English", dir: "ltr" },
    { code: "zh", short: "中文", label: "简体中文", dir: "ltr" },
    { code: "ja", short: "日本語", label: "日本語", dir: "ltr" },
    { code: "th", short: "ไทย", label: "ไทย", dir: "ltr" },
    { code: "fr", short: "FR", label: "Français", dir: "ltr" },
    { code: "es", short: "ES", label: "Español", dir: "ltr" },
    { code: "ru", short: "RU", label: "Русский", dir: "ltr" },
    { code: "ar", short: "العربية", label: "العربية", dir: "rtl" }
  ];

  const T = {
    en: {
      page_title_support: "Snippy for macOS — Support",
      page_title_privacy: "Snippy for macOS — Privacy Policy",
      skip: "Skip to main content",
      nav_support: "Support",
      nav_privacy: "Privacy",
      nav_contact: "Contact",
      lang_label: "Language",

      // Support page
      s_meta: "Version 1.3.0 · macOS 14+ · Apple Silicon",
      s_title: "Snippy Support",
      s_lead: "Setup guide, default shortcuts, purchase help, and direct developer support for Snippy — native on-device screenshots, in-place markup, floating desktop pins, and 9-language offline OCR.",
      btn_email: "Email Support",
      btn_privacy: "Privacy Policy",
      sec_quickstart: "Quick Setup",
      step1_t: "Enable Screen Recording",
      step1_d: "Allow Snippy in <em>System Settings → Privacy &amp; Security → Screen &amp; System Audio Recording</em>.",
      step2_t: "Capture Instantly",
      step2_d: "Press <kbd>⌃⇧A</kbd> for smart area capture, or trigger any mode from the menu bar icon.",
      step3_t: "Recall &amp; Search Offline",
      step3_d: "Open Recent Captures with <kbd>⌃⇧R</kbd> and start typing to search text across 9 offline languages.",

      sec_ref: "Reference &amp; Default Shortcuts",
      ref1_t: "Smart Capture &amp; Loupe",
      ref1_d: "Freeze displays at full Retina resolution with smart region detection and window snapping. Toggle the <strong>15×15 Pixel Loupe</strong> to inspect pixels and press <kbd>C</kbd> to copy the exact <code>#HEX</code> code.",
      sc_area: "Area",
      sc_win: "Window",
      sc_full: "Full Screen",
      sc_scroll: "Scrolling",
      ref2_t: "In-Place Markup",
      ref2_d: "Annotate directly over the frozen capture without opening separate windows: lossless crop and rotate, numbered step badges, 5 arrow styles, 5 shape presets, 7 text callouts, pixelate/Gaussian mosaic redaction, and full <kbd>⌘Z</kbd> undo/redo.",
      ref3_t: "Arc Fan &amp; Blue Rail",
      ref3_d: "Switch between the Dock-style <strong>Arc Fan</strong> and right-edge <strong>Blue Rail</strong> preview slider via <kbd>⌃⇧R</kbd> or a Hot Corner. Search cached captures locally with PP-OCRv5 across <strong>EN · 简 · 繁 · 日 · FR · ES · RU · ไทย · عربي</strong>.",
      ref4_t: "Floating Desktop Pins",
      ref4_d: "Pin any capture above active windows across macOS Spaces. Zoom via scroll or pinch, adjust opacity from <strong>0–100%</strong>, or double-click a pin to collapse it into a compact dot.",
      ref5_t: "Themes &amp; App Sandbox",
      ref5_d: "Personalize floating toolbars with <strong>11 color themes</strong> and <strong>4 official app icons</strong> (Sapphire &amp; Pearl). Global hotkeys use native Carbon Hotkeys inside the App Sandbox—no Accessibility permission required.",

      sec_faq: "Frequently Asked Questions",
      faq1_q: "How do I enable Screen Recording permission?",
      faq1_a: "<p>Open <strong>System Settings → Privacy &amp; Security → Screen &amp; System Audio Recording</strong> and enable the toggle for <strong>Snippy</strong>.</p><p>Snippy registers global shortcuts with native Carbon Hotkeys, so it never prompts for Accessibility permission.</p>",
      faq2_q: "How do I restore Snippy Pro on another Mac?",
      faq2_a: "<p>Sign in to the Mac App Store using the same Apple Account used for purchase, open <strong>Snippy → Preferences → About</strong>, and click <strong>Restore Purchases</strong>.</p><p><strong>Snippy Pro Lifetime</strong> (<code>com.snippy.mac.pro.lifetime</code>) supports Apple Family Sharing.</p>",
      faq3_q: "What is included in the free core vs. Snippy Pro ($9.99)?",
      faq3_a: "<p>The free core includes region, window, and full-screen capture, essential in-place annotations, up to 3 desktop pins, basic scrolling capture, and a 3-item recent history.</p><p><strong>Snippy Pro</strong> is a single one-time purchase (no subscription) unlocking unlimited offline OCR searches, unlimited pins and scrolling captures, a 15-item shelf with favorite locking, and all 11 toolbar themes &amp; 4 app icons.</p>",
      faq4_q: "Are screenshots or recognized text sent over the internet?",
      faq4_a: "<p>No. Every capture, annotation, and PP-OCRv5 recognition pass runs strictly locally inside the macOS App Sandbox. Unpinned shelf captures automatically expire after 24 hours, or immediately when cleared.</p>",
      faq5_q: "How do I request a refund for an in-app purchase?",
      faq5_a: "<p>All payments are handled directly by Apple through StoreKit 2. You can submit a refund request inside <strong>Snippy → Preferences → About → Request a Refund…</strong> or online at <a href=\"https://reportaproblem.apple.com\" rel=\"noopener noreferrer\">reportaproblem.apple.com</a>.</p>",

      contact_h: "Still need help?",
      contact_d: "Include your macOS version, Mac model, and Snippy build from <em>Preferences → About</em> when emailing.",
      btn_copy: "Copy",
      btn_copied: "Copied",

      // Contact modal dialog
      dlg_title: "Contact Snippy Support",
      dlg_desc: "Choose how you would like to reach us. Please include your macOS version, Mac model, and Snippy build from Preferences → About.",
      dlg_gmail: "Compose in Gmail",
      dlg_mail: "Open Mail App",

      // Privacy page
      p_meta: "Effective December 8, 2026 · Bundle ID: com.snippy.mac",
      p_title: "Privacy Policy",
      p_lead: "Snippy is designed to work completely offline. Screen captures, annotations, floating pins, and 9-language OCR indexing run strictly on your Mac inside the macOS App Sandbox.",
      sec_disclosure: "App Privacy Disclosure Summary",
      disc1_k: "Data Linked to You",
      disc1_v: "<span class=\"status-tag\">None</span> — No account required",
      disc2_k: "Data Not Linked to You",
      disc2_v: "<span class=\"status-tag\">None</span> — Zero analytics, telemetry, or crash SDKs",
      disc3_k: "Image &amp; OCR Processing",
      disc3_v: "<span class=\"status-tag\">100% On-Device</span> — Apple Silicon local inference only",
      disc4_k: "Purchases &amp; Billing",
      disc4_v: "<span class=\"status-tag\">Apple StoreKit 2</span> — Processed directly by Apple",

      c1_t: "On-Device Processing Only",
      c1_b: "<p>Snippy performs screen capture, window boundary detection, in-place annotations, pixel loupe inspection, floating desktop pins, and 9-language PP-OCRv5 text recognition exclusively on your Apple Silicon Mac. No screenshots, OCR text, clipboard contents, or usage activity are transmitted to any external server.</p>",
      c2_t: "No Personal Data or Tracking SDKs",
      c2_b: "<p>Snippy does not collect, log, rent, sell, or share personal information, IP addresses, hardware identifiers, crash diagnostics, or behavioral telemetry. The application bundles zero third-party analytics, attribution, or advertising libraries.</p>",
      c3_t: "System Permissions &amp; Local Storage",
      c3_b: "<p>Snippy runs inside the macOS App Sandbox and requests only what is strictly required for screen capture:</p><ul><li><strong>Screen &amp; System Audio Recording:</strong> Used solely to capture pixels locally when you trigger an area, window, full-screen, or scrolling screenshot.</li><li><strong>Sandboxed Recent Cache:</strong> Recent captures and offline search tokens are stored inside your private App Sandbox container. Unpinned items expire automatically after 24 hours, and all items can be deleted anytime.</li><li><strong>User-Selected Save Folders:</strong> Files are written outside the container only when you explicitly pick a folder in macOS Save dialogs.</li><li><strong>No Accessibility Access:</strong> Global shortcuts rely on native Carbon Hotkeys and never read keystrokes inside other applications.</li></ul>",
      c4_t: "In-App Purchases (Apple StoreKit 2)",
      c4_b: "<p>Optional <strong>Snippy Pro</strong> one-time purchases (<code>com.snippy.mac.pro.lifetime</code>), Family Sharing entitlements, purchase restoration, and refund requests are processed directly by Apple via the Mac App Store and StoreKit 2. Snippy receives only Apple's locally verified cryptographic transaction entitlement and never accesses your payment card, billing address, or Apple Account credentials.</p>",
      c5_t: "Support Inquiries &amp; Contact",
      c5_b: "<p>If you contact us at <a href=\"mailto:manao290495@gmail.com\">manao290495@gmail.com</a>, your email address and any system details you choose to include are used solely to help resolve your support question.</p><p><a href=\"./index.html\">← Return to Snippy Support</a></p>",

      footer_copy: "© 2026 Snippy for macOS",
      footer_eula: "Apple Standard EULA"
    },

    zh: {
      page_title_support: "Snippy for macOS — 支持与使用指南",
      page_title_privacy: "Snippy for macOS — 隐私政策",
      skip: "跳至主要内容",
      nav_support: "支持",
      nav_privacy: "隐私政策",
      nav_contact: "联系",
      lang_label: "语言",

      s_meta: "版本 1.3.0 · macOS 14+ · Apple Silicon",
      s_title: "Snippy 使用支持",
      s_lead: "Snippy for macOS 官方上手指南、默认快捷键、购买恢复说明与开发者直接支持——100% 本地截屏、原地标注、悬浮贴图与 9 语言离线 OCR。",
      btn_email: "邮件联系支持",
      btn_privacy: "查看隐私政策",
      sec_quickstart: "快速上手",
      step1_t: "开启录屏权限",
      step1_d: "在<em>系统设置 → 隐私与安全性 → 录屏与系统录音</em>中勾选允许 <strong>Snippy</strong>。",
      step2_t: "快捷键即刻截屏",
      step2_d: "按下 <kbd>⌃⇧A</kbd> 启动智能区域截屏，或点击顶部菜单栏图标选择任意模式。",
      step3_t: "离线回溯与检索",
      step3_d: "按 <kbd>⌃⇧R</kbd> 唤出最近截屏，直接键入文字即可离线检索 9 种语言内容。",

      sec_ref: "核心功能与默认快捷键",
      ref1_t: "智能截屏与取色镜",
      ref1_d: "以 Retina 原生分辨率冻结屏幕，支持窗口自动吸附与智能区域识别。开启 <strong>15×15 像素取色镜</strong>查看像素细节，按 <kbd>C</kbd> 键即可复制精确 <code>#HEX</code> 色值。",
      sc_area: "区域截屏",
      sc_win: "窗口截屏",
      sc_full: "全屏截屏",
      sc_scroll: "滚动长截屏",
      ref2_t: "原地标注编辑",
      ref2_d: "无需弹出独立编辑器窗口，直接在冻结画面上完成无损裁剪与旋转、序号气泡、5 种箭头样式、5 种几何形状、7 种文字标注、像素/高斯模糊脱敏及完整 <kbd>⌘Z</kbd> 撤销/重做。",
      ref3_t: "弧形扇面与蓝轨预览",
      ref3_d: "通过 <kbd>⌃⇧R</kbd> 或触发角在 <strong>弧形扇面（Arc Fan）</strong> 与屏幕右缘 <strong>蓝轨滑块（Blue Rail）</strong> 之间切换。内置本地 PP-OCRv5 引擎，支持 <strong>EN · 简 · 繁 · 日 · FR · ES · RU · ไทย · عربي</strong> 离线搜索。",
      ref4_t: "悬浮桌面贴图",
      ref4_d: "将任意截屏置顶悬浮于所有 macOS 桌面空间之上。支持滚轮/双指缩放、<strong>0–100%</strong> 透明度平滑调节，双击贴图即可折叠为小圆点。",
      ref5_t: "主题配色与沙盒安全",
      ref5_d: "支持 <strong>11 套悬浮工具条配色</strong> 与 <strong>4 款官方应用图标</strong>（蓝宝石 / 珍珠白）。全局快捷键基于 macOS 原生 Carbon Hotkeys，在 App Sandbox 内运行且无需辅助功能权限。",

      sec_faq: "常见问题",
      faq1_q: "如何开启 macOS 屏幕录制权限？",
      faq1_a: "<p>打开<strong>系统设置 → 隐私与安全性 → 录屏与系统录音</strong>，打开 <strong>Snippy</strong> 的开关即可。</p><p>Snippy 使用原生 Carbon Hotkeys 注册快捷键，不会向系统申请“辅助功能”权限。</p>",
      faq2_q: "换了新 Mac 如何恢复 Snippy Pro？",
      faq2_a: "<p>请先在 Mac App Store 登录购买时使用的同一个 Apple 账户，打开 <strong>Snippy → 偏好设置 → 关于</strong>，点击<strong>恢复购买（Restore Purchases）</strong>。</p><p><strong>Snippy Pro 终身版</strong>（<code>com.snippy.mac.pro.lifetime</code>）支持 Apple 家人共享。</p>",
      faq3_q: "免费核心版与 Snippy Pro（$9.99 一次性买断）有什么区别？",
      faq3_a: "<p>免费版包含区域/窗口/全屏截屏、基础原地标注、最多 3 张桌面贴图、基础滚动截屏与 3 条最近记录。</p><p><strong>Snippy Pro</strong> 为一次性买断（无订阅制），解锁不限次数离线 OCR 检索、不限数量桌面贴图与长截屏、15 条记录与收藏锁定，以及全部 11 套主题配色与 4 款图标。</p>",
      faq4_q: "我的截屏或 OCR 识别文字会上传到服务器吗？",
      faq4_a: "<p>绝不会。所有截屏、标注与 PP-OCRv5 文字识别均在你的 Apple Silicon Mac 本地沙盒内完成。未锁定的最近截屏会在 24 小时后自动清理，也可随时手动清空。</p>",
      faq5_q: "如何申请内购退款？",
      faq5_a: "<p>所有订单均由 Apple 通过 StoreKit 2 直接处理。你可以在 <strong>Snippy → 偏好设置 → 关于 → 申请退款…</strong> 中发起申请，或访问 <a href=\"https://reportaproblem.apple.com\" rel=\"noopener noreferrer\">reportaproblem.apple.com</a> 提交。</p>",

      contact_h: "仍有疑问？",
      contact_d: "来信时请附带你的 macOS 版本、Mac 机型以及<em>偏好设置 → 关于</em>中的 Snippy 版本号，便于快速定位。",
      btn_copy: "复制邮箱",
      btn_copied: "已复制",

      dlg_title: "联系 Snippy 支持",
      dlg_desc: "请选择你方便的联系途径。来信时请注明你的 macOS 版本、Mac 机型及“偏好设置 → 关于”中的版本号。",
      dlg_gmail: "在 Gmail 中撰写",
      dlg_mail: "打开系统邮件",

      p_meta: "生效日期：2026 年 12 月 8 日 · Bundle ID: com.snippy.mac",
      p_title: "隐私政策",
      p_lead: "Snippy 专为 100% 离线工作而构建。所有截屏、标注、桌面贴图与 9 语言 OCR 索引均仅在你的 Mac 本地沙盒中运行。",
      sec_disclosure: "App 隐私披露摘要",
      disc1_k: "与你关联的数据",
      disc1_v: "<span class=\"status-tag\">无</span> — 无需注册账号",
      disc2_k: "不与你关联的数据",
      disc2_v: "<span class=\"status-tag\">无</span> — 零统计分析、零遥测、零崩溃 SDK",
      disc3_k: "图像与 OCR 处理",
      disc3_v: "<span class=\"status-tag\">100% 本地端侧</span> — 仅在 Apple Silicon 本地推理",
      disc4_k: "内购与账单",
      disc4_v: "<span class=\"status-tag\">Apple StoreKit 2</span> — 由 Apple 直接处理",

      c1_t: "100% 本地端侧处理",
      c1_b: "<p>Snippy 的屏幕捕获、窗口边界识别、原地标注、取色放大镜、桌面贴图以及 9 语言 PP-OCRv5 文本识别完全在你的 Apple Silicon Mac 本地执行。任何截屏、识别文字、剪贴板内容或使用行为均不会发送到外部服务器。</p>",
      c2_t: "不收集个人数据，无第三方追踪 SDK",
      c2_b: "<p>Snippy 不会收集、记录、出租、出售或共享任何个人信息、IP 地址、设备标识符、崩溃诊断数据或行为遥测，软件内不含任何第三方分析、归因或广告库。</p>",
      c3_t: "系统权限与本地沙盒存储",
      c3_b: "<p>Snippy 运行在 macOS App Sandbox 内，仅请求截屏所必需的最小权限：</p><ul><li><strong>录屏与系统录音：</strong>仅在你主动触发区域、窗口、全屏或滚动截屏时用于本地像素采集。</li><li><strong>沙盒最近缓存：</strong>最近截屏与离线检索索引保存在你私有的沙盒容器内，未锁定条目会在 24 小时后自动过期，也可随时一键清空。</li><li><strong>用户选择的保存目录：</strong>仅在你通过 macOS 保存面板主动指定目录时写入文件。</li><li><strong>无需辅助功能权限：</strong>全局快捷键基于原生 Carbon Hotkeys，不监听其他应用的按键输入。</li></ul>",
      c4_t: "应用内购买（Apple StoreKit 2）",
      c4_b: "<p>可选的 <strong>Snippy Pro</strong> 一次性买断（<code>com.snippy.mac.pro.lifetime</code>）、家人共享、恢复购买及退款均由 Apple 通过 Mac App Store 与 StoreKit 2 直接处理。Snippy 仅在本地校验 Apple 加密交易凭证，绝不接触你的银行卡、账单地址或 Apple 账户密码。</p>",
      c5_t: "技术支持与联系方式",
      c5_b: "<p>如果你通过 <a href=\"mailto:manao290495@gmail.com\">manao290495@gmail.com</a> 联系我们，你的邮箱与主动提供的诊断信息仅用于回复你的支持请求。</p><p><a href=\"./index.html\">← 返回 Snippy 支持页</a></p>",

      footer_copy: "© 2026 Snippy for macOS",
      footer_eula: "Apple 标准最终用户许可协议"
    },

    ja: {
      page_title_support: "Snippy for macOS — サポート",
      page_title_privacy: "Snippy for macOS — プライバシーポリシー",
      skip: "メインコンテンツへ移動",
      nav_support: "サポート",
      nav_privacy: "プライバシー",
      nav_contact: "お問い合わせ",
      lang_label: "言語",

      s_meta: "バージョン 1.3.0 · macOS 14+ · Apple Silicon",
      s_title: "Snippy サポート",
      s_lead: "Snippy for macOS の初期設定、デフォルトショートカット、購入復元、開発者サポートのご案内。完全オフラインのスクリーンショット、その場注釈、デスクトップピン留め、9言語 OCR に対応。",
      btn_email: "メールで問い合わせ",
      btn_privacy: "プライバシーポリシー",
      sec_quickstart: "クイックセットアップ",
      step1_t: "画面収録を許可",
      step1_d: "<em>システム設定 → プライバシーとセキュリティ → 画面収録とシステムオーディオ録音</em>で <strong>Snippy</strong> をオンにします。",
      step2_t: "瞬時にキャプチャ",
      step2_d: "<kbd>⌃⇧A</kbd> でスマート範囲キャプチャを開始するか、メニューバーアイコンからモードを選択します。",
      step3_t: "オフライン履歴検索",
      step3_d: "<kbd>⌃⇧R</kbd> で履歴を開き、そのまま文字を入力して9言語のオフライン OCR 検索ができます。",

      sec_ref: "機能リファレンスとショートカット",
      ref1_t: "スマートキャプチャとルーペ",
      ref1_d: "Retina 解像度で画面をフリーズし、ウィンドウや領域を自動検出。<strong>15×15 ピクセルルーペ</strong>でピクセルを確認し、<kbd>C</kbd> キーで <code>#HEX</code> カラーコードをコピーできます。",
      sc_area: "範囲",
      sc_win: "ウィンドウ",
      sc_full: "フルスクリーン",
      sc_scroll: "スクロール",
      ref2_t: "その場マークアップ",
      ref2_d: "別ウィンドウを開かずキャプチャ上で直接編集。ロスレス切り抜き・回転、番号バッジ、5種の矢印、5種の図形、7種のテキスト吹き出し、モザイク/ぼかし、<kbd>⌘Z</kbd> の取り消し・やり直しに対応。",
      ref3_t: "Arc Fan と Blue Rail",
      ref3_d: "<kbd>⌃⇧R</kbd> またはホットコーナーで <strong>Arc Fan</strong> と画面右端の <strong>Blue Rail</strong> を切り替え可能。ローカル PP-OCRv5 により <strong>EN · 简 · 繁 · 日 · FR · ES · RU · ไทย · عربي</strong> をオフライン検索。",
      ref4_t: "フローティングピン",
      ref4_d: "キャプチャをすべての macOS 操作スペースの最前面にピン留め。スクロール/ピンチ拡大、<strong>0–100%</strong> 不透明度調整、ダブルクリックでのドット最小化に対応。",
      ref5_t: "テーマと App Sandbox",
      ref5_d: "<strong>11種類のツールバーテーマ</strong>と<strong>4種類の公式アイコン</strong>に対応。Carbon Hotkeys を採用しているためアクセシビリティ権限は不要です。",

      sec_faq: "よくある質問",
      faq1_q: "画面収録の権限を有効にするには？",
      faq1_a: "<p><strong>システム設定 → プライバシーとセキュリティ → 画面収録とシステムオーディオ録音</strong>を開き、<strong>Snippy</strong> を有効にしてください。</p><p>ネイティブ Carbon Hotkeys を使用するため、アクセシビリティ権限は要求しません。</p>",
      faq2_q: "別の Mac で Snippy Pro を復元するには？",
      faq2_a: "<p>購入時と同じ Apple Account で Mac App Store にサインインし、<strong>Snippy → 設定 → このアプリについて</strong>から<strong>購入を復元</strong>をクリックしてください。</p><p><strong>Snippy Pro 買い切り版</strong>（<code>com.snippy.mac.pro.lifetime</code>）はファミリー共有に対応しています。</p>",
      faq3_q: "無料版と Snippy Pro（$9.99 買い切り）の違いは？",
      faq3_a: "<p>無料版には範囲・ウィンドウ・全画面キャプチャ、基本注釈、最大3件のピン留め、基本スクロールキャプチャ、直近3件の履歴が含まれます。</p><p><strong>Snippy Pro</strong> はサブスクリプションなしの買い切りで、無制限オフライン OCR 検索、無制限のピン・スクロールキャプチャ、お気に入りロック付き15件履歴、全11テーマ・4アイコンを解放します。</p>",
      faq4_q: "スクリーンショットや OCR テキストが外部に送信されますか？",
      faq4_a: "<p>いいえ。すべてのキャプチャ、注釈、PP-OCRv5 認識は macOS App Sandbox 内のローカルで完結します。ロックしていない履歴は24時間後に自動削除されます。</p>",
      faq5_q: "アプリ内課金の返金をリクエストするには？",
      faq5_a: "<p>決済は Apple（StoreKit 2）が直接処理します。<strong>Snippy → 設定 → このアプリについて → 返金をリクエスト…</strong> または <a href=\"https://reportaproblem.apple.com\" rel=\"noopener noreferrer\">reportaproblem.apple.com</a> から手続きできます。</p>",

      contact_h: "さらにサポートが必要ですか？",
      contact_d: "お問い合わせの際は macOS バージョン、Mac モデル、<em>設定 → このアプリについて</em>のバージョン番号をお知らせください。",
      btn_copy: "コピー",
      btn_copied: "コピー済み",

      dlg_title: "Snippy サポートへ連絡",
      dlg_desc: "ご希望の連絡方法をお選びください。macOS バージョン、Mac モデル、Snippy のバージョンを添えてお送りください。",
      dlg_gmail: "Gmail で作成",
      dlg_mail: "メールアプリを開く",

      p_meta: "発効日：2026年12月8日 · Bundle ID: com.snippy.mac",
      p_title: "プライバシーポリシー",
      p_lead: "Snippy は完全オフラインで動作するよう設計されています。スクリーンショット、注釈、ピン留め、9言語 OCR インデックスはすべて macOS App Sandbox 内でローカル処理されます。",
      sec_disclosure: "App プライバシー概要",
      disc1_k: "ユーザに関連付けられるデータ",
      disc1_v: "<span class=\"status-tag\">なし</span> — アカウント登録不要",
      disc2_k: "ユーザに関連付けられないデータ",
      disc2_v: "<span class=\"status-tag\">なし</span> — 分析・テレメトリ・クラッシュ SDK 不使用",
      disc3_k: "画像および OCR 処理",
      disc3_v: "<span class=\"status-tag\">100% オンデバイス</span> — Apple Silicon ローカル推論のみ",
      disc4_k: "購入と請求",
      disc4_v: "<span class=\"status-tag\">Apple StoreKit 2</span> — Apple が直接処理",

      c1_t: "完全オンデバイス処理",
      c1_b: "<p>Snippy の画面キャプチャ、ウィンドウ検出、注釈編集、ピクセルルーペ、デスクトップピン、9言語 PP-OCRv5 文字認識はすべて Apple Silicon Mac 上でローカル実行されます。画像やテキスト、クリップボード内容が外部サーバーへ送信されることはありません。</p>",
      c2_t: "個人データの非収集・追跡 SDK なし",
      c2_b: "<p>Snippy は個人情報、IP アドレス、端末識別子、クラッシュログ、行動テレメトリを一切収集・保存・販売・共有しません。サードパーティ製の分析・広告ライブラリは含まれていません。</p>",
      c3_t: "システム権限とローカルストレージ",
      c3_b: "<p>Snippy は macOS App Sandbox 内で動作し、最小限の権限のみを使用します：</p><ul><li><strong>画面収録とシステムオーディオ録音：</strong>キャプチャ実行時のローカルピクセル取得のみに使用します。</li><li><strong>サンドボックス履歴キャッシュ：</strong>最近のキャプチャとオフライン検索データは端末内コンテナに保存され、ロックされていない項目は24時間後に自動削除されます。</li><li><strong>保存先フォルダ：</strong>保存ダイアログで明示的に選択した場所のみに書き込みます。</li><li><strong>アクセシビリティ権限不要：</strong>Carbon Hotkeys により他アプリのキー入力を読み取ることはありません。</li></ul>",
      c4_t: "アプリ内課金（Apple StoreKit 2）",
      c4_b: "<p>任意の <strong>Snippy Pro</strong> 買い切り購入（<code>com.snippy.mac.pro.lifetime</code>）、ファミリー共有、購入復元、返金は Apple が Mac App Store と StoreKit 2 を通じて直接処理します。Snippy はクレジットカード情報や Apple Account 認証情報にアクセスしません。</p>",
      c5_t: "お問い合わせ",
      c5_b: "<p><a href=\"mailto:manao290495@gmail.com\">manao290495@gmail.com</a> へご連絡いただいた場合、ご提供いただいたメールアドレスおよび診断情報はサポートへの回答のみに使用します。</p><p><a href=\"./index.html\">← Snippy サポートへ戻る</a></p>",

      footer_copy: "© 2026 Snippy for macOS",
      footer_eula: "Apple 標準 EULA"
    },

    th: {
      page_title_support: "Snippy for macOS — ศูนย์ช่วยเหลือ",
      page_title_privacy: "Snippy for macOS — นโยบายความเป็นส่วนตัว",
      skip: "ข้ามไปยังเนื้อหาหลัก",
      nav_support: "ช่วยเหลือ",
      nav_privacy: "ความเป็นส่วนตัว",
      nav_contact: "ติดต่อ",
      lang_label: "ภาษา",

      s_meta: "เวอร์ชัน 1.3.0 · macOS 14+ · Apple Silicon",
      s_title: "ศูนย์ช่วยเหลือ Snippy",
      s_lead: "คู่มือเริ่มต้น คีย์ลัดเริ่มต้น การกู้คืนการซื้อ และการติดต่อผู้พัฒนาโดยตรงสำหรับ Snippy — จับภาพหน้าจอในเครื่อง ใส่คำอธิบายทันที ปักหมุดลอย และค้นหา OCR ออฟไลน์ 9 ภาษา",
      btn_email: "ส่งอีเมลติดต่อ",
      btn_privacy: "นโยบายความเป็นส่วนตัว",
      sec_quickstart: "เริ่มต้นใช้งานอย่างรวดเร็ว",
      step1_t: "เปิดสิทธิ์บันทึกหน้าจอ",
      step1_d: "อนุญาต Snippy ใน <em>การตั้งค่าระบบ → ความเป็นส่วนตัวและความปลอดภัย → การบันทึกหน้าจอและเสียงระบบ</em>",
      step2_t: "จับภาพทันที",
      step2_d: "กด <kbd>⌃⇧A</kbd> เพื่อจับภาพพื้นที่อัจฉริยะ หรือเลือกโหมดจากไอคอนแถบเมนู",
      step3_t: "ค้นหาประวัติแบบออฟไลน์",
      step3_d: "กด <kbd>⌃⇧R</kbd> เปิดภาพล่าสุดแล้วพิมพ์คำเพื่อค้นหาข้อความออฟไลน์ได้ 9 ภาษา",

      sec_ref: "คู่มือการใช้งานและคีย์ลัดเริ่มต้น",
      ref1_t: "จับภาพอัจฉริยะและแว่นขยายสี",
      ref1_d: "หยุดภาพหน้าจอระดับ Retina พร้อมตรวจจับหน้าต่างและพื้นที่อัตโนมัติ เปิด <strong>แว่นขยาย 15×15 พิกเซล</strong> แล้วกด <kbd>C</kbd> เพื่อคัดลอกรหัสสี <code>#HEX</code>",
      sc_area: "พื้นที่",
      sc_win: "หน้าต่าง",
      sc_full: "เต็มหน้าจอ",
      sc_scroll: "จับภาพแบบเลื่อน",
      ref2_t: "ใส่คำอธิบายทันทีบนภาพ",
      ref2_d: "แก้ไขบนภาพได้ทันทีโดยไม่ต้องเปิดหน้าต่างใหม่: ครอปและหมุนแบบไม่เสียคุณภาพ ป้ายตัวเลข ลูกศร 5 แบบ รูปทรง 5 แบบ กล่องข้อความ 7 แบบ เบลอ/โมเสก และเลิกทำ <kbd>⌘Z</kbd>",
      ref3_t: "Arc Fan และ Blue Rail",
      ref3_d: "สลับระหว่าง <strong>Arc Fan</strong> และแถบเลื่อนขอบขวา <strong>Blue Rail</strong> ด้วย <kbd>⌃⇧R</kbd> หรือมุมลัด ค้นหาภาพในเครื่องด้วย PP-OCRv5 รองรับ <strong>EN · 简 · 繁 · 日 · FR · ES · RU · ไทย · عربي</strong>",
      ref4_t: "ปักหมุดลอยบนเดสก์ท็อป",
      ref4_d: "ปักหมุดภาพให้อยู่ด้านบนทุกหน้าต่างข้าม macOS Spaces ซูมด้วยสโครลหรือจีบนิ้ว ปรับความโปร่งใส <strong>0–100%</strong> หรือดับเบิลคลิกเพื่อย่อเป็นจุดเล็ก",
      ref5_t: "ธีมและ App Sandbox",
      ref5_d: "ปรับแต่งแถบเครื่องมือได้ <strong>11 ธีมสี</strong> และ <strong>4 ไอคอนแอปทางการ</strong> ใช้ Carbon Hotkeys ภายใน App Sandbox โดยไม่ต้องขอสิทธิ์การช่วยการเข้าถึง",

      sec_faq: "คำถามที่พบบ่อย",
      faq1_q: "เปิดสิทธิ์ Screen Recording บน macOS อย่างไร?",
      faq1_a: "<p>ไปที่ <strong>System Settings → Privacy &amp; Security → Screen &amp; System Audio Recording</strong> แล้วเปิดสวิตช์ให้ <strong>Snippy</strong></p><p>Snippy ใช้ Carbon Hotkeys จึงไม่ขอสิทธิ์ Accessibility</p>",
      faq2_q: "กู้คืน Snippy Pro บน Mac เครื่องอื่นอย่างไร?",
      faq2_a: "<p>ลงชื่อเข้าใช้ Mac App Store ด้วย Apple Account เดิมที่ใช้ซื้อ เปิด <strong>Snippy → Preferences → About</strong> แล้วคลิก <strong>Restore Purchases</strong></p><p><strong>Snippy Pro Lifetime</strong> (<code>com.snippy.mac.pro.lifetime</code>) รองรับ Apple Family Sharing</p>",
      faq3_q: "เวอร์ชันฟรีกับ Snippy Pro ($9.99 ซื้อครั้งเดียว) ต่างกันอย่างไร?",
      faq3_a: "<p>เวอร์ชันฟรีรองรับการจับภาพพื้นที่ หน้าต่าง เต็มจอ คำอธิบายพื้นฐาน ปักหมุดสูงสุด 3 ภาพ จับภาพแบบเลื่อนพื้นฐาน และประวัติ 3 รายการ</p><p><strong>Snippy Pro</strong> จ่ายครั้งเดียวไม่มีรายเดือน ปลดล็อก OCR ออฟไลน์ไม่จำกัด ปักหมุดและจับภาพยาวไม่จำกัด ประวัติ 15 รายการพร้อมล็อกรายการโปรด และทุก 11 ธีม / 4 ไอคอน</p>",
      faq4_q: "ภาพหน้าจอหรือข้อความ OCR ถูกส่งขึ้นอินเทอร์เน็ตหรือไม่?",
      faq4_a: "<p>ไม่เคย ทุกขั้นตอนประมวลผลภายในเครื่อง Mac ของคุณภายใต้ macOS App Sandbox เท่านั้น ภาพที่ไม่ได้ล็อกจะหมดอายุอัตโนมัติใน 24 ชั่วโมง</p>",
      faq5_q: "ขอคืนเงินสำหรับการซื้อในแอปอย่างไร?",
      faq5_a: "<p>การชำระเงินทั้งหมดดูแลโดย Apple ผ่าน StoreKit 2 คุณสามารถขอคืนเงินได้ใน <strong>Snippy → Preferences → About → Request a Refund…</strong> หรือที่ <a href=\"https://reportaproblem.apple.com\" rel=\"noopener noreferrer\">reportaproblem.apple.com</a></p>",

      contact_h: "ยังต้องการความช่วยเหลือหรือไม่?",
      contact_d: "โปรดระบุเวอร์ชัน macOS รุ่น Mac และเวอร์ชัน Snippy จาก <em>Preferences → About</em> เมื่อส่งอีเมล",
      btn_copy: "คัดลอก",
      btn_copied: "คัดลอกแล้ว",

      dlg_title: "ติดต่อทีมสนับสนุน Snippy",
      dlg_desc: "เลือกช่องทางที่สะดวก โปรดระบุเวอร์ชัน macOS รุ่น Mac และเวอร์ชัน Snippy จาก Preferences → About",
      dlg_gmail: "เขียนใน Gmail",
      dlg_mail: "เปิดแอปเมล",

      p_meta: "มีผลบังคับใช้ 8 ธันวาคม 2026 · Bundle ID: com.snippy.mac",
      p_title: "นโยบายความเป็นส่วนตัว",
      p_lead: "Snippy ออกแบบมาเพื่อทำงานแบบออฟไลน์ทั้งหมด การจับภาพ คำอธิบาย ปักหมุด และดัชนี OCR 9 ภาษาทำงานในเครื่อง Mac ภายใต้ macOS App Sandbox เท่านั้น",
      sec_disclosure: "สรุปการเปิดเผยข้อมูลความเป็นส่วนตัว",
      disc1_k: "ข้อมูลที่เชื่อมโยงกับคุณ",
      disc1_v: "<span class=\"status-tag\">ไม่มี</span> — ไม่ต้องสร้างบัญชี",
      disc2_k: "ข้อมูลที่ไม่เชื่อมโยงกับคุณ",
      disc2_v: "<span class=\"status-tag\">ไม่มี</span> — ไม่มี SDK วิเคราะห์หรือติดตาม",
      disc3_k: "การประมวลผลภาพและ OCR",
      disc3_v: "<span class=\"status-tag\">100% ในเครื่อง</span> — ประมวลผลบน Apple Silicon เท่านั้น",
      disc4_k: "การซื้อและการเรียกเก็บเงิน",
      disc4_v: "<span class=\"status-tag\">Apple StoreKit 2</span> — ดำเนินการโดย Apple โดยตรง",

      c1_t: "ประมวลผลภายในเครื่องเท่านั้น",
      c1_b: "<p>Snippy ดำเนินการจับภาพ ตรวจจับขอบหน้าต่าง คำอธิบาย แว่นขยายสี ปักหมุด และการรู้จำข้อความ PP-OCRv5 9 ภาษาภายใน Apple Silicon Mac ของคุณเท่านั้น ไม่มีการส่งภาพ ข้อความ หรือคลิปบอร์ดไปยังเซิร์ฟเวอร์ภายนอก</p>",
      c2_t: "ไม่เก็บข้อมูลส่วนบุคคลและไม่มี SDK ติดตาม",
      c2_b: "<p>Snippy ไม่เก็บรวบรวม บันทึก ขาย หรือแบ่งปันข้อมูลส่วนบุคคล ที่อยู่ IP รหัสอุปกรณ์ หรือข้อมูลการใช้งาน และไม่มีไลบรารีวิเคราะห์หรือโฆษณาจากบุคคลที่สาม</p>",
      c3_t: "สิทธิ์ของระบบและการจัดเก็บในเครื่อง",
      c3_b: "<p>Snippy ทำงานใน macOS App Sandbox และขอเฉพาะสิทธิ์ที่จำเป็น:</p><ul><li><strong>Screen &amp; System Audio Recording:</strong> ใช้เฉพาะเพื่อจับภาพพิกเซลในเครื่องเมื่อคุณสั่งจับภาพ</li><li><strong>แคชประวัติใน Sandbox:</strong> เก็บไว้ในคอนเทนเนอร์ส่วนตัวและลบอัตโนมัติใน 24 ชั่วโมงสำหรับรายการที่ไม่ได้ล็อก</li><li><strong>โฟลเดอร์บันทึกที่ผู้ใช้เลือก:</strong> เขียนไฟล์เฉพาะในโฟลเดอร์ที่คุณเลือกเองผ่านหน้าต่างบันทึกของ macOS</li><li><strong>ไม่ขอสิทธิ์ Accessibility:</strong> คีย์ลัดใช้ Carbon Hotkeys และไม่อ่านการพิมพ์ในแอปอื่น</li></ul>",
      c4_t: "การซื้อภายในแอป (Apple StoreKit 2)",
      c4_b: "<p>การอัปเกรด <strong>Snippy Pro</strong> แบบครั้งเดียว (<code>com.snippy.mac.pro.lifetime</code>) การแชร์กันในครอบครัว การกู้คืน และการคืนเงินดำเนินการโดย Apple ผ่าน StoreKit 2 โดยตรง แอปไม่เคยเข้าถึงข้อมูลบัตรหรือรหัสผ่าน Apple Account ของคุณ</p>",
      c5_t: "การติดต่อฝ่ายสนับสนุน",
      c5_b: "<p>หากคุณติดต่อเราที่ <a href=\"mailto:manao290495@gmail.com\">manao290495@gmail.com</a> เราจะใช้อีเมลและข้อมูลที่คุณส่งมาเพื่อตอบคำถามของคุณเท่านั้น</p><p><a href=\"./index.html\">← กลับไปยังหน้าช่วยเหลือ Snippy</a></p>",

      footer_copy: "© 2026 Snippy for macOS",
      footer_eula: "ข้อตกลงอนุญาตมาตรฐานของ Apple"
    },

    fr: {
      page_title_support: "Snippy pour macOS — Assistance",
      page_title_privacy: "Snippy pour macOS — Politique de confidentialité",
      skip: "Aller au contenu principal",
      nav_support: "Assistance",
      nav_privacy: "Confidentialité",
      nav_contact: "Contact",
      lang_label: "Langue",

      s_meta: "Version 1.3.0 · macOS 14+ · Apple Silicon",
      s_title: "Assistance Snippy",
      s_lead: "Guide de démarrage, raccourcis par défaut, restauration des achats et support développeur direct pour Snippy — captures locales, annotation sur place, épingles flottantes et OCR hors ligne en 9 langues.",
      btn_email: "Contacter par e-mail",
      btn_privacy: "Confidentialité",
      sec_quickstart: "Démarrage rapide",
      step1_t: "Activer l’enregistrement d’écran",
      step1_d: "Autorisez Snippy dans <em>Réglages Système → Confidentialité et sécurité → Enregistrement de l’écran et de l’audio système</em>.",
      step2_t: "Capturer instantanément",
      step2_d: "Appuyez sur <kbd>⌃⇧A</kbd> pour une capture intelligente, ou choisissez un mode depuis la barre des menus.",
      step3_t: "Rechercher hors ligne",
      step3_d: "Ouvrez l’historique avec <kbd>⌃⇧R</kbd> et tapez un mot pour rechercher en 9 langues hors ligne.",

      sec_ref: "Référence et raccourcis par défaut",
      ref1_t: "Capture intelligente et loupe",
      ref1_d: "Figez l’écran en résolution Retina avec détection automatique des fenêtres. Activez la <strong>loupe 15×15 pixels</strong> et appuyez sur <kbd>C</kbd> pour copier le code <code>#HEX</code>.",
      sc_area: "Zone",
      sc_win: "Fenêtre",
      sc_full: "Plein écran",
      sc_scroll: "Défilement",
      ref2_t: "Annotation sur place",
      ref2_d: "Annotez directement sur la capture sans fenêtre séparée : recadrage et rotation sans perte, badges numérotés, 5 flèches, 5 formes, 7 étiquettes texte, flou/mosaïque et annulation complète <kbd>⌘Z</kbd>.",
      ref3_t: "Arc Fan et Blue Rail",
      ref3_d: "Basculez entre <strong>Arc Fan</strong> et le curseur latéral <strong>Blue Rail</strong> via <kbd>⌃⇧R</kbd> ou un coin actif. Recherche OCR locale PP-OCRv5 en <strong>EN · 简 · 繁 · 日 · FR · ES · RU · ไทย · عربي</strong>.",
      ref4_t: "Épingles flottantes",
      ref4_d: "Épinglez vos captures au-dessus de toutes les fenêtres et espaces macOS. Zoom au défilement/pincement, opacité <strong>0–100 %</strong> et double-clic pour réduire en point.",
      ref5_t: "Thèmes et App Sandbox",
      ref5_d: "Personnalisez la barre avec <strong>11 thèmes</strong> et <strong>4 icônes officielles</strong>. Les raccourcis Carbon Hotkeys fonctionnent dans l’App Sandbox sans autorisation d’accessibilité.",

      sec_faq: "Questions fréquentes",
      faq1_q: "Comment activer l’autorisation d’enregistrement d’écran ?",
      faq1_a: "<p>Ouvrez <strong>Réglages Système → Confidentialité et sécurité → Enregistrement de l’écran et de l’audio système</strong> et activez <strong>Snippy</strong>.</p><p>Snippy utilise des raccourcis Carbon natifs et ne demande jamais l’accès Accessibilité.</p>",
      faq2_q: "Comment restaurer Snippy Pro sur un autre Mac ?",
      faq2_a: "<p>Connectez-vous au Mac App Store avec le même compte Apple, ouvrez <strong>Snippy → Préférences → À propos</strong> puis cliquez sur <strong>Restaurer les achats</strong>.</p><p><strong>Snippy Pro à vie</strong> (<code>com.snippy.mac.pro.lifetime</code>) prend en charge le Partage familial Apple.</p>",
      faq3_q: "Que contient la version gratuite par rapport à Snippy Pro (9,99 $) ?",
      faq3_a: "<p>La version gratuite inclut les captures de zone, fenêtre et plein écran, les annotations essentielles, jusqu’à 3 épingles, la capture déroulante de base et 3 éléments récents.</p><p><strong>Snippy Pro</strong> est un achat unique sans abonnement débloquant l’OCR hors ligne illimité, les épingles et captures longues illimitées, 15 éléments avec verrouillage favori, et les 11 thèmes / 4 icônes.</p>",
      faq4_q: "Mes captures ou textes OCR sont-ils envoyés sur Internet ?",
      faq4_a: "<p>Non. Chaque capture, annotation et analyse PP-OCRv5 s’exécute strictement en local dans le bac à sable macOS. Les éléments non verrouillés expirent après 24 heures.</p>",
      faq5_q: "Comment demander un remboursement ?",
      faq5_a: "<p>Les paiements sont gérés directement par Apple via StoreKit 2. Demandez un remboursement depuis <strong>Snippy → Préférences → À propos → Demander un remboursement…</strong> ou sur <a href=\"https://reportaproblem.apple.com\" rel=\"noopener noreferrer\">reportaproblem.apple.com</a>.</p>",

      contact_h: "Besoin d’aide supplémentaire ?",
      contact_d: "Indiquez votre version de macOS, modèle de Mac et numéro de build (<em>Préférences → À propos</em>) dans votre message.",
      btn_copy: "Copier",
      btn_copied: "Copié",

      dlg_title: "Contacter l’assistance Snippy",
      dlg_desc: "Choisissez comment nous écrire. Veuillez inclure votre version de macOS, modèle de Mac et version de Snippy.",
      dlg_gmail: "Écrire dans Gmail",
      dlg_mail: "Ouvrir Mail",

      p_meta: "En vigueur le 8 décembre 2026 · Bundle ID : com.snippy.mac",
      p_title: "Politique de confidentialité",
      p_lead: "Snippy est conçu pour fonctionner 100 % hors ligne. Les captures, annotations, épingles et l’index OCR en 9 langues s’exécutent uniquement sur votre Mac dans l’App Sandbox.",
      sec_disclosure: "Résumé de confidentialité de l’app",
      disc1_k: "Données liées à vous",
      disc1_v: "<span class=\"status-tag\">Aucune</span> — Aucun compte requis",
      disc2_k: "Données non liées à vous",
      disc2_v: "<span class=\"status-tag\">Aucune</span> — Zéro télémétrie, analyse ou SDK de crash",
      disc3_k: "Traitement d’image et OCR",
      disc3_v: "<span class=\"status-tag\">100 % local</span> — Inférence Apple Silicon uniquement",
      disc4_k: "Achats et facturation",
      disc4_v: "<span class=\"status-tag\">Apple StoreKit 2</span> — Traité directement par Apple",

      c1_t: "Traitement exclusivement local",
      c1_b: "<p>Snippy exécute la capture, la détection de fenêtres, l’annotation, la loupe couleur, les épingles et la reconnaissance PP-OCRv5 en 9 langues localement sur votre Mac Apple Silicon. Aucune image, aucun texte ni presse-papiers n’est transmis à un serveur externe.</p>",
      c2_t: "Aucune donnée personnelle ni SDK de suivi",
      c2_b: "<p>Snippy ne collecte, n’enregistre, ne vend ni ne partage aucune donnée personnelle, adresse IP, identifiant matériel ou télémétrie, et n’embarque aucune bibliothèque analytique ou publicitaire tierce.</p>",
      c3_t: "Autorisations système et stockage local",
      c3_b: "<p>Snippy s’exécute dans l’App Sandbox de macOS avec le strict minimum d’autorisations :</p><ul><li><strong>Enregistrement de l’écran :</strong> utilisé uniquement pour capturer les pixels localement à votre demande.</li><li><strong>Cache local en bac à sable :</strong> stocké dans votre conteneur privé ; les captures non verrouillées expirent automatiquement après 24 heures.</li><li><strong>Dossiers d’enregistrement choisis :</strong> l’écriture hors conteneur n’a lieu que dans le dossier choisi via le dialogue macOS.</li><li><strong>Aucun accès Accessibilité :</strong> les raccourcis Carbon Hotkeys ne lisent jamais vos frappes dans d’autres apps.</li></ul>",
      c4_t: "Achats intégrés (Apple StoreKit 2)",
      c4_b: "<p>L’achat unique <strong>Snippy Pro</strong> (<code>com.snippy.mac.pro.lifetime</code>), le Partage familial, la restauration et les remboursements sont gérés par Apple via StoreKit 2. Snippy n’accède jamais à votre carte bancaire ou compte Apple.</p>",
      c5_t: "Assistance et contact",
      c5_b: "<p>Si vous nous écrivez à <a href=\"mailto:manao290495@gmail.com\">manao290495@gmail.com</a>, votre adresse et vos informations techniques servent uniquement à répondre à votre demande.</p><p><a href=\"./index.html\">← Retour à l’assistance Snippy</a></p>",

      footer_copy: "© 2026 Snippy for macOS",
      footer_eula: "CLUF standard d’Apple"
    },

    es: {
      page_title_support: "Snippy para macOS — Soporte",
      page_title_privacy: "Snippy para macOS — Política de privacidad",
      skip: "Ir al contenido principal",
      nav_support: "Soporte",
      nav_privacy: "Privacidad",
      nav_contact: "Contacto",
      lang_label: "Idioma",

      s_meta: "Versión 1.3.0 · macOS 14+ · Apple Silicon",
      s_title: "Soporte de Snippy",
      s_lead: "Guía de inicio, atajos predeterminados, ayuda con compras y soporte directo para Snippy — capturas locales, anotación en el sitio, pines flotantes y OCR sin conexión en 9 idiomas.",
      btn_email: "Enviar correo",
      btn_privacy: "Privacidad",
      sec_quickstart: "Inicio rápido",
      step1_t: "Activar grabación de pantalla",
      step1_d: "Permite Snippy en <em>Ajustes del Sistema → Privacidad y seguridad → Grabación de pantalla y audio del sistema</em>.",
      step2_t: "Capturar al instante",
      step2_d: "Pulsa <kbd>⌃⇧A</kbd> para captura inteligente de área o elige un modo desde la barra de menús.",
      step3_t: "Buscar sin conexión",
      step3_d: "Abre capturas recientes con <kbd>⌃⇧R</kbd> y escribe cualquier palabra para buscar en 9 idiomas sin conexión.",

      sec_ref: "Referencia y atajos predeterminados",
      ref1_t: "Captura inteligente y lupa",
      ref1_d: "Congela la pantalla en resolución Retina con ajuste automático a ventanas. Activa la <strong>lupa de 15×15 píxeles</strong> y pulsa <kbd>C</kbd> para copiar el código <code>#HEX</code>.",
      sc_area: "Área",
      sc_win: "Ventana",
      sc_full: "Pantalla completa",
      sc_scroll: "Desplazamiento",
      ref2_t: "Anotación en el sitio",
      ref2_d: "Anota sobre la captura sin ventanas extra: recorte y rotación sin pérdida, pasos numerados, 5 flechas, 5 formas, 7 etiquetas de texto, mosaico/desenfoque y deshacer <kbd>⌘Z</kbd>.",
      ref3_t: "Arc Fan y Blue Rail",
      ref3_d: "Alterna entre <strong>Arc Fan</strong> y el deslizador lateral <strong>Blue Rail</strong> con <kbd>⌃⇧R</kbd> o esquina activa. OCR local PP-OCRv5 en <strong>EN · 简 · 繁 · 日 · FR · ES · RU · ไทย · عربي</strong>.",
      ref4_t: "Pines flotantes",
      ref4_d: "Fija capturas sobre todas las ventanas y espacios de macOS. Zoom con rueda o pellizco, opacidad <strong>0–100%</strong> y doble clic para contraer en un punto.",
      ref5_t: "Temas y App Sandbox",
      ref5_d: "Personaliza las barras con <strong>11 temas</strong> y <strong>4 iconos oficiales</strong>. Los atajos Carbon Hotkeys funcionan dentro de App Sandbox sin permiso de Accesibilidad.",

      sec_faq: "Preguntas frecuentes",
      faq1_q: "¿Cómo activo el permiso de grabación de pantalla?",
      faq1_a: "<p>Abre <strong>Ajustes del Sistema → Privacidad y seguridad → Grabación de pantalla y audio del sistema</strong> y activa <strong>Snippy</strong>.</p><p>Snippy usa Carbon Hotkeys nativos y nunca solicita permiso de Accesibilidad.</p>",
      faq2_q: "¿Cómo restauro Snippy Pro en otro Mac?",
      faq2_a: "<p>Inicia sesión en el Mac App Store con la misma Cuenta de Apple, abre <strong>Snippy → Preferencias → Acerca de</strong> y haz clic en <strong>Restaurar compras</strong>.</p><p><strong>Snippy Pro de por vida</strong> (<code>com.snippy.mac.pro.lifetime</code>) admite En familia de Apple.</p>",
      faq3_q: "¿Qué incluye la versión gratuita frente a Snippy Pro ($9.99 pago único)?",
      faq3_a: "<p>La versión gratuita incluye captura de área, ventana y pantalla completa, anotaciones esenciales, hasta 3 pines, captura con desplazamiento básica e historial de 3 elementos.</p><p><strong>Snippy Pro</strong> es un pago único sin suscripción que desbloquea OCR sin conexión ilimitado, pines y capturas largas ilimitadas, historial de 15 elementos con bloqueo de favoritos y los 11 temas / 4 iconos.</p>",
      faq4_q: "¿Se envían capturas o texto OCR a Internet?",
      faq4_a: "<p>No. Todo se ejecuta localmente dentro de macOS App Sandbox. Las capturas no fijadas caducan automáticamente tras 24 horas.</p>",
      faq5_q: "¿Cómo solicito un reembolso?",
      faq5_a: "<p>Apple procesa todos los pagos mediante StoreKit 2. Puedes solicitar un reembolso desde <strong>Snippy → Preferencias → Acerca de → Solicitar un reembolso…</strong> o en <a href=\"https://reportaproblem.apple.com\" rel=\"noopener noreferrer\">reportaproblem.apple.com</a>.</p>",

      contact_h: "¿Aún necesitas ayuda?",
      contact_d: "Incluye tu versión de macOS, modelo de Mac y compilación de Snippy (<em>Preferencias → Acerca de</em>) al escribir.",
      btn_copy: "Copiar",
      btn_copied: "Copiado",

      dlg_title: "Contactar con soporte de Snippy",
      dlg_desc: "Elige cómo prefieres escribirnos. Incluye tu versión de macOS, modelo de Mac y versión de Snippy.",
      dlg_gmail: "Redactar en Gmail",
      dlg_mail: "Abrir app Mail",

      p_meta: "Vigente desde el 8 de diciembre de 2026 · Bundle ID: com.snippy.mac",
      p_title: "Política de privacidad",
      p_lead: "Snippy está diseñado para funcionar totalmente sin conexión. Capturas, anotaciones, pines y el índice OCR en 9 idiomas se ejecutan solo en tu Mac dentro de App Sandbox.",
      sec_disclosure: "Resumen de privacidad de la app",
      disc1_k: "Datos vinculados a ti",
      disc1_v: "<span class=\"status-tag\">Ninguno</span> — No requiere cuenta",
      disc2_k: "Datos no vinculados a ti",
      disc2_v: "<span class=\"status-tag\">Ninguno</span> — Cero analítica, telemetría o SDK de fallos",
      disc3_k: "Procesamiento de imagen y OCR",
      disc3_v: "<span class=\"status-tag\">100% local</span> — Solo inferencia en Apple Silicon",
      disc4_k: "Compras y facturación",
      disc4_v: "<span class=\"status-tag\">Apple StoreKit 2</span> — Procesado directamente por Apple",

      c1_t: "Solo procesamiento en el dispositivo",
      c1_b: "<p>Snippy realiza capturas, detección de ventanas, anotaciones, lupa de color, pines flotantes y reconocimiento PP-OCRv5 en 9 idiomas exclusivamente en tu Mac Apple Silicon. Ninguna imagen, texto ni portapapeles se envía a servidores externos.</p>",
      c2_t: "Sin datos personales ni SDK de seguimiento",
      c2_b: "<p>Snippy no recopila, registra, vende ni comparte datos personales, direcciones IP, identificadores de hardware ni telemetría, y no incluye bibliotecas de análisis o publicidad de terceros.</p>",
      c3_t: "Permisos del sistema y almacenamiento local",
      c3_b: "<p>Snippy funciona dentro de macOS App Sandbox con permisos mínimos:</p><ul><li><strong>Grabación de pantalla:</strong> usada únicamente para capturar píxeles localmente cuando lo solicitas.</li><li><strong>Caché reciente local:</strong> guardada en tu contenedor privado; los elementos no bloqueados caducan tras 24 horas.</li><li><strong>Carpetas elegidas por el usuario:</strong> solo se guardan archivos fuera del contenedor cuando seleccionas una carpeta en el diálogo de macOS.</li><li><strong>Sin acceso de Accesibilidad:</strong> los atajos Carbon Hotkeys nunca leen tus pulsaciones en otras apps.</li></ul>",
      c4_t: "Compras dentro de la app (Apple StoreKit 2)",
      c4_b: "<p>La compra única opcional <strong>Snippy Pro</strong> (<code>com.snippy.mac.pro.lifetime</code>), En familia, restauración y reembolsos son gestionados directamente por Apple mediante StoreKit 2. Snippy nunca accede a tu tarjeta ni cuenta de Apple.</p>",
      c5_t: "Consultas de soporte y contacto",
      c5_b: "<p>Si nos escribes a <a href=\"mailto:manao290495@gmail.com\">manao290495@gmail.com</a>, tu correo y los datos técnicos que compartas se utilizan únicamente para responderte.</p><p><a href=\"./index.html\">← Volver al soporte de Snippy</a></p>",

      footer_copy: "© 2026 Snippy for macOS",
      footer_eula: "CLUF estándar de Apple"
    },

    ru: {
      page_title_support: "Snippy для macOS — Поддержка",
      page_title_privacy: "Snippy для macOS — Политика конфиденциальности",
      skip: "Перейти к основному содержимому",
      nav_support: "Поддержка",
      nav_privacy: "Конфиденциальность",
      nav_contact: "Связаться",
      lang_label: "Язык",

      s_meta: "Версия 1.3.0 · macOS 14+ · Apple Silicon",
      s_title: "Поддержка Snippy",
      s_lead: "Руководство по настройке, горячие клавиши, восстановление покупок и прямая связь с разработчиком Snippy — локальные скриншоты, аннотации на месте, закрепление на экране и офлайн-OCR на 9 языках.",
      btn_email: "Написать в поддержку",
      btn_privacy: "Конфиденциальность",
      sec_quickstart: "Быстрый старт",
      step1_t: "Включите запись экрана",
      step1_d: "Разрешите Snippy в <em>Системных настройках → Конфиденциальность и безопасность → Запись экрана и системного аудио</em>.",
      step2_t: "Снимайте мгновенно",
      step2_d: "Нажмите <kbd>⌃⇧A</kbd> для умного захвата области или выберите режим в строке меню.",
      step3_t: "Ищите офлайн",
      step3_d: "Откройте историю клавишами <kbd>⌃⇧R</kbd> и начните ввод для офлайн-поиска текста на 9 языках.",

      sec_ref: "Справка и горячие клавиши",
      ref1_t: "Умный захват и лупа",
      ref1_d: "Замораживайте экран в разрешении Retina с автопривязкой окон. Включите <strong>пиксельную лупу 15×15</strong> и нажмите <kbd>C</kbd>, чтобы скопировать точный <code>#HEX</code>-код.",
      sc_area: "Область",
      sc_win: "Окно",
      sc_full: "Весь экран",
      sc_scroll: "Прокрутка",
      ref2_t: "Аннотации на месте",
      ref2_d: "Редактируйте прямо поверх снимка без отдельных окон: обрезка и поворот без потерь, нумерация шагов, 5 стилей стрелок, 5 фигур, 7 текстовых выносок, мозаика/размытие и полная отмена <kbd>⌘Z</kbd>.",
      ref3_t: "Arc Fan и Blue Rail",
      ref3_d: "Переключайтесь между веером <strong>Arc Fan</strong> и боковой панелью <strong>Blue Rail</strong> через <kbd>⌃⇧R</kbd> или активный угол. Локальный PP-OCRv5 для <strong>EN · 简 · 繁 · 日 · FR · ES · RU · ไทย · عربي</strong>.",
      ref4_t: "Закрепление поверх окон",
      ref4_d: "Закрепляйте снимки поверх всех окон и пространств macOS. Масштабирование прокруткой или жестом, прозрачность <strong>0–100%</strong>, двойной клик сворачивает в точку.",
      ref5_t: "Темы и App Sandbox",
      ref5_d: "<strong>11 цветовых тем</strong> и <strong>4 официальных значка</strong>. Горячие клавиши Carbon Hotkeys работают в App Sandbox без разрешения Универсального доступа.",

      sec_faq: "Частые вопросы",
      faq1_q: "Как включить разрешение на запись экрана?",
      faq1_a: "<p>Откройте <strong>Системные настройки → Конфиденциальность и безопасность → Запись экрана и системного аудио</strong> и включите <strong>Snippy</strong>.</p><p>Snippy использует нативные Carbon Hotkeys и не запрашивает разрешение Универсального доступа.</p>",
      faq2_q: "Как восстановить Snippy Pro на другом Mac?",
      faq2_a: "<p>Войдите в Mac App Store с тем же Аккаунтом Apple, откройте <strong>Snippy → Настройки → О программе</strong> и нажмите <strong>Восстановить покупки</strong>.</p><p><strong>Snippy Pro навсегда</strong> (<code>com.snippy.mac.pro.lifetime</code>) поддерживает Семейный доступ Apple.</p>",
      faq3_q: "Чем отличается бесплатная версия от Snippy Pro ($9.99 разово)?",
      faq3_a: "<p>Бесплатная версия включает захват области, окна и всего экрана, базовые аннотации, до 3 закреплённых снимков, базовую прокрутку и историю на 3 элемента.</p><p><strong>Snippy Pro</strong> — единоразовая покупка без подписки: безлимитный офлайн-OCR, неограниченные закрепления и длинные скриншоты, история на 15 элементов с блокировкой избранного и все 11 тем / 4 значка.</p>",
      faq4_q: "Отправляются ли скриншоты или текст OCR в интернет?",
      faq4_a: "<p>Нет. Всё выполняется строго локально в macOS App Sandbox. Незакреплённые снимки автоматически удаляются через 24 часа.</p>",
      faq5_q: "Как запросить возврат средств?",
      faq5_a: "<p>Все платежи обрабатываются Apple через StoreKit 2. Запросите возврат в <strong>Snippy → Настройки → О программе → Запросить возврат…</strong> или на <a href=\"https://reportaproblem.apple.com\" rel=\"noopener noreferrer\">reportaproblem.apple.com</a>.</p>",

      contact_h: "Остались вопросы?",
      contact_d: "Укажите версию macOS, модель Mac и сборку Snippy из <em>Настройки → О программе</em> в письме.",
      btn_copy: "Копировать",
      btn_copied: "Скопировано",

      dlg_title: "Связаться с поддержкой Snippy",
      dlg_desc: "Выберите удобный способ связи. Пожалуйста, укажите версию macOS, модель Mac и сборку Snippy.",
      dlg_gmail: "Написать в Gmail",
      dlg_mail: "Открыть Почту",

      p_meta: "Действует с 8 декабря 2026 г. · Bundle ID: com.snippy.mac",
      p_title: "Политика конфиденциальности",
      p_lead: "Snippy создан для полностью автономной работы. Снимки, аннотации, закрепления и индекс OCR на 9 языках обрабатываются строго на вашем Mac в macOS App Sandbox.",
      sec_disclosure: "Сводка конфиденциальности приложения",
      disc1_k: "Данные, связанные с вами",
      disc1_v: "<span class=\"status-tag\">Нет</span> — Учётная запись не требуется",
      disc2_k: "Данные, не связанные с вами",
      disc2_v: "<span class=\"status-tag\">Нет</span> — Ноль аналитики, телеметрии и SDK сбоев",
      disc3_k: "Обработка изображений и OCR",
      disc3_v: "<span class=\"status-tag\">100% на устройстве</span> — Только локально на Apple Silicon",
      disc4_k: "Покупки и оплата",
      disc4_v: "<span class=\"status-tag\">Apple StoreKit 2</span> — Обрабатывается напрямую Apple",

      c1_t: "Обработка только на устройстве",
      c1_b: "<p>Snippy выполняет захват экрана, определение окон, аннотации, пиксельную лупу, закрепление на рабочем столе и распознавание PP-OCRv5 на 9 языках исключительно на вашем Mac Apple Silicon. Скриншоты, текст и буфер обмена никогда не передаются на внешние серверы.</p>",
      c2_t: "Без сбора персональных данных и трекеров",
      c2_b: "<p>Snippy не собирает, не хранит, не продаёт и не передаёт персональные данные, IP-адреса, идентификаторы устройств или телеметрию и не содержит сторонних рекламных или аналитических библиотек.</p>",
      c3_t: "Системные разрешения и локальное хранилище",
      c3_b: "<p>Snippy работает внутри macOS App Sandbox и запрашивает только необходимое:</p><ul><li><strong>Запись экрана:</strong> используется исключительно для локального захвата пикселей по вашему действию.</li><li><strong>Локальный кэш в песочнице:</strong> недавние снимки хранятся в приватном контейнере и удаляются через 24 часа, если не закреплены.</li><li><strong>Папки сохранения:</strong> запись вне контейнера происходит только в папку, выбранную вами в диалоге macOS.</li><li><strong>Без Универсального доступа:</strong> Carbon Hotkeys не считывают ввод в других приложениях.</li></ul>",
      c4_t: "Встроенные покупки (Apple StoreKit 2)",
      c4_b: "<p>Разовая покупка <strong>Snippy Pro</strong> (<code>com.snippy.mac.pro.lifetime</code>), Семейный доступ, восстановление и возвраты обрабатываются Apple через StoreKit 2. Snippy не имеет доступа к банковским картам или паролям Аккаунта Apple.</p>",
      c5_t: "Обращения в поддержку",
      c5_b: "<p>Если вы пишете на <a href=\"mailto:manao290495@gmail.com\">manao290495@gmail.com</a>, ваш адрес и присланная информация используются только для ответа на ваш запрос.</p><p><a href=\"./index.html\">← Вернуться в поддержку Snippy</a></p>",

      footer_copy: "© 2026 Snippy for macOS",
      footer_eula: "Стандартное лицензионное соглашение Apple"
    },

    ar: {
      page_title_support: "Snippy لنظام macOS — الدعم",
      page_title_privacy: "Snippy لنظام macOS — سياسة الخصوصية",
      skip: "الانتقال إلى المحتوى الرئيسي",
      nav_support: "الدعم",
      nav_privacy: "الخصوصية",
      nav_contact: "تواصل",
      lang_label: "اللغة",

      s_meta: "الإصدار 1.3.0 · macOS 14+ · Apple Silicon",
      s_title: "دعم Snippy",
      s_lead: "دليل الإعداد، الاختصارات الافتراضية، استعادة المشتريات، والدعم المباشر لتطبيق Snippy — لقطات شاشة محلية بالكامل، تعليق فوري، تثبيت عائم، وتعرف ضوئي للنصوص دون إنترنت بـ 9 لغات.",
      btn_email: "مراسلة الدعم",
      btn_privacy: "سياسة الخصوصية",
      sec_quickstart: "الإعداد السريع",
      step1_t: "تفعيل تسجيل الشاشة",
      step1_d: "اسمح لتطبيق Snippy من <em>إعدادات النظام ← الخصوصية والأمن ← تسجيل الشاشة وصوت النظام</em>.",
      step2_t: "التقط فوراً",
      step2_d: "اضغط <kbd>⌃⇧A</kbd> للالتقاط الذكي أو اختر أي وضع من أيقونة شريط القوائم.",
      step3_t: "استرجاع وبحث محلي",
      step3_d: "افتح اللقطات الأخيرة عبر <kbd>⌃⇧R</kbd> وابدأ الكتابة للبحث النصي دون إنترنت بـ 9 لغات.",

      sec_ref: "المرجع والاختصارات الافتراضية",
      ref1_t: "الالتقاط الذكي وعدسة الألوان",
      ref1_d: "جمّد الشاشة بدقة Retina مع التقاط تلقائي للنوافذ. فعّل <strong>عدسة البكسل 15×15</strong> واضغط <kbd>C</kbd> لنسخ رمز اللون <code>#HEX</code> بدقة.",
      sc_area: "منطقة",
      sc_win: "نافذة",
      sc_full: "الشاشة كاملة",
      sc_scroll: "تمرير طويل",
      ref2_t: "التعديل الفوري في المكان",
      ref2_d: "علّق مباشرة فوق اللقطة دون نوافذ إضافية: قص وتدوير دون فقدان الجودة، أرقام الخطوات، 5 أنماط أسهم، 5 أشكال، 7 فقاعات نصية، تمويه/فسيفساء، وتراجع كامل عبر <kbd>⌘Z</kbd>.",
      ref3_t: "Arc Fan و Blue Rail",
      ref3_d: "بدّل بين عرض المروحة <strong>Arc Fan</strong> وشريط الحافة <strong>Blue Rail</strong> عبر <kbd>⌃⇧R</kbd> أو الزوايا النشطة. بحث نصي محلي PP-OCRv5 للغات <strong>EN · 简 · 繁 · 日 · FR · ES · RU · ไทย · عربي</strong>.",
      ref4_t: "التثبيت العائم على سطح المكتب",
      ref4_d: "ثبّت أي لقطة فوق جميع النوافذ ومساحات macOS. تكبير بالتمرير أو القرص، شفافية من <strong>0–100%</strong>، ونقر مزدوج للتصغير إلى نقطة.",
      ref5_t: "السمات وبيئة الحماية",
      ref5_d: "خصّص الأشرطة بـ <strong>11 سمة لونية</strong> و<strong>4 أيقونات رسمية</strong>. تعمل اختصارات Carbon Hotkeys داخل App Sandbox دون الحاجة لإذن تسهيلات الاستخدام.",

      sec_faq: "الأسئلة الشائعة",
      faq1_q: "كيف أفعّل إذن تسجيل الشاشة على macOS؟",
      faq1_a: "<p>افتح <strong>إعدادات النظام ← الخصوصية والأمن ← تسجيل الشاشة وصوت النظام</strong> وفعّل خيار <strong>Snippy</strong>.</p><p>يستخدم Snippy اختصارات Carbon الأصلية ولا يطلب أبداً إذن تسهيلات الاستخدام.</p>",
      faq2_q: "كيف أستعيد Snippy Pro على جهاز Mac آخر؟",
      faq2_a: "<p>سجّل الدخول إلى Mac App Store بنفس حساب Apple المستخدم في الشراء، ثم افتح <strong>Snippy ← الإعدادات ← حول</strong> واضغط <strong>Restore Purchases</strong>.</p><p>يدعم <strong>Snippy Pro مدى الحياة</strong> (<code>com.snippy.mac.pro.lifetime</code>) ميزة المشاركة العائلية من Apple.</p>",
      faq3_q: "ما الفرق بين النسخة المجانية و Snippy Pro (9.99$ لمرة واحدة)؟",
      faq3_a: "<p>تشمل النسخة المجانية التقاط المنطقة والنافذة والشاشة الكاملة، التعليقات الأساسية، حتى 3 لقطات مثبتة، التقاط تمرير أساسي، وسجل 3 لقطات حديثة.</p><p><strong>Snippy Pro</strong> شراء لمرة واحدة دون اشتراك يفتح البحث النصي غير المحدود، التثبيت والتقاط التمرير غير المحدود، سجل 15 لقطة مع قفل المفضلة، وجميع السمات الـ 11 والأيقونات الـ 4.</p>",
      faq4_q: "هل تُرسل اللقطات أو النصوص المستخرجة عبر الإنترنت؟",
      faq4_a: "<p>لا أبداً. تتم جميع العمليات محلياً داخل بيئة App Sandbox على جهازك. تنتهي صلاحية اللقطات غير المقفلة تلقائياً بعد 24 ساعة.</p>",
      faq5_q: "كيف أطلب استرداد مبلغ الشراء داخل التطبيق؟",
      faq5_a: "<p>تتم معالجة جميع المدفوعات مباشرة عبر Apple (StoreKit 2). يمكنك طلب الاسترداد من داخل <strong>Snippy ← الإعدادات ← حول ← طلب استرداد…</strong> أو عبر <a href=\"https://reportaproblem.apple.com\" rel=\"noopener noreferrer\">reportaproblem.apple.com</a>.</p>",

      contact_h: "هل لا تزال بحاجة إلى مساعدة؟",
      contact_d: "يرجى تضمين إصدار macOS وطراز Mac ورقم إصدار Snippy من <em>الإعدادات ← حول</em> عند المراسلة.",
      btn_copy: "نسخ",
      btn_copied: "تم النسخ",

      dlg_title: "التواصل مع دعم Snippy",
      dlg_desc: "اختر الطريقة المناسبة للتواصل معنا، مع ذكر إصدار macOS وطراز جهازك وإصدار Snippy.",
      dlg_gmail: "كتابة في Gmail",
      dlg_mail: "فتح تطبيق البريد",

      p_meta: "ساري المفعول منذ 8 ديسمبر 2026 · Bundle ID: com.snippy.mac",
      p_title: "سياسة الخصوصية",
      p_lead: "صُمّم Snippy للعمل دون اتصال بالإنترنت بالكامل. تتم جميع عمليات الالتقاط والتعليق والتثبيت وفهرسة OCR بـ 9 لغات محلياً على جهاز Mac داخل App Sandbox.",
      sec_disclosure: "ملخص الإفصاح عن خصوصية التطبيق",
      disc1_k: "البيانات المرتبطة بك",
      disc1_v: "<span class=\"status-tag\">لا شيء</span> — لا يتطلب إنشاء حساب",
      disc2_k: "البيانات غير المرتبطة بك",
      disc2_v: "<span class=\"status-tag\">لا شيء</span> — دون أي تحليلات أو تتبع أو حزم أعطال",
      disc3_k: "معالجة الصور و OCR",
      disc3_v: "<span class=\"status-tag\">100% على الجهاز</span> — استدلال محلي على Apple Silicon فقط",
      disc4_k: "المشتريات والفوترة",
      disc4_v: "<span class=\"status-tag\">Apple StoreKit 2</span> — تتم المعالجة مباشرة بواسطة Apple",

      c1_t: "معالجة محلية على الجهاز فقط",
      c1_b: "<p>ينفّذ Snippy التقاط الشاشة وكشف النوافذ والتعليقات وعدسة الألوان والتثبيت العائم والتعرف على النصوص PP-OCRv5 بـ 9 لغات حصرياً على جهاز Apple Silicon Mac الخاص بك. لا يتم إرسال أي صور أو نصوص أو محتوى حافظة إلى أي خادم خارجي.</p>",
      c2_t: "عدم جمع بيانات شخصية أو حزم تتبع",
      c2_b: "<p>لا يجمع Snippy أو يسجّل أو يبيع أو يشارك أي بيانات شخصية أو عناوين IP أو معرّفات أجهزة أو إحصاءات استخدام، ولا يحتوي على أي مكتبات تحليل أو إعلان خارجية.</p>",
      c3_t: "أذونات النظام والتخزين المحلي",
      c3_b: "<p>يعمل Snippy داخل بيئة macOS App Sandbox ولا يطلب إلا الحد الأدنى الضروري:</p><ul><li><strong>تسجيل الشاشة:</strong> يُستخدم حصرياً لالتقاط البكسلات محلياً عند تفعيلك للقطة.</li><li><strong>ذاكرة السجل المؤقتة:</strong> تُحفظ داخل حاوية التطبيق الخاصة وتنتهي صلاحية العناصر غير المقفلة تلقائياً بعد 24 ساعة.</li><li><strong>مجلدات الحفظ المختارة:</strong> لا تتم الكتابة خارج الحاوية إلا عند اختيارك لمجلد عبر نافذة الحفظ في macOS.</li><li><strong>دون إذن تسهيلات الاستخدام:</strong> تعتمد الاختصارات على Carbon Hotkeys ولا تقرأ ضغطات المفاتيح في التطبيقات الأخرى.</li></ul>",
      c4_t: "المشتريات داخل التطبيق (Apple StoreKit 2)",
      c4_b: "<p>تتم معالجة ترقية <strong>Snippy Pro</strong> لمرة واحدة (<code>com.snippy.mac.pro.lifetime</code>) والمشاركة العائلية والاستعادة والاسترداد مباشرة عبر Apple وStoreKit 2، دون أن يطّلع Snippy على بطاقتك أو بيانات حساب Apple الخاص بك.</p>",
      c5_t: "استفسارات الدعم والتواصل",
      c5_b: "<p>عند مراسلتنا على <a href=\"mailto:manao290495@gmail.com\">manao290495@gmail.com</a>، يُستخدم بريدك الإلكتروني وأي تفاصيل تشخيصية ترسلها للرد على استفسارك فقط.</p><p><a href=\"./index.html\">← العودة إلى دعم Snippy</a></p>",

      footer_copy: "© 2026 Snippy for macOS",
      footer_eula: "اتفاقية ترخيص Apple القياسية"
    }
  };

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q && T[q]) return q;
    try {
      const saved = localStorage.getItem("snippy-site-lang");
      if (saved && T[saved]) return saved;
    } catch (_) {}
    return "en";
  }

  let currentLang = resolveInitialLang();

  function applyLanguage(code, persist = true) {
    const langObj = LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
    const dict = T[langObj.code] || T.en;
    currentLang = langObj.code;

    document.documentElement.lang = langObj.code === "zh" ? "zh-Hans" : langObj.code;
    document.documentElement.dir = langObj.dir;

    const pageType = document.body.dataset.page === "privacy" ? "page_title_privacy" : "page_title_support";
    document.title = dict[pageType];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    const triggerLabel = document.getElementById("lang-current-label");
    if (triggerLabel) triggerLabel.textContent = langObj.short;

    document.querySelectorAll(".lang-option").forEach((btn) => {
      btn.setAttribute("aria-checked", btn.dataset.lang === langObj.code ? "true" : "false");
    });

    if (persist) {
      try {
        localStorage.setItem("snippy-site-lang", langObj.code);
      } catch (_) {}
    }
  }

  // Language dropdown interaction
  const switcher = document.querySelector(".lang-switcher");
  const trigger = document.getElementById("lang-trigger");
  const menu = document.getElementById("lang-menu");

  if (switcher && trigger && menu) {
    LANGUAGES.forEach((lang) => {
      const li = document.createElement("li");
      li.setAttribute("role", "none");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-option";
      btn.setAttribute("role", "menuitemradio");
      btn.dataset.lang = lang.code;
      btn.innerHTML = `<span>${lang.label}</span><span class="lang-check" aria-hidden="true">✓</span>`;
      btn.addEventListener("click", () => {
        applyLanguage(lang.code, true);
        menu.hidden = true;
        trigger.setAttribute("aria-expanded", "false");
        trigger.focus();
      });
      li.appendChild(btn);
      menu.appendChild(li);
    });

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    document.addEventListener("click", (e) => {
      if (!switcher.contains(e.target) && !menu.hidden) {
        menu.hidden = true;
        trigger.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) {
        menu.hidden = true;
        trigger.setAttribute("aria-expanded", "false");
        trigger.focus();
      }
    });
  }

  // Contact Support Modal Dialog (solves silent mailto: failure when Apple Mail isn't configured)
  const dialog = document.getElementById("support-dialog");
  document.querySelectorAll("[data-open-support-dialog]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (dialog && typeof dialog.showModal === "function") {
        e.preventDefault();
        dialog.showModal();
      }
    });
  });

  if (dialog) {
    const closeBtn = dialog.querySelector(".dialog-close");
    if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());

    // Mandatory fallback for browsers without <dialog closedby="any"> (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      });
    }
  }

  // Copy email helper (works in both contact card and modal dialog)
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const dict = T[currentLang] || T.en;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(SUPPORT_EMAIL);
        } else {
          const ta = document.createElement("textarea");
          ta.value = SUPPORT_EMAIL;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        btn.textContent = dict.btn_copied;
        setTimeout(() => {
          btn.textContent = (T[currentLang] || T.en).btn_copy;
        }, 1800);
      } catch (_) {}
    });
  });

  applyLanguage(currentLang, false);
})();
