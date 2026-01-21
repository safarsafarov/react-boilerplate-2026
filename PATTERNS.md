# Modern React Patterns (2026)

Essential patterns and best practices for modern React development.

## 🎣 Essential Hooks

### useState - Local State
```tsx
function Counter() {
  const [count, setCount] = useState(0)
  
  // Functional update when new state depends on old
  const increment = () => setCount(prev => prev + 1)
  
  return <button onClick={increment}>{count}</button>
}
```

### useEffect - Side Effects
```tsx
function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState(null)
  
  useEffect(() => {
    // Cleanup function for subscriptions/timers
    const controller = new AbortController()
    
    fetch(`/api/users/${userId}`, { signal: controller.signal })
      .then(r => r.json())
      .then(setUser)
    
    return () => controller.abort() // Cleanup!
  }, [userId]) // Dependencies array
  
  return <div>{user?.name}</div>
}
```

### useMemo - Expensive Calculations
```tsx
function ExpensiveComponent({ items }: { items: Item[] }) {
  // Only recalculates when items change
  const total = useMemo(() => {
    return items.reduce((sum, item) => sum + item.price, 0)
  }, [items])
  
  return <div>Total: ${total}</div>
}
```

### useCallback - Stable Function References
```tsx
function Parent() {
  const [count, setCount] = useState(0)
  
  // Function reference stays the same unless dependencies change
  const handleClick = useCallback(() => {
    console.log('Clicked with count:', count)
  }, [count])
  
  return <Child onClick={handleClick} />
}
```

### useRef - DOM References & Mutable Values
```tsx
function TextInput() {
  const inputRef = useRef<HTMLInputElement>(null)
  
  const focus = () => {
    inputRef.current?.focus()
  }
  
  return (
    <>
      <input ref={inputRef} />
      <button onClick={focus}>Focus Input</button>
    </>
  )
}

// For mutable values that don't trigger re-renders
function Timer() {
  const intervalRef = useRef<number>()
  
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      console.log('tick')
    }, 1000)
    
    return () => clearInterval(intervalRef.current)
  }, [])
}
```

## 🔧 Custom Hooks

### Pattern: Extract Reusable Logic
```tsx
// Before: Logic in component
function UserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    fetch('/api/users')
      .then(r => r.json())
      .then(setUsers)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])
  
  if (loading) return <div>Loading...</div>
  if (error) return <div>Error!</div>
  return <div>{users.map(u => u.name)}</div>
}

// After: Custom hook (reusable!)
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  
  useEffect(() => {
    const controller = new AbortController()
    
    fetch(url, { signal: controller.signal })
      .then(r => r.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
    
    return () => controller.abort()
  }, [url])
  
  return { data, loading, error }
}

// Use anywhere!
function UserList() {
  const { data, loading, error } = useFetch<User[]>('/api/users')
  
  if (loading) return <div>Loading...</div>
  if (error) return <div>Error!</div>
  return <div>{data?.map(u => u.name)}</div>
}
```

### Common Custom Hooks
```tsx
// Window size
function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 })
  
  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight })
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  
  return size
}

// Local storage sync
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : initialValue
  })
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  
  return [value, setValue] as const
}

// Debounced value
function useDebounce<T>(value: T, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value)
  
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  
  return debouncedValue
}
```

## 🏪 State Management with Zustand

### Basic Store
```tsx
import { create } from 'zustand'

interface Store {
  count: number
  increment: () => void
  decrement: () => void
  reset: () => void
}

export const useStore = create<Store>(set => ({
  count: 0,
  increment: () => set(state => ({ count: state.count + 1 })),
  decrement: () => set(state => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}))

// Use in component
function Counter() {
  const { count, increment } = useStore()
  return <button onClick={increment}>{count}</button>
}
```

### Async Actions
```tsx
interface UserStore {
  users: User[]
  loading: boolean
  fetchUsers: () => Promise<void>
}

export const useUserStore = create<UserStore>(set => ({
  users: [],
  loading: false,
  fetchUsers: async () => {
    set({ loading: true })
    const response = await fetch('/api/users')
    const users = await response.json()
    set({ users, loading: false })
  },
}))
```

### Selectors (Performance!)
```tsx
// ❌ Bad: Rerenders on any store change
function Component() {
  const store = useStore()
  return <div>{store.count}</div>
}

// ✅ Good: Only rerenders when count changes
function Component() {
  const count = useStore(state => state.count)
  return <div>{count}</div>
}
```

## 📊 Component Patterns

