# MalPop English v2.5 — web app (en.malpop.com)

Standalone, mobile-first English-learning web app built by ONVIA TRADING Co., Ltd. (MalPop) for **10 learner UI languages** (ko · ja · zh · es · vi · th · fr · de · id · pt).
Pure HTML / CSS / JS — **zero external requests, zero build step, zero CDN**. The folder can be served as static files from GitHub Pages (`en.malpop.com`, see `CNAME`) or wrapped in Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v2.5 — 📚 Vocab 5,000 → 6,000 (+1,000 · 10 new categories × 100) · 🧳 Travel Survival 1,000 → 1,235 (+235 · 5 new situations × 47) · 13,000-item global search · og-card ?v=13000** — https://en.malpop.com/ · repo https://github.com/yguyakorea-netizen/malpop-english-web (GitHub Pages, `main`, `/` root)
>
> **v2.6 (2026-12-30) — 🔊 free-sample native MP3:** 159 first-exposure SAMPLE lines (155 files · `audio/sample/*.mp3` · 24 kHz mono 48 kbps · loudnorm −16 LUFS · voice Aoede) now play MP3-first with `playbackRate` 1.0x / 0.8x / 0.75x (🔁 3x loop = 1.0 → 0.8 → 1.0) and fall back to Web Speech API when a clip is not in the map.

## What's inside (v2.5 — 13 tabs · 13,000 search-index items)

