export default {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist Sans', 'sans-serif'],
      },
    },
  },
  safelist: [
    // Font sizes
    'text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl', 'text-6xl', 'text-7xl', 'text-8xl', 'text-9xl',
    // Font weights
    'font-thin', 'font-extralight', 'font-light', 'font-normal', 'font-medium', 'font-semibold', 'font-bold', 'font-extrabold', 'font-black',
    // Text colors (add more as needed)
    'text-gray-900', 'text-gray-800', 'text-gray-700', 'text-blue-700', 'text-blue-600', 'text-red-600', 'text-green-600',
    // Background colors (add more as needed)
    'bg-white', 'bg-gray-100', 'bg-blue-50', 'bg-gradient-to-b', 'from-blue-50', 'to-white',
    // Padding and margin (add more as needed)
    'p-4', 'p-8', 'py-20', 'mb-4', 'mb-8',
    // Flex and layout
    'flex', 'flex-col', 'items-center', 'justify-center', 'text-center',
    // Border radius and shadow
    'rounded-lg', 'shadow',
    // Button hover states
    'hover:bg-blue-700', 'transition',
    // Opacity and transform for animations
    'opacity-0', 'opacity-100', '-translate-y-10', 'translate-y-0',
  ],
}