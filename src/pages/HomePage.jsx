import { Link } from 'react-router-dom';
import products from '../data/products.js';
import reviews from '../data/reviews.js';
import ProductCard from '../components/ProductCard.jsx';
import StarRating from '../components/StarRating.jsx';
import { useCart } from '../context/CartContext.jsx';

/**
 * HomePage — главная страница.
 * Структура повторяет index.html исходного сайта:
 * hero → популярные товары → преимущества → отзывы → переход в каталог.
 */
export default function HomePage() {
  // заголовок вкладки браузера меняется под страницу (useEffect не нужен —
  // страница монтируется заново при каждом переходе, поэтому ставим напрямую)
  document.title = 'ShopProject — учебный магазин на React';

  const { addItem, isInCart } = useCart();

  // «популярные» = хит, новинка и выбор покупателей
  const popular = products.filter(
    (product) => product.isFeatured || product.isNew || product.isBestseller
  );

  return (
    <main>
      {/* ======== Главный экран с терминалом ======== */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="hero__badge">// учебный магазин на react</p>
            <h1 className="hero__title">Магазин, который<br />
              <span className="hero__title-accent">собран на компонентах</span>
            </h1>
            <p className="hero__text">
              ShopProject — переписанный на React учебный магазин: каталог
              с фильтрами и поиском, корзина с промокодом, формы с валидацией
              и тёмная тема. Стиль — от проекта MLPath.
            </p>
            <div className="hero__actions">
              <Link to="/catalog" className="btn btn--primary">Открыть каталог</Link>
              <Link to="/faq" className="btn btn--ghost">Как это работает</Link>
            </div>
            <ul className="hero__facts">
              <li className="hero__fact">
                <strong className="hero__fact-value">6 товаров</strong>
                <span className="hero__fact-label">в 4 категориях</span>
              </li>
              <li className="hero__fact">
                <strong className="hero__fact-value">до 20%</strong>
                <span className="hero__fact-label">скидки на товары</span>
              </li>
              <li className="hero__fact">
                <strong className="hero__fact-value">SHOP10</strong>
                <span className="hero__fact-label">промокод −10%</span>
              </li>
            </ul>
          </div>

          {/* Декоративный терминал — скрыт от скринридеров, это картинка-настроение */}
          <div className="terminal" aria-hidden="true">
            <div className="terminal__header">
              <span className="terminal__dot"></span>
              <span className="terminal__dot"></span>
              <span className="terminal__dot"></span>
              <span className="terminal__title">shop — zsh — 80×24</span>
            </div>
            <pre className="terminal__body">{'$ npm run shop\n' +
              'starting catalog… done\n' +
              '› products: 6 items loaded\n' +
              '› cart: 0 items, promo ready\n' +
              '› theme: dark [switchable]\n' +
              '$ add_to_cart headphones_1\n' +
              '✓ added, total 1 000 руб.'}</pre>
          </div>
        </div>
      </section>

      {/* ======== Популярные товары ======== */}
      <section className="section" id="popular">
        <div className="container">
          <p className="section-label">// популярное</p>
          <h2 className="section-title">Хиты, новинки и выбор покупателей</h2>
          <p className="section-text">
            Три карточки из каталога: они собираются из тех же данных,
            что и весь магазин.
          </p>

          <div className="products-grid">
            {popular.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addItem}
                isAdded={isInCart(product.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ======== Преимущества ======== */}
      <section className="section" id="advantages">
        <div className="container">
          <p className="section-label">// преимущества</p>
          <h2 className="section-title">Что появилось после переезда на React</h2>
          <p className="section-text">
            Исходный сайт был на чистом HTML и CSS. React добавил состояние,
            компоненты и живую логику.
          </p>

          <div className="advantages-grid">
            <article className="advantage-card">
              <span className="advantage-card__icon" aria-hidden="true">&gt;_</span>
              <h3 className="advantage-card__title">Живой каталог</h3>
              <p className="advantage-card__text">
                Фильтры по категориям и цене, поиск и сортировка работают
                мгновенно — без перезагрузки страницы.
              </p>
            </article>
            <article className="advantage-card">
              <span className="advantage-card__icon" aria-hidden="true">{ } </span>
              <h3 className="advantage-card__title">Корзина с памятью</h3>
              <p className="advantage-card__text">
                Хук useLocalStorage сохраняет корзину и тему между визитами.
              </p>
            </article>
            <article className="advantage-card">
              <span className="advantage-card__icon" aria-hidden="true">/* */</span>
              <h3 className="advantage-card__title">Компоненты вместо копипасты</h3>
              <p className="advantage-card__text">
                Одна карточка товара переиспользуется на главной, в каталоге
                и на странице товара.
              </p>
            </article>
            <article className="advantage-card">
              <span className="advantage-card__icon" aria-hidden="true">[ ✓ ]</span>
              <h3 className="advantage-card__title">Доступность и адаптив</h3>
              <p className="advantage-card__text">
                Семантические теги, точечные ARIA-атрибуты, srcset для картинок
                и формы, которые не ломаются на телефоне.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ======== Отзывы ======== */}
      <section className="section" id="reviews">
        <div className="container">
          <p className="section-label">// отзывы</p>
          <h2 className="section-title">Что говорят покупатели</h2>

          <div className="reviews-grid">
            {reviews.map((review) => (
              <article className="review-card" key={review.id}>
                <div className="review-card__header">
                  <img
                    className="review-card__avatar"
                    src={review.avatar}
                    alt={'Аватар автора отзыва — ' + review.author}
                    width="80"
                    height="80"
                    loading="lazy"
                  />
                  <div>
                    <p className="review-card__author">{review.author}</p>
                    <StarRating rating={review.rating} />
                  </div>
                </div>
                <p className="review-card__text">{review.text}</p>
                <p className="review-card__date">{review.date}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ======== Призыв к действию ======== */}
      <section className="cta">
        <div className="container">
          <div className="cta__box">
            <p className="cta__label">// промокод: SHOP10</p>
            <h2 className="cta__title">Соберите корзину — скидка 10% применится сама</h2>
            <p className="cta__text">
              Введите код в корзине и выберите доставку: самовывоз бесплатный,
              курьер — 300 руб.
            </p>
            <div className="cta__actions">
              <Link to="/catalog" className="btn btn--primary">В каталог</Link>
              <Link to="/contacts" className="btn btn--ghost">Задать вопрос</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