### Composition Pattern
```tsx
// Flexible, reusable components
function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-lg shadow-md p-4">{children}</div>
}

function CardHeader({ children }: { children: React.ReactNode }) {
  return <div className="font-bold text-xl mb-2">{children}</div>
}

function CardBody({ children }: { children: React.ReactNode }) {
  return <div className="text-gray-700">{children}</div>
}

// Use
<Card>
  <CardHeader>Title</CardHeader>
  <CardBody>Content here</CardBody>
</Card>
```

### Render Props Pattern (Still Useful!)
```tsx
interface MouseTrackerProps {
  children: (position: { x: number; y: number }) => React.ReactNode
}

function MouseTracker({ children }: MouseTrackerProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])
  
  return <>{children(position)}</>
}

// Use
<MouseTracker>
  {({ x, y }) => <div>Mouse: {x}, {y}</div>}
</MouseTracker>
```

### Compound Components
```tsx
interface TabsContextType {
  activeTab: string
  setActiveTab: (tab: string) => void
}

const TabsContext = createContext<TabsContextType | null>(null)

function Tabs({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState('tab1')
  
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className="tabs">{children}</div>
    </TabsContext.Provider>
  )
}

function TabList({ children }: { children: React.ReactNode }) {
  return <div className="flex gap-2">{children}</div>
}

function Tab({ id, children }: { id: string; children: React.ReactNode }) {
  const context = useContext(TabsContext)
  const isActive = context?.activeTab === id
  
  return (
    <button
      onClick={() => context?.setActiveTab(id)}
      className={isActive ? 'active' : ''}
    >
      {children}
    </button>
  )
}

function TabPanel({ id, children }: { id: string; children: React.ReactNode }) {
  const context = useContext(TabsContext)
  if (context?.activeTab !== id) return null
  return <div>{children}</div>
}

// Namespace them
Tabs.List = TabList
Tabs.Tab = Tab
Tabs.Panel = TabPanel

// Use
<Tabs>
  <Tabs.List>
    <Tabs.Tab id="tab1">Tab 1</Tabs.Tab>
    <Tabs.Tab id="tab2">Tab 2</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel id="tab1">Content 1</Tabs.Panel>
  <Tabs.Panel id="tab2">Content 2</Tabs.Panel>
</Tabs>
```

## ⚡ Performance Optimization

### React.memo - Prevent Unnecessary Renders
```tsx
// Only rerenders if props change
const ExpensiveComponent = memo(({ data }: { data: string }) => {
  console.log('Rendering...')
  return <div>{data}</div>
})

// Custom comparison
const MyComponent = memo(
  ({ user }: { user: User }) => <div>{user.name}</div>,
  (prevProps, nextProps) => prevProps.user.id === nextProps.user.id
)
```

### Code Splitting with React.lazy
```tsx
import { lazy, Suspense } from 'react'

// Lazy load component
const HeavyComponent = lazy(() => import('./HeavyComponent'))

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </Suspense>
  )
}
```

### Virtual Lists for Large Data
```tsx
// Use react-window or react-virtual
import { FixedSizeList } from 'react-window'

function LargeList({ items }: { items: Item[] }) {
  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={50}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>{items[index].name}</div>
      )}
    </FixedSizeList>
  )
}
```

## 🎯 TypeScript Patterns

### Props with Children
```tsx
interface Props {
  title: string
  children: React.ReactNode
}

function Container({ title, children }: Props) {
  return (
    <div>
      <h1>{title}</h1>
      {children}
    </div>
  )
}
```

### Generic Components
```tsx
interface ListProps<T> {
  items: T[]
  renderItem: (item: T) => React.ReactNode
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return <div>{items.map(renderItem)}</div>
}

// Usage with type inference
<List items={users} renderItem={user => <div>{user.name}</div>} />
```

### Event Handlers
```tsx
function Form() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
  }
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value)
  }
  
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    console.log('Clicked')
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <input onChange={handleChange} />
      <button onClick={handleClick}>Submit</button>
    </form>
  )
}
```

## 🚀 Best Practices Summary

1. **Always use functional components** - Class components are legacy
2. **Extract logic into custom hooks** - Keep components clean
3. **Use TypeScript** - Catch errors early
4. **Optimize selectively** - Don't optimize prematurely
5. **Keep components small** - Single responsibility
6. **Use composition** - Build complex UIs from simple pieces
7. **Colocate state** - Keep state close to where it's used
8. **Clean up effects** - Return cleanup functions
9. **Use meaningful names** - Code is read more than written
10. **Test components** - But don't over-test

## 📚 Further Reading

- [React Docs](https://react.dev) - Official documentation
- [Patterns.dev](https://www.patterns.dev) - Design patterns
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
