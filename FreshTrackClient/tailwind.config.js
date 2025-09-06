/** @type {import('tailwindcss').Config} */
import daisyui from 'daisyui'; // daisyui কে import করুন

export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'text-primary': '#00A98F',
        'brand-secondary': '#FFB400',
        'status-expired': '#D2042D',
        'light-green-bg': '#F0FFF4',
      },
    },
  },
  plugins: [
    daisyui // এখানে import করা daisyui ভেরিয়েবলটি ব্যবহার করুন
  ],
  // ঐচ্ছিক: DaisyUI থিম কনফিগারেশন
  daisyui: {
    themes: ["light", "dark"],
  },
};