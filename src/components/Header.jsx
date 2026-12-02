import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

/**
 * Header — шапка сайта (стиль MLPath).
 *
 * Фичи, которые здесь живут:
 *   - фича 7: переключатель тёмной/светлой темы;
 *   - фича 9: мобильное бургер-меню;
 *   - счётчик корзины из CartContext.
 *
 * ARIA: aria-expanded и aria-controls на бургере — он управляет
 * раскрывающимся меню; NavLink сам выставляет aria-current="page".
 *
 * @param {{theme: string, onToggleTheme: Function}} props
 */
export default function Header({ theme, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalQuantity } = useCart();

  // классы активной ссылки даёт NavLink через функцию isActive
  const navLinkClass = ({ isActive }) =>
    'main-nav__link' + (isActive ? ' main-nav__link--active' : '');

  return (
    <header className="site-header">
      <div className="container site-header__inner">

        {/* Логотип в стиле терминала */}
        <Link to="/" className="logo">
          <span className="logo__icon" aria-hidden="true">SP&gt;_</span>
          <span className="logo__text">Shop<em>Project</em></span>
        </Link>

        {/* Основная навигация (десктоп) */}
        <nav className="main-nav" aria-label="Основная навигация">
          <ul className="main-nav__list">
            <li><NavLink to="/" end className={navLinkClass}>Главная</NavLink></li>
            <li><NavLink to="/catalog" className={navLinkClass}>Каталог</NavLink></li>
            <li><NavLink to="/faq" className={navLinkClass}>FAQ</NavLink></li>
            <li><NavLink to="/contacts" className={navLinkClass}>Контакты</NavLink></li>
          </ul>
        </nav>

        {/* Кнопки-иконки: тема и корзина */}
        <div className="site-header__tools">
          <button
            className="icon-button"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
          >
            {theme === 'dark' ? '☾' : '☀'}
          </button>

          <Link to="/cart" className="cart-link">
            <span aria-hidden="true">▦</span>
            корзина
            {/* Счётчик товаров; aria-live не нужен — ссылка и так озвучивается целиком */}
            <span className="cart-link__count">{totalQuantity}</span>
          </Link>

          {/* Бургер виден только на мобильных */}
          <button
            className={'burger' + (isMenuOpen ? ' burger--open' : '')}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="burger__line"></span>
            <span className="burger__line"></span>
            <span className="burger__line"></span>
          </button>
        </div>
      </div>

      {/* Мобильное меню (фича 9) */}
      <nav
        id="mobile-nav"
        className={'mobile-nav' + (isMenuOpen ? ' mobile-nav--open' : '')}
        aria-label="Мобильная навигация"
      >
        <ul className="mobile-nav__list">
          <li><NavLink to="/" end onClick={() => setIsMenuOpen(false)}>Главная</NavLink></li>
          <li><NavLink to="/catalog" onClick={() => setIsMenuOpen(false)}>Каталог</NavLink></li>
          <li><NavLink to="/faq" onClick={() => setIsMenuOpen(false)}>FAQ</NavLink></li>
          <li><NavLink to="/contacts" onClick={() => setIsMenuOpen(false)}>Контакты</NavLink></li>
          <li><NavLink to="/cart" onClick={() => setIsMenuOpen(false)}>Корзина ({totalQuantity})</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}
