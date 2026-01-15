import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import eslintConfigPrettier from 'eslint-config-prettier/flat'
import eslintPluginBetterTailwindcss from 'eslint-plugin-better-tailwindcss'

const eslintConfig = defineConfig([
	...nextVitals,
	...nextTs,
	// Override default ignores of eslint-config-next.
	globalIgnores([
		// Default ignores of eslint-config-next:
		'.next/**',
		'out/**',
		'build/**',
		'next-env.d.ts',
	]),

	{
		name: 'nextjs-template/typescript',
		files: ['**/*.{ts,tsx}'],
		rules: {
			// Enforce consistent usage of type imports
			'@typescript-eslint/consistent-type-imports': 'error',
		},
	},
	// ========================================================================
	// TAILWIND CSS OPTIMIZATION & VALIDATION
	// ========================================================================
	// Enforces Tailwind CSS best practices including class ordering, duplicate
	// detection, and validation against the actual Tailwind configuration.
	{
		name: 'nextjs-template/tailwind-css',
		files: ['**/*.{jsx,tsx}'],

		// Enable JSX parsing for React components
		languageOptions: {
			parserOptions: {
				ecmaFeatures: { jsx: true },
			},
		},

		plugins: {
			'better-tailwindcss': eslintPluginBetterTailwindcss,
		},

		rules: {
			// Apply comprehensive Tailwind CSS validation and optimization rules
			...eslintPluginBetterTailwindcss.configs['recommended-warn'].rules,
			...eslintPluginBetterTailwindcss.configs['recommended-error'].rules,

			// Prevent duplicate Tailwind classes that can cause confusion
			'better-tailwindcss/no-duplicate-classes': 'error',

			// Disable line wrapping enforcement for flexibility in component design
			'better-tailwindcss/enforce-consistent-line-wrapping': 'off',

			// Validate classes against actual Tailwind config with custom exceptions
			'better-tailwindcss/no-unknown-classes': [
				'warn',
				{
					ignore: [
						// 'toaster',
						// Add other custom classes here as needed
					],
				},
			],
		},

		settings: {
			'better-tailwindcss': {
				entryPoint: 'app/globals.css', // Main CSS file for class detection
			},
		},
	},
	eslintConfigPrettier,
])

export default eslintConfig
