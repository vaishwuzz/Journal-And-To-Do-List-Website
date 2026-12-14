# My Haven 🌸

A cozy journal + to-do list, in pastel purple and green.

## Tech stack

- **React 18** for the UI, built and served with **Vite 5**.
- **Plain CSS** (custom properties, glassmorphism, CSS animations) for the Y2K pastel theme and responsive layout. No UI library.
- **Browser localStorage** for saving journal entries, buckets and tasks. No backend or database.

## Run it

```bash
npm install
npm run dev      # opens http://localhost:5173
```

`npm run build` makes a production build in `dist/`.

## Project structure

```
├── index.html              # HTML shell (fonts, favicon)
├── public/favicon.svg
├── src/
│   ├── main.jsx            # React entry point (runs data migration first)
│   ├── App.jsx             # Layout + switches between sections
│   ├── components/
│   │   ├── Background.jsx  # Y2K orbs, holo rings, grid floor, sparkles
│   │   ├── Sidebar.jsx     # Left sidebar that expands on hover
│   │   ├── MoodPicker.jsx
│   │   ├── JournalEntry.jsx  # One entry, with edit mode
│   │   ├── BucketForm.jsx    # Create / customise a bucket
│   │   └── BucketView.jsx    # Tasks inside one bucket
│   ├── pages/
│   │   ├── Journal.jsx     # Write and edit entries
│   │   └── Todo.jsx        # Bucket grid; click one to open it
│   ├── hooks/useLocalStorage.js  # Saves data in the browser
│   ├── lib/
│   │   ├── buckets.js      # Bucket colours and icons
│   │   └── migrate.js      # Moves old tasks into a "General" bucket
│   └── styles/global.css   # All styles + theme colours
└── vite.config.js
```

Data is stored in your browser's localStorage, so it stays after a reload
but is per-browser.
