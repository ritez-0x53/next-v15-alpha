# 🚀 Next.js 15 Rendering Guide

This guide explains all the rendering strategies in **Next.js 15**, including:

- React Server Components (RSC)
- Server-Side Rendering (SSR)
- Static Site Generation (SSG)
- Incremental Static Regeneration (ISR)
- Client-Side Rendering (CSR)

Each section includes **what it is**, **when to use it**, and an **example**.

---

## 📌 1. React Server Components (RSC)

**What it is**  
- Default in App Router (`app/` directory).  
- Runs **only on the server**.  
- No client-side JavaScript is sent for these components.  

**When to use**  
- For data fetching and rendering static or dynamic content.  
- For reducing bundle size and improving performance.  

**Example**
\`\`\`tsx
// app/products/page.tsx

export default async function ProductsPage() {
  const res = await fetch('https://fakestoreapi.com/products', {
    cache: 'no-store' // always fetch fresh data (SSR-like)
  });
  const products = await res.json();

  return (
    <div>
      <h1>Products</h1>
      <ul>
        {products.map((p: any) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
  );
}
\`\`\`

---

## 📌 2. Server-Side Rendering (SSR)

**What it is**  
- HTML is generated **on each request**.  
- Useful for **personalized or frequently updated content**.  

**When to use**  
- Dashboards, user-specific data, admin panels.  

**Example (App Router)**
\`\`\`tsx
// app/dashboard/page.tsx

import { cookies } from 'next/headers';

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  const res = await fetch('https://api.example.com/data', {
    cache: 'no-store' // disable cache, SSR mode
  });
  const data = await res.json();

  return (
    <main>
      <h1>Your Dashboard</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
\`\`\`

---

## 📌 3. Static Site Generation (SSG)

**What it is**  
- HTML is **pre-rendered at build time**.  
- No server work is needed on request.  

**When to use**  
- Blogs, docs, marketing pages.  

**Example**
\`\`\`tsx
// app/blog/[slug]/page.tsx

type Props = {
  params: { slug: string };
};

// Replace getStaticPaths
export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/posts');
  const posts: { slug: string }[] = await res.json();

  return posts.map((post) => ({ slug: post.slug }));
}

// Replace getStaticProps
export default async function BlogPost({ params }: Props) {
  const res = await fetch(`https://api.example.com/posts/${params.slug}`);
  const post = await res.json();

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}
\`\`\`

---

## 📌 4. Incremental Static Regeneration (ISR)

**What it is**  
- Like SSG, but the static page **regenerates in the background** after a given time.  
- Combines the **speed of SSG** with the **freshness of SSR**.  

**When to use**  
- Product catalogs, blogs, news websites.  

**Example**
\`\`\`tsx
// app/products/[id]/page.tsx

type Props = {
  params: { id: string };
};

export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/products');
  const products: { id: string }[] = await res.json();
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductPage({ params }: Props) {
  const res = await fetch(`https://api.example.com/products/${params.id}`, {
    next: { revalidate: 60 } // regenerate every 60 seconds
  });
  const product = await res.json();

  return (
    <div>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
    </div>
  );
}
\`\`\`

---

## 📌 5. Client-Side Rendering (CSR)

**What it is**  
- Page loads with an empty HTML shell.  
- Data is fetched and rendered **entirely in the browser**.  

**When to use**  
- Highly interactive UIs, dashboards, widgets.  
- SEO is not a priority.  

**Example**
\`\`\`tsx
'use client';

import useSWR from 'swr';

export default function Dashboard() {
  const { data, error, isLoading } = useSWR('/api/user', (url) =>
    fetch(url).then((res) => res.json())
  );

  if (error) return <div>Failed to load</div>;
  if (isLoading) return <div>Loading...</div>;

  return <div>Welcome {data.name}</div>;
}
\`\`\`

---

## 📊 Comparison Table

| Rendering Type | Runs Where? | HTML Generated | Use Case |
|----------------|-------------|----------------|----------|
| **RSC**        | Server only | Request/Build  | Efficient data fetching, smaller bundles |
| **SSR**        | Server      | On each request | Personalized data, dashboards |
| **SSG**        | Build time  | `next build`   | Blogs, docs, static content |
| **ISR**        | Server + Static | Static + revalidated | Catalogs, news sites |
| **CSR**        | Browser     | After JS loads | Interactive apps, widgets |

---

## ✅ Summary

- Use **RSC** for default server-rendered components.  
- Use **SSR** when you need **always fresh data**.  
- Use **SSG** for **static pages** that rarely change.  
- Use **ISR** to **keep static pages fresh automatically**.  
- Use **CSR** for **client-only interactivity**.  

Next.js 15 makes it easy to **mix and match rendering modes** in one application depending on your needs. 🚀
