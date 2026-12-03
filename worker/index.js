// slikai.me: serves the static files in ../site, redirects www to the bare domain,
// sends unknown paths to the home page, and adds security and cache headers.
// The home page's default language follows the visitor's country (Cloudflare's request.cf.country):
// Croatian in the countries listed below, English everywhere else. A language the visitor picks
// with the HR/EN switch is kept in their browser and wins over this default. Search engines get Croatian.

// Countries that get Croatian by default: Croatia, Bosnia and Herzegovina, Serbia, Montenegro, Slovenia.
const CROATIAN_COUNTRIES = new Set(["HR", "BA", "RS", "ME", "SI"]);
const HOME_PATHS = new Set(["/", "/index", "/index.html"]);
// Search engine crawlers always get Croatian, so Google and others index the Croatian page
// wherever they crawl from (Googlebot mostly crawls from the US).
const SEARCH_BOTS = /googlebot|google-inspectiontool|googleother|storebot-google|bingbot|bingpreview|yandex|duckduckbot|applebot|baiduspider|slurp|seznambot|petalbot/i;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.slikai.me") {
      url.hostname = "slikai.me";
      return Response.redirect(url.toString(), 301);
    }
    // AI agents that ask for Markdown (Accept: text/markdown) get the home page as /index.md.
    const wantsMarkdown = (request.headers.get("accept") || "").includes("text/markdown");
    const isHome = HOME_PATHS.has(url.pathname);
    const res = isHome && wantsMarkdown
      ? await env.ASSETS.fetch(new Request(url.origin + "/index.md", request))
      : await env.ASSETS.fetch(request);
    if (res.status === 404) return Response.redirect(url.origin + "/", 302);

    const out = new Response(res.body, res);
    out.headers.set("x-content-type-options", "nosniff");
    out.headers.set("referrer-policy", "strict-origin-when-cross-origin");
    if (url.pathname.endsWith(".md") || (isHome && wantsMarkdown)) out.headers.set("content-type", "text/markdown; charset=utf-8");
    if (url.pathname.endsWith(".txt")) out.headers.set("content-type", "text/plain; charset=utf-8");
    if (isHome) {
      out.headers.set("vary", "accept, cf-ipcountry, user-agent");
      out.headers.set("link", '</index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain"');
    }
    const type = out.headers.get("content-type") || "";

    if (isHome && type.startsWith("text/html")) {
      const country = (request.cf && request.cf.country) || "";
      const isSearchBot = SEARCH_BOTS.test(request.headers.get("user-agent") || "");
      const lang = isSearchBot || CROATIAN_COUNTRIES.has(country) ? "hr" : "en";
      // The page differs by country, so only the visitor's own browser may cache it.
      out.headers.set("cache-control", "private, max-age=300");
      return new HTMLRewriter()
        .on("html", { element(el) { el.setAttribute("lang", lang); el.setAttribute("data-geo-lang", lang); } })
        .transform(out);
    }

    out.headers.set("cache-control", type.startsWith("image/") ? "public, max-age=86400" : "public, max-age=300");
    return out;
  },
};
