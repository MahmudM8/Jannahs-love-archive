# Love Story — interactive gift-website product

A vertical, snap-scrolling interactive love-letter experience (loading
screen → hero → baby/grown morph → envelope letter → videos → story swipe →
yes/no game → now-playing card → scrapbook → little-things flip cards →
TikTok-style reel feed → reasons deck → clickable star map → voice note →
final reveal).

**Start here → [`NEW_ORDER.md`](./NEW_ORDER.md)** for how to spin up a new
buyer's site.

## Folder map

- `lovestory-template/` — the blank engine + placeholder config. Copy this
  for every new order.
- `lovestory-jannah/` — a finished example order, built from the template,
  showing what a filled-in `config.js` looks like.

## How the architecture works

`index.html`, `style.css`, and `script.js` are identical across every order —
that's the reusable "engine." All person-specific content (name, photos,
letter, little things, reasons, star messages, song, voice note, optional
color theme) lives in a single `config.js` per order folder. `script.js`
reads `config.js` on page load and builds every screen from it, so making a
new order is just: copy the folder, fill in `config.js`, add media files,
deploy.

## Stack

Vanilla HTML/CSS/JS. No build step, no dependencies. Deploys anywhere static
(Vercel, Netlify, etc.) — matches your existing project stack.

## Where this could go next

Once you're doing enough orders that hand-editing `config.js` per buyer gets
tedious, the natural next step is an intake form (photos/videos/voice
notes/song/letter text) that auto-generates a filled `config.js` and
provisions the deploy — turning this from a template into a self-serve
product. That depends on how you want to sell and deliver it, so it's a
build-when-ready piece, not something baked in yet.