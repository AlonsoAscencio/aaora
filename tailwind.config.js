/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: ["./src/**/*.{astro,html,js,jsx,ts,tsx}"],
    theme: {
        extend: {
            gridAutoFlow: {
                dense: "dense",
            },
        },
    },
    plugins: [],
}
