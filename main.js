// ============================================================================
// --- ZAPRET LITE 0.2.0 WEBSITE — INTERACTION, MOCKUP, GITHUB & I18N ---
// ============================================================================

const REPO_API_URL = 'https://api.github.com/repos/MorzhPetya/zapret-lite/releases';

const translations = {
  ru: {
    'meta.title': 'Zapret Lite 0.2.0 — Свободный интернет без замедлений',
    'nav.whatsNew': 'Новое в 0.2.0',
    'nav.features': 'Возможности',
    'nav.comparison': 'Преимущества',
    'nav.howItWorks': 'Как начать',
    'nav.faq': 'FAQ',
    'nav.download': 'Скачать',
    'nav.langLabel': 'Язык:',
    'nav.downloadMobile': 'Скачать установщик v0.2.0 (.exe)',
    'nav.github': 'Релизы на GitHub',
    'nav.discordCommunity': 'Сообщество Discord',

    'hero.badge': 'Zapret Lite 0.2.0 • Obsidian Edition • Windows 10 / 11',
    'hero.title': 'Свободный интернет.<br /><span class="silver-gradient">Без замедлений.</span>',
    'hero.subtitle': 'Минималистичный клиент обхода DPI на базе драйвера <strong>WinDivert</strong>. YouTube 4K, Discord Voice и Telegram MTProto WSS на полной скорости провайдера — в новом чёрно-белом стеклянном дизайне.',
    'hero.downloadExe': 'Скачать для Windows',
    'hero.downloadSub': 'v0.2.0 • Установщик .exe • 5.7 МБ',
    'hero.githubBtn': 'Релизы на GitHub',
    'hero.trustPing': '0 ms пинга',
    'hero.trustRam': '< 30 МБ RAM',
    'hero.trustFree': '100% Бесплатно',
    'hero.autoUpdates': 'Автообновления GitHub',

    'mockup.tabMain': 'Главная',
    'mockup.tabTelegram': 'Telegram',
    'mockup.tabStyle': 'Стиль',
    'mockup.tabApi': 'API',
    'mockup.interactiveHint': 'Кликай по вкладкам',
    'mockup.statusOn': 'Запущен • WinDivert активен',
    'mockup.statusOff': 'Остановлен • Нажмите для запуска',
    'mockup.autoLabel': 'Автоматический выбор способа',
    'mockup.autoSub': 'ALT v10 • Auto-Selected',
    'mockup.tgHeading': 'Встроенный туннель Telegram',
    'mockup.tgStatus': 'Туннель активен • 127.0.0.1:1443',
    'mockup.tgRouteLabel': 'МАРШРУТ ОБХОДА',
    'mockup.styleKicker': 'ПЕРСОНАЛИЗАЦИЯ',
    'mockup.styleHeading': '5 тем и живые 3D-фоны',
    'mockup.bgTesseract': 'Тессеракт 3D',
    'mockup.bgBlackhole': 'Чёрная дыра 3D',
    'mockup.bgDots': 'Звёздная пыль',
    'mockup.apiHeading': 'JS Моды и встроенная Вики',
    'mockup.apiWiki': 'Вики / Документация',
    'mockup.apiModState': 'Активен • Песочница',
    'mockup.apiSoon': 'В разработке · Релиз в v0.2.1',

    'metrics.loss': 'Потери пропускной способности',
    'metrics.lossDesc': 'Трафик идёт напрямую к серверам без сторонних узлов',
    'metrics.ram': 'Оперативной памяти',
    'metrics.ramDesc': 'Нативное ядро Tauri + Rust почти не нагружает систему',
    'metrics.yt': 'Плавный просмотр YouTube',
    'metrics.ytDesc': 'Мгновенный отклик googlevideo без буферизации',
    'metrics.ping': 'Дополнительного пинга',
    'metrics.pingDesc': 'Идеально для онлайн-игр и голосовых комнат Discord',

    'bento.tag': 'РЕЛИЗ 0.2.0',
    'bento.title': 'Дизайн и технологии нового поколения',
    'bento.subtitle': 'Каждая деталь Zapret Lite 0.2.0 переработана с нуля: от чёрно-белой стеклянной эстетики до живых 3D-шейдеров и собственного API.',
    'bento.c1Tag': 'ИНТЕРФЕЙС',
    'bento.c1Title': 'Obsidian Monochrome & 5 тем',
    'bento.c1Desc': 'Безрамочное чёрное стекло с плавающей пилюлей навигации, режимом чистого фона Zen Mode и физикой наклона 3D Tilt FX. Переключайте стиль в один клик.',
    'bento.c2Tag': 'GPU ШЕЙДЕРЫ',
    'bento.c2Title': 'Живые 3D-фоны',
    'bento.c2Desc': 'Аппаратно-ускоренные WebGL-сцены прямо в окне клиента: «Тессеракт 3D», «Чёрная дыра 3D», «Звёздная пыль» и «Треугольники».',
    'bento.c3Tag': 'РАСШИРЯЕМОСТЬ',
    'bento.c3Title': 'Открытое API & Вики',
    'bento.c3Desc': 'Создавайте свои кнопки, тумблеры в Настройки и сетевые мониторы на JavaScript через window.zapretlite со встроенной документацией.',
    'bento.c3Ribbon': 'СКОРО · v0.2.1',
    'bento.c4Tag': 'АВТОМАТИЗАЦИЯ',
    'bento.c4Title': 'Умный автоподбор и Мульти-пинг',
    'bento.c4Desc': 'Автовыбор сам тестирует пресеты под вашего провайдера и запоминает лучший способ, а верхний HUD мгновенно замеряет пинг до YouTube, Discord и Cloudflare.',
    'bento.c5Tag': 'ТУННЕЛЬ',
    'bento.c5Title': 'Telegram MTProto WSS',
    'bento.c5Badge': 'НУЖЕН ФИКС',
    'bento.c5Note': 'Туннель на паузе · Готовим патч',
    'bento.c5Desc': 'Локальный прокси 127.0.0.1:1443 поверх защищённых WebSockets с живой картой маршрута и подключением в один клик.',
    'bento.c6Tag': 'ИНСТРУМЕНТЫ',
    'bento.c6Title': 'Консоль, Фиксы и OTA',
    'bento.c6Desc': 'Терминал логов с фильтрами, очистка кэша Discord, Hosts-фикс, Discord RPC, свои списки доменов и подписанные автообновления с GitHub.',

    'features.tag': 'ВОЗМОЖНОСТИ',
    'features.title': 'Всё для быстрого и свободного интернета',
    'features.subtitle': 'Zapret Lite устраняет замедления на пакетном уровне без туннелирования всего трафика через удалённые серверы.',
    'features.f1Title': 'YouTube без ограничений',
    'features.f1Desc': 'Локальная фрагментация TLS ClientHello обходит алгоритмы замедления ТСПУ. Видео в 1080p и 4K 60fps запускаются мгновенно.',
    'features.f2Title': 'Discord & Голосовые каналы',
    'features.f2Desc': 'Стабильная работа Discord Gateway, голоса RTC и демонстрации экрана без обрывов и потерь пакетов, плюс инструмент очистки кэша.',
    'features.f3Title': 'Ядро WinDivert & Rust',
    'features.f3Desc': 'Работает напрямую с системным фильтром пакетов без виртуальных сетевых адаптеров. Чистый бэкенд на Rust и Tauri v2.',
    'features.f4Title': 'Безопасно для игр',
    'features.f4Desc': 'Игровой трафик (CS2, Dota 2, Valorant) остаётся прямым. Никакого искусственного роста пинга или маршрутизации через Европу.',
    'features.f5Title': 'Списки Hostlist и IPSet',
    'features.f5Desc': 'Гибкие редакторы доменов, подсетей CIDR и исключений прямо в Настройках — управляйте правилами без правки текстовых файлов.',
    'features.f6Title': 'Абсолютная приватность',
    'features.f6Desc': 'Никаких аккаунтов, телеметрии и скрытых фоновых служб. Приложение работает полностью автономно на вашем ПК.',

    'comparison.tag': 'ПОЧЕМУ НЕ VPN?',
    'comparison.title': 'Разница заметна с первой секунды',
    'comparison.subtitle': 'Обычные VPN перенаправляют весь трафик через перегруженные серверы. Zapret Lite оставляет соединение прямым.',
    'comparison.colParam': 'Критерий',
    'comparison.colVpn': 'Обычный VPN',
    'comparison.r1Param': 'Скорость загрузки',
    'comparison.r1Zapret': '100% скорости вашего тарифа',
    'comparison.r1Vpn': 'Падает в 2–5 раз из-за серверов',
    'comparison.r2Param': 'Пинг в играх и звонках',
    'comparison.r2Zapret': '0 ms добавочной задержки',
    'comparison.r2Vpn': 'Рост пинга (+40..150 ms)',
    'comparison.r3Param': 'Конфиденциальность',
    'comparison.r3Zapret': 'Прямое соединение без посредников',
    'comparison.r3Vpn': 'Весь трафик проходит через владельца VPN',
    'comparison.r4Param': 'Потребление RAM',
    'comparison.r4Zapret': 'Менее 30 МБ',
    'comparison.r4Vpn': '150–400 МБ',
    'comparison.r5Param': 'Блокировки серверов',
    'comparison.r5Zapret': 'Сервер не используется',
    'comparison.r5Vpn': 'Постоянные блокировки IP адресов',
    'comparison.r6Param': 'Стоимость',
    'comparison.r6Zapret': 'Бесплатно и открыто',
    'comparison.r6Vpn': 'Подписка $5–12/мес',

    'steps.tag': 'БЫСТРЫЙ СТАРТ',
    'steps.title': 'Три шага до полного доступа',
    'steps.subtitle': 'Без консольных команд, батников и ручной настройки служб.',
    'steps.s1Title': 'Скачайте Zapret Lite 0.2.0',
    'steps.s1Desc': 'Загрузите компактный установщик с GitHub Releases и установите за пару секунд.',
    'steps.s2Title': 'Разрешите WinDivert',
    'steps.s2Desc': 'Подтвердите права администратора для запуска сетевого драйвера на локальном ПК.',
    'steps.s3Title': 'Включите защиту',
    'steps.s3Desc': 'Нажмите центральную кнопку питания или активируйте умный автоподбор стратегии.',

    'faq.tag': 'ЧАСТЫЕ ВОПРОСЫ',
    'faq.title': 'Всё, что важно знать',
    'faq.subtitle': 'Если нужна помощь с выбором стратегии под вашего провайдера — загляните в Discord.',
    'faq.q1': 'Это безопасно для компьютера и моих данных?',
    'faq.a1': '<strong>Да, полностью безопасно.</strong> Zapret Lite работает локально и не пересылает ваш трафик через посторонние серверы. Программа лишь модифицирует начальные заголовки пакетов через драйвер WinDivert, чтобы фильтры ТСПУ не срабатывали.',
    'faq.q2': 'Зачем программе права администратора?',
    'faq.a2': 'Windows разрешает перехват и модификацию сетевых пакетов на уровне драйвера <strong>WinDivert</strong> только при запуске с повышенными привилегиями.',
    'faq.q3': 'Вырастет ли пинг в онлайн-играх?',
    'faq.a3': '<strong>Нет.</strong> Игровые пакеты идут напрямую к серверам без проксирования, поэтому задержка в CS2, Dota 2 и Valorant не меняется ни на 1 мс.',
    'faq.q4': 'Как работает умный автоподбор стратегии в v0.2.0?',
    'faq.a4': 'При включении тумблера «Автоматический выбор способа» клиент последовательно проверяет доступность YouTube и Discord на разных пресетах, выбирает самый быстрый и сохраняет его для последующих запусков.',
    'faq.q5': 'Как работает встроенный прокси Telegram?',
    'faq.a5': 'На вкладке Telegram запускается локальный туннель 127.0.0.1:1443 поверх WebSockets TLS. Нажмите «Подключить в Telegram», и параметры применятся к клиенту автоматически.',
    'faq.q6': 'Зачем вкладка API (v0.2.1) и как приходят обновления?',
    'faq.a6': 'Вкладка API позволяет добавлять свои кнопки, переключатели и мониторы на JavaScript по встроенной Вики-документации. А обновления самой программы проверяются и устанавливаются напрямую с GitHub с цифровой проверкой подписи.',

    'community.title': 'Присоединяйтесь к <span class="silver-gradient">сообществу</span>',
    'community.desc': 'Обсуждайте пресеты, делитесь модами для ZapretLite API и получайте новые релизы первыми.',
    'community.btn': 'Discord сервер',
    'community.github': 'GitHub репозиторий',

    'footer.tagline': 'Свободный интернет, чистая скорость и приватность без компромиссов.',
    'footer.navTitle': 'Навигация',
    'footer.navHome': 'Главная',
    'footer.navComparison': 'Сравнение с VPN',
    'footer.commTitle': 'Ресурсы',
    'footer.commDiscord': 'Discord сервер',
    'footer.commFaq': 'Поддержка & FAQ',
    'footer.platTitle': 'Платформа',
    'footer.driver': 'Драйвер: WinDivert',
    'footer.version': 'Версия: 0.2.0 (Obsidian)',

    'toast.title': 'Загрузка началась!',
    'toast.desc': 'Запустите установщик и подтвердите права администратора.'
  },

  en: {
    'meta.title': 'Zapret Lite 0.2.0 — Unrestricted Internet Without Throttling',
    'nav.whatsNew': "What's New in 0.2.0",
    'nav.features': 'Features',
    'nav.comparison': 'Comparison',
    'nav.howItWorks': 'Get Started',
    'nav.faq': 'FAQ',
    'nav.download': 'Download',
    'nav.langLabel': 'Language:',
    'nav.downloadMobile': 'Download v0.2.0 Installer (.exe)',
    'nav.github': 'GitHub Releases',
    'nav.discordCommunity': 'Discord Community',

    'hero.badge': 'Zapret Lite 0.2.0 • Obsidian Edition • Windows 10 / 11',
    'hero.title': 'Unrestricted Internet.<br /><span class="silver-gradient">Zero Slowdowns.</span>',
    'hero.subtitle': 'Minimalist DPI bypass client powered by the <strong>WinDivert</strong> kernel driver. Full-speed YouTube 4K, Discord Voice, and Telegram MTProto WSS — wrapped in pure Obsidian Monochrome glass.',
    'hero.downloadExe': 'Download for Windows',
    'hero.downloadSub': 'v0.2.0 • .exe Installer • 5.7 MB',
    'hero.githubBtn': 'GitHub Releases',
    'hero.trustPing': '0 ms Latency',
    'hero.trustRam': '< 30 MB RAM',
    'hero.trustFree': '100% Free',
    'hero.autoUpdates': 'GitHub Auto-Updates',

    'mockup.tabMain': 'Home',
    'mockup.tabTelegram': 'Telegram',
    'mockup.tabStyle': 'Style',
    'mockup.tabApi': 'API',
    'mockup.interactiveHint': 'Click tabs to explore',
    'mockup.statusOn': 'Running • WinDivert Active',
    'mockup.statusOff': 'Stopped • Click to start',
    'mockup.autoLabel': 'Automatic strategy selection',
    'mockup.autoSub': 'ALT v10 • Auto-Selected',
    'mockup.tgHeading': 'Built-in Telegram Tunnel',
    'mockup.tgStatus': 'Tunnel Active • 127.0.0.1:1443',
    'mockup.tgRouteLabel': 'BYPASS ROUTE',
    'mockup.styleKicker': 'PERSONALIZATION',
    'mockup.styleHeading': '5 Themes & Live 3D Shaders',
    'mockup.bgTesseract': 'Tesseract 3D',
    'mockup.bgBlackhole': 'Black Hole 3D',
    'mockup.bgDots': 'Stardust',
    'mockup.apiHeading': 'JS Mods & Built-in Wiki',
    'mockup.apiWiki': 'Wiki / Docs',
    'mockup.apiModState': 'Active • Sandbox',
    'mockup.apiSoon': 'In Development · Coming in v0.2.1',

    'metrics.loss': 'Bandwidth Loss',
    'metrics.lossDesc': 'Traffic flows directly to destinations without intermediate servers',
    'metrics.ram': 'Memory Footprint',
    'metrics.ramDesc': 'Native Tauri + Rust architecture stays ultra-lightweight',
    'metrics.yt': 'Smooth YouTube',
    'metrics.ytDesc': 'Instant googlevideo response with zero buffering',
    'metrics.ping': 'Added Latency',
    'metrics.pingDesc': 'Built for competitive gaming and crisp Discord voice',

    'bento.tag': 'RELEASE 0.2.0',
    'bento.title': 'Next-generation design meets raw performance',
    'bento.subtitle': 'Every corner of Zapret Lite 0.2.0 was rebuilt from scratch: frameless monochrome frosted glass, hardware 3D shaders, and an extensible JS API.',
    'bento.c1Tag': 'INTERFACE',
    'bento.c1Title': 'Obsidian Monochrome & 5 Themes',
    'bento.c1Desc': 'Frameless dark glass with a sliding Liquid Nav Pill, distraction-free Zen Mode, and smooth 3D Tilt FX physics. Switch themes in one click.',
    'bento.c2Tag': 'GPU SHADERS',
    'bento.c2Title': 'Live 3D Backgrounds',
    'bento.c2Desc': 'Hardware-accelerated WebGL scenes built right into the client: Tesseract 3D, Black Hole 3D, Stardust, and Triangles.',
    'bento.c3Tag': 'EXTENSIBILITY',
    'bento.c3Title': 'Open JS API & Wiki',
    'bento.c3Desc': 'Build custom buttons, settings toggles, and network monitors with JavaScript via window.zapretlite and the built-in interactive Wiki.',
    'bento.c3Ribbon': 'SOON · v0.2.1',
    'bento.c4Tag': 'AUTOMATION',
    'bento.c4Title': 'Smart Auto-Select & Multi-Ping',
    'bento.c4Desc': 'Automatically benchmarks bypass strategies for your ISP, saves the winner, and tracks live YouTube, Discord, and Cloudflare latency in the HUD.',
    'bento.c5Tag': 'TUNNEL',
    'bento.c5Title': 'Telegram MTProto WSS',
    'bento.c5Desc': 'Local 127.0.0.1:1443 tunnel over encrypted WebSockets with live route topology and one-click Telegram setup.',
    'bento.c5Badge': 'NEEDS FIX',
    'bento.c5Note': 'Tunnel paused · Patch in progress',
    'bento.c6Tag': 'UTILITIES',
    'bento.c6Title': 'Pro Console, Fixes & OTA',
    'bento.c6Desc': 'Filterable log terminal, Discord cache cleaner, Hosts fix, Discord RPC, custom Hostlist/IPSet editors, and signed GitHub OTA updates.',

    'features.tag': 'CAPABILITIES',
    'features.title': 'Everything needed for a fast, open web',
    'features.subtitle': 'Zapret Lite defeats throttling at the packet level without routing all traffic through third-party VPN servers.',
    'features.f1Title': 'Unthrottled YouTube',
    'features.f1Desc': 'Local TLS ClientHello fragmentation bypasses ISP throttling algorithms so 1080p and 4K 60fps streams load instantly.',
    'features.f2Title': 'Discord & Voice RTC',
    'features.f2Desc': 'Rock-solid Discord Gateway and UDP voice rooms without disconnects or screen-share lag, plus one-click Discord cache clearing.',
    'features.f3Title': 'WinDivert & Rust Core',
    'features.f3Desc': 'Operates directly with the Windows packet filter driver — no virtual TAP/TUN adapters. Powered by Rust and Tauri v2.',
    'features.f4Title': 'Zero Gaming Latency',
    'features.f4Desc': 'Online game packets (CS2, Dota 2, Valorant) go straight to game servers with zero added milliseconds.',
    'features.f5Title': 'Custom Hostlist & IPSet',
    'features.f5Desc': 'Manage custom domains, CIDR subnets, and exclusion lists directly inside Settings without editing raw files.',
    'features.f6Title': 'Complete Privacy',
    'features.f6Desc': 'No user accounts, no analytics tracking, and no cloud dependencies. Everything runs autonomously on your PC.',

    'comparison.tag': 'WHY NOT VPN?',
    'comparison.title': 'The difference you feel immediately',
    'comparison.subtitle': 'Traditional VPNs squeeze all traffic through remote servers. Zapret Lite keeps your connection direct.',
    'comparison.colParam': 'Criteria',
    'comparison.colVpn': 'Traditional VPN',
    'comparison.r1Param': 'Download Speed',
    'comparison.r1Zapret': '100% of your ISP line speed',
    'comparison.r1Vpn': '2–5x slower due to remote relays',
    'comparison.r2Param': 'Gaming & Voice Ping',
    'comparison.r2Zapret': '0 ms added latency',
    'comparison.r2Vpn': 'Noticeable lag (+40..150 ms)',
    'comparison.r3Param': 'Data Privacy',
    'comparison.r3Zapret': 'Direct peer connection',
    'comparison.r3Vpn': 'All traffic routed through VPN host',
    'comparison.r4Param': 'RAM Usage',
    'comparison.r4Zapret': 'Under 30 MB',
    'comparison.r4Vpn': '150–400 MB',
    'comparison.r5Param': 'Server Blockades',
    'comparison.r5Zapret': 'No server IP to block',
    'comparison.r5Vpn': 'Frequent VPN IP bans',
    'comparison.r6Param': 'Pricing',
    'comparison.r6Zapret': 'Free & Open',
    'comparison.r6Vpn': '$5–12/month subscription',

    'steps.tag': 'QUICK START',
    'steps.title': 'Three steps to unrestricted access',
    'steps.subtitle': 'No terminal commands, batch scripts, or manual service setup.',
    'steps.s1Title': 'Download Zapret Lite 0.2.0',
    'steps.s1Desc': 'Grab the lightweight installer from GitHub Releases and finish setup in seconds.',
    'steps.s2Title': 'Authorize WinDivert',
    'steps.s2Desc': 'Grant Administrator privileges so the local WinDivert packet driver can start.',
    'steps.s3Title': 'Power On',
    'steps.s3Desc': 'Press the glowing power reactor or toggle Smart Auto-Select.',

    'faq.tag': 'FAQ',
    'faq.title': 'Frequently asked questions',
    'faq.subtitle': 'Need help picking a strategy for your ISP? Join our Discord community.',
    'faq.q1': 'Is this safe for my PC and personal data?',
    'faq.a1': '<strong>Yes, completely safe.</strong> Zapret Lite runs locally and never forwards traffic to external servers. It only adjusts initial TCP/TLS packet headers via WinDivert.',
    'faq.q2': 'Why does the app need Administrator rights?',
    'faq.a2': 'Windows only lets applications load the kernel-level <strong>WinDivert</strong> packet capture service when running with elevated Administrator privileges.',
    'faq.q3': 'Will it increase my ping in online games?',
    'faq.a3': '<strong>No.</strong> Gaming traffic stays completely direct without proxying, keeping your latency in CS2, Dota 2, and Valorant untouched.',
    'faq.q4': 'How does Smart Auto-Select work in v0.2.0?',
    'faq.a4': 'When toggled on, the client tests multiple strategies against YouTube and Discord in sequence, picks the fastest working preset, and saves it automatically.',
    'faq.q5': 'How does the built-in Telegram proxy work?',
    'faq.a5': 'The Telegram tab runs a local 127.0.0.1:1443 MTProto tunnel over WebSockets TLS. Click Connect to apply it to Telegram automatically.',
    'faq.q6': 'What is the API tab (v0.2.1) and how do updates work?',
    'faq.a6': 'The API tab lets you write JavaScript mods (buttons, settings toggles, ping monitors) backed by a built-in Wiki. App updates arrive straight from GitHub with cryptographic signature verification.',

    'community.title': 'Join the <span class="silver-gradient">Community</span>',
    'community.desc': 'Share ISP presets, publish ZapretLite API mods, and get the latest releases first.',
    'community.btn': 'Discord Server',
    'community.github': 'GitHub Repository',

    'footer.tagline': 'Unrestricted access, full line speed, and privacy with zero compromises.',
    'footer.navTitle': 'Navigation',
    'footer.navHome': 'Home',
    'footer.navComparison': 'VPN Comparison',
    'footer.commTitle': 'Resources',
    'footer.commDiscord': 'Discord Server',
    'footer.commFaq': 'Support & FAQ',
    'footer.platTitle': 'Platform',
    'footer.driver': 'Driver: WinDivert',
    'footer.version': 'Version: 0.2.0 (Obsidian)',

    'toast.title': 'Download Started!',
    'toast.desc': 'Run the installer and confirm Administrator privileges.'
  }
};

