import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { runShopLogicDemo } from './utils/console-demo.js';
import './styles/global.css';

/**
 * main.jsx — точка входа приложения.
 *
 * HashRouter вместо BrowserRouter: сборка работает на GitHub Pages
 * без серверных настроек — адреса вида /#/catalog открываются всегда.
 */

// Вывод результатов функций в консоль (задание) — откройте DevTools (F12)
runShopLogicDemo();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </HashRouter>
  </React.StrictMode>
);
