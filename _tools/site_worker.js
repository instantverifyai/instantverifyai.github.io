// instantverifyai.com on Cloudflare (replaces GitHub Pages hosting, 2026-12-11).
// Serves the static site from dist/ and answers /signup on the same address by
// handing it to the chat/signup Worker (iv-site-agent) over a service binding.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    // One hop to https://instantverifyai.com for plain-http and www requests.
    // GitHub Pages forced https; Cloudflare passes http through, so browsers
    // showed "Connection is not encrypted" (2026-12-13).
    if (url.protocol === "http:" || url.hostname === "www.instantverifyai.com") {
      url.protocol = "https:";
      url.hostname = "instantverifyai.com";
      const safe = req.method === "GET" || req.method === "HEAD";
      return Response.redirect(url.toString(), safe ? 301 : 308);
    }
    if (url.pathname === "/signup") {
      return env.AGENT.fetch(new Request("https://api.instantverifyai.com/signup", req));
    }
    return env.ASSETS.fetch(req);
  },
};