let currentLang = 'ru';
let mockupPowerActive = true;
let liveReleaseState = null;

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initStickyHeader();
  initMobileMenu();
  initFaqAccordion();
  initDownloadToast();
  initSmoothScroll();
  initAppMockup();
  initHeroCanvas();
  initScrollReveal();
  initGitHubReleaseSync();
});


/**
 * 1. Мультиязычность (RU / EN)
 */
function initI18n() {
  const savedLang = localStorage.getItem('zapret_lang');
  if (savedLang === 'en' || savedLang === 'ru') {
    currentLang = savedLang;
  } else {
    const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
    currentLang = /^(ru|be|kk|uk)/.test(browserLang) ? 'ru' : 'en';
  }

  applyLanguage(currentLang, false);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && targetLang !== currentLang) {
        currentLang = targetLang;
        localStorage.setItem('zapret_lang', currentLang);
        applyLanguage(currentLang, true);
      }
    });
  });
}

let langSwitchTimer = null;

function applyLanguage(lang, animate = false) {
  const dict = translations[lang] || translations.ru;
  document.documentElement.lang = lang;

  // Переключатель в шапке реагирует мгновенно
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  const updateDom = () => {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    if (dict['meta.title']) {
      document.title = dict['meta.title'];
    }

    const statusText = document.getElementById('mockup-status-text');
    if (statusText) {
      statusText.textContent = mockupPowerActive ? dict['mockup.statusOn'] : dict['mockup.statusOff'];
    }

    if (liveReleaseState) {
      applyLiveReleaseText();
    }
  };

  if (!animate) {
    updateDom();
    return;
  }

  if (langSwitchTimer) {
    clearTimeout(langSwitchTimer);
  }

  document.body.classList.add('lang-switching');

  langSwitchTimer = setTimeout(() => {
    updateDom();

    // Двойной requestAnimationFrame гарантирует, что браузер сначала отрисует новый текст в прозрачном состоянии, а затем плавно его проявит
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.remove('lang-switching');
        langSwitchTimer = null;
      });
    });
  }, 290);
}

