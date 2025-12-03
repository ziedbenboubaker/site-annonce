/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
        './pages/**/*.{js,jsx}',
        './components/**/*.{js,jsx}',
        './app/**/*.{js,jsx}',
        './src/**/*.{js,jsx}',
    ],
    prefix: "",
    theme: {
        extend: {
            colors: {
                // --- YOUR CUSTOM COLORS ---
                primary: '#3498db',   // Required Blue
                secondary: '#BE123C', // Required Red
            },
            fontFamily: {
                itim: ['var(--font-itim)'],
                montserrat: ['var(--font-montserrat)'],
                sans: ['var(--font-roboto)'],
            },
        },
    },
    plugins: [],
}