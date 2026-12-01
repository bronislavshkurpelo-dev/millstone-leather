const REVIEWS_STORAGE_KEY = 'millstone_reviews_v1';
const API_BASE = import.meta.env.VITE_API_URL || '';

export async function syncReviewsFromServer() {
  try {
    const res = await fetch(`${API_BASE}/api/reviews`, { headers: { Accept: 'application/json' } });
    if (!res.ok) return;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return;
    const data = await res.json();
    if (data && data.reviews && typeof data.reviews === 'object') {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(data.reviews));
    }
  } catch {}
}

const DEFAULT_REVIEWS = {
  1: [
    {
      id: 'r1-1',
      author: 'Алексей М.',
      city: 'Санкт-Петербург',
      date: '12 октября',
      rating: 5,
      text: 'Сел на TAG Heuer Carrera как родной! Красная строчка идеально попала в тон кнопки хронографа. За полгода носки кожа только благороднее стала.'
    },
    {
      id: 'r1-2',
      author: 'Дмитрий К.',
      city: 'Москва',
      date: '28 сентября',
      rating: 5,
      text: 'Оригинал стоил в 6 раз дороже и ждать 2 месяца. Виталий сшил за 4 дня под мою клипсу — качество шва и уреза просто космос.'
    }
  ],
  2: [
    {
      id: 'r2-1',
      author: 'Елена С.',
      city: 'Санкт-Петербург',
      date: '5 ноября',
      rating: 5,
      text: 'Брала тубус в подарок руководителю. Вживую смотрится невероятно статусно, толстая коньячная кожа держит форму идеально. Именинник в восторге!'
    },
    {
      id: 'r2-2',
      author: 'Игорь В.',
      city: 'Норильск',
      date: '19 октября',
      rating: 5,
      text: 'Заказываю у Виталия уже третью вещь. Мокрая формовка и клеймо Millstone выглядят как музейный экспонат.'
    }
  ],
  3: [
    {
      id: 'r3-1',
      author: 'Максим Р.',
      city: 'Казань',
      date: '2 ноября',
      rating: 5,
      text: 'Очень удобная городская сумка: влезает планшет, портмоне, ключи и документы. Зернистая кожа мягкая и не боится дождя.'
    },
    {
      id: 'r3-2',
      author: 'Сергей Л.',
      city: 'Санкт-Петербург',
      date: '14 октября',
      rating: 5,
      text: 'Ношу каждый день. Ремень мягкий, плечо не натирает, молния ходит плавно. Виталий перед отправкой прислал подробное видео.'
    }
  ],
  4: [
    {
      id: 'r4-1',
      author: 'Анна П.',
      city: 'Москва',
      date: '9 ноября',
      rating: 5,
      text: 'Кожа Alran — это любовь с первого прикосновения! Сочный цвет, аккуратное золотое тиснение инициалов, ровнейшие стежки.'
    },
    {
      id: 'r4-2',
      author: 'Ольга Д.',
      city: 'Екатеринбург',
      date: '22 октября',
      rating: 5,
      text: 'Компактный, но при этом купюры лежат ровно и все карты на месте. Упаковка и отношение мастера на 10 из 10.'
    }
  ],
  5: [
    {
      id: 'r5-1',
      author: 'Андрей Т.',
      city: 'Санкт-Петербург',
      date: '11 ноября',
      rating: 5,
      text: 'Отличный бифолд! Кнопка на хлястике держит намертво, кожа Pull-Up красиво играет оттенками на сгибах. Сделали с моей фамилией.'
    },
    {
      id: 'r5-2',
      author: 'Павел Н.',
      city: 'Красноярск',
      date: '30 октября',
      rating: 5,
      text: 'Покупал себе на замену старому фабричному кошельку. Разница колоссальная — ощущается настоящая вещь в руках.'
    }
  ],
  6: [
    {
      id: 'r6-1',
      author: 'Виктор Р.',
      city: 'Норильск',
      date: '1 ноября',
      rating: 5,
      text: 'Ремень из чепрака 4 мм — неубиваемый! Гравировка на пряжке чёткая, урез заполирован в зеркало. Отверстия сделали точно по моей мерке.'
    },
    {
      id: 'r6-2',
      author: 'Михаил Г.',
      city: 'Санкт-Петербург',
      date: '17 октября',
      rating: 5,
      text: 'Заказывал в подарок отцу. Пришёл СДЭКом за 2 дня, запах натуральной кожи невероятный. Рекомендую!'
    }
  ],
  7: [
    {
      id: 'r7-1',
      author: 'Евгений Б.',
      city: 'Тюмень',
      date: '7 ноября',
      rating: 5,
      text: 'Брутальный ремень под джинсы! Пряжка CAT тяжёлая, литая, полоса толстенная. Уверен, прослужит лет 15 минимум.'
    }
  ],
  8: [
    {
      id: 'r8-1',
      author: 'Константин О.',
      city: 'Москва',
      date: '3 ноября',
      rating: 5,
      text: 'Саквояж Gladstone — настоящий шедевр. В командировках все спрашивают, где покупал. Латунная рама и ручной шов выглядят монументально.'
    }
  ],
  9: [
    {
      id: 'r9-1',
      author: 'Мария К.',
      city: 'Санкт-Петербург',
      date: '10 ноября',
      rating: 5,
      text: 'Сумка Kelly 25 идеальной геометрии! Держит форму безупречно, фурнитура и замочек высшего качества. Спасибо Виталию за терпеливый подбор оттенка кожи!'
    }
  ],
  10: [
    {
      id: 'r10-1',
      author: 'Роман С.',
      city: 'Москва',
      date: '14 ноября',
      rating: 5,
      text: 'Ремешок из аллигатора на Franck Muller — ювелирная работа! Посадка в ушки без единого зазора, мягкая подкладка внутри.'
    }
  ],
  11: [
    {
      id: 'r11-1',
      author: 'Артём Л.',
      city: 'Санкт-Петербург',
      date: '18 ноября',
      rating: 5,
      text: 'Рюкзак потрясающий: цвет глубокий, молнии металлические, ноутбук 15" ложится идеально. Выглядит в разы дороже брендовых аналогов.'
    }
  ],
  12: [
    {
      id: 'r12-1',
      author: 'Эльвира Н.',
      city: 'Санкт-Петербург',
      date: '20 ноября',
      rating: 5,
      text: 'Заказывала именную обложку на паспорт с серебряным тиснением. Выполнено за 2 дня, кожа сафьяно очень приятная и практичная!'
    }
  ],
  13: [
    {
      id: 'r13-1',
      author: 'Михаил Р.',
      city: 'Норильск',
      date: '24 ноября',
      rating: 5,
      text: 'Чёрная кожа с синей прострочкой и синим урезом смотрится огненно. Тиснение глубокое, кнопка мягкая и надёжная.'
    }
  ],
  14: [
    {
      id: 'r14-1',
      author: 'Владимир К.',
      city: 'Санкт-Петербург',
      date: '27 ноября',
      rating: 5,
      text: 'Ключница-жилетка — просто находка! Ключи больше не рвут карманы, карабины крепкие, кожа мягкая и ароматная.'
    }
  ],
  15: [
    {
      id: 'r15-1',
      author: 'Александр Я.',
      city: 'Москва',
      date: '28 ноября',
      rating: 5,
      text: 'Заказывал тонкий коньячный бифолд с именным тиснением. Идеальный размер для кармана джинсов, все 6 карт сидят плотно.'
    }
  ],
  16: [
    {
      id: 'r16-1',
      author: 'Никита Д.',
      city: 'Санкт-Петербург',
      date: '29 ноября',
      rating: 5,
      text: 'Минималистичный картхолдер с V-вырезом — пользоваться одно удовольствие. Клеймо Millstone смотрится очень благородно.'
    }
  ],
  17: [
    {
      id: 'r17-1',
      author: 'Антон В.',
      city: 'Казань',
      date: '29 ноября',
      rating: 5,
      text: 'Кожаная вставка на пряжке в один тон с ремнём и моими инициалами — выглядит как премиальный бутик!'
    }
  ],
  18: [
    {
      id: 'r18-1',
      author: 'Алексей Б.',
      city: 'Санкт-Петербург',
      date: '30 ноября',
      rating: 5,
      text: 'Невероятная фактура винтажной кожи! Вживую оттенок ещё круче, чем на фото. Автомат держит намертво.'
    }
  ],
  19: [
    {
      id: 'r19-1',
      author: 'Иван С.',
      city: 'Норильск',
      date: '30 ноября',
      rating: 5,
      text: 'Ремень с глянцевой пряжкой-автоматом и моим тиснением получился шикарный. Спасибо Виталию за оперативную отправку СДЭКом!'
    }
  ],
  20: [
    {
      id: 'r20-1',
      author: 'Ольга М.',
      city: 'Москва',
      date: '1 декабря',
      rating: 5,
      text: 'Заказывала мужу на юбилей весь набор в одном коньячном цвете с его инициалами. Восторг полный — каждая деталь сделана с душой!'
    }
  ]
};

