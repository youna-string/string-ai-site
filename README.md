# String AI website

Static GitHub Pages site for `stringaiapp.com` (`CNAME`). No framework build or hosting migration. `consent/`, `reset-password/`, existing videos, and legal/store destinations retain their existing roles.

`ko/` is the short Korean address for sharing (`stringaiapp.com/ko`). It only forwards to `/?lang=ko`; the landing page itself stays one file.

## Screenshots

The landing page uses the approved cream/charcoal/gold-ring posters, each once (placement: "Practice screens" below). The poster already contains its device frame and gold halo, so the website adds neither another frame nor rotation. CSS only crops the poster heading and logo.

Source owner: `../string-ai-app/store-assets/screenshots/compose.mjs` and its canonical `out/play-phone/{en,ko}/` PNGs. The phone canvas is 1080×1920; the same approved six-panel design serves the website. Website files are derived, never alternative UI illustrations.

```sh
python3 scripts/sync-store-images.py
python3 -m http.server 8090 --bind 127.0.0.1
```

`sync-store-images.py` uses the existing local Pillow/WebP runtime. It reads twelve canonical PNGs, records their SHA-256 hashes in `assets/screenshots/manifest.json`, and generates 432×768 and 864×1536 WebP variants. Both sizes preserve the exact 9:16 ratio and only downsample. Quality 90 retains UI text; the browser chooses a variant through `srcset`/`sizes`. One shared PNG serves the app icon. Content-hashed filenames permit caching and change when pixels change; stale derivatives in the generator-owned directory are removed on regeneration.

The script also owns the marked image map and six static image URLs in `index.html`. Do not edit generated filenames by hand. `applyLang()` changes text, alt text, `src`, and `srcset` together. Default with JavaScript is English; the Korean HTML and Korean images remain coherent without JavaScript. Localized poster text and localized source app captures are separate: a legacy source lacking a Korean capture remains its documented original until a real replacement is captured.

## September 19 completion

- All six panels use the approved final gold-ring layout. Duplicate feature-image crops and embedded base64 images were removed; landing HTML fell from 869,392 to 36,773 bytes.
- Final Chromium checks at 320 and 1280 pixels in English and Korean confirm six unique panels, correct language image selection, the unchanged 9:16 image ratio, and no horizontal overflow. The earlier September 12 layout also passed at 390 and 768 pixels.
- The lesson uses the approved student photo and actual iPhone Done pixels. The composition recipe and original source hashes live in the app repository; no replacement app controls were invented. All 12 canonical PNG hashes are recorded in the website manifest.
- The approved Korean and English privacy copy distinguishes temporary lesson media from Practice Room videos the user saves on-device. No performance audio or video is uploaded by this image update.
- Publishing follows this repository's existing GitHub Pages main-branch deployment. This does not submit app builds, store screenshots, or OTA updates.

## 1.0.4 copy preparation — 2026-10-31

The landing source now describes four classes, lesson questions and unit checks, teacher-assigned class homework, and My Scores import/edit/full-score/split-piece flows. Korean uses 5가지 연주 요소; English retains axis. The app repository mirror is `../string-ai-app/docs/site/index.html`.

This is a local preparation commit, not a publication. Class homework and the latest My Scores flows must be available in the released app before publishing these claims. Run the app repository’s `legal:review-gate -- --strict` before a website push. Store text uploads belong to the submission session.

Screenshots now come from the 1.0.4 store set (`store-assets/screenshots/out/play-phone`, eight panels: the mission panel is gone because its buttons no longer exist, My Scores, Classes and Teacher are new). Run `python3 scripts/sync-store-images.py --app-dir ../string-ai-app` after the store set changes. The lesson panel is a real lesson-room capture in each language (11-06, no AI image). Last sync 2026-11-07: classes (new row style), progress (example scores 88/76/64/71/82) and the English lesson panel.

## 1.0.4 video section — 2026-11-06

`#watch` shows two of our films, the 27-second ad and the walkthrough of about 3 minutes, per language. They are files on this site (`videos/ad-{short,explain}-{en,ko}.mp4`, 720p, index at the front), so no third-party request or cookie comes with them. Only the poster (`assets/videos/*.webp`) loads with the page; the film loads on tap. Sources: `../string-ai-video/out/ad-{b,c}-{en,ko}.mp4`. The student guide videos on this branch are the new wide film (`out/guide-student-*`), at the same addresses the app uses.

This branch stays unpublished until the owner says to open: its photos and copy describe 1.0.4.

## Fonts and store buttons — 2026-11-06

No font CDN: the landing page loads Pretendard Regular and Bold from `assets/fonts/` (`scripts/build-fonts.mjs` packs the app's OTF files as WOFF2 with Node's own Brotli, no subsetting, SIL OFL licence alongside). The weights map as 400-500 to Regular and 600-900 to Bold. The consent and reset-password pages use the system font, like `consent/verified`. Visitors make no request to Google Fonts or jsDelivr.

The store buttons are plain text with no logo. Apple says not to use the standalone Apple logo and to use only its own badge artwork; Google says the Play icon should not appear in marketing and to use the badge. To add the official badges later, use the unmodified files from Apple's marketing guidelines and Google's Partner Marketing Hub, with the Apple credit line in the footer.

## Browser tabs and first paint

The round tab icons in `assets/string-triplet-*.png` use the original 1024 px app icon. They preserve the small numeral and warm gradient. Each PNG uses a circular mask with transparent corners and is rendered directly from the master at its declared size. Keep these files outside the generated store screenshot directory. The screenshot sync only owns the square store art.

The opening image is preloaded from the link with ID `hero-preload`. After the whole image is decoded it fades in and settles while the heading, copy and buttons rise once (`opening` class on `<html>`, removed after 2 seconds so a language switch never replays it). Button sizes never change during the opening, and reduced-motion visitors get the finished page. Slow or failed image requests leave a readable cream background with the store links available. Without JavaScript the page uses a CSS background. Keep the CSS and JavaScript cache versions in sync when changing the loading behavior.

## Switching language

`switchLang()` marks the button at once, waits for the Korean fonts and the pictures now on screen (900 ms at most), fades the words and screens out (190 ms), calls `applyLang()` while nothing is visible, then fades the new language in (420 ms). The paper, the violin and the coloured bands stay still. `keepPlace()` holds the section being read, because the two languages differ in length. A second press during the change is followed when the change ends. Devices set to reduce motion change at once.

The fonts are fetched ahead of time, 600 ms after the page has loaded (skipped in data-saver mode) and again on hover, touch or focus. Without this the Bold font (800 KB, not subset because of its licence) starts downloading at the click and the text changes twice. `switchLang()` also removes the `opening` class, so a new heading never replays the opening.

## Practice screens

The lesson, Classes and My Scores screens sit beside the text they belong to. The gallery keeps four screens (piece, progress, habit, library): one row above 820 px, a sideways swipe with scroll snapping below. The teacher screen sits with the teacher and parent information. CSS crops each poster to its device, because the words beside it already say what the poster heading says. Keep all eight panels in the same localization map, use short captions, and allow text to wrap when a visitor enlarges it.

## Colour bands

The page repeats the colours of the opening artwork: navy (`--navy`) for the lesson steps, plans and footer, cream for classes, slate (`--slate`) for the gallery, and orange only for small labels, the step line and the wave in the plans band. Text on every band keeps a contrast of at least 4.5:1. Keep the wave clear of the plans heading on phones (English wraps wider than Korean).
