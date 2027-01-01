# MalPop English v2.7 — web app (en.malpop.com)

Standalone, mobile-first English-learning web app built by ONVIA TRADING Co., Ltd. (MalPop) for **10 learner UI languages** (ko · ja · zh · es · vi · th · fr · de · id · pt).
Pure HTML / CSS / JS — **zero external requests, zero build step, zero CDN**. The folder can be served as static files from GitHub Pages (`en.malpop.com`, see `CNAME`) or wrapped in Capacitor for Android (`capacitor.config.json`, `package.json`).

> Status: **v2.7 (2026-12-30) — 📚 Vocab 6,000 → 7,500 (+1,500 · 15 new categories × 100 · lazy `data-vocab-ext3a/b/c.js`) · 🧳 Travel Survival 1,235 → 2,000 (+765 · 15 new situations × 51 · lazy `data-survival-pack4a/b/c.js`) · 🧩 Core Patterns 3,000 → 3,735 (+735 · 3 levels × 1,245 · lazy `data-patterns-ext2.js`) · 16,000-item global search · smart TTS voice picker · og-card `?v=16000`** — https://en.malpop.com/ · repo https://github.com/yguyakorea-netizen/malpop-english-web (GitHub Pages, `main`, `/` root)
>
> **v2.7b (2026-12-30) — 🎙️ core-200 native MP3:** **+200 clips → 355 total** (Survival +100: all 99 remaining SAMPLE phrases + front PRO `sv-airport-07` · Patterns +100: core patterns #5–#21 × 3 levels → 51 patterns / 100 example clips). Same voice **Aoede** · 24 kHz mono 48 kbps · loudnorm −16 LUFS · ASR 200/200 ≥ 0.75 (median 1.000) · `app.js?v=20261230s3`.
>
> **v2.6 (2026-12-30) — 🔊 free-sample native MP3:** 155 first-exposure SAMPLE lines (155 files · `audio/sample/*.mp3` · 24 kHz mono 48 kbps · loudnorm −16 LUFS · voice Aoede) play MP3-first with `playbackRate` 1.0x / 0.8x / 0.75x (🔁 3x loop = 1.0 → 0.8 → 1.0) and fall back to Web Speech API when a clip is not in the map.

## What's inside (v2.7 — 13 tabs · 16,000 search-index items)

| Area | Content |
| --- | --- |
| 🔤 **Sound Cheat Sheet (150, v2.4 45 → 150)** | **11 groups** — TH 8 · R/L 8 · V/B 7 · F/P 7 · F/V 6 · vowel 30 · consonant 22 · reductions 28 · linking 14 · stress 12 · US vs UK 8. Each: head · IPA · Easy Phonetic · meaning + tip in all 10 UI languages (`mean_ko…mean_pt` · `tip_ko…tip_pt`) · 2 example sentences · `1.0x` / `0.8x` TTS · `🔁 3x` loop. Base `data-pron.js` 45 + lazy `data-pron-ext.js` +105 |
| 📚 **Vocab (7,500, v2.7 +1,500)** | **55 categories** = 20 × 200 (v2.0) + 10 × 100 (v2.3: life · trip · biztalk · drama · trend · itwork · news · study · fitness · talk) + 10 × 100 (v2.5: cook · weather · pets · drive · music · nature · sports · science · garden · baby) + **15 NEW × 100 (v2.7): 💰 money · 🏘️ housing · ⚖️ legal · 🛒 grocery · ✉️ email · 🧠 mind · 🎨 art · ♻️ eco · 🚀 career · 🎉 party · 🔧 tools · 📦 parcel · 🎯 hobby · 🎭 culture · 🚨 disaster**. Each: word + POS + Easy Phonetic + tip + example + meaning in 10 UI languages. **275 SAMPLE / 7,225 PRO** (first 5 per category). Lazy: `data-vocab.js` 500 + `data-vocab-2…6.js` 2,500 + `data-vocab-pack2.js` +1,000 + `data-vocab-ext1k.js` +1,000 + `data-vocab-ext2k.js` +1,000 + **`data-vocab-ext3a/b/c.js` +1,500** |
| 🃏 **3D swipe flashcard (v2.3)** | Vocab view switch `📋 List` ↔ `🃏 Flashcard` — 3D flip, swipe ← Still confused (auto SRS) / → Got it!, keyboard ←/→/Space, shuffle, auto-play, hands-free link, progress N / M, category filter |
| 🌡️ **Vibe Slider (100)** + **💘 Love & Rizz (200)** | 100 everyday situations as a 3-step temperature slider Casual → Polite → Formal (20 categories × 5) + 200 wholesome PG compliments & openers in 5 vibes (5 × 40) |
| 🧩 **Core Patterns (3,735, v2.7 +735)** | Beginner 1,245 · Travel/Daily 1,245 · Polite/Business 1,245 — formula with slot chips + SLOT hint + NUANCE note + **2 plug-and-play examples each (7,470 unique)**. 30 SAMPLE / 3,705 PRO. Base `data-patterns.js` 1,200 + lazy `data-patterns-ext.js` +1,800 + **lazy `data-patterns-ext2.js` +735** |
| 🧳 **Travel Survival (2,000, v2.7 +765)** | **31 situations** — Airport 108 · Immigration 102 · Hotel 107 · Restaurant 108 · Taxi 101 · Café 101 · Shopping 107 · Hospital 96 · Emergency 90 · 🚇 transit 40 · 📞 phone 40 · 🏦 bank 47 · 💊 pharmacy 47 · 🗺️ tour 47 · 🚗 car 47 · 🚓 lost 47 · **15 NEW × 51 (v2.7): 🏖️ beach · ⛺ camp · 💆 spa · 🎬 cinema · 📮 post · 💇 salon · 🧺 laundry · 📱 sim · 🛵 delivery · 👨‍👩‍👧 family · 🐕 pet · 🎓 school · 🤝 neighbor · 🌦️ weather · 🏟️ stadium**. 129 SAMPLE / 1,871 PRO (first 5 of every new situation). Lazy `data-survival-pack2.js` +440 · `data-survival-pack3.js` +235 · **`data-survival-pack4a/b/c.js` +765** |
| 🎟️ **Klook partner banner** | Under the Survival header: `🎟️ Travel tickets & tours · Klook` card → `https://saleinfo.co.kr/rO5HgH` (`target="_blank" rel="noopener noreferrer sponsored" data-affiliate="klook"`) + localized affiliate notice |
| 🚨 **Emergency numbers bar** | One-tap `tel:` buttons — US 911 · UK 999 · Europe/UK 112 only |
| 🖼️ **9:16 emergency wallpaper** | Client-side `<canvas>` 1080×1920 generator + download + mobile Share |
| 🌍 **US vs UK & Regional (400, v2.1 +200)** | UK 90 · Australia 80 · US South 85 · NYC 85 · London 60 — accordion cards with US line vs regional line (TTS `en-US` · `en-GB` · `en-AU`), meaning + note. 30 SAMPLE / 370 PRO. `data-regional.js` + `data-regional-2.js` + `data-regional-3.js` |
| 📚 **Textbook vs Real (300, v2.1 +200)** | Side-by-side 📖 Textbook line vs 🧑 Real-life line, note. 12 SAMPLE / 288 PRO. `data-textbook.js` + `data-textbook-2.js` |
| 💼 **Business English (200, v2.1 +60)** | 5 categories × 40 — Email · Meeting · Schedule · Negotiation · Titles. English line + usage tip localized in all 10 UI languages + 🔊 / 🐢 / 🔁 / ＋복습. 20 SAMPLE / 180 PRO. Lazy `data-business-200.js` |
| 😂 **Humor & Hidden Meaning (300)** | 6 categories × 50 — what they say · 겉뜻 · 진짜 뜻 · 눈치 팁. 30 SAMPLE / 270 PRO. Lazy `data-humor-300.js` |
| 🔄 **Literal vs Natural (200)** | 5 categories × 40 — ❌ literal/Konglish → ✅ natural English + meaning + why. 20 SAMPLE / 180 PRO. Lazy `data-literal-200.js` |
| 🔗 **Glue Words (315, v2.1 +215)** | 5 categories × 63 — connectors · adverbs · hedges · fillers · linking phrases. Each: word + easy one-line meaning in 10 UI languages + example + 🔊. 15 SAMPLE / 300 PRO. Lazy `data-connectors-100.js` + `data-connectors-pack2.js` |
| 🎬 **US Drama & Sitcom (600, v2.2)** | 6 genres × 100 — sitcom · office · romance · clash · investigation · reaction. 100% original spoken-English lines: line + pronunciation tip + meaning + situation tip in 10 UI languages + 🔊 / 🐢 / 🔁 / ＋복습. 30 SAMPLE / 570 PRO. Lazy `data-drama-600.js` |
| 🎙️ **Pro mic voice search** | `🎙️` button right of the global search box — non-Pro 👑 + Pro sheet; Pro SpeechRecognition in the UI-language locale → auto-fills search |
| 🎧 **Hands-free audio loop** | Per item: EN 1.0x → 0.8s → meaning → 0.8s → EN 0.8x → next. Bottom mini player. Non-Pro 3-item taste → Pro; Pro unlimited |
| 🔥 **Daily 3-Min Quest · 🔁 Review Notebook (SRS 1·3·7·14) · 🌡️ Vibe Lab Quiz · 🎮 5-Level Survival Quiz** | Same as v2.0 |
| 🔍 **Global Instant Search** | Instant search over **all tabs at once — 16,000-item index** = 150 + 7,500 + 100 + 200 + 3,735 + 2,000 + 400 + 300 + 200 + 300 + 200 + 315 + 600 US Drama, grouped & badged by tab, tap-to-listen, “Open tab ›”. Opening search triggers `ensurePronExt` + `ensureVocabExt2` + `ensureVocabExt3` + `ensureData` pat2 · sv3 · sv4a/b/c |
| 🔊 **Smart TTS voice picker (v2.7)** | Web Speech fallback only (MP3-first unchanged): exact-locale match first (`en-US` exact beats `en-GB`/`en-AU`, which serve the regional tab or act as fallback) · quality scoring (+40 Natural · Neural · Premium · Enhanced · Wavenet · Siri · Google · Online, +6 online voices, −80 eSpeak · compact · novelty) · safe `voiceschanged` binding · **one-time per-session `ttsNoVoice` toast** (10 UI languages) when the device has no voice |
| 10 learner UI languages | `ko` · `ja` · `zh` · `es` · `vi` · `th` · `fr` · `de` · `id` · `pt` — identical key sets, 0 empty · v2.7 adds `ttsNoVoice` + updated `vocSub` (55 categories) / `survSub` (31 situations) |
| Design | Warm cream `#FBF5EA` + navy + MalPop orange — cream-only light theme · `notranslate` on every English tile · `← MalPop` · 3D US-flag Malpopi · 13 tabs · `og-card.png?v=16000` cache tail · v2.7 |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell — 13 tabs, 13 panels, footer, Pro / Global Search / SRS / Vibe Lab sheets, 🎧 mini player bar, toast |
| `styles.css` | All styling |
| `app.js` | i18n (10 UI languages, v2.7 keys merged), live count engine, merged data getters (`survival()` incl. Pack 4 · `patternsData()` incl. ext2), lazy chunk loader (`LAZY`/`ensureData`/`ensureAll`: patx · pat2 · biz · hum · lit · con · con2 · sv2 · sv3 · sv4a · sv4b · sv4c · dr · `ensureVocabExt` · `ensureVocabExt2` · `ensureVocabExt3`), **TTS — v2.6 `SAMPLE_AUDIO_MAP` (155 keys → `audio/sample/*.mp3`) · v2.7 smart `voiceFor` / `voiceScore` / `bindVoiceEvents` / `notifyNoVoice`**, Pro gate, SRS, Quiz, Vibe Lab, hands-free, mic search, exports `window.MalPopEN` |
| **`audio/sample/*.mp3`** | 🔊 **v2.7b free-sample native MP3 — 355 files (355 map keys) · 24 kHz mono 48 kbps · loudnorm −16 LUFS** · voice Aoede (en-US) · playbackRate 1.0x / 0.8x / 0.75x · 155 (v2.6) + 200 core-200 (v2.7b: Survival 100 · Patterns 100) |
| **`audio/b2_map.json` (Backblaze B2 `malpop-audio/english/audio/b2/`)** | ☁️ **16,515 native MP3 (2027-01-01 · 1호기 500 + 2호기 1,000 + 3호기 1,000 + 4호기 1,000 + 5호기 1,000 + 6호기 1,000 + 7호기 1,000 + 8호기 1,000 + 9호기 1,000 + 10호기 1,000 [Patterns PRO 380 + Textbook PRO 519 + Rizz PRO 101] + 11호기 1,000 [Patterns PRO 228 + Rizz PRO 79 + Vibe PRO 226 + Glue PRO 467] + 12호기 1,000 [Glue PRO 단어 132 + Business PRO 178 + Humor PRO 260 + Literal PRO 166 + Drama PRO 264] + 13호기 1,000 [Drama PRO 잔여 306 + Vocab PRO 단어 694] + 14호기 1,000 [Vocab PRO 단어 1,000] + 15호기 1,000 [Vocab PRO 단어 1,000] + 16호기 1,000 [Vocab PRO 단어 1,000] + 17호기 1,000 [Vocab PRO 단어 1,000] + 📚 Textbook SAMPLE 19 − 3 duplicate-sentence orphans) — repo MP3 0 added** · `en-US-JennyNeural` (edge-tts) · 24 kHz mono 48 kbps · loudnorm −16 LUFS · 20/60 ms trim · Survival 1,851 + Patterns 7,253 pt-* (3,626 patterns × 2 + 1 single pt-b-549-ex1 · 같은 문장을 발음하는 Survival 75 · Textbook 1 · 로컬 SAMPLE 78 포함 → Patterns PRO 100% 7,410/7,410 · 11호기 pt-b-473…548 76쌍 152 + 부분매핑 76패턴 76 완료) + 교과서 vs 현실 SAMPLE 12장(tb-01…tb-12) 미매핑 19문장 + Textbook PRO 519 (tb-13…tb-300 · 미매핑 textbook/real 문장 · TTS는 `/`를 공백으로) + Rizz PRO 180 (rz-cute-05…rz-date-40 — Rizz PRO 100%) + Vibe PRO 226 (vb-greeting-02-cas…vb-celebrate-05-for — Vibe PRO 100%) + Glue PRO 599 (예문 299 gw-004-ex…gw-315-ex — examples 100% · 단어 300 gw-004-word…gw-315-word — Glue PRO 100%) + Business PRO 178 (bz-005…bz-200 — Business PRO 100% 180/180) + Humor PRO 260 (hm-006…hm-300 — Humor PRO 100% 270/270) + Literal PRO 166 (lt-005…lt-200 — Literal PRO 100% 180/180 · lt-199 = lt-111 "Is there any chance of a discount?" · lt-135 = Humor hm-212 "That's a piece of cake.") + Drama PRO 264 (dr-006…dr-549 — 6 genres × 44 round-robin · 12호기) + Drama PRO 잔여 306 (dr-050…dr-600 — 6 genres × 51 round-robin · 13호기 → Drama PRO 100% 570/570) + Vocab PRO 단어 694 (voc-greet-06-word…voc-time-184-word — Vocab PRO 단어 694/7,152 · 10 cats · 13호기) + Vocab PRO 단어 1,000 (voc-time-185-word…voc-body-135-word — Vocab PRO 단어 1,767/7,225 · 잔여 5,458 · 8 cats · 14호기) + Vocab PRO 단어 1,000 (voc-body-136-word…voc-idioms-35-word — Vocab PRO 단어 2,767/7,225 · 잔여 4,458 · 7 cats · 15호기) + Vocab PRO 단어 1,000 (voc-idioms-36-word…voc-medical-065-word — Vocab PRO 단어 3,767/7,225 · 잔여 3,458 · 6 cats · 16호기) + Vocab PRO 단어 1,000 (voc-medical-066-word…voc-talk-17-word — Vocab PRO 단어 4,767/7,225 · 잔여 2,458 · 11 cats · 17호기) `tb-03-textbook` … `tb-12-real` (`tb-01`·`tb-02` 로컬 샘플 4개 + `tb-11 real` "How's it going?" 로컬 `rg-aus-01-us.mp3` 기존 매핑 제외 · TTS는 `/`를 공백으로) · mirror of `B2_AUDIO_MAP` (16,515 keys) · local-first → B2 stream → smart TTS · 🔧 교과서 vs 현실 카드 🐢 0.8x → `it.real` 수정 · 🔧 2026-12-31 중복 관사 오타 50문장 교정 (`data-patterns-ext.js`: a a→a 28 · the the→the 16 · the a→the 4 + n · my my→My 2) · B2 매핑 24클립 `en-US-JennyNeural` 재합성 덮어쓰기 (20키 갱신 + 4문장은 기존 정상 오디오로 합류 — B2 pt-b-154-ex1·pt-t-347-ex1·pt-t-138-ex1 + 로컬 SAMPLE pt-t-04-ex1, 옛 오타 키·고아 클립 4 삭제) · ASR 24/24 ≥0.80 (24/24 = 1.000) · `app.js?v=20270101b2pro16515` · QA `qa/verify_b2pro16515.py` |
| `data-pron.js` | Sounds base 45 items · 11 groups · `mean_ko…mean_pt`, `tip_ko…tip_pt` |
| `data-pron-ext.js` | Sounds +105 = 150 · lazy (`ensurePronExt`) · 0 dup · 0 empty |
| `data-vocab.js` + `data-vocab-2…6.js` + `data-vocab-pack2.js` + `data-vocab-ext1k.js` + `data-vocab-ext2k.js` + **`data-vocab-ext3a/b/c.js`** | 4,000 + 1,000 + 1,000 + **1,500 = 7,500** items · **55 categories** (20 × 200 + 35 × 100) · ext3 = 15 new categories × 100 · 75 SAMPLE / 1,425 PRO · `m_ko…m_pt` on all · lazy chunks |
| `data-patterns.js` + `data-patterns-ext.js` + **`data-patterns-ext2.js`** | 1,200 + 1,800 + **735 = 3,735** · 3 levels × 1,245 · ext2 all PRO (245 per level) · 1,470 new examples |
| `data-survival.js` + `data-survival-pack2.js` + `data-survival-pack3.js` + **`data-survival-pack4a/b/c.js`** | 560 + 440 + 235 + **765 = 2,000** · **31 situations** · pack4 = 15 new situations × 51 · 75 SAMPLE / 690 PRO · lazy chunks |
| `data-regional.js` + `data-regional-2.js` + `data-regional-3.js` | 100 + 100 + 200 = 400 · uk/aus/south/nyc/london |
| `data-textbook.js` + `data-textbook-2.js` | 100 + 200 = 300 |
| `data-vibe.js` + `data-vibe-2.js` | 50 + 50 = 100 sets · 20 categories |
| `data-rizz.js` | 200 lines · 5 groups |
| `data-business-200.js` | 200 items · 5 categories × 40 · `en, tip, tip_ko…tip_pt, tier` (lazy) |
| `data-humor-300.js` | 300 items · 6 categories × 50 (lazy) |
| `data-literal-200.js` | 200 pairs · 5 categories × 40 (lazy) |
| `data-connectors-100.js` + `data-connectors-pack2.js` | 100 + 215 = 315 · 5 categories × 63 · `en, easy, ko, ex, easy_ko…easy_pt` (lazy) |
| `data-drama-600.js` | 600 items · 6 genres × 100 · `en, say, meaning_ko…meaning_pt, sit_ko…sit_pt, tier` · 30 SAMPLE / 570 PRO (lazy · 100% original) |
| `privacy.html` | Privacy policy in 10 learner languages (+ EN) |
| `assets/` | 3D US-flag Malpopi logo, mascot, favicons, PWA icons, `og-card.png` (v2.7 · 16,000) |
| `manifest.json` · `package.json` · `sitemap.xml` | PWA manifest (16,000) · version 2.7.0 · sitemap lastmod 2026-12-30 |
| `qa/verify_site.py` · `qa/verify_live.py` · `qa/verify_v23.py` · `qa/verify_v24.py` · `qa/verify_v25.py` | Historical QA scripts (earlier releases) |
| **`qa/verify_v27.py`** | v2.7 QA (local or live) — **16,000** counts (Vocab 7,500 · Survival 2,000 · Patterns 3,735) · 0 dup · 10-language meanings · lazy guards (`data-vocab-ext3*.js`, `data-survival-pack4*.js`, `data-patterns-ext2.js` NOT script-tagged) · **355 MP3 HTTP 200 & click playback** · smart voice (`getVoices()` injection: Natural/Neural picked · no-voice toast once per session) · Pro lock · 10 UI languages · overflow 0 · console 0 → live proof `downloads/malpop-en-16k-live-2026-12-30.png` |
| **`qa/verify_core200.py`** | v2.7b core-200 MP3 QA (local or live) — 355 sample MP3 (map 355 · md5 unique) · all HTTP 200 · Survival `sv-airport-05` 1.0x/0.8x/🔁 3x + pack4 `sv-beach-01` · Patterns `pt-b-05` ex1/ex2 · `pt-t-05` · PRO `pt-b-11` lock→unlock · 16,000 counts · 1280 + 390/360/320 overflow 0 · console 0 → `qa/out/report_core200.txt` |

## Run

```bash
python3 -m http.server 8788                   # http://127.0.0.1:8788/
python3 qa/verify_v27.py --target local       # v2.7 local QA · writes qa/out/verify_v27_local_result.txt
python3 qa/verify_v27.py --target live        # v2.7 live QA → downloads/malpop-en-16k-live-2026-12-30.png
python3 qa/verify_v25.py --target local       # v2.5 historical QA (older counts)
```

## Data guarantees (verified by QA)

- Counts: **16,000 search-index items** = 150 + 7,500 + 100 + 200 + 3,735 + 2,000 + 400 + 300 + 200 + 300 + 200 + 315 + 600
- Duplicates **0** inside every dataset (ids · words · examples · survival phrases · pattern formulas & examples · scenes · other lines · real lines · business lines · glue words & examples)
- 100% original content — nothing copied from textbooks, shows or publishers.
- 📚 Vocab ext3 (1,500, v2.7): 15 new categories × 100 (money · housing · legal · grocery · email · mind · art · eco · career · party · tools · parcel · hobby · culture · disaster) · 0 normalized duplicates vs the 6,000 existing words & examples · meaning localized in all 10 UI languages (0 empty; ko/ja/zh/th never English leftovers) · 75 SAMPLE / 1,425 PRO · lazy `data-vocab-ext3a/b/c.js`
- 🧳 Survival Pack 4 (765, v2.7): 15 new situations × 51 (beach · camp · spa · cinema · post · salon · laundry · sim · delivery · family · pet · school · neighbor · weather · stadium) · 0 duplicates vs the 1,235 existing phrases · 75 SAMPLE / 690 PRO · lazy `data-survival-pack4a/b/c.js`
- 🧩 Core Patterns ext2 (735, v2.7): beginner 245 · travel 245 · polite 245 (ids `pt-b/t/p-1001…1245`) · 0 formula/example duplicates vs the 3,000 existing patterns · 1,470 new examples · all PRO · lazy `data-patterns-ext2.js`
- 🔤 Sounds 150 (v2.4): 45 existing + 105 new = 150 · 11 groups · 150 unique ids/heads/say + 300 unique example sentences (0 dup) · meaning + pronunciation tip in all 10 UI languages · lazy `data-pron-ext.js` (+105) · base `data-pron.js` (45)
- 🔊 Free-sample native MP3 (v2.6 + v2.7b · 2026-12-30): **355 files / 355 map keys** in `audio/sample/` (v2.6 155 + core-200 200: Survival 100 = all remaining SAMPLE + `sv-airport-07` · Patterns 100 = patterns #5–#21 × 3 levels) · integrity decode 0 errors · silence/clipping 0 · 24 kHz mono 48 kbps 100% · ASR 200/200 ≥ 0.75 (median 1.000) · all 16,000 search-index items unchanged in MP3-first playback (SAMPLE clips play MP3, everything else falls back to Web Speech API)
- 🎙️ v2.7 smart voice: exact locale first, quality boost/penalty, safe `voiceschanged`, one `ttsNoVoice` toast per session (10 languages)
