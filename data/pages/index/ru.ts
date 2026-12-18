const festival = {
  title: 'Снежная лига',
  subtitle: 'Зимний спортивный фестиваль',
  date: {
    dayMonth: '24 января',
    year: '2027',
    datetime: '2027-01-24',
  },
  ageRating: '0+',
  logos: [
    { src: '/images/logos/major-white.svg', alt: 'Проект Мэра Москвы', href: 'https://www.mos.ru/', width: 123, height: 60 },
    { src: '/images/logos/winter-white.svg', alt: 'Зима в Москве', href: 'https://zima.mos.ru/', width: 127, height: 50 },
    { src: '/images/logos/dep-white.svg', alt: 'Департамент спорта города Москвы', href: 'https://www.mos.ru/moskomsport/', width: 174, height: 60 },
    { src: '/images/logos/mossport-white.svg', alt: 'Московский спорт', href: 'https://sport.mos.ru/', width: 166, height: 50 },
  ],
  entry: {
    label: 'Бесплатно',
    address: ['Лужники'],
  },
}

export default {
  dummy: {
    ...festival,
    description: 'Скоро на сайте появится больше информации, расписание и подробности по всем активностям. Следите за обновлениями — будет интересно!',
    portal: {
      lead: 'С другими событиями вы можете ознакомиться на портале',
      linkText: 'Московского спорта',
      href: 'https://sport.mos.ru/',
    },
  },
  hero: {
    ...festival,
    program: {
      label: 'Смотреть программу',
      href: '#about-event',
    },
    portal: {
      lead: 'Больше спорта на',
      linkText: 'sport.mos.ru',
      href: 'https://sport.mos.ru/',
    },
  },
  aboutEvent: {
    title: 'О фестивале',
    description: 'Зимой у любимых видов спорта начинается новая жизнь. На фестивале «Снежная лига» привычные игры получают зимний формат и объединяют всех, кто не представляет свою жизнь без движения.',
    cards: [
      {
        title: 'Любительские турниры\nна снегу',
        text: 'Регби, футбол и волейбол — за победу борются московские вузы и команды при поддержке городских федераций.',
        background: '/images/about/card-1.png',
      },
      {
        title: 'Мастер-классы и автограф-сессии',
        text: 'Звёздные спортсмены проводят мастер-классы, общаются с гостями и раздают автографы.',
        background: '/images/about/card-2.png',
        dark: true,
      },
      {
        title: 'Зимние активности',
        text: 'Дриблинг, лазерный тир, футбольный дартс и кёрлинг — всё бесплатно, а попробовать может каждый.',
        background: '/images/about/card-3.png',
        dark: true,
      },
      {
        title: 'Музыка, подарки\nи зона гастрономии',
        text: 'На сцене выступают PIZZA и МОТ, между выступлениями розыгрыши, а рядом зона\u00a0гастрономии и горячий чай из самовара.',
        background: '/images/about/card-4.png',
      },
    ],
  },
  map: {
    title: 'Карта',
    address: ['Москва, Лужники, Большая спортивная арена', 'ул. Лужники, 24, стр. 1'],
    directionsLabel: 'Как добраться',
    directionsHref: 'https://yandex.com/maps/org/bolshaya_sportivnaya_arena_luzhniki/1008544971/',
    routeLabel: 'Построить маршрут',
    stops: [
      'Сцена',
      'Фотозона',
      'Зимнее регби',
      'Волейбол на снегу',
      'Футбол на снегу',
      'Детская зона',
      'Активности для болельщиков',
      'Киберзона',
      'Футбольный дартс',
      'Дриблинг',
      'Кёрлинг',
      'Настольный футбол и хоккей',
      'Гастрозона',
    ],
    image: '/images/map/map.jpg',
    imageAlt: 'Карта фестиваля на Большой спортивной арене «Лужники» с номерами зон',
  },
  zones: {
    title: 'Зоны и активности',
    cards: [
      {
        sport: 'football',
        title: 'Зимний футбол',
        hours: '12:00–15:30',
        description: 'Турнир среди любителей',
        image: { src: '/images/zones/football.png', width: 1017, height: 831 },
      },
      {
        sport: 'rugby',
        title: 'Зимнее регби',
        hours: '12:00–15:30',
        description: 'Кубок Москвы по регби на снегу',
        detail: 'мужские и женские команды',
        image: { src: '/images/zones/rugby.png', width: 626, height: 830 },
      },
      {
        sport: 'volleyball',
        title: 'Зимний волейбол',
        hours: '12:00–15:30',
        description: 'Турнир среди любителей',
        image: { src: '/images/zones/volleyball.png', width: 2138, height: 954 },
      },
    ],
  },
  activities: {
    title: 'Активности\nдля болельщиков',
    hours: '12:00–16:30',
    registrationLabel: 'Регистрация',
    cards: [
      {
        title: 'Эстафеты',
        description: 'Челночный бег, перенос предмета, точный удар и преодоление препятствий. Можно участвовать командой или самостоятельно.',
        registrationHref: '#',
      },
      {
        title: 'Йога',
        description: 'Занятие с инструктором на свежем воздухе, чтобы размяться и восстановить силы.',
        registrationHref: '#',
      },
      {
        title: 'Дриблинг',
        description: 'Работают пять дорожек.\nУчастие в порядке живой очереди.',
      },
      {
        title: 'Лазерный тир',
        description: 'Работают две мишени.\nУчастие в порядке живой очереди.',
      },
      {
        title: 'Футбольный дартс',
        description: 'Работают три мишени. Участие в порядке живой очереди.',
      },
      {
        title: 'Кёрлинг',
        description: 'Работают пять дорожек.\nУчастие в порядке живой очереди.',
      },
    ],
    groups: [
      {
        title: 'Детская зона',
        cards: [
          {
            title: 'Мастер-классы',
            description: 'Рисование и поделки за общими столами в тепле. Участие по предварительной записи, сеансы по 30–40 минут.',
            registrationHref: '#',
          },
          {
            title: 'Аквагрим',
            description: 'Гримёры работают с детьми весь день. Делаем грим в порядке живой очереди.',
          },
        ],
      },
      {
        title: 'Киберзона',
        cards: [
          {
            title: 'Консольные игры',
            description: 'Тёплая зона с игровыми приставками и пуфами',
          },
        ],
      },
    ],
    foodZoneTitle: 'Зона гастрономии',
  },
  organizers: {
    title: 'Организаторы',
    logos: [
      { src: '/images/logos/major-white.svg', alt: 'Проект Мэра Москвы', href: 'https://www.mos.ru/', width: 122, height: 60 },
      { src: '/images/logos/winter-white.svg', alt: 'Зима в Москве', href: 'https://zima.mos.ru/', width: 126, height: 50 },
      { src: '/images/logos/dep-white.svg', alt: 'Департамент спорта города Москвы', href: 'https://www.mos.ru/moskomsport/', width: 174, height: 60 },
      { src: '/images/logos/mossport-white.svg', alt: 'Московский спорт', href: 'https://sport.mos.ru/', width: 166, height: 50 },
    ],
  },
  faq: {
    title: 'Вопросы и ответы',
    images: {
      decorRight: '/images/faq/decor.svg',
      arrowDown: '/images/faq/arrow-down.svg',
      arrowUp: '/images/faq/arrow-up.svg',
    },
    items: [
      {
        question: 'Нужно ли регистрироваться для посещения фестиваля?',
        answer: 'Для входа на фестиваль регистрация не требуется. На отдельные активности может понадобиться предварительная запись. Рядом с ними в программе будет кнопка «Регистрация».',
      },
      {
        question: 'Можно ли участвовать в спортивных активностях без подготовки?',
        answer: 'Да, попробовать себя в зимних активностях могут все желающие. Условия участия в турнирах смотрите в программе фестиваля.',
      },
      {
        question: 'Можно ли прийти на фестиваль с детьми?',
        answer: 'Да. В детской зоне запланированы творческие мастер-классы и аквагрим.',
      },
      {
        question: 'Что взять с собой на фестиваль?',
        answer: 'Одевайтесь по погоде. Для активностей на снегу пригодятся тёплая одежда, перчатки и нескользящая обувь.',
      },
      {
        question: 'Что делать, если я опаздываю на активность, на которую записался?',
        answer: 'По вопросам записи напишите организаторам на ano@mossport.ru.',
      },
    ],
  },
}
