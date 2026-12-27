# Three ways to render

The same Next.js page rendered on the server, at build time and in the browser.

**Topic:** SSR, SSG and CSR

Pages: `/ssr`, `/ssg`, `/csr`.

```
npm install
npm run dev
```
Open http://localhost:3000

SSG regeneration only happens with a production build (`npm run build && npm start`).

## Performance comparison (production build)
| Method | Server's first response (TTFB) | Content visible | HTML built | Best for |
|---|---|---|---|---|
| SSR | ~309 ms | ~415 ms | on every request | fresh or per-user data, SEO (dashboards, search results) |
| SSG | ~5 ms | ~105 ms | at build time (can revalidate) | content that rarely changes (blogs, docs) |
| CSR | ~6 ms | ~885 ms | in the browser | private, interactive screens where SEO does not matter |

Median of 5 loads on one machine. The API was a local copy with a fixed 300 ms delay, so the numbers compare the methods; they are not real internet timings.
SSG is fastest because the page is already built. SSR waits for the API before sending anything. CSR sends an empty shell quickly, then loads JavaScript and only then asks for the data.


## In simple words
SSR = built on each request. SSG = built once. CSR = built in the browser.
