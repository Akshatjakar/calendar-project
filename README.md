# 🗓 Wall Calendar — Interactive Component

A polished, production-grade wall calendar built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Zustand**.

---

## ✨ Features

### Core Requirements
- **Wall Calendar Aesthetic** — Coil/spiral binding bar, full-bleed hero photography, DM Serif Display month titles, and a clean grid that mirrors a physical calendar
- **Day Range Selector** — Click a start date, hover to preview the highlighted range, click an end date to confirm. Visual states for: start, in-range (soft wash), end, and today
- **Notes Section** — Lined paper textarea, persists per month via `localStorage`, updates in real time with the selected date range label and day count
- **Fully Responsive** — Side-by-side panel layout on desktop (`md:`), gracefully stacks vertically on mobile

### Extra Features
- **5 Color Themes** — Sky, Coral, Teal, Amber, Plum; switches accent colors live across all UI elements
- **Framer Motion Animations** — Hero image slides in/out on month navigation, grid fades in/out on month change, month badge fades up
- **Holiday Markers** — Indian public holidays marked with a red dot and tooltip
- **Today Indicator** — Colored dot under today's date in the current month
- **Persistent State** — Theme preference and all notes survive page refresh via Zustand `persist` middleware (localStorage)
- **Accessible** — ARIA labels on all interactive elements, keyboard navigable

---

## 🏗 Architecture Decisions

| Decision | Rationale |
|---|---|
| **Next.js 14 App Router** | Modern file-based routing, server components by default, optimal font loading via `next/font` |
| **Zustand + persist** | Lightweight global state without boilerplate; `partialize` keeps only theme & notes in storage, resets navigation per session |
| **Framer Motion** | `AnimatePresence` + directional slide makes month transitions feel tactile; `whileTap` on day cells adds polish |
| **Tailwind CSS** | Utility-first keeps styles co-located with components; no CSS module naming overhead |
| **`buildCalendarDays` utility** | Pure function — takes year/month/selections, returns a flat array of `CalendarDay` objects. Easy to unit test, zero side effects |
| **Monday-first grid** | Standard for Indian/European calendars; achieved by remapping Sunday (0) to index 6 |
| **Unsplash photos** | Royalty-free, high quality, keyed by month index — easy to swap for a CMS or upload flow |

---

## 🚀 Running Locally

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/wall-calendar.git
cd wall-calendar

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

**Requirements:** Node.js 18+

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## 🌐 Deploy to Vercel

```bash
npx vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments on every push.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout, font loading
│   ├── page.tsx          # Home page
│   └── globals.css       # Tailwind base + global styles
├── components/
│   └── Calendar/
│       ├── WallCalendar.tsx   # Root orchestrator component
│       ├── SpiralBar.tsx      # Decorative coil binding
│       ├── HeroImage.tsx      # Animated monthly photo + nav
│       ├── ThemeBar.tsx       # Color theme switcher
│       ├── CalendarGrid.tsx   # Day grid with range logic
│       ├── NotesPanel.tsx     # Notes textarea + range label
│       └── index.ts           # Barrel export
├── hooks/
│   └── useCalendarStore.ts    # Zustand store (state + actions)
├── utils/
│   ├── calendar.ts            # Pure calendar helpers
│   └── constants.ts           # Months, themes, photos, holidays
└── types/
    └── index.ts               # Shared TypeScript types
```

---

## 🔮 What I'd Add Next

- **Custom image upload** — drag-and-drop to replace the monthly hero photo, stored as a base64 data URL
- **Per-day notes** — click a single day to attach a note; render a dot indicator on days with notes
- **Export to PDF** — use `@react-pdf/renderer` to print the month view
- **Keyboard shortcuts** — arrow keys to navigate months, Escape to clear selection
- **i18n** — locale-aware first day of week and holiday sets
# calendar-project
