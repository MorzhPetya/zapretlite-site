// ============================================================================
// --- ZAPRET LITE 0.2.0 WEBSITE — INTERACTION, MOCKUP, GITHUB & I18N ---
// ============================================================================

const REPO_API_URL = 'https://api.github.com/repos/MorzhPetya/zapret-lite/releases';

const translations = {
  ru: {
    'meta.title': 'Zapret Lite 0.2.0 — Свободный интернет без замедлений',
    'nav.whatsNew': 'Новое в 0.2.0',
    'nav.features': 'Возможности',
    'nav.yearReview': 'Итоги 2026',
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
    'toast.desc': 'Запустите установщик и подтвердите права администратора.',

    'yr.tag': 'ИТОГИ 2026 • ZAPRET LITE WRAPPED',
    'yr.title': 'Путь Zapret Lite в <span class="silver-gradient">2026 году</span>',
    'yr.subtitle': 'От первой сборки v0.1.1 в июле до Obsidian Edition — реальная статистика GitHub, график загрузок и хронология всех релизов.',
    'yr.openStoryBtn': 'Смотреть в формате сторис',
    'yr.kpiDownloads': 'Всего скачиваний',
    'yr.kpiDownloadsSub': 'GitHub Releases • Live',
    'yr.kpiPeak': 'Рекорд версии v0.2.0',
    'yr.kpiPeakSub': 'Топ-релиз года',
    'yr.kpiReleases': 'Релизов за год',
    'yr.kpiLines': 'Строк кода',
    'yr.chartTitle': 'График скачиваний 2026',
    'yr.chartSubtitle': 'Пик разработки — июль • Хит года — v0.2.0',
    'yr.chartMonths': 'По месяцам',
    'yr.chartVersions': 'По версиям',
    'yr.chartFootnote': 'Данные синхронизируются напрямую с GitHub Releases API.',
    'yr.devlogTitle': 'Девлог 2026 по месяцам',
    'yr.devlogSubtitle': 'Нажмите на месяц, чтобы увидеть обновления',
    'yr.mJul': 'Июль',
    'yr.mAug': 'Август',
    'yr.mOct': 'Октябрь',
    'yr.mNov': 'Ноябрь',
    'yr.mDec': 'Декабрь',
    'yr.s1Kicker': 'НАЧАЛО ПУТИ',
    'yr.s1Title': 'Первый релиз v0.1.1',
    'yr.s1Text': 'Именно в этот день вышел первый билд Zapret Lite с автообновлением. С тех пор прошло 163 дня непрерывной разработки.',
    'yr.s1Chip': '163 дня в эфире • 6 месяцев роста',
    'yr.s2Kicker': 'МАСШТАБ ГОДА',
    'yr.s2Title': 'скачивания на GitHub Releases',
    'yr.s2Releases': 'релизов',
    'yr.s2Lines': 'строк кода',
    'yr.s2Text': 'Никакой рекламы и скрытой телеметрии — всё на Rust, Tauri v2 и чистом JS.',
    'yr.s3Kicker': 'ГЛАВНЫЕ РЕКОРДЫ',
    'yr.s3Title': 'Хит года — 16 скачиваний',
    'yr.s3Text': 'Самым продуктивным месяцем стал июль: 6 релизов и 35 скачиваний. А главным хитом — ноябрьский релиз Obsidian Edition.',
    'yr.s3Chip': 'Июль: 6 релизов • Ноябрь: топ-версия',
    'yr.s4Kicker': 'ЭВОЛЮЦИЯ 2026',
    'yr.s4Title': '4 главных прорыва',
    'yr.s4Item1': 'Ядро WinDivert и автообновления (Июль)',
    'yr.s4Item2': 'Игровой фильтр и терминал логов (Июль–Август)',
    'yr.s4Item3': 'Telegram MTProto WSS и сайт (Октябрь)',
    'yr.s4Item4': 'Obsidian Monochrome, 5 тем и 3D WebGL (Ноябрь)',
    'yr.s5Kicker': 'ВПЕРЁД В 2027',
    'yr.s5Title': 'Спасибо, что вы с нами',
    'yr.s5Text': 'В следующем году вас ждут открытое JS API со встроенной Вики, патч Telegram-туннеля и фон «Морозное стекло».',
    'yr.s5Download': 'Скачать v0.2.0',
    'yr.s5Close': 'Закрыть',
    'yr.cdTitle': 'ДО НОВОГО 2027 ГОДА',
    'yr.cdHappyTitle': 'С Новым 2027 годом!',
    'yr.cdHappySub': 'Спасибо, что провели 2026 год вместе с Zapret Lite — впереди v0.2.1 и новые высоты.'
  },

  en: {
    'meta.title': 'Zapret Lite 0.2.0 — Unrestricted Internet Without Throttling',
    'nav.whatsNew': "What's New in 0.2.0",
    'nav.features': 'Features',
    'nav.yearReview': '2026 Recap',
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
    'toast.desc': 'Run the installer and confirm Administrator privileges.',

    'yr.tag': '2026 RECAP • ZAPRET LITE WRAPPED',
    'yr.title': 'Zapret Lite through <span class="silver-gradient">2026</span>',
    'yr.subtitle': 'From the very first v0.1.1 build in July to Obsidian Edition — real GitHub stats, download chart, and full release timeline.',
    'yr.openStoryBtn': 'Watch Story Recap',
    'yr.kpiDownloads': 'Total downloads',
    'yr.kpiDownloadsSub': 'GitHub Releases • Live',
    'yr.kpiPeak': 'Peak release v0.2.0',
    'yr.kpiPeakSub': 'Top build of the year',
    'yr.kpiReleases': 'Releases in 2026',
    'yr.kpiLines': 'Lines of code',
    'yr.chartTitle': '2026 Download Chart',
    'yr.chartSubtitle': 'Peak dev month — July • Top build — v0.2.0',
    'yr.chartMonths': 'By month',
    'yr.chartVersions': 'By version',
    'yr.chartFootnote': 'Synced live from the GitHub Releases API.',
    'yr.devlogTitle': '2026 Monthly Devlog',
    'yr.devlogSubtitle': 'Select a month to inspect release highlights',
    'yr.mJul': 'July',
    'yr.mAug': 'August',
    'yr.mOct': 'October',
    'yr.mNov': 'November',
    'yr.mDec': 'December',
    'yr.s1Kicker': 'THE BEGINNING',
    'yr.s1Title': 'First release v0.1.1',
    'yr.s1Text': 'The day the very first Zapret Lite build shipped with auto-updates. 163 days of steady iteration since launch.',
    'yr.s1Chip': '163 days live • 6 months of growth',
    'yr.s2Kicker': 'YEAR IN NUMBERS',
    'yr.s2Title': 'downloads on GitHub Releases',
    'yr.s2Releases': 'releases',
    'yr.s2Lines': 'lines of code',
    'yr.s2Text': 'No ads and no hidden telemetry — built with Rust, Tauri v2, and clean JS.',
    'yr.s3Kicker': 'TOP MILESTONES',
    'yr.s3Title': 'Hit of the year — 16 downloads',
    'yr.s3Text': 'July was the most active month with 6 releases and 35 downloads. November’s Obsidian Edition became the top release.',
    'yr.s3Chip': 'July: 6 releases • Nov: top build',
    'yr.s4Kicker': '2026 EVOLUTION',
    'yr.s4Title': '4 major breakthroughs',
    'yr.s4Item1': 'WinDivert core & Auto-Updates (July)',
    'yr.s4Item2': 'Game filter & Log terminal (July–Aug)',
    'yr.s4Item3': 'Telegram MTProto WSS & Website (Oct)',
    'yr.s4Item4': 'Obsidian Monochrome, 5 themes & 3D WebGL (Nov)',
    'yr.s5Kicker': 'ON TO 2027',
    'yr.s5Title': 'Thank you for being here',
    'yr.s5Text': 'Next up: Open JS API with built-in Wiki, a Telegram tunnel patch, and the Frosted Glass background.',
    'yr.s5Download': 'Download v0.2.0',
    'yr.s5Close': 'Close',
    'yr.cdTitle': 'COUNTDOWN TO 2027',
    'yr.cdHappyTitle': 'Happy New Year 2027!',
    'yr.cdHappySub': 'Thank you for spending 2026 with Zapret Lite — v0.2.1 and big updates are ahead.'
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
  initBentoTesseract();
  initScrollReveal();
  initGitHubReleaseSync();
  initYearReview();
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

    if (typeof refreshYearReviewLocale === 'function') {
      refreshYearReviewLocale(false);
    }

    if (typeof syncSnowToggleA11y === 'function') {
      syncSnowToggleA11y();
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
    updateYearReviewFromGitHub(releases);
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
 * 4. Невесомый монохромный снегопад на фоне (только в Winter Mode) + пауза
 */
let snowPaused = false;

function syncSnowToggleA11y() {
  const btn = document.getElementById('snow-toggle-btn');
  if (!btn) return;
  const isRu = currentLang === 'ru';
  const label = snowPaused
    ? (isRu ? 'Включить снег' : 'Resume snow')
    : (isRu ? 'Выключить снег' : 'Pause snow');
  const textEl = document.getElementById('snow-toggle-text');
  if (textEl) {
    textEl.textContent = isRu ? 'Снег' : 'Snow';
  }
  btn.classList.toggle('is-paused', snowPaused);
  btn.setAttribute('aria-pressed', snowPaused ? 'true' : 'false');
  btn.setAttribute('aria-label', label);
  btn.setAttribute('title', label);
}

function initHeroCanvas() {
  if (!window.WINTER_ACTIVE) return;
  const canvas = document.getElementById('hero-bg-canvas');
  const toggleBtn = document.getElementById('snow-toggle-btn');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  try {
    snowPaused = localStorage.getItem('zapret_snow_paused') === '1';
  } catch (_) {
    snowPaused = false;
  }
  if (reducedMotion) snowPaused = true;

  document.documentElement.classList.toggle('snow-paused', snowPaused);
  syncSnowToggleA11y();

  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  let particles = [];
  let time = 0;

  function createParticle(randomY) {
    const roll = Math.random();
    const layer = roll < 0.55 ? 0 : roll < 0.87 ? 1 : 2;
    const r = layer === 0
      ? Math.random() * 0.9 + 0.55
      : layer === 1
        ? Math.random() * 1.1 + 1.25
        : Math.random() * 1.6 + 2.25;
    const vy = layer === 0
      ? Math.random() * 0.25 + 0.25
      : layer === 1
        ? Math.random() * 0.3 + 0.45
        : Math.random() * 0.32 + 0.65;
    const a = layer === 0
      ? Math.random() * 0.28 + 0.18
      : layer === 1
        ? Math.random() * 0.32 + 0.32
        : Math.random() * 0.26 + 0.42;

    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10 - Math.random() * 20,
      r,
      a,
      vy,
      layer,
      baseWind: (Math.random() - 0.35) * 0.12,
      swayAmp: 0.15 + layer * 0.16 + Math.random() * 0.18,
      swayFreq: 0.008 + Math.random() * 0.01,
      phase: Math.random() * Math.PI * 2
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(96, Math.max(55, Math.floor((width * height) / 18500)));
    particles = Array.from({ length: count }, () => createParticle(true));
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function frame() {
    if (snowPaused || document.hidden) {
      rafId = null;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    time += 1;

    for (const p of particles) {
      p.x += p.baseWind + Math.sin(time * p.swayFreq + p.phase) * p.swayAmp;
      p.y += p.vy;

      if (p.y > height + 10) {
        p.y = -10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      if (p.r > 1.8) {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 1.45);
        grad.addColorStop(0, `rgba(255, 255, 255, ${p.a})`);
        grad.addColorStop(0.5, `rgba(220, 232, 250, ${p.a * 0.35})`);
        grad.addColorStop(1, 'rgba(220, 232, 250, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 1.45, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 248, 255, ${p.a})`;
        ctx.fill();
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  function startLoop() {
    if (snowPaused || document.hidden || rafId) return;
    if (width === 0 || height === 0) resize();
    frame();
  }

  if (toggleBtn) {
    if (reducedMotion) {
      toggleBtn.disabled = true;
      toggleBtn.style.opacity = '0.45';
      toggleBtn.style.cursor = 'default';
    } else {
      toggleBtn.addEventListener('click', () => {
        snowPaused = !snowPaused;
        try {
          localStorage.setItem('zapret_snow_paused', snowPaused ? '1' : '0');
        } catch (_) {}
        document.documentElement.classList.toggle('snow-paused', snowPaused);
        syncSnowToggleA11y();
        if (snowPaused) {
          stopLoop();
          ctx.clearRect(0, 0, width, height);
        } else {
          startLoop();
        }
      });
    }
  }

  if (!reducedMotion) {
    resize();
    if (!snowPaused) startLoop();

    window.addEventListener('resize', () => {
      resize();
      if (snowPaused) ctx.clearRect(0, 0, width, height);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopLoop();
      } else if (!snowPaused) {
        startLoop();
      }
    });
  }
}

/**
 * 4b. Интерактивный 4D-тессеракт в Bento-карточке «Живые 3D-фоны»
 */
function initBentoTesseract() {
  const canvas = document.getElementById('bento-tesseract-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const card = canvas.closest('.bento-card') || canvas;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 16 вершин гиперкуба в 4D (±1, ±1, ±1, ±1)
  const vertices4D = [];
  for (let i = 0; i < 16; i++) {
    vertices4D.push([
      (i & 1) ? 1 : -1,
      (i & 2) ? 1 : -1,
      (i & 4) ? 1 : -1,
      (i & 8) ? 1 : -1
    ]);
  }

  // 32 ребра (соединяем вершины с расстоянием Хэмминга = 1)
  const edges = [];
  for (let i = 0; i < 16; i++) {
    for (let j = i + 1; j < 16; j++) {
      const diff = i ^ j;
      if (diff && (diff & (diff - 1)) === 0) {
        edges.push([i, j]);
      }
    }
  }

  let cssW = 220;
  let cssH = 148;
  let rafId = null;
  let isVisible = true;
  let angle = 0.4;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let tiltX = 0;
  let tiltY = 0;
  let hoverTarget = 0;
  let hoverBoost = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    cssW = Math.max(120, Math.round(rect.width || 220));
    cssH = Math.max(110, Math.round(rect.height || 148));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(cssW * dpr);
    canvas.height = Math.floor(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function renderFrame() {
    ctx.clearRect(0, 0, cssW, cssH);

    // Плавная инерция наклона за курсором
    tiltX += (targetTiltX - tiltX) * 0.08;
    tiltY += (targetTiltY - tiltY) * 0.08;
    hoverBoost += (hoverTarget - hoverBoost) * 0.08;

    const cx = cssW / 2;
    const cy = cssH / 2 - 4;
    const scale = Math.min(cssW, cssH) * 0.56;

    // Деликатное ядро свечения
    const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 1.15);
    coreGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.08 + hoverBoost * 0.07).toFixed(3)})`);
    coreGrad.addColorStop(0.5, `rgba(210, 224, 244, ${(0.025 + hoverBoost * 0.025).toFixed(3)})`);
    coreGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, scale * 1.15, 0, Math.PI * 2);
    ctx.fill();

    const aXW = angle * 0.85 + tiltY * 0.45;
    const aZW = angle * 0.52;
    const aXY = angle * 0.28 + tiltX * 0.55;
    const aXZ = angle * 0.46 + tiltX * 0.9;
    const aYZ = 0.42 + tiltY * 0.8;

    const cosXW = Math.cos(aXW), sinXW = Math.sin(aXW);
    const cosZW = Math.cos(aZW), sinZW = Math.sin(aZW);
    const cosXY = Math.cos(aXY), sinXY = Math.sin(aXY);
    const cosXZ = Math.cos(aXZ), sinXZ = Math.sin(aXZ);
    const cosYZ = Math.cos(aYZ), sinYZ = Math.sin(aYZ);

    const projected = vertices4D.map(v => {
      let x = v[0], y = v[1], z = v[2], w = v[3];

      // 4D вращение в плоскостях XW и ZW
      let nx = x * cosXW - w * sinXW;
      let nw = x * sinXW + w * cosXW;
      x = nx; w = nw;

      let nz = z * cosZW - w * sinZW;
      nw = z * sinZW + w * cosZW;
      z = nz; w = nw;

      // Проекция 4D -> 3D
      const wDist = 2.75;
      const p4 = 1 / (wDist - w);
      x *= p4; y *= p4; z *= p4;

      // 3D вращения
      nx = x * cosXY - y * sinXY;
      let ny = x * sinXY + y * cosXY;
      x = nx; y = ny;

      nx = x * cosXZ - z * sinXZ;
      nz = x * sinXZ + z * cosXZ;
      x = nx; z = nz;

      ny = y * cosYZ - z * sinYZ;
      nz = y * sinYZ + z * cosYZ;
      y = ny; z = nz;

      // Проекция 3D -> 2D
      const zDist = 1.95;
      const p3 = zDist / (zDist - z);
      return {
        x: cx + x * p3 * scale,
        y: cy + y * p3 * scale,
        z,
        p4
      };
    });

    // Сортируем рёбра от дальних к ближним для чистой глубины
    const sortedEdges = edges.map(([i, j]) => ({
      a: projected[i],
      b: projected[j],
      depth: (projected[i].z + projected[j].z) * 0.5
    })).sort((e1, e2) => e1.depth - e2.depth);

    ctx.lineCap = 'round';
    for (const e of sortedEdges) {
      const norm = Math.max(0, Math.min(1, (e.depth + 0.6) / 1.2));
      const alpha = 0.14 + norm * (0.58 + hoverBoost * 0.24);
      ctx.strokeStyle = `rgba(244, 248, 255, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 0.8 + norm * 1.05;
      ctx.beginPath();
      ctx.moveTo(e.a.x, e.a.y);
      ctx.lineTo(e.b.x, e.b.y);
      ctx.stroke();
    }

    // Светящиеся вершины
    for (const p of projected) {
      const norm = Math.max(0, Math.min(1, (p.z + 0.6) / 1.2));
      const r = 1.05 + norm * (1.35 + hoverBoost * 0.35);
      const alpha = 0.28 + norm * (0.64 + hoverBoost * 0.16);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop() {
    if (!isVisible || document.hidden || reducedMotion) {
      rafId = null;
      return;
    }
    angle += 0.0085 + hoverBoost * 0.005;
    renderFrame();
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (reducedMotion || !isVisible || document.hidden || rafId) return;
    rafId = requestAnimationFrame(loop);
  }

  resize();
  renderFrame();

  if (reducedMotion) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer) {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      targetTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.5;
      targetTiltY = ((e.clientY - rect.top) / rect.height - 0.5) * 1.2;
      hoverTarget = 1;
    });
    card.addEventListener('mouseleave', () => {
      targetTiltX = 0;
      targetTiltY = 0;
      hoverTarget = 0;
    });
  }

  window.addEventListener('resize', () => {
    resize();
    renderFrame();
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden) {
      start();
    }
  });

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      isVisible = entries.some(e => e.isIntersecting);
      if (isVisible) {
        resize();
        start();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }, { threshold: 0.05 });
    obs.observe(canvas);
  } else {
    start();
  }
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

// ============================================================================
// --- 11. ИТОГИ 2026 ГОДА (ZAPRET LITE WRAPPED — ТОЛЬКО В WINTER MODE) ---
// ============================================================================

const yearReviewData = {
  totalDownloads: 74,
  totalReleases: 10,
  peakTag: 'v0.2.0',
  peakDownloads: 16,
  months: [
    { key: 'jul', monthNum: 7, shortRu: 'Июл', shortEn: 'Jul', fullRu: 'Июль', fullEn: 'July', count: 35, releases: 6 },
    { key: 'aug', monthNum: 8, shortRu: 'Авг', shortEn: 'Aug', fullRu: 'Август', fullEn: 'August', count: 8, releases: 1 },
    { key: 'sep', monthNum: 9, shortRu: 'Сен', shortEn: 'Sep', fullRu: 'Сентябрь', fullEn: 'September', count: 0, releases: 0 },
    { key: 'oct', monthNum: 10, shortRu: 'Окт', shortEn: 'Oct', fullRu: 'Октябрь', fullEn: 'October', count: 15, releases: 2 },
    { key: 'nov', monthNum: 11, shortRu: 'Ноя', shortEn: 'Nov', fullRu: 'Ноябрь', fullEn: 'November', count: 16, releases: 1 },
    { key: 'dec', monthNum: 12, shortRu: 'Дек', shortEn: 'Dec', fullRu: 'Декабрь', fullEn: 'December', count: 0, releases: 0 }
  ],
  versions: [
    { tag: 'v0.1.1', count: 6, date: '14.07' },
    { tag: 'v0.1.2', count: 5, date: '14.07' },
    { tag: 'v0.1.3', count: 7, date: '15.07' },
    { tag: 'v0.1.4', count: 4, date: '20.07' },
    { tag: 'v0.1.5', count: 5, date: '21.07' },
    { tag: 'v0.1.6', count: 8, date: '31.07' },
    { tag: 'v0.1.7', count: 8, date: '07.08' },
    { tag: 'v0.1.8', count: 8, date: '11.10' },
    { tag: 'v0.1.9', count: 7, date: '14.10' },
    { tag: 'v0.2.0', count: 16, date: '21.11' }
  ],
  devlog: {
    jul: {
      badgeRu: '6 релизов',
      badgeEn: '6 releases',
      titleRu: 'Старт проекта и 6 релизов за 18 дней',
      titleEn: 'Project Launch & 6 Builds in 18 Days',
      versions: ['v0.1.1', 'v0.1.2', 'v0.1.3', 'v0.1.4', 'v0.1.5', 'v0.1.6'],
      downloads: 35,
      itemsRu: [
        '14 июля вышел первый релиз v0.1.1 с поддержкой автообновления.',
        'Добавлены пользовательское соглашение, игровой режим и авто-исправление ошибок.',
        'Появился отдельный терминал логов и глобальный ребрендинг Zapret Lite.',
        'Исправлена работа IPSet, улучшена стабильность игрового фильтра.'
      ],
      itemsEn: [
        'Shipped the first v0.1.1 build with auto-updates on July 14.',
        'Added Terms of Service, Game Mode, and one-click error auto-fix.',
        'Introduced dedicated log terminal and full Zapret Lite rebrand.',
        'Fixed IPSet handling and stabilized gaming traffic filtering.'
      ]
    },
    aug: {
      badgeRu: '1 релиз',
      badgeEn: '1 release',
      titleRu: 'Стабилизация IPSet и полировка',
      titleEn: 'IPSet Stability & Core Polish',
      versions: ['v0.1.7'],
      downloads: 8,
      itemsRu: [
        'Дополнительные исправления списков IPSet и сетевых правил.',
        'Визуальные и технические улучшения интерфейса и стабильности.',
        'Подготовка архитектурного задела к осеннему глобальному апдейту.'
      ],
      itemsEn: [
        'Further IPSet list fixes and network routing stability improvements.',
        'Visual refinements and reliability upgrades across the UI.',
        'Laid the architectural foundation for the autumn major release.'
      ]
    },
    oct: {
      badgeRu: '2 релиза',
      badgeEn: '2 releases',
      titleRu: 'Глобальный апдейт и обход Telegram',
      titleEn: 'Major Update & Telegram Bypass',
      versions: ['v0.1.8', 'v0.1.9'],
      downloads: 15,
      itemsRu: [
        'Релиз v0.1.8 — крупное структурное обновление приложения.',
        'В v0.1.9 добавлен обход замедления Telegram (MTProto over WSS).',
        'Заметное визуальное обновление и запуск первого веб-сайта.'
      ],
      itemsEn: [
        'Shipped v0.1.8 — a major structural overhaul of the client.',
        'Added Telegram throttling bypass (MTProto over WSS) in v0.1.9.',
        'Visual refresh and launch of the first official website.'
      ]
    },
    nov: {
      badgeRu: 'Топ-релиз',
      badgeEn: 'Top release',
      titleRu: 'Obsidian Edition и 3D WebGL-фоны',
      titleEn: 'Obsidian Edition & 3D WebGL Shaders',
      versions: ['v0.2.0'],
      downloads: 16,
      itemsRu: [
        'Полный редизайн в чёрно-белом стеклянном стиле Obsidian Monochrome и 5 тем.',
        'Добавлены живые GPU-фоны: «Тессеракт 3D», «Чёрная дыра 3D» и «Звёздная пыль».',
        'Режим чистого фона Zen Mode, 3D Tilt FX и мульти-пинг сервисов.',
        'Абсолютный рекорд года по скачиваниям одной версии.'
      ],
      itemsEn: [
        'Full Obsidian Monochrome frosted glass redesign with 5 selectable themes.',
        'Added GPU-accelerated WebGL shaders: Tesseract 3D, Black Hole 3D & Stardust.',
        'Introduced Zen Mode, 3D Tilt FX, and live multi-service ping HUD.',
        'Set the single-release download record for the entire year.'
      ]
    },
    dec: {
      badgeRu: 'В работе',
      badgeEn: 'In progress',
      titleRu: 'Новый сайт на GitHub Pages и v0.2.1',
      titleEn: 'New GitHub Pages Site & v0.2.1 Prep',
      versions: ['Web 2.0', 'v0.2.1'],
      downloads: 0,
      itemsRu: [
        'Перенос zapretlite.top на GitHub Pages в стиле Apple Obsidian Monochrome.',
        'Добавлена страница техработ и сезонный режим Winter Obsidian.',
        'В разработке: открытое JS API со встроенной Вики и патч Telegram-туннеля.'
      ],
      itemsEn: [
        'Migrated zapretlite.top to GitHub Pages with Apple Obsidian design.',
        'Built dedicated maintenance mode and seasonal Winter Obsidian theme.',
        'In development: Open JS API with built-in Wiki and Telegram tunnel patch.'
      ]
    }
  }
};

let yrChartMode = 'months';
let yrActiveMonth = 'jul';
let yrSelectedBarKey = null;
let yrStoryIndex = 0;
let yrStoryTimer = null;
let yrStoryOpen = false;
let yrCountersDone = false;

function formatNumSpace(val) {
  return Math.round(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function updateYearReviewFromGitHub(releases) {
  if (!Array.isArray(releases) || releases.length === 0) return;

  const rel2026 = releases.filter(r => {
    const dt = new Date(r.published_at || r.created_at || '');
    return !Number.isNaN(dt.getTime()) && dt.getFullYear() === 2026;
  });
  if (rel2026.length === 0) return;

  let total = 0;
  let peakCount = -1;
  let peakTag = 'v0.2.0';
  const monthTotals = { 7: 0, 8: 0, 9: 0, 10: 0, 11: 0, 12: 0 };
  const monthRelCounts = { 7: 0, 8: 0, 9: 0, 10: 0, 11: 0, 12: 0 };

  const versions = rel2026
    .slice()
    .sort((a, b) => new Date(a.published_at) - new Date(b.published_at))
    .map(r => {
      let dl = 0;
      if (Array.isArray(r.assets)) {
        for (const a of r.assets) dl += Number(a.download_count || 0);
      }
      total += dl;
      if (dl >= peakCount) {
        peakCount = dl;
        peakTag = r.tag_name || peakTag;
      }
      const d = new Date(r.published_at);
      const m = d.getMonth() + 1;
      if (monthTotals[m] !== undefined) {
        monthTotals[m] += dl;
        monthRelCounts[m] += 1;
      }
      const day = String(d.getDate()).padStart(2, '0');
      const mo = String(m).padStart(2, '0');
      return { tag: r.tag_name || 'build', count: dl, date: `${day}.${mo}` };
    });

  yearReviewData.totalDownloads = total;
  yearReviewData.totalReleases = rel2026.length;
  yearReviewData.peakTag = peakTag;
  yearReviewData.peakDownloads = Math.max(0, peakCount);
  yearReviewData.versions = versions;
  yearReviewData.months.forEach(entry => {
    entry.count = monthTotals[entry.monthNum] || 0;
    entry.releases = monthRelCounts[entry.monthNum] || 0;
  });

  // Обновляем KPI и сторис
  const dlEl = document.getElementById('yr-kpi-downloads');
  const peakEl = document.getElementById('yr-kpi-peak');
  const relEl = document.getElementById('yr-kpi-releases');
  const relSub = document.getElementById('yr-kpi-releases-sub');
  if (dlEl) {
    dlEl.setAttribute('data-count-target', String(total));
    if (yrCountersDone) dlEl.textContent = formatNumSpace(total);
  }
  if (peakEl) {
    peakEl.setAttribute('data-count-target', String(yearReviewData.peakDownloads));
    if (yrCountersDone) peakEl.textContent = formatNumSpace(yearReviewData.peakDownloads);
  }
  if (relEl) {
    relEl.setAttribute('data-count-target', String(rel2026.length));
    if (yrCountersDone) relEl.textContent = formatNumSpace(rel2026.length);
  }
  if (relSub && versions.length > 0) {
    relSub.textContent = `${versions[0].tag} → ${versions[versions.length - 1].tag}`;
  }

  refreshYearReviewLocale();
}

function getInsightText(item) {
  const isRu = currentLang === 'ru';
  if (yrChartMode === 'months') {
    const name = isRu ? item.fullRu : item.fullEn;
    if (item.releases === 0) {
      return isRu
        ? `${name}: без релизов (подготовка)`
        : `${name}: no releases (prep)`;
    }
    return isRu
      ? `${name}: ${item.count} скачиваний • ${item.releases} ${item.releases === 1 ? 'релиз' : item.releases < 5 ? 'релиза' : 'релизов'}`
      : `${name}: ${item.count} downloads • ${item.releases} ${item.releases === 1 ? 'release' : 'releases'}`;
  }
  const isPeak = item.count === yearReviewData.peakDownloads && item.count > 0;
  return isRu
    ? `${item.tag} (${item.date}): ${item.count} скачиваний${isPeak ? ' — хит года' : ''}`
    : `${item.tag} (${item.date}): ${item.count} downloads${isPeak ? ' — top release' : ''}`;
}

function renderYearChart() {
  const barsContainer = document.getElementById('yr-chart-bars');
  const insightEl = document.getElementById('yr-chart-insight');
  if (!barsContainer) return;

  const isRu = currentLang === 'ru';
  const items = yrChartMode === 'months' ? yearReviewData.months : yearReviewData.versions;
  const maxVal = Math.max(1, ...items.map(i => i.count));
  const peakItem = items.reduce((best, cur) => (cur.count > best.count ? cur : best), items[0]);
  const peakKey = yrChartMode === 'months' ? peakItem.key : peakItem.tag;

  if (!yrSelectedBarKey || !items.some(i => (yrChartMode === 'months' ? i.key : i.tag) === yrSelectedBarKey)) {
    yrSelectedBarKey = peakKey;
  }

  barsContainer.innerHTML = '';
  const fills = [];

  items.forEach((item, idx) => {
    const itemKey = yrChartMode === 'months' ? item.key : item.tag;
    const label = yrChartMode === 'months' ? (isRu ? item.shortRu : item.shortEn) : item.tag;
    const pct = item.count > 0 ? Math.max(10, Math.round((item.count / maxVal) * 100)) : 4;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'yr-bar-col';
    if (itemKey === peakKey && item.count > 0) btn.classList.add('is-peak');
    if (itemKey === yrSelectedBarKey) btn.classList.add('is-selected');
    if (item.count === 0) btn.classList.add('is-zero');

    btn.innerHTML = `
      <span class="yr-bar-count">${item.count}</span>
      <span class="yr-bar-track"><span class="yr-bar-fill"></span></span>
      <span class="yr-bar-label lang-anim">${label}</span>
    `;

    const select = () => {
      yrSelectedBarKey = itemKey;
      barsContainer.querySelectorAll('.yr-bar-col').forEach(c => c.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      if (insightEl) insightEl.textContent = getInsightText(item);
    };

    btn.addEventListener('mouseenter', select);
    btn.addEventListener('focus', select);
    btn.addEventListener('click', select);

    barsContainer.appendChild(btn);
    const fill = btn.querySelector('.yr-bar-fill');
    fills.push({ fill, pct, delay: idx * 45 });
  });

  const activeItem = items.find(i => (yrChartMode === 'months' ? i.key : i.tag) === yrSelectedBarKey) || peakItem;
  if (insightEl && activeItem) {
    insightEl.textContent = getInsightText(activeItem);
  }

  requestAnimationFrame(() => {
    fills.forEach(({ fill, pct, delay }) => {
      setTimeout(() => {
        if (fill) fill.style.height = `${pct}%`;
      }, delay);
    });
  });
}

function renderYearDevlog(monthKey, animate = true) {
  const stage = document.getElementById('yr-devlog-stage');
  const badge = document.getElementById('yr-month-badge');
  const entry = yearReviewData.devlog[monthKey];
  if (!stage || !entry) return;

  const isRu = currentLang === 'ru';
  const liveMonth = yearReviewData.months.find(m => m.key === monthKey);
  const dlCount = liveMonth ? liveMonth.count : entry.downloads;

  const apply = () => {
    if (badge) badge.textContent = isRu ? entry.badgeRu : entry.badgeEn;
    const title = isRu ? entry.titleRu : entry.titleEn;
    const bullets = (isRu ? entry.itemsRu : entry.itemsEn).map(t => `<li>${t}</li>`).join('');
    const verChips = entry.versions.map(v => `<span class="yr-ver-chip">${v}</span>`).join('');
    const dlChip = dlCount > 0
      ? `<span class="yr-ver-chip chip-dl">${dlCount} ${isRu ? 'скач.' : 'dl'}</span>`
      : '';

    stage.innerHTML = `
      <div class="yr-devlog-head">
        <h4 class="yr-devlog-title">${title}</h4>
        <div class="yr-devlog-tags">${verChips}${dlChip}</div>
      </div>
      <ul class="yr-devlog-list">${bullets}</ul>
    `;
  };

  if (!animate) {
    apply();
    return;
  }

  stage.classList.add('is-switching');
  setTimeout(() => {
    apply();
    requestAnimationFrame(() => stage.classList.remove('is-switching'));
  }, 160);
}

function refreshYearReviewLocale(rebuildChart = true) {
  const isRu = currentLang === 'ru';
  const peakLabel = document.getElementById('yr-kpi-peak-label');
  if (peakLabel) {
    peakLabel.textContent = isRu
      ? `Рекорд версии ${yearReviewData.peakTag}`
      : `Peak release ${yearReviewData.peakTag}`;
  }

  const storyTotal = document.getElementById('yr-story-total-dl');
  const storyRel = document.getElementById('yr-story-releases-num');
  const storyPeakVer = document.getElementById('yr-story-peak-ver');
  const storyPeakTitle = document.getElementById('yr-story-peak-title');
  if (storyTotal) storyTotal.textContent = String(yearReviewData.totalDownloads);
  if (storyRel) storyRel.textContent = String(yearReviewData.totalReleases);
  if (storyPeakVer) storyPeakVer.textContent = yearReviewData.peakTag;
  if (storyPeakTitle) {
    storyPeakTitle.textContent = isRu
      ? `Хит года — ${yearReviewData.peakDownloads} скачиваний`
      : `Hit of the year — ${yearReviewData.peakDownloads} downloads`;
  }

  const barsContainer = document.getElementById('yr-chart-bars');
  const insightEl = document.getElementById('yr-chart-insight');
  const items = yrChartMode === 'months' ? yearReviewData.months : yearReviewData.versions;
  const cols = barsContainer ? barsContainer.querySelectorAll('.yr-bar-col') : [];

  if (!rebuildChart && cols.length === items.length && cols.length > 0) {
    items.forEach((item, idx) => {
      const labelEl = cols[idx].querySelector('.yr-bar-label');
      if (labelEl) {
        labelEl.textContent = yrChartMode === 'months'
          ? (isRu ? item.shortRu : item.shortEn)
          : item.tag;
      }
    });
    const peakItem = items.reduce((best, cur) => (cur.count > best.count ? cur : best), items[0]);
    const activeItem = items.find(i => (yrChartMode === 'months' ? i.key : i.tag) === yrSelectedBarKey) || peakItem;
    if (insightEl && activeItem) {
      insightEl.textContent = getInsightText(activeItem);
    }
  } else {
    renderYearChart();
  }

  renderYearDevlog(yrActiveMonth, false);
  updateYearCountdown(false);
}

let yrCountdownTimer = null;
let yrLastSecVal = -1;

function pluralRu(n, one, few, many) {
  const abs = Math.abs(n) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
}

function updateYearCountdown(pulseSeconds = true) {
  const card = document.getElementById('yr-countdown-card');
  const timerGrid = document.getElementById('yr-cd-timer');
  const celebrate = document.getElementById('yr-cd-celebrate');
  const daysEl = document.getElementById('yr-cd-days');
  const hoursEl = document.getElementById('yr-cd-hours');
  const minsEl = document.getElementById('yr-cd-mins');
  const secsEl = document.getElementById('yr-cd-secs');
  const daysLbl = document.getElementById('yr-cd-days-lbl');
  const hoursLbl = document.getElementById('yr-cd-hours-lbl');
  const minsLbl = document.getElementById('yr-cd-mins-lbl');
  const secsLbl = document.getElementById('yr-cd-secs-lbl');
  const progressLbl = document.getElementById('yr-cd-progress-label');
  const barFill = document.getElementById('yr-cd-bar-fill');
  if (!card || !timerGrid || !celebrate) return;

  const now = new Date();
  const yearStart = new Date(2026, 0, 1, 0, 0, 0).getTime();
  const target = new Date(2027, 0, 1, 0, 0, 0).getTime();
  const diff = target - now.getTime();
  const isRu = currentLang === 'ru';

  const pct = Math.max(0, Math.min(100, ((now.getTime() - yearStart) / (target - yearStart)) * 100));
  if (barFill) barFill.style.width = `${pct.toFixed(2)}%`;

  if (diff <= 0) {
    card.classList.add('is-celebrating');
    timerGrid.classList.add('hidden');
    celebrate.classList.remove('hidden');
    if (progressLbl) progressLbl.textContent = isRu ? '2026 • 100% ✓' : '2026 • 100% ✓';
    if (yrCountdownTimer) {
      clearInterval(yrCountdownTimer);
      yrCountdownTimer = null;
    }
    return;
  }

  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;

  const pad = n => String(n).padStart(2, '0');
  if (daysEl) daysEl.textContent = pad(days);
  if (hoursEl) hoursEl.textContent = pad(hours);
  if (minsEl) minsEl.textContent = pad(mins);
  if (secsEl) {
    secsEl.textContent = pad(secs);
    if (pulseSeconds && yrLastSecVal !== -1 && yrLastSecVal !== secs) {
      secsEl.classList.add('tick-pulse');
      setTimeout(() => secsEl.classList.remove('tick-pulse'), 180);
    }
  }
  yrLastSecVal = secs;

  if (daysLbl) daysLbl.textContent = isRu ? pluralRu(days, 'день', 'дня', 'дней') : (days === 1 ? 'day' : 'days');
  if (hoursLbl) hoursLbl.textContent = isRu ? pluralRu(hours, 'час', 'часа', 'часов') : (hours === 1 ? 'hour' : 'hours');
  if (minsLbl) minsLbl.textContent = isRu ? pluralRu(mins, 'минута', 'минуты', 'минут') : (mins === 1 ? 'min' : 'mins');
  if (secsLbl) secsLbl.textContent = isRu ? pluralRu(secs, 'секунда', 'секунды', 'секунд') : (secs === 1 ? 'sec' : 'secs');
  if (progressLbl) progressLbl.textContent = `2026 • ${pct.toFixed(1)}%`;
}

function initYearCountdown() {
  if (!document.getElementById('yr-countdown-card')) return;
  updateYearCountdown(false);
  if (yrCountdownTimer) clearInterval(yrCountdownTimer);
  yrCountdownTimer = setInterval(() => updateYearCountdown(true), 1000);
}

function initYearReview() {
  if (!window.WINTER_ACTIVE) return;
  const section = document.getElementById('year-review');
  if (!section) return;

  // Начальный рендер с реальным снимком GitHub 2026
  refreshYearReviewLocale();
  initYearCountdown();

  // Анимация счётчиков KPI при появлении в области видимости
  const runCounters = () => {
    if (yrCountersDone) return;
    yrCountersDone = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.querySelectorAll('[data-count-target]').forEach(el => {
      const target = Number(el.getAttribute('data-count-target') || 0);
      const suffix = el.getAttribute('data-count-suffix') || '';
      if (reduced || target <= 0) {
        el.textContent = `${formatNumSpace(target)}${suffix}`;
        return;
      }
      const start = performance.now();
      const duration = 1100;
      const tick = now => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${formatNumSpace(target * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        runCounters();
        renderYearChart();
        obs.disconnect();
      }
    }, { threshold: 0.18 });
    obs.observe(section);
  } else {
    runCounters();
  }

  // Переключатель режима графика (По месяцам / По версиям)
  document.querySelectorAll('.yr-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-chart-mode');
      if (!mode || mode === yrChartMode) return;
      yrChartMode = mode;
      yrSelectedBarKey = null;
      document.querySelectorAll('.yr-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderYearChart();
    });
  });

  // Переключение месяцев в девлоге
  document.querySelectorAll('.yr-month-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const m = pill.getAttribute('data-yr-month');
      if (!m || m === yrActiveMonth) return;
      yrActiveMonth = m;
      document.querySelectorAll('.yr-month-pill').forEach(p => p.classList.toggle('active', p === pill));
      renderYearDevlog(m, true);
    });
  });

  // Полноэкранная модалка сторис
  const modal = document.getElementById('yr-story-modal');
  const card = document.getElementById('yr-story-card');
  const openBtn = document.getElementById('open-yr-story-btn');
  const closeBtn = document.getElementById('yr-story-close');
  const doneBtn = document.getElementById('yr-story-done-btn');
  const backdrop = document.getElementById('yr-story-backdrop');
  const prevBtn = document.getElementById('yr-story-prev');
  const nextBtn = document.getElementById('yr-story-next');
  const counterEl = document.getElementById('yr-story-counter');
  const slides = modal ? [...modal.querySelectorAll('.yr-slide')] : [];
  const segs = modal ? [...modal.querySelectorAll('.yr-progress-seg')] : [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!modal || !card || slides.length === 0) return;

  function scheduleAdvance() {
    if (yrStoryTimer) clearTimeout(yrStoryTimer);
    if (!yrStoryOpen || reducedMotion || card.classList.contains('is-paused')) return;
    if (yrStoryIndex >= slides.length - 1) return;
    yrStoryTimer = setTimeout(() => goToSlide(yrStoryIndex + 1), 6000);
  }

  function goToSlide(idx) {
    yrStoryIndex = Math.max(0, Math.min(slides.length - 1, idx));
    slides.forEach((s, i) => s.classList.toggle('active', i === yrStoryIndex));
    segs.forEach((seg, i) => {
      seg.classList.remove('active', 'done');
      if (i < yrStoryIndex) seg.classList.add('done');
      if (i === yrStoryIndex) {
        // Форсируем перезапуск CSS-анимации полоски
        void seg.offsetWidth;
        seg.classList.add('active');
      }
    });
    if (counterEl) counterEl.textContent = `${yrStoryIndex + 1} / ${slides.length}`;
    if (prevBtn) prevBtn.disabled = yrStoryIndex === 0;
    if (nextBtn) nextBtn.disabled = yrStoryIndex === slides.length - 1;
    scheduleAdvance();
  }

  function openStory() {
    refreshYearReviewLocale();
    yrStoryOpen = true;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    card.classList.remove('is-paused');
    goToSlide(0);
  }

  function closeStory() {
    yrStoryOpen = false;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    if (yrStoryTimer) {
      clearTimeout(yrStoryTimer);
      yrStoryTimer = null;
    }
  }

  if (openBtn) openBtn.addEventListener('click', openStory);
  if (closeBtn) closeBtn.addEventListener('click', closeStory);
  if (doneBtn) doneBtn.addEventListener('click', closeStory);
  if (backdrop) backdrop.addEventListener('click', closeStory);
  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(yrStoryIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(yrStoryIndex + 1));

  // Пауза автопереключения при наведении курсора на карточку сторис
  card.addEventListener('mouseenter', () => {
    card.classList.add('is-paused');
    if (yrStoryTimer) clearTimeout(yrStoryTimer);
  });
  card.addEventListener('mouseleave', () => {
    card.classList.remove('is-paused');
    scheduleAdvance();
  });

  // Тап по левой/правой половине области слайда для быстрой навигации
  const slidesWrap = document.getElementById('yr-story-slides');
  if (slidesWrap) {
    slidesWrap.addEventListener('click', e => {
      if (e.target.closest('a, button')) return;
      const rect = slidesWrap.getBoundingClientRect();
      if (e.clientX - rect.left < rect.width * 0.38) {
        goToSlide(yrStoryIndex - 1);
      } else {
        goToSlide(yrStoryIndex + 1);
      }
    });
  }

  // Клавиатурное управление (Esc / стрелки)
  document.addEventListener('keydown', e => {
    if (!yrStoryOpen) return;
    if (e.key === 'Escape') closeStory();
    if (e.key === 'ArrowRight') goToSlide(yrStoryIndex + 1);
    if (e.key === 'ArrowLeft') goToSlide(yrStoryIndex - 1);
  });
}
