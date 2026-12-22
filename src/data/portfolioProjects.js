export const portfolioProjects = [
  {
    id: 'est-povod',
    featured: true,
    year: 'ONGOING',
    category: { en: 'DIGITAL ECOSYSTEM', ru: 'ЦИФРОВАЯ ЭКОСИСТЕМА' },
    title: { en: 'ЕСТЬ ПОВОД!', ru: 'ЕСТЬ ПОВОД!' },
    description: {
      en: 'A community-driven digital ecosystem combining a website, mobile app and social content platform.',
      ru: 'Цифровая экосистема вокруг полезного контента и сообщества: сайт, мобильное приложение и площадки для общения.',
    },
    overview: {
      en: 'An independent project developed across product, content and technology. It brings together a public website, an Android application, a VK community, content planning, analytics and ongoing audience development.',
      ru: 'Самостоятельный проект на стыке продукта, контента и технологий. Объединяет сайт, Android-приложение, сообщество ВКонтакте, планирование публикаций, аналитику и развитие аудитории.',
    },
    contribution: {
      en: 'Product concept and development, website and app work, community management, content strategy, analytics setup and monetization experiments.',
      ru: 'Разработка концепции и продукта, работа над сайтом и приложением, развитие сообщества, контентная стратегия, настройка аналитики и эксперименты с монетизацией.',
    },
    technologies: ['Web', 'Android', 'GA4', 'GTM', 'Content strategy', 'Community'],
    links: [
      { label: { en: 'Source code', ru: 'Исходный код' }, url: 'https://github.com/Anastasiia-A-Petrova/est-povod-max' },
      { label: { en: 'VK community', ru: 'Сообщество ВКонтакте' }, url: 'https://vk.ru/estpovodapp' },
    ],
  },
  {
    id: 'what-to-play',
    year: '2026',
    category: { en: 'WEB PRODUCT · AUTOMATION', ru: 'ВЕБ-ПРОДУКТ · АВТОМАТИЗАЦИЯ' },
    title: { en: 'What to Play Today?', ru: 'What to Play Today?' },
    description: {
      en: 'A music discovery website exploring the stories behind music history on every date of the year.',
      ru: 'Сайт для музыкальных открытий, который рассказывает, что происходило в истории музыки в каждый день года.',
    },
    overview: {
      en: 'A date-based music discovery experience covering album releases, artists’ birthdays, performances and memorable milestones. Content updates are supported by an automated workflow.',
      ru: 'Музыкальный discovery-проект, посвящённый релизам альбомов, дням рождения артистов, выступлениям и важным событиям. Обновление контента поддерживается автоматизированным процессом.',
    },
    contribution: {
      en: 'Project concept, website implementation, content workflow and automated publishing/update setup.',
      ru: 'Концепция проекта, разработка сайта, организация контентного процесса и настройка автоматизированного обновления.',
    },
    technologies: ['JavaScript', 'Gemini API', 'GitHub Actions', 'Cloudflare Pages'],
    links: [
      { label: { en: 'Source code', ru: 'Исходный код' }, url: 'https://github.com/Anastasiia-A-Petrova/what-to-play-today' },
    ],
  },
  {
    id: 'ai-smm-agent',
    year: '2026',
    category: { en: 'AI · CONTENT WORKFLOW', ru: 'ИИ · КОНТЕНТНЫЕ ПРОЦЕССЫ' },
    title: { en: 'AI SMM Agent', ru: 'AI SMM Agent' },
    description: {
      en: 'An evolving AI-assisted toolkit for planning and supporting social media content workflows.',
      ru: 'Развивающийся инструмент с ИИ для планирования и поддержки процессов работы с контентом в социальных сетях.',
    },
    overview: {
      en: 'A modular project focused on organizing content work, approvals and repeatable SMM tasks with AI-assisted steps.',
      ru: 'Модульный проект, посвящённый организации контентной работы, согласований и повторяющихся SMM-задач с использованием ИИ.',
    },
    contribution: {
      en: 'Project structure, workflow design, repository setup and implementation of the initial automation foundation.',
      ru: 'Структура проекта, проектирование процессов, настройка репозитория и реализация начальной основы автоматизации.',
    },
    technologies: ['JavaScript', 'Node.js', 'AI APIs', 'Git', 'Workflow design'],
    links: [
      { label: { en: 'Source code', ru: 'Исходный код' }, url: 'https://github.com/Anastasiia-A-Petrova/ai-smm-agent' },
    ],
  },
  {
    id: 'perfectpeach',
    year: '2026',
    category: { en: 'ANDROID APPLICATION', ru: 'ANDROID-ПРИЛОЖЕНИЕ' },
    title: { en: 'PerfectPeach', ru: 'PerfectPeach' },
    description: {
      en: 'A music theory app designed to make keys, scales and chords easier to explore.',
      ru: 'Приложение по музыкальной теории, которое помогает изучать тональности, гаммы и аккорды.',
    },
    overview: {
      en: 'An Android application with an interactive circle of fifths, scale and chord reference, guitar chord diagrams, fretboard visualization and a personal ideas section.',
      ru: 'Android-приложение с интерактивным кругом квинт, справочником гамм и аккордов, схемами гитарных аккордов, визуализацией грифа и разделом личных музыкальных идей.',
    },
    contribution: {
      en: 'Independent product design and Android implementation, including interface, music theory logic, local data storage and RU/EN localization.',
      ru: 'Самостоятельное проектирование продукта и Android-разработка: интерфейс, логика музыкальной теории, локальное хранение данных и локализация RU/EN.',
    },
    technologies: ['Kotlin', 'Jetpack Compose', 'Room', 'KSP', 'Android'],
    private: true,
  },
  {
    id: 'ga4-ecommerce',
    year: '2026',
    category: { en: 'DATA ANALYTICS', ru: 'АНАЛИТИКА ДАННЫХ' },
    title: { en: 'GA4 Ecommerce Analytics', ru: 'GA4 Ecommerce Analytics' },
    description: {
      en: 'An ecommerce analytics project built around GA4 event data in BigQuery.',
      ru: 'Аналитический проект на основе событийных данных GA4 в BigQuery.',
    },
    overview: {
      en: 'Transforms raw event-level data into analytical datasets, calculates ecommerce KPIs and supports interactive business reporting.',
      ru: 'Преобразует сырые данные о событиях в аналитические наборы, рассчитывает ecommerce-KPI и формирует основу для интерактивной отчётности.',
    },
    contribution: {
      en: 'Data exploration, SQL transformations, KPI logic and reporting.',
      ru: 'Исследование данных, SQL-преобразования, расчёт KPI и подготовка отчётности.',
    },
    previews: ['projects/ga4-ecommerce1.png', 'projects/ga4-ecommerce2.png', 'projects/ga4-ecommerce3.png', 'projects/ga4-ecommerce4.png'],
    technologies: ['GA4', 'BigQuery', 'SQL', 'Power BI'],
    links: [
      { label: { en: 'Source code', ru: 'Исходный код' }, url: 'https://github.com/Anastasiia-A-Petrova/ga4-ecommerce-analytics' },
    ],
  },
  {
    id: 'steam-monitor',
    year: '2026',
    category: { en: 'DATA · AUTOMATION', ru: 'ДАННЫЕ · АВТОМАТИЗАЦИЯ' },
    title: { en: 'Steam Gacha Activity Monitor', ru: 'Steam Gacha Activity Monitor' },
    description: {
      en: 'An automated monitoring system for player activity in gacha and live-service games on Steam.',
      ru: 'Автоматизированная система мониторинга активности игроков в gacha- и live-service-играх Steam.',
    },
    overview: {
      en: 'Collects scheduled activity snapshots, stores historical data, calculates analytical indicators and delivers reports and alerts through connected services.',
      ru: 'Регулярно собирает данные об активности, хранит историю, рассчитывает аналитические показатели и отправляет отчёты и уведомления через связанные сервисы.',
    },
    contribution: {
      en: 'System design, API data collection, database structure, analytical SQL and automation workflows.',
      ru: 'Проектирование системы, сбор данных через API, структура базы данных, аналитический SQL и автоматизация процессов.',
    },
    previews: ['projects/steam-gacha-monitor1.png', 'projects/steam-gacha-monitor2.png', 'projects/steam-gacha-monitor3.png'],
    technologies: ['Python', 'Steam Web API', 'PostgreSQL', 'SQL', 'n8n', 'Telegram'],
    links: [
      { label: { en: 'Source code', ru: 'Исходный код' }, url: 'https://github.com/Anastasiia-A-Petrova/steam-gacha-activity-monitor' },
    ],
  },
]
