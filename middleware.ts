import { NextRequest, NextResponse } from 'next/server'
// Written by scripts/generate-llms-txt.mjs before the build (prebuild/predev).
import mdRoutes from './generated/md-routes.json'

const SITE = 'https://memgraph.com/docs'
const routes = new Set<string>(mdRoutes)

/** The q value of the first Accept entry matching `type`, or 0 if none does. */
function quality(accept: string, type: string): number {
  for (const part of accept.split(',')) {
    const [media, ...params] = part.trim().toLowerCase().split(';')
    if (media.trim() !== type) continue
    const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='))
    const value = q ? Number(q.slice(2)) : 1
    return Number.isFinite(value) ? value : 0
  }
  return 0
}

/**
 * Content negotiation for agents: a request that prefers text/markdown over
 * text/html (Claude Code, Cursor, OpenCode and others send Accept: text/markdown)
 * gets the page's generated .md version instead of HTML. Browsers never ask for
 * text/markdown, so they keep getting HTML. HTML pages advertise their Markdown
 * version in a Link header too.
 */
export function middleware(request: NextRequest) {
  // Without the /docs basePath, e.g. "/database/querying/vector-search".
  const route = request.nextUrl.pathname.replace(/\/$/, '') || '/'
  // The docs home has no Markdown version of its own: its Markdown answer is
  // llms.txt, which explains how agents can use the docs and lists every page.
  if (route !== '/' && !routes.has(route)) return NextResponse.next()

  const md = route === '/' ? '/llms.txt' : `${route}.md`
  const accept = request.headers.get('accept') ?? ''
  const wantsMarkdown = quality(accept, 'text/markdown')
  const markdown = wantsMarkdown > 0 && wantsMarkdown >= quality(accept, 'text/html')
  const response = markdown
    ? NextResponse.rewrite(new URL(`${request.nextUrl.basePath}${md}`, request.url))
    : NextResponse.next()
  // The same URL now has two representations; caches must key on Accept.
  response.headers.set('Vary', 'Accept')
  // llms.txt is served as text/plain; it is Markdown, which is what was asked for.
  if (markdown && route === '/') response.headers.set('Content-Type', 'text/markdown; charset=utf-8')
  if (!markdown) {
    response.headers.set('Link', `<${SITE}${md}>; rel="alternate"; type="text/markdown"`)
  }
  return response
}

export const config = {
  // Pages only: not Next.js internals, API routes or files with an extension.
  // The docs root needs its own entry; the pattern doesn't match an empty path.
  matcher: ['/', '/((?!_next/|api/|.*\\.[^/]+$).*)'],
}
