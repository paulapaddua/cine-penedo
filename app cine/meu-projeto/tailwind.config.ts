import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary-purple': '#2D1B69',
        'secondary-purple': '#4A2C8A',
        'light-purple': '#6B46C1',
        'accent-green': '#10B981',
        'dark-bg': '#1A0B3D',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #1A0B3D 0%, #2D1B69 100%)',
      },
    },
  },
  plugins: [],
}
export default config
