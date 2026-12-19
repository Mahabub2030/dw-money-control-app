# CLAUDE.md

Guide for AI coding tools working in this repository.

## Stack

React + Vite + TypeScript, Redux Toolkit with RTK Query, React Router, Tailwind CSS, Shadcn UI.

## Layout

- `src/redux/store.ts`: Redux store. Registers reducers and the RTK Query API middleware.
- `src/features/auth/`: login, token refresh, logout, `RequireRole` guards (User, Agent, Admin).
- `src/features/wallet/`: deposit, transfer and cash-in/out forms and RTK Query endpoints.
- `src/components/ui/`: Shadcn UI components. Add new ones with the Shadcn CLI, do not hand-edit generated files.
- `src/routes/`: route definitions. Every protected route is wrapped in a role guard. (TODO: confirm folder name)
- `src/mocks/`: sample data for mock mode. (TODO: confirm folder name)

## Conventions

- API calls go through RTK Query endpoints, never raw `fetch` inside components.
- Requests that return user data are scoped to the logged-in user.
- Role checks in the UI are a convenience. The API must enforce roles as well.
- Environment variables use the `VITE_` prefix and are documented in `.env.example`.
- Never commit `.env` or real credentials.
- Use the `@/` alias for imports from `src/` (TODO: confirm).

## Commands

```bash
bun ci          # install exact versions
bun run dev     # dev server
bun run build   # production build to dist/
bun test        # run tests (TODO: confirm script name)
bun run lint
```
