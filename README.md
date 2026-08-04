# HeadlessHydra

A zero-styled, accessible, and reusable headless combobox built with React and TypeScript. The project demonstrates how a single state management engine can power multiple completely different UI implementations while maintaining accessibility and keyboard navigation.

## ✨ Features

- Headless Combobox Architecture
- Sync & Async Data Sources
- Accessible (WAI-ARIA)
- Keyboard Navigation
- Debounced Async Search
- Race Condition Safe Async Requests
- Multi-Select Support
- Customizable UI Skins
- Reusable Hook API
- TypeScript Support

---

## 🖼️ Demo

### Standard Combobox
- Client-side search
- Instant filtering
- Keyboard navigation
- Single selection

### Async Search Combobox
- Server-simulated async search
- Debounced requests
- Loading states
- Race-condition protection

---

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- CSS3
- React Hooks

---

## 📂 Project Structure

```
src/
│
├── hooks/
│   ├── useCombobox.ts
│   └── reducer.ts
│
├── skins/
│   ├── MinimalSkin.tsx
│   └── CommandPaletteSkin.tsx
│
├── data/
│   └── mockDataSource.ts
│
├── styles/
│
├── types/
│   └── types.ts
│
├── App.tsx
└── main.tsx
```

---

## 🚀 Getting Started

Clone the repository

```bash
git clone https://github.com/your-username/headless-hydra.git
```

Go into the project

```bash
cd headless-hydra
```

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Build project

```bash
npm run build
```

---

## ⌨️ Keyboard Support

| Key | Action |
|------|--------|
| ↑ / ↓ | Navigate options |
| Enter | Select option |
| Escape | Close dropdown |
| Tab | Move focus |

---

## ♿ Accessibility

- WAI-ARIA compliant
- role="combobox"
- role="listbox"
- role="option"
- aria-expanded
- aria-selected
- aria-controls
- aria-activedescendant
- Keyboard accessible

---

## 📌 Core Concepts

- Headless Component Pattern
- Reducer-based State Management
- Async Data Fetching
- Debouncing
- Race Condition Handling
- Reusable Custom Hooks
- Controlled & Uncontrolled State
- Generic TypeScript APIs

---

## 🎯 Learning Objectives

This project demonstrates:

- Building reusable UI logic
- Designing accessible components
- Managing async state
- Creating reusable React hooks
- Separating logic from presentation

---

## 📄 License

This project is developed for learning purposes and frontend engineering practice.

---

## 👩‍💻 Author

**Fatima Mushtaq**