| Area | Content |
| --- | --- |
| 🔤 **Sound Cheat Sheet (150, v2.4 45 → 150)** | **11 groups** — TH 8 · R/L 8 · V/B 7 · F/P 7 · **F/V 6** · **vowel 30** (short · long · diphthongs · contrast pairs) · **consonant 22** (voiceless/voiced pairs · clusters · -ed/-s endings · silent letters) · **reductions 28** (15 existing `gonna`, `wanna`, `kinda`, `gimme`, `didja`… + 13 new `tryna`, `sorta`, `wouldja`, `don'tcha`, `whaddaya`, `gotcha`…) · **linking 14** (C→V link, glides, h-dropping, flap) · **stress 12** (word stress · sentence stress · intonation) · **US vs UK 8** (R · flap · BATH · LOT · NURSE · schedule/tomato · either/neither · herb). Each: head · IPA · “say it like this” Easy Phonetic · **meaning + how-to tip in all 10 UI languages** (`mean_ko…mean_pt` · `tip_ko…tip_pt`) · 2 example sentences · `1.0x` / `0.8x` TTS · `🔁 3x` loop. Base `data-pron.js` 45 + **lazy `data-pron-ext.js` +105** (first paint = 45, async ext → 150) |
| 📚 **Vocab (6,000, v2.5 +1,000)** | **40 categories** = 20 categories × 200 (v2.0 15 + 🧺 daily · 📈 biz · 📸 sns · 💄 beauty · 💊 medical) + **10 categories × 100** (v2.3): 🏡 life 미국 생활 밀착 · 🧭 trip 여행 실전 · 🖊️ biztalk 비즈니스 실전 · 🎬 drama 미드·시트콤 실전 · 🔥 trend 트렌드·신조어 · 💻 itwork IT·개발·AI 실전 · 📰 news 뉴스·시사 · 🎓 study 학교·시험·학습 · 🏃 fitness 운동·피트니스 · ☎️ talk 전화·예약·응대 실전 + **10 NEW categories × 100** (v2.5): 🍳 cook 요리 동작·주방 도구 · 🌦️ weather 날씨·계절 · 🐶 pets 반려동물 · 🚗 drive 운전·자동차 · 🎵 music 음악·공연 · 🌿 nature 자연·야생 · ⚽ sports 스포츠·경기 · 🔬 science 과학·우주 · 🌱 garden 정원·식물 · 👶 baby 육아·아기. Each: word + POS + Easy Phonetic + tip + example + meaning in 10 UI languages. **200 SAMPLE / 5,800 PRO** (first 5 per category). Lazy: `data-vocab.js` 500 + `data-vocab-2…6.js` 2,500 + `data-vocab-pack2.js` +1,000 + `data-vocab-ext1k.js` +1,000 + **`data-vocab-ext2k.js` +1,000** |
| 🃏 **3D swipe flashcard (v2.3 NEW)** | Vocab view switch `📋 List` ↔ `🃏 Flashcard` — **3D flip** (tap / Space, `rotateY(180deg)` + perspective) front English ↔ back meaning · Easy Phonetic · example · tip. **Swipe ← Still confused → auto-adds `v:<id>` to the 🔁 Review Notebook (SRS 1·3·7·14)** · **→ Got it!** · keyboard ←/→/Space · 🔀 Shuffle (seeded) · ▶ Auto-play (en-US 1.0x → flip → next) · 🎧 Hands-Free link · progress bar **N / M** · category pill + search filter · 🔊 1.0x / 🐢 0.8x / 🔁 3x / ＋복습 / ⭐ |
| 🌡️ **Vibe Slider (100)** + **💘 Love & Rizz (200)** | 100 everyday situations as a 3-step temperature slider **Casual → Polite → Formal** (20 categories × 5, 300 unique lines, 20 SAMPLE / 80 PRO) + **200 wholesome, PG compliments & openers in 5 vibes (5 × 40, 20 SAMPLE / 180 PRO)** |
| 🧩 **Core Patterns (3,000)** | Beginner 1,000 · Travel/Daily 1,000 · Polite/Business 1,000 — formula with slot chips + SLOT hint + NUANCE note + **2 plug-and-play examples each (6,000 unique)**. 30 SAMPLE / 2,970 PRO. Lazy chunk `data-patterns-ext.js` +1,800 |
| 🧳 **Travel Survival (1,235, v2.5 +235)** | **16 situations** — Airport 108 · Immigration 102 · Hotel 107 · Restaurant 108 · Taxi 101 · Café 101 · Shopping 107 · Hospital 96 · Emergency 90 · 🚇 transit 40 · 📞 phone 40 · **NEW 🏦 bank 47 (은행·환전)** · **NEW 💊 pharmacy 47 (약국·처방)** · **NEW 🗺️ tour 47 (관광·투어)** · **NEW 🚗 car 47 (렌터카·운전)** · **NEW 🚓 lost 47 (분실·경찰 신고)**. 54 SAMPLE / 1,181 PRO. Lazy `data-survival-pack2.js` +440 · **`data-survival-pack3.js` +235** (47 per new situation) |
| 🎟️ **Klook partner banner** | Under the Survival header: `🎟️ Travel tickets & tours · Klook` card → `https://saleinfo.co.kr/rO5HgH` (`target="_blank" rel="noopener noreferrer sponsored" data-affiliate="klook"`) + localized affiliate notice |
| 🚨 **Emergency numbers bar** | One-tap `tel:` buttons — **US 911** · **UK 999** · **Europe/UK 112** only |
| 🖼️ **9:16 emergency wallpaper** | Client-side `<canvas>` 1080×1920 generator + download + mobile Share |
| 🌍 **US vs UK & Regional (400, v2.1 +200)** | UK 90 · Australia 80 · US South 85 · NYC 85 · London 60 — accordion cards with US line vs regional line (TTS `en-US` · `en-GB` · `en-AU`), meaning + note. 30 SAMPLE / 370 PRO. `data-regional.js` + `data-regional-2.js` + **`data-regional-3.js` +200** |
| 📚 **Textbook vs Real (300, v2.1 +200)** | Side-by-side 📖 Textbook line vs 🧑 Real-life line, note. 12 SAMPLE / 288 PRO. **`data-textbook-2.js` +200** |
| 💼 **Business English (200, v2.1 +60)** | 5 categories × 40 — ✉️ Email · 💬 Meeting · 🗓️ Schedule · 🤝 Negotiation · 🎩 Titles. Each: English line + usage tip localized in **all 10 UI languages** (`tip_ko…tip_pt`) + 🔊 / 🐢 / 🔁 / ＋복습. 20 SAMPLE / 180 PRO. Lazy **`data-business-200.js`** |
| 😂 **Humor & Hidden Meaning (300)** | 6 categories × 50 — what they say · 겉뜻 · 진짜 뜻 · 눈치 팁. 30 SAMPLE / 270 PRO. Lazy `data-humor-300.js` |
| 🔄 **Literal vs Natural (200)** | 5 categories × 40 — ❌ literal/Konglish → ✅ natural English + meaning + why. 20 SAMPLE / 180 PRO. Lazy `data-literal-200.js` |
| 🔗 **Glue Words (315, v2.1 +215)** | 5 categories × 63 — 🔗 connectors 63 · ✨ adverbs 63 · 🤏 hedges 63 · 🗣️ fillers 63 · 🧷 linking phrases 63. Each: word + **easy one-line meaning in all 10 UI languages** (`easy_ko…easy_pt`; English `easy` + Korean `ko` kept) + 1 example + 🔊. 15 SAMPLE / 300 PRO. Lazy `data-connectors-100.js` (100, easy localized) + **`data-connectors-pack2.js` +215** |
| 🎬 **US Drama & Sitcom (600, v2.2 NEW)** | 6 genres × 100 — 🛋️ sitcom · 💼 office · 💕 romance · 🔥 clash · 🕵️ investigation · 🎭 reaction. **100% original** spoken-English lines (no real show titles, character names or quoted lines): English line + pronunciation / linked-speech tip + meaning + one-line situation tip **localized in all 10 UI languages** (`meaning_ko…meaning_pt` · `sit_ko…sit_pt`) + 🔊 / 🐢 / 🔁 / ＋복습 (SRS). **30 SAMPLE / 570 PRO** (first 5 in every genre). Lazy **`data-drama-600.js`** (+600 search items) |
| 🎙️ **Pro mic voice search** | `🎙️` button right of the global search box — non-Pro 👑 + Pro sheet; Pro SpeechRecognition in the UI-language locale → auto-fills search |
| 🎧 **Hands-free audio loop** | Per item: EN 1.0x → 0.8s → meaning → 0.8s → EN 0.8x → next. Bottom mini player. Non-Pro 3-item taste → Pro; Pro unlimited |
| 🔥 **Daily 3-Min Quest · 🔁 Review Notebook (SRS) · 🌡️ Vibe Lab Quiz · 🎮 5-Level Survival Quiz** | Same as v2.0 |
| 🔍 **Global Instant Search** | Instant search over **all tabs at once — 13,000-item index** = **150** + 6,000 + 100 + 200 + 3,000 + 1,235 + 400 + 300 + 200 + 300 + 200 + 315 + **600 US Drama**, grouped & badged by tab (localized badges), tap-to-listen, “Open tab ›”. Sounds search covers all 10 UI languages (`tip_*` · `mean_*`). Auto-refresh on data fingerprint change (`gsRefresh`). Opening search triggers `ensurePronExt` + `ensureVocabExt2` + `ensureData` sv3 |
| 10 learner UI languages | `ko` · `ja` · `zh` · `es` · `vi` · `th` · `fr` · `de` · `id` · `pt` — **405 keys each, identical key sets, 0 empty** (+`pronMean` · `pronSub` v2.4) · Sounds 150 meanings + tips localized in all 10 |
| Design | Warm cream `#FBF5EA` + navy + MalPop orange — cream-only light theme · `notranslate` on every English tile · `← MalPop` · 3D US-flag Malpopi · **13 tabs** tiled exactly (mobile 4 × 4 · desktop 6 × 3 — connectors spans 2, drama & quiz share the last row) · `og-card.png?v=13000` cache tail · v2.5 |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — 13 tabs, 13 panels, footer, Pro / Global Search / SRS / Vibe Lab sheets, 🎧 mini player bar, toast |
| `styles.css` | All styling |
| `app.js` | i18n (10 × 405 keys), live count engine, merged data getters, lazy chunk loader (`ensureData` / `ensureAll`: patterns-ext · business-200 · humor · literal · connectors 100 + pack2 · survival pack2 + pack3 · drama-600 · `ensureVocabExt2`), **TTS — v2.6 `SAMPLE_AUDIO_MAP` (155 keys → `audio/sample/*.mp3`) · `sampleAudioPlay` / `stopSampleAudio` / `speakTTS` / `speakOnce`: MP3-first + playbackRate + Web Speech fallback**, mic, hands-free, renderers, Global Search index (13,000), Quest, SRS, Vibe Lab, Quiz, wallpaper, Pro gating, `window.MalPopEN` QA hook |
| **`audio/sample/*.mp3`** | 🔊 **v2.6 free-sample native MP3 — 155 files (159 keys · 4 shared) · 1,267.8 KB · 202.2 s · 0.33–3.64 s** · 24 kHz mono 48 kbps · loudnorm −16 LUFS / TP −1.5 / LRA 11 · 20/60 ms trim · voice Aoede (en-US). Sounds 30 · Vocab 40 (20 categories × word+example) · Survival 30 (9 SAMPLE situations) · Patterns 24 (12 patterns × 2 examples) · Vibe 6 (greeting · cafe × 3 temperatures) · Rizz 5 · Regional 10 (5 regions × US + local) · Textbook 4 · Glue Words 10 (5 categories × word+example) |
| `data-pron.js` | **Sounds base 45** items · **11 groups** (th · rl · vb · fp · fv · vowel · consonant · link · linking · stress · usuk) · `mean_ko…mean_pt`, `tip_ko…tip_pt` on all 45 |
| **`data-pron-ext.js`** | 🔤 **Sounds +105 = 150** · fv 6 · vowel 30 · consonant 22 · link +13 (16–28) · linking 14 · stress 12 · usuk 8 · `mean_ko…mean_pt`, `tip_ko…tip_pt` · 0 dup · 0 empty · lazy (`ensurePronExt`) |
| `data-vocab.js` + `data-vocab-2…6.js` + `data-vocab-pack2.js` + `data-vocab-ext1k.js` + **`data-vocab-ext2k.js`** | 3,000 + 1,000 + 1,000 + **1,000 = 6,000** items · 40 categories (20 × 200 + 20 × 100) · core 500 + 5 chunks (2,500) + pack2 (1,000, with IPA) + ext1k (1,000 lazy · 50 SAMPLE / 950 PRO · m_ko…m_pt) + **ext2k (1,000 lazy · 50 SAMPLE / 950 PRO · m_ko…m_pt)** |
| `data-patterns.js` + `data-patterns-ext.js` | 1,200 + 1,800 = 3,000 · 3 levels × 1,000 |
| `data-survival.js` + **`data-survival-pack2.js`** + **`data-survival-pack3.js`** | 560 + **440** + **235 = 1,235** · 16 situations (lazy pack2 · pack3) |
| `data-regional.js` + `data-regional-2.js` + **`data-regional-3.js`** | 100 + 100 + **200 = 400** · uk/aus/south/nyc/london |
| `data-textbook.js` + **`data-textbook-2.js`** | 100 + **200 = 300** |
| `data-vibe.js` + `data-vibe-2.js` | 50 + 50 = 100 sets · 20 categories |
| `data-rizz.js` | 200 lines · 5 groups |
| `data-business-200.js` | 💼 200 items · 5 categories × 40 · `en, tip, tip_ko…tip_pt, tier` (lazy) |
| `data-humor-300.js` | 😂 300 items · 6 categories × 50 (lazy) |
| `data-literal-200.js` | 🔄 200 pairs · 5 categories × 40 (lazy) |
| `data-connectors-100.js` + **`data-connectors-pack2.js`** | 🔗 100 + **215 = 315** · 5 categories × 63 · `en, easy, ko, ex, easy_ko…easy_pt` (lazy) |
| **`data-drama-600.js`** | 🎬 **600** items · 6 genres × 100 (sitcom · office · romance · clash · investigation · reaction) · `en, say, meaning_ko…meaning_pt, sit_ko…sit_pt, tier` · 30 SAMPLE / 570 PRO (lazy · 100% original) |
| `privacy.html` | Privacy policy in 10 learner languages (+ EN) |
| `assets/` | 3D US-flag Malpopi logo, mascot, favicons, PWA icons, `og-card.png` |
| `qa/verify_site.py` | v2.2 historical local QA — Playwright 1280×900 + 390×844, **159 checks** + ko/ja drama captures + stitched preview → `downloads/malpop-en-v2-2-local-2026-12-28.png` |
| `qa/verify_live.py` | v2.2 historical live QA on https://en.malpop.com/ — Playwright 1280×900 + 390×844, live checks + **ko & ja 🎬 US Drama 600 localized evidence** → `downloads/malpop-en-drama600-live-2026-12-28.png` |
| **`qa/verify_v25.py`** | v2.5 QA (local or live) — **Vocab 6,000** (ext2k +1,000 · 10 new categories × 100 · 0 dup · 10-language meanings · 50 SAMPLE / 950 PRO) · **Survival 1,235** (pack3 +235 · 5 new situations × 47 · 0 dup) · **global search 13,000** · og-card `?v=13000` · lazy guards (`data-vocab-ext2k.js` · `data-survival-pack3.js` NOT script-tagged) · mobile 390×844 + desktop 1280×900 overflow 0 · console 0 → live proof `downloads/malpop-en-13k-live-2026-12-29.png` |
| `qa/verify_v24.py` | v2.4 historical QA (local or live) — **Sounds 45 → 150**: 11 groups · 150 items · 0 dup (ids · heads · say · 300 examples) · 0 empty · 10-language mean + tip (ja/ko never English) · lazy base 45 → ext 105 · global search count of that release (pron 150) · og-card `?v=` bump · category filter · search · TTS voice buttons · 10 UI languages · mobile 390×844 + desktop 1280×900 overflow 0 · console 0 → live proof `downloads/en-sounds-150-live-2026-12-29.png` |
| `qa/verify_v23.py` | v2.3 historical QA — **40 checks**: Vocab 5,000 (+ext1k lazy · 0 dup · 10-language meanings) · 🃏 3D swipe flashcard (flip · swipe ← SRS / → next · keyboard · shuffle · auto-play · hands-free · progress · category filter) · search count of that release · 10 UI languages · overflow 0 · console 0 → live proof `downloads/en-vocab5k-flashcard-live-2026-12-28.png` |

