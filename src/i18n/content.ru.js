// Russian overrides for data-driven content, keyed by the same `id`s used in the LV source files
// (src/data/*.js). Only text fields are overridden — prices, durations, phone numbers, images
// and icons stay identical across languages. Mirrors the structure of content.en.js.

export const navLinksRu = {
  '#sakums': 'Главная',
  '#pakalpojumi': 'Услуги',
  '#galerija': 'Галерея',
  '#par-mums': 'О нас',
  '#kontakti': 'Контакты',
}

export const servicesRu = {
  'vīriešu-griezumi': {
    title: 'Мужские стрижки',
    description: 'Классика и современные стили',
    details:
      'Профессиональная стрижка, подобранная под форму головы, тип волос и желаемый стиль — от классики до современных трендов.',
  },
  'sieviešu-griezumi': {
    title: 'Женские стрижки',
    description: 'Для твоего уникального стиля',
    details:
      'Индивидуально подобранная стрижка, подчёркивающая твой уникальный стиль — наши мастера учитывают структуру волос и привычки ежедневного ухода.',
  },
  bārda: {
    title: 'Борода и усы',
    description: 'Точность и стиль',
    details: 'Точное оформление и уход за бородой и усами — от повседневной стрижки до полной смены формы.',
  },
  krāsošana: {
    title: 'Окрашивание волос',
    description: 'Новый образ — новая ты',
    details: 'Окрашивание и тонирование волос качественными средствами — новый образ, который вдохновляет на перемены.',
  },
  'skaisti-nagi': {
    title: 'Красивые ногти',
    description: 'Маникюр, педикюр и подология',
    details:
      'Наш сертифицированный подолог предлагает классический маникюр и педикюр, а также эстетические и подологические процедуры по уходу за стопами — красивые, здоровые ногти для повседневного и особого ухода.',
  },
}

export const galleryAltRu = {
  1: 'Интерьер парикмахерской PONTONS',
  2: 'PONTONS — вдохновляющая цитата на стене',
  3: 'Рабочая зона парикмахерской PONTONS',
  4: 'Коллаж интерьера PONTONS',
}

export const contactDaysRu = {
  Pirmdiena: 'Понедельник',
  'Otrdiena – Sestdiena': 'Вторник – суббота',
  Svētdiena: 'Воскресенье',
}

