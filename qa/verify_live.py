#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop English v1.1 — LIVE verification on https://en.malpop.com/ (Playwright, 1280×900 + 390×844).

Writes the live evidence screenshot → /workspace/downloads/malpop-en-v1-1-live-2026-12-28.png
Usage: python3 qa/verify_live.py [--url https://en.malpop.com/] [--report qa/out/live-report.txt]
"""
import argparse, os, sys, time, urllib.request
from datetime import datetime, timezone, timedelta

HERE = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOT = '/workspace/downloads/malpop-en-v1-1-live-2026-12-28.png'
results = []

def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
    return ok

def http(url):
    try:
        req = urllib.request.Request(url, headers={'Cache-Control': 'no-cache', 'User-Agent': 'MalPop-QA/1.1'})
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
    check('Live HTML is v1.1 (v1.1 ×5 · 3,000 words · data-vocab chunk loader)', 'v1.1' in html and '3,000' in html and '5,255' not in html and 'data-vocab-2.js' not in html and 'assets' in html)
    for f in ['data-vocab.js', 'data-vocab-2.js', 'data-vocab-3.js', 'data-vocab-4.js', 'data-vocab-5.js', 'data-vocab-6.js', 'data-patterns.js', 'data-survival.js', 'data-rizz.js', 'data-textbook.js', 'app.js', 'styles.css']:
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
        info = dp.evaluate('''() => ({
            title: document.title,
            wp: document.querySelector('.wp-txt').textContent.trim(),
            tabs: [...document.querySelectorAll('.mode-tab')].map(b => b.textContent.trim()),
            hero: document.getElementById('heroSub').textContent,
            voc: window.MALPOP_EN_VOCAB.items.length, cats: window.MALPOP_EN_VOCAB.categories.length,
            pat: window.MALPOP_EN_PATTERNS.items.length, patLv: window.MALPOP_EN_PATTERNS.levels.map(l => l.id + ':' + window.MALPOP_EN_PATTERNS.items.filter(x => x.level === l.id).length),
            surv: window.MALPOP_EN_SURVIVAL.items.length,
            rizz: window.MALPOP_EN_RIZZ.items.length, rizzG: window.MALPOP_EN_RIZZ.groups.map(g => g.id + ':' + window.MALPOP_EN_RIZZ.items.filter(x => x.group === g.id).length),
            tb: window.MALPOP_EN_TEXTBOOK.items.length,
            gs: window.MalPopEN.gsIndex().length,
            bg: getComputedStyle(document.documentElement).backgroundColor,
            langBtns: document.querySelectorAll('#langSwitch .lang-btn').length,
            chunkTags: [...document.querySelectorAll('script[src]')].map(s => s.getAttribute('src')).filter(s => /data-vocab-\\d/.test(s)).length,
        })''')
        check('Live v1.1 header/live bar: en.malpop.com · v1.1', info['wp'] == 'en.malpop.com · v1.1', info['wp'])
        check('Live tabs show 45 · 3,000 · 50 · 1,200 · 560 · 100 · 100 · 5 LV', all(s in info['tabs'][i] for i, s in enumerate(['45', '3,000', '50', '1,200', '560', '100', '100', '5'])), info['tabs'])
        check('Live data: Vocab 3,000 (15 cats) · Patterns 1,200 (400/400/400) · Survival 560 · Rizz 200 (5×40) · Textbook 100 · search index 5,255',
              info['voc'] == 3000 and info['cats'] == 15 and info['pat'] == 1200 and info['patLv'] == ['beginner:400', 'travel:400', 'polite:400']
              and info['surv'] == 560 and info['rizz'] == 200 and info['rizzG'] == ['cute:40', 'crush:40', 'flirt:40', 'confess:40', 'date:40']
              and info['tb'] == 100 and info['gs'] == 5255, {k: info[k] for k in ['voc', 'pat', 'surv', 'rizz', 'tb', 'gs']})
        check('Live lazy chunks loaded after first paint: 5 script tags data-vocab-2…6.js', info['chunkTags'] == 5, info['chunkTags'])
        check('Live cream theme #FBF5EA + 10 language buttons', info['bg'] == 'rgb(251, 245, 234)' and info['langBtns'] == 10, (info['bg'], info['langBtns']))

        # Survival: Klook + emergency bar + hands-free
        dp.locator('.mode-tab[data-tab="survival"]').click(); dp.wait_for_timeout(400)
        surv = dp.evaluate('''() => { const a = document.getElementById('klookBtn'); return {
            klook: !!a, href: a && a.getAttribute('href'), rel: a && a.getAttribute('rel'), aff: a && a.getAttribute('data-affiliate'), target: a && a.getAttribute('target'),
            ktxt: a && a.textContent.trim(), note: (document.getElementById('survAffNote') || {}).textContent || '',
            emg: [...document.querySelectorAll('#emgBar a.emg-btn')].map(x => x.getAttribute('href')),
            count: document.getElementById('survCount').textContent, hf: !!document.getElementById('survHandsfree'),
            pills: [...document.querySelectorAll('#survPills .pill')].map(x => x.textContent.trim()).slice(0, 3) }; }''')
        check('Live Survival: 🎟️ Klook link https://saleinfo.co.kr/rO5HgH (sponsored · noopener noreferrer · data-affiliate=klook · _blank) + affiliate notice',
              surv['klook'] and surv['href'] == 'https://saleinfo.co.kr/rO5HgH' and all(x in (surv['rel'] or '') for x in ['noopener', 'noreferrer', 'sponsored'])
              and surv['aff'] == 'klook' and surv['target'] == '_blank' and '↗' in surv['ktxt'] and '제휴' in surv['note'], {k: surv[k] for k in ['href', 'rel', 'aff', 'ktxt', 'note']})
        check('Live Survival: 🚨 tel:911 · 999 · 112 still intact + count 560 + 🎧 hands-free button', surv['emg'] == ['tel:911', 'tel:999', 'tel:112'] and '560' in surv['count'] and surv['hf'], (surv['emg'], surv['count']))
        dp.evaluate('() => window.scrollTo(0, 0)'); dp.wait_for_timeout(200)
        dp.screenshot(path=os.path.join(sdir, 'l_desktop_survival.png'))

        # Vocab + hands-free trial + mic
        dp.locator('.mode-tab[data-tab="vocab"]').click(); dp.wait_for_timeout(400)
        dp.evaluate('() => window.scrollTo(0, 0)'); dp.wait_for_timeout(150)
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
        mp.locator('.mode-tab[data-tab="survival"]').click(); mp.wait_for_timeout(350)
        m_surv = mp.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, klook: !!document.getElementById('klookBtn'), hfbar: document.getElementById('hfBar').hidden })''')
        check('Live Mobile 390×844: no horizontal overflow · Klook card renders · mini player hidden by default', m_surv['sw'] <= m_surv['iw'] + 1 and m_surv['klook'] and m_surv['hfbar'], m_surv)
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
        rows_top = 2
        block_top = 86 + rows_top * (ch + 34)
        m_gap = (W - pad * 2 - mw * 3) // 2
        H = block_top + mh + 70 + pad
        canvas = Image.new('RGB', (W, H), (251, 245, 234))
        dr = ImageDraw.Draw(canvas)
        dr.rectangle([0, 0, W, 10], fill=(255, 94, 26))
        dr.text((pad, 24), 'MalPop English v1.1 — LIVE https://en.malpop.com/ · ' + stamp + ' (desktop 1280×900 + mobile 390×844)', fill=(21, 36, 63))
        desk = [('l_desktop_survival', 'LIVE · Survival 560 + 🎟️ Klook partner banner + 🚨 911 · 999 · 112'),
                ('l_desktop_vocab', 'LIVE · Vocab 3,000 (15 × 200 · lazy chunks) + 🎧 hands-free button'),
                ('l_desktop_mic_pro', 'LIVE · 🎙️ mic voice search → Pro sheet (proNoteMic)'),
                ('l_desktop_rizz', 'LIVE · 💘 Love & Rizz 200 (5 vibes × 40 · PG)')]
        for i, (k, cap) in enumerate(desk):
            x = pad + (i % 2) * (cw + gap); y = 86 + (i // 2) * (ch + 34)
            im = Image.open(os.path.join(sdir, k + '.png')).convert('RGB').resize((cw, ch), Image.LANCZOS)
            canvas.paste(im, (x, y)); dr.text((x + 4, y - 20), cap, fill=(120, 80, 60))
        mob = [('l_mobile_hero', 'Mobile 390 · LIVE hero v1.1'), ('l_mobile_survival', 'Mobile · LIVE 🎟️ Klook banner'), ('l_mobile_rizz', 'Mobile · LIVE Love & Rizz 200')]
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
        f.write(f'MalPop English v1.1 LIVE QA (en.malpop.com) — {passed}/{total} PASS · {stamp}\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)

if __name__ == '__main__':
    main()
