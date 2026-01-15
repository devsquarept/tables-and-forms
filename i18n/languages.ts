export const LANGUAGES = {
	EN: 'en',
	PT: 'pt',
} as const

const LANGUAGE_FLAGS = {
	[LANGUAGES.EN]: '🇺🇸',
	[LANGUAGES.PT]: '🇵🇹',
} as const

export function getLocaleFlag(currentLocale: Language): string {
	return LANGUAGE_FLAGS[currentLocale]
}

export function toggleLocale(currentLocale: Language): Language {
	return currentLocale === LANGUAGES.EN ? LANGUAGES.PT : LANGUAGES.EN
}

export type Language = (typeof LANGUAGES)[keyof typeof LANGUAGES]
