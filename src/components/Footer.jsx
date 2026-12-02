import { Link } from 'react-router-dom';

/**
 * Footer — подвал сайта в стиле MLPath:
 * колонка «навигация», колонка «покупателю» и терминальная подпись.
 */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">

        <div className="site-footer__about">
          <Link to="/" className="logo">
            <span className="logo__icon" aria-hidden="true">SP&gt;_</span>
            <span className="logo__text">Shop<em>Project</em></span>
          </Link>
          <p className="site-footer__tagline">$ add to cart &amp; enjoy</p>
          <p className="site-footer__text">
            Учебный интернет-магазин на React: каталог с фильтрами,
            корзина с промокодом и формы с валидацией.
          </p>
        </div>

        <nav className="site-footer__column" aria-label="Навигация в подвале">
          <h2 className="site-footer__heading">// навигация</h2>
          <ul className="site-footer__list">
            <li><Link to="/">Главная</Link></li>
            <li><Link to="/catalog">Каталог</Link></li>
            <li><Link to="/cart">Корзина</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contacts">Контакты</Link></li>
          </ul>
        </nav>

        <div className="site-footer__column">
          <h2 className="site-footer__heading">// покупателю</h2>
          <ul className="site-footer__list">
            <li>Промокод SHOP10 — скидка 10%</li>
            <li>Самовывоз — бесплатно</li>
            <li>Курьер по Москве — 300 руб.</li>
            <li>Возврат в течение 14 дней</li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>© 2026 ShopProject. Все права защищены.</p>
        <p className="site-footer__echo">$ echo "Фронтенд и бэкенд разработка"</p>
      </div>
    </footer>
  );
}
