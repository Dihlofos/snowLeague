const policyHref = '/docs/policy.pdf'

export default {
  site: {
    title: '«Снежная лига» — зимний спортивный фестиваль',
    description: 'Футбол, регби и волейбол на снегу, спортивные активности, встречи со звездами, музыка и подарки. Встречаемся в Лужниках 24 января.',
    keywords: [],
    ogImage: '/images/favicons/favicon.svg',
  },
  navigation: {
    navItems: [
      { label: 'О событии', link: '#about-event', active: true },
      { label: 'Карта', link: '#map' },
      { label: 'Зоны и активности', link: '#zones' },
      { label: 'Сцена', link: '#scene' },
      { label: 'Звёздные гости', link: '#guests' },
      { label: 'Организаторы', link: '#organizers' },
      { label: 'Вопросы и ответы', link: '#faq' },
      { label: 'Контакты', link: '#contact' },
    ],
    images: {
      burger: '/images/burger.svg',
      close: '/images/close.svg',
    },
  },
  footer: {
    contacts: [
      { label: 'По вопросам регистрации', email: 'ano@mossport.ru' },
      { label: 'Для СМИ', email: 'press@moscow.sport' },
    ],
    accreditation: {
      intro: 'Для аккредитации на событие отправьте письмо на электронный адрес со следующей информацией:',
      requirements: [
        'название СМИ и программы, планируемая дата выхода материала;',
        'ФИО корреспондента / всех участников съемочной группы с контактными телефонами.',
      ],
    },
    socials: [
      { label: 'Telegram', icon: '/images/icons/tg.svg', href: 'https://t.me/MoscowSportOfficial' },
      { label: 'ВКонтакте', icon: '/images/icons/vk.svg', href: 'https://vk.com/moscowsportofficial' },
      { label: 'Rutube', icon: '/images/icons/rutube.svg', href: 'https://rutube.ru/channel/24673075' },
      { label: 'MAX', icon: '/images/icons/max.svg', href: 'https://max.ru/MoscowSport' },
    ],
    docs: [
      { href: '/docs/reject_child.pdf', label: 'Согласие родителей на участие несовершеннолетнего' },
      { href: '/docs/reject.pdf', label: 'Согласие на участие и обработку персональных данных' },
      { href: policyHref, label: 'Политика конфиденциальности' },
    ],
  },
  ui: {
    languageSwitcher: 'Выбор языка',
    menu: 'Меню',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    cookieMessage: {
      beforeLink: 'Продолжая пользоваться сайтом, вы',
      linkText: 'соглашаетесь с условиями обработки',
      href: policyHref,
      afterLink: 'cookie-файлов. Это необходимо для качественной работы сайта. Если вы не согласны, установите специальные настройки в браузере.',
    },
    cookieAccept: 'Ок',
    sliderPrevious: 'Назад',
    sliderNext: 'Вперёд',
  },
}
