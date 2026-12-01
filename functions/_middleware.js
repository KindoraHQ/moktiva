// Hide repository/internal files that Cloudflare Pages would otherwise serve
// from the site root. Only paths listed in _routes.json reach this middleware.
const HIDDEN = new Set(['/README.md', '/netlify.toml', '/wrangler.toml', '/.gitignore', '/_routes.json']);

export async function onRequest(context) {
  const path = new URL(context.request.url).pathname;
  if (HIDDEN.has(path)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  }
  return context.next();
}
