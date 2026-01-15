import type common from '@/locales/en/common.json'
import type admin from '@/locales/en/admin.json'

declare module 'next-intl' {
	interface AppConfig {
		Messages: {
			common: typeof common
			admin: typeof admin
		}
	}
}