function getCustomReviewsMap() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getReviewsForProduct(productId) {
  const defaults = DEFAULT_REVIEWS[productId] || [
    {
      id: `def-${productId}`,
      author: 'Клиент Millstone',
      city: 'Санкт-Петербург',
      date: 'Недавно',
      rating: 5,
      text: 'Отличное качество кожи и ровный ручной шов. Виталий учёл все пожелания по размерам.'
    }
  ];
  const customMap = getCustomReviewsMap();
  const custom = customMap[productId] || [];
  return [...custom, ...defaults];
}

export function addReviewForProduct(productId, { author, city, rating, text }) {
  const customMap = getCustomReviewsMap();
  const newReview = {
    id: `user-${Date.now()}`,
    author: author.trim() || 'Покупатель',
    city: city.trim() || 'Россия',
    date: 'Сегодня',
    rating: Number(rating) || 5,
    text: text.trim()
  };
  const updatedList = [newReview, ...(customMap[productId] || [])];
  customMap[productId] = updatedList;
  try {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(customMap));
  } catch {}
  // Also persist to backend API when server/index.js is active
  fetch(`${API_BASE}/api/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, author: newReview.author, city: newReview.city, rating: newReview.rating, text: newReview.text })
  }).catch(() => {});
  return getReviewsForProduct(productId);
}

export function getReviewSummary(productId) {
  const list = getReviewsForProduct(productId);
  const count = list.length;
  const avg = count > 0
    ? (list.reduce((sum, r) => sum + (r.rating || 5), 0) / count).toFixed(1)
    : '5.0';
  return { count, avg };
}

export function formatReviewsWord(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} отзыв`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} отзыва`;
  return `${count} отзывов`;
}
