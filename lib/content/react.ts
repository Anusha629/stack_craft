import type { Topic } from '@/lib/types';

export const reactTopics: Topic[] = [
  {
    id: 'react-components-jsx',
    level: 'Basic',
    title: 'Components and JSX',
    summary: 'Build UI from functions that return JSX, and pass data into them with props.',
    notes: [
      'A component is a function that returns JSX. Component names start with a capital letter.',
      'JSX looks like HTML but compiles to JavaScript. Use { } to embed any expression.',
      'A component must return one root element. Wrap siblings in a div or a Fragment <>...</>.',
      'Use className instead of class, htmlFor instead of for, and camelCase event names such as onClick.',
      'Props are read-only inputs passed from parent to child. Data flows one way, top-down.',
      'Every tag must be closed, including self-closing tags such as <img />.',
    ],
    code: `function Greeting({ name, age }) {
  return (
    <section className="card">
      <h2>Hello, {name}!</h2>
      <p>You are {age} years old.</p>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Greeting name="Asha" age={21} />
      <Greeting name="Ravi" age={30} />
    </>
  );
}`,
    flow: {
      title: 'From JSX to the screen',
      steps: [
        'App() is called',
        'Greeting receives props',
        'Returns a JSX description',
        'React builds a virtual tree',
        'Browser DOM is updated',
      ],
    },
  },
  {
    id: 'react-state',
    level: 'Basic',
    title: 'State with useState',
    summary: 'Store values that change over time. When state changes, React re-renders the component.',
    notes: [
      'State is data that can change over time. Updating it makes React re-render the component.',
      'useState(initial) returns [value, setValue]. Call hooks only at the top level of a component.',
      'Never mutate state directly, such as state.count++. Always set a new value.',
      'Use the updater form setCount(c => c + 1) when the next value depends on the previous one.',
      'Each component instance keeps its own separate state.',
      'To share state between siblings, lift it up to their nearest common parent.',
    ],
    code: `import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount((c) => c + 1)}>
      Clicked {count} times
    </button>
  );
}`,
    flow: {
      title: 'One click, one re-render',
      steps: [
        'User clicks the button',
        'onClick calls setCount',
        'React queues the state update',
        'Component runs again with new count',
        'Changed output is painted',
      ],
    },
  },
  {
    id: 'react-lists-events',
    level: 'Basic',
    title: 'Conditional Rendering, Lists and Events',
    summary: 'Show or hide UI based on data, render arrays of items, and respond to user events.',
    notes: [
      'Conditional rendering uses {isOpen && <Panel />} or a ternary: {isOpen ? <A /> : <B />}.',
      'Careful with numbers: {count && <List />} renders 0 when count is 0. Write count > 0 && ... instead.',
      'Use map() to render arrays. Give every item a stable, unique key.',
      'Keys should not be array indexes when items can be reordered, added or removed.',
      'Event handlers receive a synthetic event. Call e.preventDefault() to stop the browser default action.',
      'Lift state up: the parent owns the data and passes handlers down to children.',
    ],
    code: `export function TodoList({ items, onToggle }) {
  if (items.length === 0) return <p>No tasks yet.</p>;

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <label>
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => onToggle(item.id)}
            />
            {item.title}
          </label>
        </li>
      ))}
    </ul>
  );
}`,
    flow: {
      title: 'Rendering and updating a todo list',
      steps: [
        'Parent holds items in state',
        'items empty?',
        'No: map() creates one li per item',
        'User toggles a checkbox',
        'onToggle(id) updates parent state',
      ],
    },
  },
  {
    id: 'react-effects',
    level: 'Intermediate',
    title: 'useEffect and Side Effects',
    summary: 'Synchronise a component with things outside React, such as timers, subscriptions and the DOM.',
    notes: [
      'An Effect synchronises a component with something outside React: timers, subscriptions, DOM APIs or the network.',
      'Effects run after the browser paints the component.',
      'The dependency array controls timing: [] runs once on mount, [a, b] runs when a or b change, and no array runs after every render.',
      'Return a cleanup function to clear timers, remove listeners or abort requests.',
      'Do not use Effects to derive values from props or state. Calculate them during render instead.',
      'Prefer a data library (SWR, TanStack Query) or Server Components over raw fetch calls in useEffect. Strict Mode runs Effects twice in development to expose missing cleanup.',
    ],
    code: `import { useEffect, useState } from 'react';

export function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);   // cleanup when unmounted
  }, []);                              // [] = run once on mount

  return <p>{now.toLocaleTimeString()}</p>;
}`,
    flow: {
      title: 'Effect lifecycle',
      steps: [
        'Component renders',
        'Browser paints the screen',
        'Effect runs after paint',
        'Dependencies changed?',
        'Yes: run cleanup, then new effect',
        'Unmount: final cleanup',
      ],
    },
  },
  {
    id: 'react-context-reducer',
    level: 'Intermediate',
    title: 'Context and useReducer',
    summary: 'Share state across a component tree without passing props at every level, with predictable updates.',
    notes: [
      'Context shares a value across the tree so deeply nested components can read it without prop drilling.',
      'createContext creates the context. A Provider supplies the value. useContext reads it.',
      'useReducer manages complex state transitions with a pure function: (state, action) => newState.',
      'Combine them for app-wide state: the provider exposes state and dispatch.',
      'When the context value changes, every consumer re-renders. Split contexts to limit re-renders.',
    ],
    code: `import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'add':
      return [...state, action.item];
    case 'clear':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  return (
    <CartContext.Provider value={{ items, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}`,
    flow: {
      title: 'Updating shared cart state',
      steps: [
        'Button dispatches an action',
        'Reducer(state, action) runs',
        'Returns the new state',
        'Provider value updates',
        'Consumers re-render',
      ],
    },
  },
  {
    id: 'react-refs-memo',
    level: 'Intermediate',
    title: 'useRef, useMemo and useCallback',
    summary: 'Keep values across renders without re-rendering, cache expensive results, and keep function identities stable.',
    notes: [
      'useRef returns an object { current } that persists across renders. Changing it does not trigger a re-render.',
      'Use refs for DOM nodes (focus, scroll, measure) and for values such as timer IDs.',
      'useMemo caches an expensive result until its dependencies change.',
      'useCallback caches a function so its identity is stable. It helps with memoized children and Effect dependencies.',
      'Measure before optimising. Memoization has its own cost, so apply it to real bottlenecks.',
      'The React Compiler can add much of this automatically when it is enabled.',
    ],
    code: `import { useCallback, useMemo, useRef, useState } from 'react';

export function Search({ items, onPick }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const matches = useMemo(
    () => items.filter((item) => item.toLowerCase().includes(query.toLowerCase())),
    [items, query]
  );

  const focusInput = useCallback(() => inputRef.current?.focus(), []);

  return (
    <div>
      <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} />
      <button onClick={focusInput}>Focus</button>
      <ul>
        {matches.map((m) => (
          <li key={m} onClick={() => onPick(m)}>{m}</li>
        ))}
      </ul>
    </div>
  );
}`,
    flow: {
      title: 'When the memoized result is reused',
      steps: [
        'Render: compute matches',
        'User types: setQuery',
        'Re-render starts',
        'Dependencies [items, query] changed?',
        'Yes: recompute. No: reuse the cache',
        'Commit the updated DOM',
      ],
    },
  },
  {
    id: 'react-custom-hooks',
    level: 'Advanced',
    title: 'Custom Hooks and Composition',
    summary: 'Extract reusable stateful logic into hooks, and compose components with children instead of inheritance.',
    notes: [
      'A custom hook is a function whose name starts with use and that calls other hooks. It shares logic, not state.',
      'Each component that calls the hook gets its own independent state.',
      'Rules of Hooks: call hooks at the top level, never inside conditions or loops, and always in the same order.',
      'Composition: pass JSX as children or as props rather than inheriting from a base component.',
      'Compound components (such as Tabs) share state through context while keeping a clean API.',
      'Keep components small and focused, and name props for what they do, such as onSubmit.',
    ],
    code: `import { useCallback, useState } from 'react';

export function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = useCallback(() => setOn((v) => !v), []);
  return [on, toggle];
}

export function Card({ title, children }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      {children}
    </article>
  );
}

export function Menu() {
  const [open, toggle] = useToggle();
  return (
    <Card title="Menu">
      <button onClick={toggle}>{open ? 'Close' : 'Open'}</button>
      {open && <p>Menu items here</p>}
    </Card>
  );
}`,
    flow: {
      title: 'How useToggle works inside Menu',
      steps: [
        'Menu calls useToggle()',
        'Hook creates state and toggle',
        'Returns [value, toggle]',
        'User clicks the button',
        'toggle flips the value',
        'Menu re-renders',
      ],
    },
  },
  {
    id: 'react-performance',
    level: 'Advanced',
    title: 'Rendering, Reconciliation and Performance',
    summary: 'Understand how React decides what to update, and use memo, keys, lazy loading and transitions to keep UIs fast.',
    notes: [
      'A re-render runs the component function again. Child components re-render too unless something prevents it.',
      'Reconciliation: React compares the new output with the previous output and patches only the DOM nodes that changed.',
      'Keys must be stable and unique so React can reuse list items correctly.',
      'memo() skips a re-render when the props are shallowly equal to the previous props.',
      'lazy() and dynamic import() split code so heavy parts load only when they are needed.',
      'useTransition marks non-urgent updates so typing and clicking stay responsive.',
      'Profile with React DevTools before adding memo everywhere.',
    ],
    code: `import { lazy, memo, Suspense, useState, useTransition } from 'react';

const Chart = lazy(() => import('./Chart')); // downloaded when first rendered

const Row = memo(function Row({ item }) {
  return <li>{item.name}</li>;
});

export function Dashboard({ items }) {
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();
  const visible = items.filter((item) => item.name.includes(query));

  return (
    <>
      <input
        aria-label="Filter items"
        onChange={(e) => startTransition(() => setQuery(e.target.value))}
      />
      {isPending && <p>Updating...</p>}
      <ul>
        {visible.map((item) => <Row key={item.id} item={item} />)}
      </ul>
      <Suspense fallback={<p>Loading chart...</p>}>
        <Chart items={visible} />
      </Suspense>
    </>
  );
}`,
    flow: {
      title: 'What happens on a state change',
      steps: [
        'State changes',
        'React renders the affected tree',
        'memo: are props equal?',
        'Yes: skip re-render. No: render it',
        'Diff and patch changed DOM only',
      ],
    },
  },
  {
    id: 'react-error-suspense',
    level: 'Advanced',
    title: 'Error Boundaries and Suspense',
    summary: 'Show loading states while components wait, and contain rendering errors so one failure does not crash the whole page.',
    notes: [
      'An error boundary catches errors thrown while rendering its subtree and shows a fallback instead.',
      'Error boundaries must be class components (or use a library such as react-error-boundary).',
      'Boundaries do not catch errors in event handlers or async callbacks. Handle those with try/catch.',
      'Suspense shows a fallback while its children are not ready, such as lazy components or data loaded by a framework.',
      'Combine them: Suspense for loading, a boundary for failure. Without a boundary, an uncaught render error unmounts the whole app.',
    ],
    code: `import { Component } from 'react';

export class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <p role="alert">Something went wrong.</p>;
    }
    return this.props.children;
  }
}

// usage
<ErrorBoundary>
  <Suspense fallback={<p>Loading...</p>}>
    <Profile />
  </Suspense>
</ErrorBoundary>`,
    flow: {
      title: 'When a child component throws',
      steps: [
        'Child throws during render',
        'Nearest ErrorBoundary found?',
        'Yes: getDerivedStateFromError runs',
        'Fallback UI is rendered',
        'componentDidCatch logs the error',
      ],
    },
  },
];
