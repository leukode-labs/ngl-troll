<div align="center">

<img src="assets/og-image.png" alt="spill. — anonymous message app" width="600">

# spill.

**A super clean, NGL-style anonymous message page — with a twist.**

![No backend](https://img.shields.io/badge/backend-none-lightgrey)
![Vanilla JS](https://img.shields.io/badge/stack-HTML%20%2F%20CSS%20%2F%20JS-7c3aed)
![4 languages](https://img.shields.io/badge/languages-EN%20%7C%20FR%20%7C%20SW%20%7C%20RW-ec4899)
![Purpose](https://img.shields.io/badge/purpose-friends%20only-ff5db1)

</div>

---

## What this is

A single-page "ask me anything, anonymously" app in the style of NGL/Sendit-style
apps. Pick a language, write a message, hit send... and get roasted instead of
actually sending anything. Built for one group chat's amusement.

## How it works

1. Visitor picks a language — English, Français, Kiswahili, or Ikinyarwanda
2. They write a message meant for you
3. They hit send, see a "Sending..." spinner
4. Instead of sending, they get roasted in the language they picked

The sender is told "gotcha. nothing was sent" — and as far as they're
concerned, that's true, no message ever reaches anyone. What actually
happens: it's saved to a private Convex database so you can read what
people wrote. Only you can see it (`admin.html`, gated by an admin key).

## Run it locally

No build step, no install. Just open the file:

```bash
open index.html      # macOS
start index.html      # Windows
```

Or serve it if you want a local URL:

```bash
npx serve .
```

## Deploy it

Drag the folder into [Netlify Drop](https://app.netlify.com/drop), or:

```bash
npx vercel deploy
```

or enable **GitHub Pages** on this repo (Settings → Pages → Deploy from branch).

## Tech

Plain HTML, CSS, and JavaScript. No framework, no dependencies, no build tools.
Fonts via Google Fonts CDN, flag icons via [flagcdn.com](https://flagcdn.com).

## Backend (Convex)

Messages are stored via a Convex HTTP action, called with plain `fetch()`
from `index.html` — no bundler needed.

- `convex/schema.ts` — `messages` table (text, lang)
- `convex/messages.ts` — `send` mutation, `list` query
- `convex/http.ts` — `POST /send` (public), `GET /messages` (needs
  `x-admin-key` header, checked against the `ADMIN_KEY` env var)
- `admin.html` — prompts for the admin key once per session, then shows
  the inbox

Cloud project: `leukode-labs/ngl-troll` on Convex.
Prod HTTP URL: `https://flippant-cod-675.convex.site`

To run locally against the dev deployment: `npx convex dev`.
To ship schema/function changes to prod: `npx convex deploy`.
To rotate the admin key: `npx convex env set ADMIN_KEY <new-value> --prod`,
then update the key you enter in `admin.html` (clear it via
`sessionStorage.removeItem("spill_admin_key")` in devtools, or just use a
private window).

## Disclaimer

Made purely as a joke for a private friend group. The sender is always
told nothing was sent — that part's the whole gag. What they type is
saved for you to read privately, gated behind an admin key. Don't put
this in front of people who wouldn't be fine with that.

---

<div align="center">
<sub>Built with 😂 by <a href="https://github.com/leukode-labs">leukode-labs</a></sub>
</div>
