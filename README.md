# Slikai

**Photo booths with virtual themes.** Guests take a photo, pick a style on screen (pirates, fantasy, anime and more), and get the edited photo printed on the spot. We rent the booths out for weddings, birthdays and other events in Croatia.

- Website: [slikai.me](https://slikai.me) (Croatian and English)
- Raise: [slikai.me/raise](https://slikai.me/raise): $SLIK on [Backable](https://www.backable.biz), opening Dec 15, 2026
- 3D models: [Photo Booth](https://slikai.me/photo-booth-3d) and [Photo Box](https://slikai.me/photo-box-3d) (drag to turn)
- Brand kit: [slikai.me/brand](https://slikai.me/brand)
- X: [@slikaime](https://x.com/slikaime) · Instagram: [@slikai_me](https://www.instagram.com/slikai_me/) · TikTok: [@slikaime](https://www.tiktok.com/@slikaime)

## Two products

| | Photo Booth | Photo Box |
| --- | --- | --- |
| For | Weddings and bigger venues | Birthdays and smaller events |
| Form | Human-height screen, like a mirror | Small, portable box |
| Area | Dalmatia for now | All of Croatia |

Both have a touchscreen, an on-site photo printer and our own software with AI photo editing built in.

## What's in this repository

| Folder | What it is |
| --- | --- |
| `site/` | The slikai.me website: home page (Croatian and English), the investor page `/raise`, the brand page `/brand`, the embeddable 3D model pages, and `llms.txt` / `index.md` for AI agents |
| `worker/` | The Cloudflare Worker that serves the site: language by visitor country, www redirect, security and cache headers |
| `designs/photo-booth/`, `designs/photo-box/` | Concept models of both devices: 2D drawings, interactive 3D viewers (three.js), renders and turntable videos |
| `designs/website-presets/` | The 13 website looks we compared before choosing the "Retro film" style |
| `brand-kit/` | Logo, colours and fonts (`tokens.json` is the source of truth), components and social images |
| `og/` | Sources for the link preview images |

## Run it

The site is static files plus one Worker, deployed with [Wrangler](https://developers.cloudflare.com/workers/wrangler/):

```
npx wrangler dev      # local preview
npx wrangler deploy   # deploy to slikai.me (needs access to our Cloudflare account)
```

## What's next

The photo booth app itself: choose a style, take photos, see the AI edit, print. A clickable prototype is the next milestone, and it will be published here as it's built.

---

© 2026 Slikai. The code is shared so people can see what we build. The brand, logo and photos are not licensed for reuse: the people in the photos agreed to be shown by Slikai, not by others.
