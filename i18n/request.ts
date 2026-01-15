import { cookies } from 'next/headers'
import { getRequestConfig } from 'next-intl/server'

/**
 * Centralized request configuration for next-intl internationalization.
 *
 * Purpose:
 * - Provides request-specific i18n settings for Server Components and Server Actions
 * - Determines the current locale and loads corresponding translation messages
 * - Allows accessing request-specific data like cookies, headers, and user preferences
 *
 * How it works:
 * - Called once per request using React's cache function
 * - First component needing i18n triggers this configuration
 * - Provides locale and message context to all Server Components in the request
 *
 * Key functions:
 * - Locale Detection: Reads locale from cookies with fallback to 'en'
 * - Dynamic Message Loading: Imports correct translation files based on resolved locale
 * - Request Context: Uses cookies() to access request-specific data during server rendering
 */
export default getRequestConfig(async () => {
	// Get request-specific cookie store
	const store = await cookies()

	// Resolve locale from cookie with fallback to default
	const locale = store.get('locale')?.value || 'en'

	return {
		locale,
		// Dynamically load translation messages based on resolved locale
		messages: {
			common: (await import(`@/locales/${locale}/common.json`)).default,
			admin: (await import(`@/locales/${locale}/admin.json`)).default,
		},
	}
})
