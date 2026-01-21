import { useCounterStore } from '../store/counterStore'
import Counter from '../components/Counter'

export default function Home() {
  const count = useCounterStore(state => state.count)

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          React Modern Boilerplate 2026
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Built with React 19, TypeScript, Vite, Tailwind CSS, and Zustand
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          What's New Since 2019?
        </h2>
        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
          <li>✨ React 19 with improved Hooks and Server Components support</li>
          <li>⚡ Vite instead of Create React App (much faster)</li>
          <li>🎨 Tailwind CSS for utility-first styling</li>
          <li>📦 Zustand for simple state management (simpler than Redux)</li>
          <li>🔷 TypeScript as standard (with strict mode)</li>
          <li>🎯 ESM modules everywhere (no more CommonJS)</li>
          <li>🚀 SWC for faster compilation</li>
          <li>📱 React Router v6 with improved API</li>
        </ul>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          Counter Example (Global State: {count})
        </h2>
        <Counter />
      </div>
    </div>
  )
}
