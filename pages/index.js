import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1>Rendering Methods in Next.js</h1>
      <ul>
        <li><Link href="/ssr">Server-Side Rendering (SSR)</Link></li>
        <li><Link href="/ssg">Static Site Generation (SSG)</Link></li>
        <li><Link href="/csr">Client-Side Rendering (CSR)</Link></li>
      </ul>
    </div>
  );
}
