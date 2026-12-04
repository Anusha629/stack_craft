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
];