/**
 * 2. Синхронизация актуального релиза и счётчика загрузок с GitHub
 */
async function initGitHubReleaseSync() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4500);

  try {
    const res = await fetch(REPO_API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    if (!res.ok) return;

    const releases = await res.json();
    if (!Array.isArray(releases) || releases.length === 0) return;

    const latest = releases[0];
    const tag = latest.tag_name || 'v0.2.0';
    const cleanVer = tag.replace(/^v/i, '');

    let exeUrl = null;
    let exeSizeMb = null;
    if (Array.isArray(latest.assets)) {
      const exeAsset = latest.assets.find(a => a.name && a.name.toLowerCase().endsWith('.exe'));
      if (exeAsset) {
        exeUrl = exeAsset.browser_download_url;
        exeSizeMb = (exeAsset.size / (1024 * 1024)).toFixed(1);
      }
    }

    let totalDownloads = 0;
    for (const rel of releases) {
      if (Array.isArray(rel.assets)) {
        for (const asset of rel.assets) {
          totalDownloads += Number(asset.download_count || 0);
        }
      }
    }

    liveReleaseState = { tag, cleanVer, exeUrl, exeSizeMb, totalDownloads };
    applyLiveReleaseText();
  } catch {
    clearTimeout(timeoutId);
    // Фоллбэк значения уже заданы в HTML для v0.2.0
  }
}

