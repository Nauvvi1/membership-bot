export type CategoryKey = 'work' | 'relations' | 'finance' | 'health' | 'self' | 'mood' | 'luck'
export type SubKey =
  | 'productivity' | 'career' | 'interview'
  | 'care' | 'communication' | 'family'
  | 'budget' | 'income' | 'mindset'
  | 'energy' | 'food' | 'balance'
  | 'learning' | 'habits' | 'focus'
  | 'gratitude' | 'calm' | 'confidence'
  | 'opportunities' | 'decisions' | 'network'

export type Wish = { title: string, body: string, tip: string }
export type SubDef = { title: string, emoji: string, wishes: Wish[] }
export type CategoryDef = { title: string, emoji: string, subs: Record<SubKey, SubDef> }

export const CATEGORIES: Record<CategoryKey, CategoryDef> = {
  work: {
    title: 'Работа', emoji: '🎯',
    subs: {
      productivity: {
        title: 'Продуктивность', emoji: '⚡',
        wishes: [
          { title: 'Маленькие шаги', body: 'Сегодня сделай 1 вещь, которую давно откладываешь — 15 минут фокуса хватит, чтобы сдвинуть гору.', tip: 'Включи таймер на 15 мин и отключи уведомления.' },
          { title: 'Чистый стол — чистая голова', body: 'Приведи в порядок рабочее пространство и список задач — ясность рождает скорость.', tip: 'Выпиши 3 главных задачи и начни с самой короткой.' },
          { title: 'Энергия утром', body: 'Сделай короткую зарядку и стакан воды — продуктивность начинается с тела.', tip: '10 приседаний + 10 отжиманий прямо сейчас.' },
        ]
      },
      career: {
        title: 'Карьера', emoji: '📈',
        wishes: [
          { title: 'Рост — это система', body: 'Выбери одну навык-вилку и улучшай её 30 мин в день — через месяц ты удивишься.', tip: 'Забронируй слот «обучение» в календаре.' },
          { title: 'Ценность > должность', body: 'Думай о том, какую проблему ты закрываешь — так приходят повышения.', tip: 'Сформулируй 1–2 измеримых эффекта от своей работы.' },
          { title: 'Ментор рядом', body: 'Найди человека на 1–2 уровня выше и задай ему три точных вопроса.', tip: 'Напиши короткое письмо/сообщение сегодня.' },
        ]
      },
      interview: {
        title: 'Интервью/Клиенты', emoji: '🤝',
        wishes: [
          { title: 'Истории важнее пунктов', body: 'Подготовь 2–3 кейса «задача → действия → результат» — это запоминается.', tip: 'Проговори вслух одну историю (2–3 мин).' },
          { title: 'Слушай, а не угадывай', body: 'Уточняющие вопросы показывают зрелость, а не слабость.', tip: 'Запиши 3 уточняющих вопроса по каждой вакансии.' },
          { title: 'Клиент — это цель', body: 'Сначала спроси про ожидания и ограничения, потом предлагай решение.', tip: 'Начни разговор с «Как выглядит успех для вас?».'},
        ]
      },
      care: { title: '', emoji: '', wishes: [] },
      communication: { title: '', emoji: '', wishes: [] },
      family: { title: '', emoji: '', wishes: [] },
      budget: { title: '', emoji: '', wishes: [] },
      income: { title: '', emoji: '', wishes: [] },
      mindset: { title: '', emoji: '', wishes: [] },
      energy: { title: '', emoji: '', wishes: [] },
      food: { title: '', emoji: '', wishes: [] },
      balance: { title: '', emoji: '', wishes: [] },
      learning: { title: '', emoji: '', wishes: [] },
      habits: { title: '', emoji: '', wishes: [] },
      focus: { title: '', emoji: '', wishes: [] },
      gratitude: { title: '', emoji: '', wishes: [] },
      calm: { title: '', emoji: '', wishes: [] },
      confidence: { title: '', emoji: '', wishes: [] },
      opportunities: { title: '', emoji: '', wishes: [] },
      decisions: { title: '', emoji: '', wishes: [] },
      network: { title: '', emoji: '', wishes: [] },
    }
  },
  relations: {
    title: 'Отношения', emoji: '❤️',
    subs: {
      care: {
        title: 'Забота', emoji: '🤍',
        wishes: [
          { title: 'Маленькие знаки', body: 'Одно короткое тёплое сообщение может изменить чей-то день.', tip: 'Напиши «спасибо за…» близкому человеку.' },
          { title: 'Время вдвоём', body: 'Назначь мини-свидание на 30 мин без телефонов.', tip: 'Предложи прогулку сегодня вечером.' },
          { title: 'Поддержка словами', body: 'Замечай усилия, а не только результат.', tip: 'Сформулируй 1 похвалу за действие, не за факт.' },
        ]
      },
      communication: {
        title: 'Коммуникация', emoji: '💬',
        wishes: [
          { title: 'Слушай до конца', body: 'Не перебивай 2 минуты — люди раскрываются, когда их слышат.', tip: 'Задай 1 открытый вопрос и просто слушай.' },
          { title: 'Говори «я», не «ты»', body: '«Я чувствую…» снимает защиту лучше, чем «Ты всегда…».', tip: 'Переформулируй одну претензию на язык чувств.' },
          { title: 'Уточняй ожидания', body: 'Конфликты — это разница в ожиданиях, а не в характерах.', tip: 'Спроси «Как ты это видишь?» перед спором.' },
        ]
      },
      family: {
        title: 'Родители/семья', emoji: '👨‍👩‍👧‍👦',
        wishes: [
          { title: 'Семейные истории', body: 'Попроси рассказать одну историю из молодости — связь станет теплее.', tip: 'Позвони/напиши родителю сегодня.' },
          { title: 'Маленькие дела', body: 'Помоги с бытовым вопросом, не дожидаясь просьбы.', tip: 'Предложи конкретную помощь: «Давай я…».' },
          { title: 'Ритуалы', body: 'Создайте маленький еженедельный ритуал (чай, прогулка, звонок).', tip: 'Назначь фиксированное время в календаре.' },
        ]
      },
      productivity: { title: '', emoji: '', wishes: [] },
      career: { title: '', emoji: '', wishes: [] },
      interview: { title: '', emoji: '', wishes: [] },
      budget: { title: '', emoji: '', wishes: [] },
      income: { title: '', emoji: '', wishes: [] },
      mindset: { title: '', emoji: '', wishes: [] },
      energy: { title: '', emoji: '', wishes: [] },
      food: { title: '', emoji: '', wishes: [] },
      balance: { title: '', emoji: '', wishes: [] },
      learning: { title: '', emoji: '', wishes: [] },
      habits: { title: '', emoji: '', wishes: [] },
      focus: { title: '', emoji: '', wishes: [] },
      gratitude: { title: '', emoji: '', wishes: [] },
      calm: { title: '', emoji: '', wishes: [] },
      confidence: { title: '', emoji: '', wishes: [] },
      opportunities: { title: '', emoji: '', wishes: [] },
      decisions: { title: '', emoji: '', wishes: [] },
      network: { title: '', emoji: '', wishes: [] },
    }
  },
  finance: {
    title: 'Финансы', emoji: '💰',
    subs: {
      budget: {
        title: 'Бюджет', emoji: '🧾',
        wishes: [
          { title: 'Видимость — это контроль', body: 'Запиши расходы за 3 дня — уже это снизит импульсивность.', tip: 'Выбери приложение/таблицу и начни сегодня.' },
          { title: '10% себе', body: 'Переводи себе «первому» — хотя бы 10% дохода.', tip: 'Настрой автоперевод после получения денег.' },
          { title: 'Обрежь утечки', body: 'Проверь подписки — что-то точно лишнее.', tip: 'Отмени одну ненужную подписку.' },
        ]
      },
      income: {
        title: 'Доход', emoji: '📈',
        wishes: [
          { title: 'Маленький апгрейд', body: 'Добавь доп-услугу к текущей работе за +10–20% стоимости.', tip: 'Пропиши пакет «Стандарт/Премиум».' },
          { title: 'Ещё один канал', body: 'Расширь один канал привлечения вместо прыжков по идеям.', tip: 'Выбери LinkedIn/ТГ и сделай 1 пост.' },
          { title: 'Повышение цен', body: 'Твоя ценность выросла — можно поднять цену для новых клиентов.', tip: 'Подготовь предложение с фокусом на результат.' },
        ]
      },
      mindset: {
        title: 'Мышление', emoji: '🧠',
        wishes: [
          { title: 'Долг — это проект', body: 'Разбей на части и поставь дату закрытия первой части.', tip: 'Автоматизируй ежемесячный платёж.' },
          { title: 'Сравни полезное с приятным', body: '«Кофе за 5€ = 15 минут работы?» — осознанность снижает траты.', tip: '1 неделя наблюдения без запретов.' },
          { title: 'Учись языку денег', body: 'Чуть-чуть в день — и «актив/обязательство» станет родным.', tip: '10 страниц книги по финансам.' },
        ]
      },
      productivity: { title: '', emoji: '', wishes: [] },
      career: { title: '', emoji: '', wishes: [] },
      interview: { title: '', emoji: '', wishes: [] },
      care: { title: '', emoji: '', wishes: [] },
      communication: { title: '', emoji: '', wishes: [] },
      family: { title: '', emoji: '', wishes: [] },
      energy: { title: '', emoji: '', wishes: [] },
      food: { title: '', emoji: '', wishes: [] },
      balance: { title: '', emoji: '', wishes: [] },
      learning: { title: '', emoji: '', wishes: [] },
      habits: { title: '', emoji: '', wishes: [] },
      focus: { title: '', emoji: '', wishes: [] },
      gratitude: { title: '', emoji: '', wishes: [] },
      calm: { title: '', emoji: '', wishes: [] },
      confidence: { title: '', emoji: '', wishes: [] },
      opportunities: { title: '', emoji: '', wishes: [] },
      decisions: { title: '', emoji: '', wishes: [] },
      network: { title: '', emoji: '', wishes: [] },
    }
  },
  health: {
    title: 'Здоровье', emoji: '🌿',
    subs: {
      energy: {
        title: 'Энергия', emoji: '🔋',
        wishes: [
          { title: 'Дыхание 4-4-4', body: '4 вдох — 4 задержка — 4 выдох. Снимет напряжение за минуту.', tip: 'Сделай 3 цикла прямо сейчас.' },
          { title: 'Микро-прогулка', body: '7–10 минут на улице перезагружают внимание.', tip: 'Выйди подальше от экрана на один квартал.' },
          { title: 'Вода — сначала', body: 'Стакан воды перед кофе — и голова яснее.', tip: 'Поставь бутылку на стол.' },
        ]
      },
      food: {
        title: 'Питание', emoji: '🍎',
        wishes: [
          { title: 'Один осознанный приём', body: 'Выбери сегодня один приём пищи без экрана.', tip: 'Положи телефон в другую комнату на 15 мин.' },
          { title: '+1 овощ', body: 'Добавь овощ к любому блюду — это уже прогресс.', tip: 'Купи набор нарезки заранее.' },
          { title: 'Сладкое по плану', body: 'Не запрещай — планируй. Тогда не будет срыва.', tip: 'Назначь «сладкое-окно» на 16:00.' },
        ]
      },
      balance: {
        title: 'Баланс и сон', emoji: '🛌',
        wishes: [
          { title: 'Гигиена сна', body: 'Ложись +/- в одно время — мозг любит рутину.', tip: 'За 30 мин до сна снизь яркость и звук.' },
          { title: 'Экран-диета', body: '2 часа до сна — без соцсетей.', tip: 'Вынеси зарядку из спальни.' },
          { title: 'Маленькая растяжка', body: '3–5 минут — и спина скажет спасибо.', tip: '«Кошка-корова» и наклоны.' },
        ]
      },
      productivity: { title: '', emoji: '', wishes: [] },
      career: { title: '', emoji: '', wishes: [] },
      interview: { title: '', emoji: '', wishes: [] },
      care: { title: '', emoji: '', wishes: [] },
      communication: { title: '', emoji: '', wishes: [] },
      family: { title: '', emoji: '', wishes: [] },
      budget: { title: '', emoji: '', wishes: [] },
      income: { title: '', emoji: '', wishes: [] },
      mindset: { title: '', emoji: '', wishes: [] },
      learning: { title: '', emoji: '', wishes: [] },
      habits: { title: '', emoji: '', wishes: [] },
      focus: { title: '', emoji: '', wishes: [] },
      gratitude: { title: '', emoji: '', wishes: [] },
      calm: { title: '', emoji: '', wishes: [] },
      confidence: { title: '', emoji: '', wishes: [] },
      opportunities: { title: '', emoji: '', wishes: [] },
      decisions: { title: '', emoji: '', wishes: [] },
      network: { title: '', emoji: '', wishes: [] },
    }
  },
  self: {
    title: 'Саморазвитие', emoji: '🧠',
    subs: {
      learning: {
        title: 'Обучение', emoji: '📚',
        wishes: [
          { title: '1 глава в день', body: 'Не скорость важна, а регулярность.', tip: '10 страниц до обеда.' },
          { title: 'Учить через проект', body: 'Применяй сразу — запомнишь в 10 раз лучше.', tip: 'Выбери микро-проект на 2–3 часа.' },
          { title: 'Учитель на расстоянии', body: 'Подпишись на одного сильного автора и делай конспект.', tip: '5 конспектов — и будет база.' },
        ]
      },
      habits: {
        title: 'Привычки', emoji: '🧩',
        wishes: [
          { title: 'Привязка к рутине', body: 'Новую привычку цепляй к старой: «после кофе — 10 приседаний».', tip: 'Выбери пару «старая → новая».' },
          { title: 'Счётчик дней', body: 'Отмечай в календаре — мозг любит серии.', tip: 'Начни streak сегодня.' },
          { title: 'Слишком маленькая цель', body: 'Цель должна казаться смешной — тогда начнёшь.', tip: 'Делай настолько мало, что невозможно не сделать.' },
        ]
      },
      focus: {
        title: 'Фокус/Дисциплина', emoji: '🎯',
        wishes: [
          { title: 'Таймер — твой друг', body: '25/5 — классика, но работает.', tip: 'Поставь 25 минут сейчас.' },
          { title: 'Один экран', body: 'Открой только то, что нужно для задачи.', tip: 'Закрой лишние вкладки.' },
          { title: 'Нет идеальных условий', body: 'Делай, как есть — потом дополируешь.', tip: 'Стартуй в течение 2 минут.' },
        ]
      },
      productivity: { title: '', emoji: '', wishes: [] },
      career: { title: '', emoji: '', wishes: [] },
      interview: { title: '', emoji: '', wishes: [] },
      care: { title: '', emoji: '', wishes: [] },
      communication: { title: '', emoji: '', wishes: [] },
      family: { title: '', emoji: '', wishes: [] },
      budget: { title: '', emoji: '', wishes: [] },
      income: { title: '', emoji: '', wishes: [] },
      mindset: { title: '', emoji: '', wishes: [] },
      energy: { title: '', emoji: '', wishes: [] },
      food: { title: '', emoji: '', wishes: [] },
      balance: { title: '', emoji: '', wishes: [] },
      gratitude: { title: '', emoji: '', wishes: [] },
      calm: { title: '', emoji: '', wishes: [] },
      confidence: { title: '', emoji: '', wishes: [] },
      opportunities: { title: '', emoji: '', wishes: [] },
      decisions: { title: '', emoji: '', wishes: [] },
      network: { title: '', emoji: '', wishes: [] },
    }
  },
  mood: {
    title: 'Настроение', emoji: '😊',
    subs: {
      gratitude: {
        title: 'Благодарность', emoji: '🙏',
        wishes: [
          { title: '3 благодарности', body: 'Выпиши 3 вещи, за которые ты благодарен сегодня.', tip: 'Одна — про людей, одна — про себя, одна — про мир.' },
          { title: 'Маленькая радость', body: 'Сделай что-то приятное и простое.', tip: 'Любимый плейлист на 10 минут.' },
          { title: 'Поделись теплом', body: 'Напиши «спасибо» человеку, о котором подумал.', tip: 'Конкретизируй, за что именно.' },
        ]
      },
      calm: {
        title: 'Спокойствие', emoji: '🕊️',
        wishes: [
          { title: 'Пауза 60 секунд', body: 'Сядь удобно и просто дыши.', tip: 'Вдох длиннее выдоха.' },
          { title: 'Без новостей', body: 'Час тишины от инфопотока.', tip: 'Включи режим «не беспокоить».' },
          { title: 'Тепло и свет', body: 'Посмотри на окно, выпей тёплый напиток.', tip: '5 медленных глотков.' },
        ]
      },
      confidence: {
        title: 'Уверенность', emoji: '💪',
        wishes: [
          { title: 'Список побед', body: 'Запиши 3 небольших победы за неделю.', tip: 'Вернись к списку перед сложной задачей.' },
          { title: 'Голос тела', body: 'Расправь плечи — уверенность считывают за секунды.', tip: 'Походи 2 минуты быстрым шагом.' },
          { title: 'Сделай первый шаг', body: 'Начни, даже если неидеально.', tip: 'Отправь один важный месседж.' },
        ]
      },
      productivity: { title: '', emoji: '', wishes: [] },
      career: { title: '', emoji: '', wishes: [] },
      interview: { title: '', emoji: '', wishes: [] },
      care: { title: '', emoji: '', wishes: [] },
      communication: { title: '', emoji: '', wishes: [] },
      family: { title: '', emoji: '', wishes: [] },
      budget: { title: '', emoji: '', wishes: [] },
      income: { title: '', emoji: '', wishes: [] },
      mindset: { title: '', emoji: '', wishes: [] },
      energy: { title: '', emoji: '', wishes: [] },
      food: { title: '', emoji: '', wishes: [] },
      balance: { title: '', emoji: '', wishes: [] },
      learning: { title: '', emoji: '', wishes: [] },
      habits: { title: '', emoji: '', wishes: [] },
      focus: { title: '', emoji: '', wishes: [] },
      opportunities: { title: '', emoji: '', wishes: [] },
      decisions: { title: '', emoji: '', wishes: [] },
      network: { title: '', emoji: '', wishes: [] },
    }
  },
  luck: {
    title: 'Удача', emoji: '🍀',
    subs: {
      opportunities: {
        title: 'Возможности', emoji: '🚪',
        wishes: [
          { title: 'Запасной вариант', body: 'Ищи второй путь к цели — шанс удваивается.', tip: 'Придумай альтернативный способ.' },
          { title: 'Случай помогает смелым', body: 'Предложи себя там, где обычно молчишь.', tip: 'Отправь короткий питч.' },
          { title: 'Тест маленький', body: 'Протести идею на 3 людях.', tip: 'Собери микро-обратную связь.' },
        ]
      },
      decisions: {
        title: 'Решения', emoji: '🧭',
        wishes: [
          { title: 'Правило 2 минут', body: 'Если можно ответить/сделать за 2 минуты — делай сразу.', tip: 'Выбери одно «сейчас».' },
          { title: 'Решение-черновик', body: 'Прими временное решение на неделю — потом откатишь.', tip: 'Запиши дату пересмотра.' },
          { title: 'Обрезай лишнее', body: 'Скажи «нет» одному несрочному делу.', tip: 'Удали один пункт из списка.' },
        ]
      },
      network: {
        title: 'Люди/Нетворк', emoji: '🫂',
        wishes: [
          { title: 'Один контакт в день', body: 'Напомни о себе одному человеку без повода.', tip: 'Короткое тёплое «как ты?».' },
          { title: 'Проси конкретно', body: 'Конкретные просьбы получают конкретные ответы.', tip: 'Сформулируй 1–2 чётких запроса.' },
          { title: 'Соединяй людей', body: 'Познакомь двух знакомых, которым полезно встретиться.', tip: 'Сделай одно интро-сообщение.' },
        ]
      },
      productivity: { title: '', emoji: '', wishes: [] },
      career: { title: '', emoji: '', wishes: [] },
      interview: { title: '', emoji: '', wishes: [] },
      care: { title: '', emoji: '', wishes: [] },
      communication: { title: '', emoji: '', wishes: [] },
      family: { title: '', emoji: '', wishes: [] },
      budget: { title: '', emoji: '', wishes: [] },
      income: { title: '', emoji: '', wishes: [] },
      mindset: { title: '', emoji: '', wishes: [] },
      energy: { title: '', emoji: '', wishes: [] },
      food: { title: '', emoji: '', wishes: [] },
      balance: { title: '', emoji: '', wishes: [] },
      learning: { title: '', emoji: '', wishes: [] },
      habits: { title: '', emoji: '', wishes: [] },
      focus: { title: '', emoji: '', wishes: [] },
      gratitude: { title: '', emoji: '', wishes: [] },
      calm: { title: '', emoji: '', wishes: [] },
      confidence: { title: '', emoji: '', wishes: [] },
    }
  },
}