## Run

```bash
python3 -m http.server 8788      # http://127.0.0.1:8788/
python3 qa/verify_site.py        # 159/159 PASS · writes qa/out/report.txt + downloads/malpop-en-v2-2-local-2026-12-28.png
python3 qa/verify_live.py        # PASS on https://en.malpop.com/ · writes qa/out/live-report.txt + downloads/malpop-en-drama600-live-2026-12-28.png
python3 qa/verify_v25.py --target local   # v2.5 · writes qa/out/verify_v25_local_result.txt
python3 qa/verify_v25.py --target live    # v2.5 live QA → downloads/malpop-en-13k-live-2026-12-29.png
python3 qa/verify_v24.py --target local   # v2.4 historical QA
python3 qa/verify_v23.py --target local   # v2.3 historical QA (older counts)
```

## Data guarantees (verified by QA)

- Counts: **13,000 search-index items** = 150 + 6,000 + 100 + 200 + 3,000 + 1,235 + 400 + 300 + 200 + 300 + 200 + 315 + 600
- Duplicates **0** inside every dataset (ids · words · examples · survival phrases · scenes · other lines · real lines · business lines · glue words & examples)
- 100% original content — nothing copied from textbooks, shows or publishers.
- Glue Words `easy` one-line meaning localized in all 10 UI languages (existing 100 + new 215 = 315) · Business usage tips localized in all 10 UI languages (200)
- 🎬 US Drama & Sitcom 600: meaning + situation tip localized in all 10 UI languages (600 × 2 fields) · 30 SAMPLE / 570 PRO · 100% original lines (no show titles · character names · real quotes)

