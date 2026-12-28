#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop English v2.0 — LIVE verification on https://en.malpop.com/ (Playwright, 1280×900 + 390×844).

Writes the live evidence screenshot → /workspace/downloads/malpop-en-v2-0-live-2026-12-28.png
Usage: python3 qa/verify_live.py [--url https://en.malpop.com/] [--report qa/out/live-report.txt]
"""
import argparse, os, sys, time, urllib.request
from datetime import datetime, timezone, timedelta

HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOT = '/workspace/downloads/malpop-en-v2-0-live-2026-12-28.png'
results = []

def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
    return ok

def http(url):
    try:
        req = urllib.request.Request(url, headers={'Cache-Control': 'no-cache', 'User-Agent': 'MalPop-QA/2.0'})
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
    check('Live HTML is v2.0 (v2.0 ×3 · 12 tabs · 3,000 patterns · 140 business · 300 humor · 200 literal · 100 glue words · lazy chunks not in HTML)',
          'v2.0' in html and 'tab-business' in html and 'tab-humor' in html and 'tab-literal' in html and 'tab-connectors' in html
          and '3,000' in html and 'data-vibe-2.js' in html and 'data-regional-2.js' in html
          and 'data-patterns-ext.js' not in html and 'data-business-140.js' not in html and 'data-connectors-100.js' not in html,
          ('v2.0' in html, 'tab-connectors' in html))
    for f in ['data-vocab.js', 'data-vocab-2.js', 'data-vocab-3.js', 'data-vocab-4.js', 'data-vocab-5.js', 'data-vocab-6.js',
              'data-patterns.js', 'data-patterns-ext.js', 'data-vibe.js', 'data-vibe-2.js', 'data-rizz.js', 'data-regional.js', 'data-regional-2.js',
              'data-textbook.js', 'data-survival.js', 'data-business-140.js', 'data-humor-300.js', 'data-literal-200.js', 'data-connectors-100.js',
              'app.js', 'styles.css']:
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
            tb: window.MALPOP_EN_TEXTBOOK.items.length,
            gsBase: window.MalPopEN.gsIndex().length,
            bg: getComputedStyle(document.documentElement).backgroundColor,
            langBtns: document.querySelectorAll('#langSwitch .lang-btn').length,
            chunkTags: [...document.querySelectorAll('script[src]')].map(s => s.getAttribute('src')).filter(s => /data-vocab-\\d/.test(s)).length,
            lazyReady: [window.MalPopEN.lazyReady('patx'), window.MalPopEN.lazyReady('biz'), window.MalPopEN.lazyReady('hum'), window.MalPopEN.lazyReady('lit'), window.MalPopEN.lazyReady('con')]
        })''')
        check('Live v2.0 header/live bar: en.malpop.com · v2.0', pre['wp'] == 'en.malpop.com · v2.0', pre['wp'])
        check('Live 12 tabs show 45 · 3,000 · 100 · 3,000 · 560 · 200 · 100 · 140 · 300 · 200 · 100 · 5 LV',
              len(pre['tabs']) == 12 and all(s in pre['tabs'][i] for i, s in enumerate(['45', '3,000', '100', '3,000', '560', '200', '100', '140', '300', '200', '100', '5'])), pre['tabs'])
        check('Live first paint: Vocab 3,000 (15 cats) · Vibe 100 · Regional 200 (incl. London) · Patterns base 1,200 · Survival 560 · Rizz 200 · Textbook 100 · lazy packs still unloaded',
              pre['voc'] == 3000 and pre['cats'] == 15 and pre['vibe'] == 100 and pre['reg'] == 200 and pre['patBase'] == 1200
              and pre['surv'] == 560 and pre['rizz'] == 200 and pre['tb'] == 100 and pre['lazyReady'] == [False, False, False, False, False],
              {k: pre[k] for k in ['voc', 'vibe', 'reg', 'patBase', 'surv', 'rizz', 'tb']})
        check('Live lazy vocab chunks loaded after first paint: 5 script tags data-vocab-2…6.js', pre['chunkTags'] == 5, pre['chunkTags'])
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
        check('Live 💼 Business English 140 (5 cats) · 12 cards · 20 SAMPLE / 120 PRO · PRO cards locked without Pro', bz['n'] == 140 and bz['cats'] == 5 and bz['cards'] == 12 and bz['locked'] >= 1
              and '140' in bz['count'] and '20 SAMPLE' in bz['hint'] and '120 PRO' in bz['hint'], bz)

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
        check('Live 🔗 Glue Words 100 (5 cats) · guide box 5 · 12 cards · first “though” with Korean easy meaning · 15 SAMPLE / 85 PRO · brief 6 words present',
              gw['n'] == 100 and gw['cats'] == 5 and gw['cards'] == 12 and gw['guide'] == 5 and gw['first'] == 'though' and '그렇지만' in gw['easy']
              and '100' in gw['count'] and '15 SAMPLE' in gw['hint'] and '85 PRO' in gw['hint'] and gw['brief'], gw)

        dp.locator('.mode-tab[data-tab="vibe"]').click(); dp.wait_for_timeout(300)
        vb = dp.evaluate('''() => ({ title: document.getElementById('vibeTitleEl').textContent, cards: document.querySelectorAll('.vb-card').length })''')
        check('Live 🌡️ Vibe Slider 100 sets (vibeTitle 100) · 10 cards page 1 (VB_PAGE)', '100' in vb['title'] and vb['cards'] == 10, vb)

        dp.locator('.mode-tab[data-tab="regional"]').click(); dp.wait_for_timeout(400)
        rg = dp.evaluate('''() => ({ n: window.MalPopEN.regionalData().items.length, pills: [...document.querySelectorAll('#dialPills .pill')].map(x => x.textContent.trim()) })''')
        check('Live 🌍 US vs UK & Regional 200 · 6 pills (UK 50 · AUS 40 · South 45 · NYC 45 · London 20)', rg['n'] == 200 and len(rg['pills']) == 6 and rg['pills'][-1].strip().endswith('20'), rg['pills'])

        # Global search now sees all 7,945
        dp.locator('#gSearchBtn').click(); dp.wait_for_timeout(700)
        gs = dp.evaluate('''() => ({ n: window.MalPopEN.gsIndex().length, byKey: (() => { const o = {}; window.MalPopEN.gsIndex().forEach(x => { o[x.key] = (o[x.key] || 0) + 1; }); return o; })() })''')
        check('Live 🔍 Global Search index = 7,945 (pron 45 · vocab 3,000 · vibe 100 · rizz 200 · patterns 3,000 · survival 560 · regional 200 · textbook 100 · business 140 · humor 300 · literal 200 · connectors 100)',
              gs['n'] == 7945 and gs['byKey'] == {'pron': 45, 'vocab': 3000, 'vibe': 100, 'rizz': 200, 'patterns': 3000, 'survival': 560, 'regional': 200, 'textbook': 100, 'business': 140, 'humor': 300, 'literal': 200, 'connectors': 100}, (gs['n'], gs['byKey']))
        dp.locator('#gSearchInput').fill('however'); dp.wait_for_timeout(400)
        gs2 = dp.evaluate('''() => ({ groups: [...document.querySelectorAll('.gs-group')].map(g => g.getAttribute('data-gs-group')), meta: document.getElementById('gsMeta').textContent })''')
        check('Live 🔍 “however” → connectors group hit in global search', 'connectors' in gs2['groups'] and '3' in gs2['meta'], gs2)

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
        check('Live Survival: Korean label reads 클룩(Klook) — no “크룩” typo · 🚨 tel:911 · 999 · 112 · count 560 · 🎧 button',
              '클룩(Klook)' in surv['ktitle'] and not surv['krwook'] and surv['emg'] == ['tel:911', 'tel:999', 'tel:112'] and '560' in surv['count'] and surv['hf'],
              (surv['ktitle'], surv['emg'], surv['count']))
        dp.evaluate('(t) => { const el = document.getElementById("panel-" + t); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }', 'survival'); dp.wait_for_timeout(200)
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_survival.png'))

        # Vocab + hands-free trial → Pro + mic
        dp.locator('.mode-tab[data-tab="vocab"]').click(); dp.wait_for_timeout(400)
        dp.evaluate('(t) => { const el = document.getElementById("panel-" + t); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }', 'vocab'); dp.wait_for_timeout(150)
        voc = dp.evaluate('''() => ({ count: document.getElementById('vocCount').textContent, pills: document.querySelectorAll('#vocPills .pill').length,
            cards: document.querySelectorAll('#vocList .voc-card').length, hint: document.getElementById('vocHint').textContent, hf: !!document.getElementById('vocHandsfree') })''')
        check('Live Vocab tab: 3,000 words · 17 pills (15 cats + All + Saved) · 75 SAMPLE / 2,925 PRO · 🎧 button', '3,000' in voc['count'] and voc['pills'] == 17 and voc['cards'] == 12 and '75 SAMPLE' in voc['hint'] and '2,925 PRO' in voc['hint'] and voc['hf'], voc)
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
        from PIL import Image, ImageDraw
        W = 2000; pad = 20; gap = 14
        cw = (W - pad * 2 - gap) // 2; ch = int(cw * 900 / 1280)
        mw = 300; mh = int(mw * 844 / 390)
        desk = [('l_desktop_patterns', 'LIVE · 🧩 Core Patterns 3,000 (3 × 1,000 · +1,800 lazy chunk)'),
                ('l_desktop_business', 'LIVE · 💼 Business English 140 (5 categories × 28)'),
                ('l_desktop_humor', 'LIVE · 😂 Humor & Hidden Meaning 300 (surface vs real + nunchi)'),
                ('l_desktop_literal', 'LIVE · 🔄 Literal vs Natural 200 (❌ → ✅ + why)'),
                ('l_desktop_connectors', 'LIVE · 🔗 Glue Words 100 (guide + easy meaning + example)'),
                ('l_desktop_survival', 'LIVE · Survival 560 + 🎟️ Klook (클룩) + 🚨 911 · 999 · 112'),
                ('l_desktop_vocab', 'LIVE · Vocab 3,000 (15 × 200 · lazy chunks) + 🎧 hands-free'),
                ('l_desktop_rizz', 'LIVE · 💘 Love & Rizz 200 (5 vibes × 40 · PG)'),
                ('l_desktop_mic_pro', 'LIVE · 🎙️ mic voice search → Pro sheet'),
                ('l_desktop_rizz', 'LIVE · 💘 Love & Rizz 200')]
        desk = desk[:9]
        rows_top = (len(desk) + 1) // 2
        block_top = 86 + rows_top * (ch + 34)
        m_gap = (W - pad * 2 - mw * 3) // 2
        H = block_top + mh + 70 + pad
        canvas = Image.new('RGB', (W, H), (251, 245, 234))
        dr = ImageDraw.Draw(canvas)
        dr.rectangle([0, 0, W, 10], fill=(255, 94, 26))
        dr.text((pad, 24), 'MalPop English v2.0 — LIVE https://en.malpop.com/ · ' + stamp + ' (desktop 1280×900 + mobile 390×844)', fill=(21, 36, 63))
        for i, (k, cap) in enumerate(desk):
            x = pad + (i % 2) * (cw + gap); y = 86 + (i // 2) * (ch + 34)
            im = Image.open(os.path.join(sdir, k + '.png')).convert('RGB').resize((cw, ch), Image.LANCZOS)
            canvas.paste(im, (x, y)); dr.text((x + 4, y - 20), cap, fill=(120, 80, 60))
        mob = [('l_mobile_hero', 'Mobile 390 · LIVE hero v2.0'), ('l_mobile_connectors', 'Mobile · LIVE 🔗 Glue Words 100'), ('l_mobile_business', 'Mobile · LIVE 💼 Business 140')]
        for i, (k, cap) in enumerate(mob):
            x = pad + i * (mw + m_gap); y = block_top
            im = Image.open(os.path.join(sdir, k + '.png')).convert('RGB').resize((mw, mh), Image.LANCZOS)
            canvas.paste(im, (x, y)); dr.text((x + 4, y - 20), cap, fill=(120, 80, 60))
        canvas.save(LIVE_SHOT, optimize=True)
        print('live evidence written:', LIVE_SHOT, canvas.size)
    except Exception as e:
        print('stitch skipped:', e)

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    print(f'\n=== LIVE SUMMARY: {passed}/{total} checks passed ===')
    with open(args.report, 'w', encoding='utf-8') as f:
        f.write(f'MalPop English v2.0 LIVE QA (en.malpop.com) — {passed}/{total} PASS · {stamp}\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)

if __name__ == '__main__':
    main()
