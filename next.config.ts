import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
	devIndicators: false,
}

const withNextIntl = createNextIntlPlugin({
	experimental: {
		createMessagesDeclaration: [
			'./locales/en/common.json',
			'./locales/en/admin.json',
		],
	},
})

export default withNextIntl(nextConfig)
