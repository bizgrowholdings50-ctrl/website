/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				void: {
					900: '#030712',
					800: '#0a1128',
				},
				neon: {
					cyan: '#00FFFF',
					gold: '#FFD700',
					purple: '#8A2BE2'
				}
			},
			fontFamily: {
				sans: ['Outfit', 'Inter', 'sans-serif'],
			},
			animation: {
				'float-slow': 'float 8s ease-in-out infinite',
				'float-medium': 'float 6s ease-in-out infinite',
				'float-fast': 'float 4s ease-in-out infinite',
			},
			keyframes: {
				float: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-20px)' },
				}
			}
		},
	},
	plugins: [],
}
