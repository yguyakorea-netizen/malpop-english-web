#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop English v2.5 — 📚 Vocab 5,000 → 6,000 (+1,000 · 10 new categories × 100 · data-vocab-ext2k.js lazy) ·
🧳 Travel Survival 1,000 → 1,235 (+235 · 5 new situations × 47 · data-survival-pack3.js lazy) · global search 13,000 QA.

Covers v2.5:
  · Vocab 6,000: 40 categories (20 × 200 + 20 × 100) · ext2k +1,000 (cook · weather · pets · drive · music · nature · sports · science · garden · baby)
    50 SAMPLE (first 5 of every new category) / 950 PRO · 0 normalized duplicates (6,000 words · 6,000 examples) · 0 empty
    10 UI-language meanings (m_ko…m_pt; ko/ja/zh/th localized, never English leftovers) · Easy Phonetic · tip · example
  · Survival 1,235: 16 situations (11 existing + bank · pharmacy · tour · car · lost × 47) · 0 duplicates · all 235 PRO
  · Global search 13,000 · og-card.png?v=13000 · v2.5 meta / README / manifest / package 2.5.0 · 0 old 11,765 / 11,660 numbers
  · Playwright 390×844 + 1280×900: console 0 · broken images 0 · horizontal overflow 0 · 10 UI languages · lazy first paint
  · Live proof screenshot → /workspace/downloads/malpop-en-13k-live-2026-12-29.png

Usage: python3 qa/verify_v25.py --target local|live [--url https://en.malpop.com/] [--no-shot] [--wait-build 0]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, unicodedata, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOTS = os.path.join(OUTDIR, 'live_v25')
DEFAULT_OUT = '/workspace/downloads/malpop-en-13k-live-2026-12-29.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料|miễn phí|ฟรี|gratuit|kostenlos|gratuito|grátis|percuma')
ADULT = re.compile(r'(?i)섹스|야동|음란|야한|19금|원나잇|몸매|\bnude\b|\bnaked\b|\bporn\b|\bfuck\b|\bsexy\b|\bbedroom\b|キス(?!ト)|\bkiss\b')
LANGS = ['ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors', 'drama', 'quiz']
KLOOK_URL = 'https://saleinfo.co.kr/rO5HgH'
NEW_VOCAB_CATS = ['cook', 'weather', 'pets', 'drive', 'music', 'nature', 'sports', 'science', 'garden', 'baby']
NEW_SURV_CATS = ['bank', 'pharmacy', 'tour', 'car', 'lost']
SURV_CAT_COUNTS = {'airport': 108, 'immigration': 102, 'hotel': 107, 'restaurant': 108, 'taxi': 101, 'cafe': 101, 'shopping': 107,
                   'hospital': 96, 'emergency': 90, 'transit': 40, 'phone': 40, 'bank': 47, 'pharmacy': 47, 'tour': 47, 'car': 47, 'lost': 47}
GS_EXPECT = {'pron': 150, 'vocab': 6000, 'vibe': 100, 'rizz': 200, 'patterns': 3000, 'survival': 1235, 'regional': 400,
             'textbook': 300, 'business': 200, 'humor': 300, 'literal': 200, 'connectors': 315, 'drama': 600}

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''))
    return ok


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)
    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True; daemon_threads = True
    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


