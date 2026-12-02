/**
 * Данные каталога магазина.
 *
 * Здесь показаны все типы данных из задания:
 *   string  — name, category, description (строки);
 *   number  — id, price, oldPrice, quantity, rating (числа);
 *   boolean — isAvailable, isFeatured, isNew, isBestseller (логические значения);
 *   object  — каждый товар — объект, а specs — вложенный объект.
 */

const products = [
  {
    // ---- Товар 1: наушники (фото из исходного репозитория) ----
    id: 1,                                        // number
    name: 'Беспроводные наушники SoundWave',      // string
    category: 'Электроника',                      // string
    price: 1000,                                  // number — текущая цена
    oldPrice: 1200,                               // number — цена до скидки
    quantity: 12,                                 // number — остаток на складе
    rating: 4.8,                                  // number — оценка покупателей
    isAvailable: true,                            // boolean
    isFeatured: true,                             // boolean — бейдж «Хит»
    isNew: false,                                 // boolean
    isBestseller: false,                          // boolean
    image: './images/product-1.jpg',              // string — путь к фото
    imageLarge: './images/product-1-large.jpg',   // string — фото для ретины
    description:
      'Полноразмерные беспроводные наушники с активным шумоподавлением и ' +
      'мягкими амбушюрами. Держат заряд до 20 часов и подключаются по ' +
      'Bluetooth 5.2 за пару секунд.',
    features: [
      'Активное шумоподавление и режим прозрачности',
      'До 20 часов работы без подзарядки',
      'Быстрая зарядка: 10 минут — 4 часа музыки'
    ],
    specs: {                                      // object — характеристики
      'Производитель': 'SoundWave',
      'Модель': 'SW-100',
      'Время работы': '20 часов',
      'Bluetooth': '5.2',
      'Гарантия': '12 месяцев'
    }
  },

  {
    // ---- Товар 2: умные часы ----
    id: 2,
    name: 'Умные часы Pulse S2',
    category: 'Аксессуары',
    price: 1500,
    oldPrice: 0,
    quantity: 8,
    rating: 4.5,
    isAvailable: true,
    isFeatured: false,
    isNew: true,
    isBestseller: false,
    image: './images/product-2.jpg',
    imageLarge: './images/product-2-large.jpg',
    description:
      'Умные часы с пульсометром и шагомером: считают калории, присылают ' +
      'уведомления со смартфона и держат заряд до 7 дней.',
    features: [
      'Пульсометр, шагомер и счётчик калорий',
      'Уведомления о звонках и сообщениях',
      'До 7 дней работы от одного заряда'
    ],
    specs: {
      'Производитель': 'Pulse',
      'Модель': 'S2',
      'Диагональ экрана': '1.4 дюйма',
      'Время работы': '7 дней',
      'Гарантия': '6 месяцев'
    }
  },

  {
    // ---- Товар 3: портативная колонка (скидка 20%) ----
    id: 3,
    name: 'Портативная колонка BassCube Go',
    category: 'Для дома',
    price: 2000,
    oldPrice: 2500,
    quantity: 5,
    rating: 4.7,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    isBestseller: false,
    image: './images/product-3.jpg',
    imageLarge: './images/product-3-large.jpg',
    description:
      'Компактная колонка с мощным басом и защитой от брызг. Берите её на ' +
      'кухню, в ванную или на пикник — музыка играет до 12 часов.',
    features: [
      'Мощный бас и громкость 20 Вт',
      'Защита от брызг (IPX5)',
      'До 12 часов работы от аккумулятора'
    ],
    specs: {
      'Производитель': 'BassCube',
      'Модель': 'Go',
      'Мощность': '20 Вт',
      'Защита': 'IPX5',
      'Гарантия': '12 месяцев'
    }
  },

  {
    // ---- Товар 4: механическая клавиатура ----
    id: 4,
    name: 'Механическая клавиатура TypeMaster Pro',
    category: 'Электроника',
    price: 700,
    oldPrice: 0,
    quantity: 20,
    rating: 4.3,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    isBestseller: false,
    image: './images/product-4.jpg',
    imageLarge: './images/product-4-large.jpg',
    description:
      'Механическая клавиатура с синими переключателями и подсветкой. ' +
      'Съёмный кабель и разряд батареи на 40 часов — для дома и офиса.',
    features: [
      'Синие механические переключатели',
      'RGB-подсветка клавиш',
      'Съёмный USB-C кабель в комплекте'
    ],
    specs: {
      'Производитель': 'TypeMaster',
      'Модель': 'Pro 87',
      'Форм-фактор': 'TKL (87 клавиш)',
      'Переключатели': 'Blue',
      'Гарантия': '12 месяцев'
    }
  },

  {
    // ---- Товар 5: квадрокоптер ----
    id: 5,
    name: 'Квадрокоптер SkyDrone Mini',
    category: 'Подарки',
    price: 1800,
    oldPrice: 0,
    quantity: 3,
    rating: 4.9,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    isBestseller: true,
    image: './images/product-5.jpg',
    imageLarge: './images/product-5-large.jpg',
    description:
      'Компактный дрон с камерой 4K и режимом удержания высоты. Складной ' +
      'корпус помещается в карман, управляется с телефона одной рукой.',
    features: [
      'Камера 4K со стабилизацией',
      'Режим удержания высоты для новичков',
      'Складной корпус весом 240 грамм'
    ],
    specs: {
      'Производитель': 'SkyDrone',
      'Модель': 'Mini',
      'Камера': '4K',
      'Время полёта': '25 минут',
      'Гарантия': '3 месяца'
    }
  },

  {
    // ---- Товар 6: VR-очки (нет в наличии) ----
    id: 6,
    name: 'VR-очки VisionAir',
    category: 'Электроника',
    price: 3000,
    oldPrice: 0,
    quantity: 0,                                  // 0 штук → статус «Нет в наличии»
    rating: 4.1,
    isAvailable: false,                           // boolean — кнопка заказа неактивна
    isFeatured: false,
    isNew: false,
    isBestseller: false,
    image: './images/product-6.jpg',
    imageLarge: './images/product-6-large.jpg',
    description:
      'Очки виртуальной реальности с широкоугольными линзами и обновлённой ' +
      'версией шлема. Новая партия появится в каталоге скоро.',
    features: [
      'Обзор 110 градусов',
      'Совместима с Android и iOS',
      'Регулировка линз под зрение'
    ],
    specs: {
      'Производитель': 'VisionAir',
      'Модель': 'X2',
      'Обзор': '110 градусов',
      'Совместимость': 'Android, iOS',
      'Гарантия': 'нет'
    }
  }
];

/** Список категорий строится из массива товаров, а не пишется руками. */
export const CATEGORIES = [...new Set(products.map((product) => product.category))];

export default products;
