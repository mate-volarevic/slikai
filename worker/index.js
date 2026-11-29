// slikai.me: serves the static files in ../site, redirects www to the bare domain,
// sends unknown paths to the home page, and adds security and cache headers.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.slikai.me") {
      url.hostname = "slikai.me";
      return Response.redirect(url.toString(), 301);
    }
    const res = await env.ASSETS.fetch(request);
    if (res.status === 404) return Response.redirect(url.origin + "/", 302);

    const out = new Response(res.body, res);
    const type = out.headers.get("content-type") || "";
    out.headers.set("x-content-type-options", "nosniff");
    out.headers.set("referrer-policy", "strict-origin-when-cross-origin");
    out.headers.set("cache-control", type.startsWith("image/") ? "public, max-age=86400" : "public, max-age=300");
    return out;
  },
};
