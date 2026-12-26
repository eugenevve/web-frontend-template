# web-frontend-template

A production-oriented React frontend template built with Vite and TypeScript. It includes routing, Redux state management, theme support, forms, notifications, virtualized lists, tables, and reusable UI components.

## Features

- React 19 and TypeScript
- Vite development server and build tooling
- React Router for page navigation
- Redux Toolkit for application state
- React Hook Form and Zod-based validation
- Virtualized and regular table pages
- Light/dark theme support
- Toast notifications
- Online/offline handling
- Reusable UI components and CSS modules
- ESLint, Stylelint, and TypeScript checks

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Vite starts the development server and prints the local URL in the terminal.

### Production build

```bash
npm run build
```

This runs CSS and JavaScript linting, TypeScript compilation, and creates the production build in `dist/`.

### Preview

```bash
npm run preview
```

## Available Scripts

| Command            | Description                             |
| ------------------ | --------------------------------------- |
| `npm run dev`      | Start the Vite development server       |
| `npm run build`    | Lint, type-check, and build the project |
| `npm run preview`  | Preview the production build locally    |
| `npm run lint`     | Run ESLint across the project           |
| `npm run lint:css` | Run Stylelint for CSS and SCSS files    |

## Routes

| Path           | Page                 |
| -------------- | -------------------- |
| `/`            | Home                 |
| `/tables`      | Tables               |
| `/form`        | Form example         |
| `/virtual`     | Virtualized page     |
| `/non-virtual` | Non-virtualized page |
| `*`            | Not found            |

The application automatically displays the offline page when the browser loses network connectivity.

## Project Structure

```text
src/
  App.tsx             Application routes and online/offline handling
  main.tsx            React entry point and global providers
  api/                API utilities
  components/         Shared application components
  hooks/              Reusable React hooks
  pages/              Route-level pages
  redux/              Redux store and toast state
  theme/              Theme provider, context, and controls
  ui/                 Reusable UI component library
  utils/              Shared utility functions
  validation/         Form validation utilities
  style.css           Global application styles
```

## Technologies

- React and React DOM
- Vite
- TypeScript
- React Router
- Redux Toolkit and React Redux
- React Hook Form and Zod
- TanStack Virtual
- React Helmet Async
- ESLint and Stylelint
