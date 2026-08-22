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

Nothing is transmitted, logged, or stored anywhere. It's a closed loop —
one static HTML file, no server, no database, no analytics.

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

## Disclaimer

Made purely as a joke for a private friend group. Doesn't collect, store, or
transmit any real messages. Use responsibly — or don't, it's a prank app.

---

<div align="center">
<sub>Built with 😂 by <a href="https://github.com/leukode-labs">leukode-labs</a></sub>
</div>
