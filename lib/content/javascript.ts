import type { Topic } from "@/lib/types";

export const javascriptTopics: Topic[] = [
  {
    id: "js-variables",
    level: "Basic",
    title: "Variables and Data Types",
    summary:
      "Store values with let, const and var, and understand the built-in types JavaScript works with.",
    notes: [
      "Primitive types: string, number, bigint, boolean, undefined, null and symbol.",
      "Objects (including arrays and functions) are a separate reference type.",
      "let is block-scoped and can be reassigned. const is block-scoped and cannot be reassigned, though the contents of an object or array it holds can still change.",
      "var is function-scoped and hoisted. Prefer let and const in modern code.",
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
      title: "Choosing a declaration keyword",
      steps: [
        "Need to store a value",
        "Will the variable be reassigned?",
        "Yes: use let",
        "No: use const (default)",
        "Avoid var in new code",
      ],
    },
  },
  {
    id: "js-operators",
    level: "Basic",
    title: "Operators and Type Coercion",
    summary:
      "Combine values with arithmetic, comparison and logical operators, and avoid surprises from automatic type conversion.",
    notes: [
      "Arithmetic: + - * / % ** plus increment ++ and decrement --.",
      "Prefer === and !== (strict equality). They never convert types, unlike == and !=.",
      'Falsy values: false, 0, -0, 0n, "", null, undefined and NaN. Everything else is truthy.',
      "|| returns the first truthy operand. && returns the first falsy operand. ?? returns the right side only when the left side is null or undefined.",
      "?. (optional chaining) returns undefined instead of throwing when a property is missing.",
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
      title: "How a comparison is evaluated",
      steps: [
        "Expression is evaluated",
        "Are both sides the same type?",
        "Yes: compare values directly",
        "No: === returns false immediately",
        "Result is a boolean or a value",
      ],
    },
  },
  {
    id: "js-control-flow",
    level: "Basic",
    title: "Conditionals and Loops",
    summary:
      "Make decisions with if, else and switch, and repeat work with for, for...of and for...in.",
    notes: [
      "if / else if / else runs the first block whose condition is truthy.",
      "switch compares with === and needs break, otherwise execution falls through to the next case.",
      "The ternary condition ? a : b is a short if-else that returns a value.",
      "for loops a known number of times. for...of loops over the values of an iterable such as an array or string. for...in loops over object keys.",
      "break leaves the loop. continue skips to the next iteration.",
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
      title: "A for loop step by step",
      steps: [
        "Initialise i = 0",
        "i < length?",
        "Run the loop body",
        "Increment i++",
        "Condition false: exit loop",
      ],
    },
  },
  {
    id: "js-functions",
    level: "Basic",
    title: "Functions",
    summary:
      "Package reusable logic into functions, pass inputs as parameters and return results.",
    notes: [
      "Function declarations are hoisted, so you can call them above the line where they are written.",
      "Function expressions and arrow functions stored in const or let are not hoisted.",
      "Default parameters apply when the argument is undefined.",
      "return sends a value back to the caller. Without return, the result is undefined.",
      "Each call creates its own local scope for its parameters and variables.",
      "Arrow functions are concise and do not have their own this (covered in the Prototypes and Classes topic).",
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
      title: "What happens when add(2, 3) is called",
      steps: [
        "Call add(2, 3)",
        "Create a new local scope",
        "Bind a = 2 and b = 3",
        "Run the function body",
        "Has a return statement?",
        "Caller receives the value",
      ],
    },
  },
  {
    id: "js-arrays-objects",
    level: "Intermediate",
    title: "Arrays and Objects",
    summary:
      "Work with ordered lists and key-value objects using the array methods you will use every day.",
    notes: [
      "Arrays are ordered lists. Objects are collections of key-value pairs.",
      "map returns a new array with every item transformed.",
      "filter keeps the items that pass a test. find returns the first match.",
      "reduce folds an array into a single value using an accumulator.",
      "some returns true if any item matches. every returns true only if all items match.",
      "Object.keys, Object.values and Object.entries turn an object into an array you can loop over.",
      "push, pop and sort mutate the original array. map, filter and slice return new arrays instead.",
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
      title: "Transforming a product list",
      steps: [
        "Start with the products array",
        "filter: keep in-stock items",
        "map: take out just the names",
        "reduce: add up prices",
        "Final result",
      ],
    },
  },
  {
    id: "js-scope-closures",
    level: "Intermediate",
    title: "Scope, Closures and Hoisting",
    summary:
      "Understand where variables live and how a function can remember variables from where it was created.",
    notes: [
      "Scope decides where a variable is visible: global, function or block.",
      "Lexical scope means inner functions can read variables defined in outer functions.",
      "A closure is a function that keeps access to its outer variables even after the outer function has returned.",
      "Hoisting: var declarations move up and start as undefined. let and const are hoisted too, but they cannot be read before their line runs (temporal dead zone).",
      "Closures power private state, factory functions, event handlers and memoization.",
      "Pitfall: var inside a loop shares one variable across iterations. let creates a fresh binding for each iteration.",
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
      title: "How the counter closure works",
      steps: [
        "makeCounter() is called",
        "count is created in its scope",
        "Returns methods that use count",
        "Outer call finishes",
        "Methods still read count (closure)",
      ],
    },
  },
  {
    id: "js-destructuring-modules",
    level: "Intermediate",
    title: "Destructuring, Spread and Modules",
    summary:
      "Unpack values, copy and combine data with spread, and split code across files with ES modules.",
    notes: [
      "Destructuring unpacks values: const { name } = user; and const [first] = list;",
      "Rename and default while destructuring: const { age: years = 18 } = user;",
      "Spread ... expands arrays and objects. Spreading an object makes a shallow copy.",
      "Rest ... gathers the remaining items: const [head, ...tail] = list;",
      "export shares values from a file. import brings them in. Default exports need no braces.",
      "Each module has its own scope, runs in strict mode and is evaluated only once, then cached.",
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
      title: "How a module is loaded",
      steps: [
        "Module file is imported",
        "Module runs once and is cached",
        "Named and default exports are bound",
        "Values destructured into variables",
        "Used in application code",
      ],
    },
  },
  {
    id: "js-async",
    level: "Intermediate",
    title: "Promises and async/await",
    summary:
      "Handle work that finishes later, such as network requests and timers, without blocking the rest of your code.",
    notes: [
      "A Promise is pending until it is fulfilled (success) or rejected (error).",
      ".then handles success, .catch handles errors, and .finally always runs.",
      "An async function always returns a Promise, even when it returns a plain value.",
      "await pauses only the async function, not the whole program.",
      "Wrap await calls in try/catch to handle errors in async/await style.",
      "Promise.all runs tasks in parallel and waits for all of them. Promise.allSettled reports the result of each one.",
      "Forgetting await gives you the Promise itself, not the value inside it.",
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
      title: "Lifecycle of an await",
      steps: [
        "Call async function",
        "await a pending Promise",
        "Settled yet?",
        "Resolved: value goes to the variable",
        "Rejected: catch block handles it",
        "finally always runs",
      ],
    },
  },
  {
    id: "js-event-loop",
    level: "Advanced",
    title: "Event Loop, Call Stack and Task Queues",
    summary:
      "Learn why JavaScript runs in a particular order, even when callbacks are scheduled for later.",
    notes: [
      "JavaScript runs one piece of code at a time on the call stack (single-threaded).",
      "Browser and Node APIs such as timers, fetch and DOM events run outside the stack and queue their callbacks.",
      "Promise callbacks go to the microtask queue. setTimeout and event callbacks go to the task (macrotask) queue.",
      "When the stack is empty, the event loop drains every microtask first, then runs one task, and repeats.",
      "setTimeout(fn, 0) does not run immediately. It waits until the stack is clear.",
      "Long synchronous loops block rendering and input, so heavy work should be split into smaller chunks.",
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
      title: "The event loop cycle",
      steps: [
        "Run synchronous code on the call stack",
        "Async APIs register their callbacks",
        "Call stack empty?",
        "Drain all microtasks (Promises)",
        "Run one task (timers, events)",
        "Repeat forever",
      ],
    },
  },
  {
    id: "js-classes-prototypes",
    level: "Advanced",
    title: "Prototypes, Classes and this",
    summary:
      "See how objects inherit from other objects, how class syntax maps onto that model, and how this is decided.",
    notes: [
      "Every object has a prototype. Property lookups walk up this chain until the property is found or the chain ends.",
      "class is syntax over prototype-based inheritance. Methods are stored on the prototype, shared by all instances.",
      "extends sets up inheritance. super() calls the parent constructor and super.method() calls the parent method.",
      "this depends on the call: obj.method() makes this equal obj. A detached function call has this undefined in strict mode.",
      "Arrow functions do not have their own this. They use the this of the code around them.",
      "#privateField is truly private to the class and cannot be read from outside it.",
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
      title: "How rex.speak() is resolved",
      steps: [
        "Call rex.speak()",
        "Own property on rex?",
        "No: look up Dog.prototype",
        "Run Dog speak()",
        "super.speak() reads Animal.prototype",
        "Return the combined result",
      ],
    },
  },
  {
    id: "js-generators",
    level: "Advanced",
    title: "Iterators and Generators",
    summary:
      "Produce values one at a time, lazily, with iterators and generator functions.",
    notes: [
      "An iterable has a [Symbol.iterator]() method that returns an iterator with a next() method.",
      "Arrays, strings, Maps and Sets are iterable. for...of and the spread operator work with any iterable.",
      "A generator function (function*) returns an iterator. Its body pauses at each yield.",
      "next() resumes the generator and returns { value, done }.",
      "Generators are lazy: values are produced only when requested, so infinite sequences are possible.",
      "yield* delegates to another iterable or generator. async function* with for await...of streams asynchronous data.",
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
      title: "How a generator yields values",
      steps: [
        "Call idGenerator(100)",
        "Returns a paused iterator",
        "next() runs until yield",
        "yield hands back a value",
        "Next call resumes after yield",
        "Return: generator is done",
      ],
    },
  },
  {
    id: "js-client-server",
    level: "Basic",
    title: "Client–Server Relationship",
    summary:
      "Understand how a browser or app (client) requests resources and a server processes and responds.",
    notes: [
      "The client is an initiator: it renders UI and sends HTTP requests. The server receives, validates, processes and responds.",
      "A request contains a method, URL, headers and optional body. A response contains status, headers and body.",
      "Client JavaScript controls interaction; Node.js can be server-side JavaScript.",
      "The network is slow and untrusted compared with RAM, so validate and escape data again on the server.",
      "Stateless HTTP usually relies on tokens or cookies to associate repeated requests with a user.",
    ],
    code: `// Client (browser)
const response = await fetch('/api/profile');
const profile = await response.json();

// Server pseudocode
// GET /api/profile -> read session -> query database -> 200 + JSON`,
    flow: {
      title: "One browser request",
      steps: [
        "User action",
        "Browser sends HTTP request",
        "Server validates request",
        "Server reads or writes data",
        "Returns status + JSON",
        "Browser updates UI",
      ],
    },
    diagram: {
      title: "Logical request path",
      blocks: [
        "CLIENT / BROWSER",
        "NETWORK",
        "SERVER / NODE.js",
        "DATABASE / DISK",
        "HTTP RESPONSE",
        "UI STATE",
      ],
    },
    interview: {
      question: "What is the difference between frontend and backend?",
      answer:
        "Frontend code runs near the browser and handles presentation and interaction. Backend code runs on a server and handles security, business rules, persistent data and APIs.",
    },
  },
  {
    id: "js-language-levels",
    level: "Basic",
    title: "Languages, Compilers and Interpreters",
    summary:
      "Move from machine-level execution to HLL source, then explain interpretation, compilation and JavaScript engines.",
    notes: [
      "Machine language is binary instructions understood by a CPU. Assembly is a low-level symbolic form.",
      "A High-Level Language (HLL) uses abstractions: variables, functions and objects instead of raw registers and addresses.",
      "A compiler translates source ahead of time; an interpreter executes source/instructions more directly. Modern engines combine interpretation and compilation.",
      "JavaScript source is parsed, converted to bytecode, and may be JIT-compiled into optimized machine code.",
      "ML in this context means Machine Language, not Machine Learning. Machine Learning systems may themselves be written in HLLs.",
    ],
    code: `// JavaScript HLL source
const area = radius => 3.14 * radius * radius;

// Engine pipeline (conceptual):
// source -> parser -> AST -> bytecode -> JIT machine code -> CPU`,
    flow: {
      title: "From source code to CPU",
      steps: [
        "JavaScript source",
        "Parse + syntax validation",
        "Create AST",
        "Interpret bytecode",
        "Hot code JIT compiled?",
        "Run optimized machine code",
      ],
    },
    diagram: {
      title: "Execution layers",
      blocks: [
        "SOURCE / HLL",
        "PARSER",
        "BYTECODE",
        "JIT COMPILER",
        "MACHINE CODE",
        "CPU",
      ],
    },
    interview: {
      question: "Is JavaScript interpreted or compiled?",
      answer:
        "Both models apply partially: engines parse and interpret bytecode, while hot paths are JIT-compiled. It is more useful to call JavaScript dynamically interpreted/JIT-compiled than purely one or the other.",
    },
  },
  {
    id: "js-node-script-mode",
    level: "Basic",
    title: "Node.js and Script vs Interactive Mode",
    summary:
      "Learn Node.js runtime basics and choose between files or an interactive shell.",
    notes: [
      "Node.js combines the V8 JavaScript engine with APIs for files, networking, processes and the operating system.",
      "Script mode runs a file with node app.js. It is repeatable and suited to real applications and automation.",
      "Interactive mode (node in a terminal) evaluates each line immediately. It is useful for experiments and debugging.",
      "Browser JavaScript has window/DOM APIs; Node.js has process/fs/http APIs. ES modules and CommonJS are module systems.",
      "JavaScript outside Node does not automatically have file-system or network-server privileges.",
    ],
    code: `// terminal: node app.js
const fs = require('node:fs');
const text = fs.readFileSync('./data.txt', 'utf8');
console.log(text);

// terminal: node
// > 2 + 3
// 5`,
    flow: {
      title: "Node execution choices",
      steps: [
        "Need to run code?",
        "Quick experiment?",
        "Yes: node REPL",
        "No: save an app.js file",
        "node app.js",
        "Node APIs + V8 execute",
      ],
    },
    interview: {
      question: "What is Node.js?",
      answer:
        "Node.js is a server-side JavaScript runtime built on V8 and OS-facing APIs. It enables files, networking, processes and server applications outside the browser.",
    },
  },
  {
    id: "js-storage-memory",
    level: "Basic",
    title: "RAM, Storage, CPU and the Memory Perspective",
    summary:
      "Separate volatile RAM from persistent storage and understand where data moves during execution.",
    notes: [
      "CPU executes instructions and uses registers for the fastest, smallest working values.",
      "RAM stores the running program, call stack, heap objects and currently loaded data. Its contents disappear after a process ends or a restart.",
      "Hard Disk/SSD stores files, databases and program binaries persistently. It is much larger but slower than RAM.",
      "Hardware cache sits between CPU and RAM to reduce memory access latency. “MUP” may mean the Memory Unit/Processor concept; CPU + memory performs fetch-decode-execute cycles.",
      "JavaScript variables live only while the JavaScript realm/process is alive, while localStorage or databases persist intentionally.",
    ],
    code: `const runtimeValue = 42;       // in process memory
// RAM: stack/heap; fast; volatile
// Disk/SSD: source, database, files; slower; persistent

localStorage.setItem('theme', 'dark'); // browser persistent storage`,
    flow: {
      title: "Loading a value for execution",
      steps: [
        "Program stored on disk",
        "OS loads it into RAM",
        "CPU fetches instructions",
        "JavaScript creates values",
        "CPU reads/writes memory",
        "Result rendered or saved",
      ],
    },
    diagram: {
      title: "Computer memory hierarchy",
      blocks: [
        "CPU REGISTERS",
        "CPU CACHE",
        "RAM: STACK",
        "RAM: HEAP",
        "SSD/HDD",
        "NETWORK/DATABASE",
      ],
    },
    interview: {
      question: "Why is RAM faster than a hard disk?",
      answer:
        "RAM is designed for random-access processor working data and has much lower access latency than persistent storage. Disks retain data after power-off but are slower to read and write.",
    },
  },
  {
    id: "js-primitive-memory",
    level: "Basic",
    title: "JavaScript Data Types and Primitive Memory",
    summary:
      "Map bigint, string, boolean, undefined, null and the remaining primitive types to stack and heap concepts.",
    notes: [
      "JavaScript has seven primitive kinds: string, number, bigint, boolean, undefined, null and symbol. Object is the reference kind.",
      "Primitive values are passed/copy-by-value: assigning or passing a primitive copies its value.",
      "Small primitives are commonly represented in stack-accessible engine slots or encoded values, while large strings and some object internals use heap-backed storage.",
      'typeof null is "object" only for a historical compatibility reason; null is a primitive.',
      "Strings are immutable. Concatenation produces a new string or engine-internal representation rather than changing the old string.",
    ],
    code: `const total = 9007199254740993n; // bigint; suffix n
const title = 'JavaScript';       // primitive string
const active = true;              // boolean primitive
let missing;                      // undefined
const empty = null;               // intentional absence

let a = 10;
let b = a; // copy of numeric value
b = 20;
console.log(a, b); // 10, 20`,
    flow: {
      title: "Copying primitive values",
      steps: [
        "const a = 10",
        "Stack slot for a stores value",
        "const b = a",
        "Engine copies 10 into b",
        "b = 20 changes only b",
        "a remains 10",
      ],
    },
    diagram: {
      title: "Primitive example in memory",
      blocks: [
        "STACK: a → 10",
        "STACK: b → 10",
        "HEAP: string internals",
        "HEAP: object data",
        "a/b independent copies",
        "No shared primitive state",
      ],
    },
    interview: {
      question: "Are primitive values stored in the stack?",
      answer:
        "Conceptually, primitive values are copied by value and often occupy execution-frame slots or encoded engine representations. The exact engine implementation can use registers, stack slots or heap internals, so “stack vs heap” is an execution model rather than a JavaScript language guarantee.",
    },
  },
  {
    id: "js-typecasting-parsing",
    level: "Basic",
    title: "Type Casting, Parsing and Explicit/Implicit Conversion",
    summary:
      "Distinguish explicit conversion and implicit coercion, and know when parsing a string is appropriate.",
    notes: [
      "Type casting/coercion changes the value seen as a type. Explicit conversion uses String(), Number(), Boolean(), parseInt(), or parseFloat().",
      "Implicit coercion happens automatically in +, ==, template interpolation and arithmetic.",
      'Number("12") returns 12; parseInt("12px") reads 12 from the beginning. parseInt is not strict and needs a radix: parseInt(value, 10).',
      'Only false, 0, -0, 0n, "", null, undefined and NaN are falsy. Boolean("0") is true because "0" is a non-empty string.',
      "Prefer === and !==, explicit conversion and validation to prevent hidden bugs.",
    ],
    code: `console.log(String(42));       // "42" explicit
console.log(Number('42'));     // 42 explicit
console.log(Boolean('0'));     // true explicit
console.log(parseInt('42px', 10)); // 42

console.log(1 + '2'); // "12" implicit to string
console.log('5' - 2); // 3 implicit to number
console.log(0 == ''); // true; avoid ==`,
    flow: {
      title: "Choosing a conversion",
      steps: [
        "Input is a string?",
        "Need exact whole number?",
        "Use Number for the full value",
        "Or parseInt/parseFloat for a prefix",
        "Validate NaN and range",
        "Use strict comparison",
      ],
    },
    interview: {
      question:
        "What is the difference between implicit and explicit conversion?",
      answer:
        "Explicit conversion is requested by code, such as Number(value). Implicit conversion/coercion is performed automatically by an operator or language behavior. Explicit conversion is easier to audit.",
    },
  },
  {
    id: "js-comparison-expressions",
    level: "Basic",
    title: "Comparisons, Expressions and Truthiness",
    summary:
      "Build expressions that yield values or booleans and apply the correct comparison operators.",
    notes: [
      "An expression is code that produces a value: 2 + 3, isReady, fn(), and ternary expressions.",
      "=== compares value and type; == may coerce types. Object/array/reference comparisons compare identity, not deep contents.",
      ">, <, >= and <= compare values; strings are compared lexicographically after standard coercion rules.",
      "&& and || can return operands, not only booleans. ?? checks null/undefined only.",
      "Parentheses clarify evaluation and avoid relying on operator precedence.",
    ],
    code: `const x = 5;
console.log(x > 3 && x < 10); // true
console.log(3 > '2');          // true: numeric conversion
console.log({} === {});        // false: different identities

const name = '' ?? 'Guest'; // ?? only, so '' remains ''
const label = name || 'Guest'; // "Guest"`,
    flow: {
      title: "Strict equality decision",
      steps: [
        "Evaluate left and right",
        "Types differ?",
        "Yes: === false",
        "Types match?",
        "Compare values/identity",
        "Return boolean",
      ],
    },
    interview: {
      question: "Why should you prefer === over ==?",
      answer:
        "=== is strict: it compares type and value without coercion, making behavior predictable. == intentionally converts types and has a larger set of surprising rules.",
    },
  },
  {
    id: "js-stack-heap-execution",
    level: "Intermediate",
    title: "Call Stack, Heap and Function Execution Context",
    summary:
      "Visualize global context, function frames, parameters, local variables and heap-backed objects during a call.",
    notes: [
      "Every execution realm starts with a Global Execution Context. It contains global bindings and a reference to the outer environment.",
      "Calling a function creates an execution context/frame containing parameters, local bindings and a lexical environment.",
      "The call stack pushes frames on entry and pops them on return. It is LIFO: last frame in is the first frame out.",
      "Objects, arrays and functions hold references; their actual object storage is heap-managed and may outlive the frame through closures or reachable references.",
      "Primitive values used in local slots are frame data; object references are usually short stack slots pointing to heap objects.",
    ],
    code: `function add(a, b) {
  const sum = a + b;
  return sum;
}

function run() {
  const answer = add(2, 3);
  return answer;
}

const result = run();`,
    flow: {
      title: "Call stack for run() and add()",
      steps: [
        "Push Global frame",
        "Call run()",
        "Push run frame",
        "Call add(2, 3)",
        "Push add frame",
        "add returns; pop add",
        "run resumes; pop run",
      ],
    },
    diagram: {
      title: "Stack/heap at add(2, 3)",
      blocks: [
        "STACK TOP: add frame",
        "a = 2",
        "b = 3",
        "sum = 5",
        "STACK BELOW: run frame",
        "HEAP: objects referenced by variables",
      ],
    },
    interview: {
      question:
        "What happens on the call stack when a function calls another function?",
      answer:
        "A new frame is pushed for the called function with its arguments and local bindings. When it returns, its frame is popped, the caller resumes, and the return value is used in the caller.",
    },
  },
  {
    id: "js-function-forms-scope",
    level: "Intermediate",
    title: "Function Expressions, Arrow Functions, IIFE and Scope",
    summary:
      "Compare function creation forms and see global, function, block and lexical scope through the memory model.",
    notes: [
      "A declaration creates a hoisted binding. Function expressions execute the function-creation step when that line runs.",
      "Arrow functions are expressions with concise syntax and lexical this/arguments; they cannot be constructors.",
      "An IIFE (Immediately Invoked Function Expression) runs once and creates an isolated scope.",
      "var is function-scoped and hoisted; let/const are block-scoped and are in a Temporal Dead Zone until initialized.",
      "Lexical scope follows nested source structure. Scope chain lookup goes from current environment outward to global.",
    ],
    code: `sayHi(); // declarations are hoisted
function sayHi() { return 'hi'; }

const add = (a, b) => a + b;

(function () {
  const privateValue = 42;
  console.log(privateValue);
})();

console.log(typeof missing); // function hoisting? no: declarations only
// console.log(x); // TDZ
let x = 1;`,
    flow: {
      title: "Lexical lookup of a variable",
      steps: [
        "Read variable name",
        "Search current block",
        "Not found: search function scope",
        "Not found: search outer lexical scopes",
        "Reach global environment",
        "Found: read binding or throw ReferenceError",
      ],
    },
    diagram: {
      title: "Nested lexical scopes",
      blocks: [
        "GLOBAL ENVIRONMENT",
        "OUTER FUNCTION FRAME",
        "INNER BLOCK ENVIRONMENT",
        "INNER LOCAL BINDINGS",
        "OUTER VARIABLES REMAIN VISIBLE",
        "GLOBAL IS FINAL LOOKUP",
      ],
    },
    interview: {
      question: "What is the Temporal Dead Zone?",
      answer:
        "A block-scoped let or const binding exists but cannot be accessed until initialization. Reading it during the TDZ throws ReferenceError; var instead starts with undefined.",
    },
  },
  {
    id: "js-value-reference",
    level: "Intermediate",
    title: "Pass by Value vs Pass by Reference",
    summary:
      "JavaScript passes primitives by value and passes object references by copying the reference value.",
    notes: [
      "A primitive argument gets a copy of its value. Reassigning the parameter does not affect the caller variable.",
      "An object argument gets a copied reference. Mutating object.properties affects the caller; reassigning obj to a new object does not.",
      "This is often described as pass-by-value with reference values, not classic pass-by-reference for the variable itself.",
      "Arrays and functions are objects and follow reference semantics for mutations.",
      "To avoid caller mutation, clone data and then change the clone.",
    ],
    code: `function changePrimitive(n) { n = 100; }
let n = 10;
changePrimitive(n);
console.log(n); // 10

function changeObject(obj) {
  obj.score = 100;
}
const player = { score: 10 };
changeObject(player);
console.log(player.score); // 100`,
    flow: {
      title: "Object argument mutation",
      steps: [
        "Create heap object",
        "Caller holds reference",
        "Copy reference into parameter",
        "Mutate property through parameter",
        "Heap object changes",
        "Caller sees the mutation",
      ],
    },
    diagram: {
      title: "Reference sharing",
      blocks: [
        "STACK: caller = ref #A",
        "STACK: parameter = copied ref #A",
        "HEAP: object #A",
        "mutate obj.score",
        "OBJECT #A CHANGES",
        "both variables point to #A",
      ],
    },
    interview: {
      question: "Does JavaScript pass objects by reference?",
      answer:
        "JavaScript pass semantics copy a reference value for objects. Mutating the shared object is visible, but reassigning the parameter itself is local and does not change the caller binding.",
    },
  },
  {
    id: "js-function-object-callback",
    level: "Intermediate",
    title: "Functions as Objects, Callbacks and Scope Chain",
    summary:
      "Treat functions as first-class values, pass callbacks and understand lookup across nested environments.",
    notes: [
      "A function can be assigned to variables, stored in arrays/objects, passed as arguments and returned from another function.",
      "A callback is a function passed to another function to be invoked later or in response to an event.",
      "Function objects are heap-managed and may have properties and a prototype; a declaration binding points to that object.",
      "A scope chain is a linked list of lexical environments used for name lookup.",
      "Callbacks are synchronous or asynchronous depending on who calls them; asynchronous callbacks enter through events/tasks.",
    ],
    code: `function runLater(callback) {
  setTimeout(callback, 100);
}

const fn = () => console.log('called later');
runLater(fn); // fn is a function object passed as data

function outer() {
  const secret = 7;
  return function inner() { return secret * 2; }; // closure
}`,
    flow: {
      title: "Callback execution",
      steps: [
        "Create callback function object",
        "Pass callback to runLater",
        "Store or schedule callback",
        "Later call callback()",
        "Callback creates local frame",
        "Callback reads lexical outer scope",
      ],
    },
    diagram: {
      title: "Function object and closure",
      blocks: [
        "HEAP: callback function object",
        "LEXICAL LINK: outer environment",
        "STACK: callback frame",
        "PARAMETERS / LOCALS",
        "OUTER BINDINGS CAPTURED",
        "CALLER REGISTRY / TIMER",
      ],
    },
    interview: {
      question: "What is a callback function?",
      answer:
        "A callback is a function supplied to another function for later execution. It enables reusable control flow for events, timers, array methods and asynchronous APIs.",
    },
  },
  {
    id: "js-arrays-map-filter-reduce",
    level: "Intermediate",
    title: "Arrays, Multi-dimensional Arrays and Array Methods",
    summary:
      "Transform arrays, fold values and work with nested rows using map, filter and reduce.",
    notes: [
      "Arrays are index-ordered object-like structures whose methods accept callbacks.",
      "map creates a same-length transformed array; filter creates a shorter array; reduce creates one accumulated result.",
      "forEach performs work without creating a value. find returns the first matching element.",
      "A multi-dimensional array is an array of arrays. flat and flatMap can flatten structure to a depth.",
      "map/filter/reduce do not mutate the original array in normal usage, but callbacks can intentionally mutate objects inside it.",
    ],
    code: `const nums = [1, 2, 3, 4];
const doubled = nums.map(n => n * 2);       // [2,4,6,8]
const even = nums.filter(n => n % 2 === 0); // [2,4]
const sum = nums.reduce((acc, n) => acc + n, 0); // 10

const matrix = [[1, 2], [3, 4]];
console.log(matrix[1][0]); // 3
console.log(matrix.flat()); // [1,2,3,4]`,
    flow: {
      title: "Map/filter/reduce pipeline",
      steps: [
        "Source array in heap",
        "map creates result array",
        "filter creates kept array",
        "reduce reads accumulator",
        "Return final value",
        "Source array unchanged",
      ],
    },
    diagram: {
      title: "Array method memory model",
      blocks: [
        "SOURCE ARRAY",
        "MAP CALLBACK",
        "NEW MAPPED ARRAY",
        "FILTER CALLBACK",
        "NEW FILTERED ARRAY",
        "REDUCE VALUE",
      ],
    },
    interview: {
      question: "When would you use reduce instead of map or filter?",
      answer:
        "Use reduce when the result is a single accumulated value, such as a sum, object index, count or flattened structure. Map transforms each element; filter selects elements.",
    },
  },
  {
    id: "js-shallow-deep-copy",
    level: "Intermediate",
    title: "Shallow Copy and Deep Copy",
    summary:
      "Understand which nested objects are shared when copying arrays or objects.",
    notes: [
      "A shallow copy creates a new top-level container but shares nested objects and arrays.",
      "Spread, slice, Object.assign and array.from make shallow copies.",
      "structuredClone() creates a deep clone of many built-in values, but cannot clone functions and has limitations for some objects.",
      "JSON deep cloning loses undefined, functions, symbols and special types; use it only for JSON-compatible data.",
      "Deep copy means clone nested reference structure, not clone primitive values or copy-by-value into every variable literally.",
    ],
    code: `const original = { profile: { name: 'Ana' }, tags: ['js'] };
const shallow = { ...original };
shallow.profile.name = 'Leo';
console.log(original.profile.name); // Leo (shared nested object)

const deep = structuredClone(original);
deep.profile.name = 'Sam';
console.log(original.profile.name); // Leo (deep copy is independent)`,
    flow: {
      title: "Shallow copy behavior",
      steps: [
        "Create original object + nested object",
        "Copy top-level container",
        "Copy reference to nested object",
        "Nested mutation through clone",
        "Shared nested object changes",
        "Original and clone both observe it",
      ],
    },
    diagram: {
      title: "Deep vs shallow memory graph",
      blocks: [
        "ORIGINAL #A",
        "SHALLOW #B",
        "DEEP #C",
        "SHARED NESTED #D",
        "DEEP NESTED #E",
        "A/B share D; C owns E",
      ],
    },
    interview: {
      question: "How do you create a deep copy in modern JavaScript?",
      answer:
        "structuredClone() is a browser/modern Node option for supported values. For JSON-only trees JSON.stringify/parse works with caveats; custom or library cloning is needed for functions, Maps or dates.",
    },
  },
  {
    id: "js-strings-memory",
    level: "Intermediate",
    title: "Strings: Heap, Stack and Immutable Operations",
    summary:
      "Learn string operations, memory behavior and common methods while remembering that strings are primitives and immutable.",
    notes: [
      "A binding usually points to a string value slot. Engines may use interned/ro-ptr values or heap storage for large/computed strings.",
      "Concatenation and template literals create a new string result; they do not mutate the original.",
      "slice, toUpperCase, replace and trim return strings. split turns a string into an array.",
      "For repeated concatenation, template arrays or join() are usually clearer; engines optimize many patterns.",
      "Use locale options or regular expressions according to the matching and formatting need.",
    ],
    code: `const first = 'Java';
const second = 'Script';
const result = first + second; // "JavaScript"; new result

console.log(result.slice(0, 4)); // "Java"
console.log(result.includes('Script')); // true
console.log(result.replace('Java', 'Type')); // "TypeScript"
console.log(' a,b,c '.trim().split(',')); // ['a','b','c']`,
    flow: {
      title: "Concatenation and immutability",
      steps: [
        "Read first string",
        "Read second string",
        "Create a combined result",
        "Store result in new binding slot",
        "first and second remain unchanged",
        "Engine may optimize storage",
      ],
    },
    diagram: {
      title: "String operations",
      blocks: [
        "STACK SLOT: first",
        "STACK SLOT: second",
        "INTERNED/HEAP STRING DATA",
        "NEW CONCATENATED RESULT",
        "OLD STRINGS UNCHANGED",
        "METHOD RETURNS NEW STRING",
      ],
    },
    interview: {
      question: "Why are JavaScript strings immutable?",
      answer:
        "String operations return a new value instead of altering existing characters. This makes sharing and engine intern/coercion safer and allows engines to optimize storage.",
    },
  },
  {
    id: "js-oop-objects-prototypes",
    level: "Intermediate",
    title: "Object Orientation and Prototypes",
    summary:
      "Use objects, constructors and classes while understanding JavaScript prototype chains and heap references.",
    notes: [
      "Objects store named properties in heap-managed state and inherit through an internal [[Prototype]].",
      "Class syntax provides constructor, instance methods and inheritance while the underlying mechanism remains prototypes.",
      "Instance fields own data. Prototype methods are shared by instances and resolved up the chain.",
      "Composition (“has-a”) is often less coupled than deep inheritance (“is-a”).",
      "Encapsulation can use private fields or closures. Object.keys and spread do not copy private fields.",
    ],
    code: `class Counter {
  #count = 0;
  increment() { this.#count += 1; }
  value() { return this.#count; }
}

const c1 = new Counter();
const c2 = new Counter();
c1.increment();
console.log(c1.value(), c2.value()); // 1, 0`,
    flow: {
      title: "Creating a class instance",
      steps: [
        "Evaluate class definition",
        "Call new Counter()",
        "Allocate heap instance",
        "Initialize private field",
        "Link instance prototype",
        "Return instance reference",
      ],
    },
    diagram: {
      title: "Two instances in memory",
      blocks: [
        "HEAP: c1 object",
        "HEAP: c2 object",
        "Counter.prototype",
        "shared increment/value methods",
        "#count in c1",
        "#count in c2",
      ],
    },
    interview: {
      question: "How does class inheritance work in JavaScript?",
      answer:
        "A class instance is linked to its class prototype, while subclasses link to parent prototypes via extends. It is implemented with the prototype chain, even though class syntax is clearer.",
    },
  },
  {
    id: "js-sync-async",
    level: "Advanced",
    title: "Synchronous vs Asynchronous JavaScript",
    summary:
      "Know which work blocks the stack and which work can resume later via tasks and microtasks.",
    notes: [
      "Synchronous code executes immediately one statement at a time on the call stack.",
      "Asynchronous APIs let long work continue outside JavaScript execution, then schedule callbacks or settle Promises.",
      "Promises represent future success/rejection. async/await provides readable Promise control flow.",
      "await pauses only the async function: its local continuation is registered and the stack can run other work.",
      "Never perform CPU-heavy synchronous work in a browser event callback or Node request handler if it can block other work.",
    ],
    code: `console.log('start'); // sync

setTimeout(() => console.log('timer'), 0); // task
Promise.resolve().then(() => console.log('promise')); // microtask

console.log('end'); // sync
// start, end, promise, timer`,
    flow: {
      title: "Sync to async handoff",
      steps: [
        "Run sync statement",
        "Call async API",
        "Browser/Node registers work",
        "Remove caller frame",
        "Promise/task callback is queued",
        "Event loop resumes continuation",
      ],
    },
    diagram: {
      title: "Runtime queues",
      blocks: [
        "CALL STACK",
        "BROWSER/NODE ASYNC API",
        "MICROTASK QUEUE",
        "TASK QUEUE",
        "EVENT LOOP",
        "RENDER / NEXT CALLBACK",
      ],
    },
    interview: {
      question: "Does await block JavaScript completely?",
      answer:
        "No. await suspends the current async function and schedules continuation later. Synchronous code elsewhere and the event loop can continue; only the async function’s own continuation is paused.",
    },
  },
  {
    id: "js-promise-chaining",
    level: "Advanced",
    title: "Promise States and Chaining (Avoiding Pyramid of Doom)",
    summary:
      "Sequence asynchronous work with Promise return values and flat .then chains instead of nested callbacks.",
    notes: [
      "A Promise is pending, fulfilled or rejected. It settles once and cannot change state later.",
      "A return from .then becomes the next link’s fulfillment value. Throwing or returning a rejected Promise rejects the chain.",
      ".catch can recover a chain error; .finally runs for cleanup but does not replace the original result/rejection.",
      "Promise.all rejects fast on the first rejection, while allSettled waits for every outcome.",
      "The old “pyramid of doom” comes from nested callback indentation; Promise chains and async/await flatten it.",
    ],
    code: `fetch('/api/user')
  .then(response => {
    if (!response.ok) throw new Error(response.statusText);
    return response.json();
  })
  .then(user => fetch('/api/posts/' + user.id))
  .then(response => response.json())
  .then(posts => console.log(posts))
  .catch(error => console.error(error))
  .finally(() => console.log('complete'));`,
    flow: {
      title: "Flat Promise chain",
      steps: [
        "Create/receive Promise",
        "then transforms fulfilled value",
        "Return next Promise",
        "Chain waits for it",
        "catch handles rejection",
        "finally cleans up",
      ],
    },
    diagram: {
      title: "Promise microtask chain",
      blocks: [
        "PENDING PROMISE",
        "MICROTASK: then #1",
        "FULFILLED VALUE",
        "MICROTASK: then #2",
        "catch RECOVERY",
        "finally CLEANUP",
      ],
    },
    interview: {
      question: "What does return inside .then do?",
      answer:
        "It resolves the link in the Promise chain with that value or Promise. A plain value becomes the next fulfillment; a returned Promise is adopted and awaited by the chain.",
    },
  },
  {
    id: "js-json-fetch-http",
    level: "Advanced",
    title: "JSON, Fetch API and HTTP",
    summary:
      "Request resources, inspect status and headers, parse JSON safely and create correct HTTP requests.",
    notes: [
      "JSON is a text data format. JSON.stringify converts a JavaScript value to text; JSON.parse converts JSON text to a JavaScript value.",
      "fetch resolves for HTTP statuses too. Check response.ok or status; rejection primarily represents network failure or abort.",
      "GET reads, POST creates, PUT replaces, PATCH modifies and DELETE removes. JSON POST/PATCH bodies need Content-Type application/json.",
      "JSON.stringify cannot represent functions, undefined and symbols as normal values and converts/special-cases others.",
      "Always use try/catch for parsing/network errors, abort stale requests and validate server data before UI use.",
    ],
    code: `async function updateUser(id, patch) {
  try {
    const response = await fetch('/api/users/' + id, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return await response.json();
  } catch (error) {
    console.error(error);
  }
}

const text = JSON.stringify({ active: true });
const value = JSON.parse(text);`,
    flow: {
      title: "Fetch and HTTP response",
      steps: [
        "Create request options",
        "fetch() sends HTTP request",
        "Network response arrives",
        "Check status and response.ok",
        "Parse JSON text",
        "Update UI or handle error",
      ],
    },
    diagram: {
      title: "HTTP data flow",
      blocks: [
        "JS OBJECT",
        "JSON.stringify()",
        "HTTP REQUEST BODY",
        "SERVER",
        "HTTP JSON RESPONSE",
        "JSON.parse() → JS OBJECT",
      ],
    },
    interview: {
      question: "Does fetch reject when the server returns 404?",
      answer:
        "No. fetch normally resolves for an HTTP 404, because the network request completed. Check response.ok or response.status and throw or handle the status yourself.",
    },
  },
];
