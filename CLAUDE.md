# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A one-page personal brand site for 날아람, a freelance marketer and creator. It covers 1:1 consulting, courses and e-books, channels, and contact. It is plain HTML/CSS/JS with no build step, no package manager and no tests. Copy and comments are in Korean.

## Running it

- Open `index.html` directly in a browser. No server is needed.
- Open `index.html?preview=1` for **preview mode**. It shows every slot whose value is empty in `SITE` as a dashed box labelled with the missing key, and shows a banner at the top. Use it to check layout before real content exists.
- Fonts come from CDNs (Google Fonts for Noto Serif KR, jsDelivr for Pretendard), so offline rendering falls back to system fonts.

## Architecture: content is data, the HTML is a shell

All editable content lives in the `SITE` object at the top of `script.js`, which has `profile`, `contact`, `consulting`, `reviews`, `products`, `channels` and `about`. `index.html` holds the static copy plus empty containers (`#reviewTrack`, `#productGrid`, `#channelGrid`, `#timeline`, `#consultInfo`, and so on). The IIFE below `SITE` fills those containers at load.

The site is built around **hide what's empty**:
- An empty string or empty array means the element is hidden on the public page, through `markMissing()`. In preview mode it gets `.is-missing` instead, styled at the bottom of `styles.css`.
- Whole sections disappear when their data is empty. `#reviews` and `#products` hide with no entries. `#channels` and `#channelStrip` hide when no channel has a valid `http(s)` URL. `#contact` hides when no form URL or email exists.
- `pruneAnchors()` runs after rendering and hides every `href="#id"` link (nav, footer) that points to a hidden section. If you add a section or nav item, keep the order in `init()`: render first, then `renderActions()`, then `pruneAnchors()`.
- Photos use `data-photo="profile.heroPhoto"`, a dot path into `SITE`. If the image is missing or fails to load, the parent grid gets `.no-photo`, so the layout reflows to one column.

**CTA links** are declared as `data-action="consulting|collab|lecture"`. `actionUrl()` resolves each one to its form URL in `SITE.contact.*FormUrl`. If there is no form URL it falls back to `mailto:` the contact email with a preset subject, and if neither exists the link is marked missing. Add new CTAs through `ACTIONS` rather than hardcoding `href`.

DOM nodes are built with the small `h(tag, attrs, ...children)` helper using text nodes. Keep it that way rather than using `innerHTML`, since `SITE` values are inserted as text. URLs and image paths are validated by `isWebUrl`, `isEmail` and `isImagePath`.

The mobile sticky bottom CTA (`#stickyCta`) shows only after the hero scrolls out, while the contact section is off screen and the menu is closed (`updateSticky()`). The CSS hides it at ≥960px.

## Content rule (from the comments in script.js)

Do not invent prices, schedules, reviews, metrics or URLs. Leave unconfirmed values empty, because the hide-when-empty behaviour exists so the page never shows placeholder or fake data. The `perspectives` copy in `SITE.about` is a draft for the owner to rewrite. Remaining `TODO`s are owner-supplied values plus `og:image`/`og:url` in `<head>`.

## Styling

`styles.css` is mobile-first, with `min-width` breakpoints at 480, 640, 768, 900, 960 and 1080px. It uses a design-token approach in `:root`:
- an ivory background ladder (`--paper` → `--paper-soft` → `--paper-tint` → `--paper-warm`) applied as `.band-*` classes, so sections are separated by tone, not shadows
- one dark `.band-ink` section, used for contact
- charcoal buttons with a 4px radius, 8px cards
- a single terracotta accent, `--point`
- serif headings, sans body text

Keep new sections on this ladder, and don't add more accent colours or shadows.
