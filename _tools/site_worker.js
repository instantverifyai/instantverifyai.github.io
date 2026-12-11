// instantverifyai.com on Cloudflare (replaces GitHub Pages hosting, 2026-12-11).
// Serves the static site from dist/ and answers /signup on the same address by
// handing it to the chat/signup Worker (iv-site-agent) over a service binding.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.hostname === "www.instantverifyai.com") {
      url.hostname = "instantverifyai.com";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === "/signup") {
      return env.AGENT.fetch(new Request("https://api.instantverifyai.com/signup", req));
    }
    return env.ASSETS.fetch(req);
  },
};
