# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Next.js Template** built with Next.js 16.0.10, React 19.2.3, and Tailwind CSS v4. The project uses the App Router architecture and is set up with shadcn/ui components (New York style).

## Package Manager & Node Version

- **Package Manager:** pnpm (v10.25.0+)
- **Node Version:** 24.x (>=24.0.0 <25.0.0)
- Always use `pnpm` for installing dependencies, never npm or yarn

## Development Commands

### Running the Application

```bash
pnpm dev          # Start development server at localhost:3000
pnpm build        # Build for production
pnpm start        # Start production server
```

### Code Quality

```bash
pnpm lint         # Run ESLint with auto-fix
pnpm ts           # TypeScript type checking (no emit)
pnpm format       # Format code with Prettier
pnpm check        # Run all checks: format + lint + ts + typegen
pnpm typegen      # Generate Next.js types
```

## Code Style & Formatting

### Prettier Configuration

- **No semicolons**
- **Single quotes**
- **Tabs (width: 4)**
- **Trailing commas: all**
- **Arrow parens: always**

### ESLint Rules

- **TypeScript:** Enforce `type` imports with `@typescript-eslint/consistent-type-imports`
- **Tailwind CSS:** Comprehensive validation via `eslint-plugin-better-tailwindcss`
    - No duplicate classes (error)
    - Validates classes against Tailwind config (warn)
    - Line wrapping enforcement disabled for flexibility
    - Entry point: `app/globals.css`

### Commit Message Convention

This project follows **Conventional Commits** specification. Format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Common types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, missing semicolons, etc.)
- `refactor`: Code refactoring without changing functionality
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Build process, dependencies, or tooling changes
- `ci`: CI/CD configuration changes

**Examples:**

- `feat(calendar): add event creation modal`
- `fix(auth): resolve token expiration issue`
- `chore(deps): update tailwindcss to v4.1.17`
- `docs: update README with setup instructions`

## Architecture & Structure

### Next.js App Router

- Uses Next.js App Router (not Pages Router)
- Main entry: `app/page.tsx`
- Root layout: `app/layout.tsx`
- Global styles: `app/globals.css`

### Styling System

- **Tailwind CSS v4** with custom theming via CSS variables (OKLCH color space)
- **tw-animate-css** for animations
- Custom dark mode variant: `@custom-variant dark (&:is(.dark *))`
- Design tokens defined in `app/globals.css` with `@theme inline` directive
- Uses `cn()` utility ([lib/utils.ts](lib/utils.ts)) for merging Tailwind classes

### Theme Support

- **Dark/Light mode** with system preference detection via `next-themes`
- Theme toggle component available at `components/theme-toggle.tsx`
- Supports: `light`, `dark`, and `system` (auto-detects OS preference)
- Theme preference persisted in localStorage

### Path Aliases

```typescript
@/*          -> ./
@/components -> ./components
@/ui         -> ./components/ui
@/lib        -> ./lib
@/hooks      -> ./hooks
@/utils      -> ./lib/utils
```

### shadcn/ui Configuration

- **Style:** new-york
- **Base color:** zinc
- **CSS variables:** enabled
- **Icon library:** lucide-react
- Components configured to use path aliases above

## TypeScript Configuration

- **Target:** ES2017
- **Strict mode:** enabled
- **JSX:** react-jsx (React 19)
- **Module resolution:** bundler

## Internationalization (i18n)

This project uses **next-intl** for internationalization with support for English (`en`) and Portuguese (`pt`).

### Current Setup

- **Locales:** `en` (default), `pt`
- **Translation files:** `locales/{locale}/{namespace}.json`
- **Namespaces:** `common`, `admin`
- **Locale storage:** Cookie-based with 1-year expiration
- **Server Actions:** `setLocale()` in `i18n/locale.ts`
- **Utilities:** `toggleLocale()` and `getLocaleFlag()` in `i18n/languages.ts`

### Usage in Components

```tsx
// Server Components
import { useTranslations } from 'next-intl'

export default function Page() {
	const t = useTranslations()
	return <h1>{t('common.title')}</h1>
}

// Client Components
;('use client')
import { useTranslations, useLocale } from 'next-intl'

export function Component() {
	const t = useTranslations()
	const locale = useLocale()
	return <h1>{t('admin.title')}</h1>
}
```

### Creating a New i18n Namespace

When adding a new translation namespace (e.g., `calendar`), follow these steps **in order**:

1. **Create translation files** for all supported locales:

    ```bash
    # Create English version
    touch locales/en/calendar.json

    # Create Portuguese version
    touch locales/pt/calendar.json
    ```

2. **Update `global.d.ts`** to add TypeScript types:

    ```typescript
    import type common from '@/locales/en/common.json'
    import type admin from '@/locales/en/admin.json'
    import type calendar from '@/locales/en/calendar.json' // Add this

    declare module 'next-intl' {
    	interface AppConfig {
    		Messages: {
    			common: typeof common
    			admin: typeof admin
    			calendar: typeof calendar // Add this
    		}
    	}
    }
    ```

3. **Update `i18n/request.ts`** to load the namespace:

    ```typescript
    return {
    	locale,
    	messages: {
    		common: (await import(`@/locales/${locale}/common.json`)).default,
    		admin: (await import(`@/locales/${locale}/admin.json`)).default,
    		calendar: (await import(`@/locales/${locale}/calendar.json`))
    			.default, // Add this
    	},
    }
    ```

4. **Update `next.config.ts`** for type generation:

    ```typescript
    const withNextIntl = createNextIntlPlugin({
    	experimental: {
    		createMessagesDeclaration: [
    			'./locales/en/common.json',
    			'./locales/en/admin.json',
    			'./locales/en/calendar.json', // Add this
    		],
    	},
    })
    ```

5. **Run type generation**:
    ```bash
    pnpm typegen
    ```

**Important:** Always run `pnpm typegen` after adding or modifying namespaces to regenerate TypeScript types and ensure type safety.

## MCP Servers

One MCP servers are configured in `.mcp.json`:

- **context7:** `@upstash/context7-mcp`
