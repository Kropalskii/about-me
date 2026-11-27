export type Lang = "ru" | "en";

export const contacts = {
  telegram: "Ke0zik",
  email: "aituganov2006@gmail.com",
  phone: "+7 706 639 1436",
  github: "Kropalskii",
};

type Project = {
  title: string;
  stack: string[];
  text: Record<Lang, string>;
  url?: string;
  color: string;
};

export const projects: Project[] = [
  {
    title: "CareerForms",
    stack: ["JavaScript", "HTML/CSS"],
    color: "violet",
    url: "https://github.com/Kropalskii/career-form-builder",
    text: {
      ru: "Конструктор форм отклика на стажировки: админка без кода, 4 типа полей, превью в реальном времени, публикация по ссылке и аналитика заявок.",
      en: "Application form builder for internships: no-code admin, 4 field types, live preview, publish by link and response analytics.",
    },
  },
  {
    title: "Google Forms → Telegram",
    stack: ["Apps Script", "Google Sheets", "Telegram Bot API"],
    color: "lime",
    url: "https://github.com/Kropalskii/google-forms-telegram-automation",
    text: {
      ru: "Автоматизация заявок: форма → таблица → сообщение ответственному в Telegram. Номер заявки, статус и лог отправки пишутся в таблицу.",
      en: "Lead automation: form → sheet → Telegram message to the owner. Request ID, status and delivery log are written back to the sheet.",
    },
  },
  {
    title: "CRM Lead Card",
    stack: ["HTML", "CSS", "JavaScript"],
    color: "coral",
    url: "https://github.com/Kropalskii/crm-lead-card-test-task",
    text: {
      ru: "Мини-карточка лида для CRM на чистом JS: валидация, этапы сделки, сохранение в localStorage, адаптивная вёрстка.",
      en: "Mini CRM lead card in vanilla JS: validation, deal stages, localStorage persistence, responsive layout.",
    },
  },
  {
    title: "AI Support Bot",
    stack: ["Python", "Flask", "OpenAI API"],
    color: "sky",
    url: "https://github.com/Kropalskii/ai_support_bot",
    text: {
      ru: "Ассистент поддержки: сначала ищет ответ в локальном FAQ, если не нашёл, генерирует ответ через LLM. Веб-интерфейс на Flask.",
      en: "Support assistant: looks up a local FAQ first and falls back to an LLM when there is no match. Flask web UI.",
    },
  },
  {
    title: "MNIST CNN",
    stack: ["Python", "PyTorch"],
    color: "yellow",
    text: {
      ru: "Учебный проект: обучил свёрточную нейросеть распознавать рукописные цифры, разобрался с подготовкой данных и оценкой качества.",
      en: "Study project: trained a convolutional network to recognize handwritten digits, from data prep to evaluation.",
    },
  },
  {
    title: "Titanic EDA",
    stack: ["Python", "Kaggle"],
    color: "pink",
    text: {
      ru: "Анализ табличных данных: чистка, исследование признаков и первые модели. С него начался интерес к аналитике.",
      en: "Tabular data analysis: cleaning, feature exploration and first models. This is where my interest in analytics started.",
    },
  },
];

export const skills = [
  "Python",
  "SQL",
  "JavaScript",
  "HTML/CSS",
  "Git & GitHub",
  "Claude Code",
  "PyTorch",
  "Flask",
  "REST API",
  "Google Sheets",
  "Excel",
  "Jupyter",
  "Linux",
  "TCP/IP · DNS · DHCP",
];

