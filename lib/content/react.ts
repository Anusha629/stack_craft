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
  {
    id: 'react-controlled-uncontrolled',
    level: 'Basic',
    title: 'Controlled and Uncontrolled Components',
    summary: 'Choose whether React or the DOM owns form value state.',
    notes: [
      'A controlled input has a value (or checked) prop and updates through onChange; React state is the source of truth.',
      'An uncontrolled input keeps its value in the DOM and is read with a ref or form data.',
      'Use controlled components for validation, formatting, disabling, conditional UI and normal React data flow.',
      'Use uncontrolled components for a simple form, file inputs or a focused integration with a legacy DOM library.',
      'Do not switch an input between controlled and uncontrolled: keep value or checked consistent.',
      'Reset uncontrolled forms with form.reset(), defaultValue or a key; reset controlled forms by changing state.',
      'For file inputs, always use an uncontrolled input or a framework-managed file API because files cannot safely be assigned programmatically.',
    ],
    code: `import { useRef, useState } from 'react';

export function UserForm() {
  const [email, setEmail] = useState('');
  const nameRef = useRef(null);

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    console.log({ email, name: nameRef.current?.value, role: form.get('role') });
  }

  return (
    <form onSubmit={submit}>
      <input ref={nameRef} name="name" defaultValue="Asha" />
      <input
        name="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-label="Email"
      />
      <select name="role" defaultValue="user"><option value="user">User</option><option value="admin">Admin</option></select>
      <button disabled={!email.includes('@')}>Submit</button>
    </form>
  );
}`,
    flow: {
      title: 'Controlled versus uncontrolled input',
      steps: [
        'Form input needs a value',
        'React must validate or transform?',
        'Yes: controlled value + onChange',
        'No: uncontrolled defaultValue + ref or FormData',
        'Submit reads the chosen source of truth',
      ],
    },
    interview: {
      question: 'What is the difference between controlled and uncontrolled components?',
      answer: 'Controlled components read value and checked from props or state and report changes through events. Uncontrolled components let the DOM retain the value and React reads it with a ref or FormData. Controlled is usually safer for dynamic validation and predictable state.',
    },
  },
  {
    id: 'react-rendering',
    level: 'Basic',
    title: 'Rendering, Props and Component Data Flow',
    summary: 'Understand the render-and-commit model and how data moves through a component tree.',
    notes: [
      'A component is a reusable JavaScript function that takes props and returns UI descriptions (usually JSX).',
      'Props are immutable inputs from a parent. A child does not modify props; it can invoke a callback supplied by the parent.',
      'State belongs to a component and represents information that changes over time.',
      'React favors unidirectional data flow: parent to child through props, child to parent through callbacks.',
      'Render is a calculation; commit applies the calculated result to the DOM. Rendering should be pure and have no side effects.',
      'Calling setState only schedules a re-render; do not treat state assignment as immediate for the next line of code.',
      'Two elements with the same type and position are conceptually matched and reused during reconciliation.',
    ],
    code: `function Profile({ user, onFollow }) {
  return (
    <article>
      <h2>{user.name}</h2>
      <button onClick={() => onFollow(user.id)}>
        {user.following ? 'Unfollow' : 'Follow'}
      </button>
    </article>
  );
}

export default function App() {
  const [user, setUser] = useState({ id: 1, name: 'Asha', following: false });
  const toggleFollow = (id) => setUser((current) => ({
    ...current,
    following: !current.following,
  }));

  return <Profile user={user} onFollow={toggleFollow} />;
}`,
    flow: {
      title: 'Parent-child update data flow',
      steps: [
        'Parent owns state',
        'Parent renders child',
        'Props and callback pass down',
        'User action calls callback',
        'Parent updates state',
        'Parent and affected children re-render',
      ],
    },
    diagram: {
      title: 'Where React data lives',
      blocks: ['Props: immutable parent input', 'State: mutable component memory', 'Callback: child-to-parent message', 'Context: shared tree-wide value', 'DOM: committed view'],
    },
  },
  {
    id: 'react-fragments-styling',
    level: 'Basic',
    title: 'Fragments and Styling Strategies',
    summary: 'Return multiple elements without extra DOM and choose a maintainable styling approach.',
    notes: [
      'A Fragment groups multiple children without creating a wrapper DOM node.',
      'Use <></> for ordinary fragments and <Fragment key={id}> when a key is required, especially in lists.',
      'CSS Modules scope class names locally. Utility CSS, CSS-in-JS, Tailwind and class libraries are also valid when consistent.',
      'Use className, not class, and pass inline styles as a camel-cased JavaScript object.',
      'Responsive and theme styles belong in CSS or a design system; inline style is useful for dynamic values.',
      'Use CSS variables for theme and runtime values shared across components.',
    ],
    code: `import { Fragment } from 'react';
import styles from './Card.module.css';

export function List({ groups }) {
  return groups.map((group) => (
    <Fragment key={group.name}>
      <h2>{group.name}</h2>
      {group.items.map((item) => (
        <div key={item.id} className={styles.card} style={{ '--tone': item.color }}>
          {item.title}
        </div>
      ))}
    </Fragment>
  );
}`,
    flow: {
      title: 'Fragment styling decision',
      steps: [
        'Need one logical UI group',
        'Need an extra wrapper element?',
        'No: use Fragment',
        'Need class or key?',
        'Scoped CSS: CSS Module or design system',
      ],
    },
  },
  {
    id: 'react-key-reconciliation',
    level: 'Basic',
    title: 'Keys and List Identity',
    summary: 'Give each list item a stable identity so React preserves the correct state and DOM node.',
    notes: [
      'Keys identify sibling elements in a list. They are not ordinary props.',
      'Use a stable unique ID derived from data. Do not use a newly generated random key on every render.',
      'Index keys are acceptable for static lists that never reorder or add/remove items.',
      'Index keys can move component state to the wrong item after insertion or deletion and can harm reconciliation.',
      'Keys help React match old and new list entries. They do not control sorting, filtering or state ownership themselves.',
      'Do not manually use array indexes as keys for sortable, editable or animated lists.',
    ],
    code: `function TodoRow({ todo, onDelete }) {
  const [draft, setDraft] = useState(todo.title);
  return <li><input value={draft} onChange={(e) => setDraft(e.target.value)} /><button onClick={onDelete}>Delete</button></li>;
}

function Todos({ todos }) {
  return <ul>{todos.map((todo) => <TodoRow key={todo.id} todo={todo} onDelete={() => console.log(todo.id)} />)}</ul>;
}`,
    flow: {
      title: 'How React matches list items',
      steps: [
        'Previous list has keyed entries',
        'New list is rendered',
        'Match each key?',
        'Yes: reuse state and DOM node',
        'New key: create',
        'Missing key: destroy',
      ],
    },
    interview: {
      question: 'Why are keys required in lists, and why not use the array index?',
      answer: 'Keys give React a stable identity to match list items across renders. Indexes can change when items are inserted, deleted or reordered, causing state or DOM to be associated with the wrong item. A stable unique ID is preferred.',
    },
  },
  {
    id: 'react-forms-validation',
    level: 'Basic',
    title: 'Forms, Events and Validation',
    summary: 'Build accessible forms that validate input and handle submit without browser reload.',
    notes: [
      'Prevent the submit default with event.preventDefault() when handling the form in React.',
      'Use label with htmlFor, or wrap inputs in label, and connect error text with aria-describedby.',
      'Client validation improves experience but is not a security boundary; the server must validate again.',
      'A submit function can read React state or FormData. For many fields, a form library reduces boilerplate and state complexity.',
      'Disable duplicate submit only after checking async status and prevent stale duplicate requests.',
      'Return focus to a field or show an announced status after validation failures or successful submission.',
    ],
    code: `export function SignupForm({ onSubmit }) {
  const [errors, setErrors] = useState({});

  async function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const nextErrors = {};
    if (!data.email?.includes('@')) nextErrors.email = 'Enter a valid email';
    if (!data.password || data.password.length < 8) nextErrors.password = 'Use at least 8 characters';
    if (Object.keys(nextErrors).length) return setErrors(nextErrors);
    await onSubmit(data);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="email">Email</label>
      <input id="email" name="email" aria-describedby="email-error" />
      {errors.email && <p id="email-error" role="alert">{errors.email}</p>}
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" />
      {errors.password && <p role="alert">{errors.password}</p>}
      <button type="submit">Create account</button>
    </form>
  );
}`,
    flow: {
      title: 'Accessible form submission',
      steps: [
        'User submits',
        'Prevent browser navigation',
        'Read state or FormData',
        'Validate client-side',
        'Errors?',
        'Yes: show accessible error. No: send and handle server result',
      ],
    },
  },
  {
    id: 'react-state-patterns',
    level: 'Intermediate',
    title: 'State Ownership and Derived State',
    summary: 'Place state at the right level and derive values instead of duplicating state.',
    notes: [
      'Choose the nearest common owner for shared state. Lift it up rather than synchronizing duplicate copies.',
      'Derived values (totals, filtered lists, booleans) should usually be computed during render.',
      'Do not store props in state just to mirror them unless a deliberate initial-only snapshot is required.',
      'Keep state normalized for relational data: entities by ID plus ordered IDs, not deeply duplicated nested structures.',
      'Use objects or arrays immutably: create new containers and update only changed nested values.',
      'State as UI snapshot: store the minimal data needed to display the current UI rather than a full event history.',
      'For expensive derived values, profile first and memoize only proven bottlenecks.',
    ],
    code: `function Checkout({ products }) {
  const [coupon, setCoupon] = useState('');
  const [quantities, setQuantities] = useState(() =>
    Object.fromEntries(products.map((product) => [product.id, 1]))
  );

  const subtotal = products.reduce(
    (sum, product) => sum + product.price * quantities[product.id],
    0
  );
  const discount = coupon === 'SAVE10' ? subtotal * 0.10 : 0;
  const total = subtotal - discount;

  return <><input value={coupon} onChange={(e) => setCoupon(e.target.value.toUpperCase())} /><p>Total: \${total.toFixed(2)}</p></>;
}`,
    flow: {
      title: 'Source versus derived state',
      steps: [
        'Store quantities and coupon',
        'Compute subtotal during render',
        'Compute discount during render',
        'Compute final total',
        'No duplicated total state',
      ],
    },
    diagram: {
      title: 'State placement strategy',
      blocks: ['One child only: local state', 'Several siblings: common parent', 'Whole tree: context or external store', 'Server truth: framework cache/server state', 'DOM truth: ref or uncontrolled input'],
    },
  },
  {
    id: 'react-portals',
    level: 'Intermediate',
    title: 'Portals, Modals and Event Bubbling',
    summary: 'Render outside the DOM hierarchy while preserving React context and event semantics.',
    notes: [
      'A portal from createPortal renders an element into another DOM container, commonly document.body.',
      'The visual UI can leave the parent DOM while remaining a normal React child for state, context and event bubbling.',
      'Use a portal for modals, tooltips, menus and popovers that must escape overflow or stacking contexts.',
      'Restore focus after closing a modal, trap focus while open and make the background inert or inaccessible as appropriate.',
      'Use role="dialog", aria-modal, a title and Escape handling. Avoid using a div solely as a clickable backdrop.',
      'SSR and test environments may not have document; guard browser-only portal code or use framework abstractions.',
    ],
    code: `import { createPortal } from 'react-dom';

export function Modal({ open, title, children, onClose }) {
  if (!open) return null;
  return createPortal(
    <div role="presentation" onMouseDown={onClose}>
      <section role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => e.stopPropagation()}>
        <h2>{title}</h2>{children}<button onClick={onClose}>Close</button>
      </section>
    </div>,
    document.body
  );
}`,
    flow: {
      title: 'Portal modal lifecycle',
      steps: [
        'open becomes true',
        'React builds modal subtree',
        'createPortal targets document.body',
        'Modal visually escapes overflow',
        'React events still bubble through component tree',
        'Close restores focus',
      ],
    },
  },
  {
    id: 'react-higher-order-compound',
    level: 'Intermediate',
    title: 'Composition, Higher-Order Components and Compound Components',
    summary: 'Reuse behavior and build flexible APIs without relying on inheritance.',
    notes: [
      'Composition uses props and children to combine behavior. It is the preferred default reuse mechanism.',
      'Render props pass a render function to share dynamic output behavior.',
      'Higher-order components wrap a component and add props or behavior, but can add prop-name and nesting complexity.',
      'Custom hooks are usually easier for stateful logic reuse than HOCs or render props.',
      'Compound components expose several cooperating pieces, such as Tabs, TabList and TabPanel.',
      'Compound components may share private state with context so users get a readable declarative API.',
    ],
    code: `const TabsContext = createContext(null);

export function Tabs({ defaultValue, children }) {
  const [value, setValue] = useState(defaultValue);
  return <TabsContext.Provider value={{ value, setValue }}>{children}</TabsContext.Provider>;
}

Tabs.Tab = function Tab({ value, children }) {
  const tabs = useContext(TabsContext);
  return <button aria-selected={tabs.value === value} onClick={() => tabs.setValue(value)}>{children}</button>;
};

Tabs.Panel = function Panel({ value, children }) {
  const tabs = useContext(TabsContext);
  return tabs.value === value ? <div role="tabpanel">{children}</div> : null;
};`,
    flow: {
      title: 'Compound component communication',
      steps: [
        'Tabs owns selected value',
        'Provider shares state',
        'Tab reads context',
        'Click dispatches setValue',
        'Provider re-renders',
        'Matching Panel appears',
      ],
    },
  },
  {
    id: 'react-context-props',
    level: 'Intermediate',
    title: 'Context: Scope and Performance',
    summary: 'Share non-urgent cross-cutting values without prop drilling while controlling re-renders.',
    notes: [
      'Context solves prop drilling but is not an automatic global state solution.',
      'A provider value changing causes every context consumer to schedule a render, even if a component uses memo.',
      'Memoize provider values containing objects, split context by responsibility and isolate frequently changing values.',
      'Do not put server-fetched data in broad app context; use a cache or framework data primitive when appropriate.',
      'Theme, locale, authentication identity and feature configuration are common context candidates.',
      'If many consumers need independent fine-grained updates, an external store or reducer boundary may be better.',
    ],
    code: `const ThemeContext = createContext('light');

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function ThemeButton() {
  const { theme, setTheme } = useContext(ThemeContext);
  return <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme}</button>;
}`,
    flow: {
      title: 'Context update fan-out',
      steps: [
        'Provider state changes',
        'Provider re-renders',
        'Context value changes',
        'All consumers are scheduled',
        'Split or memoize to reduce affected work',
      ],
    },
  },
  {
    id: 'react-data-fetching',
    level: 'Intermediate',
    title: 'Data Fetching, Caching and Race Conditions',
    summary: 'Load data safely and prevent stale responses from overwriting newer UI state.',
    notes: [
      'Move network side effects into Effects only in client-only React; frameworks and cache libraries often provide better primitives.',
      'Track loading and error states explicitly. Abort stale requests during cleanup or ignore results after unmount.',
      'Normalize or invalidate caches after mutations. A successful POST, PUT or DELETE should update or invalidate relevant cached queries.',
      'Use SWR or TanStack Query for deduplication, retries, background refresh and caching in complex applications.',
      'Prevent stale response races by using request IDs or abort controllers, especially in search and filters.',
      'Render optimistic updates only with rollback and clear error handling.',
    ],
    code: `import { useEffect, useState } from 'react';

export function SearchResults({ query }) {
  const [result, setResult] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) return;
    const controller = new AbortController();
    setError(null);
    fetch('/api/search?q=' + encodeURIComponent(query), { signal: controller.signal })
      .then((response) => response.json())
      .then(setResult)
      .catch((cause) => { if (cause.name !== 'AbortError') setError(cause); });
    return () => controller.abort();
  }, [query]);

  if (error) return <p role="alert">Search failed.</p>;
  return <ul>{result.map((item) => <li key={item.id}>{item.title}</li>)}</ul>;
}`,
    flow: {
      title: 'Preventing stale search responses',
      steps: [
        'query changes',
        'Cleanup aborts previous request',
        'New request starts',
        'Old response cannot update state',
        'Current response updates result',
      ],
    },
  },
  {
    id: 'react-suspense-transitions',
    level: 'Intermediate',
    title: 'Suspense and Concurrent Transitions',
    summary: 'Separate urgent updates from deferred work and display loading boundaries intentionally.',
    notes: [
      'Suspense lets React pause UI rendering until lazy components or framework-supported content is ready.',
      'A boundary shows fallback content while a suspended subtree is unavailable.',
      'Place boundaries close to the part that may suspend, so loading states do not hide unrelated working UI.',
      'useTransition marks state updates as non-urgent and exposes isPending; it keeps urgent input updates responsive.',
      'useDeferredValue defers a derived value, useful for expensive rendering triggered by fast input changes.',
      'startTransition does not track an async network promise itself; frameworks or Suspense integrations determine the suspended result.',
    ],
    code: `import { lazy, Suspense, useDeferredValue, useState } from 'react';
const Chart = lazy(() => import('./Chart'));

export function Dashboard({ items }) {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const visible = items.filter((item) => item.name.includes(deferredQuery));

  return <>
    <input value={query} onChange={(event) => setQuery(event.target.value)} />
    <Suspense fallback={<p>Loading chart…</p>}><Chart items={visible} /></Suspense>
  </>;
}`,
    flow: {
      title: 'Urgent input and deferred rendering',
      steps: [
        'User types urgent input',
        'Controlled value updates immediately',
        'Deferred value lags behind',
        'Expensive filtered render uses deferred value',
        'Suspense fallback covers only its subtree',
      ],
    },
  },
  {
    id: 'react-accessibility',
    level: 'Intermediate',
    title: 'Accessibility and Keyboard UX',
    summary: 'Build components that assistive technologies and keyboard users can understand and operate.',
    notes: [
      'Use semantic HTML first: button, a, input, nav, main, article and dialog when they accurately describe behavior.',
      'Do not add click handlers to a div; use a button or keyboard-accessible link and implement Enter/Space behavior intentionally.',
      'Every image needs meaningful alt text or alt="" for decorative images. Every control needs an accessible name.',
      'Use aria-invalid and aria-describedby for validation, aria-expanded and aria-controls for disclosure UIs.',
      'Manage focus for route changes, dialogs and removed items. Return focus after closing overlays.',
      'Do not rely on color alone. Maintain sufficient contrast and visible keyboard focus.',
      'Test with keyboard navigation and a screen reader, plus automated tools such as axe as a supplement, not a substitute.',
    ],
    code: `export function Accordion({ items }) {
  const [openId, setOpenId] = useState(null);
  return items.map((item) => {
    const open = openId === item.id;
    return <section key={item.id}>
      <h3><button
        aria-expanded={open}
        aria-controls={'panel-' + item.id}
        onClick={() => setOpenId(open ? null : item.id)}
      >{item.title}</button></h3>
      <div id={'panel-' + item.id} role="region" hidden={!open}>{item.content}</div>
    </section>;
  });
}`,
    flow: {
      title: 'Accessible disclosure interaction',
      steps: [
        'Semantic button receives focus',
        'User presses Enter or Space',
        'State toggles',
        'aria-expanded updates',
        'Controlled panel is shown or hidden',
      ],
    },
  },
  {
    id: 'react-testing',
    level: 'Intermediate',
    title: 'Testing React Applications',
    summary: 'Test behavior users experience, while keeping tests stable and fast.',
    notes: [
      'The testing pyramid includes unit tests, component integration tests and a smaller set of end-to-end browser tests.',
      'Use Testing Library queries by role and accessible name; avoid implementation-dependent class or component internals.',
      'Mock network boundaries and browser APIs at the edge, not every internal function.',
      'Use userEvent rather than fireEvent for realistic interactions; await async UI updates.',
      'Test loading, success, validation and error states. Include keyboard and focus behavior for interactive components.',
      'Use Vitest or Jest as the runner and Mock Service Worker for realistic HTTP interception.',
      'Snapshot tests are brittle for full UI; prefer assertions on meaningful behavior and accessible output.',
    ],
    code: `import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { Login } from './Login';

test('submits a valid login', async () => {
  const submit = vi.fn();
  render(<Login onSubmit={submit} />);
  await userEvent.type(screen.getByRole('textbox', { name: /email/i }), 'a@b.com');
  await userEvent.type(screen.getByLabelText(/password/i), 'secret123');
  await userEvent.click(screen.getByRole('button', { name: /sign in/i }));
  expect(submit).toHaveBeenCalledWith({ email: 'a@b.com', password: 'secret123' });
});`,
    flow: {
      title: 'Behavior test loop',
      steps: [
        'Render the component',
        'Find controls by accessible role',
        'Perform a realistic user action',
        'Wait for async UI',
        'Assert visible behavior or boundary call',
      ],
    },
  },
  {
    id: 'react-virtual-dom-reconciliation',
    level: 'Advanced',
    title: 'Virtual DOM and Reconciliation',
    summary: 'Explain how React compares UI descriptions and commits only necessary DOM changes.',
    notes: [
      'React elements are plain immutable descriptions: type, props and children. A JSX element is not the DOM node itself.',
      'The virtual DOM is a conceptual tree of React elements. React reconciles it against the previous tree.',
      'A type or key change can replace a component and reset local state. A stable type and key preserve the instance.',
      'Reconciliation is not the same as diffing HTML. React uses type and position/key heuristics for a predictable linear algorithm.',
      'A re-render runs render functions and creates a new element tree; commit includes mutation, layout effects and passive effects.',
      'The DOM is expensive to mutate, so batching and a minimal commit help. Correctness should drive implementation before micro-optimization.',
    ],
    code: `function Tree({ view }) {
  return view === 'profile'
    ? <Profile key="profile" />
    : <Settings key="settings" />;
}

// JSX: <Profile key="profile" /> creates a React element.
// React matches this element to the previous type/key before reusing work.`,
    flow: {
      title: 'Render and reconcile pipeline',
      steps: [
        'State or props change',
        'Render a new React element tree',
        'Diff against previous tree by type and key',
        'Reuse, update or create instances',
        'Commit mutations to DOM',
        'Run layout and passive effects',
      ],
    },
    diagram: {
      title: 'React update model',
      blocks: ['Trigger: state, props or context', 'Render: create UI descriptions', 'Reconcile: match old/new work', 'Commit: apply DOM/refs/effects', 'Browser: paint'],
    },
    interview: {
      question: 'What happens during reconciliation?',
      answer: 'React compares newly rendered elements with the previous tree using element type and key, identifies reused or replaced component instances, computes DOM mutations and commits them. Stable keys and types preserve state; changed types or keys replace the old instance.',
    },
  },
  {
    id: 'react-fiber-concurrency',
    level: 'Advanced',
    title: 'Fiber and Concurrent Rendering',
    summary: 'Understand React work units, interruptible rendering and priorities.',
    notes: [
      'Fiber is React’s internal linked, unit-of-work representation of components. It enables scheduling and incremental work.',
      'A work-in-progress tree lets React prepare a render while retaining the previously committed tree.',
      'Concurrent rendering can prepare more than one render and may discard work that is not committed.',
      'Updates have priorities: urgent input/hover work is more responsive, while transitions can defer expensive work.',
      'Only the committed UI becomes visible. Side effects belong in commit/effects rather than render.',
      'Strict Mode development checks may call components or Effects extra to reveal impure or missing-cleanup logic; production behavior differs.',
    ],
    code: `import { startTransition, useState } from 'react';

export function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  function update(event) {
    const value = event.target.value;
    setQuery(value); // urgent
    startTransition(() => setResults(expensiveFilter(value))); // can be deferred
  }
  return <input value={query} onChange={update} />;
}`,
    flow: {
      title: 'Concurrent update scheduling',
      steps: [
        'Urgent input update is scheduled',
        'Transition update is lower priority',
        'React prepares work incrementally',
        'Older work may be discarded',
        'Commit the preferred result',
      ],
    },
  },
  {
    id: 'react-hooks-internals',
    level: 'Advanced',
    title: 'Hooks Internals and Rules',
    summary: 'Explain hook ordering, state queues and why hook calls cannot live in conditions or loops.',
    notes: [
      'React associates hook calls with a component Fiber in the order they execute. Names are not the storage keys.',
      'Changing hook order breaks association between state/effects and hook slots; this is why hooks need stable call order.',
      'The Rules of Hooks forbid hooks in conditional or loop bodies and call hooks outside custom hook boundaries.',
      'useState updates are queued. State updates in the same render batch are processed in order, and functional updates receive previous queued state.',
      'Effect dependencies are shallow identity comparisons: primitives compare by value and objects/functions compare by reference.',
      'Custom hooks compose hook calls and follow the same rules. They share logic, not shared state.',
    ],
    code: `function Counter() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  useEffect(() => {
    document.title = 'Count: ' + count;
  }, [count]);

  return <button onClick={addThree}>{count}</button>;
}`,
    flow: {
      title: 'Functional state queue',
      steps: [
        'Three functional updates queue',
        'React processes c => c + 1',
        'Queue passes current value forward',
        'Final state is count + 3',
        'Effect dependency count changes',
      ],
    },
    interview: {
      question: 'Why must hooks be called at the top level?',
      answer: 'React matches hook state and effects by call position in a stable hook list. A condition or loop can change that order between renders, mixing or losing state and effect associations. Top-level calls preserve a stable sequence.',
    },
  },
  {
    id: 'react-memoization',
    level: 'Advanced',
    title: 'Deep Memoization and Referencing',
    summary: 'Use React.memo, useMemo, useCallback and transitions without masking wasted work or stale closures.',
    notes: [
      'React.memo compares props shallowly and skips a child render only when all relevant props are referentially equal.',
      'useCallback memoizes a function identity. useMemo memoizes a computed value. Neither guarantees the work is never recomputed.',
      'Memoization is useful for expensive child trees or stable callback dependencies, not for every component.',
      'Inline object and array props defeat shallow memo by changing identity each render unless they are memoized or primitive.',
      'Measure with React DevTools Profiler and browser tracing before optimizing.',
      'Large virtualized lists, state isolation and moving state close to where it changes often outperform blanket memoization.',
    ],
    code: `const HeavyRow = memo(function HeavyRow({ row, onOpen }) {
  return <button onClick={() => onOpen(row.id)}>{row.name}</button>;
});

export function List({ rows }) {
  const [query, setQuery] = useState('');
  const visible = useMemo(() => rows.filter((row) => row.name.includes(query)), [rows, query]);
  const openRow = useCallback((id) => console.log(id), []);
  return <>{visible.map((row) => <HeavyRow key={row.id} row={row} onOpen={openRow} />)}</>;
}`,
    flow: {
      title: 'Memoized child decision',
      steps: [
        'Parent rerenders',
        'React compares memoized child props',
        'Every relevant prop shallowly equal?',
        'Yes: skip child render',
        'No: render child',
        'Continue reconciliation',
      ],
    },
  },
  {
    id: 'react-server-components',
    level: 'Advanced',
    title: 'React Server Components and Client Boundaries',
    summary: 'Separate server-only work and client interactivity in framework-supported React architectures.',
    notes: [
      'React Server Components execute on the server and can read databases, filesystem resources or server secrets directly.',
      'Client Components run the interactive React model and may hydrate; they cannot access server-only secrets or modules accidentally included by a framework.',
      'Mark a module with "use client" only when it needs hooks, browser APIs or event handlers. Imported children may remain server-rendered depending on framework architecture.',
      'Props crossing the server/client boundary must be serializable: plain data, not functions or live class instances.',
      'Server Components can stream UI and keep server dependencies out of the browser bundle.',
      'Use Server Actions or framework mutation APIs for typed mutations when supported; validate every server operation again.',
    ],
    code: `// app/Profile.tsx — server component in Next.js
import { db } from '@/lib/db';
import { FollowButton } from './FollowButton';

export default async function Profile({ id }) {
  const user = await db.user.findUnique({ where: { id } });
  return <><h1>{user.name}</h1><FollowButton userId={user.id} /></>;
}

// FollowButton.tsx
'use client';
export function FollowButton({ userId }) {
  const [following, setFollowing] = useState(false);
  return <button onClick={() => setFollowing((v) => !v)}>{following ? 'Unfollow' : 'Follow'} {userId}</button>;
}`,
    flow: {
      title: 'Server-to-client rendering boundary',
      steps: [
        'Server renders server component',
        'Server reads data or secrets',
        'Server produces serializable props',
        'Client boundary hydrates interactivity',
        'Browser-only events update client state',
      ],
    },
    interview: {
      question: 'How do Server Components differ from Client Components?',
      answer: 'Server Components run on the server, can access server resources and do not need to ship their implementation to the browser. Client Components run interactive React code and are eligible for hydration. Props across the boundary must be serializable, and framework-level "use client" declarations mark the boundary.',
    },
  },
  {
    id: 'react-actions-forms',
    level: 'Advanced',
    title: 'Actions, Optimistic UI and Mutation States',
    summary: 'Coordinate mutations, pending states and optimistic updates with framework or React 19 patterns.',
    notes: [
      'An Action is an async function used to perform and coordinate mutations and their UI states.',
      'useActionState handles the state/result of an action; useFormStatus reads pending state for a form descendant.',
      'useOptimistic renders a temporary optimistic snapshot while the real mutation is pending, then reconciles or rolls back.',
      'Disable duplicate submission and associate pending state with the mutation and form context.',
      'Mutations must validate on the server, enforce authorization and use idempotency or conflict handling where appropriate.',
      'After success, revalidate server data or update a cache key; after failure, restore the previous UI and preserve input.',
    ],
    code: `import { useOptimistic, useState } from 'react';

export function MessageList({ messages, send }) {
  const [saved, setSaved] = useState(messages);
  const [optimistic, addOptimistic] = useOptimistic(saved, (list, text) => [...list, { id: 'pending', text }]);

  async function submit(formData) {
    const text = formData.get('text');
    addOptimistic(text);
    const created = await send(text);
    setSaved((list) => [...list, created]);
  }

  return <><form action={submit}><input name="text" required /><button>Send</button></form>{optimistic.map((m) => <p key={m.id}>{m.text}</p>)}</>;
}`,
    flow: {
      title: 'Optimistic mutation lifecycle',
      steps: [
        'Submit mutation',
        'Render optimistic state immediately',
        'Send action to server',
        'Success: commit saved result and revalidate',
        'Failure: rollback or show error',
      ],
    },
  },
  {
    id: 'react-hydration-suspense-ssr',
    level: 'Advanced',
    title: 'SSR, Hydration and Streaming',
    summary: 'Explain server rendering, event attachment, hydration mismatches and streamed HTML.',
    notes: [
      'SSR generates initial HTML on the server for fast content delivery and search crawling.',
      'Hydration attaches React event handlers and state to server-rendered markup instead of replacing the whole DOM.',
      'Server and first client render must produce matching markup. Random values, browser-only APIs and locale differences cause mismatches.',
      'useEffect browser setup is not available during SSR. Guard browser APIs or use framework hydration-safe patterns.',
      'Streaming sends HTML progressively and can reveal a Suspense boundary fallback before later content is ready.',
      'Selective hydration lets interaction-ready islands hydrate before all streamed work is complete.',
    ],
    code: `export function DateLabel({ iso }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <time dateTime={iso}>{iso}</time>;
  return <time dateTime={iso}>{new Intl.DateTimeFormat().format(new Date(iso))}</time>;
}`,
    flow: {
      title: 'Hydration lifecycle',
      steps: [
        'Server renders HTML',
        'Browser displays HTML quickly',
        'Client loads React',
        'Hydration matches markup',
        'Effects attach browser-only behavior',
        'Future updates use normal reconciliation',
      ],
    },
  },
  {
    id: 'react-state-management',
    level: 'Advanced',
    title: 'External State Management and Store Selection',
    summary: 'Compare local state, context, reducers and external stores, and choose based on update patterns.',
    notes: [
      'Start with local state and context. Add an external store only when it solves state sharing, derivation or update complexity.',
      'Redux Toolkit is useful for strict event-driven architecture, normalized data and middleware, but is not mandatory for every app.',
      'Zustand provides small mutable-looking stores with subscriptions and minimal boilerplate; Jotai/Recoil-style atoms derive fine-grained state.',
      'TanStack Query manages server state and caches; do not copy query results into Redux merely to duplicate it.',
      'Stores should expose stable actions, selectors and predictable updates. Derive values in selectors rather than copying them into state.',
      'Measure subscription scope and use equality/selector APIs to prevent unrelated re-renders.',
    ],
    code: `import { create } from 'zustand';

const useCartStore = create((set) => ({
  items: [],
  add: (item) => set((state) => ({ items: [...state.items, item] })),
  clear: () => set({ items: [] }),
}));

export function CartCount() {
  const count = useCartStore((state) => state.items.length);
  return <p>{count} items</p>;
}`,
    flow: {
      title: 'Store update path',
      steps: [
        'UI calls store action',
        'Store calculates next state',
        'Subscribers compare selected result',
        'Selected result changed?',
        'Yes: React rerenders consumer',
      ],
    },
  },
  {
    id: 'react-performance-profiling',
    level: 'Advanced',
    title: 'Performance Profiling and Optimization',
    summary: 'Diagnose slow interaction cost and apply targeted fixes from layout, rendering and network evidence.',
    notes: [
      'Profile before and after changes. React DevTools Profiler identifies expensive component renders; browser tracing identifies paint, layout and network cost.',
      'Move state closer to its consumers to avoid updating large subtrees.',
      'Window large lists, virtualize tables/grids and paginate or stream large datasets.',
      'Code-split routes/heavy components and preload only likely interactions. Avoid waterfalls by parallelizing or transferring server data.',
      'Use CSS for visual-only updates and the browser for animations where appropriate instead of repeatedly rerendering React.',
      'Debounce typing only for expensive network work; use deferred values or transitions for expensive UI work rather than blindly delaying input.',
    ],
    code: `import { startTransition, useState } from 'react';

export function Filter({ data }) {
  const [query, setQuery] = useState('');
  function onChange(event) {
    setQuery(event.target.value); // urgent
    startTransition(() => {
      // lower-priority expensive filtering should keep input responsive
    });
  }
  return <input value={query} onChange={onChange} />;
}`,
    flow: {
      title: 'Evidence-driven performance workflow',
      steps: [
        'Measure a slow interaction',
        'Identify render, network or paint cost',
        'Choose the narrowest fix',
        'Apply and remeasure',
        'Improved?',
        'Yes: keep and document. No: revert or profile deeper',
      ],
    },
  },
  {
    id: 'react-security',
    level: 'Advanced',
    title: 'Security in React Applications',
    summary: 'Prevent injection, authentication mistakes and unsafe data exposure in client and server code.',
    notes: [
      'React escapes text rendered in JSX, reducing cross-site scripting from ordinary dynamic strings.',
      'dangerouslySetInnerHTML can introduce XSS. Sanitize server-generated HTML with a trusted library and strict policy, or avoid it.',
      'Never trust URL, storage or API data. Validate and authorize server-side; client checks are usability, not security.',
      'Do not store secrets or private data in client code or localStorage if they require protection. Use secure server sessions and CSRF protection.',
      'Sanitize URLs, validate protocol (especially javascript:) and avoid insecure target=_blank combinations.',
      'Avoid leaking sensitive props or data into client bundles, logs, source maps or the DOM.',
      'Set CSP, secure cookies, CORS and CORS credentials rules at the server boundary.',
    ],
    code: `// Prefer escaped text.
const label = '<img src=x onerror=alert(1)>';
return <p>{label}</p>; // text, not executable HTML

// Dangerous and only acceptable after strict sanitization by the trusted server or library.
// <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />`,
    flow: {
      title: 'Rendering untrusted content safely',
      steps: [
        'Receive untrusted content',
        'Use normal JSX text?',
        'Yes: React escapes it',
        'Need raw HTML?',
        'Sanitize and enforce CSP',
        'Authorize and validate again on server',
      ],
    },
    interview: {
      question: 'Is React automatically safe from XSS?',
      answer: 'React escapes ordinary text interpolation, but it does not make every integration safe. dangerouslySetInnerHTML, unsafe URLs, third-party components and server/client secret boundaries can introduce XSS or data exposure. Raw HTML must be strictly sanitized, and authorization and validation must remain server-side.',
    },
  },
  {
    id: 'react-routing-code-splitting',
    level: 'Advanced',
    title: 'Routing, Navigation and Code Splitting',
    summary: 'Build route-aware applications with stable URLs, loading states and focused bundles.',
    notes: [
      'Use a framework or router for nested routes, URL params, query state, redirects, not-found pages and route-level loading/error boundaries.',
      'Navigation links are accessible links, while commands that do not navigate should remain buttons.',
      'Lift route state into the URL when it should be shareable, back/forward navigable or bookmarkable.',
      'Code split route modules or heavy components with lazy import; show Suspense fallback UI and preload likely destinations.',
      'Cancel or ignore stale route data and restore sensible focus after navigation.',
      'Protect routes in the server/framework, not with hidden client links only. Client route guards improve UX but do not enforce authorization.',
    ],
    code: `import { lazy, Suspense } from 'react';
const Admin = lazy(() => import('./pages/Admin'));

export function RoutesExample({ path }) {
  if (path === '/admin') {
    return <Suspense fallback={<p>Loading admin…</p>}><Admin /></Suspense>;
  }
  return <h1>Home</h1>;
}`,
    flow: {
      title: 'Route navigation and lazy loading',
      steps: [
        'User follows route link',
        'Router changes URL',
        'Map route to component',
        'Lazy chunk loads',
        'Suspense shows fallback',
        'Route renders and focus updates',
      ],
    },
  },
  {
    id: 'react-app-architecture',
    level: 'Advanced',
    title: 'Component Architecture and Project Structure',
    summary: 'Organize React code around features and boundaries instead of only file types.',
    notes: [
      'Separate pure UI components, stateful feature containers, server boundaries, API adapters and infrastructure modules.',
      'Feature-folder structure keeps routes, components, hooks and tests for one capability together.',
      'Keep components small by responsibility, not by an arbitrary line count. Prefer explicit props and stable public interfaces.',
      'Use colocated state and data fetching; move global state only when the update actually spans distant features.',
      'Create design-system primitives for repeated visual behavior and domain components for business meaning.',
      'Avoid deep prop drilling and cross-feature imports. Expose APIs through feature barrels or explicit modules only when useful.',
      'Document ownership, invariants and server/client boundaries as architecture decisions.',
    ],
    code: `src/
  features/
    auth/
      components/
      hooks/
      api.ts
      authStore.ts
      auth.test.tsx
    checkout/
      components/
      actions.ts
      CheckoutPage.tsx
  components/     // shared design primitives
  lib/            // framework-neutral utilities
  app/            // routes and server boundaries`,
    flow: {
      title: 'Feature-oriented dependency flow',
      steps: [
        'Route imports feature page',
        'Page composes feature components',
        'Feature reads store, server action or API',
        'Shared primitives provide UI building blocks',
        'Tests verify feature behavior',
      ],
    },
  },
];
