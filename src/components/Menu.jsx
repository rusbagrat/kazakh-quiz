import React from 'react';
import { THEMES_DATA } from '../data/themes';

function Menu({ onThemeSelect }) {
  return (
    <div>
      <div className="header">
        <h1>📚 Казахско-Русский Словарь</h1>
        <p>Выберите тему для прохождения теста</p>
      </div>
      <div className="menu">
        {Object.keys(THEMES_DATA).map(themeName => (
          <button
            key={themeName}
            className="theme-btn"
            onClick={() => onThemeSelect(themeName)}
          >
            {themeName}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Menu;