# Orbital Control — Space Mission Platform

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Build check
Run `npm run build`.

## Main routes
- `/` Home with four independently streamed Suspense sections.
- `/missions` searchable, filterable mission catalog (12 mock missions).
- `/missions/orion-1` mission detail; try `/missions/unknown` for not-found.
- `/astronauts`, `/satellites`, `/about`.
- `/dashboard` Parallel Routes: `@missions`, `@crew`, `@statistics`.
- `/dashboard/telemetry` runtime telemetry.

## Learning notes
- Home static shell is rendered separately from four delayed Server Components.
- Runtime telemetry is intentionally not cached and is read under Suspense.
- Catalog and profiles use `use cache`, `cacheLife`, and `cacheTag`.
- `src/app/actions.ts` and the Missions page button demonstrate `revalidateTag("missions", "max")` invalidation.
- To test a slot error, open `/dashboard?mockError=crew`; the crew slot error boundary should appear while the other panels remain available.
- Dashboard slots have independent `loading.tsx`, `error.tsx`, and `default.tsx` files. Soft navigation can preserve active slots; a direct hard navigation to `/dashboard/telemetry` uses defaults for slots without a matching route.
- The project uses local mock data only. No backend, database, or real telemetry API is required.

## Note
The app requires a Next.js version that supports Cache Components (`cacheComponents: true`). The package uses Next.js 16. The simulated delays are for demonstrating streaming and are not real spacecraft data.