function applyLiveReleaseText() {
  if (!liveReleaseState) return;
  const { tag, cleanVer, exeUrl, exeSizeMb, totalDownloads } = liveReleaseState;
  const isRu = currentLang === 'ru';

  const headerBadge = document.getElementById('header-version-badge');
  const mockupBadge = document.getElementById('mockup-ver-badge');
  const downloadMeta = document.getElementById('hero-download-meta');
  const dlCountEl = document.getElementById('gh-downloads-count');

  if (headerBadge) headerBadge.textContent = tag;
  if (mockupBadge) mockupBadge.textContent = tag;

  if (exeUrl) {
    document.querySelectorAll('.download-trigger').forEach(a => {
      a.setAttribute('href', exeUrl);
    });
  }

  if (downloadMeta && exeSizeMb) {
    downloadMeta.textContent = isRu
      ? `${tag} • Установщик .exe • ${exeSizeMb} МБ`
      : `${tag} • .exe Installer • ${exeSizeMb} MB`;
  }

  if (dlCountEl && totalDownloads > 0) {
    const formatted = totalDownloads.toLocaleString(isRu ? 'ru-RU' : 'en-US');
    dlCountEl.textContent = isRu ? `${formatted} скачиваний` : `${formatted} downloads`;
  }

  // Если вышла версия новее 0.2.0, обновим также подпись футера
  if (cleanVer && cleanVer !== '0.2.0') {
    const footerVer = document.getElementById('footer-version-text');
    if (footerVer) {
      footerVer.textContent = isRu ? `Версия: ${cleanVer} (Obsidian)` : `Version: ${cleanVer} (Obsidian)`;
    }
  }
}

