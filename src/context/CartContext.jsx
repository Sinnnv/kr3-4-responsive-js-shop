import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

/**
 * CartContext — корзина покупок (фича 5).
 *
 * Состояние корзины живёт здесь и доступно любой странице
 * через хук useCart(). Список сохраняется в localStorage,
 * поэтому после перезагрузки страницы корзина не пропадает.
 */

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // [{ id, name, price, image, quantity }] — снимок товара на момент добавления
  const [items, setItems] = useLocalStorage('shop-cart', []);

  /** Добавить товар в корзину (или увеличить количество на 1). */
  const addItem = (product) => {
    setItems((previous) => {
      const existing = previous.find((item) => item.id === product.id);
      if (existing) {
        // товар уже в корзине — увеличиваем количество
        return previous.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // нового товара кладём первый экземпляр
      return [
        ...previous,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1
        }
      ];
    });
  };

  /** Изменить количество: delta = +1 или -1. Минимум — 1 штука. */
  const changeQuantity = (id, delta) => {
    setItems((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  /** Удалить товар из корзины по id. */
  const removeItem = (id) => {
    setItems((previous) => previous.filter((item) => item.id !== id));
  };

  /** Очистить корзину целиком (после успешного заказа). */
  const clearCart = () => setItems([]);

  /** Проверка: лежит ли товар в корзине (для бейджа на кнопке). */
  const isInCart = (id) => items.some((item) => item.id === id);

  /** Общее количество штук — для счётчика в шапке. */
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  const value = { items, addItem, changeQuantity, removeItem, clearCart, isInCart, totalQuantity };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/** Хук для доступа к корзине из любого компонента. */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart должен вызываться внутри CartProvider');
  }
  return context;
}
