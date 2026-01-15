import { useTranslations } from 'next-intl'
import { LanguageToggle } from '@/components/language-toggle'
import { ThemeToggle } from '@/components/theme-toggle'

export default function Home() {
	const t = useTranslations()

	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
			<main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between bg-white px-16 py-32 sm:items-start dark:bg-black">
				<div className="flex gap-2">
					<LanguageToggle />
					<ThemeToggle />
				</div>

				<div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
					<h1 className="max-w-xs text-3xl/10 font-semibold tracking-tight text-black dark:text-zinc-50">
						{t('common.title')}
					</h1>
					<h2 className="max-w-xs text-2xl/9 font-semibold tracking-tight text-zinc-700 dark:text-zinc-300">
						{t('admin.title')}
					</h2>
				</div>

				<div />
			</main>
		</div>
	)
}
