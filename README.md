# GitHub User Search

A modern React application that allows you to search for GitHub users and view their profile information. Built with React 19, TypeScript, Vite, and TanStack Query.

## Features

- 🔍 Real-time GitHub user search with debouncing (1 second delay)
- 💾 Local storage caching for previously searched users
- 🎨 Beautiful UI built with shadcn/ui components and Tailwind CSS
- ⚡ Fast and responsive with React Query for data fetching
- 🧪 Comprehensive test coverage with Vitest and React Testing Library
- 🔄 MSW (Mock Service Worker) for API mocking in tests

## Tech Stack

- **React 19** with React Compiler enabled
- **TypeScript** for type safety
- **Vite** for fast development and building
- **TanStack Query** for data fetching and caching
- **shadcn/ui** for UI components
- **Tailwind CSS** for styling
- **Vitest** for unit testing
- **React Testing Library** for component testing
- **MSW** for API mocking

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- pnpm (this project uses pnpm as the package manager)

### Installation

```bash
# Install dependencies
pnpm install
```

### Development

```bash
# Start the development server
pnpm dev
```

### Build

```bash
# Build for production
pnpm build
```

### Testing

```bash
# Run tests
pnpm test
```

### Preview

```bash
# Preview production build
pnpm preview
```

## How It Works

1. **Search**: Enter a GitHub username in the search input
2. **Debouncing**: The search is debounced by 1 second to avoid excessive API calls
3. **Caching**: Previously searched users are cached in localStorage for instant retrieval
4. **Display**: User information including avatar, bio, followers, repositories, and gists is displayed

## Project Structure

```
src/
├── components/
│   └── ui/          # shadcn/ui components (Button, Card, Input, Skeleton)
├── lib/
│   └── utils.ts     # Utility functions
├── github-user.tsx  # Main GitHub user search component
├── queries.ts       # TanStack Query hooks and API logic
├── test-utils.tsx   # Testing utilities and setup
└── github-user.test.tsx  # Component tests
```

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