/**
 * 3. Интерактивный макет Zapret Lite v0.2.0 (вкладки, реактор, темы, Zen Mode)
 */
function initAppMockup() {
  const mockupWin = document.getElementById('mockup-window');
  const navButtons = document.querySelectorAll('.mockup-nav-btn');
  const navPill = document.getElementById('mockup-nav-pill');
  const panels = document.querySelectorAll('.mockup-panel');
  const powerBtn = document.getElementById('mockup-power-btn');
  const reactorWrap = document.getElementById('mockup-reactor-wrap');
  const statusChip = document.getElementById('mockup-status-chip');
  const statusText = document.getElementById('mockup-status-text');
  const timerBadge = document.getElementById('mockup-timer-badge');
  const timerValue = document.getElementById('mockup-session-timer');
  const zenBtn = document.getElementById('mockup-zen-btn');
  const pingPill = document.getElementById('mockup-ping-pill');
  const themeCards = document.querySelectorAll('.mockup-theme-card');

  function moveNavPill(targetBtn) {
    if (!navPill || !targetBtn) return;
    navPill.style.transform = `translateY(${targetBtn.offsetTop}px)`;
  }

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-mockup-tab');
      navButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      moveNavPill(btn);

      panels.forEach(panel => {
        panel.classList.toggle('active', panel.getAttribute('data-panel') === tab);
      });
    });
  });

  // Инициализация положения пилюли
  const initialActive = document.querySelector('.mockup-nav-btn.active');
  if (initialActive) {
    requestAnimationFrame(() => moveNavPill(initialActive));
  }

  // Переключение питания в макете + живой таймер сессии
  let sessionSeconds = 18;
  const formatTime = secs => {
    const h = String(Math.floor(secs / 3600)).padStart(2, '0');
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  setInterval(() => {
    if (!mockupPowerActive || !timerValue) return;
    sessionSeconds += 1;
    timerValue.textContent = formatTime(sessionSeconds);
  }, 1000);

  if (powerBtn && reactorWrap && statusChip && statusText) {
    powerBtn.addEventListener('click', () => {
      mockupPowerActive = !mockupPowerActive;
      reactorWrap.classList.toggle('active', mockupPowerActive);
      statusChip.classList.toggle('active', mockupPowerActive);
      if (timerBadge) timerBadge.classList.toggle('hidden', !mockupPowerActive);

      const dict = translations[currentLang] || translations.ru;
      statusText.textContent = mockupPowerActive ? dict['mockup.statusOn'] : dict['mockup.statusOff'];
    });
  }

  // Симуляция обновления мульти-пинга при клике на плашку пинга
  if (pingPill) {
    const ytEl = document.getElementById('m-ping-yt');
    const dcEl = document.getElementById('m-ping-dc');
    const cfEl = document.getElementById('m-ping-cf');

    pingPill.addEventListener('click', () => {
      if (ytEl) ytEl.textContent = '...';
      if (dcEl) dcEl.textContent = '...';
      if (cfEl) cfEl.textContent = '...';

      setTimeout(() => {
        if (ytEl) ytEl.textContent = `${14 + Math.floor(Math.random() * 6)} ms`;
        if (dcEl) dcEl.textContent = `${19 + Math.floor(Math.random() * 7)} ms`;
        if (cfEl) cfEl.textContent = `${11 + Math.floor(Math.random() * 5)} ms`;
      }, 280);
    });
  }

  // Переключение 5 тем оформления прямо в макете
  if (mockupWin && themeCards.length > 0) {
    themeCards.forEach(card => {
      card.addEventListener('click', () => {
        const theme = card.getAttribute('data-theme');
        if (!theme) return;
        themeCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        mockupWin.setAttribute('data-theme', theme);
      });
    });
  }

  // Zen Mode (режим чистого фона)
  if (zenBtn && mockupWin) {
    zenBtn.addEventListener('click', () => {
      const isZen = mockupWin.classList.toggle('zen-active');
      zenBtn.classList.toggle('active', isZen);
    });
  }

  // Деликатный 3D Tilt FX при наведении мыши на десктопе
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (mockupWin && finePointer && !reducedMotion) {
    mockupWin.addEventListener('mousemove', e => {
      const rect = mockupWin.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mockupWin.style.transform = `rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3.5).toFixed(2)}deg)`;
    });

    mockupWin.addEventListener('mouseleave', () => {
      mockupWin.style.transform = '';
    });
  }
}

