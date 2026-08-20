export interface MassageType {
  id: string
  name: string
  purpose: string
  features: string
  ideal: string
  price: string
  duration: string
  tags: string[]
}

export const MASSAGES: MassageType[] = [
  {
    id: "classic-back",
    name: "Классический массаж спины",
    purpose: "Снять зажимы, восстановить кровообращение, вернуть лёгкость",
    features: "Глубокое воздействие на проблемные зоны, авторская методика",
    ideal: "Сидячий образ жизни, напряжение в шее и спине",
    price: "от 1 200 ₽",
    duration: "30–45 мин",
    tags: ["спина", "напряжение", "зажимы"],
  },
  {
    id: "classic-full",
    name: "Классический массаж тела",
    purpose: "Общее восстановление тонуса, снятие усталости",
    features: "Комплексная проработка мышц всего тела по авторской методике",
    ideal: "Усталость, снижение тонуса, профилактика",
    price: "от 1 300 ₽",
    duration: "45–60 мин",
    tags: ["тело", "тонус", "восстановление"],
  },
  {
    id: "relax",
    name: "Расслабляющий массаж",
    purpose: "Глубокое расслабление, снятие стресса и тревожности",
    features: "Мягкие плавные движения, ароматерапия, расслабляющая атмосфера",
    ideal: "Стресс, бессонница, эмоциональное выгорание",
    price: "от 1 000 ₽",
    duration: "45–60 мин",
    tags: ["расслабление", "стресс", "спокойствие"],
  },
  {
    id: "sport",
    name: "Спортивный массаж",
    purpose: "Восстановление после физических нагрузок, профилактика травм",
    features: "Интенсивная проработка мышц, разминка спортивных зон",
    ideal: "Тренировки, физическая активность, боли в мышцах",
    price: "от 1 500 ₽",
    duration: "45–60 мин",
    tags: ["спорт", "восстановление", "нагрузки"],
  },
  {
    id: "buccal",
    name: "Буккальный массаж лица",
    purpose: "Подтяжка овала, улучшение микроциркуляции, свежесть",
    features: "Внутренняя проработка мышц лица через ротовую полость",
    ideal: "Птоз, тусклый цвет лица, возрастные изменения",
    price: "от 1 000 ₽",
    duration: "40–50 мин",
    tags: ["лицо", "овал", "контур"],
  },
  {
    id: "anti-cellulite",
    name: "Антицеллюлитный массаж",
    purpose: "Коррекция проблемных зон, улучшение текстуры кожи",
    features: "Интенсивная лимфодренажная техника, проработка зон",
    ideal: "Целлюлит, застой лимфы, коррекция фигуры",
    price: "от 2 200 ₽",
    duration: "45–60 мин",
    tags: ["фигура", "кожа", "коррекция"],
  },
  {
    id: "spa-relax",
    name: "SPA-программа Relax",
    purpose: "Полное переключение: тело, расслабление, атмосфера",
    features: "Комплекс: массаж + атмосфера + чайная церемония",
    ideal: "Хочется уйти от рутины, подарок себе или близкому",
    price: "от 1 800 ₽",
    duration: "60–90 мин",
    tags: ["spa", "расслабление", "подарок"],
  },
]

export interface QuizQuestion {
  id: string
  title: string
  subtitle?: string
  options: QuizOption[]
}

export interface QuizOption {
  label: string
  icon: string
  value: string
  tags: string[]
}

export const QUESTIONS: QuizQuestion[] = [
  {
    id: "goal",
    title: "Что хотите получить от массажа?",
    subtitle: "Выберите главную цель",
    options: [
      { label: "Расслабиться", icon: "🌿", value: "relax", tags: ["расслабление", "стресс", "спокойствие"] },
      { label: "Снять напряжение", icon: "💪", value: "tension", tags: ["напряжение", "зажимы", "спина"] },
      { label: "Восстановиться", icon: "⚡", value: "recover", tags: ["восстановление", "спорт", "нагрузки"] },
      { label: "Улучшить кожу", icon: "✨", value: "skin", tags: ["лицо", "овал", "кожа", "фигура"] },
    ],
  },
  {
    id: "zone",
    title: "Какая зона беспокоит?",
    subtitle: "Можно выбрать основную",
    options: [
      { label: "Спина и шея", icon: "🔙", value: "back", tags: ["спина", "напряжение", "зажимы"] },
      { label: "Всё тело", icon: "🧘", value: "full", tags: ["тело", "расслабление", "тонус", "восстановление"] },
      { label: "Лицо", icon: "💎", value: "face", tags: ["лицо", "овал", "контур"] },
      { label: "Проблемная зона", icon: "🎯", value: "target", tags: ["фигура", "коррекция", "кожа"] },
    ],
  },
  {
    id: "experience",
    title: "Был ли опыт массажа?",
    subtitle: "Это поможет точнее подобрать",
    options: [
      { label: "Да, регулярно", icon: "🔄", value: "regular", tags: [] },
      { label: "Было один раз", icon: "🕐", value: "once", tags: [] },
      { label: "Нет, первый раз", icon: "🆕", value: "first", tags: [] },
    ],
  },
]

export const CONTACTS = {
  phone: "+7 (927) 892-30-13",
  phoneHref: "tel:+79278923013",
  tg: "https://t.me/+79278923013",
  yclients: "https://n908364.yclients.com/",
  address: "г. Тольятти, Приморский бульвар, 57",
  hours: "9:00–21:00, без выходных",
}