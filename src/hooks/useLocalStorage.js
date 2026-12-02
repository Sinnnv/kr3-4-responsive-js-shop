import { useEffect, useState } from 'react';

/**
 * useLocalStorage — хук (фича 5): состояние компонента, которое
 * автоматически сохраняется в localStorage браузера.
 * Используется для корзины и выбранной темы.
 *
 * @param {string} key          — ключ в localStorage
 * @param {*}      initialValue — значение по умолчанию
 * @returns {[*, Function]} — [значение, функция изменения]
 */
export function useLocalStorage(key, initialValue) {
  // useState с функцией-инициализатором: читаем сохранённое значение один раз
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      // ?? — если ничего не сохранено, берём initialValue
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch (error) {
      console.warn('Не удалось прочитать localStorage:', error);
      return initialValue;
    }
  });

  // useEffect: при каждом изменении значения пишем его в localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn('Не удалось сохранить в localStorage:', error);
    }
  }, [key, value]);

  return [value, setValue];
}
