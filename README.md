# MalPop English v1.1 — web app (en.malpop.com)

Standalone, mobile-first English-learning web app built by Onvia Trading Inc. (MalPop) for **10 learner UI languages** (ko · ja · zh · es · vi · th · fr · de · id · pt).
Pure HTML / CSS / JS — **zero external requests, zero build step, zero CDN**. The folder can be served as static files from GitHub Pages (`en.malpop.com`, see `CNAME`) or wrapped in Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v1.1** — https://en.malpop.com/ · repo https://github.com/yguyakorea-netizen/malpop-english-web (GitHub Pages, `main`, `/` root)

## What's inside (v1.1)

| Area | Content |
| --- | --- |
| 🔤 **Pronunciation & Connected Speech (45)** | 5 groups — TH 8 · R/L 8 · V/B 7 · F/P 7 · connected speech 15 (`gonna`, `wanna`, `kinda`, `gimme`, `didja`…) — each with IPA, “say it like this” Easy Phonetic, how-to tip, 2 example sentences, `1.0x` / `0.8x` TTS and `🔁 3x` loop |
| 📚 **Vocab (3,000)** | **15 categories × 200** (Greetings · Time & Routines · Food & Cooking · Travel · Work · Tech & SNS · Feelings · Home · Body & Health · Action Verbs · Shopping & Money · Love & Relationships · Adjectives & Adverbs · Phrasal Verbs · Idioms). Each: word + POS + Easy Phonetic + pronunciation tip + example sentence + meaning in all 10 UI languages. 75 SAMPLE / 2,925 PRO. **Lazy loading**: `data-vocab.js` ships the first 500 words; `data-vocab-2.js … data-vocab-6.js` (5 chunks × 500) load after first paint / on demand so the first page stays fast |
| 🌡️ **Vibe Slider (50)** + **💘 Love & Rizz (200)** | 50 everyday situations as a 3-step temperature slider **Casual → Polite → Formal** (10 categories × 5, 150 unique lines, 10 SAMPLE / 40 PRO) + **200 wholesome, PG compliments & openers in 5 vibes: 💗 Cute · 🦋 Crush · 😉 Flirt · 💌 Confess · 🍰 Date (5 × 40, 20 SAMPLE / 180 PRO)** |
| 🧩 **Core Patterns (1,200)** | Beginner 400 · Travel/Daily 400 · Polite/Business 400 — formula with slot chips + SLOT hint + NUANCE note + **2 plug-and-play examples each (2,400 unique)**. 30 SAMPLE / 1,170 PRO. 20 cards per page + “더 보기” |
| 🧳 **Travel Survival (560)** | 9 situations — Airport 68 · Immigration 62 · Hotel 67 · Restaurant 68 · Taxi 61 · Café 61 · Shopping 67 · Hospital 56 · Emergency 50. 54 SAMPLE / 506 PRO |
| 🎟️ **Klook partner banner** | Under the Survival header: `🎟️ Travel tickets & tours · Klook` card — airport trains, attraction tickets, day tours, eSIM — with the **`🎟️ Book on Klook ↗`** button → `https://saleinfo.co.kr/rO5HgH` (`target="_blank" rel="noopener noreferrer sponsored" data-affiliate="klook"`) and a **localized affiliate notice** in all 10 UI languages at the bottom of the panel |
| 🚨 **Emergency numbers bar** | One-tap `tel:` buttons at the top of Survival — **US 911** (Police · Fire · Ambulance) · **UK 999** · **Europe/UK 112** only (official numbers) |
| 🖼️ **9:16 emergency wallpaper** | Client-side HTML5 `<canvas>` 1080×1920 generator right under the tel bar: cream + orange, **top 28% kept clear for the lock-screen clock**, the 3 emergency numbers, 5 selectable food/allergy phrases, optional hotel/address, 3D US-flag Malpopi watermark + `en.malpop.com`. Instant preview + PNG download (`malpop-english-emergency-wallpaper.png`) + mobile **Share** |
| 🌍 **US vs UK & Regional (100)** | US vs UK 30 · Australia 20 · US South 25 · NYC 25 — accordion cards with US line vs regional line (TTS `en-US` · `en-GB` · `en-AU`), meaning + note. 24 SAMPLE / 76 PRO |
| 📚 **Textbook vs Real (100)** | Side-by-side 📖 Textbook line vs 🧑 Real-life line, note. 100% original lines. 12 SAMPLE / 88 PRO |
| 🎙️ **Pro mic voice search (v1.1)** | `🎙️` button on the right of the global search box. Non-Pro: 👑 badge on the button + tap opens the Pro sheet (`proNoteMic`). Pro: Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) recognises speech **in the current UI language locale** (ko-KR · ja-JP · zh-CN · es-ES · vi-VN · th-TH · fr-FR · de-DE · id-ID · pt-BR) and **auto-fills the search box** → instant global results |
| 🎧 **Hands-free audio loop (v1.1)** | `🎧 Hands-free` button in Vocab / Patterns / Survival. Per item: **EN 1.0x → 0.8s → meaning (UI-language voice) → 0.8s → EN 0.8x → next**, 0-cost Web Speech API TTS. Bottom **mini player bar** (current line, `i / N`, ⏭ skip, ✕ stop). Non-Pro: **3-item taste**, then the Pro sheet (`proNoteHandsfree`). Pro: unlimited across the whole filtered list |
| 🔥 **Daily 3-Min Quest** | Under the hero: Listen 3× · Bookmark or review 1 · Finish 1 quiz. 7-day flame calendar, streak, **weekly flame-freeze ticket**. `localStorage: malpop_en_quest_v2` |
| 🔁 **Review Notebook (SRS)** | Spaced repetition 1 · 3 · 7 · 14 days. Free 10 reviews a day, unlimited with Pro. `localStorage: malpop_en_srs_v1` |
| 🌡️ **Vibe Lab Quiz** | 5 questions a day from the 50 Vibe sets — 3-choice temperature quiz, why-note, 3-temperature comparison, ⭐ save set, misses auto-save to the Review Notebook. Pro = unlimited |
| 🎮 **5-Level Survival Quiz** | LV1 Vocab → LV2 Café & Shopping → LV3 Travel & Hotel → LV4 US vs UK → LV5 Textbook vs Real. 8 questions per level, instant feedback, score, share, best score |
| 🔍 **Global Instant Search (v1.1)** | Header 🔍 opens an instant search over **all tabs at once — 5,255-item index** (45 + 3,000 + 50 + 200 + 1,200 + 560 + 100 + 100), grouped & badged by tab, tap-to-listen, “Open tab ›” jump. **Auto-refresh**: the index rebuilds itself when the data fingerprint (array lengths + vocab total) changes (`gsRefresh`) |
| 10 learner UI languages | `ko` · `ja` · `zh` · `es` · `vi` · `th` · `fr` · `de` · `id` · `pt` — **337 keys each, identical key sets, 0 empty**; switcher at top, persisted, `<html lang>` updated |
| Design | Warm cream `#FBF5EA` / `#F4ECDD` + navy `#15243F` + MalPop orange `#FF5E1A` — **cream-only light theme** · `notranslate` on every English tile · `← MalPop` → https://malpop.com/ · 3D US-flag Malpopi logo/mascot/favicon/OG |
| Pro & QA | Pro sheet ($6.99/mo · $49.99/yr · $24.99 launch lifetime), CTA “Pro opens at Google Play launch”, QA link “QA preview: unlock everything on this device” (`window.MalPopEN._setPro(true)`) |
| Honest gating | SAMPLE: vocab 75 (5/category) · patterns 30 (10/level) · survival 54 (6/category) · regional 24 (6/region) · textbook 12 · vibe 10 (1/category) · rizz 20 (4/group). Everything else shows `👑 PRO` and a `🔒 Unlock with MalPop Pro` row. Pronunciation sheet and all 5 quiz levels are open |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — live bar, brand header, 10-language switch, hero, Daily Quest bar, 8 tabs, 8 panels (Klook banner · emergency tel bar · wallpaper generator · hands-free buttons), footer, Pro / Global Search (with 🎙️ mic) / SRS / Vibe Lab sheets, 🎧 mini player bar, toast |
| `styles.css` | All styling + v1.1: mic button / status, hands-free buttons + bottom bar, Klook card, affiliate note |
| `app.js` | i18n (10 × 337 keys), live count engine (vocab counts from lazy meta), data access + **vocab lazy chunk loader**, TTS, 🔁 3x loop, **🎙️ mic voice search**, **🎧 hands-free loop**, tabs, Global Search index with **fingerprint auto-refresh**, renderers (patterns paginated 20/page), Quest, SRS, Vibe Lab, Quiz, wallpaper canvas, Pro gating, events, `window.MalPopEN` QA hook |
| `data-pron.js` | 45 items · 5 groups |
| `data-vocab.js` + `data-vocab-2.js … data-vocab-6.js` | `window.MALPOP_EN_VOCAB` — 3,000 items · 15 categories × 200 · core 500 + 5 lazy chunks of 500 |
| `data-patterns.js` | 1,200 items · beginner/travel/polite × 400 · `formula, slot, nuance, ex[{h,n}×2], tier` |
| `data-survival.js` | 560 items · 9 categories · `en, tip, tier` |
| `data-regional.js` | 100 items · regions uk/aus/south/nyc |
| `data-textbook.js` | 100 items · `scene, textbook, real, note, tier` |
| `data-vibe.js` | 50 sets · 10 categories · 3 temperatures each |
| `data-rizz.js` | 200 lines · groups cute / crush / flirt / confess / date |
| `privacy.html` | Privacy policy in 10 learner languages (+ EN) |
| `assets/` | 3D US-flag Malpopi logo, mascot, favicons, PWA icons, `og-card.png` |
| `qa/verify_site.py` | Self-contained local QA — Playwright 1280×900 + 390×844, **119 checks** + stitched preview → `downloads/malpop-en-v1-1-local-2026-12-28.png` |
| `qa/verify_live.py` | Live QA on https://en.malpop.com/ — Playwright 1280×900 + 390×844, **30 checks** + live evidence → `downloads/malpop-en-v1-1-live-2026-12-28.png` |

## Run

```bash
python3 -m http.server 8788      # http://127.0.0.1:8788/
python3 qa/verify_site.py        # 119/119 PASS · writes qa/out/report.txt + downloads/malpop-en-v1-1-local-2026-12-28.png
python3 qa/verify_live.py        # 30/30 PASS on https://en.malpop.com/ · writes qa/out/live-report.txt + downloads/malpop-en-v1-1-live-2026-12-28.png
```

## Data guarantees (verified by QA)

- Counts: **5,255 search-index items** = 45 + 3,000 + 50 + 200 + 1,200 + 560 + 100 + 100 (+ 2,400 pattern examples, + 200 vocab lazy chunks)
- Duplicates **0** inside every dataset (ids · words · example sentences · formulas · pattern examples · survival phrases · scenes · other-lines · real-lines · vibe lines · rizz lines)
- `FREE / 무료 / gratis / 無料 / 免費 / 免费` claim text **0** · third-party brand names in UI **0** · `undefined` **0**
- 100% original content — nothing copied from textbooks, shows or publishers.
