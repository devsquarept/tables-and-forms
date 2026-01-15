'use client'

import { Button } from '@/components/ui/button'
import { getLocaleFlag, toggleLocale, type Language } from '@/i18n/languages'
import { setLocale } from '@/i18n/locale'
import { Languages } from 'lucide-react'
import { useLocale } from 'next-intl'

export function LanguageToggle() {
	const currentLocale = useLocale() as Language

	const toggleLanguage = async () => {
		const formData = new FormData()
		const newLocale = toggleLocale(currentLocale)
		formData.set('locale', newLocale)
		await setLocale(formData)
	}

	return (
		<div className="relative">
			<span className="absolute top-0.5 right-0.5 text-xs">
				{getLocaleFlag(currentLocale)}
			</span>
			<Button
				onClick={toggleLanguage}
				variant="outline"
				size="icon"
				aria-label="Toggle language"
			>
				<Languages />
			</Button>
		</div>
	)
}
