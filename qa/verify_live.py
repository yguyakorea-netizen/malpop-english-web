#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop English v2.2 (10,660 search · 🎬 US Drama & Sitcom 600!) — LIVE verification on https://en.malpop.com/ (Playwright, 1280×900 + 390×844).

Writes the live evidence screenshot → /workspace/downloads/malpop-en-drama600-live-2026-12-28.png
Usage: python3 qa/verify_live.py [--url https://en.malpop.com/] [--report qa/out/live-report.txt]
"""
import argparse, os, sys, time, urllib.request
from datetime import datetime, timezone, timedelta

HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOT = '/workspace/downloads/malpop-en-drama600-live-2026-12-28.png'
results = []

def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
    return ok

def http(url):
    try:
        req = urllib.request.Request(url, headers={'Cache-Control': 'no-cache', 'User-Agent': 'MalPop-QA/2.2'})
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.read()
    except Exception as e:
        return 0, str(e).encode()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--url', default='https://en.malpop.com/')
    ap.add_argument('--report', default=os.path.join(OUTDIR, 'live-report.txt'))
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True); os.makedirs('/workspace/downloads', exist_ok=True)
    stamp = datetime.now(timezone(timedelta(hours=9))).strftime('%Y-%m-%d %H:%M KST')
    base = args.url
    q = ('?' if '?' not in base else '&') + 'v=' + str(int(time.time()))

    st, body = http(base + q)
    html = body.decode('utf-8', 'ignore')
    check('Live https://en.malpop.com/ HTTP 200', st == 200, st)
    check('Live HTML is v2.2 (13 tabs · 🎬 US Drama 600 tab · 10,660 search · og-card.png?v=22 · lazy chunks not in HTML)',
          'v2.2' in html and 'tab-business' in html and 'tab-humor' in html and 'tab-literal' in html and 'tab-connectors' in html and 'tab-drama' in html
          and '4,000' in html and '600' in html and '10,660' in html and 'og-card.png?v=22' in html
          and 'data-vibe-2.js' in html and 'data-regional-2.js' in html and 'data-regional-3.js' in html and 'data-textbook-2.js' in html
          and 'data-patterns-ext.js' not in html and 'data-business-200.js' not in html and 'data-connectors-100.js' not in html
          and 'data-connectors-pack2.js' not in html and 'data-survival-pack2.js' not in html and 'data-vocab-pack2.js' not in html
          and 'data-drama-600.js' not in html and 'data-business-140.js' not in html,
          ('v2.2' in html, 'tab-drama' in html, '10,660' in html, 'og-card.png?v=22' in html))
    for f in ['data-vocab.js', 'data-vocab-2.js', 'data-vocab-3.js', 'data-vocab-4.js', 'data-vocab-5.js', 'data-vocab-6.js', 'data-vocab-pack2.js',
              'data-patterns.js', 'data-patterns-ext.js', 'data-vibe.js', 'data-vibe-2.js', 'data-rizz.js', 'data-regional.js', 'data-regional-2.js', 'data-regional-3.js',
              'data-textbook.js', 'data-textbook-2.js', 'data-survival.js', 'data-survival-pack2.js', 'data-business-200.js', 'data-humor-300.js', 'data-literal-200.js',
              'data-connectors-100.js', 'data-connectors-pack2.js', 'data-drama-600.js', 'app.js', 'styles.css']:
        s2, _ = http(base + f + '?v=' + str(int(time.time())))
        check('Live asset ' + f + ' → HTTP 200', s2 == 200, s2)

    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright
    sdir = os.path.join(OUTDIR, 'shots'); os.makedirs(sdir, exist_ok=True)
    console_errors, page_errors, failed = [], [], []

    with sync_playwright() as p:
        br = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        dctx = br.new_context(viewport={'width': 1280, 'height': 900}, locale='ko-KR', color_scheme='light')
        dp = dctx.new_page()
        dp.on('console', lambda m: console_errors.append('D:' + m.text) if m.type == 'error' else None)
        dp.on('pageerror', lambda e: page_errors.append('D:' + str(e)))
        dp.on('requestfailed', lambda r: failed.append(r.url))
        dp.goto(base + q, wait_until='load'); dp.wait_for_selector('.pr-tile')
        dp.wait_for_function('() => window.MalPopEN.vocabReady()', timeout=20000)
        pre = dp.evaluate('''() => ({
            title: document.title,
            wp: document.querySelector('.wp-txt').textContent.trim(),
            tabs: [...document.querySelectorAll('.mode-tab')].map(b => b.textContent.trim()),
            hero: document.getElementById('heroSub').textContent,
            voc: window.MALPOP_EN_VOCAB.items.length, cats: window.MALPOP_EN_VOCAB.categories.length,
            patBase: window.MalPopEN.patternsData().items.length,
            vibe: window.MalPopEN.vibeData().items.length, reg: window.MalPopEN.regionalData().items.length,
            surv: window.MALPOP_EN_SURVIVAL.items.length,
            rizz: window.MALPOP_EN_RIZZ.items.length,
            tb: window.MalPopEN.textbookData().items.length,
            gsBase: window.MalPopEN.gsIndex().length,
            bg: getComputedStyle(document.documentElement).backgroundColor,
            langBtns: document.querySelectorAll('#langSwitch .lang-btn').length,
            chunkTags: [...document.querySelectorAll('script[src]')].map(s => s.getAttribute('src')).filter(s => /data-vocab-\\d/.test(s)).length,
            pack2Tag: [...document.querySelectorAll('script[src]')].map(s => s.getAttribute('src')).filter(s => s === 'data-vocab-pack2.js').length,
            lazyReady: [window.MalPopEN.lazyReady('patx'), window.MalPopEN.lazyReady('biz'), window.MalPopEN.lazyReady('hum'), window.MalPopEN.lazyReady('lit'), window.MalPopEN.lazyReady('con'), window.MalPopEN.lazyReady('con2'), window.MalPopEN.lazyReady('sv2'), window.MalPopEN.lazyReady('dr')]
        })''')
        check('Live v2.2 header/live bar: en.malpop.com · v2.2', pre['wp'] == 'en.malpop.com · v2.2', pre['wp'])
        check('Live 13 tabs show 45 · 4,000 · 100 · 3,000 · 1,000 · 400 · 300 · 200 · 300 · 200 · 315 · 600 (🎬 US Drama) · 5 LV',
              len(pre['tabs']) == 13 and all(s in pre['tabs'][i] for i, s in enumerate(['45', '4,000', '100', '3,000', '1,000', '400', '300', '200', '300', '200', '315', '600', '5'])), pre['tabs'])
        check('Live first paint: Vocab 4,000 (20 cats) · Vibe 100 · Regional 400 (incl. London) · Patterns base 1,200 · Survival 560 · Rizz 200 · Textbook 300 · lazy packs (patx · biz · hum · lit · con · con2 · sv2 · dr) still unloaded',
              pre['voc'] == 4000 and pre['cats'] == 20 and pre['vibe'] == 100 and pre['reg'] == 400 and pre['patBase'] == 1200
              and pre['surv'] == 560 and pre['rizz'] == 200 and pre['tb'] == 300 and pre['lazyReady'] == [False, False, False, False, False, False, False, False],
              {k: pre[k] for k in ['voc', 'vibe', 'reg', 'patBase', 'surv', 'rizz', 'tb', 'lazyReady']})
        check('Live lazy vocab chunks loaded after first paint: 5 script tags data-vocab-2…6.js + data-vocab-pack2.js (+1,000 → 4,000)', pre['chunkTags'] == 5 and pre['pack2Tag'] == 1, (pre['chunkTags'], pre['pack2Tag']))
        check('Live cream theme #FBF5EA + 10 language buttons', pre['bg'] == 'rgb(251, 245, 234)' and pre['langBtns'] == 10, (pre['bg'], pre['langBtns']))

        # v2.0 tabs — click to lazy-load + verify live content
        dp.locator('.mode-tab[data-tab="patterns"]').click(); dp.wait_for_timeout(900)
        dp.evaluate('(t) => { const el = document.getElementById("panel-" + t); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }', 'patterns'); dp.wait_for_timeout(200)
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_patterns.png'))
        pat = dp.evaluate('''() => ({ n: window.MalPopEN.patternsData().items.length, ext: window.MALPOP_EN_PATTERNS_EXT.items.length,
            lv: window.MALPOP_EN_PATTERNS.levels.map(l => l.id + ':' + window.MalPopEN.patternsData().items.filter(x => x.level === l.id).length),
            count: document.getElementById('patCount').textContent, hint: document.getElementById('patHint').textContent, cards: document.querySelectorAll('.pat-card').length,
            pills: [...document.querySelectorAll('#patPills .pill')].map(x => x.textContent.trim()) })''')
        check('Live 🧩 Patterns 3,000 (1,000/1,000/1,000 · ext +1,800 lazy) · 30 SAMPLE / 2,970 PRO · 20 cards', pat['n'] == 3000 and pat['ext'] == 1800
              and pat['lv'] == ['beginner:1000', 'travel:1000', 'polite:1000'] and '3,000' in pat['count'] and '30 SAMPLE' in pat['hint'] and '2,970 PRO' in pat['hint']
              and pat['cards'] == 20 and len(pat['pills']) == 4, (pat['n'], pat['lv'], pat['count']))

        dp.locator('.mode-tab[data-tab="business"]').click(); dp.wait_for_timeout(700)
        dp.evaluate('(t) => { const el = document.getElementById("panel-" + t); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }', 'business'); dp.wait_for_timeout(200)
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_business.png'))
        bz = dp.evaluate('''() => ({ n: window.MalPopEN.businessData().items.length, cats: window.MalPopEN.businessData().categories.length,
            cards: document.querySelectorAll('.bz-card').length, locked: document.querySelectorAll('.bz-card.is-locked').length,
            count: document.getElementById('bizCount').textContent, hint: document.getElementById('bizHint').textContent })''')
        check('Live 💼 Business English 200 (5 cats × 40) · 12 cards · 20 SAMPLE / 180 PRO · PRO cards locked without Pro', bz['n'] == 200 and bz['cats'] == 5 and bz['cards'] == 12 and bz['locked'] >= 1
              and '200' in bz['count'] and '20 SAMPLE' in bz['hint'] and '180 PRO' in bz['hint'], bz)

        dp.locator('.mode-tab[data-tab="humor"]').click(); dp.wait_for_timeout(700)
        dp.evaluate('(t) => { const el = document.getElementById("panel-" + t); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }', 'humor'); dp.wait_for_timeout(200)
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_humor.png'))
        hm = dp.evaluate('''() => ({ n: window.MalPopEN.humorData().items.length, cats: window.MalPopEN.humorData().categories.length,
            cards: document.querySelectorAll('.hm-card').length, rows: document.querySelectorAll('.hm-card .hm-row').length,
            count: document.getElementById('humCount').textContent, hint: document.getElementById('humHint').textContent })''')
        check('Live 😂 Humor & Hidden Meaning 300 (6 cats) · 12 cards · literal/real rows · 30 SAMPLE / 270 PRO', hm['n'] == 300 and hm['cats'] == 6 and hm['cards'] == 12 and hm['rows'] == 24
              and '300' in hm['count'] and '30 SAMPLE' in hm['hint'] and '270 PRO' in hm['hint'], hm)

        dp.locator('.mode-tab[data-tab="literal"]').click(); dp.wait_for_timeout(700)
        dp.evaluate('(t) => { const el = document.getElementById("panel-" + t); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }', 'literal'); dp.wait_for_timeout(200)
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_literal.png'))
        lt = dp.evaluate('''() => ({ n: window.MalPopEN.literalData().items.length, cats: window.MalPopEN.literalData().categories.length,
            cards: document.querySelectorAll('.lt-card').length, wrong: document.querySelectorAll('.lt-card .lt-wrong').length,
            count: document.getElementById('litCount').textContent, hint: document.getElementById('litHint').textContent })''')
        check('Live 🔄 Literal vs Natural 200 pairs (5 cats) · 12 cards · ❌ wrong → ✅ right · 20 SAMPLE / 180 PRO', lt['n'] == 200 and lt['cats'] == 5 and lt['cards'] == 12 and lt['wrong'] == 12
              and '200' in lt['count'] and '20 SAMPLE' in lt['hint'] and '180 PRO' in lt['hint'], lt)

        dp.locator('.mode-tab[data-tab="connectors"]').click(); dp.wait_for_timeout(700)
        dp.evaluate('(t) => { const el = document.getElementById("panel-" + t); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }', 'connectors'); dp.wait_for_timeout(200)
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_connectors.png'))
        gw = dp.evaluate('''() => ({ n: window.MalPopEN.connectorsData().items.length, cats: window.MalPopEN.connectorsData().categories.length,
            cards: document.querySelectorAll('.gw-card').length, guide: document.querySelectorAll('#connGuide li').length,
            first: document.querySelector('.gw-card .gw-word').textContent.trim(), easy: document.querySelector('.gw-card .gw-easy').textContent,
            count: document.getElementById('connCount').textContent, hint: document.getElementById('connHint').textContent,
            brief: ['actually', 'though', 'however', 'by the way', 'kind of', 'anyway'].every(w => window.MalPopEN.connectorsData().items.some(x => x.en === w)) })''')
        check('Live 🔗 Glue Words 315 (5 cats × 63) · guide box 5 · 12 cards · first “though” with Korean easy meaning · 15 SAMPLE / 300 PRO · brief 6 words present',
              gw['n'] == 315 and gw['cats'] == 5 and gw['cards'] == 12 and gw['guide'] == 5 and gw['first'] == 'though' and '그렇지만' in gw['easy']
              and '315' in gw['count'] and '15 SAMPLE' in gw['hint'] and '300 PRO' in gw['hint'] and gw['brief'], gw)
        # ── v2.1 steering: switch to 日本語 UI → Glue Words → #001 though easy meaning is Japanese (not English) + screenshot ──
        dp.locator('.lang-btn[data-lang="ja"]').click(); dp.wait_for_timeout(350)
        dp.locator('.mode-tab[data-tab="connectors"]').click(); dp.wait_for_timeout(400)
        ja_g = dp.evaluate('''() => { const c = document.querySelector('.gw-card[data-id="gw-001"]'); const en = window.MalPopEN.connectorsData().items[0].easy;
            return c ? { word: c.querySelector('.gw-word').textContent.trim(), label: c.querySelector('.gw-easy .gw-lbl').textContent.trim(),
                easy: c.querySelector('.gw-easy p').textContent.trim(), en: en } : null; }''')
        ja_is_jp = bool(ja_g) and ja_g['word'] == 'though' and ja_g['easy'] != ja_g['en'] and any('\u3040' <= ch <= '\u30ff' or '\u4e00' <= ch <= '\u9fff' for ch in ja_g['easy'])
        check('🇯🇵 Live ja UI · Glue Words · #001 though 「やさしい意味」 = Japanese (not the English original): ' + (ja_g['easy'][:40] if ja_g else ''), ja_is_jp, ja_g)
        dp.evaluate('(t) => { const el = document.getElementById("panel-" + t); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }', 'connectors'); dp.wait_for_timeout(200)
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_glue_ja.png'))
        dp.locator('.mode-tab[data-tab="business"]').click(); dp.wait_for_timeout(350)
        ja_tip = dp.evaluate('''() => { const c = document.querySelector('.bz-card .tip-box p'); const it = window.MalPopEN.businessData().items[0];
            return c ? { tip: c.textContent.trim(), en: it.tip } : null; }''')
        check('🇯🇵 Live ja UI · Business 카드 팁/뜻풀이 일본어 표시', bool(ja_tip) and ja_tip['tip'] != ja_tip['en'] and any('\u3040' <= ch <= '\u30ff' or '\u4e00' <= ch <= '\u9fff' for ch in ja_tip['tip']), ja_tip)
        dp.locator('.lang-btn[data-lang="ko"]').click(); dp.wait_for_timeout(250)

        # ── v2.2 LIVE 🎬 US Drama & Sitcom 600 ──
        dp.locator('.mode-tab[data-tab="drama"]').click(); dp.wait_for_timeout(900)
        dp.evaluate('(t) => { const el = document.getElementById("panel-" + t); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }', 'drama'); dp.wait_for_timeout(200)
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_drama_ko.png'))
        dr = dp.evaluate('''() => ({ n: window.MalPopEN.dramaData().items.length, cats: window.MalPopEN.dramaData().categories.length,
            cards: document.querySelectorAll('.dr-card').length, locked: document.querySelectorAll('.dr-card.is-locked').length,
            sample: document.querySelectorAll('.dr-card .sample-badge').length,
            count: document.getElementById('drCount').textContent, hint: document.getElementById('drHint').textContent,
            pills: [...document.querySelectorAll('#drPills .pill')].map(x => x.textContent.trim()),
            first: document.querySelector('.dr-card .dr-en').textContent,
            mean: document.querySelector('.dr-card .dr-mean p').textContent, sit: document.querySelector('.dr-card .tip-box p').textContent,
            hf: !!document.getElementById('drHandsfree') })''' )
        check('Live 🎬 US Drama & Sitcom 600 (6 genres × 100) · 7 pills · 12 cards · 5 SAMPLE + 7 PRO locked · 30 SAMPLE / 570 PRO · count 600문장 · 🎧 button',
              dr['n'] == 600 and dr['cats'] == 6 and dr['cards'] == 12 and dr['locked'] == 7 and dr['sample'] == 5 and len(dr['pills']) == 7
              and '600' in dr['count'] and '30 SAMPLE' in dr['hint'] and '570 PRO' in dr['hint'] and dr['hf']
              and dr['first'].startswith('Okay, whose turn is it'), (dr['n'], dr['cats'], dr['cards'], dr['locked'], dr['sample'], dr['count'], dr['hint']))
        check('Live 🎬 ko UI: #001 meaning + situation tip are Korean (10-language localized) · English line kept notranslate',
              any('\uac00' <= ch <= '\ud7a3' for ch in dr['mean']) and any('\uac00' <= ch <= '\ud7a3' for ch in dr['sit']),
              (dr['mean'][:30], dr['sit'][:30]))
        dp.locator('#drPills .pill[data-dr-cat="investigation"]').click(); dp.wait_for_timeout(350)
        dr_i = dp.evaluate('''() => ({ count: document.getElementById('drCount').textContent, cards: document.querySelectorAll('.dr-card').length,
            sample: document.querySelectorAll('.dr-card .sample-badge').length, first: document.querySelector('.dr-card .dr-en').textContent })''')
        check('Live 🎬 genre pill (🕵️ investigation) → 100 lines · 12 cards · 5 SAMPLE · first “Where were you between nine and midnight on Tuesday?”',
              '100' in dr_i['count'] and dr_i['cards'] == 12 and dr_i['sample'] == 5 and dr_i['first'].startswith('Where were you between nine'),
              dr_i)
        dp.locator('#drPills .pill[data-dr-cat="all"]').click(); dp.wait_for_timeout(300)
        dp.locator('.lang-btn[data-lang="ja"]').click(); dp.wait_for_timeout(350)
        ja_dr = dp.evaluate('''() => { const c = document.querySelector('.dr-card[data-id="dr-001"]'); const it = window.MalPopEN.dramaData().items[0];
            return c ? { lbl: c.querySelector('.dr-mean .dr-lbl').textContent.trim(), mean: c.querySelector('.dr-mean p').textContent.trim(),
                sit: c.querySelector('.tip-box p').textContent.trim(), en: it.meaning, tab: document.getElementById('tab-drama').textContent.trim() } : null; }''')
        ja_ok = bool(ja_dr) and '意味' in ja_dr['lbl'] and 'ドラマ' in ja_dr['tab'] and ja_dr['mean'] != ja_dr['en'] \
            and any('\u3040' <= ch <= '\u30ff' or '\u4e00' <= ch <= '\u9fff' for ch in ja_dr['mean']) \
            and any('\u3040' <= ch <= '\u30ff' or '\u4e00' <= ch <= '\u9fff' for ch in ja_dr['sit'])
        check('🇯🇵 Live ja UI · 🎬 Drama tab: 「意味」 label + Japanese meaning & situation tip (not English) · tab 「🎬 ドラマ (600)」: ' + (ja_dr['mean'][:36] if ja_dr else ''), ja_ok, ja_dr)
        dp.evaluate('(t) => { const el = document.getElementById("panel-" + t); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }', 'drama'); dp.wait_for_timeout(200)
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_drama_ja.png'))
        dp.locator('.lang-btn[data-lang="ko"]').click(); dp.wait_for_timeout(250)

        dp.locator('.mode-tab[data-tab="vibe"]').click(); dp.wait_for_timeout(300)
        vb = dp.evaluate('''() => ({ title: document.getElementById('vibeTitleEl').textContent, cards: document.querySelectorAll('.vb-card').length })''')
        check('Live 🌡️ Vibe Slider 100 sets (vibeTitle 100) · 10 cards page 1 (VB_PAGE)', '100' in vb['title'] and vb['cards'] == 10, vb)

        dp.locator('.mode-tab[data-tab="regional"]').click(); dp.wait_for_timeout(400)
        rg = dp.evaluate('''() => ({ n: window.MalPopEN.regionalData().items.length, pills: [...document.querySelectorAll('#dialPills .pill')].map(x => x.textContent.trim()) })''')
        check('Live 🌍 US vs UK & Regional 400 · 6 pills (UK 90 · AUS 80 · South 85 · NYC 85 · London 60)', rg['n'] == 400 and len(rg['pills']) == 6 and rg['pills'][-1].strip().endswith('60'), rg['pills'])

        # Global search now sees all 7,945
        dp.locator('#gSearchBtn').click(); dp.wait_for_timeout(700)
        gs = dp.evaluate('''() => ({ n: window.MalPopEN.gsIndex().length, byKey: (() => { const o = {}; window.MalPopEN.gsIndex().forEach(x => { o[x.key] = (o[x.key] || 0) + 1; }); return o; })() })''')
        check('Live 🔍 Global Search index = 10,660 (pron 45 · vocab 4,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 1,000 · regional 400 · textbook 300 · business 200 · humor 300 · literal 200 · connectors 315 · drama 600)',
              gs['n'] == 10660 and gs['byKey'] == {'pron': 45, 'vocab': 4000, 'vibe': 100, 'rizz': 200, 'patterns': 3000, 'survival': 1000, 'regional': 400, 'textbook': 300, 'business': 200, 'humor': 300, 'literal': 200, 'connectors': 315, 'drama': 600}, (gs['n'], gs['byKey']))
        dp.locator('#gSearchInput').fill('alibi'); dp.wait_for_timeout(400)
        gs_dr = dp.evaluate('''() => ({ groups: [...document.querySelectorAll('.gs-group')].map(g => g.getAttribute('data-gs-group')), badge: (document.querySelector('.gs-group[data-gs-group="drama"] .gs-badge') || {}).textContent || '', hits: document.querySelectorAll('.gs-group[data-gs-group="drama"] .gs-item').length, meta: document.getElementById('gsMeta').textContent })''')
        check('Live 🔍 “alibi” → drama group hit in global search with localized badge (' + gs_dr['badge'] + ')', 'drama' in gs_dr['groups'] and gs_dr['hits'] >= 1 and '미드' in gs_dr['badge'] and '일치' in gs_dr['meta'], gs_dr)
        dp.locator('#gSearchInput').fill('however'); dp.wait_for_timeout(400)
        gs2 = dp.evaluate('''() => ({ groups: [...document.querySelectorAll('.gs-group')].map(g => g.getAttribute('data-gs-group')), meta: document.getElementById('gsMeta').textContent })''')
        check('Live 🔍 “however” → connectors group hit in global search', 'connectors' in gs2['groups'] and '일치' in gs2['meta'], gs2)
        dp.locator('#gSearchInput').fill('hyaluronic acid'); dp.wait_for_timeout(400)
        gs3 = dp.evaluate('''() => ({ groups: [...document.querySelectorAll('.gs-group')].map(g => g.getAttribute('data-gs-group')), meta: document.getElementById('gsMeta').textContent })''')
        check('Live 🔍 “hyaluronic acid” → new v2.1 vocab pack 2 (beauty) hit in global search', 'vocab' in gs3['groups'] and '일치' in gs3['meta'], gs3)

        # Survival: Klook + emergency bar
        dp.locator('#gSearchClose').click(); dp.wait_for_timeout(200)
        dp.locator('.mode-tab[data-tab="survival"]').click(); dp.wait_for_timeout(400)
        surv = dp.evaluate('''() => { const a = document.getElementById('klookBtn'); return {
            klook: !!a, href: a && a.getAttribute('href'), rel: a && a.getAttribute('rel'), aff: a && a.getAttribute('data-affiliate'), target: a && a.getAttribute('target'),
            ktxt: a && a.textContent.trim(), ktitle: (document.getElementById('klookTitle') || {}).textContent || '', note: (document.getElementById('survAffNote') || {}).textContent || '',
            emg: [...document.querySelectorAll('#emgBar a.emg-btn')].map(x => x.getAttribute('href')),
            count: document.getElementById('survCount').textContent, hf: !!document.getElementById('survHandsfree'),
            krwook: document.body.innerText.includes('크룩') }; }''')
        check('Live Survival: 🎟️ Klook link https://saleinfo.co.kr/rO5HgH (sponsored · noopener noreferrer · data-affiliate=klook · _blank) + affiliate notice',
              surv['klook'] and surv['href'] == 'https://saleinfo.co.kr/rO5HgH' and all(x in (surv['rel'] or '') for x in ['noopener', 'noreferrer', 'sponsored'])
              and surv['aff'] == 'klook' and surv['target'] == '_blank' and '↗' in surv['ktxt'] and '제휴' in surv['note'], {k: surv[k] for k in ['href', 'rel', 'aff', 'ktxt', 'note']})
        check('Live Survival: Korean label reads 클룩(Klook) — no “크룩” typo · 🚨 tel:911 · 999 · 112 · count 1,000 · 🎧 button',
              '클룩(Klook)' in surv['ktitle'] and not surv['krwook'] and surv['emg'] == ['tel:911', 'tel:999', 'tel:112'] and '1,000' in surv['count'] and surv['hf'],
              (surv['ktitle'], surv['emg'], surv['count']))
        dp.evaluate('(t) => { const el = document.getElementById("panel-" + t); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }', 'survival'); dp.wait_for_timeout(200)
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_survival.png'))

        # Vocab + hands-free trial → Pro + mic
        dp.locator('.mode-tab[data-tab="vocab"]').click(); dp.wait_for_timeout(400)
        dp.evaluate('(t) => { const el = document.getElementById("panel-" + t); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }', 'vocab'); dp.wait_for_timeout(150)
        voc = dp.evaluate('''() => ({ count: document.getElementById('vocCount').textContent, pills: document.querySelectorAll('#vocPills .pill').length,
            cards: document.querySelectorAll('#vocList .voc-card').length, hint: document.getElementById('vocHint').textContent, hf: !!document.getElementById('vocHandsfree') })''')
        check('Live Vocab tab: 4,000 words · 22 pills (20 cats + All + Saved) · 100 SAMPLE / 3,900 PRO · 🎧 button', '4,000' in voc['count'] and voc['pills'] == 22 and voc['cards'] == 12 and '100 SAMPLE' in voc['hint'] and '3,900 PRO' in voc['hint'] and voc['hf'], voc)
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_vocab.png'))
        dp.locator('#vocHandsfree').click(); dp.wait_for_timeout(300)
        hf1 = dp.evaluate('() => ({ st: window.MalPopEN.handsfreeState(), bar: !document.getElementById("hfBar").hidden, meta: document.getElementById("hfMeta").textContent })')
        for _ in range(3):
            dp.evaluate('() => window.MalPopEN.handsfreeSkip()'); dp.wait_for_timeout(150)
        hf2 = dp.evaluate('() => ({ st: window.MalPopEN.handsfreeState(), modal: !document.getElementById("proModal").hidden, note: document.getElementById("proNote").textContent })')
        check('Live 🎧 hands-free: non-Pro trial starts (bar visible) → 3-item taste ends → Pro modal (proNoteHandsfree)',
              hf1['st']['active'] and hf1['st']['trial'] and hf1['bar'] and (not hf2['st']['active']) and hf2['modal'] and '핸즈프리' in hf2['note'], (hf1['meta'], hf2['st'], hf2['note'][:30]))
        dp.locator('#proCloseBtn').click(); dp.wait_for_timeout(150)
        dp.locator('#gSearchBtn').click(); dp.wait_for_timeout(300)
        mic = dp.evaluate('''() => { const b = document.getElementById('micBtn'); return { seen: !!b && b.offsetParent !== null, lock: !document.getElementById('micLock').hidden, aria: b && b.getAttribute('aria-label'), loc: window.MalPopEN.micLocales }; }''')
        check('Live 🎙️ mic button in global search: visible · 👑 badge for non-Pro · 10-locale map (ko-KR … pt-BR)',
              mic['seen'] and mic['lock'] and '마이크' in mic['aria'] and mic['loc']['ko'] == 'ko-KR' and mic['loc']['pt'] == 'pt-BR' and len(mic['loc']) == 10, mic)
        dp.locator('#micBtn').click(); dp.wait_for_timeout(250)
        mic_pro = dp.evaluate('() => ({ modal: !document.getElementById("proModal").hidden, note: document.getElementById("proNote").textContent })')
        check('Live 🎙️ non-Pro tap → Pro modal with proNoteMic', mic_pro['modal'] and '마이크' in mic_pro['note'], mic_pro['note'][:40])
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_mic_pro.png'))
        dp.locator('#proCloseBtn').click(); dp.locator('#gSearchClose').click(); dp.wait_for_timeout(150)

        # Rizz 200 live
        dp.locator('.mode-tab[data-tab="vibe"]').click(); dp.wait_for_timeout(250)
        dp.locator('#vibeSegRizz').click(); dp.wait_for_timeout(300)
        rz = dp.evaluate('''() => ({ pills: [...document.querySelectorAll('#rizzPills .pill')].map(x => x.textContent.trim()), cards: document.querySelectorAll('#rizzList .rz-card').length })''')
        check('Live 💘 Love & Rizz: 5 vibes × 40 = 200 (7 pills) · 12 cards page 1', len(rz['pills']) == 7 and '200' in rz['pills'][0] and rz['cards'] == 12, rz['pills'])
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_rizz.png'))
        dp.locator('#vibeSegSlider').click(); dp.wait_for_timeout(150)

        # Mobile 390×844
        mctx = br.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='ko-KR', color_scheme='light')
        mp = mctx.new_page()
        mp.on('console', lambda m: console_errors.append('M:' + m.text) if m.type == 'error' else None)
        mp.on('pageerror', lambda e: page_errors.append('M:' + str(e)))
        mp.on('requestfailed', lambda r: failed.append(r.url))
        mp.goto(base + q, wait_until='load'); mp.wait_for_selector('.pr-tile')
        mp.wait_for_function('() => window.MalPopEN.vocabReady()', timeout=20000)
        mp.screenshot(path=os.path.join(sdir, 'l_mobile_hero.png'))
        mp.locator('.mode-tab[data-tab="connectors"]').click(); mp.wait_for_timeout(700)
        mp.evaluate('() => { const el = document.getElementById("panel-connectors"); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }'); mp.wait_for_timeout(200)
        mp.screenshot(path=os.path.join(sdir, 'l_mobile_connectors.png'))
        m_conn = mp.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, cards: document.querySelectorAll('.gw-card').length, guide: document.querySelectorAll('#connGuide li').length })''')
        mp.locator('.mode-tab[data-tab="business"]').click(); mp.wait_for_timeout(600)
        mp.evaluate('() => { const el = document.getElementById("panel-business"); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }'); mp.wait_for_timeout(200)
        mp.screenshot(path=os.path.join(sdir, 'l_mobile_business.png'))
        m_biz = mp.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, cards: document.querySelectorAll('.bz-card').length })''')
        check('Live Mobile 390×844: Glue Words + Business tabs render with no horizontal overflow (guide 5 · 12 cards each)',
              m_conn['sw'] <= m_conn['iw'] + 1 and m_conn['cards'] == 12 and m_conn['guide'] == 5 and m_biz['sw'] <= m_biz['iw'] + 1 and m_biz['cards'] == 12, (m_conn, m_biz))
        mp.locator('.mode-tab[data-tab="drama"]').click(); mp.wait_for_timeout(900)
        mp.evaluate('() => { const el = document.getElementById("drBanner"); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }'); mp.wait_for_timeout(200)
        mp.screenshot(path=os.path.join(sdir, 'l_mobile_drama_ko.png'))
        mp.locator('.lang-btn[data-lang="ja"]').click(); mp.wait_for_timeout(350)
        mp.evaluate('() => { const el = document.getElementById("drBanner"); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }'); mp.wait_for_timeout(200)
        mp.screenshot(path=os.path.join(sdir, 'l_mobile_drama_ja.png'))
        m_dr = mp.evaluate('''() => { const t = [...document.querySelectorAll('.mode-tab')].map(b => { const r = b.getBoundingClientRect(); const one = document.querySelector('.mode-tab[data-tab="pron"]').getBoundingClientRect().width; return { t: b.getAttribute('data-tab'), y: Math.round(r.y), span: Math.round(r.width / one) }; }); const rows = {}; t.forEach(o => { (rows[o.y] = rows[o.y] || []).push(o.t + ':' + o.span); }); return { sw: document.documentElement.scrollWidth, iw: window.innerWidth, cards: document.querySelectorAll('.dr-card').length, rows: Object.keys(rows).sort((a, b) => a - b).map(k => rows[k]) }; }''')
        check('Live Mobile 390×844: 🎬 Drama tab renders 12 cards, no horizontal overflow · 13-tab grid symmetric (4+4+3+2 · connectors span 2 · drama 2 + quiz 2)',
              m_dr['sw'] <= m_dr['iw'] + 1 and m_dr['cards'] == 12 and len(m_dr['rows']) == 4 and m_dr['rows'][2][-1] == 'connectors:2' and m_dr['rows'][3] == ['drama:2', 'quiz:2'], m_dr)
        mp.locator('.lang-btn[data-lang="ko"]').click(); mp.wait_for_timeout(250)
        mp.locator('.mode-tab[data-tab="survival"]').click(); mp.wait_for_timeout(350)
        m_surv = mp.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, klook: !!document.getElementById('klookBtn'), hfbar: document.getElementById('hfBar').hidden })''')
        check('Live Mobile 390×844: Survival · no horizontal overflow · Klook card renders · mini player hidden by default', m_surv['sw'] <= m_surv['iw'] + 1 and m_surv['klook'] and m_surv['hfbar'], m_surv)
        mp.evaluate('() => window.scrollTo(0, 0)'); mp.wait_for_timeout(150)
        mp.screenshot(path=os.path.join(sdir, 'l_mobile_survival.png'))
        mp.locator('.mode-tab[data-tab="vibe"]').click(); mp.wait_for_timeout(200)
        mp.locator('#vibeSegRizz').click(); mp.wait_for_timeout(250)
        mp.screenshot(path=os.path.join(sdir, 'l_mobile_rizz.png'))

        check('Live zero console errors', len(console_errors) == 0, console_errors[:3])
        check('Live zero uncaught page errors', len(page_errors) == 0, page_errors[:3])
        check('Live zero failed network requests', len(failed) == 0, failed[:3])
        br.close()

    # ── stitched live evidence ──
    try:
        from PIL import Image, ImageDraw, ImageFont
        _f = ImageFont.truetype('/workspace/tmp/kr_book_zh_2027/build/assets/fonts/NotoSansKR-700.ttf', 16)
        _ft = ImageFont.truetype('/workspace/tmp/kr_book_zh_2027/build/assets/fonts/NotoSansKR-700.ttf', 19)
        W = 2000; pad = 20; gap = 14
        cw = (W - pad * 2 - gap) // 2; ch = int(cw * 900 / 1280)
        mw = 300; mh = int(mw * 844 / 390)
        desk = [('l_desktop_drama_ko', 'LIVE · 🇰🇷 ko UI · 🎬 US Drama & Sitcom 600 (6 genres × 100 · 30 SAMPLE / 570 PRO · 10,660 search)'),
                ('l_desktop_drama_ja', 'LIVE · 🇯🇵 ja UI · 🎬 Drama 600 — meaning + situation tip in Japanese'),
                ('l_desktop_glue_ja', 'LIVE · ja UI · Glue Words 315 — easy meaning in Japanese (not English)'),
                ('l_desktop_patterns', 'LIVE · Core Patterns 3,000 (3 × 1,000 · +1,800 lazy chunk)'),
                ('l_desktop_business', 'LIVE · Business English 200 (5 categories × 40 · localized tips)'),
                ('l_desktop_humor', 'LIVE · Humor & Hidden Meaning 300 (surface vs real + nunchi)'),
                ('l_desktop_literal', 'LIVE · Literal vs Natural 200 (literal → natural + why)'),
                ('l_desktop_connectors', 'LIVE · Glue Words 315 (+215 · easy meaning in 10 UI languages)'),
                ('l_desktop_survival', 'LIVE · Survival 1,000 + Klook (클룩) + 911 · 999 · 112'),
                ('l_desktop_vocab', 'LIVE · Vocab 4,000 (20 × 200 · +pack2 lazy) + hands-free')]
        desk = desk[:10]
        rows_top = (len(desk) + 1) // 2
        block_top = 86 + rows_top * (ch + 34)
        m_gap = (W - pad * 2 - mw * 3) // 2
        H = block_top + mh + 70 + pad
        canvas = Image.new('RGB', (W, H), (251, 245, 234))
        dr = ImageDraw.Draw(canvas)
        dr.rectangle([0, 0, W, 10], fill=(255, 94, 26))
        dr.text((pad, 24), 'MalPop English v2.2 · 10,660 SEARCH · US Drama 600 — LIVE https://en.malpop.com/ · ' + stamp + ' (desktop 1280×900 + mobile 390×844)', fill=(21, 36, 63), font=_ft)
        for i, (k, cap) in enumerate(desk):
            x = pad + (i % 2) * (cw + gap); y = 86 + (i // 2) * (ch + 34)
            im = Image.open(os.path.join(sdir, k + '.png')).convert('RGB').resize((cw, ch), Image.LANCZOS)
            canvas.paste(im, (x, y)); dr.text((x + 4, y - 21), cap, fill=(120, 80, 60), font=_f)
        mob = [('l_mobile_drama_ko', 'Mobile 390 · LIVE 🇰🇷 ko · US Drama 600'), ('l_mobile_drama_ja', 'Mobile · LIVE 🇯🇵 ja · Drama 600'), ('l_mobile_connectors', 'Mobile · LIVE Glue Words 315')]
        for i, (k, cap) in enumerate(mob):
            x = pad + i * (mw + m_gap); y = block_top
            im = Image.open(os.path.join(sdir, k + '.png')).convert('RGB').resize((mw, mh), Image.LANCZOS)
            canvas.paste(im, (x, y)); dr.text((x + 4, y - 21), cap, fill=(120, 80, 60), font=_f)
        canvas.save(LIVE_SHOT, optimize=True)
        print('live evidence written:', LIVE_SHOT, canvas.size)
    except Exception as e:
        print('stitch skipped:', e)

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    print(f'\n=== LIVE SUMMARY: {passed}/{total} checks passed ===')
    with open(args.report, 'w', encoding='utf-8') as f:
        f.write(f'MalPop English v2.2 LIVE QA (en.malpop.com · 10,660 search · US Drama 600) — {passed}/{total} PASS · {stamp}\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)

if __name__ == '__main__':
    main()
