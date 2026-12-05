import type { Topic } from '@/lib/types';

export const nextjsTopics: Topic[] = [
  {
    id: 'nextjs-app-router',
    level: 'Basic',
    title: 'App Router and File-based Routing',
    summary: 'Next.js turns folders inside app/ into URLs. Special files define layouts, pages and loading or error states.',
    notes: [
      'Next.js is a React framework that adds routing, rendering, data fetching and bundling.',
      'The App Router maps folders inside app/ to URL segments. page.tsx makes a route publicly accessible.',
      'layout.tsx wraps its children and keeps its state across navigations. The root layout must contain html and body.',
      'loading.tsx shows instant loading UI, error.tsx catches errors and not-found.tsx handles missing pages.',
      '[slug] creates a dynamic segment. [...slug] catches many segments. Route groups (name) organise files without changing the URL.',
      'Components inside app/ are Server Components by default.',
    ],
    code: `app/
  layout.tsx          -> wraps every page
  page.tsx            -> /
  about/
    page.tsx          -> /about
  blog/
    [slug]/
      page.tsx        -> /blog/hello-world  (slug = "hello-world")`,
    flow: {
      title: 'Serving /blog/hello',
      steps: [
        'Request /blog/hello',
        'Match app/blog/[slug]/page.tsx',
        'Wrap in parent layouts',
        'Render Server Components',
        'Send HTML to the browser',
      ],
    },
  },
  {
    id: 'nextjs-server-client',
    level: 'Basic',
    title: 'Server and Client Components',
    summary: 'Decide which code runs on the server and which runs in the browser, to keep bundles small and data secure.',
    notes: [
      'Server Components (the default) run only on the server. They can query databases and read secrets, and send no JavaScript for themselves.',
      "Add 'use client' at the top of a file to create a Client Component. Use it for state, effects, event handlers and browser APIs.",
      'Keep the use client boundary small and push it to the leaves of the component tree.',
      'Server Components can import Client Components. Client Components can receive Server Components as children.',
      'Props passed from a Server Component to a Client Component must be serialisable (no plain functions).',
      'Anything sent to the browser is public, so never put secrets in Client Components.',
    ],
    code: `// app/users/page.tsx  (Server Component by default)
import { db } from '@/lib/db';
import { LikeButton } from '@/components/like-button';

export default async function UsersPage() {
  const users = await db.user.findMany(); // runs on the server

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>
          {u.name} <LikeButton />
        </li>
      ))}
    </ul>
  );
}

// components/like-button.tsx
'use client';
import { useState } from 'react';

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <button onClick={() => setLiked(!liked)}>
      {liked ? 'Liked' : 'Like'}
    </button>
  );
}`,
    flow: {
      title: 'Rendering a page with a Client Component',
      steps: [
        'Request arrives',
        'Server renders Server Components',
        "'use client' component reached?",
        'Yes: its JavaScript is sent to the browser',
        'Hydrate: attach event handlers',
        'Page is interactive',
      ],
    },
  },
  {
    id: 'nextjs-layouts-navigation',
    level: 'Basic',
    title: 'Layouts, Navigation and Link',
    summary: 'Share navigation across pages with layouts, and move between pages quickly with next/link.',
    notes: [
      'Layouts keep their state and are not re-rendered when you navigate between their child pages.',
      'Nested folders nest layouts: root layout, then dashboard/layout.tsx, then dashboard/page.tsx.',
      'Use next/link for client-side navigation. Links in view are prefetched automatically.',
      'usePathname() and useRouter() are hooks for Client Components. They read the current URL and navigate in code.',
      'template.tsx works like a layout but remounts on every navigation, which resets its state.',
    ],
    code: `// app/layout.tsx  (root layout: contains html and body)
import type { ReactNode } from 'react';
import Link from 'next/link';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/dashboard">Dashboard</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}`,
    flow: {
      title: 'Client-side navigation',
      steps: [
        'User clicks a Link',
        'Route is prefetched (in view)',
        'Fetch the payload for changed segments',
        'Swap only the changed segments',
        'Shared layouts keep their state',
      ],
    },
  },
  {
    id: 'nextjs-data-fetching',
    level: 'Intermediate',
    title: 'Data Fetching, Streaming and Caching',
    summary: 'Fetch data directly in Server Components, run requests in parallel and stream slow parts to the user.',
    notes: [
      'Fetch data directly inside async Server Components. No useEffect is needed.',
      'Run independent requests in parallel with Promise.all instead of one after another.',
      'Wrap slow sections in Suspense so the fast parts of the page appear immediately.',
      'Next.js 16 does not cache fetch results by default. Opt in with the "use cache" directive (with cacheComponents enabled) and cacheLife.',
      'Refresh cached data with revalidateTag(tag, "max") or, inside Server Actions, updateTag(tag).',
      'In Next.js 16, params and searchParams are Promises. Always await them.',
    ],
    code: `// app/posts/[slug]/page.tsx
import { Suspense } from 'react';
import { getPost, getComments } from '@/lib/posts';

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;     // params is a Promise in Next.js 16
  const post = await getPost(slug);  // critical data first

  return (
    <article>
      <h1>{post.title}</h1>
      <Suspense fallback={<p>Loading comments...</p>}>
        <Comments slug={slug} />
      </Suspense>
    </article>
  );
}

async function Comments({ slug }: { slug: string }) {
  const comments = await getComments(slug); // streams in when ready
  return (
    <ul>
      {comments.map((c) => (
        <li key={c.id}>{c.text}</li>
      ))}
    </ul>
  );
}`,
    flow: {
      title: 'Streaming a post page',
      steps: [
        'Request /posts/slug',
        'await params',
        'Fetch the critical post data',
        'Send the shell and fallback',
        'Comments finished loading?',
        'Stream the comments into the page',
      ],
    },
  },
  {
    id: 'nextjs-server-actions',
    level: 'Intermediate',
    title: 'Forms and Server Actions',
    summary: 'Save data from forms with Server Actions, validate on the server and refresh the UI afterwards.',
    notes: [
      "Server Actions are async functions marked 'use server'. They run on the server and forms can call them directly.",
      '<form action={fn}> works even before JavaScript has loaded (progressive enhancement).',
      'Validate and authorise input on the server. Never trust data sent from the client.',
      'After a change, refresh the UI with revalidatePath, revalidateTag or updateTag.',
      'useActionState (in a Client Component) tracks pending state and returned errors for a form.',
      'Keep actions in their own file with use server at the top so they can be reused.',
    ],
    code: `// app/todos/actions.ts
'use server';
import { revalidatePath } from 'next/cache';

export async function addTodo(formData: FormData) {
  const title = String(formData.get('title') ?? '').trim();
  if (!title) return { error: 'Title is required' };

  // await db.todo.create({ data: { title } });
  revalidatePath('/todos');
  return { error: null };
}

// app/todos/page.tsx
import { addTodo } from './actions';

export default function TodosPage() {
  return (
    <form action={addTodo}>
      <input name="title" required />
      <button type="submit">Add</button>
    </form>
  );
}`,
    flow: {
      title: 'Submitting a form',
      steps: [
        'User submits the form',
        'Server Action runs on the server',
        'Input valid?',
        'No: return an error to the form',
        'Yes: write to the database',
        'revalidatePath refreshes the UI',
      ],
    },
  },
  {
    id: 'nextjs-handlers-proxy',
    level: 'Intermediate',
    title: 'Route Handlers, Proxy and Environment Variables',
    summary: 'Build HTTP endpoints, run checks before requests reach your pages, and keep configuration secrets safe.',
    notes: [
      'Route Handlers live in app/**/route.ts and export functions named after HTTP methods: GET, POST, PUT, DELETE.',
      'proxy.ts (which replaced middleware.ts) runs before a request reaches a route. Use it for redirects, cookie checks and headers.',
      'Keep proxy logic light, and check authorisation again inside each route or Server Action.',
      'Environment variables are server-only by default. Only variables prefixed NEXT_PUBLIC_ reach the browser.',
      'Store secrets in .env.local and never commit them. Set production values in your hosting dashboard.',
    ],
    code: `// app/api/health/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ status: 'ok', time: new Date().toISOString() });
}

// proxy.ts (project root)
import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const isAdminPage = request.nextUrl.pathname.startsWith('/admin');
  const hasSession = request.cookies.has('session');

  if (isAdminPage && !hasSession) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next();
}`,
    flow: {
      title: 'Handling a protected request',
      steps: [
        'Incoming request',
        'proxy.ts runs first',
        'Session cookie present?',
        'No: redirect to /login',
        'Route Handler or page runs',
        'JSON or HTML response',
      ],
    },
  },
  {
    id: 'nextjs-rendering-modes',
    level: 'Advanced',
    title: 'Static, Dynamic and Streaming Rendering',
    summary: 'Choose when each route is rendered: at build time, per request, or in streamed pieces.',
    notes: [
      'Static rendering builds HTML ahead of time and serves it from the CDN, which is the fastest option.',
      'Dynamic rendering happens per request when a route reads cookies(), headers(), searchParams or uncached data.',
      'generateStaticParams lists the dynamic route values to pre-render at build time.',
      'Streaming sends the page shell first and streams slow parts in as they finish.',
      'cacheComponents lets one route combine a static shell with dynamic holes.',
      'The build output shows whether each route is static or dynamic. Check it after changing data sources.',
    ],
    code: `// app/products/[id]/page.tsx
export async function generateStaticParams() {
  const ids = await getAllProductIds(); // list of IDs known at build time
  return ids.map((id) => ({ id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);
  return <h1>{product.name}</h1>;
}`,
    flow: {
      title: 'Where a product page is rendered',
      steps: [
        'Build: generateStaticParams runs',
        'HTML pre-rendered for each id',
        'Request arrives',
        'Cached static HTML available?',
        'Yes: serve instantly from the CDN',
        'No: render on the server and stream',
      ],
    },
  },
  {
    id: 'nextjs-metadata-images',
    level: 'Advanced',
    title: 'Metadata, SEO and Image Optimisation',
    summary: 'Describe pages to search engines and social previews, and serve images in the right size and format.',
    notes: [
      'Export a metadata object or a generateMetadata() function for the title, description and Open Graph tags.',
      'next/image resizes, lazy-loads and serves modern formats. Always provide meaningful alt text.',
      'Set width and height (or fill inside a sized parent) so the layout does not shift while images load.',
      'priority on the hero image loads the largest above-the-fold image early.',
      'next/font self-hosts fonts at build time, which removes an extra network request.',
      'sitemap.ts, robots.ts and opengraph-image.tsx generate SEO files from code.',
    ],
    code: `import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Learn Next.js',
  description: 'Short notes and diagrams for Next.js.',
  openGraph: { title: 'Learn Next.js', images: ['/og.png'] },
};

export default function HomePage() {
  return (
    <Image
      src="/hero.png"
      alt="Diagram of the Next.js request lifecycle"
      width={1200}
      height={630}
      priority
    />
  );
}`,
    flow: {
      title: 'Serving a page with metadata and an image',
      steps: [
        'Request the page',
        'Metadata resolved',
        'HTML head gets title and OG tags',
        'Image requested via next/image',
        'Resized, cached, sent as WebP or AVIF',
      ],
    },
  },
  {
    id: 'nextjs-caching-deployment',
    level: 'Advanced',
    title: 'Caching, Security and Deployment',
    summary: 'Know which cache serves a response, protect your server code, and ship safely with preview deployments.',
    notes: [
      'Next.js has several caches: the Data Cache, the Full Route Cache for static routes, and the browser Router Cache.',
      'Revalidate by time (cacheLife) or on demand (revalidateTag, updateTag) after data changes.',
      'Authorise every Server Action and Route Handler. A layout alone does not protect the data calls inside it.',
      'Add security headers in next.config. Roll out a Content-Security-Policy carefully, starting in report-only mode.',
      'Run next build locally to catch type and rendering errors before you deploy.',
      'Pushing to Git on Vercel creates a Preview deployment for each branch and a Production deployment from the main branch.',
    ],
    code: `// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;`,
    flow: {
      title: 'From git push to a live URL',
      steps: [
        'Git push',
        'Vercel runs next build',
        'Static pages and functions created',
        'Assets deployed to the global CDN',
        'Production or preview URL',
      ],
    },
  },
  {
    id: 'nextjs-dynamic-routes-params',
    level: 'Basic',
    title: 'Dynamic Routes, Params and Search Params',
    summary: 'Map URL segments and query strings to strongly typed Next.js page inputs.',
    notes: [
      '[slug]/page.tsx matches one dynamic segment. [...slug]/page.tsx matches one or more segments and [[...slug]]/page.tsx can match none.',
      'In Next.js 16, params and searchParams are Promises and must be awaited inside Server Components, and passed to client components only after awaiting.',
      'searchParams represents the query string. It can change on navigation, while params identifies a route segment.',
      'Use URL search parameters for shareable UI state such as filters, sort order and pagination.',
      'Validate every dynamic route value before querying data. Unknown values should render notFound() or a 404 route.',
      'Avoid storing sensitive or unnecessarily large data in URLs. Use cookies or server sessions for secrets.',
    ],
    code: `export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ view?: string }>; 
}) {
  const { id } = await params;
  const { view = 'detail' } = await searchParams;

  if (!/^\\d+$/.test(id)) notFound();
  const product = await getProduct(id);
  return <h1>{product.name} · {view}</h1>;
}`,
    flow: {
      title: 'Resolving /product/42?view=reviews',
      steps: ['Request URL', 'Match [id] segment', 'Promise resolves params.id = 42', 'Promise resolves searchParams.view', 'Validate id', 'Fetch and render product'],
    },
    diagram: {
      title: 'URL to route inputs',
      blocks: ['URL: /product/42', 'Path segment: params.id', 'Query: searchParams.view', 'Server validation', 'Database lookup', 'Rendered page'],
    },
    interview: {
      question: 'What is the difference between params and searchParams?',
      answer: 'params contain dynamic route segments from the path, such as the slug or id. searchParams contain query-string values such as filters or pagination. In Next.js 16 both are Promises in Server Components and must be awaited.',
    },
  },
  {
    id: 'nextjs-link-navigation',
    level: 'Basic',
    title: 'Link, Navigation Hooks and Prefetching',
    summary: 'Navigate without full document reloads and keep route state predictable.',
    notes: [
      'Use next/link for declarative navigation. It provides accessible links and route prefetching for visible links.',
      'Use useRouter() for imperative navigation in Client Components, and usePathname() or useSearchParams() to read URL state.',
      'Do not replace an <a> with a button when the action navigates to another URL.',
      'Prefetching reduces navigation latency, but private or dynamic routes should still verify access on the server.',
      'Use loading.tsx and Suspense to avoid blank route transitions.',
    ],
    code: `'use client';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

export function Nav() {
  const router = useRouter();
  const pathname = usePathname();
  return <nav>
    <Link href="/products" aria-current={pathname === '/products' ? 'page' : undefined}>Products</Link>
    <button onClick={() => router.push('/dashboard')}>Open dashboard</button>
  </nav>;
}`,
    flow: {
      title: 'Link navigation lifecycle',
      steps: ['Link enters the viewport', 'Next.js prefetches route segments', 'User activates Link', 'Router updates URL', 'Only changed segments render', 'Shared layout state remains'],
    },
    diagram: {
      title: 'Navigation data flow',
      blocks: ['Link', 'Prefetch cache', 'Router payload', 'Matched layout', 'Changed page segments'],
    },
    interview: {
      question: 'When should you use Link instead of useRouter?',
      answer: 'Use Link for normal navigable URLs because it provides correct link semantics and prefetching. useRouter is for imperative navigation initiated by application logic after an action or validation.',
    },
  },
  {
    id: 'nextjs-route-groups-loading-errors',
    level: 'Intermediate',
    title: 'Route Groups and Loading/Error Boundaries',
    summary: 'Organise routes and isolate loading or failure states without changing URLs.',
    notes: [
      'Route groups use (name) folders to organise code. They do not add a URL segment.',
      'loading.tsx creates a Suspense boundary for the route segment and displays fallback UI while content loads.',
      'error.tsx is a Client Component boundary that catches rendering and data errors inside that route segment.',
      'not-found.tsx renders a segment or global 404 UI. Call notFound() to select it programmatically.',
      'global-error.tsx handles errors in the root layout and must define its own html and body.',
    ],
    code: `app/
  (marketing)/
    layout.tsx
    page.tsx
  dashboard/
    layout.tsx
    loading.tsx
    error.tsx
    page.tsx

// app/dashboard/page.tsx
export default async function Dashboard() {
  const data = await loadDashboard();
  if (!data) notFound();
  return <h1>{data.title}</h1>;
}`,
    flow: {
      title: 'Loading and error boundary isolation',
      steps: ['Navigate to route', 'Shared shell renders', 'loading.tsx shows fallback?', 'Yes: stream route result', 'Error thrown?', 'No: content. Yes: nearest error.tsx'],
    },
    diagram: {
      title: 'Route boundary hierarchy',
      blocks: ['Root layout', 'Loading boundary', 'Page subtree', 'Not-found boundary', 'Error boundary', 'Fallback UI'],
    },
    interview: {
      question: 'What is the difference between loading.tsx and error.tsx?',
      answer: 'loading.tsx supplies Suspense fallback UI while route data or components are pending. error.tsx catches thrown rendering errors for the segment and provides recovery UI. It must be a Client Component, while loading UI is usually server-capable.',
    },
  },
  {
    id: 'nextjs-server-actions-revalidation',
    level: 'Intermediate',
    title: 'Server Action Security and Revalidation',
    summary: 'Perform authorised mutations and update only the caches and UI that depend on the change.',
    notes: [
      'Server Actions are server entry points. Validate data, enforce authentication and authorize the specific resource.',
      'Use revalidatePath for a known URL, revalidateTag for dependency-tagged cached data, and updateTag for immediate Server Action cache refresh.',
      'redirect() can stop an action after a successful mutation. Keep mutations and redirects in try/catch boundaries carefully.',
      'useActionState/ useFormState patterns expose pending and returned errors to Client Components; return serializable values.',
      'Optimistic updates improve responsiveness but require rollback and confirmation from the server result.',
    ],
    code: `'use server';
import { revalidateTag, updateTag } from 'next/cache';

export async function deletePost(id: string) {
  const session = await requireSession();
  if (!(await canDelete(session.user.id, id))) throw new Error('Forbidden');
  await db.post.delete({ where: { id } });
  revalidateTag('posts', 'max');
  updateTag('post-' + id);
  return { ok: true };
}`,
    flow: {
      title: 'Secure mutation and cache refresh',
      steps: ['Form calls Server Action', 'Authenticate session', 'Authorize resource', 'Validate input', 'Mutation succeeds?', 'No: return error. Yes: invalidate cache and revalidate'],
    },
    interview: {
      question: 'How are layouts protected from unauthorized data access?',
      answer: 'They are not a security boundary. Layout code, Server Actions and Route Handlers must independently validate the session and authorization. Hiding navigation or checking access only in proxy.ts does not protect data behind direct requests.',
    },
  },
  {
    id: 'nextjs-caching-components',
    level: 'Advanced',
    title: 'Cache Components and Cache Lifetimes',
    summary: 'Control which work can be cached and combine static shells with dynamic data.',
    notes: [
      'Next.js 16 cacheComponents enables an explicit cache model and supports Suspense-based static and dynamic composition.',
      'Use cacheTag() to label cached data for targeted invalidation and cacheLife() to define lifetime/policies.',
      'revalidateTag(tag, profile) works for stale-while-revalidate invalidation; updateTag(tag) provides immediate invalidation within Server Actions.',
      'Do not cache secrets or user-personalized responses unless the cache key and access boundary include the user context safely.',
      'The Full Route Cache stores static route output; the Data Cache stores data; the Router Cache stores client route navigation payloads.',
    ],
    code: `import { cacheLife, cacheTag } from 'next/cache';

export async function getProducts() {
  'use cache';
  cacheLife('hours');
  cacheTag('products');
  return db.product.findMany();
}

// after creating a product
revalidateTag('products', 'max');
// after a Server Action needing immediate refresh
updateTag('products');`,
    flow: {
      title: 'Next.js cache invalidation',
      steps: ['Server action changes data', 'Choose tag, path or time revalidation', 'Invalidate matching cache entries', 'Next render fetches current data', 'Static shell can remain reusable', 'Dynamic hole streams fresh data'],
    },
    diagram: {
      title: 'Next.js cache layers',
      blocks: ['Browser Router Cache', 'CDN/Edge cache', 'Full Route Cache', 'Data Cache', 'Database'],
    },
    interview: {
      question: 'What is the difference between revalidateTag and updateTag?',
      answer: 'revalidateTag refreshes tagged cache entries for later revalidation or stale-while-revalidate behavior, depending on its profile. updateTag provides immediate cache expiration for the current user journey and is intended for Server Actions that need a read-your-writes refresh.',
    },
  },
  {
    id: 'nextjs-parallel-intercepted-routes',
    level: 'Advanced',
    title: 'Parallel and Intercepting Routes',
    summary: 'Render several route slots together and show contextual overlays during client navigation.',
    notes: [
      'Parallel routes use @folder slots and a layout named prop to render them beside the main page.',
      'Intercepting routes use (.) and (..) conventions to load an alternate route during navigation while preserving a direct-URL fallback.',
      'A common pattern is a modal photo or account panel over a product list, implemented with parallel routes and intercepting routes.',
      'A refresh or direct visit must render the full page fallback rather than only an overlay slot.',
      'Keep slot conditions explicit and provide default.tsx fallbacks to prevent unmatched slots from breaking navigation.',
    ],
    code: `app/
  layout.tsx
  page.tsx
  @modal/
    default.tsx
    (.)photos/[id]/page.tsx
  photos/[id]/page.tsx

// app/layout.tsx
export default function Layout({ children, modal }) {
  return <>{children}{modal}</>;
}`,
    flow: {
      title: 'Intercepted modal navigation',
      steps: ['User clicks photo from list', 'Router uses intercepted @modal route', 'Main list remains mounted', 'Modal slot renders', 'Refresh or direct URL?', 'Yes: full photos/[id] fallback page'],
    },
    interview: {
      question: 'What are parallel and intercepted routes used for?',
      answer: 'Parallel routes render multiple URL-aware slots in one layout. Intercepted routes replace or augment the destination UI during navigation, such as opening a modal while preserving the underlying page. Direct loads need a normal full-page route fallback.',
    },
  },
  {
    id: 'nextjs-streaming-suspense',
    level: 'Advanced',
    title: 'Streaming, Partial Prerendering and Suspense',
    summary: 'Serve static shell content first and stream request-specific sections when ready.',
    notes: [
      'Streaming sends HTML chunks as Server Components finish, without waiting for all server work.',
      'Place Suspense around slow independent sections; a page-shell Suspense boundary can allow the rest of the layout to remain fast.',
      'cacheComponents allows static shell output to coexist with dynamic holes, but unstable async work should be isolated.',
      'Avoid waterfalls by starting independent promises together and awaiting only when needed, or use Promise.all for known dependencies.',
      'Loading fallbacks should preserve approximate layout to minimize cumulative layout shift.',
    ],
    code: `import { Suspense } from 'react';

export default async function Page() {
  const postPromise = getPost();
  const authorPromise = getAuthor();
  return <>
    <h1>Article</h1>
    <Suspense fallback={<p>Loading post…</p>}><Post promise={postPromise} /></Suspense>
    <Suspense fallback={<p>Loading author…</p>}><Author promise={authorPromise} /></Suspense>
  </>;
}`,
    flow: {
      title: 'Streaming independent page sections',
      steps: ['Server starts independent requests', 'Static shell renders', 'First shell is streamed', 'Post or author finishes?', 'Post: stream Post. Author: stream Author', 'Page is complete'],
    },
    interview: {
      question: 'How does Suspense improve server-rendered pages?',
      answer: 'It lets Next.js render a static shell and send meaningful fallback UI immediately while slow Server Components continue loading. Independent boundaries stream when ready instead of blocking the entire route response.',
    },
  },
  {
    id: 'nextjs-authentication-authorization',
    level: 'Advanced',
    title: 'Authentication and Authorization Boundaries',
    summary: 'Protect routes and server resources using sessions, proxy checks and authorization at the data boundary.',
    notes: [
      'Authentication proves identity. Authorization decides whether that identity may access or mutate a resource.',
      'Use framework or library session primitives over custom password/session cryptography.',
      'Proxy.ts can redirect unauthenticated navigation quickly, but it is not the final authorization check.',
      'Every Server Action, Route Handler and server data function that returns private data must verify permission.',
      'Protect cookies with httpOnly, secure and sameSite settings where appropriate. Never expose session secrets to NEXT_PUBLIC_* variables.',
    ],
    code: `export async function getPrivatePost(id: string) {
  const session = await requireSession();
  const post = await db.post.findUnique({ where: { id } });
  if (!post) notFound();
  if (post.ownerId !== session.user.id && !session.user.admin) {
    throw new Error('Forbidden');
  }
  return post;
}`,
    flow: {
      title: 'Server authorization chain',
      steps: ['Request private resource', 'proxy.ts performs optional early redirect', 'Server reads secure session', 'Load resource', 'Check ownership or role', 'Allow or deny'],
    },
    diagram: {
      title: 'Protection in depth',
      blocks: ['Proxy redirect', 'Server session', 'Resource lookup', 'Authorization rule', 'Authorized result'],
    },
    interview: {
      question: 'Can proxy.ts alone secure an API route or server action?',
      answer: 'No. proxy.ts is useful for early redirects and request checks, but it is not a substitute for server-side authorization. Direct API, Server Action and data access can bypass UI assumptions, so each operation must verify identity and resource permission.',
    },
  },
  {
    id: 'nextjs-testing-debugging',
    level: 'Advanced',
    title: 'Testing and Debugging Next.js Applications',
    summary: 'Test UI behavior, server actions and route boundaries with the right level of integration.',
    notes: [
      'Use unit/component tests for small logic and integration tests for routes, forms and server boundaries.',
      'Use Playwright or a browser test for navigation, cookies, redirects, hydration and real network behavior.',
      'Mock network adapters and databases at integration boundaries rather than mocking framework internals.',
      'Test 404, loading, error, unauthorized, success and cache invalidation states.',
      'Debug server logs, browser network traces and build output together. Confirm which work ran on server versus client.',
    ],
    code: `import { test, expect } from '@playwright/test';

test('protected route redirects', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/login$/);
});

test('shows product after navigation', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('link', { name: 'Laptop' }).click();
  await expect(page.getByRole('heading', { name: 'Laptop' })).toBeVisible();
});`,
    flow: {
      title: 'Next.js test strategy',
      steps: ['Unit-test pure/server logic', 'Component-test Client UI', 'Integration-test actions and routes', 'Browser-test navigation and auth', 'Run build and preview'],
    },
    interview: {
      question: 'How should Next.js applications be tested?',
      answer: 'Use unit tests for pure logic, component tests for accessible interaction, integration tests for Server Actions and route boundaries, and Playwright for navigation, authentication and browser behavior. Mock external services rather than framework internals, and test server-only failure states.',
    },
  },
];
