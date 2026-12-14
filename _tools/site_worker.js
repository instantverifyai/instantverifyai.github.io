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
      const type = req.headers.get("Content-Type") || "";
      if (req.method === "POST" && type.includes("application/x-www-form-urlencoded")) {
        // Plain HTML form post (no JavaScript): pass it on as JSON, then send the visitor back to the thank-you view.
        const data = Object.fromEntries(new URLSearchParams(await req.text()));
        const fwd = new Request("https://api.instantverifyai.com/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Origin": "https://instantverifyai.com" },
          body: JSON.stringify(data),
        });
        const r = await env.AGENT.fetch(fwd);
        const back = new URL("/", url); back.searchParams.set("signup", r.ok ? "thanks" : "error"); back.hash = "signup";
        return Response.redirect(back.toString(), 303);
      }
      return env.AGENT.fetch(new Request("https://api.instantverifyai.com/signup", req));
    }
    return env.ASSETS.fetch(req);
  },
};
