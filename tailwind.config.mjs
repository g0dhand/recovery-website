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
    // Text colors
    'text-gray-900', 'text-gray-800', 'text-gray-700', 'text-blue-700', 'text-blue-600', 'text-red-600', 'text-green-600',
    // Background colors
    'bg-white', 'bg-gray-100', 'bg-blue-50', 'bg-gradient-to-b', 'from-blue-50', 'to-white',
    // Padding and margin
    'p-4', 'p-8', 'py-20', 'mb-4', 'mb-8',
    // Flex and layout
    'flex', 'flex-col', 'items-center', 'justify-center', 'text-center',
    // Gap utilities
    'gap-0', 'gap-1', 'gap-2', 'gap-3', 'gap-4', 'gap-5', 'gap-6', 'gap-8', 'gap-10', 'gap-12', 'gap-16', 'gap-20', 'gap-24', 'gap-32', 'gap-40', 'gap-48', 'gap-56', 'gap-64',
    // Border radius and shadow
    'rounded-lg', 'shadow',
    // Button hover states
    'hover:bg-blue-700', 'transition',
    // Opacity and transform for animations
    'opacity-0', 'opacity-100', '-translate-y-10', 'translate-y-0',
  ],
}