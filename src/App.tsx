
import React from 'react';
import { MinimalSkin } from './skins/MinimalSkin';
import { CommandPaletteSkin } from './skins/CommandPaletteSkin';
import { MOCK_BOOKS } from './data/mockDataSource';

import './styles/App.css';
import './styles/MinimalSkin.css';
import './styles/CommandPaletteSkin.css';

export const App: React.FC = () => {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>HeadlessHydra</h1>
        <p>A Zero-Styled, Accessible & Extensible Combobox Engine</p>
      </header>

      <main className="app-grid">
        <section className="skin-section">
          <h2>Standard Combobox</h2>
          <p className="skin-desc">Fast client-side search with accessible keyboard navigation.</p>
          <MinimalSkin options={MOCK_BOOKS} />
        </section>

        <section className="skin-section">
          <h2>Async Book Command Palette</h2>
          <p className="skin-desc">Debounced async search with race-condition safe fetching.</p>
          <CommandPaletteSkin />
        </section>
      </main>
    </div>
  );
};

export default App;