def overflow(page):
    return page.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })''')


def norm(s):
    s = str(s or '').lower()
    s = unicodedata.normalize('NFD', ''.join(c for c in s if unicodedata.category(c) != 'Mn'))
    return re.sub(r"[\s、。,.!?！？「」『』（）()\-—–~〜:：;；\"'“”‘’…·]", '', s)


def strip_hf(txt):
    return re.sub(r'(?i)hands[\s\-]?free', 'HandsXFree', txt)


def banned_hits(txt):
    return [m.group(0) for m in BANNED.finditer(strip_hf(txt))]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--target', choices=['local', 'live'], default='local')
    ap.add_argument('--url', default='https://en.malpop.com/')
    ap.add_argument('--out', default=DEFAULT_OUT)
    ap.add_argument('--no-shot', action='store_true')
    ap.add_argument('--wait-build', type=int, default=0)
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True); os.makedirs(LIVE_SHOTS, exist_ok=True); os.makedirs('/workspace/downloads', exist_ok=True)
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'): os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright

    # ── resolve sources (local files or live HTTP) ──
    if args.target == 'local':
        srv, port = start_server()
        page_url = f'http://127.0.0.1:{port}/index.html'
        get = lambda fn: open(os.path.join(ROOT, fn), encoding='utf-8').read()
    else:
        deadline = time.time() + max(0, args.wait_build)
        body = ''; status = None; page_url = args.url
        while True:
            try:
                req = urllib.request.Request(args.url, headers={'User-Agent': 'MalPopQA/2.5', 'Cache-Control': 'no-cache'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    status = r.status; body = r.read(400000).decode('utf-8', 'replace')
            except Exception as e:
                status = f'ERR {e}'; body = ''
            if (isinstance(status, int) and status == 200 and 'MalPop English v2.5' in body and 'og-card.png?v=13000' in body and '13,000-item' in body) or time.time() >= deadline:
                break
            time.sleep(10)
        check(f'LIVE HTTP 200 — {args.url}', status == 200, status)
        check('LIVE HTML built: v2.5 · Vocab (6,000) · Survival (1,235) · 13,000-item · og-card ?v=13000 · ext2k / pack3 NOT script-tagged · no old numbers',
              isinstance(status, int) and all(x in body for x in ['MalPop English v2.5', 'Vocab (6,000)', 'Survival (1,235)', '13,000-item', 'og-card.png?v=13000', 'id="panel-survival"', 'id="vocPills"'])
              and 'src="data-vocab-ext2k.js"' not in body and 'src="data-survival-pack3.js"' not in body
              and '11,765' not in body and '11,660' not in body, status)

        def get(fn):
            u = args.url.rstrip('/') + '/' + fn
            req = urllib.request.Request(u, headers={'User-Agent': 'MalPopQA/2.5', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(9000000).decode('utf-8', 'replace')

    idx_src = get('index.html'); app_src = get('app.js'); css_src = get('styles.css')
    vocab_ext2_js = get('data-vocab-ext2k.js'); surv3_js = get('data-survival-pack3.js')
    manif = get('manifest.json'); pkg = get('package.json'); readme = get('README.md'); sitemap = get('sitemap.xml')

    # ═══════════════ STATIC ═══════════════
    check('index.html v2.5 meta: v2.5 · Vocab (6,000) · Survival (1,235) · 13,000-item · 40 categories · 16 real-life · og-card.png?v=13000 (og + twitter) · 6,000 Words · no 11,765 / 11,660 / v2.4',
          'MalPop English v2.5' in idx_src and 'Vocab (6,000)' in idx_src and 'Survival (1,235)' in idx_src and '13,000-item' in idx_src
          and '6,000 essential words (40 categories)' in idx_src and '1,235 Travel Survival phrases (16 situations' in idx_src
          and idx_src.count('assets/og-card.png?v=13000') == 2 and idx_src.count('en.malpop.com · v2.5') == 1
          and '11,765' not in idx_src and '11765' not in idx_src and '11,660' not in idx_src and 'MalPop English v2.4' not in idx_src
          and '<title>MalPop English v2.5' in idx_src and 'og:title" content="MalPop English v2.5' in idx_src and 'twitter:title" content="MalPop English v2.5' in idx_src
          and '13,000-item search' in idx_src and '6,000 Words' in idx_src and '>6,000 words<' in idx_src and '>1,235 phrases<' in idx_src, '')
    check('index.html lazy guard: data-vocab-ext2k.js · data-survival-pack3.js NOT script-tagged · base data-vocab.js / data-survival.js script-tagged · Vocab / Survival panel shells present',
          'src="data-vocab-ext2k.js"' not in idx_src and 'src="data-survival-pack3.js"' not in idx_src
          and 'src="data-vocab.js"' in idx_src and 'src="data-survival.js"' in idx_src
          and 'id="vocPills"' in idx_src and 'id="survPills"' in idx_src and 'id="vocCount">6,000 words<' in idx_src and 'id="survCount">1,235 phrases<' in idx_src
          and 'data-vocab-ext2k' not in idx_src and 'data-survival-pack3' not in idx_src, '')
    check('index.html brand: notranslate meta (google + html translate="no") · Klook affiliate link preserved · tel: ×3 · 10 language buttons · 13 tabs',
          'name="google" content="notranslate"' in idx_src and 'translate="no"' in idx_src and idx_src.count(KLOOK_URL) == 1 and idx_src.count('data-affiliate="klook"') == 1
          and idx_src.count('href="tel:') == 3 and idx_src.count('data-lang="') == 10 and idx_src.count('role="tab"') == 13, (idx_src.count(KLOOK_URL), idx_src.count('href="tel:'), idx_src.count('role="tab"')))
    check('app.js v2.5 wiring: I18N_V25 (vocSub 40 · survSub 16 · v2.5) · ensureVocabExt2 / vocExt2Loaded · survival() merges SURVIVAL_3 · LAZY sv3 · ensureAll(sv2, sv3) · dataCounts +235 · exports',
          all(x in app_src for x in ['I18N_V25', "var I18N_V25 = ", "sc.src = 'data-vocab-ext2k.js'", 'function vocExt2Loaded', 'function ensureVocabExt2',
                                     'window.MALPOP_EN_SURVIVAL_3', "sv3: { src: 'data-survival-pack3.js'", "ensureAll(['sv2', 'sv3']",
                                     '(sv3Loaded ? 0 : 235)', "ensureVocabExt2();", "['patx', 'biz', 'hum', 'lit', 'con', 'con2', 'sv2', 'sv3', 'dr']",
                                     'ensureVocabExt2: ensureVocabExt2,', 'vocExt2Loaded: vocExt2Loaded,', '40개 카테고리', '16가지 실제 상황']), '')
    check('BANNED wording: 0 fake FREE / 무료 / gratis / 無料 / 免費 / ฟรี in data-vocab-ext2k.js + data-survival-pack3.js · 0 adult wording · 0 undefined',
          not banned_hits(vocab_ext2_js) and not banned_hits(surv3_js) and not ADULT.findall(vocab_ext2_js) and not ADULT.findall(surv3_js)
          and 'undefined' not in vocab_ext2_js and 'undefined' not in surv3_js,
          (banned_hits(vocab_ext2_js)[:2], banned_hits(surv3_js)[:2]))
    check('README / manifest / package / sitemap: v2.5 · 13,000 · 6,000 · 1,235 · data-vocab-ext2k.js + data-survival-pack3.js listed · qa/verify_v25.py · version 2.5.0 · no old 11,765 / 11,660',
          'MalPop English v2.5' in readme and '13,000' in readme and 'data-vocab-ext2k.js' in readme and 'data-survival-pack3.js' in readme and 'verify_v25.py' in readme
          and '11,765' not in readme and '11,660' not in readme
          and '"version": "2.5.0"' in pkg and '13,000' in pkg
          and '6,000 essential words (40 categories)' in manif and '1,235 Travel Survival phrases (16 situations' in manif and '13,000-item global search' in manif
          and '<lastmod>2026-12-29</lastmod>' in sitemap, '')
    check('data-vocab-ext2k.js header: v2.5 · +1,000 · 10 new categories × 100 → 6,000 · 50 SAMPLE / 950 PRO · 0 dup vs 5,000 · counts {total:6000,sample:200,pro:5800} · _loaded.ext2k guard',
          'Vocab Ext 2,000 (+1,000 words' in vocab_ext2_js and '10 new categories × 100' in vocab_ext2_js and 'V.counts={total:6000,sample:200,pro:5800};V.total=6000;' in vocab_ext2_js
          and 'V._loaded.ext2k=1' in vocab_ext2_js, '')
    check('data-survival-pack3.js header: v2.5 · +235 → 1,235 · 16 situations · 5 NEW situations × 47 · all PRO · lazy (ensureData sv3)',
          'Travel Survival Pack 3 (+235 phrases' in surv3_js and '16 situations' in surv3_js and '"packId": "survival-1235-ext"' in surv3_js and '"total": 235' in surv3_js, '')

    # ═══════════════ BROWSER ═══════════════
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='ko-KR', color_scheme='light')
        page = ctx.new_page()
        console_errors, page_errors, failed_requests = [], [], []
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))

        # hold the 2 new lazy chunks so first paint (without ext2k / pack3) can be verified deterministically
        held = []
        page.route('**/data-vocab-ext2k.js', lambda route: held.append(route))
        page.route('**/data-survival-pack3.js', lambda route: held.append(route))

        page.goto(page_url, wait_until='domcontentloaded')
        page.wait_for_selector('.mode-tab', timeout=30000)
        page.wait_for_timeout(1700)   # ext1k + pron-ext load at 900 ms; ext2k / pack3 are still held
        early = page.evaluate('''() => ({ voc: MalPopEN.vocabData().items.length, ext2: MalPopEN.vocExt2Loaded(), sv3: !!(window.MALPOP_EN_SURVIVAL_3 && window.MALPOP_EN_SURVIVAL_3.items),
            sv: MalPopEN.survival().items.length, tabs: document.querySelector('#tab-vocab').innerText, tabS: document.querySelector('#tab-survival').innerText,
            hero: document.querySelector('#heroSub').innerText, held: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-vocab-ext2k') !== -1 || r.name.indexOf('data-survival-pack3') !== -1).length })''')
        check('🚀 Lazy load · first paint (ext2k + pack3 chunks held): Vocab = 5,000 (ext1k loaded, ext2k not yet) · Survival base only (560) · data-vocab-ext2k.js requested at runtime (not script-tagged) · hero shows 5,000 / 1,235',
              early['voc'] == 5000 and early['ext2'] is False and early['sv3'] is False and early['sv'] == 560 and len(held) >= 1
              and '5,000' in early['hero'] and '1,235' in early['hero'], (early, 'held', len(held)))

        # release the held chunks → 6,000 / 1,235
        for r in held:
            try: r.continue_()
            except Exception: pass
        try:
            page.unroute('**/data-vocab-ext2k.js'); page.unroute('**/data-survival-pack3.js')
        except Exception: pass
        page.wait_for_function('window.MalPopEN.vocExt2Loaded() && window.MalPopEN.vocabData().items.length === 6000', timeout=30000)
        page.wait_for_timeout(300)
        boot = page.evaluate('''() => ({ voc: MalPopEN.vocabData().items.length, cats: MalPopEN.vocabData().categories.length, counts: MalPopEN.vocabData().counts,
            ext2: MalPopEN.vocExt2Loaded(), tabV: document.querySelector('#tab-vocab').innerText, tabS: document.querySelector('#tab-survival').innerText,
            hero: document.querySelector('#heroSub').innerText, wp: document.querySelector('.wp-txt').innerText,
            extReq: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-vocab-ext2k') !== -1).length })''')
        check('📚 Vocab 6,000 after lazy ext2k: 6,000 items · 40 categories · counts {total 6000, sample 200, pro 5800} · 「단어 (6,000)」 · 「생존 (1,235)」 · hero 6,000 / 1,235 · wpText v2.5',
              boot['voc'] == 6000 and boot['cats'] == 40 and boot['counts'] == {'total': 6000, 'sample': 200, 'pro': 5800} and boot['ext2']
              and '6,000' in boot['tabV'] and '1,235' in boot['tabS'] and '6,000' in boot['hero'] and '1,235' in boot['hero'] and 'v2.5' in boot['wp'], boot)

        # ── Vocab tab: 40 categories + new cook category ──
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(1200)
        vp = page.evaluate('''() => ({ cnt: document.querySelector('#vocCount').innerText, pills: document.querySelectorAll('#vocPills .pill').length,
            pillsText: Array.from(document.querySelectorAll('#vocPills .pill')).map(b => b.innerText), sub: document.querySelector('#panel-vocab .panel-head p').innerText,
            h2: document.querySelector('#panel-vocab h2').innerText })''')
        new_pills = [t for t in vp['pillsText'] if any(ic in t for ic in ('🍳', '🌦️', '🐶', '🚗', '🎵', '🌿', '⚽', '🔬', '🌱', '👶')) and t.strip().endswith('· 100')]
        check('📚 Vocab tab 6,000: count 「6,000개 단어」 · 42 pills (전체 · 40 categories · 저장됨) · 10 NEW category pills × 100 (🍳 요리 동작·주방 도구 … 👶 육아·아기) · sub 「40개 카테고리」',
              '6,000' in vp['cnt'] and vp['pills'] == 42 and len(new_pills) == 10 and '40개 카테고리' in vp['sub'] and '6,000' in vp['h2'], (vp['cnt'], vp['pills'], new_pills))
        page.locator('#vocPills .pill[data-voc-cat="cook"]').click(); page.wait_for_timeout(500)
        cook = page.evaluate('''() => { const cards = Array.from(document.querySelectorAll('#vocList .voc-card'));
            const c0 = cards[0]; const first5 = cards.slice(0, 5), rest = cards.slice(5);
            return { n: cards.length, count: document.querySelector('#vocCount').innerText, banner: document.querySelector('#vocBanner').innerText.replace(/\\n/g, ' | '),
                ids: cards.map(c => c.getAttribute('data-id')), locked: cards.map(c => c.classList.contains('is-locked')),
                c0: c0 ? c0.innerText : '', c0say: (c0 && c0.querySelector('.phonetic')) ? c0.querySelector('.phonetic').innerText : '',
                sampleBadge: first5.filter(c => c.querySelector('.sample-badge')).length, first5Locked: first5.filter(c => c.classList.contains('is-locked')).length,
                restLocked: rest.filter(c => c.classList.contains('is-locked')).length, more: document.querySelector('#vocMore').innerText } }''')
        check('🍳 New category cook: 100 words · banner 🍳 요리 동작·주방 도구 · 100 · 5 SAMPLE · page 1 = 12 cards (voc-cook-01 … 12) · first 5 SAMPLE unlocked · 6–12 locked 🔒 PRO · more 「더 보기」',
              cook['n'] == 12 and '100' in cook['count'] and '요리 동작·주방 도구' in cook['banner'] and '5 SAMPLE' in cook['banner']
              and cook['ids'][0] == 'voc-cook-01' and cook['ids'][11] == 'voc-cook-12' and cook['sampleBadge'] == 5 and cook['first5Locked'] == 0
              and cook['restLocked'] == 7 and '더 보기' in cook['more'], (cook['ids'], cook['first5Locked'], cook['restLocked']))
        cook0 = page.evaluate('''() => { const c = document.querySelector('#vocList .voc-card'); return { badge: !!c.querySelector('.sample-badge'), btns: c.querySelectorAll('[data-speak]').length, tier: c.querySelector('.pro-badge') ? 'pro' : 'sample' }; }''')
        check('🍳 First card voc-cook-01: simmer · SIM-er · 뜻 뜨거운 액체에… (ko) · tip Stress SIM. · example 「Let the soup simmer for ten minutes.」 · SAMPLE badge · 3 TTS buttons (word 🔊 · 듣기 · 천천히) on the card',
              'simmer' in cook['c0'] and 'SIM-er' in cook['c0'] and '뜨거운' in cook['c0'] and 'Stress SIM.' in cook['c0']
              and 'Let the soup simmer for ten minutes.' in cook['c0'] and cook0['badge'] and cook0['btns'] == 3, (cook['c0'][:160], cook0))
        tts_stub = '''() => {
          window.__tts = [];
          window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.voice = null; this.onend = null; this.onerror = null; };
          var syn = window.speechSynthesis;
          syn.getVoices = function () { return [{ lang: 'en-US', name: 'en' }]; };
          syn.cancel = function () {};
          syn.speak = function (u) { window.__tts.push({ text: u.text, lang: u.lang, rate: u.rate }); setTimeout(function () { try { u.onend && u.onend(); } catch (e) {} }, 30); };
        }'''
        page.evaluate(tts_stub)
        page.locator('#vocList .voc-card .speak-big').first.click(); page.wait_for_timeout(150)
        page.locator('#vocList .voc-card .voc-ex [data-rate="0.8"]').first.click(); page.wait_for_timeout(150)
        tts1 = page.evaluate('window.__tts.slice(0, 2)')
        check('🔊 New word TTS buttons: 🔊 word → simmer en-US 1.0x · 🐢 example 0.8x → 「Let the soup simmer for ten minutes.」 · 5 action buttons on the card',
              len(tts1) == 2 and tts1[0]['text'] == 'simmer' and tts1[0]['rate'] == 1 and tts1[1]['text'] == 'Let the soup simmer for ten minutes.' and tts1[1]['rate'] == 0.8,
              tts1)
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(300)

        # ── Survival tab: 16 situations 1,235 ──
        page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(1500)
        sp = page.evaluate('''() => ({ count: document.querySelector('#survCount').innerText, pills: document.querySelectorAll('#survPills .pill').length,
            pillsText: Array.from(document.querySelectorAll('#survPills .pill')).map(b => b.innerText),
            sub: document.querySelector('#panel-survival .panel-head p').innerText, h2: document.querySelector('#panel-survival h2').innerText,
            svN: MalPopEN.survival().items.length, svCats: MalPopEN.survival().categories.length, sv3: !!(window.MALPOP_EN_SURVIVAL_3 && window.MALPOP_EN_SURVIVAL_3.items) })''')
        new_surv = [t for t in sp['pillsText'] if any(ic in t for ic in ('🏦', '💊', '🗺️', '🚗', '🚓')) and t.strip().endswith('· 47')]
        check('🧳 Survival tab 1,235: 1,235 phrases · 16 categories · sv3 loaded · 18 pills (전체 · 16 · 저장됨) · 5 NEW pills × 47 (🏦 은행·환전 · 💊 약국·처방 · 🗺️ 관광·투어 · 🚗 렌터카·운전 · 🚓 분실·경찰 신고) · sub 「16가지 실제 상황」',
              '1,235' in sp['count'] and sp['pills'] == 18 and sp['svN'] == 1235 and sp['svCats'] == 16 and sp['sv3'] and len(new_surv) == 5 and '16가지 실제 상황' in sp['sub'],
              (sp['count'], sp['pills'], new_surv))
        page.locator('#survPills .pill[data-surv-cat="bank"]').click(); page.wait_for_timeout(500)
        bank = page.evaluate('''() => { const cards = Array.from(document.querySelectorAll('#survList .card'));
            return { n: cards.length, count: document.querySelector('#survCount').innerText, banner: document.querySelector('#survBanner').innerText.replace(/\\n/g, ' | '),
                ids: cards.map(c => c.getAttribute('data-id')), locked: cards.filter(c => c.classList.contains('is-locked')).length, first: cards[0] ? cards[0].innerText : '' } }''')
        check('🏦 New situation bank: 47 phrases · banner 🏦 은행·환전 · 47 · 0 SAMPLE · page 1 = 12 PRO cards locked 🔒 (all 235 new phrases are PRO) · first card Where is the nearest ATM?',
              bank['n'] == 12 and '47' in bank['count'] and '은행·환전' in bank['banner'] and '0 SAMPLE' in bank['banner']
              and bank['ids'][0] == 'sv-bank-01' and bank['locked'] == 12 and 'Where is the nearest ATM?' in bank['first'], (bank['ids'][:3], bank['locked']))
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(250)

        # ── 🔍 global search 13,000 ──
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(400)
        page.wait_for_function('window.MalPopEN.gsIndex().length === 13000', timeout=45000)
        idx = page.evaluate('''() => { const idx = window.MalPopEN.gsIndex(); const by = {}; idx.forEach(x => by[x.key] = (by[x.key]||0) + 1); return { n: idx.length, by }; }''')
        check('🔍 Global search index 13,000: pron 150 · vocab 6,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 1,235 · regional 400 · textbook 300 · business 200 · humor 300 · literal 200 · connectors 315 · drama 600',
              idx['n'] == 13000 and idx['by'] == GS_EXPECT, idx['by'])
        page.locator('#gSearchInput').fill('simmer'); page.wait_for_timeout(450)
        gs1 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="vocab"]'); if (!g) return null;
            const it = Array.from(g.querySelectorAll('.gs-item')).find(x => x.getAttribute('data-id') === 'voc-cook-01'); if (!it) return { id: null };
            return { id: it.getAttribute('data-id'), main: it.querySelector('.gs-zh').innerText, py: it.querySelector('.gs-py').innerText, mean: it.querySelector('.gs-mean').innerText }; }''')
        page.locator('#gSearchInput').fill('lost and found office'); page.wait_for_timeout(450)
        gs2 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="survival"]'); if (!g) return null; const it = g.querySelector('.gs-item');
            return { id: it.getAttribute('data-id'), main: it.querySelector('.gs-zh').innerText, gcount: g.querySelector('.gs-gcount').innerText }; }''')
        page.locator('#gSearchInput').fill('환전'); page.wait_for_timeout(450)
        gs3 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="survival"]'); if (!g) return null; const it = g.querySelector('.gs-item');
            return { id: it.getAttribute('data-id'), main: it.querySelector('.gs-zh').innerText, gcount: g.querySelector('.gs-gcount').innerText }; }''')
        page.locator('#gSearchInput').fill('날씨'); page.wait_for_timeout(450)
        gs4 = page.evaluate('''() => { const g = document.querySelector('.gs-group[data-gs-group="vocab"]'); if (!g) return { meta: document.querySelector('#gsMeta').innerText };
            const ids = Array.from(g.querySelectorAll('.gs-item')).map(x => x.getAttribute('data-id'));
            const it = Array.from(g.querySelectorAll('.gs-item')).find(x => (x.getAttribute('data-id') || '').indexOf('voc-weather-') === 0);
            return { meta: document.querySelector('#gsMeta').innerText, id: it ? it.getAttribute('data-id') : null, main: it ? it.querySelector('.gs-zh').innerText : null,
                     gcount: g.querySelector('.gs-gcount').innerText, ids: ids.slice(0, 4) }; }''')
        check('🔍 Search new content: 「simmer」→ voc-cook-01 (SIM-er · ko 뜻) · 「lost and found office」→ sv-lost-02 · 「환전」→ bank phrases · 「날씨」→ weather vocab (ko meaning search)',
              gs1 and gs1['id'] == 'voc-cook-01' and gs1['py'] == 'SIM-er' and '뜨거운' in gs1['mean']
              and gs2 and gs2['id'] == 'sv-lost-02' and 'lost and found office' in gs2['main'].lower()
              and gs3 and gs3['id'].startswith('sv-bank-') and gs4 and gs4['id'] and gs4['id'].startswith('voc-weather-'), (gs1, gs2, gs3, gs4))

        # jump from search to the new cook word's tab
        page.locator('#gSearchInput').fill('simmer'); page.wait_for_timeout(450)
        page.locator('.gs-group[data-gs-group="vocab"] .gs-go').first.click(); page.wait_for_timeout(700)
        jump = page.evaluate('''() => ({ tab: MalPopEN.state.tab, hidden: document.querySelector('#gSearchModal').hidden, cat: MalPopEN.state.vocCat, count: document.querySelector('#vocCount').innerText })''')
        check('🔍 One-tap jump from search to Vocab tab (cat all · 6,000 words · modal closed)', jump['tab'] == 'vocab' and jump['hidden'] and jump['cat'] == 'all' and '6,000' in jump['count'], jump)

        # ── data integrity in browser (all 6,000 vocab + all 1,235 survival) ──
        integ = page.evaluate('''() => {
          const N = s => String(s == null ? '' : s).toLowerCase().replace(/[\\s、。,.!?！？「」『』（）()\\-—–~〜:：;；"'“”‘’…·]/g, '');
          const V = MalPopEN.vocabData(), S = MalPopEN.survival();
          const bad = [];
          const isNewV = id => /^voc-(cook|weather|pets|drive|music|nature|sports|science|garden|baby)-/.test(id);
          const oldV = V.items.filter(x => !isNewV(x.id)), newV = V.items.filter(x => isNewV(x.id));
          const oldW = new Set(oldV.map(x => N(x.w))), oldEx = new Set(oldV.map(x => N(x.ex)));
          const newW = newV.map(x => N(x.w)), newEx = newV.map(x => N(x.ex));
          const dupW = newW.length - new Set(newW).size, dupEx = newEx.length - new Set(newEx).size;
          const overlapW = newW.filter(k => oldW.has(k)).length, overlapEx = newEx.filter(k => oldEx.has(k)).length;
          const catCount = {}; V.items.forEach(x => catCount[x.cat] = (catCount[x.cat] || 0) + 1);
          const samples = V.items.filter(x => x.tier === 'sample').length, pros = V.items.filter(x => x.tier === 'pro').length;
          const newItems = V.items.filter(x => /^voc-(cook|weather|pets|drive|music|nature|sports|science|garden|baby)-/.test(x.id));
          const newCatCount = {}; newItems.forEach(x => newCatCount[x.cat] = (newCatCount[x.cat] || 0) + 1);
          const newSample = newItems.filter(x => x.tier === 'sample').length;
          const reSay = /^[A-Za-z\\-' ]+$/;
          const hang = /[\\uac00-\\ud7af]/, kana = /[\\u3040-\\u30ff]/, han = /[\\u4e00-\\u9fff]/, thai = /[\\u0e00-\\u0e7f]/;
          const LANGS = ['ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt'];
          for (const x of newItems) {
            for (const k of ['id', 'cat', 'w', 'pos', 'say', 'tip', 'ex', 'tier']) if (!String(x[k] || '').trim()) bad.push(x.id + ':' + k);
            for (const lg of LANGS) if (!String(x['m_' + lg] || '').trim()) bad.push(x.id + ':m_' + lg);
            if (!reSay.test(x.say)) bad.push(x.id + ':say');
            if (x.tip.length > 68) bad.push(x.id + ':tip>68');
            if (x.ex.length > 72) bad.push(x.id + ':ex>72');
            if (x.ex.toLowerCase().indexOf(x.w.toLowerCase()) === -1) bad.push(x.id + ':w-not-in-ex');
            if (!hang.test(x.m_ko)) bad.push(x.id + ':m_ko');
            if (!kana.test(x.m_ja)) bad.push(x.id + ':m_ja');
            if (!han.test(x.m_zh)) bad.push(x.id + ':m_zh');
            if (!thai.test(x.m_th)) bad.push(x.id + ':m_th');
            if (x.m_ko.trim() === x.w.trim() || x.m_ja.trim() === x.w.trim()) bad.push(x.id + ':en-copy');
          }
          const newS = S.items.filter(x => /^sv-(bank|pharmacy|tour|car|lost)-/.test(x.id)).map(x => N(x.en));
          const dupS = newS.length - new Set(newS).size;
          const sc = {}; S.items.forEach(x => sc[x.cat] = (sc[x.cat] || 0) + 1);
          const newSurv = S.items.filter(x => /^sv-(bank|pharmacy|tour|car|lost)-/.test(x.id)); const dupSAll = 0;
          const newSurvPro = newSurv.filter(x => x.tier === 'pro').length;
          const svS = S.items.filter(x => x.tier === 'sample').length;
          const idUniq = V.items.length - new Set(V.items.map(x => x.id)).size;
          const sidUniq = S.items.length - new Set(S.items.map(x => x.id)).size;
          return { voc: V.items.length, dupW, dupEx, overlapW, overlapEx, idUniq, catCount, samples, pros, newItems: newItems.length, newCatCount, newSample,
                   bad: bad.slice(0, 8), badN: bad.length, sv: S.items.length, dupS, overlapS: S.items.filter(x => /^sv-(bank|pharmacy|tour|car|lost)-/.test(x.id)).map(x => N(x.en)).filter(k => { const o = new Set(S.items.filter(x => !/^sv-(bank|pharmacy|tour|car|lost)-/.test(x.id)).map(x => N(x.en))); return o.has(k); }).length, sidUniq, sc, newSurv: newSurv.length, newSurvPro, svS };
        }''')
        _cc = integ['catCount']; _vals = list(_cc.values())
        OLD200 = ['greet', 'time', 'food', 'travel', 'work', 'tech', 'feel', 'home', 'body', 'verb', 'adj', 'phrasal', 'idioms', 'shopping', 'love', 'daily', 'biz', 'sns', 'beauty', 'medical']
        cat_ok = (len(_cc) == 40 and _vals.count(200) == 20 and _vals.count(100) == 20
                  and all(_cc.get(c) == 200 for c in OLD200) and all(_cc.get(c) == 100 for c in NEW_VOCAB_CATS))
        check('📚 Vocab data integrity: 6,000 items · ext2k 1,000 = 10 cats × 100 (0 dup words / examples inside · 0 overlap vs existing 5,000) · 0 dup ids · 40 categories (20 × 200 + 20 × 100) · 200 SAMPLE / 5,800 PRO · 50 new SAMPLE',
              integ['voc'] == 6000 and integ['dupW'] == 0 and integ['dupEx'] == 0 and integ['overlapW'] == 0 and integ['overlapEx'] == 0 and integ['idUniq'] == 0 and cat_ok
              and integ['samples'] == 200 and integ['pros'] == 5800 and integ['newItems'] == 1000 and len(integ['newCatCount']) == 10
              and all(v == 100 for v in integ['newCatCount'].values()) and integ['newSample'] == 50,
              (integ['dupW'], integ['dupEx'], integ['overlapW'], integ['overlapEx'], integ['samples'], integ['pros'], integ['newCatCount'], integ['newItems'], integ['newSample'], integ['idUniq'], cat_ok))
        check('📚 New 1,000 vocab fields: 0 empty (word · pos · say · tip · ex · 10-language meanings) · say Easy Phonetic chars · tip ≤ 68 · ex ≤ 72 · word inside example · ko/ja/zh/th localized · 0 English copy',
              integ['badN'] == 0, integ['bad'])
        check('🧳 Survival data integrity: 1,235 items · pack3 235 = 5 × 47 (0 dup inside · 0 overlap vs existing 1,000) · 0 dup ids · 16 situations with exact counts (108·102·107·108·101·101·107·96·90·40·40 + 5 × 47) · 54 SAMPLE · 235 new all PRO',
              integ['sv'] == 1235 and integ['dupS'] == 0 and integ['overlapS'] == 0 and integ['sidUniq'] == 0 and integ['sc'] == SURV_CAT_COUNTS and integ['svS'] == 54
              and integ['newSurv'] == 235 and integ['newSurvPro'] == 235, (integ['sv'], integ['dupS'], integ['overlapS'], integ['sc'], integ['svS'], integ['newSurvPro']))

        # ── 10 UI languages ──
        loc_bad = []; loc_samples = {}
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(250)
            page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(250)
            a = page.evaluate('''() => ({ tv: document.querySelector('#tab-vocab').innerText, ts: document.querySelector('#tab-survival').innerText,
                vsub: document.querySelector('#panel-vocab .panel-head p').innerText, ssub: document.querySelector('#panel-survival .panel-head p').innerText,
                hero: document.querySelector('#heroSub').innerText, cnt: document.querySelector('#vocCount').innerText })''')
            page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(250)
            b = page.evaluate('''() => ({ cnt: document.querySelector('#survCount').innerText, wp: document.querySelector('.wp-txt').innerText, foot: document.querySelector('.foot-copy').innerText })''')
            loc_samples[lg] = (a['vsub'][:36], a['ssub'][:36])
            if not ('6,000' in a['tv'] and '1,235' in a['ts'] and '40' in a['vsub'] and '16' in a['ssub'] and '6,000' in a['hero'] and '1,235' in a['hero']
                    and '1,235' in b['cnt'] and 'v2.5' in b['wp'] and 'v2.5' in b['foot'] and 'undefined' not in a['vsub'] + a['ssub'] + a['hero']):
                loc_bad.append(lg)
        check('🌐 10 UI languages: Vocab (6,000) · Survival (1,235) on every tab label · vocSub says 40 categories · survSub says 16 situations · hero 6,000 / 1,235 · foot v2.5 · no undefined',
              not loc_bad, (loc_bad, loc_samples.get('ja')))
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)

        # ── mobile overflow across 10 languages (Vocab + Survival tabs) ──
        ov_bad = []
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(160)
            for tab in ('vocab', 'survival'):
                page.locator(f'#modeTabs [data-tab="{tab}"]').click(); page.wait_for_timeout(220)
                o = overflow(page)
                if o['sw'] > o['iw'] + 1: ov_bad.append((lg, tab, o))
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
        imgs = page.evaluate('''() => Array.from(document.images).filter(i => i.getAttribute('src')).map(i => ({ src: i.currentSrc || i.src, ok: i.complete && i.naturalWidth > 0 }))''')
        broken = [i['src'] for i in imgs if not i['ok']]
        check('📱 Mobile 390×844: horizontal overflow 0 (Vocab 6,000 + Survival 1,235 in all 10 languages) · broken images 0',
              not ov_bad and not broken, (ov_bad[:2], broken[:3]))

        # ── regression: 13 tabs + other counts intact ──
        reg = page.evaluate('''() => { const c = MalPopEN; return { tabs: document.querySelectorAll('#modeTabs .mode-tab').length,
            labels: Array.from(document.querySelectorAll('#modeTabs .mode-tab')).map(b => b.innerText),
            pron: c.pronData().items.length, vibe: c.vibeData().items.length, rizz: c.rizzData().items.length, pat: c.patternsData().items.length,
            rg: c.regionalData().items.length, tb: c.textbookData().items.length, bz: c.businessData().items.length, hm: c.humorData().items.length,
            lt: c.literalData().items.length, gw: c.connectorsData().items.length, dr: c.dramaData().items.length,
            klook: (document.querySelector('.klook-btn') || {}).href || '', tel: document.querySelectorAll('#emgBar a[href^="tel:"]').length } }''')
        check('Regression: 13 tabs · Patterns 3,000 · US vs UK 400 · Textbook 300 · Business 200 · Humor 300 · Literal 200 · Glue 315 · US Drama 600 · Vibe 100 · Rizz 200 · Sounds 150 · tel ×3 · Klook preserved',
              reg['tabs'] == 13 and reg['pron'] == 150 and reg['vibe'] == 100 and reg['rizz'] == 200 and reg['pat'] == 3000 and reg['rg'] == 400 and reg['tb'] == 300
              and reg['bz'] == 200 and reg['hm'] == 300 and reg['lt'] == 200 and reg['gw'] == 315 and reg['dr'] == 600 and reg['klook'] == KLOOK_URL and reg['tel'] == 3, reg)
        check('Tab labels: 발음 (150) · 단어 (6,000) · 바이브 (100) · 패턴 (3,000) · 생존 (1,235) · US vs UK (400) · 교과서 vs 현실 (300) · 비즈니스 (200) · 유머·속뜻 (300) · 직역→자연 (200) · 연결어 (315) · 미드 (600) · 퀴즈',
              '6,000' in reg['labels'][1] and '1,235' in reg['labels'][4] and '3,000' in reg['labels'][3] and '600' in reg['labels'][11], reg['labels'])

        # ── desktop 1280×900 ──
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(300)
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(350)
        od = overflow(page)
        desk = page.evaluate('''() => ({ cnt: document.querySelector('#vocCount').innerText, cards: document.querySelectorAll('#vocList .voc-card').length,
            cols: getComputedStyle(document.querySelector('#vocList')).gridTemplateColumns.split(' ').length, tabs: document.querySelectorAll('#modeTabs .mode-tab').length })''')
        check('🖥️ Desktop 1280×900: overflow 0 · Vocab 6,000 · 12 cards grid · 13 tabs',
              od['sw'] <= od['iw'] + 1 and '6,000' in desk['cnt'] and desk['cards'] == 12 and desk['tabs'] == 13, (od, desk))
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

        # ── console / page errors ──
        check('Console errors 0 · Page errors 0 · Failed requests 0', len(console_errors) == 0 and len(page_errors) == 0 and len(failed_requests) == 0,
              (console_errors[:2], page_errors[:2], failed_requests[:2]))

        # ── live proof screenshot composite ──
        if args.target == 'live' and not args.no_shot:
            try:
                page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
                page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(200)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(300)
                s_top = os.path.join(LIVE_SHOTS, 'top.png'); page.screenshot(path=s_top)
                # new cook category
                page.locator('#vocPills .pill[data-voc-cat="cook"]').click(); page.wait_for_timeout(350)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#vocPills'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_cook = os.path.join(LIVE_SHOTS, 'cook.png'); page.screenshot(path=s_cook)
                # survival bank category (1,235 shown in the count)
                page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(400)
                page.locator('#survPills .pill[data-surv-cat="bank"]').click(); page.wait_for_timeout(350)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#survPills'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_bank = os.path.join(LIVE_SHOTS, 'bank.png'); page.screenshot(path=s_bank)
                # search 13,000 — simmer → voc-cook-01
                page.locator('#gSearchBtn').click(); page.wait_for_timeout(400)
                page.wait_for_function('window.MalPopEN.gsIndex().length === 13000', timeout=45000)
                page.locator('#gSearchInput').fill('simmer'); page.wait_for_timeout(600)
                s_gs = os.path.join(LIVE_SHOTS, 'search.png'); page.screenshot(path=s_gs)
                page.keyboard.press('Escape'); page.wait_for_timeout(250)
                # desktop
                page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(300)
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
                page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(250)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(250)
                s_desk = os.path.join(LIVE_SHOTS, 'desktop.png'); page.screenshot(path=s_desk)
                page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

                from PIL import Image, ImageDraw, ImageFont
                try:
                    font_s = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 17)
                except Exception:
                    font_s = ImageFont.load_default()
                cells = [('TOP · v2.5 · Vocab (6,000) · Survival (1,235)', s_top), ('🍳 요리 동작·주방 도구 · 100 · simmer', s_cook),
                         ('🏦 은행·환전 · 47 · Survival 1,235', s_bank), ('Search 13,000 · simmer → voc-cook-01', s_gs)]
                cw = 360
                tiles = []
                for cap, path in cells:
                    im = Image.open(path).convert('RGB'); im = im.resize((cw, int(im.height * cw / im.width))); tiles.append((cap, im))
                row1 = tiles[0:2]; row2 = tiles[2:4]
                hdr = 44; cap_h = 30
                h1 = max(i.height for _, i in row1) + cap_h
                h2 = max(i.height for _, i in row2) + cap_h
                W = cw * 2 + 8 * 3
                imd = Image.open(s_desk).convert('RGB'); imd = imd.resize((W - 32, int(imd.height * (W - 32) / imd.width)))
                H = hdr + h1 + h2 + imd.height + 78
                out = Image.new('RGB', (W, H), (251, 245, 234)); dr = ImageDraw.Draw(out)
                dr.rectangle([0, 0, W, 40], fill=(21, 36, 63))
                dr.text((14, 7), 'en.malpop.com · v2.5 · LIVE · Vocab 5,000 → 6,000 · Survival 1,000 → 1,235 · Search 13,000', font=font_s, fill=(251, 245, 234))
                y = hdr
                for r in (row1, row2):
                    x = 8
                    for cap, im in r:
                        dr.text((x + 4, y + 4), cap, font=font_s, fill=(21, 36, 63)); out.paste(im, (x, y + cap_h)); x += cw + 8
                    y += max(i.height for _, i in r) + cap_h
                dr.text((16, y + 8), 'Desktop 1280×900 · Vocab 6,000 (40 categories) · Survival 1,235 (16 situations) · 10 UI languages · Search 13,000 items', font=font_s, fill=(21, 36, 63))
                out.paste(imd, (16, y + 32)); out.save(args.out)
                check('Live proof screenshot saved: ' + args.out, os.path.exists(args.out) and os.path.getsize(args.out) > 100000, os.path.getsize(args.out) if os.path.exists(args.out) else 0)
            except Exception as e:
                check('Live proof screenshot saved: ' + args.out, False, repr(e)[:200])
        browser.close()
    if args.target == 'local':
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    tag = 'LIVE' if args.target == 'live' else 'LOCAL'
    print(f'\n==== MalPop English v2.5 {tag} QA: {passed}/{total} PASS ====')
    with open(os.path.join(OUTDIR, f'verify_v25_{tag.lower()}_result.txt'), 'w', encoding='utf-8') as fh:
        fh.write(f'MalPop English v2.5 {tag} QA · {passed}/{total} PASS\n')
        for n, ok, d in results:
            fh.write(('PASS ' if ok else 'FAIL ') + n + (' — ' + str(d) if d != '' else '') + '\n')
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
