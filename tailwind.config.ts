import type { Config } from 'tailwindcss'

const config: Config = {
	content: [
		'./app/**/*.{js,ts,jsx,tsx,mdx}',
		'./components/**/*.{js,ts,jsx,tsx,mdx}',
		'./pages/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		extend: {
			colors: {
				primary: '#FFD100',
				secondary: '#004B87',
				support: '#0077C8',
				accent: '#8B5CF6',
				success: '#10B981',
				dark: '#2B2B2B',
				light: '#F5F5F5',
				brand: {
					yellow: '#FFD100',
					blue: '#004B87',
					lightBlue: '#0077C8',
					darkGray: '#2B2B2B',
					light: '#F5F5F5',
					// Turkcell variations
					yellowLight: '#FFDB33',
					yellowDark: '#E6BC00',
					blueLight: '#1E5A96',
					blueDark: '#003A6B',
					lightBlueLight: '#1A8AD1',
					lightBlueDark: '#0066A5',
					gray: '#6B7280',
					white: '#FFFFFF',
					orange: '#F97316',
					orangeLight: '#FB923C',
				},
			},
		},
	},
	plugins: [],
}
export default config