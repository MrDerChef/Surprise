# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A phone-only, scroll-through birthday surprise site in `birthday-site/`. Plain HTML/CSS/JS: no build step, no package manager, no tests, no linter. Deployed to GitHub Pages by `.github/workflows/static.yml` (uploads `./birthday-site` on push to `main`). See `birthday-site/README.md` for the full user-facing docs.

## Running locally

```
cd birthday-site && python3 -m http.server 8000
```

A desktop gate hides the site on wide, mouse-driven screens (shows a QR code instead). To see the real experience, narrow the window below ~700px or use the DevTools device toolbar.

## Architecture

- **All personal content lives in `js/config.js`** (`window.BDAY_CONFIG`): names, DOB, schedule, every scene's text, poem, audio path, email logging key, theme overrides. Reusing the site for someone else means editing only this file plus `assets/audio/song.mp3`. Prefer config changes over hardcoding text in HTML/JS.
- **Script load order matters** (plain `<script>` tags in `index.html`, no modules): `vendor/qrcode.js` → `config` → `fx` → `core` → `quiz` → `story` → `poem` → `finale` → `schedule` → `boot`. Each file is an IIFE that attaches to the shared global `window.BDAY` (`B`); `core.js` creates it and exposes helpers (`B.$`, `B.fmt`, `B.unlock`, `B.observe`, `B.audio`, email logging), and `boot.js` calls each module's `init*` and `B.schedule.start()`.
- **Text binding:** elements with `data-t="path.in.config"` are filled by `B.bindText`. `B.fmt` expands placeholders `{first}`, `{name}`, `{nick}`, `{host}`, `{from}` in config strings.
- **Scene flow:** scenes are `<section>`s in `index.html`, hidden until unlocked (`B.unlock` / `B.revealStory`). Quiz → about/life/poem story scenes → finale (envelope, cake, fireworks). Scroll reveals use `B.observe` (IntersectionObserver on `.reveal`/`.para`).
- **Time gating (`js/schedule.js`):** compares the device clock to fixed IST instants (`schedule.open`/`close`) to show countdown, experience, or "closed" screen. `schedule.allowPreview` adds a state switcher for testing and **must be `false` when shipped**. The check is client-side only; a true close requires unpublishing Pages.
- **Answer logging:** quiz answers are POSTed to Web3Forms using `logging.accessKey` (public by design); empty key disables logging.
- **Effects:** `js/fx.js` is canvas-based (weed-leaf particles via a shared `Path2D`, confetti, fireworks). The same leaf path is inlined in `index.html` and `boot.js`; change all three together. Tap leaves fall back to DOM spans (`B.tapStar`) when the desktop gate is visible. Honour `B.reduce` (prefers-reduced-motion) in any new animation.
- All paths are relative so the site works under a GitHub Pages `/REPO/` sub-path.
- The hero (photo on a mountain labelled KOH SAMUI) sits at the top of `#s-about`; the finale card embeds an inline-SVG chai-stall scene whose speech bubbles come from `finale.teaQ` / `finale.teaA`. The photo is `assets/image/gaurav.jpg` (converted from the original `image.heic`, which browsers can't display).
