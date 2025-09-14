module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}', // for Vite or CRA
    './app/**/*.{js,ts,jsx,tsx}', // for Next.js App Router
    './pages/**/*.{js,ts,jsx,tsx}', // for Next.js Pages Router
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'actor_top_wrapper_before_bg': `
          linear-gradient(to bottom, #3798ff30, #000e3360),
          linear-gradient(to bottom, #000000B8, #000000B8),
          linear-gradient(to bottom, #9d0b0b15, #9d0b0b15), 
          url(/images/Blurry_colors.webp);
        `
      }
  } },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/line-clamp'),
  ],
};