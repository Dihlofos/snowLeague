export default {
  dummy: {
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
    description: 'Скоро на сайте появится больше информации, расписание и подробности по всем активностям. Следите за обновлениями — будет интересно!',
    portal: {
      lead: 'С другими событиями вы можете ознакомиться на портале',
      linkText: 'Московского спорта',
      href: 'https://sport.mos.ru/',
    },
  },
  hero: {
    title: 'Снежная лига',
    date: '24 января 2027',
    portal: {
      label: 'Больше спорта на sport.mos.ru',
      href: 'https://sport.mos.ru/',
    },
    ageRating: '0+',
    logos: [
      { src: '/images/logos/major.svg', alt: 'Проект Мэра Москвы', href: 'https://www.mos.ru/', width: 90, height: 44 },
      { src: '/images/logos/winter.svg', alt: 'Зима в Москве', href: 'https://zima.mos.ru/', width: 111, height: 44 },
      { src: '/images/logos/dep.svg', alt: 'Департамент спорта города Москвы', href: 'https://www.mos.ru/moskomsport/', width: 128, height: 44 },
      { src: '/images/logos/mossport.svg', alt: 'Московский спорт', href: 'https://sport.mos.ru/', width: 146, height: 44 },
    ],
    entry: {
      label: 'Вход бесплатный',
      address: ['Лужники'],
    },
  },
  aboutEvent: {
    title: 'О фестивале',
    cards: [
      {
        title: 'Турниры на снегу',
        text: 'На фестивале пройдут турниры по зимнему футболу, регби и волейболу.',
      },
      {
        title: 'Звёздные гости',
        text: 'Спортсмены встретятся с гостями, проведут мастер-классы и раздадут автографы.',
      },
      {
        title: 'Зимние активности',
        text: 'Гости смогут попробовать дриблинг, кёрлинг и футбольный дартс.',
      },
      {
        title: 'Музыка и зона гастрономии',
        text: 'В программе выступления PIZZA и Мота, розыгрыши и горячий чай из самовара.',
      },
    ],
  },
  map: {
    title: 'Карта',
    address: ['ОК «Лужники»', 'Каток, Южный спортивный центр', 'ул. Лужники д. 24 с.7'],
    routeLabel: 'Построить маршрут',
    routeHref: 'https://yandex.ru/maps/-/CLdjrFzM',
    stops: ['Регистрация участников', 'Павильон проката', 'Каток «Южный»'],
    image: '/images/map/map.png',
    imageAlt: 'Карта Южного спортивного центра в Лужниках с отметками площадок',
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