- 📚 Vocab ext1k (1,000): 10 new categories × 100 · 0 normalized duplicates vs the 4,000 existing words · meaning localized in all 10 UI languages · 50 SAMPLE / 950 PRO · lazy `data-vocab-ext1k.js`
- 📚 Vocab ext2k (1,000, v2.5): 10 new categories × 100 (cook · weather · pets · drive · music · nature · sports · science · garden · baby) · 0 normalized duplicates vs the 5,000 existing words & examples · meaning localized in all 10 UI languages (0 empty; ko/ja/zh never English leftovers) · 50 SAMPLE / 950 PRO · lazy `data-vocab-ext2k.js`
- 🧳 Survival Pack 3 (235, v2.5): 5 new situations × 47 (bank · pharmacy · tour · car · lost) · 0 duplicates vs the 1,000 existing phrases · all PRO · lazy `data-survival-pack3.js` · search 13,000
- 🔤 Sounds 150 (v2.4): 45 existing + 105 new = 150 · 11 groups · 150 unique ids/heads/say + 300 unique example sentences (0 dup) · meaning + pronunciation tip in all 10 UI languages (`mean_ko…mean_pt` · `tip_ko…tip_pt`, 0 empty; ko/ja never English leftovers) · lazy `data-pron-ext.js` (+105) · base `data-pron.js` (45) · search 13,000
- 🔊 Free-sample native MP3 (v2.6 · 2026-12-30): **155 files / 159 keys** in `audio/sample/` · integrity decode 0 errors · silence/clipping 0 · 24 kHz mono 48 kbps 100% · ASR (faster-whisper small, en) median 1.000 · mean 0.972 · 149/155 ≥ 0.75 (6 low sims are short-word / number-format artifacts, re-checked acoustically) · Pro gating unchanged · all 13,000 search-index items unchanged
