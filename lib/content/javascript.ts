import type { Topic } from '@/lib/types';

export const javascriptTopics: Topic[] = [
  {
    id: 'js-variables',
    level: 'Basic',
    title: 'Variables and Data Types',
    summary: 'Store values with let, const and var, and understand the built-in types JavaScript works with.',
    notes: [
      'Primitive types: string, number, bigint, boolean, undefined, null and symbol.',
      'Objects (including arrays and functions) are a separate reference type.',
      'let is block-scoped and can be reassigned. const is block-scoped and cannot be reassigned, though the contents of an object or array it holds can still change.',
      'var is function-scoped and hoisted. Prefer let and const in modern code.',
      'typeof tells you a value type. typeof null returns "object", a long-standing quirk.',
    ],
    code: `let score = 10;       // can be reassigned
const name = 'Ava';   // cannot be reassigned
var legacy = 'old';   // function-scoped, avoid in new code

score = 12;           // allowed
// name = 'Bo';       // TypeError: Assignment to constant variable.

console.log(typeof score); // "number"
console.log(typeof name);  // "string"
console.log(typeof null);  // "object" (historical quirk)`,
    flow: {
      title: 'Choosing a declaration keyword',
      steps: [
        'Need to store a value',
        'Will the variable be reassigned?',
        'Yes: use let',
        'No: use const (default)',
        'Avoid var in new code',
      ],
    },
  },
  {
    id: 'js-operators',
    level: 'Basic',
    title: 'Operators and Type Coercion',
    summary: 'Combine values with arithmetic, comparison and logical operators, and avoid surprises from automatic type conversion.',
    notes: [
      'Arithmetic: + - * / % ** plus increment ++ and decrement --.',
      'Prefer === and !== (strict equality). They never convert types, unlike == and !=.',
      'Falsy values: false, 0, -0, 0n, "", null, undefined and NaN. Everything else is truthy.',
      '|| returns the first truthy operand. && returns the first falsy operand. ?? returns the right side only when the left side is null or undefined.',
      '?. (optional chaining) returns undefined instead of throwing when a property is missing.',
    ],
    code: `console.log(1 + '2');      // "12"  number is converted to string
console.log('5' * '2');    // 10    strings are converted to numbers
console.log(0 == '');      // true  loose equality converts types
console.log(0 === '');     // false strict equality never converts

const user = { profile: null };
console.log(user.profile?.name);            // undefined, no error
console.log(user.profile?.name ?? 'Guest'); // "Guest"
console.log(0 || 'default');                // "default" (0 is falsy)
console.log(0 ?? 'default');                // 0 (only null/undefined trigger ??)`,
    flow: {
      title: 'How a comparison is evaluated',
      steps: [
        'Expression is evaluated',
        'Are both sides the same type?',
        'Yes: compare values directly',
        'No: === returns false immediately',
        'Result is a boolean or a value',
      ],
    },
  },
  {
    id: 'js-control-flow',
    level: 'Basic',
    title: 'Conditionals and Loops',
    summary: 'Make decisions with if, else and switch, and repeat work with for, for...of and for...in.',
    notes: [
      'if / else if / else runs the first block whose condition is truthy.',
      'switch compares with === and needs break, otherwise execution falls through to the next case.',
      'The ternary condition ? a : b is a short if-else that returns a value.',
      'for loops a known number of times. for...of loops over the values of an iterable such as an array or string. for...in loops over object keys.',
      'break leaves the loop. continue skips to the next iteration.',
    ],
    code: `const hour = 14;
if (hour < 12) {
  console.log('Morning');
} else if (hour < 18) {
  console.log('Afternoon'); // this one runs
} else {
  console.log('Evening');
}

const fruits = ['apple', 'banana'];
for (const fruit of fruits) console.log(fruit);

for (let i = 0; i < 3; i++) {
  if (i === 1) continue; // skip 1
  console.log('i =', i);  // logs 0, then 2
}`,
    flow: {
      title: 'A for loop step by step',
      steps: [
        'Initialise i = 0',
        'i < length?',
        'Run the loop body',
        'Increment i++',
        'Condition false: exit loop',
      ],
    },
  },
  {
    id: 'js-functions',
    level: 'Basic',
    title: 'Functions',
    summary: 'Package reusable logic into functions, pass inputs as parameters and return results.',
    notes: [
      'Function declarations are hoisted, so you can call them above the line where they are written.',
      'Function expressions and arrow functions stored in const or let are not hoisted.',
      'Default parameters apply when the argument is undefined.',
      'return sends a value back to the caller. Without return, the result is undefined.',
      'Each call creates its own local scope for its parameters and variables.',
      'Arrow functions are concise and do not have their own this (covered in the Prototypes and Classes topic).',
    ],
    code: `function add(a, b = 0) {   // declaration with a default parameter
  return a + b;
}

const double = (n) => n * 2;  // arrow function
const square = n => n * n;    // parentheses optional for one parameter

console.log(add(2, 3));  // 5
console.log(add(4));     // 4
console.log(double(7));  // 14
console.log(square(5));  // 25`,
    flow: {
      title: 'What happens when add(2, 3) is called',
      steps: [
        'Call add(2, 3)',
        'Create a new local scope',
        'Bind a = 2 and b = 3',
        'Run the function body',
        'Has a return statement?',
        'Caller receives the value',
      ],
    },
  },
  {
    id: 'js-arrays-objects',
    level: 'Intermediate',
    title: 'Arrays and Objects',
    summary: 'Work with ordered lists and key-value objects using the array methods you will use every day.',
    notes: [
      'Arrays are ordered lists. Objects are collections of key-value pairs.',
      'map returns a new array with every item transformed.',
      'filter keeps the items that pass a test. find returns the first match.',
      'reduce folds an array into a single value using an accumulator.',
      'some returns true if any item matches. every returns true only if all items match.',
      'Object.keys, Object.values and Object.entries turn an object into an array you can loop over.',
      'push, pop and sort mutate the original array. map, filter and slice return new arrays instead.',
    ],
    code: `const products = [
  { name: 'Pen', price: 10, inStock: true },
  { name: 'Book', price: 25, inStock: false },
  { name: 'Bag', price: 40, inStock: true },
];

const inStockNames = products
  .filter((p) => p.inStock)
  .map((p) => p.name);                         // ['Pen', 'Bag']

const total = products.reduce((sum, p) => sum + p.price, 0); // 75

const book = products.find((p) => p.name === 'Book');       // the Book object`,
    flow: {
      title: 'Transforming a product list',
      steps: [
        'Start with the products array',
        'filter: keep in-stock items',
        'map: take out just the names',
        'reduce: add up prices',
        'Final result',
      ],
    },
  },
  {
    id: 'js-scope-closures',
    level: 'Intermediate',
    title: 'Scope, Closures and Hoisting',
    summary: 'Understand where variables live and how a function can remember variables from where it was created.',
    notes: [
      'Scope decides where a variable is visible: global, function or block.',
      'Lexical scope means inner functions can read variables defined in outer functions.',
      'A closure is a function that keeps access to its outer variables even after the outer function has returned.',
      'Hoisting: var declarations move up and start as undefined. let and const are hoisted too, but they cannot be read before their line runs (temporal dead zone).',
      'Closures power private state, factory functions, event handlers and memoization.',
      'Pitfall: var inside a loop shares one variable across iterations. let creates a fresh binding for each iteration.',
    ],
    code: `function makeCounter() {
  let count = 0;              // private to the closure
  return {
    increment() {
      count += 1;
      return count;
    },
    value() {
      return count;
    },
  };
}

const counter = makeCounter();
counter.increment();           // 1
counter.increment();           // 2
console.log(counter.value());  // 2
// console.log(count);         // ReferenceError: count is not defined`,
    flow: {
      title: 'How the counter closure works',
      steps: [
        'makeCounter() is called',
        'count is created in its scope',
        'Returns methods that use count',
        'Outer call finishes',
        'Methods still read count (closure)',
      ],
    },
  },
  {
    id: 'js-destructuring-modules',
    level: 'Intermediate',
    title: 'Destructuring, Spread and Modules',
    summary: 'Unpack values, copy and combine data with spread, and split code across files with ES modules.',
    notes: [
      'Destructuring unpacks values: const { name } = user; and const [first] = list;',
      'Rename and default while destructuring: const { age: years = 18 } = user;',
      'Spread ... expands arrays and objects. Spreading an object makes a shallow copy.',
      'Rest ... gathers the remaining items: const [head, ...tail] = list;',
      'export shares values from a file. import brings them in. Default exports need no braces.',
      'Each module has its own scope, runs in strict mode and is evaluated only once, then cached.',
    ],
    code: `// math.js
export const PI = 3.14;
export function area(r) {
  return PI * r * r;
}
export default function describe() {
  return 'Math helpers';
}

// app.js
import describe, { area, PI } from './math.js';

const user = { name: 'Lee', age: 28, city: 'Pune' };
const { name, age: years } = user;   // name = 'Lee', years = 28
const copy = { ...user, age: 29 };   // shallow copy with age changed
const [first, ...rest] = [1, 2, 3];  // first = 1, rest = [2, 3]`,
    flow: {
      title: 'How a module is loaded',
      steps: [
        'Module file is imported',
        'Module runs once and is cached',
        'Named and default exports are bound',
        'Values destructured into variables',
        'Used in application code',
      ],
    },
  },
  {
    id: 'js-async',
    level: 'Intermediate',
    title: 'Promises and async/await',
    summary: 'Handle work that finishes later, such as network requests and timers, without blocking the rest of your code.',
    notes: [
      'A Promise is pending until it is fulfilled (success) or rejected (error).',
      '.then handles success, .catch handles errors, and .finally always runs.',
      'An async function always returns a Promise, even when it returns a plain value.',
      'await pauses only the async function, not the whole program.',
      'Wrap await calls in try/catch to handle errors in async/await style.',
      'Promise.all runs tasks in parallel and waits for all of them. Promise.allSettled reports the result of each one.',
      'Forgetting await gives you the Promise itself, not the value inside it.',
    ],
    code: `function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve({ id, name: 'Ana' });
      else reject(new Error('Bad id'));
    }, 500);
  });
}

async function showUser() {
  try {
    const user = await fetchUser(1);
    console.log(user.name);      // "Ana" after about 500 ms
  } catch (err) {
    console.error(err.message);  // runs if the Promise rejects
  } finally {
    console.log('done');          // always runs
  }
}

showUser();`,
    flow: {
      title: 'Lifecycle of an await',
      steps: [
        'Call async function',
        'await a pending Promise',
        'Settled yet?',
        'Resolved: value goes to the variable',
        'Rejected: catch block handles it',
        'finally always runs',
      ],
    },
  },
  {
    id: 'js-event-loop',
    level: 'Advanced',
    title: 'Event Loop, Call Stack and Task Queues',
    summary: 'Learn why JavaScript runs in a particular order, even when callbacks are scheduled for later.',
    notes: [
      'JavaScript runs one piece of code at a time on the call stack (single-threaded).',
      'Browser and Node APIs such as timers, fetch and DOM events run outside the stack and queue their callbacks.',
      'Promise callbacks go to the microtask queue. setTimeout and event callbacks go to the task (macrotask) queue.',
      'When the stack is empty, the event loop drains every microtask first, then runs one task, and repeats.',
      'setTimeout(fn, 0) does not run immediately. It waits until the stack is clear.',
      'Long synchronous loops block rendering and input, so heavy work should be split into smaller chunks.',
    ],
    code: `console.log('1 sync');
setTimeout(() => console.log('4 timeout (macrotask)'), 0);
Promise.resolve().then(() => console.log('3 promise (microtask)'));
console.log('2 sync');

// Output order:
// 1 sync
// 2 sync
// 3 promise (microtask)
// 4 timeout (macrotask)`,
    flow: {
      title: 'The event loop cycle',
      steps: [
        'Run synchronous code on the call stack',
        'Async APIs register their callbacks',
        'Call stack empty?',
        'Drain all microtasks (Promises)',
        'Run one task (timers, events)',
        'Repeat forever',
      ],
    },
  },
  {
    id: 'js-classes-prototypes',
    level: 'Advanced',
    title: 'Prototypes, Classes and this',
    summary: 'See how objects inherit from other objects, how class syntax maps onto that model, and how this is decided.',
    notes: [
      'Every object has a prototype. Property lookups walk up this chain until the property is found or the chain ends.',
      'class is syntax over prototype-based inheritance. Methods are stored on the prototype, shared by all instances.',
      'extends sets up inheritance. super() calls the parent constructor and super.method() calls the parent method.',
      'this depends on the call: obj.method() makes this equal obj. A detached function call has this undefined in strict mode.',
      'Arrow functions do not have their own this. They use the this of the code around them.',
      '#privateField is truly private to the class and cannot be read from outside it.',
    ],
    code: `class Animal {
  #id = Math.random();          // private field

  constructor(name) {
    this.name = name;
  }

  speak() {
    return this.name + ' makes a sound';
  }
}

class Dog extends Animal {
  speak() {
    return super.speak() + ' (woof)';
  }
}

const rex = new Dog('Rex');
console.log(rex.speak());                                    // "Rex makes a sound (woof)"
console.log(Object.getPrototypeOf(rex) === Dog.prototype);   // true`,
    flow: {
      title: 'How rex.speak() is resolved',
      steps: [
        'Call rex.speak()',
        'Own property on rex?',
        'No: look up Dog.prototype',
        'Run Dog speak()',
        'super.speak() reads Animal.prototype',
        'Return the combined result',
      ],
    },
  },
  {
    id: 'js-generators',
    level: 'Advanced',
    title: 'Iterators and Generators',
    summary: 'Produce values one at a time, lazily, with iterators and generator functions.',
    notes: [
      'An iterable has a [Symbol.iterator]() method that returns an iterator with a next() method.',
      'Arrays, strings, Maps and Sets are iterable. for...of and the spread operator work with any iterable.',
      'A generator function (function*) returns an iterator. Its body pauses at each yield.',
      'next() resumes the generator and returns { value, done }.',
      'Generators are lazy: values are produced only when requested, so infinite sequences are possible.',
      'yield* delegates to another iterable or generator. async function* with for await...of streams asynchronous data.',
    ],
    code: `function* idGenerator(start = 1) {
  let id = start;
  while (true) {
    yield id++;   // pause here and hand out the value
  }
}

const ids = idGenerator(100);
console.log(ids.next().value); // 100
console.log(ids.next().value); // 101

function* take(iterable, n) {
  let i = 0;
  for (const item of iterable) {
    if (i++ >= n) return;
    yield item;
  }
}

console.log([...take(idGenerator(), 3)]); // [1, 2, 3]`,
    flow: {
      title: 'How a generator yields values',
      steps: [
        'Call idGenerator(100)',
        'Returns a paused iterator',
        'next() runs until yield',
        'yield hands back a value',
        'Next call resumes after yield',
        'Return: generator is done',
      ],
    },
  },
];
