# React Modern Boilerplate 2026

A modern, production-ready React boilerplate with the latest tools and best practices for 2026.

## 🚀 What's Changed Since 2019?

### Major Paradigm Shifts
- **Functional Components Only**: Class components are deprecated
- **Hooks Everywhere**: useState, useEffect, useCallback, useMemo, and custom hooks
- **Vite Instead of CRA**: Much faster builds and HMR
- **ESM Modules**: No more CommonJS, everything is ES modules
- **TypeScript Standard**: Fully typed codebase
- **Simpler State Management**: Zustand instead of Redux

### New Tools & Concepts
- **React 19**: Latest version with improved performance and features
- **SWC**: Faster compilation than Babel
- **Tailwind CSS**: Utility-first CSS (replaces styled-components/CSS modules)
- **React Router v6**: Simplified routing API
- **Flat ESLint Config**: New configuration format

## 📦 Tech Stack

- **React 19** - Latest React with improved Hooks and Server Components support
- **TypeScript** - Type safety and better developer experience
- **Vite** - Next-generation frontend tooling (replaces webpack)
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management (100x simpler than Redux)
- **React Router v6** - Declarative routing for React
- **ESLint 9** - Latest linting with flat config
- **Prettier** - Code formatting

## 🏗️ Project Structure

```
react-modern-boilerplate-2026/
├── src/
│   ├── components/      # Reusable components
│   │   └── Counter.tsx
│   ├── pages/          # Page components (routes)
│   │   ├── Home.tsx
│   │   └── About.tsx
│   ├── hooks/          # Custom React hooks
│   │   └── useFetch.ts
│   ├── store/          # Zustand stores
│   │   └── counterStore.ts
│   ├── types/          # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/          # Helper functions
│   │   └── helpers.ts
│   ├── App.tsx         # Main App component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles with Tailwind
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── eslint.config.js
├── .prettierrc
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (use `node --version` to check)
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### Development

```bash
# Start development server (http://localhost:3000)
npm run dev
```

### Build

```bash
# Type check
npm run type-check

# Build for production
npm run build

# Preview production build
npm run preview
```

### Linting & Formatting

```bash
# Run ESLint
npm run lint

# Format code with Prettier
npm run format
```

## 📚 Key Concepts for 2019 Developers

### 1. Hooks Instead of Classes
```tsx
// ❌ Old way (2019)
class Counter extends React.Component {
  state = { count: 0 }
  
  increment = () => {
    this.setState({ count: this.state.count + 1 })
  }
  
  render() {
    return <div onClick={this.increment}>{this.state.count}</div>
  }
}

// ✅ New way (2026)
function Counter() {
  const [count, setCount] = useState(0)
  
  return <div onClick={() => setCount(count + 1)}>{count}</div>
}
```

### 2. Zustand Instead of Redux
```tsx
// ❌ Old way: Redux (lots of boilerplate)
// actions.js, reducers.js, store.js, connect(), mapStateToProps...

// ✅ New way: Zustand (simple!)
const useStore = create(set => ({
  count: 0,
  increment: () => set(state => ({ count: state.count + 1 }))
}))

function Component() {
  const { count, increment } = useStore()
  return <button onClick={increment}>{count}</button>
}
```

### 3. Tailwind Instead of CSS-in-JS
```tsx
// ❌ Old way: styled-components
const Button = styled.button`
  background-color: blue;
  padding: 8px 16px;
  border-radius: 4px;
`

// ✅ New way: Tailwind
<button className="bg-blue-500 px-4 py-2 rounded">
  Click me
</button>
```

### 4. Vite Instead of Create React App
- **Cold start**: 100x faster
- **HMR**: Instant updates
- **Build**: Much faster production builds
- **No ejecting needed**: Everything is configurable

### 5. TypeScript by Default
```tsx
// Type-safe props
interface Props {
  name: string
  age: number
}

function User({ name, age }: Props) {
  return <div>{name} is {age} years old</div>
}
```

### 6. React Router v6 Changes
```tsx
// ❌ Old way (v5)
<Switch>
  <Route path="/" component={Home} />
</Switch>

// ✅ New way (v6)
<Routes>
  <Route path="/" element={<Home />} />
</Routes>
```

## 🎯 Common Patterns

### Custom Hooks
Custom hooks let you extract component logic into reusable functions:

```tsx
// See src/hooks/useFetch.ts for example
const { data, loading, error } = useFetch('/api/users')
```

### State Management with Zustand
```tsx
// See src/store/counterStore.ts for example
const count = useCounterStore(state => state.count)
const increment = useCounterStore(state => state.increment)
```

### Utility Functions
```tsx
// See src/utils/helpers.ts for examples
import { debounce, formatDate, cn } from './utils/helpers'
```

## 📖 Learning Resources

- [React 19 Docs](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Zustand GitHub](https://github.com/pmndrs/zustand)
- [React Router v6 Tutorial](https://reactrouter.com/en/main/start/tutorial)

## 🔧 Customization

### Adding Environment Variables
Create `.env` file:
```env
VITE_API_URL=https://api.example.com
```

Access in code:
```tsx
const apiUrl = import.meta.env.VITE_API_URL
```

### Adding More Dependencies
```bash
# UI Library (optional)
npm install @headlessui/react @heroicons/react

# Form handling
npm install react-hook-form zod

# Data fetching
npm install @tanstack/react-query

# Animations
npm install framer-motion
```

## 📝 Notes

- **No PropTypes**: Use TypeScript interfaces instead
- **No defaultProps**: Use default parameters instead
- **No Context for simple state**: Use Zustand
- **No CSS Modules**: Use Tailwind utility classes
- **No webpack config**: Vite handles everything

## 🤝 Contributing

This is a boilerplate template. Fork it and customize to your needs!

## 📄 License

MIT
