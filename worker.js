// Written by build_index.py: do not edit by hand.
// Each page opens at its YouTube release time (GMT+6). Before that the page and its files answer 404,
// except poster.jpg, which the home page shows blurred.
const RELEASE = {};
const TITLE = {};

function closedPage(slug, t) {
  const day = new Date(t).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'Asia/Dhaka' });
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Coming soon | Matter Alive</title><link rel="icon" href="/assets/logo.png">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;color:#000;
background:#fff linear-gradient(rgba(191,191,191,.45) 2px,transparent 2px) 0 0/270px 270px,linear-gradient(90deg,rgba(191,191,191,.45) 2px,transparent 2px) 0 0/270px 270px,
linear-gradient(rgba(191,191,191,.2) 1px,transparent 1px) 0 0/54px 54px,linear-gradient(90deg,rgba(191,191,191,.2) 1px,transparent 1px) 0 0/54px 54px}
main{text-align:center;padding:24px;max-width:560px}img{width:64px}h1{font-size:40px;margin:12px 0 8px}p{font-size:20px;line-height:1.4}
a{display:inline-block;margin-top:12px;padding:12px 20px;border:2px solid #000;border-radius:10px;color:#000;font-weight:700;text-decoration:none}</style></head>
<body><main><img src="/assets/logo.png" alt=""><h1>Not out yet</h1><p>${TITLE[slug] || 'This experiment'} comes out on ${day}. Come back then to build it and run it.</p>
<a href="/#experiments">See the experiments that are out</a></main></body></html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const m = url.pathname.match(/^\/([a-z0-9-]+)(\/|$)/);
    if (m && RELEASE[m[1]] && Date.now() < Date.parse(RELEASE[m[1]]) && !url.pathname.endsWith('/poster.jpg')) {
      return new Response(closedPage(m[1], RELEASE[m[1]]), { status: 404,
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
    }
    return env.ASSETS.fetch(request);
  },
};
