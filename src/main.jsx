// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App.jsx';

import './styles/global.css';


const rootElement = document.getElementById('root');
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    {/* 
      Обратите внимание: провайдеры (BookingProvider) и роутер (BrowserRouter) 
      мы обернули внутри файла App.jsx. 
      Это сделано для того, чтобы main.jsx оставался максимально чистым 
      и отвечал только за "запуск двигателя".
    */}
    <App />
  </React.StrictMode>
);