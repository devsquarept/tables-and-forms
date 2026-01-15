'use server'

import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { LANGUAGES, type Language } from '@/i18n/languages'

export async function setLocale(formData: FormData) {
	const locale = formData.get('locale') as Language
	const cookieStore = await cookies()

	if (Object.values(LANGUAGES).includes(locale)) {
		cookieStore.set('locale', locale, {
			path: '/',
			maxAge: 60 * 60 * 24 * 365, // 1 year
		})
	}

	// Revalidate the current path to trigger a refresh with new locale
	revalidatePath('/', 'layout')
}
