# FoodWagen (a2sv-core-web-dev)

Lightweight Next.js app for managing meals (search, add, edit, delete). Built with Next.js 16, TypeScript, Tailwind, Radix UI primitives and a small themed UI layer.

---

## Quick links
- App entry: [src/app/page.tsx](src/app/page.tsx)  
- Landing components: [src/components/screens/landing/hero-section.tsx](src/components/screens/landing/hero-section.tsx), [src/components/screens/landing/list-meals.tsx](src/components/screens/landing/list-meals.tsx)  
- Meal API service: [src/services/meal.api.ts](src/services/meal.api.ts)  
- Validation schema: [src/validations/meal.ts](src/validations/meal.ts)  
- Types/interfaces: [src/interfaces/meal.ts](src/interfaces/meal.ts), [src/interfaces/app.ts](src/interfaces/app.ts)  
- Utilities: [src/services/utils.ts](src/services/utils.ts), [src/lib/utils.ts](src/lib/utils.ts)  
- Jest config: [jest.config.ts](jest.config.ts) and setup: [jest.setup.ts](jest.setup.ts)  
- Next config (image hosts): [next.config.ts](next.config.ts)

---

## Requirements
- Node 18+ (recommended)
- npm or bun
- Environment variable: `API_URL` (used by [src/constants/env.ts](src/constants/env.ts) and API calls in [src/services/meal.api.ts](src/services/meal.api.ts))

---

## Install & run (Linux)
1. Install deps
   - npm: `npm install`
   - bun: `bun install`
2. Run dev server
   - npm: `npm run dev`
   - bun: `bun run dev`
3. Build / start
   - `npm run build` then `npm start`

---

## Tests
- Run unit tests: `npm run test`
- Watch mode: `npm run test:watch`
- Tests use Jest + @testing-library; see [jest.config.ts](jest.config.ts) and [jest.setup.ts](jest.setup.ts).
- Example tests: [src/components/screens/landing/list-meals.test.tsx](src/components/screens/landing/list-meals.test.tsx), [src/components/screens/landing/hero-section.test.tsx](src/components/screens/landing/hero-section.test.tsx)

Notes:
- Tests mock `next/navigation` and `@/services/meal.api`.
- If tests that fetch fail, ensure mocks are set in tests or that `API_URL` isn't relied upon by any global code.

---

## Project structure (high level)
- src/app — Next.js App Router pages and layout ([src/app/layout.tsx](src/app/layout.tsx), [src/app/page.tsx](src/app/page.tsx))
- src/components — UI components, primitives and themed components (`/ui`, `/themed-ui`, `/screens`)
- src/services — API client and helpers ([src/services/meal.api.ts](src/services/meal.api.ts), [src/services/utils.ts](src/services/utils.ts))
- src/validations — zod schemas ([src/validations/meal.ts](src/validations/meal.ts))
- src/interfaces — TypeScript interfaces ([src/interfaces/meal.ts](src/interfaces/meal.ts), [src/interfaces/app.ts](src/interfaces/app.ts))
- src/hooks — custom hooks (e.g. [src/hooks/use-breakpoint.ts](src/hooks/use-breakpoint.ts))

---

## Notes & troubleshooting
- API_URL must be available at runtime; otherwise requests from server components ([src/app/page.tsx](src/app/page.tsx)) may fail.
- Images: `next.config.ts` allows remote images via broad patterns; needed tighten in production.
- TypeScript paths: `@/*` -> `./src/*` configured in [tsconfig.json](tsconfig.json).
- If tests fail due to CSS or image imports, ensure Jest + jsdom environment and mocks are configured (see current jest setup).

---

## Useful commands
- Dev: `bun run dev`
- Lint: `bun run lint`
- Test: `bun run test`
- Test (watch): `bun run test:watch`
- Build: `bun run build`

## 👩‍💻 Author

[Nftalem Arega](https://www.linkedin.com/in/nftalem-arega)  