/**
 * 4. Невесомый монохромный фон звёздной пыли
 */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-bg-canvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  let stars = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(64, Math.max(24, Math.floor((width * height) / 28000)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.2 + 0.35,
      a: Math.random() * 0.45 + 0.1,
      vy: -(Math.random() * 0.16 + 0.04),
      vx: (Math.random() - 0.5) * 0.08
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      s.x += s.vx;
      s.y += s.vy;
      if (s.y < -4) {
        s.y = height + 4;
        s.x = Math.random() * width;
      }
      if (s.x < -4) s.x = width + 4;
      if (s.x > width + 4) s.x = -4;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.a})`;
      ctx.fill();
    }
    rafId = requestAnimationFrame(frame);
  }

  resize();
  frame();

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      frame();
    }
  });
}

/**
 * 5. Плавное появление блоков при скролле
 */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (els.length === 0) return;

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach(el => observer.observe(el));
}

/**
 * 6. Липкая шапка при прокрутке
 */
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const update = () => header.classList.toggle('scrolled', window.scrollY > 18);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/**
 * 7. Мобильное меню
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.toggle('active');
    toggleBtn.classList.toggle('open');
  });

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('active');
      toggleBtn.classList.remove('open');
    });
  });
}

/**
 * 8. FAQ Аккордеон
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          const otherAns = other.querySelector('.faq-answer');
          if (otherAns) otherAns.style.maxHeight = null;
        }
      });

      if (isActive) {
        item.classList.remove('active');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  if (faqItems.length > 0) {
    const first = faqItems[0];
    const firstAns = first.querySelector('.faq-answer');
    first.classList.add('active');
    if (firstAns) firstAns.style.maxHeight = firstAns.scrollHeight + 'px';
  }
}

/**
 * 9. Toast уведомление о скачивании
 */
function initDownloadToast() {
  const triggers = document.querySelectorAll('.download-trigger');
  const toast = document.getElementById('download-toast');
  if (!toast || triggers.length === 0) return;

  let toastTimer = null;
  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      toast.classList.remove('hidden');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.add('hidden'), 5000);
    });
  });
}

/**
 * 10. Плавный скролл по якорным ссылкам
 */
function initSmoothScroll() {
  const header = document.getElementById('site-header');
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const offset = header ? header.offsetHeight + 12 : 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}
