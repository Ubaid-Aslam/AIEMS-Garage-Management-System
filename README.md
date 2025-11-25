# Garage Flow Pro

Garage Flow Pro is a modern garage management dashboard that helps workshops track job cards, customers, vehicles, mechanics, spare parts, purchasing, billing, and warranty claims in one place. The UI is built with React, TypeScript, Tailwind CSS, and shadcn/ui on top of Vite for fast local development.

## Tech Stack

- React 18 + TypeScript
- Vite 7 for tooling and local dev server
- Tailwind CSS with shadcn/ui components
- React Router for client-side routing
- TanStack Query (React Query) scaffolding for future data fetching

## Getting Started

1. **Install dependencies**
   ```sh
   npm install
   ```
2. **Start the dev server**
   ```sh
   npm run dev
   ```
   The app is served at `http://localhost:5173` by default.
3. **Build for production**
   ```sh
   npm run build
   ```
4. **Preview the production build**
   ```sh
   npm run preview
   ```

## Project Structure

```
src/
  components/     // Shared UI components (layout, sidebar, cards, etc.)
  pages/          // Route-level pages (Dashboard, Customers, JobCards, etc.)
  lib/            // Utilities such as className helpers
public/           // Static assets and favicons served as-is
```

Key routes are defined in `src/App.tsx`. Each page currently uses mock data arrays that can be replaced with API calls using React Query.

## Development Notes

- Tailwind configuration lives in `tailwind.config.ts`.
- ESLint and TypeScript configs are included; run `npm run lint` to check code quality.
- Environment variables can be added via `.env` files per Vite’s guidelines.

## Deployment

Any platform that supports serving static assets will work (e.g., Vercel, Netlify, Azure Static Web Apps). Build the project with `npm run build` and deploy the contents of the generated `dist` directory. Configure your hosting provider to serve `index.html` for unmatched routes to support client-side routing.
