
# Next.js 15 App Router Guide

The **App Router** in Next.js 15 is the modern way of building applications. It introduces server components by default, nested layouts, streaming, and advanced data-fetching mechanisms.

---

## 1. Project Structure

The `app/` directory replaces the traditional `pages/` directory for routing.

```
app/
  layout.tsx        # Shared layout across all routes
  page.tsx          # Default page (root route)
  about/
    page.tsx        # Route: /about
  blog/
    layout.tsx      # Layout for blog section
    page.tsx        # Route: /blog
    [slug]/
      page.tsx      # Dynamic route: /blog/:slug
```

---

## 2. Server Components (RSC)

By default, components in the `app/` directory are **React Server Components (RSC)**.

Example:

```tsx
// app/page.tsx
export default function HomePage() {
  return <h1>Welcome to Next.js 15 App Router</h1>;
}
```

- Runs on the server by default.
- No client-side JavaScript unless explicitly marked.

---

## 3. Client Components

If you need interactivity (hooks, state, event listeners), mark components with `"use client"`.

```tsx
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>Count: {count}</button>
  );
}
```

---

## 4. Layouts and Nested Layouts

Layouts allow shared UI between routes.

```tsx
// app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <header>My App</header>
        <main>{children}</main>
        <footer>Footer</footer>
      </body>
    </html>
  );
}
```

Nested Layout Example:

```
app/
  dashboard/
    layout.tsx   # Layout for all dashboard pages
    page.tsx     # /dashboard
    settings/
      page.tsx   # /dashboard/settings
```

---

## 5. Loading UI and Streaming

Add `loading.tsx` to show fallback content while streaming.

```tsx
// app/dashboard/loading.tsx
export default function Loading() {
  return <p>Loading dashboard...</p>;
}
```

---

## 6. Error Handling

Add `error.tsx` for handling route errors.

```tsx
// app/dashboard/error.tsx
"use client";

export default function Error({ error, reset }) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
```

---

## 7. Dynamic Routes

Use `[param]` for dynamic routes.

```
app/blog/[slug]/page.tsx
```

```tsx
// app/blog/[slug]/page.tsx
interface Props {
  params: { slug: string };
}

export default function BlogPost({ params }: Props) {
  return <h1>Blog Post: {params.slug}</h1>;
}
```

---

## 8. generateStaticParams (SSG)

For static generation of dynamic routes.

```tsx
// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  return [{ slug: "hello-world" }, { slug: "nextjs-15" }];
}

export default function BlogPost({ params }) {
  return <h1>{params.slug}</h1>;
}
```

---

## 9. Data Fetching

### Server-side fetch
```tsx
// app/page.tsx
export default async function Home() {
  const data = await fetch("https://api.example.com/posts").then(res => res.json());
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
```

### Caching options
```tsx
await fetch("https://api.example.com/posts", { cache: "no-store" }); // SSR
await fetch("https://api.example.com/posts", { next: { revalidate: 60 } }); // ISR
```

---

## 10. Route Groups

Organize routes without affecting the URL by wrapping folders in `()`.

```
app/
  (marketing)/
    about/page.tsx   # /about
  (dashboard)/
    dashboard/page.tsx # /dashboard
```

---

## 11. API Routes in App Router

APIs can live inside the `app/` directory under `route.ts`.

```tsx
// app/api/hello/route.ts
export async function GET() {
  return Response.json({ message: "Hello from API" });
}
```

---

## 12. Middleware

Use `middleware.ts` for request handling (authentication, redirects, etc.).

```tsx
// middleware.ts
import { NextResponse } from "next/server";

export function middleware(request) {
  if (!request.cookies.get("auth")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}
```

---

## 13. Summary

- `app/` directory = modern routing system in Next.js 15
- Server Components by default (lighter and faster)
- `"use client"` for interactivity
- Layouts, nested layouts, streaming, error handling
- `generateStaticParams` for SSG
- `fetch` with caching options for SSR, ISR, and static caching
- API routes with `route.ts`
- Middleware for authentication and control

This new model makes apps **faster, more scalable, and more maintainable**.
