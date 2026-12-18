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
  scene: {
    title: 'Сцена',
    registrationLabel: 'Регистрация',
    cards: [
      {
        hours: '12:00',
        title: 'Открытие\nфестиваля',
        image: '/images/scene/card-1.png',
      },
      {
        hours: '12:15–12:45',
        title: 'Автограф-сессия\nс …',
        image: '/images/scene/card-2.png',
        artist: true,
        registrationHref: '#',
      },
      {
        hours: '12:45–13:00',
        title: 'Викторины\nи розыгрыши',
        image: '/images/scene/card-3.png',
      },
      {
        hours: '13:00–13:15',
        title: 'Шоу\nволейболистов',
        image: '/images/scene/card-4-bg.png',
        decor: { src: '/images/scene/card-4(1).png', width: 564, height: 536 },
      },
      {
        hours: '13:15–13:45',
        title: 'Автограф-сессия\nс …',
        image: '/images/scene/card-5.png',
        artist: true,
        registrationHref: '#',
      },
      {
        hours: '13:45–14:00',
        title: 'Викторины\nи розыгрыши',
        image: '/images/scene/card-6.png',
      },
      {
        hours: '14:00–14:30',
        title: 'Выступление\nгруппы PIZZA',
        image: '/images/scene/card-7.png',
        artist: true,
      },
      {
        hours: '14:30–15:00',
        title: 'Автограф-сессия\nс …',
        image: '/images/scene/card-8.png',
        artist: true,
        registrationHref: '#',
      },
      {
        hours: '15:00–15:15',
        title: 'Викторины\nи розыгрыши',
        image: '/images/scene/card-9.png',
      },
      {
        hours: '15:15–15:30',
        title: 'Шоу футболистов',
        image: '/images/scene/card-10-bg.png',
        decor: { src: '/images/scene/card-10-decor.png', width: 466, height: 436 },
      },
      {
        hours: '15:30–16:00',
        title: 'Награждение\nучастников',
        image: '/images/scene/card-11.png',
      },
      {
        hours: '16:00–16:30',
        title: 'Выступление Мота',
        image: '/images/scene/card-12.png',
        artist: true,
      },
    ],
  },
  guests: {
    title: 'Звёздные гости',
    cards: [
      {
        name: 'Кирилл Кошарин',
        description: 'Российский регбист, мастер спорта России',
      },
      {
        name: 'Алина Загитова',
        description: 'Российская фигуристка, олимпийская чемпионка',
      },
      {
        name: 'Артём Дзюба',
        description: 'Российский футболист, нападающий, лучший бомбардир в истории российского футбола',
      },
      {
        name: 'Василий Артемьев',
        description: 'Российский профессиональный регбист',
      },
      {
        name: 'Илья Ковальчук',
        description: 'Российский хоккеист, крайний нападающий, заслуженный мастер спорта России',
      },
      {
        name: 'Антон Шунин',
        description: 'Российский футболист, вратарь, бывший игрок московского «Динамо» и сборной России',
      },
    ],
  },
  organizers: {
    title: 'Организаторы',
    logos: [
      { src: '/images/logos/major.svg', alt: 'Проект Мэра Москвы', href: 'https://www.mos.ru/', width: 122, height: 60 },
      { src: '/images/logos/winter.svg', alt: 'Зима в Москве', href: 'https://zima.mos.ru/', width: 126, height: 50 },
      { src: '/images/logos/dep.svg', alt: 'Департамент спорта города Москвы', href: 'https://www.mos.ru/moskomsport/', width: 174, height: 60 },
      { src: '/images/logos/mossport.svg', alt: 'Московский спорт', href: 'https://sport.mos.ru/', width: 166, height: 50 },
    ],
  },
  partners: {
    title: 'Партнёры',
    logos: [null, null, null, null],
  },
  faq: {
    title: 'Вопросы и ответы',
    images: {
      decorRight: '/images/faq/faq-decor.png',
      arrow: '/images/faq/arrow.svg',
    },
    items: [
      {
        question: 'Нужно ли регистрироваться для посещения фестиваля?',
        answer: 'Для входа на фестиваль регистрация не требуется. На отдельные активности может понадобиться предварительная запись. Если она нужна, вы увидите кнопку «Регистрация».',
      },
      {
        question: 'Можно ли участвовать в спортивных активностях без подготовки?',
        answer: 'Для участия в открытых активностях специальная спортивная подготовка не нужна. Можно попробовать дриблинг, керлинг, футбольный дартс, лазерный тир и другие занятия.',
      },
      {
        question: 'Можно ли прийти на фестиваль с детьми?',
        answer: 'Конечно, для детей работает теплая зона с творческими мастер-классами и аквагримом. Также можно посетить другие активности фестиваля, включая турниры и концерт.',
      },
      {
        question: 'Что взять с собой на фестиваль?',
        answer: 'Приходите в теплой и удобной одежде, подходящей для активного отдыха на улице, и обуви, в которой будет комфортно двигаться. Специальный спортивный инвентарь предоставляют организаторы.',
      },
      {
        question: 'Что делать, если я опаздываю на зарегистрированную активность?',
        answer: 'При опоздании забронированный слот аннулируется. Чтобы успеть отметиться и занять место, приезжайте на площадку за 15 минут до начала активности.',
      },
    ],
  },
}
