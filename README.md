# Invoices Front

A React + Vite SPA that talks to the Go backend at `/api`.

## Stack
- React + React Router
- Vite
- TypeScript
- Tailwind CSS + DaisyUI
- Axios

## Setup
Add these dependencies to your existing `package.json`:

```sh
npm i react react-dom react-router-dom axios
npm i -D vite typescript @types/react @types/react-dom tailwindcss postcss autoprefixer daisyui @vitejs/plugin-react
```

Initialize Tailwind (optional helper):
```sh
npx tailwindcss init -p
```

## Dev
```sh
npm run dev
```

## Notes
- Vite dev server proxies `/api` to `http://localhost:8080` via `vite.config.ts`.
- Environment config example: `.env.example`.
- This repo was scaffolded without modifying `package.json` to respect constraints.
