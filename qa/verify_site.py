#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop English v2.2 — self-contained local QA (Playwright, mobile 390×844 + desktop 1280×900).

Covers
  • Data: Pronunciation 45 (5 groups) · Vocab 3,000 (15 × 200 · lazy chunks data-vocab-2…6.js) · Vibe 50 (10 × 5) · Love & Rizz 200 (5 × 40)
          Patterns 1,200 (400 · 400 · 400 · 2,400 examples) · Survival 560 (9 situations + 🎟️ Klook partner) · Regional 100 (UK 30 · AUS 20 · South 25 · NYC 25) · Textbook vs Real 100
          Global search index = 5,255 · auto-refresh fingerprint · 0 duplicates inside every dataset
  • v1.1: 🎙️ Pro mic voice search (10-locale SpeechRecognition → search box) · 🎧 hands-free audio loop (EN 1.0x → 0.8s → meaning → 0.8s → EN 0.8x, free 3-item taste → Pro / Pro unlimited, bottom mini player) · 🎟️ Klook affiliate banner (rel="sponsored", data-affiliate="klook", localized notice)
  • 10 learner UI languages (ko · ja · zh · es · vi · th · fr · de · id · pt): every language switches, 0 undefined, key parity, placeholders
  • 🔥 Daily 3-Min Quest + flame calendar (freeze 1/week) · 🔁 Review Notebook (SRS 1·3·7·14) · 🌡️ Vibe Lab Quiz · 🎮 5-level Survival Quiz
  • 🚨 Emergency numbers bar (tel:911 · tel:999 · tel:112) + 🖼️ 9:16 emergency wallpaper (canvas 1080×1920, preview + download + share)
  • Cream-only light theme even in prefers-color-scheme: dark · notranslate on every English tile · zero horizontal overflow · zero console/page errors · zero failed requests · zero broken images
  • Zero FREE / 무료 / gratis / 無料 / 免費 / 免费 / FREE claim text (10 languages × 8 tabs) · zero third-party brand names (Duolingo · Cake · HelloTalk…)
  • v2.2: 🎬 US Drama & Sitcom 600 (6 genres × 100 · 30 SAMPLE / 570 PRO · lazy data-drama-600.js · meaning + situation tip in 10 UI languages)
          · 13 tabs (symmetric 4+4+4+drama/quiz grid) · search 10,660 · ko & ja UI drama captures
  • Stitched evidence screenshot → downloads/malpop-en-v2-2-local-2026-12-28.png

Usage: python3 qa/verify_site.py [--no-preview] [--report qa/out/report.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time
from datetime import date, timedelta

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
PREVIEW = '/workspace/downloads/malpop-en-v2-2-local-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|無料|免費|免费')
BRANDS = re.compile(r'(?i)duolingo|hellotalk|lingodeer|teuida|babbel|rosetta\s*stone|memrise|cake\s*speak')
L10 = ['ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
    return ok

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)
    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True
    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port

