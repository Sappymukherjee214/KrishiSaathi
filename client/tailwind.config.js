/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'forest': '#1b4332',
                'meadow': '#2d6a4f',
                'earth': '#40916c',
                'leaf': '#52b788',
                'sapling': '#74c69d',
                'harvest': '#ffb703',
                'soil': '#3d2b1f',
            },
        },
    },
    plugins: [],
}
