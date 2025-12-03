import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
// Домашняя работа
// перевести все на тайп скрипт
// при клике правой кнопкой на аватарку промт для изменения имени
// лкм по followers +1    пкм -1
// -//- following
// нельзя выйти в отрицательную область