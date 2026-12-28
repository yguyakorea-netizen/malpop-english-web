# MalPop English v2.0 — web app (en.malpop.com)

Standalone, mobile-first English-learning web app built by Onvia Trading Inc. (MalPop) for **10 learner UI languages** (ko · ja · zh · es · vi · th · fr · de · id · pt).
Pure HTML / CSS / JS — **zero external requests, zero build step, zero CDN**. The folder can be served as static files from GitHub Pages (`en.malpop.com`, see `CNAME`) or wrapped in Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v2.0** — https://en.malpop.com/ · repo https://github.com/yguyakorea-netizen/malpop-english-web (GitHub Pages, `main`, `/` root)

## What's inside (v2.0 — 12 tabs · 7,945 search-index items)

| Area | Content |
| --- | --- |
| 🔤 **Pronunciation & Connected Speech (45)** | 5 groups — TH 8 · R/L 8 · V/B 7 · F/P 7 · connected speech 15 (`gonna`, `wanna`, `kinda`, `gimme`, `didja`…) — each with IPA, “say it like this” Easy Phonetic, how-to tip, 2 example sentences, `1.0x` / `0.8x` TTS and `🔁 3x` loop |
| 📚 **Vocab (3,000)** | **15 categories × 200**. Each: word + POS + Easy Phonetic + tip + example + meaning in 10 UI languages. 75 SAMPLE / 2,925 PRO. **Lazy loading**: `data-vocab.js` ships the first 500; `data-vocab-2…6.js` load after first paint |
| 🌡️ **Vibe Slider (100, v2.0 +50)** + **💘 Love & Rizz (200)** | 100 everyday situations as a 3-step temperature slider **Casual → Polite → Formal** (20 categories × 5, 300 unique lines, 20 SAMPLE / 80 PRO; base `data-vibe.js` 50 + `data-vibe-2.js` +50) + **200 wholesome, PG compliments & openers in 5 vibes (5 × 40, 20 SAMPLE / 180 PRO)** |
| 🧩 **Core Patterns (3,000, v2.0 +1,800)** | Beginner 1,000 · Travel/Daily 1,000 · Polite/Business 1,000 — formula with slot chips + SLOT hint + NUANCE note + **2 plug-and-play examples each (6,000 unique)**. 30 SAMPLE / 2,970 PRO. **Lazy chunk**: `data-patterns.js` 1,200 + `data-patterns-ext.js` +1,800 (loads on first Patterns tab / search / hands-free). 20 cards per page + “더 보기” |
| 🧳 **Travel Survival (560)** | 9 situations — Airport 68 · Immigration 62 · Hotel 67 · Restaurant 68 · Taxi 61 · Café 61 · Shopping 67 · Hospital 56 · Emergency 50. 54 SAMPLE / 506 PRO |
| 🎟️ **Klook partner banner** | Under the Survival header: `🎟️ Travel tickets & tours · Klook` card (`클룩(Klook)` in Korean) — **`🎟️ Book on Klook ↗`** → `https://saleinfo.co.kr/rO5HgH` (`target="_blank" rel="noopener noreferrer sponsored" data-affiliate="klook"`) + localized affiliate notice in 10 UI languages |
| 🚨 **Emergency numbers bar** | One-tap `tel:` buttons at the top of Survival — **US 911** · **UK 999** · **Europe/UK 112** only (official numbers) |
| 🖼️ **9:16 emergency wallpaper** | Client-side `<canvas>` 1080×1920 generator: cream + orange, top 28% clear for the lock-screen clock, 3 emergency numbers, 5 selectable phrases, optional hotel/address, 3D US-flag Malpopi watermark + download + mobile Share |
| 🌍 **US vs UK & Regional (200, v2.0 +100)** | UK 50 · Australia 40 · US South 45 · NYC 45 · **NEW London 20** — accordion cards with US line vs regional line (TTS `en-US` · `en-GB` · `en-AU`), meaning + note. 30 SAMPLE / 170 PRO (base `data-regional.js` 100 + `data-regional-2.js` +100) |
| 📚 **Textbook vs Real (100)** | Side-by-side 📖 Textbook line vs 🧑 Real-life line, note. 12 SAMPLE / 88 PRO |
| 💼 **Business English (140, NEW v2.0)** | 5 categories × 28 — ✉️ Email & messages · 💬 Meetings & presentations · 🗓️ Scheduling & requests · 🤝 Negotiation · 🎩 Titles & manners. Each: English line + usage tip + 🔊 1.0x / 🐢 0.8x / 🔁 3x / ＋복습. 20 SAMPLE / 120 PRO. Lazy `data-business-140.js` |
| 😂 **Humor & Hidden Meaning (300, NEW v2.0)** | 6 categories × 50 — 🤫 soft no · 🤏 understatement · 🙃 irony · 😆 banter · 🧩 idiom · 🎭 social subtext. Each: what they say · 겉뜻 (literal) · 진짜 뜻 (real) · 눈치 팁 (nunchi). 30 SAMPLE / 270 PRO. Lazy `data-humor-300.js` |
| 🔄 **Literal vs Natural (200, NEW v2.0)** | 5 categories × 40 — 📐 grammar · 🔀 word order · 🎯 word choice · 🧩 idiom · 🎩 politeness. ❌ literal/Konglish → ✅ natural English + meaning + one-line why. 20 SAMPLE / 180 PRO. Lazy `data-literal-200.js` |
| 🔗 **Glue Words (100, NEW v2.0)** | 5 categories × 20 — 🔗 connectors · ✨ adverbs · 🤏 hedges · 🗣️ fillers · 🧷 linking phrases (`actually` · `though` · `however` · `by the way` · `kind of` · `anyway` …). Beginner one-line easy meaning (EN + KO gloss) + 1 example + 🔊 example. Guide box on top. 15 SAMPLE / 85 PRO. Lazy `data-connectors-100.js` |
| 🎙️ **Pro mic voice search** | `🎙️` button right of the global search box. Non-Pro: 👑 badge + Pro sheet (`proNoteMic`). Pro: SpeechRecognition in the UI-language locale (ko-KR · ja-JP · zh-CN · es-ES · vi-VN · th-TH · fr-FR · de-DE · id-ID · pt-BR) auto-fills the search box → instant global results |
| 🎧 **Hands-free audio loop** | `🎧 Hands-free` button in Vocab / Patterns / Survival / Business / Humor / Literal / Glue Words. Per item: **EN 1.0x → 0.8s → meaning → 0.8s → EN 0.8x → next**. Bottom **mini player bar**. Non-Pro: **3-item taste** → Pro sheet (`proNoteHandsfree`). Pro: unlimited |
| 🔥 **Daily 3-Min Quest** | Listen 3× · Bookmark or review 1 · Finish 1 quiz. 7-day flame calendar, streak, weekly flame-freeze ticket. `localStorage: malpop_en_quest_v2` |
| 🔁 **Review Notebook (SRS)** | Spaced repetition 1 · 3 · 7 · 14 days (new v2.0 sources: business `bz:` · humor `hm:` · literal `lt:` · glue words `gw:`). Free 10 reviews a day, unlimited with Pro |
| 🌡️ **Vibe Lab Quiz** | 5 questions a day from the 100 Vibe sets — 3-choice temperature quiz, why-note, 3-temperature comparison, ⭐ save, misses auto-save to SRS. Pro = unlimited |
| 🎮 **5-Level Survival Quiz** | LV1 Vocab → LV2 Café & Shopping → LV3 Travel & Hotel → LV4 US vs UK (now 200) → LV5 Textbook vs Real. 8 questions per level, instant feedback, score, share, best score |
| 🔍 **Global Instant Search** | Header 🔍 opens an instant search over **all tabs at once — 7,945-item index** (45 + 3,000 + 100 + 200 + 3,000 + 560 + 200 + 100 + 140 + 300 + 200 + 100), grouped & badged by tab (incl. 💼 Business · 😂 Humor · 🔄 Literal · 🔗 Glue Words), tap-to-listen, “Open tab ›” jump. **Auto-refresh** on data fingerprint change (`gsRefresh`); opening search / hands-free loads the lazy packs |
| 10 learner UI languages | `ko` · `ja` · `zh` · `es` · `vi` · `th` · `fr` · `de` · `id` · `pt` — **377 keys each, identical key sets, 0 empty**; switcher at top, persisted, `<html lang>` updated |
| Design | Warm cream `#FBF5EA` + navy + MalPop orange — **cream-only light theme** · `notranslate` on every English tile · `← MalPop` · 3D US-flag Malpopi · 12 tabs (mobile 4 × 3 rows · desktop 6 × 2 rows) |
| Honest gating | SAMPLE: vocab 75 · patterns 30 · survival 54 · regional 30 · textbook 12 · vibe 20 · rizz 20 · business 20 (4/cat) · humor 30 (5/cat) · literal 20 (4/cat) · glue words 15 (3/cat). Everything else shows `👑 PRO` + `🔒 Unlock with MalPop Pro` row |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — live bar, brand header, 10-language switch, hero, Daily Quest bar, **12 tabs**, 12 panels, footer, Pro / Global Search (with 🎙️ mic) / SRS / Vibe Lab sheets, 🎧 mini player bar, toast |
| `styles.css` | All styling + v2.0: Business / Humor / Literal / Glue Words cards, lock blur, `.r-london`, 12-tab grid |
| `app.js` | i18n (10 × 377 keys), live count engine, merged data getters, **lazy chunk loader (`ensureData` for patterns-ext · business · humor · literal · connectors)**, TTS, 3x loop, mic search, hands-free, tabs & renderers, Global Search index (7,945), Quest, SRS, Vibe Lab, Quiz, wallpaper canvas, Pro gating, events, `window.MalPopEN` QA hook |
| `data-pron.js` | 45 items · 5 groups |
| `data-vocab.js` + `data-vocab-2…6.js` | 3,000 items · 15 categories × 200 · core 500 + 5 lazy chunks |
| `data-patterns.js` + `data-patterns-ext.js` | 1,200 base + **1,800 lazy ext** = 3,000 · 3 levels × 1,000 · `formula, slot, nuance, ex[{h,n}×2], tier` |
| `data-survival.js` | 560 items · 9 categories |
| `data-regional.js` + `data-regional-2.js` | 100 + **100 ext** = 200 · regions uk/aus/south/nyc + **london** |
| `data-textbook.js` | 100 items |
| `data-vibe.js` + `data-vibe-2.js` | 50 + **50** = 100 sets · 20 categories · 3 temperatures each |
| `data-rizz.js` | 200 lines · 5 groups |
| `data-business-140.js` | 💼 140 items · 5 categories × 28 · `en, tip, tier` (lazy) |
| `data-humor-300.js` | 😂 300 items · 6 categories × 50 · `en, literal, real, nunchi, tier` (lazy) |
| `data-literal-200.js` | 🔄 200 pairs · 5 categories × 40 · `wrong, right, meaning, why, tier` (lazy) |
| `data-connectors-100.js` | 🔗 100 items · 5 categories × 20 · `en, easy, ko, ex, tier` (lazy) |
| `privacy.html` | Privacy policy in 10 learner languages (+ EN) |
| `assets/` | 3D US-flag Malpopi logo, mascot, favicons, PWA icons, `og-card.png` |
| `qa/verify_site.py` | Self-contained local QA — Playwright 1280×900 + 390×844, **138 checks** + stitched preview → `downloads/malpop-en-v2-0-local-2026-12-28.png` |
| `qa/verify_live.py` | Live QA on https://en.malpop.com/ — Playwright 1280×900 + 390×844, live checks + live evidence → `downloads/malpop-en-v2-0-live-2026-12-28.png` |

## Run

```bash
python3 -m http.server 8788      # http://127.0.0.1:8788/
python3 qa/verify_site.py        # 138/138 PASS · writes qa/out/report.txt + downloads/malpop-en-v2-0-local-2026-12-28.png
python3 qa/verify_live.py        # PASS on https://en.malpop.com/ · writes qa/out/live-report.txt + downloads/malpop-en-v2-0-live-2026-12-28.png
```

## Data guarantees (verified by QA)

- Counts: **7,945 search-index items** = 45 + 3,000 + 100 + 200 + 3,000 + 560 + 200 + 100 + 140 + 300 + 200 + 100 (+ 6,000 pattern examples, + 2,500 vocab lazy chunks)
- Duplicates **0** inside every dataset (ids · words · example sentences · formulas · pattern examples · survival phrases · scenes · other-lines · real-lines · vibe lines · rizz lines · business lines · humor lines · literal wrong/right · glue words & examples)
- `FREE / 무료 / gratis / 無料 / 免費 / 免费` claim text **0** · third-party brand names in UI **0** · `undefined` **0**
- 100% original content — nothing copied from textbooks, shows or publishers.