DATA_JS = r'''() => {
  const L = ['ko','ja','zh','es','vi','th','fr','de','id','pt'];
  const PR = window.MALPOP_EN_PRON || { groups: [], items: [] };
  const V = window.MALPOP_EN_VOCAB || { categories: [], items: [] };
  const P = window.MalPopEN.patternsData();
  const S = window.MalPopEN.survival();
  const R = window.MalPopEN.regionalData();
  const T = window.MalPopEN.textbookData();
  const VB = window.MalPopEN.vibeData();
  const RZ = window.MALPOP_EN_RIZZ || { groups: [], items: [] };
  const BZ = window.MALPOP_EN_BUSINESS || { categories: [], items: [] };
  const HM = window.MALPOP_EN_HUMOR || { categories: [], items: [] };
  const LT = window.MALPOP_EN_LITERAL || { categories: [], items: [] };
  const GW = window.MalPopEN.connectorsData();
  const DR = window.MalPopEN.dramaData();
  const uniq = a => new Set(a).size;
  const has10 = (o, base) => !!o && L.every(l => o[base + '_' + l] && String(o[base + '_' + l]).trim());
  const per = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
  return {
    pr: { total: PR.items.length, groups: PR.groups.length, perGroup: per(PR.items, x => x.g),
          uniqId: uniq(PR.items.map(x => x.id)), uniqHead: uniq(PR.items.map(x => x.head)),
          ex2: PR.items.every(x => Array.isArray(x.ex) && x.ex.length === 2),
          groupL10: PR.groups.every(g => has10(g, 'name') && g.desc_en),
          fieldsOk: PR.items.every(x => x.head && x.ipa && x.say && x.tip && x.ex.every(e => e && e.trim())),
          hasLink: PR.items.filter(x => x.g === 'link').length },
    voc: { total: V.items.length, cats: V.categories.length, perCat: V.categories.map(c => V.items.filter(x => x.cat === c.id).length),
           sample: V.items.filter(x => x.tier === 'sample').length, pro: V.items.filter(x => x.tier === 'pro').length,
           uniqId: uniq(V.items.map(x => x.id)), uniqW: uniq(V.items.map(x => x.w)), uniqEx: uniq(V.items.map(x => x.ex)),
           m10: V.items.every(x => has10(x, 'm')), catL10: V.categories.every(c => has10(c, 'name') && c.desc_en),
           fieldsOk: V.items.every(x => x.w && x.pos && x.say && x.tip && x.ex),
           counts: V.counts || {}, chunks: V._chunks || 0, loadedChunks: V._loadedCount || 0,
           newCats: ['daily','biz','sns','beauty','medical'].map(c => V.items.filter(x => x.cat === c).length),
           newIpa: V.items.filter(x => ['daily','biz','sns','beauty','medical'].indexOf(x.cat) !== -1 && x.ipa && x.ipa.charAt(0) === '/').length },
    pat: { total: P.items.length, levels: P.levels.length, perLevel: P.levels.map(l => P.items.filter(x => x.level === l.id).length),
           sample: P.items.filter(x => x.tier === 'sample').length, pro: P.items.filter(x => x.tier === 'pro').length,
           uniqId: uniq(P.items.map(x => x.id)), uniqFormula: uniq(P.items.map(x => x.formula)),
           ex2: P.items.every(x => Array.isArray(x.ex) && x.ex.length === 2 && x.ex.every(e => e.h && e.n)),
           exCount: P.items.reduce((n, x) => n + x.ex.length, 0), uniqEx: uniq(P.items.flatMap(x => x.ex.map(e => e.h))),
           lvL10: P.levels.every(l => has10(l, 'name') && l.desc_en),
           fieldsOk: P.items.every(x => x.formula && x.slot && x.nuance) },
    surv: { total: S.items.length, cats: S.categories.length, perCat: per(S.items, x => x.cat),
            sample: S.items.filter(x => x.tier === 'sample').length, pro: S.items.filter(x => x.tier === 'pro').length,
            uniqId: uniq(S.items.map(x => x.id)), uniqEn: uniq(S.items.map(x => x.en)),
            catL10: S.categories.every(c => has10(c, 'name') && c.desc_en),
            fieldsOk: S.items.every(x => x.en && x.tip) },
    reg: { total: R.items.length, regions: R.regions.length, perRegion: per(R.items, x => x.region),
           sample: R.items.filter(x => x.tier === 'sample').length, pro: R.items.filter(x => x.tier === 'pro').length,
           uniqId: uniq(R.items.map(x => x.id)), uniqScene: uniq(R.items.map(x => x.scene)), uniqOther: uniq(R.items.map(x => x.other)),
           regL10: R.regions.every(r => has10(r, 'name') && r.flag && r.desc_en),
           fieldsOk: R.items.every(x => x.scene && x.us && x.other && x.note) },
    tb: { total: T.items.length, sample: T.items.filter(x => x.tier === 'sample').length, pro: T.items.filter(x => x.tier === 'pro').length,
          uniqId: uniq(T.items.map(x => x.id)), uniqReal: uniq(T.items.map(x => x.real)), uniqScene: uniq(T.items.map(x => x.scene)),
          fieldsOk: T.items.every(x => x.scene && x.textbook && x.real && x.note) },
    vb: { total: VB.items.length, cats: VB.categories.length, perCat: per(VB.items, x => x.cat),
          sample: VB.items.filter(x => x.tier === 'sample').length, pro: VB.items.filter(x => x.tier === 'pro').length,
          levels: VB.items.reduce((n, x) => n + x.levels.length, 0), uniqLevel: uniq(VB.items.flatMap(x => x.levels.map(l => l.t))),
          orderOk: VB.items.every(x => x.levels.map(l => l.lv).join(',') === 'casual,polite,formal' && x.levels.every(l => l.t && l.note)),
          uniqId: uniq(VB.items.map(x => x.id)), uniqScene: uniq(VB.items.map(x => x.scene)),
          catL10: VB.categories.every(c => has10(c, 'name')) },
    rz: { total: RZ.items.length, groups: RZ.groups.length, perGroup: RZ.groups.map(g => RZ.items.filter(x => x.group === g.id).length),
          sample: RZ.items.filter(x => x.tier === 'sample').length, pro: RZ.items.filter(x => x.tier === 'pro').length,
          uniqId: uniq(RZ.items.map(x => x.id)), uniqLine: uniq(RZ.items.map(x => x.line)),
          grpL10: RZ.groups.every(g => has10(g, 'name') && g.desc_en), fieldsOk: RZ.items.every(x => x.line && x.use) },
    bz: { total: BZ.items.length, cats: BZ.categories.length, perCat: BZ.categories.map(c => BZ.items.filter(x => x.cat === c.id).length),
          sample: BZ.items.filter(x => x.tier === 'sample').length, pro: BZ.items.filter(x => x.tier === 'pro').length,
          uniqId: uniq(BZ.items.map(x => x.id)), uniqEn: uniq(BZ.items.map(x => x.en)),
          catL10: BZ.categories.every(c => has10(c, 'name') && c.desc_en), fieldsOk: BZ.items.every(x => x.en && x.tip),
          tipAll10: BZ.items.every(x => L.every(l => x['tip_' + l] && String(x['tip_' + l]).trim())),
          tipJaDiff: BZ.items.every(x => x.tip_ja && x.tip_ja !== x.tip) },
    hm: { total: HM.items.length, cats: HM.categories.length, perCat: HM.categories.map(c => HM.items.filter(x => x.cat === c.id).length),
          sample: HM.items.filter(x => x.tier === 'sample').length, pro: HM.items.filter(x => x.tier === 'pro').length,
          uniqId: uniq(HM.items.map(x => x.id)), uniqEn: uniq(HM.items.map(x => x.en)),
          catL10: HM.categories.every(c => has10(c, 'name') && c.desc_en),
          fieldsOk: HM.items.every(x => x.en && x.literal && x.real && x.nunchi) },
    lt: { total: LT.items.length, cats: LT.categories.length, perCat: LT.categories.map(c => LT.items.filter(x => x.cat === c.id).length),
          sample: LT.items.filter(x => x.tier === 'sample').length, pro: LT.items.filter(x => x.tier === 'pro').length,
          uniqId: uniq(LT.items.map(x => x.id)), uniqWrong: uniq(LT.items.map(x => x.wrong)), diffOk: LT.items.every(x => x.wrong !== x.right),
          catL10: LT.categories.every(c => has10(c, 'name') && c.desc_en),
          fieldsOk: LT.items.every(x => x.wrong && x.right && x.meaning && x.why) },
    gw: { total: GW.items.length, cats: GW.categories.length, perCat: GW.categories.map(c => GW.items.filter(x => x.cat === c.id).length),
          sample: GW.items.filter(x => x.tier === 'sample').length, pro: GW.items.filter(x => x.tier === 'pro').length,
          uniqId: uniq(GW.items.map(x => x.id)), uniqEn: uniq(GW.items.map(x => x.en)), uniqEx: uniq(GW.items.map(x => x.ex)),
          catL10: GW.categories.every(c => has10(c, 'name') && !!c.guide_en),
          fieldsOk: GW.items.every(x => x.en && x.easy && x.ko && x.ex),
          easyAll10: GW.items.every(x => L.every(l => x['easy_' + l] && String(x['easy_' + l]).trim())),
          easyJaDiff: GW.items.every(x => x.easy_ja && x.easy_ja !== x.easy),
          briefWords: ['actually', 'though', 'however', 'by the way', 'kind of', 'anyway'].filter(w => GW.items.some(x => x.en === w)) },
    dr: { total: DR.items.length, cats: DR.categories.length, perCat: DR.categories.map(c => DR.items.filter(x => x.cat === c.id).length),
          sample: DR.items.filter(x => x.tier === 'sample').length, pro: DR.items.filter(x => x.tier === 'pro').length,
          uniqId: uniq(DR.items.map(x => x.id)), uniqEn: uniq(DR.items.map(x => x.en)), uniqSay: uniq(DR.items.map(x => x.say)),
          uniqMeaning: uniq(DR.items.map(x => x.meaning)), uniqSit: uniq(DR.items.map(x => x.sit)),
          catL10: DR.categories.every(c => has10(c, 'name') && !!c.desc_en),
          fieldsOk: DR.items.every(x => x.en && x.say && x.meaning && x.sit),
          meaningAll10: DR.items.every(x => L.every(l => x['meaning_' + l] && String(x['meaning_' + l]).trim())),
          sitAll10: DR.items.every(x => L.every(l => x['sit_' + l] && String(x['sit_' + l]).trim())),
          jaDiff: DR.items.every(x => x.meaning_ja && x.meaning_ja !== x.meaning && x.sit_ja && x.sit_ja !== x.sit),
          tierRule: DR.categories.every(c => { const g = DR.items.filter(x => x.cat === c.id); return g.slice(0, 5).every(x => x.tier === 'sample') && g.slice(5).every(x => x.tier === 'pro'); }) },
    gs: window.MalPopEN.gsIndex().length,
    gsByKey: per(window.MalPopEN.gsIndex(), x => x.key)
  };
}'''

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--no-preview', action='store_true')
    ap.add_argument('--report', default=os.path.join(OUTDIR, 'report.txt'))
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True)
    os.makedirs('/workspace/downloads', exist_ok=True)

    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = (libdir + (':' + cur if cur else ''))
            break
    from playwright.sync_api import sync_playwright

    srv, port = start_server()
    base = f'http://127.0.0.1:{port}/index.html'
    console_errors, page_errors, failed_requests = [], [], []
    today = date.today()
    tmr = (today + timedelta(days=1)).isoformat()

    def overflow(pg):
        return pg.evaluate('''() => { const d = document.documentElement; return { sw: d.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth }; }''')

    def broken_imgs(pg):
        return pg.evaluate('''() => Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))''')

    def no_overflow(o):
        return o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1

    TABS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors', 'drama', 'quiz']

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])

        # ═══════════ DARK-EMULATION CREAM CHECK ═══════════
        dctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='ko-KR', color_scheme='dark')
        dk = dctx.new_page()
        dk.on('pageerror', lambda e: page_errors.append('DK:' + str(e)))
        dk.on('console', lambda m: console_errors.append('DK:' + m.text) if m.type == 'error' else None)
        dk.goto(base, wait_until='load'); dk.wait_for_selector('.pr-tile')
        dk_info = dk.evaluate('''() => ({
            dark: window.matchMedia('(prefers-color-scheme: dark)').matches,
            htmlBg: getComputedStyle(document.documentElement).backgroundColor,
            bodyBg: getComputedStyle(document.body).backgroundColor,
            scheme: getComputedStyle(document.documentElement).colorScheme,
            metaScheme: (document.querySelector('meta[name="color-scheme"]') || {}).content || '',
            ink: getComputedStyle(document.body).color,
        })''')
        check('Dark emulation (prefers-color-scheme: dark) keeps cream light theme: html #FBF5EA · color-scheme light only',
              dk_info['dark'] and dk_info['htmlBg'] == 'rgb(251, 245, 234)' and dk_info['scheme'] == 'light only'
              and dk_info['metaScheme'] == 'light' and dk_info['bodyBg'] in ('rgb(244, 236, 221)', 'rgb(251, 245, 234)')
              and dk_info['ink'] == 'rgb(21, 36, 63)', dk_info)
        dk.close(); dctx.close()

        # ═══════════ MOBILE 390×844 ═══════════
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='ko-KR', color_scheme='light')
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.goto(base, wait_until='load')
        page.wait_for_selector('.pr-tile')
        page.wait_for_function('() => window.MalPopEN.vocabReady()', timeout=15000)
        pre = page.evaluate("() => ({ patx: window.MalPopEN.lazyReady('patx'), biz: window.MalPopEN.lazyReady('biz'), hum: window.MalPopEN.lazyReady('hum'), lit: window.MalPopEN.lazyReady('lit'), con: window.MalPopEN.lazyReady('con'), con2: window.MalPopEN.lazyReady('con2'), sv2: window.MalPopEN.lazyReady('sv2'), dr: window.MalPopEN.lazyReady('dr'), pat: window.MalPopEN.patternsData().items.length, scripts: [...document.querySelectorAll('script[src]')].map(s => s.getAttribute('src')), html: null })")
        check('v2.2 lazy chunks NOT loaded on first paint: Patterns ext · Business 200 · Humor · Literal · Glue Words (con+con2) · Survival pack2 · US Drama 600 stay out of index.html script tags — base Patterns still 1,200',
              pre['patx'] is False and pre['biz'] is False and pre['hum'] is False and pre['lit'] is False and pre['con'] is False and pre['con2'] is False and pre['sv2'] is False and pre['dr'] is False and pre['pat'] == 1200
              and not any(x in pre['scripts'] for x in ['data-patterns-ext.js', 'data-business-200.js', 'data-humor-300.js', 'data-literal-200.js', 'data-connectors-100.js', 'data-connectors-pack2.js', 'data-survival-pack2.js', 'data-drama-600.js'])
              and any(x == 'data-vibe-2.js' for x in pre['scripts']) and any(x == 'data-regional-2.js' for x in pre['scripts']) and any(x == 'data-regional-3.js' for x in pre['scripts']) and any(x == 'data-textbook-2.js' for x in pre['scripts']), pre)
        page.evaluate('() => new Promise(res => { const keys = ["patx", "biz", "hum", "lit", "con", "con2", "sv2", "dr"]; let left = keys.length; keys.forEach(k => window.MalPopEN.ensureData(k, () => { if (--left === 0) res(); })); })')
        page.wait_for_timeout(200)

        # ───────── 1. Data counts + duplicates ─────────
        d = page.evaluate(DATA_JS)
        pr = d['pr']
        check('Pronunciation 45 · 5 groups (8/8/7/7/15 incl. connected speech) · 2 examples each · 4-language group names',
              pr['total'] == 45 and pr['groups'] == 5 and pr['perGroup'] == {'th': 8, 'rl': 8, 'vb': 7, 'fp': 7, 'link': 15}
              and pr['ex2'] and pr['groupL10'] and pr['fieldsOk'] and pr['uniqId'] == 45 and pr['uniqHead'] == 45 and pr['hasLink'] == 15, pr)
        v = d['voc']
        check('Vocab 4,000 · 20 categories × 200 · 100 SAMPLE / 3,900 PRO · unique ids 4,000 · unique words 4,000 · 10-language meanings + category names', 
              v['total'] == 4000 and v['cats'] == 20 and v['perCat'] == [200] * 20 and v['sample'] == 100 and v['pro'] == 3900
              and v['uniqId'] == 4000 and v['uniqW'] == 4000 and v['m10'] and v['catL10'] and v['fieldsOk'], (v['total'], v['sample'], v['uniqW']))
        check('Vocab v2.1 new 5 categories (daily · biz · sns · beauty · medical) = 200 each · 1,000 IPA entries', v['newCats'] == [200] * 5 and v['newIpa'] == 1000, (v['newCats'], v['newIpa']))
        check('Vocab examples unique per item (no duplicate example sentence) — 4,000 unique', v['uniqEx'] == 4000, v['uniqEx'])
        check('Vocab lazy loading: core 500 + 5 chunks (data-vocab-2…6.js) + pack2 (data-vocab-pack2.js, +1,000) → 4,000 after load · counts meta = 4,000 / 100 / 3,900',
              v['chunks'] == 6 and v['loadedChunks'] == 6 and v['counts'] == {'total': 4000, 'sample': 100, 'pro': 3900}
              and all(os.path.exists(os.path.join(ROOT, 'data-vocab-%d.js' % i)) for i in range(2, 7))
              and os.path.exists(os.path.join(ROOT, 'data-vocab-pack2.js')), (v['chunks'], v['loadedChunks'], v['counts']))
        pa = d['pat']
        check('v2.0 Patterns 3,000 · levels 1,000 / 1,000 / 1,000 (base 1,200 + lazy ext 1,800) · 30 SAMPLE / 2,970 PRO · unique ids 3,000 · unique formulas 3,000 · 10-language level names',
              pa['total'] == 3000 and pa['levels'] == 3 and pa['perLevel'] == [1000, 1000, 1000] and pa['sample'] == 30 and pa['pro'] == 2970
              and pa['uniqId'] == 3000 and pa['uniqFormula'] == 3000 and pa['lvL10'] and pa['fieldsOk'], (pa['total'], pa['sample'], pa['uniqFormula']))
        check('Patterns: 2 examples each → 6,000 examples · unique examples 6,000 (duplicates 0) · extension pack adds 1,800 PRO', pa['ex2'] and pa['exCount'] == 6000 and pa['uniqEx'] == 6000
              and page.evaluate('() => window.MALPOP_EN_PATTERNS_EXT.items.length') == 1800 and page.evaluate("() => window.MALPOP_EN_PATTERNS_EXT.items.every(x => x.tier === 'pro')"), (pa['exCount'], pa['uniqEx']))
        su = d['surv']
        check('Survival 1,000 · 11 situations (108/102/107/108/101/101/107/96/90/40/40 incl. NEW transit · phone) · 54 SAMPLE / 946 PRO · unique ids 1,000 · unique phrases 1,000',
              su['total'] == 1000 and su['cats'] == 11 and su['perCat'] == {'airport': 108, 'immigration': 102, 'hotel': 107, 'restaurant': 108, 'taxi': 101, 'cafe': 101, 'shopping': 107, 'hospital': 96, 'emergency': 90, 'transit': 40, 'phone': 40}
              and su['sample'] == 54 and su['pro'] == 946 and su['uniqId'] == 1000 and su['uniqEn'] == 1000 and su['catL10'] and su['fieldsOk'], (su['total'], su['sample'], su['perCat']))
        check('Survival v2.1 lazy pack 2: data-survival-pack2.js = 440 PRO (40 × 11 situations) with new categories 🚇 transit · 📞 phone',
              page.evaluate('() => window.MALPOP_EN_SURVIVAL_2.items.length') == 440
              and page.evaluate("() => window.MALPOP_EN_SURVIVAL_2.items.every(x => x.tier === 'pro')")
              and page.evaluate("() => window.MalPopEN.survival().categories.filter(c => ['transit','phone'].indexOf(c.id) !== -1).length") == 2)
        rg = d['reg']
        check('US vs UK & Regional 400 · 5 regions UK 90 · AUS 80 · US South 85 · NYC 85 · London 60 · 30 SAMPLE / 370 PRO · unique 400 · unique scenes 400 · unique other-lines 400',
              rg['total'] == 400 and rg['regions'] == 5 and rg['perRegion'] == {'uk': 90, 'aus': 80, 'south': 85, 'nyc': 85, 'london': 60}
              and rg['sample'] == 30 and rg['pro'] == 370 and rg['uniqId'] == 400 and rg['uniqScene'] == 400 and rg['uniqOther'] == 400
              and rg['regL10'] and rg['fieldsOk'], (rg['total'], rg['perRegion'], rg['sample']))
        check('Regional pack 3 (+200 PRO · 40 per region) synced from data-regional-3.js', page.evaluate('() => window.MALPOP_EN_REGIONAL_3.items.length') == 200 and page.evaluate("() => window.MALPOP_EN_REGIONAL_3.items.every(x => x.tier === 'pro')"))
        tb = d['tb']
        check('Textbook vs Real 300 · 12 SAMPLE / 288 PRO · unique ids 300 · unique real lines 300 · unique scenes 300', tb['total'] == 300 and tb['sample'] == 12 and tb['pro'] == 288 and tb['uniqId'] == 300 and tb['uniqReal'] == 300 and tb['uniqScene'] == 300 and tb['fieldsOk'], tb)
        check('Textbook pack 2 (+200 PRO) synced from data-textbook-2.js', page.evaluate('() => window.MALPOP_EN_TEXTBOOK_2.items.length') == 200 and page.evaluate("() => window.MALPOP_EN_TEXTBOOK_2.items.every(x => x.tier === 'pro')"))
        vb = d['vb']
        check('v2.0 Vibe 100 trios (20 × 5: base 50 + +50) · 20 SAMPLE / 80 PRO · 300 unique levels · casual→polite→formal order on all 100 · 10-language category names',
              vb['total'] == 100 and vb['cats'] == 20 and list(vb['perCat'].values()) == [5] * 20 and vb['sample'] == 20 and vb['pro'] == 80
              and vb['levels'] == 300 and vb['uniqLevel'] == 300 and vb['orderOk'] and vb['uniqId'] == 100 and vb['uniqScene'] == 100 and vb['catL10'], vb)
        rz = d['rz']
        check('Love & Rizz 200 · 5 groups × 40 (cute · crush · flirt · confess · date) · 20 SAMPLE / 180 PRO · unique ids 200 · unique lines 200 · 10-language group names',
              rz['total'] == 200 and rz['groups'] == 5 and rz['perGroup'] == [40] * 5 and rz['sample'] == 20 and rz['pro'] == 180
              and rz['uniqId'] == 200 and rz['uniqLine'] == 200 and rz['grpL10'] and rz['fieldsOk'], rz)
        bz = d['bz']
        check('💼 Business English 200 · 5 categories × 40 (email · meeting · schedule · negotiation · titles) · 20 SAMPLE / 180 PRO · unique ids 200 · unique lines 200 · tips localized in all 10 UI languages',
              bz['total'] == 200 and bz['cats'] == 5 and bz['perCat'] == [40] * 5 and bz['sample'] == 20 and bz['pro'] == 180
              and bz['uniqId'] == 200 and bz['uniqEn'] == 200 and bz['catL10'] and bz['fieldsOk']
              and bz['tipAll10'] and bz['tipJaDiff'], (bz['total'], bz['sample'], bz['perCat'], bz['tipAll10'], bz['tipJaDiff']))
        hm = d['hm']
        check('v2.0 😂 Humor & Hidden Meaning 300 · 6 categories × 50 (softno · understatement · irony · banter · idiom · social) · 30 SAMPLE / 270 PRO · unique 300 · surface + real + nunchi on every card',

              hm['total'] == 300 and hm['cats'] == 6 and hm['perCat'] == [50] * 6 and hm['sample'] == 30 and hm['pro'] == 270

              and hm['uniqId'] == 300 and hm['uniqEn'] == 300 and hm['catL10'] and hm['fieldsOk'], (hm['total'], hm['sample'], hm['perCat']))

        lt = d['lt']
        check('v2.0 🔄 Literal vs Natural 200 pairs · 5 categories × 40 (grammar · wordorder · vocab · idiom · politeness) · 20 SAMPLE / 180 PRO · unique 200 · wrong ≠ right on all',

              lt['total'] == 200 and lt['cats'] == 5 and lt['perCat'] == [40] * 5 and lt['sample'] == 20 and lt['pro'] == 180

              and lt['uniqId'] == 200 and lt['uniqWrong'] == 200 and lt['diffOk'] and lt['catL10'] and lt['fieldsOk'], (lt['total'], lt['sample'], lt['perCat']))

        gw = d['gw']
        check('🔗 Glue Words 315 · 5 categories × 63 (+43 each: connector · adverb · hedge · filler · phrase) · 15 SAMPLE / 300 PRO · unique 315 · unique examples 315 · easy meaning localized in all 10 UI languages (en·ko·ja·zh·es·vi·th·fr·de·id·pt)',
              gw['total'] == 315 and gw['cats'] == 5 and gw['perCat'] == [63] * 5 and gw['sample'] == 15 and gw['pro'] == 300
              and gw['uniqId'] == 315 and gw['uniqEn'] == 315 and gw['uniqEx'] == 315 and gw['catL10'] and gw['fieldsOk']
              and gw['briefWords'] and len(gw['briefWords']) == 6 and gw['easyAll10'] and gw['easyJaDiff'],
              (gw['total'], gw['sample'], gw['perCat'], gw['briefWords'], gw['easyAll10'], gw['easyJaDiff']))

        dr = d['dr']
        check('v2.2 🎬 US Drama & Sitcom 600 · 6 genres × 100 (sitcom · office · romance · clash · investigation · reaction) · 30 SAMPLE / 570 PRO (first 5 in every genre) · unique ids 600 · unique lines 600 · unique say 600',
              dr['total'] == 600 and dr['cats'] == 6 and dr['perCat'] == [100] * 6 and dr['sample'] == 30 and dr['pro'] == 570
              and dr['uniqId'] == 600 and dr['uniqEn'] == 600 and dr['uniqSay'] == 600 and dr['uniqMeaning'] == 600 and dr['uniqSit'] == 600
              and dr['catL10'] and dr['fieldsOk'] and dr['tierRule'], (dr['total'], dr['perCat'], dr['sample'], dr['uniqEn'], dr['uniqSay']))
        check('v2.2 🎬 Drama: every card has an English meaning + one-line situation tip localized in ALL 10 UI languages (meaning_ko…pt · sit_ko…pt · ja ≠ English original)',
              dr['meaningAll10'] and dr['sitAll10'] and dr['jaDiff'], (dr['meaningAll10'], dr['sitAll10'], dr['jaDiff']))

        check('v2.2 Global search index = 10,660 items (45 + 4,000 + 100 + 200 + 3,000 + 1,000 + 400 + 300 + 200 + 300 + 200 + 315 + 600) rebuilt from data',

              d['gs'] == 10660 and d['gsByKey'] == {'pron': 45, 'vocab': 4000, 'vibe': 100, 'rizz': 200, 'patterns': 3000, 'survival': 1000, 'regional': 400, 'textbook': 300, 'business': 200, 'humor': 300, 'literal': 200, 'connectors': 315, 'drama': 600},

              (d['gs'], d['gsByKey']))

        # ───────── 2. Static SEO / v1.0 labels / notranslate / hub ─────────
        seo = page.evaluate('''() => ({
            canonical: (document.querySelector('link[rel=canonical]') || {}).href || '',
            ogDesc: (document.querySelector('meta[property="og:description"]') || {}).content || '',
            ogImg: (document.querySelector('meta[property="og:image"]') || {}).content || '',
            twCard: (document.querySelector('meta[name="twitter:card"]') || {}).content || '',
            twImg: (document.querySelector('meta[name="twitter:image"]') || {}).content || '',
            desc: (document.querySelector('meta[name="description"]') || {}).content || '',
            google: (document.querySelector('meta[name="google"]') || {}).content || '',
            htmlTranslate: document.documentElement.getAttribute('translate') || '',
            htmlClass: document.documentElement.className || '',
            hub: (document.querySelector('.wp-back') || {}).href || '',
            logo: (document.querySelector('.logo-img') || {}).getAttribute('src') || '',
            mascot: (document.querySelector('.mascot img') || {}).getAttribute('src') || '',
        })''')
        check('Canonical → https://en.malpop.com/', seo['canonical'] == 'https://en.malpop.com/', seo['canonical'])
        check('OG + Twitter tags use en.malpop.com + og-card.png?v=22 (cache tail)', seo['ogImg'] == 'https://en.malpop.com/assets/og-card.png?v=22'
              and seo['twImg'] == 'https://en.malpop.com/assets/og-card.png?v=22' and seo['twCard'] == 'summary_large_image', seo['ogImg'])
        check('Meta description + OG description carry the v2.2 counts (45 · 4,000 words · 3,000 patterns · 100 vibe · 1,000 survival · 400 US vs UK · 300 textbook · 200 business · 300 humor · 200 literal · 315 glue words · 600 US Drama · 10,660 search · Klook · mic · hands-free · Review Notebook)',
              all(x in seo['desc'] for x in ['45', '4,000 essential words', '3,000 Core Patterns', '100 Vibe', '1,000 Travel Survival', '400 US vs UK', '300 Textbook', '200 Business English', '300 Humor', '200 Literal vs Natural', '315 Glue Words', '600 US Drama', '10,660', 'Klook', 'voice search', 'hands-free', 'Review Notebook', '911'])
              and all(x in seo['ogDesc'] for x in ['45', '4,000 words', '3,000 patterns', '100 vibe', '1,000 survival', '400 US vs UK', '300 textbook', '200 business', '300 humor', '200 literal', '315 glue words', '600 US drama', '10,660', 'voice search', 'hands-free', 'SRS']), seo['desc'][:90])
        check('notranslate: meta google=notranslate · html translate="no" class="notranslate"',
              seo['google'] == 'notranslate' and seo['htmlTranslate'] == 'no' and 'notranslate' in seo['htmlClass'], (seo['google'], seo['htmlTranslate'], seo['htmlClass']))
        check('Top back link ← MalPop → https://malpop.com/ hub', seo['hub'] == 'https://malpop.com/', seo['hub'])
        check('3D US-flag Malpopi mascot logo used in header + hero (handflag assets)',
              'malpop-3d-handflag-english-256.webp' in seo['logo'] and 'handflag' in seo['mascot'], (seo['logo'], seo['mascot']))
        check('Live bar label en.malpop.com · v2.2 + footer v2.2',
              page.locator('.wp-txt').inner_text().strip() == 'en.malpop.com · v2.2'
              and 'v2.2' in page.locator('.foot-brand').inner_text() and 'v2.2' in page.locator('.foot-copy').inner_text(),
              (page.locator('.wp-txt').inner_text(), page.locator('.foot-copy').inner_text()))
        hero = page.locator('#heroSub').inner_text()
        check('Hero subtitle shows live v2.2 counts (발음 45 · 단어 4,000 · 바이브 100 · 리즈 200 · 패턴 3,000 · 생존 1,000 · US vs UK 400 · 교과서 vs 현실 300 · 비즈니스 200 · 유머 300 · 자연영어 200 · 연결어 315 · 미드 600)',
              all(x in hero for x in ['45', '4,000', '바이브 100', '리즈 200', '패턴 3,000', '생존 1,000', 'US vs UK 400', '교과서 vs 현실 300', '비즈니스 200', '유머 300', '자연영어 200', '연결어 315', '미드 600']), hero)
        tabs_txt = page.locator('.mode-tab').all_inner_texts()
        check('13 tab labels show live v2.2 counts (발음 45 · 단어 4,000 · 바이브 100 · 패턴 3,000 · 생존 1,000 · US vs UK 400 · 교과서 vs 현실 300 · 비즈니스 200 · 유머 300 · 직역→자연 200 · 연결어 315 · 미드 600 · 퀴즈 5단계)',
              len(tabs_txt) == 13 and '45' in tabs_txt[0] and '4,000' in tabs_txt[1] and '100' in tabs_txt[2] and '3,000' in tabs_txt[3]
              and '1,000' in tabs_txt[4] and '400' in tabs_txt[5] and '300' in tabs_txt[6] and '200' in tabs_txt[7]
              and '300' in tabs_txt[8] and '200' in tabs_txt[9] and '315' in tabs_txt[10] and '600' in tabs_txt[11] and '5' in tabs_txt[12], tabs_txt)
        lb = page.locator('#langSwitch .lang-btn')
        lgs = [lb.nth(i).get_attribute('data-lang') for i in range(lb.count())]
        check('10 learner UI language buttons in exact order ko·ja·zh·es·vi·th·fr·de·id·pt (no EN)', lb.count() == 10 and lgs == L10, lgs)
        from PIL import Image as _I
        check('og-card.png 1200×630 exists', os.path.exists(os.path.join(ROOT, 'assets', 'og-card.png'))
              and _I.open(os.path.join(ROOT, 'assets', 'og-card.png')).size == (1200, 630))
        check('CNAME = en.malpop.com · manifest.json · package.json v2.2.0 · capacitor appId com.onvia.malpopenglish',
              open(os.path.join(ROOT, 'CNAME')).read().strip() == 'en.malpop.com'
              and json.load(open(os.path.join(ROOT, 'package.json')))['version'] == '2.2.0'
              and json.load(open(os.path.join(ROOT, 'manifest.json')))['short_name'] == 'MalPop English'
              and json.load(open(os.path.join(ROOT, 'capacitor.config.json')))['appId'] == 'com.onvia.malpopenglish')

        # ───────── 3. Mobile: tabs cycle, overflow, images, quest ─────────
        check('13 mode tabs · Daily 3-Min Quest bar with 3 steps + flame calendar 7 days',
              page.locator('.mode-tab').count() == 13 and page.locator('#questBar .quest-step').count() == 3 and page.locator('#questBar .quest-day').count() == 7)
        over = {}
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(150)
            over[tab] = overflow(page)
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(120)
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(200)
        over['rizz'] = overflow(page)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)
        check('Mobile 390 · no horizontal overflow on all 13 tabs + Rizz view', all(no_overflow(o) for o in over.values()), over)
        tablay = page.evaluate('''() => { const g = document.querySelector('.mode-tabs'); const cs = getComputedStyle(g).gridTemplateColumns.split(' ').length; const ts = [...document.querySelectorAll('.mode-tab')].map(b => { const r = b.getBoundingClientRect(); const one = document.querySelector('.mode-tab[data-tab="pron"]').getBoundingClientRect().width; const span = Math.round(r.width / one); return { t: b.getAttribute('data-tab'), y: Math.round(r.y), span: span }; }); const rows = {}; ts.forEach(o => { (rows[o.y] = rows[o.y] || []).push(o); }); const rk = Object.keys(rows).sort((a, b) => a - b); return { n: ts.length, cols: cs, rows: rk.map(k => ({ sum: rows[k].reduce((s, o) => s + o.span, 0), tabs: rows[k].map(o => o.t + ':' + o.span) })) }; }''')
        check('v2.2 mobile 13-tab grid stays symmetric: 4 columns tiled exactly — 4 + 4 + (humor · literal · connectors span 2) + (drama span 2 · quiz span 2)',
              tablay['n'] == 13 and tablay['cols'] == 4 and len(tablay['rows']) == 4 and all(r['sum'] == 4 for r in tablay['rows'])
              and tablay['rows'][2]['tabs'][-1] == 'connectors:2' and tablay['rows'][3]['tabs'] == ['drama:2', 'quiz:2'], tablay)
        check('Mobile 390 · zero broken images', len(broken_imgs(page)) == 0, broken_imgs(page))

        # ───────── 4. Pron tab ─────────
        page.locator('.mode-tab[data-tab="pron"]').click(); page.wait_for_timeout(200)
        pp = page.locator('#prPills .pill').all_inner_texts()
        check('Pron pills: All · 45 + 5 groups (8/8/7/7/15)', len(pp) == 6 and '45' in pp[0] and sum(1 for x in pp if '8' in x) == 2 and sum(1 for x in pp if '7' in x) == 2 and '15' in pp[5], pp)
        check('Pron grid renders 45 tiles · detail shows head + IPA + say + 2 example sentences with TTS', page.locator('#prGrid .pr-tile').count() == 45
              and 'think · sink' in page.locator('#prDetail').inner_text() and page.locator('#prDetail .pr-ex-row').count() == 2)
        check('Pron English tiles are notranslate (translate="no" + class) — Google Translate cannot touch the tiles',
              page.evaluate('''() => { const els = [...document.querySelectorAll('#panel-pron [lang="en"]')]; return els.length >= 45 && els.every(e => e.getAttribute('translate') === 'no' && e.classList.contains('notranslate')); }'''))
        page.locator('#prPills .pill[data-pr-filter="link"]').click(); page.wait_for_timeout(200)
        check('Pron "connected speech" filter → 15 tiles', page.locator('#prGrid .pr-tile').count() == 15)
        page.locator('#prPills .pill[data-pr-filter="all"]').click(); page.wait_for_timeout(150)
        page.locator('.pr-tile[data-pr="pr-th-01"]').click(); page.wait_for_timeout(200)
        page.locator('#prDetail .act-loop').click(); page.wait_for_timeout(150)
        loop_on = page.locator('#prDetail .act-loop').evaluate('el => el.classList.contains("is-looping")')
        page.locator('#prDetail .act-loop').click(); page.wait_for_timeout(120)
        check('🔁 3x loop button toggles on/off in the Pron detail', loop_on)

        # ───────── 5. Vocab tab (500 · search · bookmark · SRS add) ─────────
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(200)
        pills = page.locator('#vocPills .pill').all_inner_texts()
        check('Vocab pills: All · 4,000 + 20 categories (· 200 each) + Saved = 22 pills', len(pills) == 22 and '4,000' in pills[0] and sum(1 for x in pills[1:21] if '200' in x) == 20, pills[:3])
        check('Vocab count text "4,000개 단어" + hint 100 SAMPLE / 3,900 PRO', '4,000' in page.locator('#vocCount').inner_text()
              and '100 SAMPLE' in page.locator('#vocHint').inner_text() and '3,900 PRO' in page.locator('#vocHint').inner_text(),
              (page.locator('#vocCount').inner_text(), page.locator('#vocHint').inner_text()))
        check('Hands-free 🎧 button present on Vocab tab (data-handsfree="vocab")', page.locator('#vocHandsfree[data-handsfree="vocab"]').count() == 1 and page.locator('#vocHandsfree').is_visible())
        page.locator('#vocSearch').fill('receipt'); page.wait_for_timeout(250)
        vn = page.locator('.voc-card').count()
        check('Vocab search finds English word "receipt" (English + meaning search)', vn >= 1, vn)
        page.locator('#vocSearch').fill('zzzzqqq'); page.wait_for_timeout(200)
        check('Vocab empty search state is shown', page.locator('#vocEmpty').is_visible())
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(200)
        page.locator('.voc-card[data-id="voc-greet-01"] .star-btn').click(); page.wait_for_timeout(150)
        page.locator('.voc-card[data-id="voc-greet-01"] .srs-add').click(); page.wait_for_timeout(200)
        srs_now = page.evaluate('() => Object.keys(window.MalPopEN.srsLoad().items)')
        check('Vocab "＋ 복습" button adds the card to the Review Notebook (SRS) + quest save step ticks', 'v:voc-greet-01' in srs_now
              and '1/1' in page.locator('#questBar').inner_text(), (srs_now, page.locator('#questBar').inner_text()[:60]))
        page.reload(wait_until='load'); page.wait_for_selector('.pr-tile')
        page.wait_for_function('() => window.MalPopEN.vocabReady()', timeout=15000)
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(200)
        page.locator('#vocPills .pill[data-voc-cat="saved"]').click(); page.wait_for_timeout(200)
        check('Bookmark ⭐ on a vocab word persists across reload (Saved filter)', page.locator('.voc-card[data-id="voc-greet-01"]').count() == 1)

        # ───────── 6. Patterns tab (300 · filters · loop) ─────────
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(250)
        pp2 = page.locator('#patPills .pill').all_inner_texts()
        check('Patterns pills: All · 3,000 + 3 levels (1,000 / 1,000 / 1,000)', len(pp2) == 4 and '3,000' in pp2[0] and all(('1,000' in x or '1000' in x) for x in pp2[1:]), pp2)
        check('Patterns count text 3,000 + hint 30 SAMPLE / 2,970 PRO', '3,000' in page.locator('#patCount').inner_text()
              and '30 SAMPLE' in page.locator('#patHint').inner_text() and '2,970 PRO' in page.locator('#patHint').inner_text())
        check('Patterns paginated: 20 cards on page 1 + #patMore shows remaining 2,980 → click → 40 cards', page.locator('.pat-card').count() == 20
              and page.locator('#patMore').is_visible() and '2,980' in page.locator('#patMore').inner_text())
        page.locator('#patMore').click(); page.wait_for_timeout(200)
        check('Patterns "show more" loads the next 20 (40 cards)', page.locator('.pat-card').count() == 40)
        page.locator('#patPills .pill[data-pat-level="all"]').click(); page.wait_for_timeout(150)
        first = page.locator('.pat-card').first
        check('Pattern card: formula + slot box + nuance tip + 2 examples (each with 3 TTS buttons) + Review button',
              first.locator('.pat-formula').count() == 1 and first.locator('.pat-slot').count() == 1 and first.locator('.tip-box').count() == 1
              and first.locator('.pat-ex').count() == 2 and first.locator('.pat-ex .act-loop').count() == 2
              and first.locator('.pat-ex .act-primary').count() == 2 and first.locator('.srs-add').count() == 2,
              (first.locator('.pat-ex').count(), first.locator('.pat-ex .act-primary').count()))
        page.locator('#patPills .pill[data-pat-level="beginner"]').click(); page.wait_for_timeout(250)
        check('Beginner pill filters to 1,000 patterns', '1,000' in page.locator('#patCount').inner_text() and page.locator('.pat-card').count() == 20)
        page.locator('#patPills .pill[data-pat-level="travel"]').click(); page.wait_for_timeout(250)
        check('Travel/Daily pill filters to 1,000 patterns', '1,000' in page.locator('#patCount').inner_text())
        page.locator('#patPills .pill[data-pat-level="polite"]').click(); page.wait_for_timeout(250)
        check('Polite/Business pill filters to 1,000 patterns', '1,000' in page.locator('#patCount').inner_text())
        ext_last = page.evaluate('() => { const it = window.MalPopEN.patternsData().items.filter(x => x.id === "pt-p-1000")[0]; return it ? { formula: it.formula, tier: it.tier, level: it.level } : null; }')
        check('Patterns extension tail exists (pt-p-1000 · polite · PRO) and layout order keeps base 1,200 first', ext_last is not None and ext_last['tier'] == 'pro' and ext_last['level'] == 'polite'
              and page.evaluate('() => window.MalPopEN.patternsData().items[0].id') == 'pt-b-01' and page.evaluate('() => window.MalPopEN.patternsData().items[1200].id') == 'pt-b-401')
        page.locator('#patPills .pill[data-pat-level="all"]').click(); page.wait_for_timeout(200)
        page.locator('#patSearch').fill('xqzz-nohit'); page.wait_for_timeout(200)
        check('Patterns empty search state is shown', page.locator('#patEmpty').is_visible())
        page.locator('#patSearchClear').click(); page.wait_for_timeout(200)
        page.locator('.pat-card[data-id="pt-b-01"] .act-loop').first.click(); page.wait_for_timeout(150)
        loop2 = page.locator('.pat-card[data-id="pt-b-01"] .act-loop').first.evaluate('el => el.classList.contains("is-looping")')
        page.locator('.pat-card[data-id="pt-b-01"] .act-loop').first.click(); page.wait_for_timeout(120)
        check('🔁 3x loop button toggles on/off on a Pattern card', loop2)

        # ───────── 7. Survival + 🚨 Emergency bar + 🖼️ Wallpaper ─────────
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(250)
        sp = page.locator('#survPills .pill').all_inner_texts()
        check('Survival pills: All · 1,000 + 11 categories (incl. 🚇 교통·우버·지하철 · 📞 전화·예약) + Saved = 13 pills', len(sp) == 13 and '1,000' in sp[0], sp[:2])
        check('Survival count text + hint 54 SAMPLE / 946 PRO', '1,000' in page.locator('#survCount').inner_text()
              and '54 SAMPLE' in page.locator('#survHint').inner_text() and '946 PRO' in page.locator('#survHint').inner_text())
        check('Hands-free 🎧 button present on Survival tab', page.locator('#survHandsfree[data-handsfree="survival"]').count() == 1 and page.locator('#survHandsfree').is_visible())
        kl = page.evaluate('''() => { const a = document.getElementById('klookBtn'); return a ? { href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel') || '', aff: a.getAttribute('data-affiliate'), txt: a.textContent.trim(), card: !!document.getElementById('klookCard'), note: (document.getElementById('survAffNote') || {}).textContent || '', noteVisible: !document.getElementById('survAffNote').hidden } : null; }''')
        check('🎟️ Klook affiliate banner in Survival: link https://saleinfo.co.kr/rO5HgH · target=_blank · rel noopener noreferrer sponsored · data-affiliate="klook" · 🎟️ Book on Klook ↗ · localized affiliate notice at panel bottom',
              kl and kl['href'] == 'https://saleinfo.co.kr/rO5HgH' and kl['target'] == '_blank' and all(x in kl['rel'] for x in ['noopener', 'noreferrer', 'sponsored'])
              and kl['aff'] == 'klook' and '🎟️' in kl['txt'] and ('Klook' in kl['txt'] or '클룩' in kl['txt']) and '↗' in kl['txt'] and kl['card'] and kl['noteVisible']
              and '제휴' in kl['note'], kl)
        check('Klook banner sits above the emergency bar inside Survival panel', page.evaluate('''() => { const k = document.getElementById('klookCard'), e = document.getElementById('emgBar'); return !!(k.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING) && !!document.getElementById('panel-survival').contains(k); }'''))
        emg = page.evaluate('''() => [...document.querySelectorAll('#emgBar a.emg-btn')].map(a => ({ href: a.getAttribute('href'), num: a.querySelector('b').textContent.trim(), label: a.querySelector('span').textContent.trim() }))''')
        check('🚨 Emergency numbers bar at top of Survival: exactly 3 tel: links — 911 (US) · 999 (UK) · 112 (Europe/UK), no other numbers',
              len(emg) == 3 and [x['href'] for x in emg] == ['tel:911', 'tel:999', 'tel:112']
              and [x['num'] for x in emg] == ['911', '999', '112'] and all(x['label'] for x in emg)
              and '긴급' in page.locator('#emgTitle').inner_text(), emg)
        emg_before_other = page.evaluate('''() => { const bar = document.getElementById('emgBar'); const wrap = document.getElementById('emgWall'); return !!(bar.compareDocumentPosition(wrap) & Node.DOCUMENT_POSITION_FOLLOWING); }''')
        check('🖼️ Wallpaper section sits right below the emergency tel: bar · 5 allergy/diet checkboxes · place input · generate/share buttons',
              emg_before_other and page.locator('#ewOpts .ew-opt').count() == 5 and page.locator('#ewOpts input[data-ew]').count() == 5
              and page.locator('#ewPlace').count() == 1 and page.locator('#ewGenerate').count() == 1 and page.locator('#ewShare').count() == 1)
        page.locator('#ewOpts input[data-ew="peanut"]').check()
        page.locator('#ewOpts input[data-ew="veg"]').check()
        page.locator('#ewPlace').fill('Ocean View Hotel, 123 Beach Rd')
        page.locator('#ewGenerate').click(); page.wait_for_timeout(500)
        wp = page.evaluate('''() => {
            const c = window.MalPopEN.ewCanvas();
            const img = document.getElementById('ewImg');
            const dl = document.getElementById('ewDownload');
            if (!c) return { ok: false };
            const g = c.getContext('2d');
            const top = g.getImageData(0, 0, 1080, 520).data;
            let ink = 0, total = 0;
            for (let i = 0; i < top.length; i += 4) { total++; if (top[i] < 90 && top[i+1] < 110 && top[i+2] < 130) ink++; }
            const px = (x, y) => Array.from(g.getImageData(x, y, 1, 1).data);
            const mid = g.getImageData(0, 760, 1080, 900).data;
            let nonBg = 0;
            for (let i = 0; i < mid.length; i += 40) { if (!(mid[i] === 251 && mid[i+1] === 245 && mid[i+2] === 234)) nonBg++; }
            return { ok: true, w: c.width, h: c.height, topInkRatio: ink / total, bgTop: px(300, 60), nonBgMid: nonBg,
                     previewSrc: (img.getAttribute('src') || '').slice(0, 22), previewVisible: !document.getElementById('ewPreview').hidden,
                     dlHref: (dl.getAttribute('href') || '').slice(0, 22), dlName: dl.getAttribute('download') };
        }''')
        check('9:16 emergency wallpaper: canvas 1080×1920 · top 28% kept clear for the lock-screen clock · content drawn below · cream #FBF5EA',
              wp.get('ok') and wp['w'] == 1080 and wp['h'] == 1920 and wp['topInkRatio'] < 0.01 and wp['nonBgMid'] > 50
              and wp['bgTop'][:3] == [251, 245, 234], wp)
        check('Wallpaper preview <img> (PNG data URL) shown + download link "malpop-english-emergency-wallpaper.png" + Share button',
              wp['previewVisible'] and wp['previewSrc'] == 'data:image/png;base64,' and wp['dlHref'] == 'data:image/png;base64,'
              and wp['dlName'] == 'malpop-english-emergency-wallpaper.png' and page.locator('#ewShare').is_visible(), wp)
        over_emg = overflow(page)
        check('Mobile 390 · Survival tab with emergency bar + wallpaper preview: no horizontal overflow, zero broken images',
              no_overflow(over_emg) and len(broken_imgs(page)) == 0, over_emg)

        # ───────── 8. Regional & Textbook ─────────
        page.locator('.mode-tab[data-tab="regional"]').click(); page.wait_for_timeout(250)
        dp = page.locator('#dialPills .pill').all_inner_texts()
        check('Regional pills: All 400 + 5 regions (UK 90 · AUS 80 · South 85 · NYC 85 · London 60)', len(dp) == 6 and '400' in dp[0]
              and any('90' in x for x in dp) and any('80' in x for x in dp) and sum(1 for x in dp if '85' in x) == 2 and dp[-1].strip().endswith('60'), dp)
        check('Regional renders 400 accordion cards · first open with US ▲ vs UK row + meaning + 2 TTS + Review', page.locator('.cmp-card').count() == 400
              and page.locator('.cmp-card').first.locator('.cmp-body').is_visible() and page.locator('.cmp-card').first.locator('.cmp-row').count() == 2)
        page.locator('#dialPills .pill[data-dial-region="uk"]').click(); page.wait_for_timeout(220)
        check('UK pill filters to 90 comparisons', page.locator('.cmp-card').count() == 90)
        page.locator('#dialPills .pill[data-dial-region="london"]').click(); page.wait_for_timeout(220)
        check('London pill filters to 60 comparisons · first 6 are SAMPLE · London TTS uses en-GB', page.locator('.cmp-card').count() == 60
              and page.locator('.cmp-card .sample-badge').count() == 6 and 'en-GB' in page.locator('.cmp-card .cmp-body .cmp-listen').nth(1).get_attribute('data-lang'), page.locator('.cmp-card').count())
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(200)
        page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(250)
        check('Textbook vs Real renders 300 cards (12 SAMPLE)', page.locator('.tb-card').count() == 300 and page.locator('.tb-card .sample-badge').count() == 12)

        # ───────── 8b. v2.0 tabs: 💼 Business · 😂 Humor · 🔄 Literal vs Natural · 🔗 Glue Words ─────────
        page.locator('.mode-tab[data-tab="business"]').click(); page.wait_for_timeout(400)
        bzp = page.locator('#bizPills .pill').all_inner_texts()
        bz1 = page.locator('.bz-card').first
        check('💼 Business tab: 6 pills (All 200 + 5 categories × 40) · count 200문장 · hint 20 SAMPLE / 180 PRO · 12 cards on page 1',

              len(bzp) == 6 and '200' in bzp[0] and all('40' in x for x in bzp[1:]) and page.locator('.bz-card').count() == 12

              and '200' in page.locator('#bizCount').inner_text() and '20 SAMPLE' in page.locator('#bizHint').inner_text() and '180 PRO' in page.locator('#bizHint').inner_text(), bzp)

        check('💼 Business card: English line + usage tip + 🔊 1.0x / 🐢 0.8x / 🔁 3x / ＋복습 + PRO cards locked', bz1.locator('.bz-en').count() == 1 and bz1.locator('.tip-box').count() == 1

              and bz1.locator('.act-primary').count() == 1 and bz1.locator('.act-soft').count() == 1 and bz1.locator('.act-loop').count() == 1 and bz1.locator('.srs-add').count() == 1

              and page.locator('.bz-card.is-locked').count() >= 1, page.locator('.bz-card.is-locked').count())

        page.locator('#bizPills .pill[data-bz-cat="email"]').click(); page.wait_for_timeout(250)

        check('💼 Business category pill (email) filters to 40 lines · 4 SAMPLE badges on page 1', '40' in page.locator('#bizCount').inner_text() and page.locator('.bz-card').count() == 12

              and page.locator('.bz-card .sample-badge').count() == 4, page.locator('#bizCount').inner_text())

        page.locator('#bizMore').click(); page.wait_for_timeout(220)

        check('💼 Business “더 보기” loads the next 12 (24 cards)', page.locator('.bz-card').count() == 24)

        page.locator('.mode-tab[data-tab="humor"]').click(); page.wait_for_timeout(400)

        hmp = page.locator('#humPills .pill').all_inner_texts()

        hm1 = page.locator('.hm-card').first

        check('😂 Humor tab: 7 pills (All 300 + 6 categories × 50) · count 300문장 · hint 30 SAMPLE / 270 PRO · 12 cards',

              len(hmp) == 7 and '300' in hmp[0] and all('50' in x for x in hmp[1:]) and page.locator('.hm-card').count() == 12

              and '30 SAMPLE' in page.locator('#humHint').inner_text() and '270 PRO' in page.locator('#humHint').inner_text(), hmp)

        check('😂 Humor card: sentence + 겉뜻 (literal) + 진짜 뜻 (real) + 눈치 팁 + 🔊 / 🔁 / ＋복습', hm1.locator('.hm-said').count() == 1 and hm1.locator('.hm-literal').count() == 1

              and hm1.locator('.hm-real').count() == 1 and hm1.locator('.tip-box').count() == 1 and hm1.locator('.act-loop').count() == 1 and hm1.locator('.srs-add').count() == 1)

        page.locator('.mode-tab[data-tab="literal"]').click(); page.wait_for_timeout(400)

        ltp = page.locator('#litPills .pill').all_inner_texts()

        lt1 = page.locator('.lt-card').first

        check('🔄 Literal vs Natural tab: 6 pills (All 200 + 5 categories × 40) · count 200쌍 · hint 20 SAMPLE / 180 PRO · card ❌ wrong → ✅ right + why',

              len(ltp) == 6 and '200' in ltp[0] and all('40' in x for x in ltp[1:]) and page.locator('.lt-card').count() == 12

              and '200' in page.locator('#litCount').inner_text() and '20 SAMPLE' in page.locator('#litHint').inner_text()

              and lt1.locator('.lt-wrong').count() == 1 and lt1.locator('.lt-right').count() == 1 and lt1.locator('.tip-box').count() == 1, ltp)

        page.locator('.mode-tab[data-tab="connectors"]').click(); page.wait_for_timeout(400)

        gwp = page.locator('#connPills .pill').all_inner_texts()

        gw1 = page.locator('.gw-card').first

        check('🔗 Glue Words tab: beginner guide box (5 categories) + 6 pills (All 315 + 5 × 63) · count 315개 · hint 15 SAMPLE / 300 PRO · first card “though” with Korean easy meaning + example',

              page.locator('#connGuide li').count() == 5 and len(gwp) == 6 and '315' in gwp[0] and all('63' in x for x in gwp[1:])

              and '315' in page.locator('#connCount').inner_text() and '15 SAMPLE' in page.locator('#connHint').inner_text() and '300 PRO' in page.locator('#connHint').inner_text()

              and gw1.locator('.gw-word').text_content().strip() == 'though' and '그렇지만' in gw1.locator('.gw-easy').text_content() and gw1.locator('.gw-ex').count() == 1,
              (page.locator('#connGuide li').count(), len(gwp), page.locator('#connCount').inner_text(), page.locator('#connHint').inner_text(), gw1.locator('.gw-word').text_content(), gw1.locator('.gw-easy').text_content()[:30], gw1.locator('.gw-ex').count()))

        check('🔗 Glue Words 100: 12 cards on page 1 · 3 SAMPLE badges per category visible · “by the way” · “kind of” · “actually” · “anyway” cards exist in data',

              page.locator('.gw-card').count() == 12 and page.locator('.gw-card .sample-badge').count() == 3

              and page.evaluate("() => ['actually', 'though', 'however', 'by the way', 'kind of', 'anyway'].every(w => window.MalPopEN.connectorsData().items.some(x => x.en === w))"))

        # ───────── v2.1 steering: UI language localized Glue Words easy meaning (ja screenshot) ─────────
        page.locator('.lang-btn[data-lang="ja"]').click(); page.wait_for_timeout(250)
        page.locator('.mode-tab[data-tab="connectors"]').click(); page.wait_for_timeout(300)
        ja_easy = page.locator('.gw-card[data-id="gw-001"] .gw-easy p').inner_text()
        ja_word = page.locator('.gw-card[data-id="gw-001"] .gw-word').inner_text().strip()
        ja_en = page.evaluate("() => window.MalPopEN.connectorsData().items[0].easy")
        ja_ok = (ja_word == 'though' and 'やさしい意味' in page.locator('.gw-card[data-id="gw-001"] .gw-easy').inner_text()
                 and ja_easy != ja_en and any('\u3040' <= ch <= '\u30ff' or '\u4e00' <= ch <= '\u9fff' for ch in ja_easy))
        try:
            os.makedirs(os.path.join(OUTDIR, 'shots'), exist_ok=True)
            page.locator('.gw-card[data-id="gw-001"]').scroll_into_view_if_needed(); page.wait_for_timeout(150)
            page.screenshot(path=os.path.join(OUTDIR, 'shots', 'm_ja_glue.png'))
        except Exception:
            pass
        check('🇯🇵 ja UI · Glue Words 탭 · #001 though の「やさしい意味」가 영어가 아닌 일본어: ' + ja_easy[:40], ja_ok, (ja_word, ja_easy, ja_en))
        page.locator('.lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(120)
        page.locator('.lang-btn[data-lang="ja"]').click(); page.wait_for_timeout(200)
        page.locator('.mode-tab[data-tab="business"]').click(); page.wait_for_timeout(250)
        ja_tip = page.locator('.bz-card .tip-box p').first.inner_text()
        bz_en = page.evaluate("() => window.MalPopEN.businessData().items[0].tip")
        check('🇯🇵 ja UI · Business 카드 팁/뜻풀이가 일본어로 표시 (영어 원문 아님)', ja_tip != bz_en and any('\u3040' <= ch <= '\u30ff' or '\u4e00' <= ch <= '\u9fff' for ch in ja_tip), (ja_tip[:40], bz_en[:40]))
        page.locator('.lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="connectors"]').click(); page.wait_for_timeout(200)
        check('🎟️ Survival Klook Korean label reads 클룩(Klook) — no “크룩” typo anywhere on the page', page.evaluate("() => !document.body.innerText.includes('크룩')") and '클룩(Klook)' in page.locator('#klookTitle').inner_text())

        check('Vibe tab header shows 100 trios (vibeTitle {vb})', page.evaluate('() => window.MalPopEN.selectTab("vibe") || true') and '100' in page.locator('#vibeTitleEl').inner_text())


        # ───────── 8c. v2.2 🎬 US Drama & Sitcom 600 ─────────
        page.locator('.lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="drama"]').click(); page.wait_for_timeout(700)
        drp = page.locator('#drPills .pill').all_inner_texts()
        dr1 = page.locator('.dr-card').first
        check('🎬 US Drama & Sitcom tab: 7 pills (All 600 + 6 genres × 100: sitcom · office · romance · clash · investigation · reaction) · count 600문장 · hint 30 SAMPLE / 570 PRO · 12 cards · more “588개 남음”',
              len(drp) == 7 and '600' in drp[0] and all('100' in x for x in drp[1:]) and page.locator('.dr-card').count() == 12
              and '600' in page.locator('#drCount').inner_text() and '30 SAMPLE' in page.locator('#drHint').inner_text() and '570 PRO' in page.locator('#drHint').inner_text()
              and '588' in page.locator('#drMore').inner_text(),
              (len(drp), drp[:2], page.locator('#drCount').inner_text(), page.locator('#drHint').inner_text(), page.locator('#drMore').inner_text()))
        check('🎬 Drama card: English line (notranslate) + pronunciation tip + meaning + situation tip + 🔊 1.0x / 🐢 0.8x / 🔁 3x / ＋복습 + 5 SAMPLE on page 1 + 7 PRO cards locked',
              dr1.locator('.dr-en[lang="en"][translate="no"].notranslate').count() == 1 and dr1.locator('.dr-say').count() == 1 and dr1.locator('.dr-mean').count() == 1
              and dr1.locator('.tip-box').count() == 1 and dr1.locator('.act-primary').count() == 1 and dr1.locator('.act-soft').count() == 1
              and dr1.locator('.act-loop').count() == 1 and dr1.locator('.srs-add').count() == 1
              and page.locator('.dr-card .sample-badge').count() == 5 and page.locator('.dr-card.is-locked').count() == 7,
              (dr1.locator('.dr-en').inner_text()[:46], page.locator('.dr-card .sample-badge').count(), page.locator('.dr-card.is-locked').count()))
        check('🎬 Drama card ko meaning + situation tip are Korean (10-language localized, not the English original) and the 🎧 hands-free button sits on the panel',
              dr1.locator('.dr-mean p').inner_text() != page.evaluate('() => window.MalPopEN.dramaData().items[0].meaning')
              and any('\uac00' <= ch <= '\ud7a3' for ch in dr1.locator('.dr-mean p').inner_text())
              and any('\uac00' <= ch <= '\ud7a3' for ch in dr1.locator('.tip-box p').inner_text())
              and page.locator('#drHandsfree[data-handsfree="drama"]').count() == 1 and page.locator('#drHandsfree').is_visible(),
              (dr1.locator('.dr-mean p').inner_text()[:30], dr1.locator('.tip-box p').inner_text()[:30]))
        try:
            os.makedirs(os.path.join(OUTDIR, 'shots'), exist_ok=True)
            page.locator('.dr-card[data-id="dr-001"]').scroll_into_view_if_needed(); page.wait_for_timeout(120)
            page.evaluate("() => { const el = document.getElementById('drBanner'); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }"); page.wait_for_timeout(150)
            page.screenshot(path=os.path.join(OUTDIR, 'shots', 'm_ko_drama.png'))
        except Exception:
            pass
        page.locator('.dr-card.is-locked').first.locator('.dr-say').click(); page.wait_for_timeout(250)
        check('🎬 Locked PRO drama card opens the Pro sheet with proNoteDrama (ko)',
              page.locator('#proModal').is_visible() and '미드' in page.locator('#proNote').inner_text(), page.locator('#proNote').inner_text()[:40])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)
        page.locator('.dr-card[data-id="dr-001"] .srs-add').click(); page.wait_for_timeout(200)
        check('🎬 ＋복습 on a drama card saves “dr:dr-001” to the Review Notebook (SRS)',
              'dr:dr-001' in page.evaluate('() => Object.keys(window.MalPopEN.srsLoad().items)'),
              page.evaluate('() => Object.keys(window.MalPopEN.srsLoad().items)')[-3:])
        page.locator('#drPills .pill[data-dr-cat="investigation"]').click(); page.wait_for_timeout(250)
        check('🎬 Drama genre pill (🕵️ investigation) filters to 100 lines · 12 cards · 5 SAMPLE badges · first line “Where were you between nine and midnight on Tuesday?”',
              '100' in page.locator('#drCount').inner_text() and page.locator('.dr-card').count() == 12 and page.locator('.dr-card .sample-badge').count() == 5
              and page.locator('.dr-card .dr-en').first.inner_text().startswith('Where were you between nine and midnight'),
              (page.locator('#drCount').inner_text(), page.locator('.dr-card .dr-en').first.inner_text()[:50]))
        page.locator('#drMore').click(); page.wait_for_timeout(220)
        check('🎬 Drama “더 보기” loads the next 12 (24 cards)', page.locator('.dr-card').count() == 24)
        page.locator('#drPills .pill[data-dr-cat="all"]').click(); page.wait_for_timeout(250)
        page.locator('.lang-btn[data-lang="ja"]').click(); page.wait_for_timeout(300)
        ja_dr_mean = page.locator('.dr-card[data-id="dr-001"] .dr-mean p').inner_text()
        ja_dr_sit = page.locator('.dr-card[data-id="dr-001"] .tip-box p').inner_text()
        ja_dr_lbl = page.locator('.dr-card[data-id="dr-001"] .dr-mean .dr-lbl').inner_text()
        ja_dr_en = page.evaluate('() => window.MalPopEN.dramaData().items[0].meaning')
        try:
            page.evaluate("() => { const el = document.getElementById('drBanner'); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }"); page.wait_for_timeout(150)
            page.screenshot(path=os.path.join(OUTDIR, 'shots', 'm_ja_drama.png'))
        except Exception:
            pass
        check('🇯🇵 ja UI · 🎬 Drama tab: label 「意味」· #001 meaning + situation tip in Japanese (not English) · tab label 「🎬 ドラマ (600)」',
              ja_dr_mean != ja_dr_en and '意味' in ja_dr_lbl and 'ドラマ' in page.locator('#tab-drama').inner_text()
              and any('\u3040' <= ch <= '\u30ff' or '\u4e00' <= ch <= '\u9fff' for ch in ja_dr_mean)
              and any('\u3040' <= ch <= '\u30ff' or '\u4e00' <= ch <= '\u9fff' for ch in ja_dr_sit),
              (ja_dr_lbl.strip(), ja_dr_mean[:36], ja_dr_sit[:36]))
        page.locator('.lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(180)

        # ───────── 9. Global search ─────────
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(200)
        check('Global Search modal opens from header 🔍 button', page.locator('#gSearchModal').is_visible() and page.locator('#gSearchInput').count() == 1)
        page.locator('#gSearchInput').fill('gonna'); page.wait_for_timeout(280)
        check('Global Search "gonna" → pron group results (connected speech)', page.locator('.gs-group[data-gs-group="pron"] .gs-item').count() >= 1,
              page.locator('#gsMeta').inner_text())
        page.locator('#gSearchInput').fill('receipt'); page.wait_for_timeout(280)
        check('Global Search "receipt" → vocab group results', page.locator('.gs-group[data-gs-group="vocab"] .gs-item').count() >= 1)
        page.locator('#gSearchInput').fill('take away'); page.wait_for_timeout(280)
        check('Global Search "take away" → regional group results', page.locator('.gs-group[data-gs-group="regional"] .gs-item').count() >= 1)
        gs_new = {}
        for q2, grp in [('invoice', 'business'), ('bless your heart', 'humor'), ('open the light', 'literal'), ('however', 'connectors')]:
            page.locator('#gSearchInput').fill(q2); page.wait_for_timeout(260)
            gs_new[grp] = page.locator('.gs-group[data-gs-group="' + grp + '"] .gs-item').count()
        check('Global Search reaches the v2.0 packs: invoice → business · bless your heart → humor · open the light → literal · however → connectors', all(v >= 1 for v in gs_new.values()), gs_new)
        gs_v21 = {}
        for q2, grp in [('onboarding', 'vocab'), ('hyaluronic acid', 'vocab'), ('chippy', 'regional'), ('rebook', 'survival'), ('knock em dead', 'textbook'), ('where was i', 'connectors'), ('circle back', 'business')]:
            page.locator('#gSearchInput').fill(q2); page.wait_for_timeout(260)
            gs_v21[grp + ':' + q2] = page.locator('.gs-group[data-gs-group="' + grp + '"] .gs-item').count()
        check('Global Search reaches v2.1 new content: onboarding · hyaluronic acid (vocab) · chippy (regional) · rebook (survival) · knock em dead (textbook) · where was i (connectors) · circle back (business)', all(v >= 1 for v in gs_v21.values()), gs_v21)
        gs_v22 = {}
        for q2, grp in [('alibi', 'drama'), ('leftovers', 'drama'), ('사이다', 'drama')]:
            page.locator('#gSearchInput').fill(q2); page.wait_for_timeout(260)
            gs_v22[grp + ':' + q2] = page.locator('.gs-group[data-gs-group="' + grp + '"] .gs-item').count()
        check('Global Search reaches v2.2 🎬 US Drama 600: alibi → drama · leftovers → drama · 사이다 (Korean genre name) → drama', all(v >= 1 for v in gs_v22.values()), gs_v22)
        page.locator('#gSearchInput').fill('appointment'); page.wait_for_timeout(280)
        gs_n = page.locator('.gs-item').count()
        check('Global Search cross-tab results (appointment) · no overflow with sheet open', gs_n > 0 and no_overflow(overflow(page)), gs_n)
        page.locator('.gs-item .gs-go').first.click(); page.wait_for_timeout(280)
        check('Global Search "Open tab ›" closes the sheet and jumps to the matching tab', not page.locator('#gSearchModal').is_visible()
              and page.evaluate('() => window.MalPopEN.state.tab') in TABS)

        # ───────── 9b. v1.1 · 🎙️ Pro mic search · 🎧 hands-free loop · 🔍 index auto-refresh ─────────
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(220)
        mic0 = page.evaluate("() => { const b = document.getElementById('micBtn'), l = document.getElementById('micLock'); return b ? { seen: b.offsetParent !== null, lock: !l.hidden, aria: b.getAttribute('aria-label'), status: document.getElementById('micStatus').textContent } : null; }")
        check('🎙️ Mic button sits right of the search box in the global search modal · shows 👑 badge for non-Pro · mic status hint line',
              mic0 and mic0['seen'] and mic0['lock'] and '마이크' in mic0['aria'] and mic0['status'].strip() != '', mic0)
        page.locator('#micBtn').click(); page.wait_for_timeout(200)
        pn_mic = page.locator('#proNote').inner_text()
        check('🎙️ Non-Pro tap on 🎙️ opens the Pro modal with the mic note (proNoteMic)', page.locator('#proModal').is_visible() and '마이크' in pn_mic, pn_mic[:50])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)
        locmap = page.evaluate('() => window.MalPopEN.micLocales')
        check('🎙️ Pro Web Speech API locales cover the 10 UI languages (ko-KR · ja-JP · zh-CN · es-ES · vi-VN · th-TH · fr-FR · de-DE · id-ID · pt-BR)',
              locmap == {'ko': 'ko-KR', 'ja': 'ja-JP', 'zh': 'zh-CN', 'es': 'es-ES', 'vi': 'vi-VN', 'th': 'th-TH', 'fr': 'fr-FR', 'de': 'de-DE', 'id': 'id-ID', 'pt': 'pt-BR'}, locmap)
        page.evaluate("() => { window.__sr = []; window.SpeechRecognition = function () { var self = this; window.__sr.push(self); this.lang = ''; this.start = function () { setTimeout(function () { if (self.onresult) self.onresult({ results: [[{ transcript: 'receipt' }]] }); if (self.onend) self.onend(); }, 60); }; this.stop = function () { if (self.onend) self.onend(); }; }; }")
        page.evaluate('() => window.MalPopEN._setPro(true)'); page.wait_for_timeout(200)
        mic_pro = page.evaluate("() => ({ lock: document.getElementById('micLock').hidden, pro: document.getElementById('micBtn').classList.contains('is-pro') })")
        check('🎙️ With Pro the 👑 badge hides + mic button turns Pro-ready', mic_pro['lock'] and mic_pro['pro'], mic_pro)
        page.locator('#micBtn').click(); page.wait_for_timeout(320)
        mic_res = page.evaluate("() => ({ lang: window.__sr[0] && window.__sr[0].lang, val: document.getElementById('gSearchInput').value, q: window.MalPopEN.state.gsQuery, meta: document.getElementById('gsMeta').textContent, hits: document.querySelectorAll('#gsResults .gs-item').length, active: window.MalPopEN.micState().active })")
        check('🎙️ Pro mic: SpeechRecognition starts in the UI locale (ko-KR) → transcript auto-fills the search box → global results update',
              mic_res['lang'] == 'ko-KR' and mic_res['val'] == 'receipt' and mic_res['q'] == 'receipt' and mic_res['hits'] >= 1 and mic_res['active'] is False, mic_res)
        page.evaluate("() => window.MalPopEN.setLang('ja')"); page.wait_for_timeout(220)
        page.locator('#micBtn').click(); page.wait_for_timeout(320)
        ja_lang = page.evaluate('() => window.__sr[window.__sr.length - 1].lang')
        check('🎙️ Mic locale follows the UI language switch (ja → ja-JP)', ja_lang == 'ja-JP', ja_lang)
        page.evaluate("() => window.MalPopEN.setLang('ko')"); page.wait_for_timeout(220)
        page.locator('#gSearchInput').fill('affectionate'); page.wait_for_timeout(280)
        check('🔍 Global search reaches the lazy-loaded vocab chunk words (affectionate → vocab results)', page.locator('.gs-group[data-gs-group="vocab"] .gs-item').count() >= 1)
        page.locator('#gSearchClose').click(); page.wait_for_timeout(150)
        gs0 = page.evaluate('() => window.MalPopEN.gsIndex().length')
        gs1 = page.evaluate("() => { var _sv = window.MalPopEN.survival().items; _sv.push({ id: 'sv-test-99', cat: 'airport', en: 'zzq fingerprint test', tip: 'x', tier: 'pro' }); var n = window.MalPopEN.gsIndex().length; _sv.pop(); var m = window.MalPopEN.gsIndex().length; return [n, m]; }")
        check('🔍 Global search index auto-refreshes when data changes (fingerprint): 10,660 → 10,661 after push → 10,660 after pop', gs0 == 10660 and gs1 == [10661, 10660], (gs0, gs1))
        hf_btns = page.evaluate("() => ['vocab', 'patterns', 'survival', 'business', 'humor', 'literal', 'connectors', 'drama'].map(k => { const b = document.querySelector('[data-handsfree=\"' + k + '\"]'); return b ? b.getAttribute('data-i18n') : null; })")
        check('🎧 Hands-free 🎧 button present in Vocab, Patterns, Survival + v2.0 Business, Humor, Literal, Glue Words + v2.2 US Drama panels (i18n key handsfreeBtn)', hf_btns == ['handsfreeBtn'] * 8, hf_btns)
        page.evaluate('() => window.MalPopEN._setPro(false)'); page.wait_for_timeout(200)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(220)
        page.evaluate("() => { window.__spoken = []; try { window.speechSynthesis.speak = function (u) { window.__spoken.push({ t: u.text, r: u.rate, l: u.lang }); }; window.speechSynthesis.cancel = function () {}; } catch (e) {} }")
        page.locator('#survHandsfree').click(); page.wait_for_timeout(250)
        h1 = page.evaluate('() => window.MalPopEN.handsfreeState()')
        bar1 = page.evaluate("() => { const b = document.getElementById('hfBar'); return { shown: !b.hidden, now: document.getElementById('hfNow').textContent, meta: document.getElementById('hfMeta').textContent, btnOn: document.getElementById('survHandsfree').classList.contains('is-on') }; }")
        check('🎧 Non-Pro hands-free starts in trial mode: bottom mini player bar visible · current English line + 1/N meta · button is-on',
              h1['active'] and h1['trial'] and h1['kind'] == 'survival' and h1['idx'] == 0 and bar1['shown'] and bar1['now'].strip() != '' and '1/1000' in bar1['meta'].replace(',', '') and bar1['btnOn'], (h1, bar1))
        page.wait_for_timeout(450)
        first_sp = page.evaluate('() => window.__spoken.slice(0, 1)')
        check('🎧 Hands-free first utterance = English at 1.0x (en-US)', len(first_sp) == 1 and first_sp[0]['r'] == 1 and first_sp[0]['l'] == 'en-US' and first_sp[0]['t'] == bar1['now'], first_sp)
        for _ in range(3):
            page.evaluate('() => window.MalPopEN.handsfreeSkip()'); page.wait_for_timeout(140)
        h2 = page.evaluate('() => window.MalPopEN.handsfreeState()')
        pnote = page.locator('#proNote').inner_text()
        check('🎧 Free taste ends after 3 items → hands-free stops, mini bar hides, Pro modal opens with proNoteHandsfree',
              (not h2['active']) and h2['idx'] == 3 and page.evaluate("() => document.getElementById('hfBar').hidden") and page.locator('#proModal').is_visible() and '핸즈프리' in pnote, (h2, pnote[:40]))
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)
        page.evaluate('() => window.MalPopEN._setPro(true)'); page.wait_for_timeout(220)
        page.evaluate('() => { window.__spoken = []; }')
        page.locator('#survHandsfree').click(); page.wait_for_timeout(250)
        for _ in range(4):
            page.evaluate('() => window.MalPopEN.handsfreeSkip()'); page.wait_for_timeout(120)
        h3 = page.evaluate('() => window.MalPopEN.handsfreeState()')
        meta3 = page.evaluate("() => document.getElementById('hfMeta').textContent")
        check('🎧 Pro hands-free is unlimited: after 4 skips still active at idx 4 (5/560) with no Pro modal', h3['active'] and h3['idx'] == 4 and not page.locator('#proModal').is_visible() and '5/1000' in meta3.replace(',', ''), (h3, meta3))
        page.locator('#hfNextBtn').click(); page.wait_for_timeout(130)
        check('🎧 Mini player ⏭ button skips to the next item (idx 4 → 5)', page.evaluate('() => window.MalPopEN.handsfreeState().idx') == 5)
        page.locator('#hfStopBtn').click(); page.wait_for_timeout(150)
        check('🎧 Mini player ✕ stops hands-free: bar hidden + button back to off', page.evaluate("() => !window.MalPopEN.handsfreeState().active && document.getElementById('hfBar').hidden && !document.getElementById('survHandsfree').classList.contains('is-on')"))
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(250)
        page.locator('#vocPills .pill[data-voc-cat="greet"]').click(); page.wait_for_timeout(250)
        page.evaluate("() => { window.__spoken = []; try { window.speechSynthesis.speak = function (u) { window.__spoken.push({ t: u.text, r: u.rate, l: u.lang }); }; window.speechSynthesis.cancel = function () {}; } catch (e) {} }")
        page.locator('#vocHandsfree').click(); page.wait_for_timeout(200)
        try:
            page.wait_for_function('() => window.__spoken.length >= 3', timeout=12000)
        except Exception:
            pass
        seq = page.evaluate('() => window.__spoken.slice(0, 3)')
        check('🎧 Hands-free sequence per item: English 1.0x (en-US) → meaning 1.0x in the UI voice (ko-KR) → English 0.8x (en-US)',
              len(seq) == 3 and seq[0]['r'] == 1 and seq[0]['l'] == 'en-US' and seq[1]['r'] == 1 and seq[1]['l'] == 'ko-KR' and seq[1]['t'] != seq[0]['t'] and abs(seq[2]['r'] - 0.8) < 0.01 and seq[2]['l'] == 'en-US' and seq[2]['t'] == seq[0]['t'], seq)
        try:
            page.wait_for_function('() => window.MalPopEN.handsfreeState().idx >= 1', timeout=15000)
        except Exception:
            pass
        check('🎧 Hands-free auto-advances to the next item after the 0.8s gaps (idx 0 → 1, meta 2/N)', page.evaluate('() => window.MalPopEN.handsfreeState().idx') >= 1 and '2/' in page.evaluate("() => document.getElementById('hfMeta').textContent").replace(',', ''))
        page.locator('#hfStopBtn').click(); page.wait_for_timeout(120)
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(200)
        page.evaluate('() => window.MalPopEN._setPro(false)'); page.wait_for_timeout(200)

        # ───────── 10. 🔁 Review Notebook (SRS 1·3·7·14) ─────────
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(150)
        # a saved card's first review is 1 day later → move its due date to today to exercise the review flow
        page.evaluate('''() => { const k = 'malpop_en_srs_v1'; const s = JSON.parse(localStorage.getItem(k)); s.items['v:voc-greet-01'].due = %s; localStorage.setItem(k, JSON.stringify(s)); window.MalPopEN.srsLoad(); window.MalPopEN.renderQuest(); }''' % json.dumps(today.isoformat()))
        page.wait_for_timeout(150)
        page.locator('[data-open-srs]').first.click(); page.wait_for_timeout(250)
        check('Review Notebook modal opens with the due card (voc-greet-01) + front word hidden meaning + Show button',
              page.locator('#srsModal').is_visible() and page.locator('.srs-card').count() == 1 and page.locator('[data-srs-show]').count() == 1
              and page.locator('.srs-mean').count() == 0)
        page.locator('[data-srs-show]').click(); page.wait_for_timeout(180)
        check('Reveal shows meaning + "기억했어요 / 아직 헷갈려요" buttons', page.locator('.srs-mean').count() == 1 and page.locator('[data-srs-good]').count() == 1 and page.locator('[data-srs-bad]').count() == 1)
        page.locator('[data-srs-good]').click(); page.wait_for_timeout(220)
        st1 = page.evaluate('() => window.MalPopEN.srsLoad().items["v:voc-greet-01"]')
        plus3 = (today + timedelta(days=3)).isoformat()
        check('Got it → box 0→1, next review moves +3 days (SRS 1·3·7·14 ladder: 1 day → 3 → 7 → 14), seen=1', st1 and st1['box'] == 1 and st1['due'] == plus3 and st1['seen'] == 1, st1)
        page.locator('[data-srs-next]').click(); page.wait_for_timeout(200)
        check('Round complete → done screen shows reviewed count + Close button', page.locator('.srs-done').count() == 1 and '1' in page.locator('.srs-done').inner_text())
        page.locator('#srsModal [data-close="srsModal"]').last.click(); page.wait_for_timeout(150)
        check('SRS modal closes; quest SRS badge resets to "오늘 복습 없음"', not page.locator('#srsModal').is_visible() and '오늘 복습 없음' in page.locator('#questBar').inner_text(),
              page.locator('#questBar').inner_text()[:80])

        # ───────── 11. 🌡️ Vibe Lab Quiz ─────────
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(200)
        page.locator('#vibeLabBtn').click(); page.wait_for_timeout(300)
        qt = page.evaluate('''() => { const st = window.MalPopEN.tqState(); if (!st || st.gated || st.done) return null; const q = st.queue[st.idx]; const correct = q.mode === 'say' ? q.opts.indexOf(q.target) : q.target; return { mode: q.mode, target: q.target, correct: correct, n: st.queue.length, idx: st.idx }; }''')
        check('Vibe Lab Quiz opens from Vibe tab: 5 active questions · 3 temperature options · situation + prompt shown',
              page.locator('#vibeLabModal').is_visible() and qt and qt['n'] == 5 and page.locator('.tq-opt').count() == 3 and page.locator('.tq-sit').count() == 1, qt)
        wrong = (qt['correct'] + 1) % 3
        page.locator(f'.tq-opt[data-tq-pick="{wrong}"]').click(); page.wait_for_timeout(250)
        set_id = page.evaluate('() => window.MalPopEN.tqState().queue[window.MalPopEN.tqState().idx].set.id')
        srs_keys = page.evaluate('() => Object.keys(window.MalPopEN.srsLoad().items)')
        check('Vibe Lab wrong answer: correct option highlighted · Vibe point explanation · 3-temperature comparison · listen buttons · auto-saved to Review Notebook',
              page.locator('.tq-opt.is-correct').count() == 1 and page.locator('.tq-fb.is-bad').count() == 1
              and page.locator('.tq-cmp-row').count() == 3 and page.locator('.tq-why').count() == 1
              and any(k.startswith('vb:' + set_id) for k in srs_keys), (list(srs_keys)[-3:]))
        page.locator('[data-tq-save]').click(); page.wait_for_timeout(150)
        page.locator('[data-tq-save]').click(); page.wait_for_timeout(150)
        check('Vibe Lab "⭐ 이 세트 담기" button works (stays saved)', page.locator('[data-tq-save]').get_attribute('aria-pressed') == 'true')
        page.locator('[data-tq-next]').click(); page.wait_for_timeout(200)
        for _ in range(4):
            c = page.evaluate('''() => { const st = window.MalPopEN.tqState(); if (!st || st.done) return -1; const q = st.queue[st.idx]; return q.mode === 'say' ? q.opts.indexOf(q.target) : q.target; }''')
            if c < 0: break
            page.locator(f'.tq-opt[data-tq-pick="{c}"]').click(); page.wait_for_timeout(140)
            page.locator('[data-tq-next]').click(); page.wait_for_timeout(160)
        check('Vibe Lab completes a 5-question round → result card (score x / 5) + Pro practice button + Close',
              page.locator('.tq-done').count() == 1 and '/ 5' in page.locator('.tq-done').inner_text() and page.locator('[data-tq-practice]').count() == 1,
              page.locator('.tq-done').inner_text()[:60])
        page.locator('#vibeLabModal [data-close="vibeLabModal"]').last.click(); page.wait_for_timeout(150)
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(200)
        check('💘 Love & Rizz view: 200 lines · 5 groups + Saved pills · 12 cards on page 1', page.locator('.rz-card').count() == 12 and page.locator('#rizzPills .pill').count() == 7
              and '200' in page.locator('#rizzPills .pill').first.inner_text(),
              (page.locator('.rz-card').count(), page.locator('#rizzPills .pill').count(), page.locator('#rizzPills .pill').first.inner_text()))
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(150)
        vb1 = page.locator('.vb-card').first
        check('Vibe Slider card: scene + 3 temperature stops + range slider + level stage + Review button',
              vb1.locator('.vb-scene').count() == 1 and vb1.locator('.vb-stop').count() == 3 and vb1.locator('.vb-range').count() == 1
              and vb1.locator('.vb-stage').count() == 1 and vb1.locator('.srs-add').count() == 1)

        # ───────── 12. Quiz: 5 levels; wrong → auto SRS ─────────
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(200)
        check('Quiz: 5 level cards render', page.locator('.quiz-lv').count() == 5)
        page.locator('.quiz-lv').first.click(); page.wait_for_timeout(250)
        check('Quiz: LV1 starts with 8 questions + progress bar', page.evaluate('() => window.MalPopEN.state.quiz.qs.length') == 8 and page.locator('#quizPlay').is_visible())
        before = page.evaluate('() => Object.keys(window.MalPopEN.srsLoad().items).filter(k => k.indexOf("v:") === 0 && k !== "v:voc-greet-01").length')
        wi = page.evaluate('() => { const q = window.MalPopEN.state.quiz.qs[0]; return (q.correct + 1) % q.options.length; }')
        page.locator(f'#quizPlay [data-qz-opt="{wi}"]').click(); page.wait_for_timeout(200)
        after = page.evaluate('() => Object.keys(window.MalPopEN.srsLoad().items).filter(k => k.indexOf("v:") === 0 && k !== "v:voc-greet-01")')
        check('Quiz wrong answer feedback + auto-saves the word to the Review Notebook', page.locator('.qz-feedback.is-no').count() == 1 and len(after) == before + 1, after)
        page.locator('[data-quiz-back]').click(); page.wait_for_timeout(150)

        # ───────── 13. 10-language switch ─────────
        lang_ok = True; lang_details = {}
        for lg in L10:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(190)
            info = page.evaluate('''() => {
                const body = document.body.innerText || '';
                const undef = (body.match(/undefined/g) || []).length;
                const empties = [...document.querySelectorAll('[data-i18n],[data-i18n-html]')].filter(e => !e.textContent.trim()).length;
                return { lang: document.documentElement.lang, wp: document.querySelector('.wp-txt').textContent,
                         hero: document.getElementById('heroSub').textContent, tab: document.querySelector('#tab-patterns').textContent,
                         tabQ: document.querySelector('#tab-quiz').textContent, ph: document.getElementById('vocSearch').placeholder,
                         undef: undef, empties: empties };
            }''')
            lang_details[lg] = info
            if info['lang'] != lg or info['wp'] != 'en.malpop.com · v2.2' or '4,000' not in info['hero'] or '200' not in info['hero'] or '315' not in info['hero'] or '600' not in info['hero'] or info['undef'] or info['empties']:
                lang_ok = False
        check('10 UI languages switch: html lang · hero counts translated · 0 "undefined" · 0 empty labels', lang_ok,
              {k: (v['hero'][:34], v['undef'], v['empties']) for k, v in lang_details.items()})
        check('Language switch updates tab labels + search placeholders in every language (10 distinct Patterns labels · 10 distinct placeholders · 8+ distinct Quiz labels)',
              len({v['tab'] for v in lang_details.values()}) == 10 and len({v['ph'] for v in lang_details.values()}) == 10
              and len({v['tabQ'] for v in lang_details.values()}) >= 8)
        page.locator('.lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(150)

        # ───────── 14. Pro QA toggle ─────────
        locked0 = {}
        for tab, sel in (('vocab', '.voc-card.is-locked'), ('patterns', '.pat-card.is-locked'), ('survival', '.surv-card.is-locked'),
                         ('regional', '.cmp-card.is-locked'), ('textbook', '.tb-card.is-locked'), ('vibe', '.vb-card.is-locked'),
                         ('business', '.bz-card.is-locked'), ('humor', '.hm-card.is-locked'), ('literal', '.lt-card.is-locked'), ('connectors', '.gw-card.is-locked'), ('drama', '.dr-card.is-locked')):
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(220)
            locked0[tab] = page.locator(sel).count()
        check('Without Pro: PRO cards are locked on every tab incl. v2.0 Business · Humor · Literal · Glue Words + v2.2 US Drama (gating works)', all(n > 0 for n in locked0.values()), locked0)
        page.evaluate('() => window.MalPopEN._setPro(true)'); page.wait_for_timeout(250)
        locked = {}
        for tab, sel in (('vocab', '.voc-card.is-locked'), ('patterns', '.pat-card.is-locked'), ('survival', '.surv-card.is-locked'),
                         ('regional', '.cmp-card.is-locked'), ('textbook', '.tb-card.is-locked'), ('vibe', '.vb-card.is-locked'),
                         ('business', '.bz-card.is-locked'), ('humor', '.hm-card.is-locked'), ('literal', '.lt-card.is-locked'), ('connectors', '.gw-card.is-locked'), ('drama', '.dr-card.is-locked')):
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(220)
            locked[tab] = page.locator(sel).count()
        check('QA preview: unlock everything → 0 locked cards in every tab (incl. v2.0 packs + v2.2 US Drama)', all(n == 0 for n in locked.values()), locked)
        page.evaluate('() => window.MalPopEN._setPro(false)'); page.wait_for_timeout(220)
        page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(220)
        check('QA preview off restores gating (textbook 288 locked)', page.locator('.tb-card.is-locked').count() == 288)

        # ───────── 15. Zero FREE claim text + zero brand names across tabs × 10 languages ─────────
        hits = []
        for lg in L10:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(140)
            for tab in TABS:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(100)
                txt = page.locator('body').inner_text()
                m = BANNED.search(txt)
                if m: hits.append((lg, tab, m.group(0)))
        check('Zero FREE / 무료 / gratis / 無料 / 免費 / 免费 claim text (10 languages × 13 tabs)', len(hits) == 0, hits[:5])
        brand_hits = []
        for lg in ['ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(140)
            for tab in TABS:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(90)
                txt = page.locator('body').inner_text()
                m = BRANDS.search(txt)
                if m: brand_hits.append((lg, tab, m.group(0)))
        check('Zero third-party brand names (Duolingo · HelloTalk · Cake Speak · LingoDeer · Babbel · Rosetta · Memrise · Teuida) in UI', len(brand_hits) == 0, brand_hits[:5])
        page.locator('.lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(150)

        # ───────── 16. 3-minute quest completion (listen 3 + save + quiz → flame) ─────────
        page.evaluate('''() => { const q = JSON.parse(localStorage.getItem('malpop_en_quest_v2') || '{}'); q.listen = 2; q.save = 1; q.quiz = 1; q.date = localStorage.getItem('malpop_en_quest_day') || q.date; localStorage.setItem('malpop_en_quest_v2', JSON.stringify(q)); }''')
        page.locator('.mode-tab[data-tab="pron"]').click(); page.wait_for_timeout(120)
        page.locator('.lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
        page.evaluate('() => window.MalPopEN.questStep("listen")'); page.wait_for_timeout(200)
        qj = page.evaluate('() => JSON.parse(localStorage.getItem("malpop_en_quest_v2"))')
        check('Daily 3-min quest: completing listen 3 + save + quiz marks today 🔥 on the flame calendar and starts/continues the streak',
              qj.get('streak', 0) >= 1 and list((qj.get('calendar') or {}).values()).count(1) >= 1 and '3 / 3' in page.locator('#questBar').inner_text(),
              (qj.get('streak'), qj.get('calendar'), page.locator('#questBar').inner_text()[:70]))
        check('Flame freeze ticket shown (weekly auto-refill, 1 per week) + 7-day calendar',
              page.locator('#questFreeze').count() == 1 and page.locator('#questBar .quest-day').count() == 7)

        # ───────── 17. Desktop 1280×900 ─────────
        dctx2 = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='ko-KR', color_scheme='dark')
        dp_page = dctx2.new_page()
        dp_page.on('console', lambda m: console_errors.append('D:' + m.text) if m.type == 'error' else None)
        dp_page.on('pageerror', lambda e: page_errors.append('D:' + str(e)))
        dp_page.on('requestfailed', lambda r: failed_requests.append(r.url))
        dp_page.goto(base, wait_until='load'); dp_page.wait_for_selector('.pr-tile')
        dp_page.wait_for_function('() => window.MalPopEN.vocabReady()', timeout=15000)
        dover = {}
        for tab in TABS:
            dp_page.locator(f'.mode-tab[data-tab="{tab}"]').click(); dp_page.wait_for_timeout(140)
            dover[tab] = overflow(dp_page)
        dover['rizz'] = None
        dp_page.locator('.mode-tab[data-tab="vibe"]').click(); dp_page.wait_for_timeout(120)
        dp_page.locator('#vibeSegRizz').click(); dp_page.wait_for_timeout(160)
        dover['rizz'] = overflow(dp_page)
        dp_page.locator('#vibeSegSlider').click(); dp_page.wait_for_timeout(120)
        check('Desktop 1280×900 · no horizontal overflow on all 13 tabs + Rizz view', all(no_overflow(o) for o in dover.values() if o), dover)
        dlay = dp_page.evaluate('''() => { const g = document.querySelector('.mode-tabs'); const cs = getComputedStyle(g).gridTemplateColumns.split(' ').length; const ts = [...document.querySelectorAll('.mode-tab')].map(b => { const r = b.getBoundingClientRect(); const one = document.querySelector('.mode-tab[data-tab="pron"]').getBoundingClientRect().width; const span = Math.round(r.width / one); return { t: b.getAttribute('data-tab'), y: Math.round(r.y), span: span }; }); const rows = {}; ts.forEach(o => { (rows[o.y] = rows[o.y] || []).push(o); }); const rk = Object.keys(rows).sort((a, b) => a - b); return { n: ts.length, cols: cs, rows: rk.map(k => ({ sum: rows[k].reduce((s, o) => s + o.span, 0), tabs: rows[k].map(o => o.t + ':' + o.span) })) }; }''')
        check('v2.2 desktop 13-tab grid stays symmetric: 6 columns tiled exactly — 6 + (4 + connectors span 2) + (drama span 3 · quiz span 3)',
              dlay['n'] == 13 and dlay['cols'] == 6 and len(dlay['rows']) == 3 and all(r['sum'] == 6 for r in dlay['rows'])
              and dlay['rows'][1]['tabs'][-1] == 'connectors:2' and dlay['rows'][2]['tabs'] == ['drama:3', 'quiz:3'], dlay)
        check('Desktop 1280×900 · zero broken images', len(broken_imgs(dp_page)) == 0, broken_imgs(dp_page))
        check('Desktop 1280×900 · dark emulation keeps cream background (#FBF5EA) on html + body',
              dp_page.evaluate('() => getComputedStyle(document.documentElement).backgroundColor') == 'rgb(251, 245, 234)'
              and dp_page.evaluate('() => getComputedStyle(document.body).backgroundColor') == 'rgb(244, 236, 221)')
        nt = dp_page.evaluate('''() => { const els = [...document.querySelectorAll('[lang="en"]')]; return { n: els.length, ok: els.every(e => e.getAttribute('translate') === 'no' && e.classList.contains('notranslate')) }; }''')
        check('Every English (lang="en") node on the desktop page carries notranslate + translate="no"', nt['ok'], nt)

        # ───────── 18. Screenshots for the preview ─────────
        shots = {}
        if not args.no_preview:
            sdir = os.path.join(OUTDIR, 'shots'); os.makedirs(sdir, exist_ok=True)
            dp_page.locator('.lang-btn[data-lang="ja"]').click(); dp_page.wait_for_timeout(200)
            dp_page.locator('.mode-tab[data-tab="connectors"]').click(); dp_page.wait_for_timeout(350)
            _pt_ja = "(t) => { const p = document.getElementById('panel-' + t); if (p) window.scrollTo(0, Math.max(0, p.getBoundingClientRect().top + window.scrollY - 10)); }"
            dp_page.evaluate(_pt_ja, 'connectors'); dp_page.wait_for_timeout(200)
            shots['d_ja_glue'] = os.path.join(sdir, 'd_ja_glue.png'); dp_page.screenshot(path=shots['d_ja_glue'])
            dp_page.locator('.mode-tab[data-tab="drama"]').click(); dp_page.wait_for_timeout(700)
            dp_page.evaluate(_pt_ja, 'drama'); dp_page.wait_for_timeout(200)
            shots['d_ja_drama'] = os.path.join(sdir, 'd_ja_drama.png'); dp_page.screenshot(path=shots['d_ja_drama'])
            dp_page.locator('.lang-btn[data-lang="ko"]').click(); dp_page.wait_for_timeout(150)
            dp_page.locator('.mode-tab[data-tab="pron"]').click(); dp_page.wait_for_timeout(180)
            dp_page.evaluate('() => window.scrollTo(0, 0)'); dp_page.wait_for_timeout(150)
            shots['d_hero'] = os.path.join(sdir, 'd_hero.png'); dp_page.screenshot(path=shots['d_hero'])
            def _pt(tname):
                dp_page.evaluate("(t) => { const p = document.getElementById('panel-' + t); if (p) window.scrollTo(0, Math.max(0, p.getBoundingClientRect().top + window.scrollY - 10)); }", tname)
                dp_page.wait_for_timeout(160)
            for tname, wt in (('vocab', 300), ('patterns', 600), ('survival', 300), ('regional', 700), ('connectors', 500), ('business', 500), ('humor', 500), ('literal', 500)):
                dp_page.locator(f'.mode-tab[data-tab="{tname}"]').click(); dp_page.wait_for_timeout(wt)
                _pt(tname)
                shots['d_' + tname] = os.path.join(sdir, 'd_' + tname + '.png'); dp_page.screenshot(path=shots['d_' + tname])
            dp_page.locator('.mode-tab[data-tab="drama"]').click(); dp_page.wait_for_timeout(700)
            _pt('drama')
            shots['d_ko_drama'] = os.path.join(sdir, 'd_ko_drama.png'); dp_page.screenshot(path=shots['d_ko_drama'])
            # Vibe Lab quiz with feedback
            dp_page.locator('.mode-tab[data-tab="vibe"]').click(); dp_page.wait_for_timeout(180)
            dp_page.locator('#vibeLabBtn').click(); dp_page.wait_for_timeout(280)
            qt2 = dp_page.evaluate('''() => { const st = window.MalPopEN.tqState(); const q = st.queue[st.idx]; return { c: q.mode === 'say' ? q.opts.indexOf(q.target) : q.target }; }''')
            dp_page.locator(f'.tq-opt[data-tq-pick="{(qt2["c"] + 1) % 3}"]').click(); dp_page.wait_for_timeout(280)
            shots['d_vibelab'] = os.path.join(sdir, 'd_vibelab.png'); dp_page.screenshot(path=shots['d_vibelab'])
            dp_page.locator('#vibeLabModal [data-close="vibeLabModal"]').last.click(); dp_page.wait_for_timeout(180)
            # SRS modal
            dp_page.locator('.mode-tab[data-tab="vocab"]').click(); dp_page.wait_for_timeout(160)
            dp_page.locator('#vibeLabModal').evaluate('el => { el.hidden = true; }')
            dp_page.evaluate('''() => window.MalPopEN.srsAdd({ id: 'v:voc-time-03', ko: 'schedule', rom: 'skejool', meaning: '일정', src: 'vocab' }, { toast: false })''')
            dp_page.evaluate('''() => window.MalPopEN.srsAdd({ id: 's:sv-hotel-02', ko: 'Could I get a late check-out?', rom: '', meaning: 'Ask for a later check-out time.', src: 'survival' }, { toast: false })''')
            dp_page.evaluate('''() => { const k = 'malpop_en_srs_v1'; const s = JSON.parse(localStorage.getItem(k)); Object.keys(s.items).forEach(id => { s.items[id].due = %s; }); localStorage.setItem(k, JSON.stringify(s)); window.MalPopEN.srsLoad(); window.MalPopEN.renderQuest(); }''' % json.dumps(today.isoformat()))
            dp_page.locator('[data-open-srs]').first.click(); dp_page.wait_for_timeout(250)
            dp_page.locator('[data-srs-show]').click(); dp_page.wait_for_timeout(200)
            shots['d_srs'] = os.path.join(sdir, 'd_srs.png'); dp_page.screenshot(path=shots['d_srs'])
            dp_page.locator('[data-srs-good]').click(); dp_page.wait_for_timeout(220)
            dp_page.locator('#srsModal [data-close="srsModal"]').last.click(); dp_page.wait_for_timeout(150)

            # Mobile screenshots
            mp = ctx.new_page()
            mp.goto(base, wait_until='load'); mp.wait_for_selector('.pr-tile'); mp.wait_for_timeout(300)
            mp.screenshot(path=os.path.join(sdir, 'm_hero.png')); shots['m_hero'] = os.path.join(sdir, 'm_hero.png')
            mp.locator('.mode-tab[data-tab="survival"]').click(); mp.wait_for_timeout(250)
            mp.evaluate('() => window.scrollTo(0, 300)'); mp.wait_for_timeout(200)
            mp.screenshot(path=os.path.join(sdir, 'm_survival.png')); shots['m_survival'] = os.path.join(sdir, 'm_survival.png')
            mp.evaluate('() => window.scrollTo(0, 0)'); mp.wait_for_timeout(150)
            mp.locator('#vibeLabBtn').evaluate('() => {}')
            mp.locator('.mode-tab[data-tab="vibe"]').click(); mp.wait_for_timeout(200)
            mp.evaluate("() => { try { localStorage.removeItem('malpop_en_vibelab_v1'); } catch (e) {} }")
            mp.locator('#vibeLabBtn').click(); mp.wait_for_timeout(300)
            qm = mp.evaluate('''() => { const st = window.MalPopEN.tqState(); const q = st.queue[st.idx]; return { c: q.mode === 'say' ? q.opts.indexOf(q.target) : q.target }; }''')
            mp.locator(f'.tq-opt[data-tq-pick="{(qm["c"] + 1) % 3}"]').click(); mp.wait_for_timeout(280)
            mp.screenshot(path=os.path.join(sdir, 'm_vibelab.png')); shots['m_vibelab'] = os.path.join(sdir, 'm_vibelab.png')
            mp.locator('#vibeLabModal [data-close="vibeLabModal"]').last.click(); mp.wait_for_timeout(150)
            mp.locator('.lang-btn[data-lang="ko"]').click(); mp.wait_for_timeout(150)
            mp.locator('.mode-tab[data-tab="drama"]').click(); mp.wait_for_timeout(700)
            mp.evaluate("() => { const el = document.getElementById('drBanner'); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 10)); }"); mp.wait_for_timeout(200)
            mp.screenshot(path=os.path.join(sdir, 'm_drama_ko.png')); shots['m_drama_ko'] = os.path.join(sdir, 'm_drama_ko.png')
            mp.locator('.lang-btn[data-lang="ja"]').click(); mp.wait_for_timeout(300)
            mp.screenshot(path=os.path.join(sdir, 'm_drama_ja.png')); shots['m_drama_ja'] = os.path.join(sdir, 'm_drama_ja.png')
            mp.locator('.lang-btn[data-lang="ko"]').click(); mp.wait_for_timeout(150)
            mp.close()

        # ───────── 19. privacy page ─────────
        pp_page = dctx2.new_page()
        pperr = []
        pp_page.on('pageerror', lambda e: pperr.append(str(e)))
        pp_page.goto(f'http://127.0.0.1:{port}/privacy.html', wait_until='load')
        ptext = pp_page.evaluate('() => document.body.textContent')
        pp_langs = pp_page.locator('[data-privacy-card]').count()
        lang_ok_pp = True
        for lg in L10:
            pp_page.locator(f'[data-privacy-lang="{lg}"]').click(); pp_page.wait_for_timeout(70)
            vis = pp_page.locator(f'[data-privacy-card="{lg}"]').is_visible()
            if not vis: lang_ok_pp = False
        pp_page.locator('[data-privacy-lang="ko"]').click(); pp_page.wait_for_timeout(100)
        pp_body_bg = pp_page.evaluate('() => getComputedStyle(document.body).backgroundColor')
        check('privacy.html loads · 10 learner-language cards (+EN) · v1.0 · all 10 language buttons work · cream #FBF5EA even in dark emulation',
              pp_langs == 11 and 'v1.0' in ptext and lang_ok_pp and '개인정보' in ptext and 'プライバシー' in ptext and '隐私' in ptext
              and not pperr and pp_body_bg == 'rgb(251, 245, 234)', (pp_langs, pp_body_bg, pperr[:2]))

        # ───────── 20. i18n dictionary parity (static, parsed from app.js) ─────────
        aj = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read().split('\n')
        ij = {}
        i0 = [i for i, l in enumerate(aj) if l.strip().startswith('var I18N = {')][0]
        for ln in aj[i0 + 1:i0 + 11]:
            raw = ln.strip().rstrip(',')
            lg = raw.split('"')[1]
            ij[lg] = json.loads(raw[raw.index(': ') + 2:])
        k0 = set(ij['ko'])
        parity = all(set(ij[l]) == k0 and all(str(v).strip() for v in ij[l].values()) for l in L10)
        v11keys = [k for k in ('micAria', 'micListening', 'micDenied', 'micUnsupported', 'handsfreeBtn', 'handsfreeNow', 'handsfreeTrialToast', 'proNoteMic', 'proNoteHandsfree', 'klookTitle', 'klookSub', 'klookBtn', 'klookNote', 'vocLoading') if k in k0]
        v20keys = [k for k in ('tabBusiness', 'tabHumor', 'tabLiteral', 'tabConnectors', 'bizTitle', 'bizSub', 'bizTipTag', 'humTitle', 'humSub', 'humSaid', 'humLiteral', 'humReal', 'humNunchi', 'litTitle', 'litSub', 'litWrong', 'litRight', 'litWhy', 'litCount', 'connTitle', 'connSub', 'connGuideTitle', 'connGuideBody', 'connEasy', 'connExample', 'gwCount', 'proNoteBusiness', 'proNoteHumor', 'proNoteLiteral', 'proNoteConnectors', 'gsBusiness', 'gsHumor', 'gsLiteral', 'gsConnectors', 'srcBusiness', 'srcHumor', 'srcLiteral', 'srcConnectors') if k in k0]
        v22keys = [k for k in ('tabDrama', 'dramaTitle', 'dramaSub', 'dramaSay', 'dramaMeaning', 'dramaSit', 'proNoteDrama', 'gsDrama', 'srcDrama') if k in k0]
        check('i18n dictionary: 10 languages × %d keys · identical key sets · 0 empty values · all 14 v1.1 keys + 38 v2.0 keys + 9 v2.2 keys present' % len(k0), parity and len(ij) == 10 and len(v11keys) == 14 and len(v20keys) == 38 and len(v22keys) == 9, (len(k0), len(v11keys), len(v20keys), len(v22keys)))

        # ───────── 20b. v2.1 new data hygiene ─────────
        new_files = ['data-vocab-pack2.js', 'data-survival-pack2.js', 'data-regional-3.js', 'data-textbook-2.js', 'data-business-200.js', 'data-connectors-pack2.js', 'data-connectors-100.js', 'data-drama-600.js']
        bad_hits, undef_hits, krw_hits = [], [], []
        for fn in new_files:
            t = open(os.path.join(ROOT, fn), encoding='utf-8').read()
            m = BANNED.search(t)
            if m: bad_hits.append((fn, m.group(0)))
            if 'undefined' in t: undef_hits.append(fn)
            if '크룩' in t: krw_hits.append(fn)
        check('v2.1/v2.2 new/updated data files (incl. data-drama-600.js): 0 FREE/무료 claim text · 0 "undefined" · 0 "크룩" typo', not bad_hits and not undef_hits and not krw_hits, (bad_hits, undef_hits, krw_hits))

        # ───────── 21. errors ─────────
        check('Zero console errors', len(console_errors) == 0, console_errors[:4])
        check('Zero uncaught page errors', len(page_errors) == 0, page_errors[:4])
        check('Zero failed network requests', len(failed_requests) == 0, failed_requests[:4])

        # ───────── 22. Stitched preview ─────────
        if not args.no_preview and shots:
            try:
                from PIL import ImageDraw, ImageFont
                _f = ImageFont.truetype('/workspace/tmp/kr_book_zh_2027/build/assets/fonts/NotoSansKR-700.ttf', 16)
                _ft = ImageFont.truetype('/workspace/tmp/kr_book_zh_2027/build/assets/fonts/NotoSansKR-700.ttf', 19)
                W = 2000; pad = 20; gap = 14
                cw = (W - pad * 2 - gap) // 2; ch = int(cw * 900 / 1280)
                # mobile shots: 390×844 dpr2 → 780×1688
                mw = 300; mh = int(mw * 844 / 390)
                m_gap = (W - pad * 2 - mw * 3) // 2
                desk = [('d_hero', 'Hero · 10-language switcher · v2.2 counts (4,000 words · 3,000 patterns · 600 US drama · 10,660 search)'),
                        ('d_ko_drama', '🇰🇷 ko UI · 🎬 US Drama & Sitcom 600 — 6 genres × 100 · 30 SAMPLE / 570 PRO'),
                        ('d_ja_drama', '🇯🇵 ja UI · 🎬 Drama 600 — meaning + situation tip in Japanese'),
                        ('d_ja_glue', '🇯🇵 ja UI · Glue Words 315 — easy meaning in Japanese'),
                        ('d_patterns', 'Core Patterns 3,000 (3 × 1,000 · +1,800 lazy chunk · 6,000 examples)'),
                        ('d_vocab', 'Vocab 4,000 (20 × 200 · +pack2 lazy 1,000) + hands-free button'),
                        ('d_survival', 'Survival 1,000 (11 situations · +440 lazy) + Klook (클룩) + 911 · 999 · 112'),
                        ('d_connectors', 'Glue Words 315 (+215 · easy meaning localized in 10 UI languages)'),
                        ('d_business', 'Business English 200 (5 × 40 · +60 · localized tips in 10 UI languages)'),
                        ('d_vibelab', 'Vibe Lab Quiz — 3 temperatures + why + comparison + auto SRS')]
                desk = desk[:10]
                rows_top = (len(desk) + 1) // 2
                block_top = 78 + rows_top * (ch + 34)
                H = block_top + mh + 60 + pad
                canvas = _I.new('RGB', (W, H), (251, 245, 234))
                dr = ImageDraw.Draw(canvas)
                dr.rectangle([0, 0, W, 10], fill=(255, 94, 26))
                dr.text((pad, 26), 'MalPop English v2.2 — en.malpop.com · local preview (1280×900 desktop + 390×844 mobile)', fill=(21, 36, 63), font=_ft)
                for i, (k, cap) in enumerate(desk):
                    x = pad + (i % 2) * (cw + gap); y = 78 + (i // 2) * (ch + 34)
                    im = _I.open(shots[k]).convert('RGB').resize((cw, ch), _I.LANCZOS)
                    canvas.paste(im, (x, y)); dr.text((x + 4, y - 21), cap, fill=(120, 80, 60), font=_f)
                mob = [('m_drama_ko', 'Mobile 390 · 🇰🇷 ko · US Drama 600 (+ 13-tab symmetric grid)'), ('m_drama_ja', 'Mobile 390 · 🇯🇵 ja · Drama 600'), ('m_vibelab', 'Mobile · Vibe Lab Quiz')]
                for i, (k, cap) in enumerate(mob):
                    x = pad + i * (mw + m_gap); y = block_top
                    im = _I.open(shots[k]).convert('RGB').resize((mw, mh), _I.LANCZOS)
                    canvas.paste(im, (x, y)); dr.text((x + 4, y - 21), cap, fill=(120, 80, 60), font=_f)
                canvas.save(PREVIEW, optimize=True)
                print('preview written:', PREVIEW, canvas.size)
            except Exception as e:
                print('preview skipped:', e)
        browser.close()
    srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print(f'\n=== LOCAL SUMMARY: {passed}/{total} checks passed ===')
    with open(args.report, 'w', encoding='utf-8') as f:
        f.write(f'MalPop English v2.2 LOCAL QA — {passed}/{total} PASS · {time.strftime("%Y-%m-%d %H:%M:%S")}\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)

if __name__ == '__main__':
    main()
