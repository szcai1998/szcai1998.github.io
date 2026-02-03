/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    charcoal: '#1a1f2c',
                    blue: '#3b82f6', // Electric Blue
                    slate: '#64748b',
                    dark: '#0f172a',
                    light: '#f8fafc',
                    accent: '#0ea5e9', // Cyber Blue
                }
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui'],
                heading: ['Outfit', 'Inter', 'ui-sans-serif', 'system-ui'],
            }
        },
    },
    plugins: [],
}
