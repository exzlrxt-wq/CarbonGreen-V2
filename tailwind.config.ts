import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class", "class"],
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
    	extend: {
    		fontFamily: {
    			sans: [
    				'var(--font-inter)',
    				'sans-serif'
    			],
    			outfit: [
    				'var(--font-outfit)',
    				'sans-serif'
    			]
    		},
    		colors: {
    			glass: {
    				'100': 'rgba(255, 255, 255, 0.1)',
    				'200': 'rgba(255, 255, 255, 0.2)',
    				'300': 'rgba(255, 255, 255, 0.3)',
    				border: 'rgba(255, 255, 255, 0.1)',
    				surface: 'rgba(0, 0, 0, 0.4)'
    			},
    			neon: {
    				blue: '#0f3d2e',
    				purple: '#1a5d46',
    				pink: '#5da68a'
    			},
    			metallic: {
    				'100': '#e8f5e9',
    				'200': '#c8e6c9',
    				'300': '#a5d6a7',
    				'400': '#81c784',
    				'500': '#4caf50',
    				'600': '#388e3c',
    				'700': '#2e7d32',
    				'800': '#1b5e20',
    				'900': '#0f3d2e'
    			},
    			background: 'hsl(var(--background))',
    			foreground: 'hsl(var(--foreground))',
    			card: {
    				DEFAULT: 'hsl(var(--card))',
    				foreground: 'hsl(var(--card-foreground))'
    			},
    			popover: {
    				DEFAULT: 'hsl(var(--popover))',
    				foreground: 'hsl(var(--popover-foreground))'
    			},
    			primary: {
    				DEFAULT: 'hsl(var(--primary))',
    				foreground: 'hsl(var(--primary-foreground))'
    			},
    			secondary: {
    				DEFAULT: 'hsl(var(--secondary))',
    				foreground: 'hsl(var(--secondary-foreground))'
    			},
    			muted: {
    				DEFAULT: 'hsl(var(--muted))',
    				foreground: 'hsl(var(--muted-foreground))'
    			},
    			accent: {
    				DEFAULT: 'hsl(var(--accent))',
    				foreground: 'hsl(var(--accent-foreground))'
    			},
    			destructive: {
    				DEFAULT: 'hsl(var(--destructive))',
    				foreground: 'hsl(var(--destructive-foreground))'
    			},
    			border: 'hsl(var(--border))',
    			input: 'hsl(var(--input))',
    			ring: 'hsl(var(--ring))',
    			chart: {
    				'1': 'hsl(var(--chart-1))',
    				'2': 'hsl(var(--chart-2))',
    				'3': 'hsl(var(--chart-3))',
    				'4': 'hsl(var(--chart-4))',
    				'5': 'hsl(var(--chart-5))'
    			}
    		},
    		backdropBlur: {
    			xs: '2px',
    			md: '12px',
    			lg: '24px',
    			xl: '40px'
    		},
    		animation: {
    			blob: 'blob 7s infinite',
    			'fade-in': 'fadeIn 0.5s ease-out',
    			'slide-up': 'slideUp 0.5s ease-out'
    		},
    		keyframes: {
    			blob: {
    				'0%': {
    					transform: 'translate(0px, 0px) scale(1)'
    				},
    				'33%': {
    					transform: 'translate(30px, -50px) scale(1.1)'
    				},
    				'66%': {
    					transform: 'translate(-20px, 20px) scale(0.9)'
    				},
    				'100%': {
    					transform: 'translate(0px, 0px) scale(1)'
    				}
    			},
    			fadeIn: {
    				'0%': {
    					opacity: '0'
    				},
    				'100%': {
    					opacity: '1'
    				}
    			},
    			slideUp: {
    				'0%': {
    					transform: 'translateY(20px)',
    					opacity: '0'
    				},
    				'100%': {
    					transform: 'translateY(0)',
    					opacity: '1'
    				}
    			}
    		},
    		borderRadius: {
    			lg: 'var(--radius)',
    			md: 'calc(var(--radius) - 2px)',
    			sm: 'calc(var(--radius) - 4px)'
    		}
    	}
    },
    plugins: [require("tailwindcss-animate")],
};
export default config;
