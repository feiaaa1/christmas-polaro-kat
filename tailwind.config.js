/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				"christmas-red": "#dc2626",
				"christmas-green": "#15803d",
				"christmas-gold": "#fbbf24",
				"christmas-silver": "#e5e7eb",
				"sleigh-red": "#b91c1c",
				"pine-green": "#166534",
				"snow-white": "#fef3c7",
			},
			fontFamily: {
				christmas: ['"Mountains of Christmas"', "cursive"],
				handwriting: ['"Caveat"', "cursive"],
			},
			boxShadow: {
				"glow-red": "0 0 20px rgba(220, 38, 38, 0.6)",
				"glow-green": "0 0 20px rgba(21, 128, 61, 0.6)",
				"glow-gold": "0 0 20px rgba(251, 191, 36, 0.6)",
			},
			animation: {
				twinkle: "twinkle 2s ease-in-out infinite",
				float: "float 3s ease-in-out infinite",
				"pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
			},
		},
	},
	plugins: [],
};
