# Operations Dashboard (Frontend)

A production-style internal operations dashboard built with React and TypeScript.  
The project focuses on clean frontend architecture, predictable state management, and realistic workflows commonly found in enterprise environments.

---

## ✨ Features

- Dashboard overview with operational KPIs
- Records table with status and priority indicators
- Controlled record lifecycle (open → in progress → resolved)
- Create new records via modal
- Centralized state management with Zustand
- Clean separation between UI, state, and data layers

---

## 🧱 Architecture Overview

The application follows a strict, predictable data flow:


- **UI Components**  
  Responsible only for rendering and user interaction.

- **Store (Zustand)**  
  Manages global state, loading flags, and mutations.

- **Service Layer**  
  Abstracts data access (currently mocked, easily replaceable with real APIs).

This separation keeps the codebase maintainable and scalable.

---

## 🛠️ Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Zustand (state management)
- React Router

---

## 📁 Project Structure

src/
├── app/ # App shell & routing
├── components/ # Reusable UI & layout components
├── pages/ # Route-level pages
├── services/ # Data access layer
├── store/ # Global state (Zustand)
├── types/ # TypeScript contracts
└── styles/ # Global styles


---

## 🚀 Getting Started

```bash
npm install
npm run dev
