# 📚 Learning Guide: Social Content Hub - React Application

Welcome! This guide will help you master React development through a practical, production-ready application. Whether you're new to React or looking to deepen your knowledge, this guide breaks down everything step by step.

## 🎯 What You'll Learn

By studying this project, you'll master:
- React fundamentals (components, props, state)
- React Hooks (useState, useEffect, useMemo, useCallback, useContext, useRef)
- Custom Hooks creation and reusability
- Component composition patterns
- State management strategies
- Performance optimization techniques
- Tailwind CSS integration
- Modern React best practices

## 📖 Table of Contents

1. [Getting Started](#getting-started)
2. [React Fundamentals](#react-fundamentals)
3. [Understanding Hooks](#understanding-hooks)
4. [Custom Hooks](#custom-hooks)
5. [Component Patterns](#component-patterns)
6. [State Management](#state-management)
7. [Performance Optimization](#performance-optimization)
8. [Tailwind CSS Integration](#tailwind-css-integration)
9. [Step-by-Step Walkthrough](#step-by-step-walkthrough)
10. [Practice Exercises](#practice-exercises)

---

## 🚀 Getting Started

### Prerequisites

Before diving in, you should be familiar with:
- JavaScript fundamentals (ES6+)
- HTML and CSS basics
- Array methods (map, filter, reduce)
- Destructuring and spread operator
- Arrow functions

### Running the Project

1. Download or clone the project
2. Open `index.html` in your browser
3. Open browser DevTools (F12) to see console logs
4. Start exploring!

**No build tools required!** This project uses React via CDN for simplicity.

---

## ⚛️ React Fundamentals

### What is React?

React is a JavaScript library for building user interfaces. It lets you create reusable components that manage their own state.

### Components

**Components are the building blocks of React applications.**

**Function Component (Modern)**:
```javascript
function Greeting({ name }) {
    return <h1>Hello, {name}!</h1>;
}

// Usage
<Greeting name="World" />
```

**Component with State**:
```javascript
function Counter() {
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}
```

### JSX

**JSX is a syntax extension that looks like HTML but is actually JavaScript.**

```javascript
// JSX
const element = <h1 className="title">Hello!</h1>;

// Compiles to
const element = React.createElement(
    'h1',
    { className: 'title' },
    'Hello!'
);
```

**JSX Rules**:
1. Must return a single parent element
2. Use `className` instead of `class`
3. Use `{}` for JavaScript expressions
4. Self-closing tags must end with `/>`

```javascript
// ✅ Good
function Component() {
    return (
        <div>
            <h1>Title</h1>
            <p>Content</p>
        </div>
    );
}

// ❌ Bad - Multiple root elements
function Component() {
    return (
        <h1>Title</h1>
        <p>Content</p>
    );
}

// ✅ Good - Using Fragment
function Component() {
    return (
        <>
            <h1>Title</h1>
            <p>Content</p>
        </>
    );
}
```

### Props

**Props are how you pass data to components.**

```javascript
function UserCard({ name, age, email }) {
    return (
        <div className="card">
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <p>Email: {email}</p>
        </div>
    );
}

// Usage
<UserCard 
    name="John Doe" 
    age={30} 
    email="john@example.com" 
/>
```

**Props are read-only** - you cannot modify them inside the component.

### State

**State is data that changes over time.**

```javascript
function TodoList() {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState('');
    
    const addTodo = () => {
        setTodos([...todos, input]);
        setInput('');
    };
    
    return (
        <div>
            <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={addTodo}>Add</button>
            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>{todo}</li>
                ))}
            </ul>
        </div>
    );
}
```

---

## 🎣 Understanding Hooks

### useState

**Manage component state.**

```javascript
const [state, setState] = useState(initialValue);

// Example
function Counter() {
    const [count, setCount] = useState(0);
    
    // Update state
    setCount(count + 1);
    
    // Functional update (recommended for updates based on previous state)
    setCount(prevCount => prevCount + 1);
    
    return <div>Count: {count}</div>;
}
```

**State with Objects**:
```javascript
const [user, setUser] = useState({
    name: 'John',
    age: 30
});

// Update specific property
setUser(prevUser => ({
    ...prevUser,
    age: 31
}));
```

**State with Arrays**:
```javascript
const [items, setItems] = useState([]);

// Add item
setItems(prevItems => [...prevItems, newItem]);

// Remove item
setItems(prevItems => prevItems.filter(item => item.id !== id));

// Update item
setItems(prevItems => prevItems.map(item =>
    item.id === id ? { ...item, completed: true } : item
));
```

### useEffect

**Perform side effects (data fetching, subscriptions, DOM manipulation).**

```javascript
useEffect(() => {
    // Effect code
    
    return () => {
        // Cleanup code (optional)
    };
}, [dependencies]);
```

**Examples**:

**Run once on mount**:
```javascript
useEffect(() => {
    console.log('Component mounted');
}, []); // Empty dependency array
```

**Run on every render**:
```javascript
useEffect(() => {
    console.log('Component rendered');
}); // No dependency array
```

**Run when specific values change**:
```javascript
useEffect(() => {
    console.log('Count changed:', count);
}, [count]); // Runs when count changes
```

**With cleanup**:
```javascript
useEffect(() => {
    const timer = setInterval(() => {
        console.log('Tick');
    }, 1000);
    
    // Cleanup function
    return () => clearInterval(timer);
}, []);
```

### useMemo

**Memoize expensive calculations.**

```javascript
const memoizedValue = useMemo(() => {
    return expensiveCalculation(a, b);
}, [a, b]);
```

**Example**:
```javascript
function ProductList({ products, filter }) {
    // Only recalculate when products or filter changes
    const filteredProducts = useMemo(() => {
        console.log('Filtering products...');
        return products.filter(p => 
            p.name.toLowerCase().includes(filter.toLowerCase())
        );
    }, [products, filter]);
    
    return (
        <ul>
            {filteredProducts.map(product => (
                <li key={product.id}>{product.name}</li>
            ))}
        </ul>
    );
}
```

### useCallback

**Memoize functions to prevent unnecessary re-renders.**

```javascript
const memoizedCallback = useCallback(() => {
    doSomething(a, b);
}, [a, b]);
```

**Example**:
```javascript
function TodoList() {
    const [todos, setTodos] = useState([]);
    
    // Function is recreated only when setTodos changes (never)
    const handleToggle = useCallback((id) => {
        setTodos(prevTodos => prevTodos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    }, []); // Empty deps because we use functional update
    
    return (
        <ul>
            {todos.map(todo => (
                <TodoItem 
                    key={todo.id} 
                    todo={todo} 
                    onToggle={handleToggle} 
                />
            ))}
        </ul>
    );
}
```

### useContext

**Access context values without prop drilling.**

```javascript
const value = useContext(MyContext);
```

**Example**:
```javascript
// Create context
const ThemeContext = createContext('light');

// Provider
function App() {
    const [theme, setTheme] = useState('light');
    
    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            <Header />
            <Main />
        </ThemeContext.Provider>
    );
}

// Consumer
function Header() {
    const { theme, setTheme } = useContext(ThemeContext);
    
    return (
        <header className={theme}>
            <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                Toggle Theme
            </button>
        </header>
    );
}
```

### useRef

**Access DOM elements or persist values across renders.**

```javascript
const ref = useRef(initialValue);
```

**DOM Access**:
```javascript
function TextInput() {
    const inputRef = useRef(null);
    
    const focusInput = () => {
        inputRef.current.focus();
    };
    
    return (
        <>
            <input ref={inputRef} />
            <button onClick={focusInput}>Focus</button>
        </>
    );
}
```

**Persist Value**:
```javascript
function Timer() {
    const [count, setCount] = useState(0);
    const intervalRef = useRef(null);
    
    const start = () => {
        intervalRef.current = setInterval(() => {
            setCount(c => c + 1);
        }, 1000);
    };
    
    const stop = () => {
        clearInterval(intervalRef.current);
    };
    
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={start}>Start</button>
            <button onClick={stop}>Stop</button>
        </div>
    );
}
```

---

## 🔧 Custom Hooks

### What are Custom Hooks?

Custom hooks let you extract component logic into reusable functions.

**Rules**:
1. Must start with "use"
2. Can call other hooks
3. Must be called at the top level

### useFetch Hook

**Reusable data fetching logic.**

```javascript
function useFetch(url, options = {}) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        if (options.skip) return;
        
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await fetch(url);
                const json = await response.json();
                setData(json);
                setError(null);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        
        fetchData();
    }, [url, options.skip]);
    
    return { data, loading, error };
}

// Usage
function UserProfile({ userId }) {
    const { data: user, loading, error } = useFetch(`/api/users/${userId}`);
    
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    
    return <div>{user.name}</div>;
}
```

### useDebounce Hook

**Delay state updates.**

```javascript
function useDebounce(value, delay = 500) {
    const [debouncedValue, setDebouncedValue] = useState(value);
    
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        
        return () => clearTimeout(handler);
    }, [value, delay]);
    
    return debouncedValue;
}

// Usage
function SearchBar() {
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, 500);
    
    useEffect(() => {
        if (debouncedQuery) {
            // Perform search
            searchAPI(debouncedQuery);
        }
    }, [debouncedQuery]);
    
    return (
        <input 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
        />
    );
}
```

### useLocalStorage Hook

**Sync state with localStorage.**

```javascript
function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(error);
            return initialValue;
        }
    });
    
    const setValue = (value) => {
        try {
            const valueToStore = value instanceof Function 
                ? value(storedValue) 
                : value;
            
            setStoredValue(valueToStore);
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.error(error);
        }
    };
    
    return [storedValue, setValue];
}

// Usage
function Settings() {
    const [theme, setTheme] = useLocalStorage('theme', 'light');
    
    return (
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            Current theme: {theme}
        </button>
    );
}
```

### useToggle Hook

**Manage boolean state.**

```javascript
function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);
    
    const toggle = useCallback(() => {
        setValue(v => !v);
    }, []);
    
    return [value, toggle, setValue];
}

// Usage
function Modal() {
    const [isOpen, toggle, setIsOpen] = useToggle(false);
    
    return (
        <>
            <button onClick={toggle}>Toggle Modal</button>
            {isOpen && (
                <div className="modal">
                    <p>Modal Content</p>
                    <button onClick={() => setIsOpen(false)}>Close</button>
                </div>
            )}
        </>
    );
}
```

---

## 🎨 Component Patterns

### Composition

**Build complex UIs from simple components.**

```javascript
// Base components
function Card({ children, className }) {
    return (
        <div className={`card ${className}`}>
            {children}
        </div>
    );
}

function CardHeader({ children }) {
    return <div className="card-header">{children}</div>;
}

function CardBody({ children }) {
    return <div className="card-body">{children}</div>;
}

// Composed component
function UserCard({ user }) {
    return (
        <Card className="user-card">
            <CardHeader>
                <h2>{user.name}</h2>
            </CardHeader>
            <CardBody>
                <p>Email: {user.email}</p>
                <p>Age: {user.age}</p>
            </CardBody>
        </Card>
    );
}
```

### Controlled Components

**Form inputs controlled by React state.**

```javascript
function LoginForm() {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitting:', formData);
    };
    
    return (
        <form onSubmit={handleSubmit}>
            <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
            />
            <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
            />
            <button type="submit">Login</button>
        </form>
    );
}
```

### Conditional Rendering

**Show different UI based on conditions.**

```javascript
function UserStatus({ user }) {
    // Using if/else
    if (!user) {
        return <div>Please log in</div>;
    }
    
    // Using ternary
    return user.isPremium ? (
        <div>Premium User</div>
    ) : (
        <div>Free User</div>
    );
}

// Using && operator
function Notification({ message }) {
    return (
        <div>
            {message && <div className="alert">{message}</div>}
        </div>
    );
}

// Using switch
function StatusBadge({ status }) {
    const getBadge = () => {
        switch (status) {
            case 'active':
                return <span className="badge-success">Active</span>;
            case 'pending':
                return <span className="badge-warning">Pending</span>;
            case 'inactive':
                return <span className="badge-danger">Inactive</span>;
            default:
                return null;
        }
    };
    
    return <div>{getBadge()}</div>;
}
```

### List Rendering

**Render arrays of data.**

```javascript
function TodoList({ todos }) {
    return (
        <ul>
            {todos.map(todo => (
                <li key={todo.id}>
                    <input 
                        type="checkbox" 
                        checked={todo.completed}
                        onChange={() => handleToggle(todo.id)}
                    />
                    <span>{todo.text}</span>
                </li>
            ))}
        </ul>
    );
}
```

**Key Rules**:
1. Keys must be unique among siblings
2. Use stable IDs, not array indices
3. Keys help React identify which items changed

---

## 💾 State Management

### Local State

**State within a single component.**

```javascript
function Counter() {
    const [count, setCount] = useState(0);
    return <div>{count}</div>;
}
```

### Lifting State Up

**Share state between components.**

```javascript
function Parent() {
    const [count, setCount] = useState(0);
    
    return (
        <>
            <Display count={count} />
            <Controls count={count} setCount={setCount} />
        </>
    );
}

function Display({ count }) {
    return <div>Count: {count}</div>;
}

function Controls({ count, setCount }) {
    return (
        <>
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(count - 1)}>-</button>
        </>
    );
}
```

### Context for Global State

**Avoid prop drilling.**

```javascript
const AppContext = createContext();

function App() {
    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState('light');
    
    const value = {
        user,
        setUser,
        theme,
        setTheme
    };
    
    return (
        <AppContext.Provider value={value}>
            <Header />
            <Main />
        </AppContext.Provider>
    );
}

// Custom hook for easier access
function useAppContext() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within AppProvider');
    }
    return context;
}

// Usage
function Header() {
    const { user, theme } = useAppContext();
    return <header className={theme}>{user?.name}</header>;
}
```

---

## ⚡ Performance Optimization

### React.memo

**Prevent unnecessary re-renders.**

```javascript
const ExpensiveComponent = React.memo(function ExpensiveComponent({ data }) {
    console.log('Rendering ExpensiveComponent');
    return <div>{data}</div>;
});

// Only re-renders when data changes
```

### useMemo for Expensive Calculations

```javascript
function ProductList({ products, filter }) {
    const filteredProducts = useMemo(() => {
        return products.filter(p => 
            p.name.includes(filter)
        );
    }, [products, filter]);
    
    return <div>{filteredProducts.length} products</div>;
}
```

### useCallback for Stable Functions

```javascript
function Parent() {
    const [count, setCount] = useState(0);
    
    // Function reference stays the same
    const handleClick = useCallback(() => {
        setCount(c => c + 1);
    }, []);
    
    return <Child onClick={handleClick} />;
}

const Child = React.memo(function Child({ onClick }) {
    console.log('Child rendered');
    return <button onClick={onClick}>Click</button>;
});
```

---

## 🎨 Tailwind CSS Integration

### Utility Classes

```javascript
function Button({ children, variant = 'primary' }) {
    const baseClasses = 'px-4 py-2 rounded font-semibold';
    const variantClasses = {
        primary: 'bg-blue-500 text-white hover:bg-blue-600',
        secondary: 'bg-gray-500 text-white hover:bg-gray-600',
        danger: 'bg-red-500 text-white hover:bg-red-600'
    };
    
    return (
        <button className={`${baseClasses} ${variantClasses[variant]}`}>
            {children}
        </button>
    );
}
```

### Responsive Design

```javascript
function Card() {
    return (
        <div className="
            w-full 
            md:w-1/2 
            lg:w-1/3 
            p-4 
            bg-white 
            rounded-lg 
            shadow-md
        ">
            <h2 className="text-xl md:text-2xl lg:text-3xl">Title</h2>
        </div>
    );
}
```

---

## 🎯 Practice Exercises

### Beginner Level

1. **Create a Counter Component**
   - Add increment/decrement buttons
   - Add reset button
   - Display count

2. **Build a Todo List**
   - Add todos
   - Mark as complete
   - Delete todos

3. **Create a Form**
   - Multiple input fields
   - Validation
   - Submit handler

### Intermediate Level

4. **Build a Search Feature**
   - Debounced search input
   - Filter results
   - Display loading state

5. **Create a Modal Component**
   - Open/close functionality
   - Click outside to close
   - Keyboard support (ESC key)

6. **Build a Tabs Component**
   - Multiple tabs
   - Active state
   - Content switching

### Advanced Level

7. **Create an Infinite Scroll**
   - Load more on scroll
   - Loading indicator
   - Error handling

8. **Build a Form Wizard**
   - Multiple steps
   - Validation per step
   - Progress indicator

9. **Create a Data Table**
   - Sorting
   - Filtering
   - Pagination

---

## 🎉 Conclusion

You now understand:
- React fundamentals (components, props, state)
- All major hooks (useState, useEffect, useMemo, useCallback, useContext, useRef)
- Custom hooks creation
- Component patterns
- State management
- Performance optimization
- Tailwind CSS integration

**Keep building!** The best way to learn React is by creating projects. Start with simple components and gradually build more complex applications.

Happy coding! 🚀