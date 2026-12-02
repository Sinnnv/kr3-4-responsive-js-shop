import { useMemo, useState } from 'react';
import products, { CATEGORIES } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';

/**
 * CatalogPage — каталог (фичи 1–4: фильтры, цена, поиск, сортировка).
 *
 * Все фильтры собраны в один useMemo: пересчёт происходит только
 * когда меняются зависимости, а не на каждый рендер.
 */
export default function CatalogPage() {
  document.title = 'Каталог — ShopProject';

  const { addItem, isInCart } = useCart();

  // --- фича 1: выбранные категории (массив строк) ---
  const [selectedCategories, setSelectedCategories] = useState([]);
  // --- фича 2: диапазон цены (строки из input, приводим к числу) ---
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  // --- фича 3: поисковый запрос ---
  const [searchQuery, setSearchQuery] = useState('');
  // --- фича 4: вариант сортировки ---
  const [sortOption, setSortOption] = useState('default');

  /** Переключить категорию в списке фильтров. */
  const toggleCategory = (category) => {
    setSelectedCategories((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category) // убрали галочку
        : [...previous, category]                      // поставили галочку
    );
  };

  /** Сброс всех фильтров одной кнопкой. */
  const resetFilters = () => {
    setSelectedCategories([]);
    setPriceFrom('');
    setPriceTo('');
    setSearchQuery('');
    setSortOption('default');
  };

  // Основной расчёт списка товаров: фильтрация + сортировка
  const visibleProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const minPrice = priceFrom === '' ? 0 : Number(priceFrom);
    const maxPrice = priceTo === '' ? Infinity : Number(priceTo);

    const filtered = products.filter((product) => {
      // пустой список категорий = «все категории»
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(product.category);
      // операторы сравнения: цена попадает в диапазон
      const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
      // поиск без учёта регистра
      const matchesSearch = query === '' || product.name.toLowerCase().includes(query);
      // логическое И: товар должен пройти все три условия
      return matchesCategory && matchesPrice && matchesSearch;
    });

    switch (sortOption) {
      case 'price-asc':
        return [...filtered].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...filtered].sort((a, b) => b.price - a.price);
      case 'rating-desc':
        return [...filtered].sort((a, b) => b.rating - a.rating);
      default:
        return filtered; // исходный порядок каталога
    }
  }, [selectedCategories, priceFrom, priceTo, searchQuery, sortOption]);

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="section-label">// каталог товаров</p>
          <h1 className="page-hero__title">Каталог</h1>
          <p className="page-hero__text">
            Фильтруйте по категориям и цене, ищите по названию и сортируйте
            список — всё пересчитывается мгновенно.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container catalog-layout">

          {/* ======== Панель фильтров ======== */}
          <aside className="filters" aria-label="Фильтры каталога">
            <h2 className="filters__title">// фильтры</h2>

            <fieldset className="filters__group">
              <legend className="filters__legend">Категория</legend>
              {CATEGORIES.map((category) => (
                <label className="filters__option" key={category}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => toggleCategory(category)}
                  />
                  {category}
                </label>
              ))}
            </fieldset>

            <fieldset className="filters__group">
              <legend className="filters__legend">Цена, руб.</legend>
              <div className="filters__price-row">
                <input
                  className="form__input"
                  type="number"
                  min="0"
                  placeholder="от"
                  aria-label="Цена от"
                  value={priceFrom}
                  onChange={(event) => setPriceFrom(event.target.value)}
                />
                <input
                  className="form__input"
                  type="number"
                  min="0"
                  placeholder="до"
                  aria-label="Цена до"
                  value={priceTo}
                  onChange={(event) => setPriceTo(event.target.value)}
                />
              </div>
            </fieldset>

            <button className="button button--ghost filters__reset" type="button" onClick={resetFilters}>
              Сбросить фильтры
            </button>
          </aside>

          {/* ======== Список товаров ======== */}
          <div className="catalog-content">
            <div className="catalog-toolbar">
              <input
                className="form__input catalog-search"
                type="search"
                placeholder="Поиск по названию…"
                aria-label="Поиск товаров по названию"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <label className="catalog-sort">
                <span className="catalog-sort__label">Сортировка:</span>
                <select
                  className="form__input"
                  value={sortOption}
                  onChange={(event) => setSortOption(event.target.value)}
                >
                  <option value="default">по умолчанию</option>
                  <option value="price-asc">цена: сначала дешевле</option>
                  <option value="price-desc">цена: сначала дороже</option>
                  <option value="rating-desc">рейтинг: высокий первым</option>
                </select>
              </label>
            </div>

            <p className="catalog-count" role="status">
              Найдено товаров: {visibleProducts.length} из {products.length}
            </p>

            {visibleProducts.length === 0 ? (
              <div className="catalog-empty">
                <p className="catalog-empty__title">$ grep — пусто</p>
                <p className="catalog-empty__text">
                  По вашему запросу ничего не найдено. Попробуйте сбросить фильтры
                  или изменить слово для поиска.
                </p>
                <button className="button button--primary" type="button" onClick={resetFilters}>
                  Сбросить фильтры
                </button>
              </div>
            ) : (
              <div className="products-grid">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addItem}
                    isAdded={isInCart(product.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
