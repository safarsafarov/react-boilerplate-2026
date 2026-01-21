export default function About() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        About This Boilerplate
      </h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          This is a modern React boilerplate for 2026, designed to help you get
          started quickly with best practices and the latest tools.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-6 mb-4">
          Tech Stack
        </h2>
        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
          <li><strong>React 19:</strong> Latest version with improved performance</li>
          <li><strong>TypeScript:</strong> Type safety and better DX</li>
          <li><strong>Vite:</strong> Lightning-fast build tool</li>
          <li><strong>Tailwind CSS:</strong> Utility-first CSS framework</li>
          <li><strong>Zustand:</strong> Lightweight state management</li>
          <li><strong>React Router v6:</strong> Declarative routing</li>
        </ul>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-6 mb-4">
          Key Differences from 2019
        </h2>
        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
          <li>No more class components - functional components are the standard</li>
          <li>Hooks are everywhere (useState, useEffect, custom hooks)</li>
          <li>No webpack configuration needed - Vite handles everything</li>
          <li>ESM modules instead of CommonJS</li>
          <li>Built-in TypeScript support</li>
          <li>Simpler state management with Zustand vs Redux</li>
        </ul>
      </div>
    </div>
  )
}
