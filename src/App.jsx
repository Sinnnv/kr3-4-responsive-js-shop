import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import BackToTop from './components/BackToTop.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import CartPage from './pages/CartPage.jsx';
import ContactsPage from './pages/ContactsPage.jsx';
import FaqPage from './pages/FaqPage.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';

/**
 * App — корневой компонент.
 *
 * Держит тему (фича 7) и собирает каркас: шапка → страницы → подвал.
 * ScrollToTop прокручивает окно наверх при смене страницы,
 * BackToTop — кнопка «наверх» при прокрутке.
 */
export default function App() {
  // тема хранится в localStorage: 'dark' (по умолчанию) или 'light'
  const [theme, setTheme] = useLocalStorage('shop-theme', 'dark');

  // при смене темы меняем атрибут на <html> — CSS-переменные подхватываются сами
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((previous) => (previous === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="site">
      <ScrollToTop />
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/faq" element={<FaqPage />} />
        {/* несуществующий адрес — заглушка 404 */}
        <Route path="*" element={
          <main className="section">
            <div className="container not-found">
              <h1 className="section-title">$ 404 — page not found</h1>
              <p className="section-text">Такой страницы нет. Вернитесь на главную или в каталог.</p>
              <a className="btn btn--primary" href="#/">На главную</a>
            </div>
          </main>
        } />
      </Routes>

      <Footer />
      <BackToTop />
    </div>
  );
}
