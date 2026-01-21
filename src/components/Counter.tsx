import { useCounterStore } from '../store/counterStore'

export default function Counter() {
  const { count, increment, decrement, reset } = useCounterStore()

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="text-6xl font-bold text-blue-600 dark:text-blue-400">
        {count}
      </div>
      
      <div className="flex gap-4">
        <button
          onClick={decrement}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
        >
          Decrement
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
        >
          Reset
        </button>
        <button
          onClick={increment}
          className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
        >
          Increment
        </button>
      </div>
      
      <p className="text-sm text-gray-500 dark:text-gray-400">
        This counter uses Zustand for global state management
      </p>
    </div>
  )
}