export const priceCategoriesRu = {
  'frizieru-pakalpojumi': {
    label: 'Парикмахерские услуги',
    services: {
      'matu-mazgasana-zavesana': { name: 'Мытьё головы + укладка' },
      'svetku-veidojums': { name: 'Праздничная укладка' },
      'veidosana-pieaugusiem-matiem': { name: 'Укладка нарощенных волос' },
      'sieviesu-griezums': { name: 'Женская стрижка' },
      'ponijs-korekcija': { name: 'Коррекция чёлки (без мытья)' },
      'matu-saknu-krasosana': { name: 'Окрашивание корней' },
      'matu-krasosana-viena-toni': { name: 'Окрашивание волос в один тон' },
      'matu-krasosana-vairakos-tonos': { name: 'Окрашивание волос в несколько тонов' },
      'krasu-parjeja': { name: 'Смена цвета', description: 'AirTouch, Шатуш, Brazilian Blonde' },
      'matu-balinasana': { name: 'Осветление волос', description: 'Total Blond' },
      'matu-balinasana-skipsnas': { name: 'Осветление волос прядями' },
      'matu-tonesana': { name: 'Тонирование волос' },
      'matu-krasosana-klienta-krasa': { name: 'Окрашивание волос краской клиента' },
      'matu-laminesana-keratins': { name: 'Ламинирование волос, кератин' },
    },
  },
  kungiem: {
    label: 'Для мужчин',
    services: {
      'kungiem-matu-griezums': { name: 'Стрижка' },
      'kungiem-matu-griezums-0': { name: 'Стрижка «0» (под машинку)' },
      'kungiem-usas-barda': { name: 'Оформление усов, бороды' },
      'kungiem-tonesana': { name: 'Тонирование волос, бороды' },
      'kungiem-ausu-sejas-vaksacija': { name: 'Восковая эпиляция ушей, зон лица' },
    },
  },
  berniem: {
    label: 'Детям',
    services: {
      'berniem-zenu-mazulitis': { name: 'Стрижка для мальчиков «МАЛЫШ»', description: 'до 3 лет' },
      'berniem-zenu-griezums': { name: 'Детская стрижка (мальчики)' },
      'berniem-meitenu-mazulitis': { name: 'Стрижка для девочек «МАЛЫШКА»', description: 'до 3 лет' },
      'berniem-meitenu-griezums': { name: 'Детская стрижка (девочки)' },
    },
  },
  'sejas-proceduras': {
    label: 'Процедуры для лица',
    services: {
      'sejas-masaza': { name: 'Массаж лица' },
      'mezoterapija-dermapen': { name: 'Мезотерапия Dermapen' },
      'sejas-mitrinasana-ultraskana': { name: 'Глубокое увлажнение лица ультразвуком' },
      'sejas-kopsana-masaza': { name: 'Уход за лицом с массажем лица и декольте' },
      'mezoterapija-masaza': { name: 'Мезотерапия с массажем лица и декольте' },
      'mitrinasana-masaza': { name: 'Глубокое увлажнение лица ультразвуком с массажем лица и декольте' },
    },
  },
  masazas: {
    label: 'Массажи',
    services: {
      'masaza-sejas-dekolte': { name: 'Лицо и декольте' },
      'masaza-sejas-dekolte-muguras': { name: 'Лицо, декольте, спина' },
      'masaza-muguras': { name: 'Спина' },
      'masaza-klasiska-pilna': { name: 'Классический массаж всего тела' },
      'masaza-klasiska-sportistiem': { name: 'Классический массаж всего тела для спортсменов' },
      'masaza-berniem-30': { name: 'Детям до 12 лет' },
      'masaza-berniem-60': { name: 'Детям до 12 лет' },
    },
  },
  'uzacis-skropstas': {
    label: 'Брови и ресницы',
    note: 'Для быстрой записи на коррекцию/окрашивание бровей звони',
    services: {
      'uzacu-korekcija': { name: 'Коррекция бровей' },
      'uzacu-krasosana': { name: 'Окрашивание бровей' },
      'skropstu-krasosana': { name: 'Окрашивание ресниц' },
      'uzacu-korekcija-krasosana': { name: 'Коррекция и окрашивание бровей' },
      'uzacu-korekcija-krasosana-skropstas': { name: 'Коррекция, окрашивание бровей и окрашивание ресниц' },
    },
  },
  'vaksacija-sievietem': {
    label: 'Восковая эпиляция для женщин',
    discount: 'При эпиляции нескольких зон предоставляется скидка.',
    services: {
      'bikini-dzilais': { name: 'Глубокое бикини', description: 'деликатный гранулированный воск для чувствительной кожи' },
      'bikini-malinas': { name: 'Линия бикини', description: 'деликатный гранулированный воск для чувствительной кожи' },
      'kajas-lidz-celim': { name: 'Ноги до колена' },
      'kajas-visa-garuma-s': { name: 'Ноги полностью' },
      virsupa: { name: 'Верхняя губа' },
      'zods-vaigi': { name: 'Подбородок, щёки' },
      'paduses-s': { name: 'Подмышки' },
      'rokas-lidz-elkonim': { name: 'Руки до локтя' },
      'rokas-visa-garuma-s': { name: 'Руки полностью' },
    },
  },
  'vaksacija-viriesiem': {
    label: 'Восковая эпиляция для мужчин',
    services: {
      'paduses-v': { name: 'Подмышки' },
      krutis: { name: 'Грудь' },
      mugura: { name: 'Спина' },
      'rokas-visa-garuma-v': { name: 'Руки полностью' },
      'kajas-visa-garuma-v': { name: 'Ноги полностью' },
    },
  },
  'skaisti-nagi': {
    label: 'Красивые ногти',
    services: {
      'nagi-klasiskais-manikirs': { name: 'Классический маникюр' },
      'nagi-klasiskais-pedikirs': { name: 'Классический педикюр' },
      'nagi-manikirs-gellaka': { name: 'Маникюр с гель-лаком' },
      'nagi-pedikirs-gellaka': { name: 'Педикюр с гель-лаком' },
      'nagi-gellakas-nonemsana': { name: 'Снятие гель-лака' },
      'nagi-pariklajums-laka': { name: 'Покрытие ногтей лаком' },
    },
  },
  ergoline: {
    label: 'Ergoline',
    promo: {
      title: 'Отмечай праздники!',
      lines: ['Не пропадай под одеялом — приходи загорать!', 'МИН вложения — МАКС красивый эффект!'],
    },
    services: {
      'ergoline-9': { name: 'Солярий Ergoline' },
      'ergoline-12': { name: 'Солярий Ergoline' },
      'ergoline-16': { name: 'Солярий Ergoline' },
      'ergoline-20': { name: 'Солярий Ergoline' },
      'ergoline-24': { name: 'Солярий Ergoline' },
      'ergoline-extra-min': { name: 'Солярий Ergoline — каждая дополнительная минута' },
    },
  },
  'hair-tattoo': {
    label: 'Hair Tattoo',
    services: {
      'hair-tattoo-ponts': {
        name: 'Hair Tattoo / дизайн «Ponts»',
        description:
          '«Hair Tattoo» (дизайн «Ponts») — это свобода выбора с максимальным разнообразием. Меняя длину или цвет волос, создаётся желаемый рисунок, который постепенно исчезает по мере отрастания волос.',
      },
    },
  },
  'permanentais-grims': {
    label: 'Перманентный макияж',
    services: {
      'pg-uzacis': { name: 'Перманентный макияж бровей' },
      'pg-uzacis-korekcija': {
        name: 'Перманентный макияж бровей — коррекция',
        description: 'в течение 3 мес. после первой процедуры',
      },
      'pg-lupas': { name: 'Перманентный макияж губ' },
      'pg-lupas-korekcija': {
        name: 'Перманентный макияж губ — коррекция',
        description: 'в течение 3 мес. после первой процедуры',
      },
      'pg-starpskropstu': { name: 'Перманентный макияж межресничного пространства' },
      'pg-starpskropstu-korekcija': {
        name: 'Перманентный макияж межресничного пространства — коррекция',
        description: 'в течение 3 мес. после первой процедуры',
      },
    },
  },
  'sejas-attirisana': {
    label: 'Чистка лица',
    services: {
      'sejas-attirisana': {
        name: 'Чистка лица',
        description: 'Для подростков и молодёжи — как для девушек, так и для юношей! Также для взрослых.',
      },
    },
  },
}
