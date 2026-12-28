# MalPop English v1.0 — web app (en.malpop.com)

Standalone, mobile-first English-learning web app built by Onvia Trading Inc. (MalPop) for **10 learner UI languages** (ko · ja · zh · es · vi · th · fr · de · id · pt).
Pure HTML / CSS / JS — **zero external requests, zero build step, zero CDN**. The folder can be served as static files from GitHub Pages (`en.malpop.com`, see `CNAME`) or wrapped in Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v1.0** — https://en.malpop.com/ · repo https://github.com/yguyakorea-netizen/malpop-english-web (GitHub Pages, `main`, `/` root)

## What's inside (v1.0)

| Area | Content |
| --- | --- |
| 🔤 **Pronunciation & Connected Speech (45)** | 5 groups — TH 8 · R/L 8 · V/B 7 · F/P 7 · connected speech 15 (`gonna`, `wanna`, `kinda`, `gimme`, `didja`…) — each with IPA, “say it like this” Easy Phonetic, how-to tip, 2 example sentences, `1.0x` / `0.8x` TTS and `🔁 3x` loop |
| 📚 **Vocab (500)** | 10 categories × 50 (Greetings & Small talk · Time & Numbers · Food & Drink · Travel & Places · Work & Office · Tech & Internet · Feelings & Traits · Home & Daily · Body & Health · Everyday Verbs). Each: word + POS + Easy Phonetic + pronunciation tip + example sentence + meaning in all 10 UI languages. 50 SAMPLE / 450 PRO |
| 🌡️ **Vibe Slider (50)** + **💘 Rizz (30)** | 50 everyday situations as a 3-step temperature slider **Casual → Polite → Formal** (10 categories × 5, 150 unique lines, 10 SAMPLE / 40 PRO) + 30 wholesome compliments & openers in 3 vibes Cute · Smooth · Classy (6 SAMPLE / 24 PRO) |
| 🧩 **Core Patterns (300)** | Beginner 100 · Travel/Daily 100 · Polite/Business 100 — formula with slot chips + SLOT hint + NUANCE note + **2 plug-and-play examples each (600 unique)**. 30 SAMPLE / 270 PRO |
| 🧳 **Travel Survival (240)** | 9 situations — Airport 30 · Immigration 25 · Hotel 30 · Restaurant 30 · Taxi 25 · Café 25 · Shopping 30 · Hospital 25 · Emergency 20. 54 SAMPLE / 186 PRO |
| 🚨 **Emergency numbers bar** | One-tap `tel:` buttons at the top of Survival — **US 911** (Police · Fire · Ambulance) · **UK 999** · **Europe/UK 112** only (official numbers) |
| 🖼️ **9:16 emergency wallpaper** | Client-side HTML5 `<canvas>` 1080×1920 generator right under the tel bar: cream + orange, **top 28% kept clear for the lock-screen clock**, the 3 emergency numbers, 5 selectable food/allergy phrases (peanut · pork · shellfish · mild · vegetarian — big English text), optional “Please take me here:” hotel/address, 3D US-flag Malpopi watermark + `en.malpop.com` + `Share with your travel buddy · en.malpop.com`. Instant preview + PNG download (`malpop-english-emergency-wallpaper.png`) + mobile **Share** (`navigator.share` file share, PNG-save fallback) |
| 🌍 **US vs UK & Regional (100)** | US vs UK 30 · Australia 20 · US South 25 · NYC 25 — accordion cards with US line vs regional line (TTS `en-US` · `en-GB` · `en-AU`), meaning + note. 24 SAMPLE / 76 PRO |
| 📚 **Textbook vs Real (60)** | Side-by-side 📖 Textbook line vs 🧑 Real-life line, note. 100% original lines. 12 SAMPLE / 48 PRO |
| 🔥 **Daily 3-Min Quest** | Under the hero: Listen 3× · Bookmark or review 1 · Finish 1 quiz. 7-day flame calendar, streak, **weekly flame-freeze ticket** (1 per week, refills every Monday, auto-bridges one missed day). `localStorage: malpop_en_quest_v2` |
| 🔁 **Review Notebook (SRS)** | Spaced repetition 1 · 3 · 7 · 14 days. Missed quiz/Vibe Lab answers and anything you save with `＋ 복습` land here; free 10 reviews a day, unlimited with Pro. `localStorage: malpop_en_srs_v1` |
| 🌡️ **Vibe Lab Quiz** | 5 questions a day from the 50 Vibe sets — 3-choice temperature quiz (sentence → temperature / temperature → sentence), why-note, 3-temperature comparison with `1.0x` / `0.8x`, ⭐ save set, misses auto-save to the Review Notebook. Pro = unlimited. `localStorage: malpop_en_vibelab_v1` |
| 🎮 **5-Level Survival Quiz** | LV1 Vocab → LV2 Café & Shopping → LV3 Travel & Hotel → LV4 US vs UK → LV5 Textbook vs Real. 8 questions per level, instant feedback + explanation, score, share, best score per level (`localStorage: malpop_en_quiz_v1`) |
| 🔍 **Global Instant Search** | Header 🔍 opens an instant search over **all tabs at once — 1,325-item index** (45 + 500 + 50 + 30 + 300 + 240 + 100 + 60), grouped & badged by tab, tap-to-listen, “Open tab ›” jump |
| 10 learner UI languages | `ko` 한국어 · `ja` 日本語 · `zh` 中文 · `es` Español · `vi` Tiếng Việt · `th` ไทย · `fr` Français · `de` Deutsch · `id` Bahasa Indonesia · `pt` Português — **313 keys each, identical key sets, 0 empty**; switcher at top, persisted (`localStorage: malpop_en_lang_v1`), `<html lang>` updated; initial language from `navigator.language`, fallback `ko` |
| Design | Warm cream `#FBF5EA` / `#F4ECDD` + navy `#15243F` + MalPop orange `#FF5E1A` — **cream-only light theme** (`color-scheme: light only` + `<meta name="color-scheme" content="light">`, no dark override: stays cream under `prefers-color-scheme: dark`) · `<meta name="google" content="notranslate">` + `<html translate="no" class="notranslate">` + `notranslate` on every English tile · `← MalPop` → https://malpop.com/ · 3D US-flag Malpopi logo/mascot/favicon/OG |
| Pro & QA | Pro sheet ($6.99/mo · $49.99/yr · $24.99 launch lifetime), CTA “Pro opens at Google Play launch”, QA link “QA preview: unlock everything on this device” (`window.MalPopEN._setPro(true)`) |
| Honest gating | SAMPLE: vocab 50 (5/category) · patterns 30 (10/level) · survival 54 (6/category) · regional 24 (6/region) · textbook 12 · vibe 10 (1/category) · rizz 6 (2/group). Everything else shows `👑 PRO` and a `🔒 Unlock with MalPop Pro` row. Pronunciation sheet and all 5 quiz levels are open |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — live bar, brand header (Search + Pro), 10-language switch, hero + Easy Phonetic toggle, Daily Quest bar, 8 tabs, 8 panels (incl. emergency tel bar + wallpaper generator), footer, Pro / Global Search / SRS / Vibe Lab sheets, toast, canonical + OG/Twitter meta |
| `styles.css` | All styling — cream light-only tokens, components, region colour tokens (uk / aus / south / nyc), Quest / SRS / Vibe Lab styles, responsive (mobile-first 390 → desktop ≥900) |
| `app.js` | i18n dictionary (10 languages × 313 keys), live count engine, data access, TTS (Web Speech API, en-US / en-GB / en-AU), 🔁 3x loop, tabs, Global Search index + renderer, renderers for all 8 tabs, Quest + flame calendar, SRS Review Notebook, Vibe Lab Quiz, 5-level Quiz, emergency wallpaper canvas generator, Pro gating, events, `window.MalPopEN` QA hook |
| `data-pron.js` | `window.MALPOP_EN_PRON` — 45 items · 5 groups (name in 10 languages) · `id, g, head, ipa, say, tip, ex[2]` |
| `data-vocab.js` | `window.MALPOP_EN_VOCAB` — 500 items · 10 categories × 50 · `id, cat, w, pos, say, tip, ex, m_{10 langs}, tier` |
| `data-patterns.js` | `window.MALPOP_EN_PATTERNS` — 300 items · levels beginner/travel/polite × 100 · `formula, slot, nuance, ex[{h,n}×2], tier` |
| `data-survival.js` | `window.MALPOP_EN_SURVIVAL` — 240 items · 9 categories · `en, tip, tier` |
| `data-regional.js` | `window.MALPOP_EN_REGIONAL` — 100 items · regions uk/aus/south/nyc · `scene, us, other, note, tier` |
| `data-textbook.js` | `window.MALPOP_EN_TEXTBOOK` — 60 items · `scene, textbook, real, note, tier` |
| `data-vibe.js` | `window.MALPOP_EN_VIBE` — 50 sets · 10 categories · `scene, levels[{lv:'casual'|'polite'|'formal', t, note}×3], tier` |
| `data-rizz.js` | `window.MALPOP_EN_RIZZ` — 30 lines · groups cute/smooth/classy · `line, use, tier` |
| `privacy.html` | Privacy policy in 10 learner languages (+ EN) with language switch |
| `assets/` | 3D US-flag Malpopi logo (256/512 webp), mascot, favicons, apple-touch-icon, PWA icons, `og-card.png` (1200×630) |
| `qa/verify_site.py` | Self-contained local QA — Playwright 1280×900 + 390×844, 95 checks (data, duplicates, 10 languages, dark-emulation cream, SRS, Vibe Lab, Quest, emergency bar, wallpaper canvas, banned text, errors, overflow, broken images) + stitched preview |

## Run

```bash
python3 -m http.server 8788      # http://127.0.0.1:8788/
python3 qa/verify_site.py        # 95/95 PASS · writes qa/out/report.txt + downloads/malpop-en-v1-0-preview-2026-12-28.png
```

## Data guarantees (verified by QA)

- Counts: **1,325 content items** = 45 + 500 + 300 + 240 + 100 + 60 + 50 + 30 (+ 600 pattern examples)
- Duplicates **0** inside every dataset (ids · words · formula · examples · phrases · scene · other-lines · real-lines · vibe lines · rizz lines)
- `FREE / 무료 / gratis / 無料 / 免費 / 免费` claim text **0** · third-party brand names in UI **0** · `undefined` **0**
- 100% original content — nothing copied from textbooks, shows or publishers.
