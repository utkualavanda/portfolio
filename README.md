# portfolio

My personal website and developer portfolio.

## Stack

- [Vite+](https://viteplus.dev) – one toolchain (`vp`) for the dev server, build, [Vitest](https://vitest.dev), [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) and [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html)
- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Material UI](https://mui.com/material-ui/) (`@mui/material`, `@emotion/react`, `@emotion/styled`) with light/dark mode
- [Yarn](https://classic.yarnpkg.com) as the package manager

## Getting started

```bash
yarn install
yarn dev
```

## Scripts

| Command        | What it does                                          |
| -------------- | ----------------------------------------------------- |
| `yarn dev`     | Start the dev server                                  |
| `yarn build`   | Type check and build for production into `dist/`      |
| `yarn preview` | Serve the production build locally                    |
| `yarn test`    | Run the tests once (`yarn test:watch` for watch mode) |
| `yarn check`   | Format check, lint and type check in one go           |
| `yarn lint`    | Lint with Oxlint                                      |
| `yarn fmt`     | Format with Oxfmt                                     |

All tool configuration (Vite, Vitest, Oxlint, Oxfmt) lives in `vite.config.ts`.

## Editing the content

All text on the site comes from [`src/data/portfolio.ts`](src/data/portfolio.ts): name, tagline,
about, skills, projects, experience and social links. Colors and typography are in
[`src/theme.ts`](src/theme.ts).

## Project layout

```
src/
  components/   Page sections (Hero, About, Skills, Projects, Experience, Contact) and UI pieces
  data/         Site content and navigation
  test/         Test setup and render helper
  theme.ts      MUI theme with light and dark color schemes
  App.tsx       Page composition
  main.tsx      Entry point (theme provider, fonts)
```
