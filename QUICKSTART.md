# 🚀 Quick Start Guide

Welcome! Here's how to get your modern React app running in 2 minutes.

## Step 1: Install Dependencies

```bash
npm install
```

This installs all the modern tools: React 19, TypeScript, Vite, Tailwind, Zustand, etc.

## Step 2: Start Development Server

```bash
npm run dev
```

Your app will open at `http://localhost:3000` 🎉

## Step 3: Start Coding!

The main files you'll work with:
- `src/App.tsx` - Main app component
- `src/pages/Home.tsx` - Home page
- `src/components/Counter.tsx` - Example component
- `src/store/counterStore.ts` - Global state (Zustand)

## What You Get Out of the Box

✅ React 19 with Hooks  
✅ TypeScript for type safety  
✅ Vite for instant hot reload  
✅ Tailwind CSS for styling  
✅ React Router for navigation  
✅ Zustand for state management  
✅ ESLint + Prettier for code quality  
✅ Dark mode support  

## Available Commands

```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Check code quality
npm run format     # Format code with Prettier
```

## Key Differences from 2019 React

### No More Class Components! 
Use functional components with Hooks instead:

```tsx
// ❌ 2019 way
class MyComponent extends React.Component {
  state = { count: 0 }
  render() { return <div>{this.state.count}</div> }
}

// ✅ 2026 way
function MyComponent() {
  const [count, setCount] = useState(0)
  return <div>{count}</div>
}
```

### State Management is Simple Now
Forget Redux complexity! Use Zustand:

```tsx
// Create a store (see src/store/counterStore.ts)
const useStore = create(set => ({
  count: 0,
  increment: () => set(state => ({ count: state.count + 1 }))
}))

// Use it in any component
const { count, increment } = useStore()
```

### Styling with Tailwind
No more writing CSS files for everything:

```tsx
// Just use utility classes
<button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
  Click me
</button>
```

### Routing is Cleaner (React Router v6)

```tsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
</Routes>
```

## Next Steps

1. **Explore the code** - Check out the example components and pages
2. **Read README.md** - Detailed documentation about everything
3. **Build something cool** - You're ready to go!

## Need Help?

- Check the comprehensive README.md
- All code has TypeScript types and comments
- Examples are in every folder

Happy coding! 🎉