export const t = {
  ru: {
    nav: { about: "Обо мне", stories: "AI-истории", projects: "Проекты", growth: "Рост", contact: "Контакты" },
    hello: "Привет, я",
    name: "Динмухаммед Айтуганов",
    role: "Начинающий разработчик · Computer Science · Астана",
    lead: "Пишу код вместе с AI, люблю данные и доводить идеи до чего-то, что можно потрогать. Ищу первую боевую стажировку.",
    cta: "Написать в Telegram",
    ctaSecondary: "Смотреть проекты",
    stats: [
      { n: "25K+", l: "подписчиков в TikTok" },
      { n: "3 курс", l: "Astana IT University" },
      { n: "6", l: "проектов на GitHub и в учёбе" },
    ],
    aboutTitle: "Обо мне",
    aboutText: [
      "Я студент 3 курса Computer Science в Astana IT University, GPA 3+. Успел поработать системным администратором и ассистентом: настраивал рабочие места, сети и доступы, приводил в порядок данные в таблицах. Это научило меня разбираться, почему что-то сломалось, а не просто перезапускать.",
      "Больше всего меня цепляет аналитика данных: найти в цифрах то, чего не видно глазами, и превратить это в решение. Хочу соединить это с продуктовой разработкой.",
    ],
    hobbiesTitle: "Вне кода",
    hobbies: [
      { icon: "🎬", title: "Свой TikTok", text: "Развиваю канал на 25K+ подписчиков: сценарии, монтаж, понимание того, что держит внимание." },
      { icon: "🏹", title: "Стрельба из лука", text: "Учит концентрации и терпению. Попасть в центр раз за разом — почти как дебажить." },
      { icon: "💪", title: "Спорт", text: "Держит в тонусе и голову, и тело." },
    ],
    storiesTitle: "AI-истории через Claude Code",
    storiesLead:
      "Моё любимое хобби: я придумываю выдуманные истории и визуализирую их в Claude Code. Сценарий, сцены на HTML/JS, озвучка, субтитры, синхронизированные с голосом, и рендер в вертикальное видео. Сейчас делаю серию из 8 частей «Тебе отдали заброшенный остров».",
    storiesPoints: [
      "Сюжетная «библия» серии: правила, персонажи, панель с цифрами",
      "Сцены как код: анимации на JS, таймлайн по распознанной речи",
      "Пайплайн: озвучка → тайминги → кадры → готовое видео",
    ],
    storyCaptions: ["Часть 1 · Последний смотритель", "Часть 2 · Перерезанный кабель"],
    projectsTitle: "Проекты",
    projectsLead: "От автоматизаций до нейросетей. Код открыт на GitHub.",
    openRepo: "Открыть на GitHub",
    studyProject: "учебный проект",
    skillsTitle: "Стек",
    expTitle: "Опыт и обучение",
    exp: [
      { when: "янв – июн 2026", what: "Системный администратор", where: "PM OPTIMA", text: "Диагностика программных и сетевых проблем, настройка рабочих мест и доступов, техобращения." },
      { when: "окт 2025 – фев 2026", what: "Ассистент", where: "Kerege Jihaz", text: "Структурирование данных в Excel и Google Sheets, сводки, контроль задач." },
      { when: "до 2027", what: "Бакалавриат Computer Science", where: "Astana IT University", text: "3 курс, GPA 3+. Курсы SQL от EPAM, сертификат Cisco CCNA: Introduction to Networks." },
    ],
    growthTitle: "Чему хочу научиться",
    growthLead: "Главное — получить реальный опыт в бою: задачи, которые уходят в продакшен и которыми пользуются люди.",
    growth: [
      { title: "Продакшен-разработка", text: "Next.js, Vercel, Firebase, Stripe, Trigger.dev: как устроен живой продукт, а не учебный проект." },
      { title: "Командный AI-workflow", text: "Работа с Claude Code в команде: ветки, pull request, code review, ответственность за свой код." },
      { title: "Продукт через данные", text: "Метрики, воронки, эксперименты: понимать, что фича сработала, по цифрам, а не по ощущениям." },
      { title: "Цель", text: "Вырасти в AI Product Engineer, который сам доводит идею от прототипа до пользователей." },
    ],
    contactTitle: "Давайте поработаем",
    contactLead: "Быстрее всего ответ в Telegram.",
    madeWith: "Эта страница сделана с помощью Claude Code на Next.js и задеплоена на Vercel.",
    langs: "Языки: русский, казахский, английский (B1)",
  },
  en: {
    nav: { about: "About", stories: "AI stories", projects: "Projects", growth: "Growth", contact: "Contact" },
    hello: "Hi, I'm",
    name: "Dinmukhammed Aituganov",
    role: "Aspiring developer · Computer Science · Astana",
    lead: "I build with AI, love data and like turning ideas into something you can actually click. Looking for my first real-world internship.",
    cta: "Message on Telegram",
    ctaSecondary: "See projects",
    stats: [
      { n: "25K+", l: "TikTok followers" },
      { n: "3rd year", l: "Astana IT University" },
      { n: "6", l: "projects on GitHub & in study" },
    ],
    aboutTitle: "About me",
    aboutText: [
      "I'm a 3rd-year Computer Science student at Astana IT University, GPA 3+. I've worked as a system administrator and an assistant: set up workstations, networks and access, and cleaned up data in spreadsheets. It taught me to find out why something broke instead of just restarting it.",
      "What excites me most is data analytics: spotting in the numbers what the eye can't see and turning it into a decision. I want to combine that with product development.",
    ],
    hobbiesTitle: "Beyond code",
    hobbies: [
      { icon: "🎬", title: "My TikTok", text: "Growing a channel with 25K+ followers: scripts, editing, and learning what holds attention." },
      { icon: "🏹", title: "Archery", text: "Teaches focus and patience. Hitting the center again and again is a lot like debugging." },
      { icon: "💪", title: "Sports", text: "Keeps both the body and the head in shape." },
    ],
    storiesTitle: "AI stories with Claude Code",
    storiesLead:
      "My favourite hobby: I invent fictional stories and visualize them with Claude Code. Script, scenes in HTML/JS, voiceover, subtitles synced to the voice, and a render to vertical video. Right now I'm making an 8-part series, “You were given an abandoned island”.",
    storiesPoints: [
      "A series “bible”: rules, characters, an on-screen stats HUD",
      "Scenes as code: JS animations on a timeline built from speech recognition",
      "Pipeline: voice → timings → frames → finished video",
    ],
    storyCaptions: ["Part 1 · The last keeper", "Part 2 · The cut cable"],
    projectsTitle: "Projects",
    projectsLead: "From automations to neural nets. Code is open on GitHub.",
    openRepo: "Open on GitHub",
    studyProject: "study project",
    skillsTitle: "Stack",
    expTitle: "Experience & education",
    exp: [
      { when: "Jan – Jun 2026", what: "System administrator", where: "PM OPTIMA", text: "Diagnosed software and network issues, set up workstations and user access, handled support tickets." },
      { when: "Oct 2025 – Feb 2026", what: "Assistant", where: "Kerege Jihaz", text: "Structured data in Excel and Google Sheets, prepared reports, tracked tasks." },
      { when: "until 2027", what: "BSc Computer Science", where: "Astana IT University", text: "3rd year, GPA 3+. EPAM SQL courses, Cisco CCNA: Introduction to Networks certificate." },
    ],
    growthTitle: "What I want to learn",
    growthLead: "Above all, real-world experience: tasks that ship to production and that people actually use.",
    growth: [
      { title: "Production development", text: "Next.js, Vercel, Firebase, Stripe, Trigger.dev: how a live product works, not a study project." },
      { title: "Team AI workflow", text: "Claude Code in a team: branches, pull requests, code review, owning my code." },
      { title: "Product through data", text: "Metrics, funnels, experiments: knowing a feature worked from the numbers, not a feeling." },
      { title: "The goal", text: "Grow into an AI Product Engineer who takes an idea from prototype to users." },
    ],
    contactTitle: "Let's work together",
    contactLead: "Telegram is the fastest way to reach me.",
    madeWith: "This page was built with Claude Code in Next.js and deployed on Vercel.",
    langs: "Languages: Russian, Kazakh, English (B1)",
  },
} as const;
