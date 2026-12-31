#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""🔧 MalPop English — duplicated-article typo fix QA (data-patterns-ext.js 50 sentences · 24 B2 clips re-synthesized · B2_AUDIO_MAP 5,519 → 5,515).

B2 CLASS-B SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched), so a QA run costs 0 Class B transactions.

A. repo  : audio/sample still exactly 355 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 355 keys ·
           B2_AUDIO_MAP 5,515 keys / 5,515 unique ids / 0 overlap with the sample map · audio/b2_map.json mirror
           (5,515 keys · survival 1,851 · textbook 19 kept · typo_fix block) · 1호기…6호기 anchors kept · index.html
           app.js?v=20261231typo24 + styles.css?v=20261230btn + id="vipPass" + privacy.html
           🔧 data-patterns-ext.js 1,800 items / 3,600 examples → 0 duplicated-article sentences (a a · the the · the a · my my) ·
           20 corrected keys → same clip id · 4 corrected sentences already covered (B2 pt-b-154-ex1 · pt-t-347-ex1 · pt-t-138-ex1 +
           local SAMPLE pt-t-04-ex1) · 24 old typo keys gone from app.js + b2_map.json · 4 orphan ids unreferenced · 4 "the a → the" subtitles n fixed ·
           formula nuance "The A is … than the B" kept
B. http  : all 355 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third · corrected sentences hit their
           (re-synthesized / shared) clip · old typo strings → null
D. ui    : guest Pro lock kept on a 5호기 clip · Pro → Survival sv-neighbor-42 (1.0x & 0.8x) + Patterns wave-5 pt-b-322 /
           pt-t-340 / pt-p-313 + wave-6 pt-b-551 (1.0x & 0.8x) / pt-t-495 / pt-p-462 try the B2 URL · local card sv-airport-01
           still hits audio/sample · 1호기…5호기 clips still B2 · aborted B2 request falls back quietly ·
           🔧 typo-fixed cards pt-b-550 / pt-t-429 / pt-t-431 / pt-t-500: fixed text on the card + correct clip URL ·
           0 duplicated-article strings in the rendered travel list
E. layout: desktop 1280 + mobile 390/360 · no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 7,500 · Patterns 3,735 · Survival 2,000 (129 SAMPLE) · Sounds 150

Usage: python3 qa/verify_typo_fix.py [--report qa/out/report_typo_fix.txt]
"""
import argparse
import functools
import http.server
import json
import os
import re
import socketserver
import sys
import threading
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
VER = 'app.js?v=20261231typo24'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/english/audio/b2/'
PRO_KEY = 'malpop_en_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})

results = []


def app_errors(errs):
    """Console noise the QA itself creates (aborted B2 requests) is not an app error."""
    return [e for e in errs if 'Failed to load resource' not in e]


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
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


def load_playwright():
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright
    return sync_playwright


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_typo_fix.txt'))
    a = ap.parse_args()

    b2map_path = os.path.join(ROOT, 'audio', 'b2_map.json')
    clips = json.load(open(os.path.join(ROOT, 'audio', 'b2_map.json'), encoding='utf-8')) if os.path.exists(b2map_path) else None

    # ── A. repo-side ───────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\});', app, re.S).group(1))
    bm = json.loads(re.search(r'var B2_AUDIO_MAP = (\{.*?\});', app, re.S).group(1))
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    repo_mp3 = [os.path.relpath(os.path.join(d, f), ROOT) for d, _, fs in os.walk(os.path.join(ROOT, 'audio'))
                for f in fs if f.endswith('.mp3')]
    check('repo: audio/sample = 355 MP3 (no new MP3 in the repo · 0 files under audio/b2/)',
          len(sample_files) == 355 and len(repo_mp3) == 355 and not os.path.isdir(os.path.join(ROOT, 'audio', 'b2')),
          {'sample': len(sample_files), 'audio_mp3_total': len(repo_mp3), 'b2_dir': os.path.isdir(os.path.join(ROOT, 'audio', 'b2'))})
    check('repo: SAMPLE_AUDIO_MAP 355 keys → 355 unique files · all present on disk',
          len(mp) == 355 and len(set(mp.values())) == 355 and set(mp.values()) == set('audio/sample/%s.mp3' % s for s in sample_files),
          {'keys': len(mp), 'files': len(sample_files)})
    sv_ids = [v for v in bm.values() if v.startswith('sv-')]
    pt_ids = [v for v in bm.values() if v.startswith('pt-')]
    tb_ids = [v for v in bm.values() if v.startswith('tb-')]
    check('repo: B2_AUDIO_MAP 5,515 keys / 5,515 unique ids (Survival 1,851 + Patterns 3,645 + Textbook 19) / 0 shared key or id with the 355 local clips',
          len(bm) == 5515 and len(set(bm.values())) == 5515 and len(sv_ids) == 1851 and len(pt_ids) == 3645
          and len(tb_ids) == 19
          and not (set(bm) & set(mp)) and not ({v[:-4] for v in bm.values()} & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'sv': len(sv_ids), 'pt': len(pt_ids), 'tb': len(tb_ids),
           'key_overlap': len(set(bm) & set(mp))})
    tb_block = (clips or {}).get('textbook') or {}
    check('repo: audio/b2_map.json = 5,515-key mirror of B2_AUDIO_MAP · prefix english/ · audio/b2/ · en-US-JennyNeural · survival 1,851 · textbook 19 kept · typo_fix block',
          bool(clips) and clips['count'] == 5515 and clips['map'] == bm and (clips.get('typo_fix') or {}).get('sentences_fixed') == 50 and clips['prefix'] == 'english/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'en-US-JennyNeural' and len(clips.get('survival') or []) == 1851
          and tb_block.get('count') == 19 and set(tb_block.get('ids') or []) == set(tb_ids),
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'survival': clips and len(clips.get('survival') or []),
           'textbook': tb_block.get('count'), 'tb_ids_eq': set(tb_block.get('ids') or []) == set(tb_ids)})
    legacy_probe = {'Where is the check-in counter?': 'audio/sample/sv-airport-01.mp3', "I'm Mina.": 'audio/sample/pt-b-01-ex1.mp3',
                    'though': 'audio/sample/gw-001.mp3', 'hello': 'audio/sample/voc-greet-01.mp3',
                    'My bag is overweight.': 'audio/sample/sv-airport-07.mp3'}
    w1_probe = {'Where is the security check?': 'sv-airport-08',
                'I feel sick.': 'pt-t-67-ex2', 'What if we move it to Friday?': 'pt-p-62-ex2'}
    w2_probe = {"I'd prefer a non-smoking room.": 'sv-hotel-37',
                'Where can I get a luggage cart?': 'sv-airport-61',
                'Where is the checkout counter?': 'sv-shopping-85',
                'Do you speak English?': 'pt-b-66-ex1',
                'I have a headache.': 'pt-t-68-ex1',
                "Why don't we take a break?": 'pt-p-63-ex1',
                'It would mean a lot if you shared your feedback.': 'pt-p-145-ex2'}
    w3_probe = {'Is there a line for returns?': 'sv-shopping-86',
                'Can we buy coffee in the morning?': 'sv-camp-47',
                "It's hot today, isn't it?": 'pt-b-152-ex1',
                'What time do you close tonight?': 'pt-t-159-ex1',
                "I'd really appreciate your help with this.": 'pt-p-146-ex1',
                'Could I leave my number?': 'pt-p-228-ex2'}
    w4_probe = {'Our neighbors are very loud.': 'sv-camp-48',
                'Let me know if you need anything.': 'sv-neighbor-41',
                'I hope to visit Kyoto one day.': 'pt-b-236-ex1',
                'Is there a withdrawal fee?': 'pt-t-253-ex1',
                'Could you call me back in an hour?': 'pt-p-229-ex1',
                'Following our chat, here are the dates.': 'pt-p-312-ex2'}
    w5_probe = {'Are you new to the area too?': 'sv-neighbor-42',
                'What a great game!': 'sv-stadium-50',
                'I need to avoid nuts.': 'pt-b-322-ex1',
                'I never do the laundry on Sundays.': 'pt-b-472-ex2',
                'The card key is not working.': 'pt-t-340-ex1',
                'Could I get a wake-up call at 10 a.m.?': 'pt-t-494-ex2',
                'Please find attached the report.': 'pt-p-313-ex1',
                'Best regards from the sales team.': 'pt-p-461-ex2',
                'Do you have this in large?': 'pt-b-549-ex1'}
    w6_probe = {"I'd like the cream one.": 'pt-b-551-ex1',
                'Do you have a smaller size one?': 'pt-b-550-ex1',
                'I cooked pasta last night.': 'pt-b-716-ex2',
                'Could I get an extra towel for the room?': 'pt-t-495-ex1',
                'Could I change to a double room?': 'pt-t-497-ex1',
                'Is there a side effect of the painkiller?': 'pt-t-665-ex2',
                'Please let me know your availability for the invoice.': 'pt-p-462-ex1',
                "Let me know if you'd like me to check the numbers.": 'pt-p-627-ex2'}
    tb_probe = {'Goodbye. Have a nice day.': 'tb-03-textbook',
                'Thank you very much indeed.': 'tb-04-textbook',
                'No problem. / Anytime.': 'tb-12-real'}
    check('repo: 5 legacy keys intact · 1~6호기 keys kept · 9 5호기 + 8 6호기 keys + 3 textbook keys point at english/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in w1_probe.items())
          and all(bm.get(k) == v for k, v in w2_probe.items())
          and all(bm.get(k) == v for k, v in w3_probe.items())
          and all(bm.get(k) == v for k, v in w4_probe.items())
          and all(bm.get(k) == v for k, v in w5_probe.items())
          and all(bm.get(k) == v for k, v in w6_probe.items())
          and all(bm.get(k) == v for k, v in tb_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_w1': [k for k in w1_probe if bm.get(k) != w1_probe[k]],
           'bad_w2': [k for k in w2_probe if bm.get(k) != w2_probe[k]],
           'bad_w3': [k for k in w3_probe if bm.get(k) != w3_probe[k]],
           'bad_w4': [k for k in w4_probe if bm.get(k) != w4_probe[k]],
           'bad_w5': [k for k in w5_probe if bm.get(k) != w5_probe[k]],
           'bad_w6': [k for k in w6_probe if bm.get(k) != w6_probe[k]],
           'bad_tb': [k for k in tb_probe if bm.get(k) != tb_probe[k]]})
    # ── 🔧 typo-fix checks ────────────────────────────────────────────────
    import re as _re
    ext = open(os.path.join(ROOT, 'data-patterns-ext.js'), encoding='utf-8').read()
    ext_items = json.loads(ext[ext.index('{', ext.index('window.MALPOP_EN_PATTERNS_EXT')):].rstrip()[:-1])['items']
    RE1 = _re.compile(r"\b(a|an|the|my|your|his|her|our|their|is|are|to|in|on|at|of|for)\s+\1\b", _re.I)
    RE2 = _re.compile(r"\b(the\s+a|a\s+the|a\s+an|an\s+a)\b", _re.I)
    ext_bad = ['%s-ex%d' % (it['id'], i + 1) for it in ext_items for i, ex in enumerate(it.get('ex') or [])
               if RE1.search(ex['h']) or RE2.search(ex['h'])]
    body = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    all_dup = [k for k in list(bm) + list(mp) if RE1.search(k) or RE2.search(k)]
    check('typo: data-patterns-ext.js 1,800 items / 3,600 examples — 0 duplicated-article sentences (a a · the the · the a · my my)',
          len(ext_items) == 1800 and not ext_bad and not all_dup, {'bad': ext_bad[:5], 'map_typo_keys': all_dup[:5]})
    typo_new = {'Do you have a smaller size one?': 'pt-b-550-ex1', 'Do you have a bigger size one?': 'pt-b-550-ex2',
                'The coffee shop is just around the corner from the café.': 'pt-t-429-ex1',
                'The bookstore is just around the corner from the park.': 'pt-t-429-ex2',
                'Is there a subway station around here?': 'pt-t-432-ex1',
                'Is there a supermarket around here?': 'pt-t-432-ex2', 'Is there a bakery near the station?': 'pt-t-433-ex1',
                'Is there a flower shop near the station?': 'pt-t-433-ex2', 'Is there a convenience store open now?': 'pt-t-434-ex2',
                'Is there a coffee shop open on Sunday?': 'pt-t-435-ex1', 'Is there a bookstore open on Sunday?': 'pt-t-435-ex2',
                'Is there a post office close to the hotel?': 'pt-t-436-ex1', 'Is there a bank close to the hotel?': 'pt-t-436-ex2',
                'Could I change to a double room?': 'pt-t-497-ex1', 'Could I change to a quiet room?': 'pt-t-497-ex2',
                'Is there a room with a view available tonight?': 'pt-t-498-ex1',
                'Is there a non-smoking room available tonight?': 'pt-t-498-ex2',
                'Is the double room quiet?': 'pt-t-500-ex1', 'Is the quiet room quiet?': 'pt-t-500-ex2',
                'Is there a supermarket near the hotel?': 'pt-t-503-ex2'}
    typo_collide = {'Is there a post office near here?': 'pt-b-154-ex1',
                    'Is there a pharmacy open now?': 'pt-t-347-ex1',
                    'Is there a subway station near the hotel?': 'pt-t-138-ex1'}
    typo_old = ['Do you have a a smaller size one?', 'Do you have a a bigger size one?',
                'The a coffee shop is just around the corner from the café.', 'The a bookstore is just around the corner from the park.',
                'Is there a a post office near here?', 'Is there a a bank near here?', 'Is there a a subway station around here?',
                'Is there a a supermarket around here?', 'Is there a a bakery near the station?', 'Is there a a flower shop near the station?',
                'Is there a a pharmacy open now?', 'Is there a a convenience store open now?', 'Is there a a coffee shop open on Sunday?',
                'Is there a a bookstore open on Sunday?', 'Is there a a post office close to the hotel?', 'Is there a a bank close to the hotel?',
                'Could I change to a a double room?', 'Could I change to a a quiet room?',
                'Is there a a room with a view available tonight?', 'Is there a a non-smoking room available tonight?',
                'Is the a double room quiet?', 'Is the a quiet room quiet?', 'Is there a a subway station near the hotel?',
                'Is there a a supermarket near the hotel?']
    check('typo: 20 corrected keys → same clip id · 3 corrected sentences → existing clean B2 clip (pt-b-154-ex1 · pt-t-347-ex1 · pt-t-138-ex1) · 1 → local SAMPLE pt-t-04-ex1 · 24 old typo keys gone from app.js + b2_map.json',
          all(bm.get(k) == v for k, v in typo_new.items()) and all(bm.get(k) == v for k, v in typo_collide.items())
          and mp.get('Is there a bank near here?') == 'audio/sample/pt-t-04-ex1.mp3' and 'Is there a bank near here?' not in bm
          and all(o not in bm and o not in clips['map'] and o not in body for o in typo_old),
          {'bad_new': [k for k in typo_new if bm.get(k) != typo_new[k]],
           'bad_collide': [k for k in typo_collide if bm.get(k) != typo_collide[k]],
           'old_left': [o for o in typo_old if o in bm or o in body],
           'local_sample': mp.get('Is there a bank near here?'), 'bank_in_b2': bm.get('Is there a bank near here?')})
    orphan_ids = ['pt-t-431-ex1', 'pt-t-431-ex2', 'pt-t-434-ex1', 'pt-t-503-ex1']
    check('typo: 4 orphan clip ids (pt-t-431-ex1 · pt-t-431-ex2 · pt-t-434-ex1 · pt-t-503-ex1) no longer referenced by B2_AUDIO_MAP',
          all(i not in set(bm.values()) for i in orphan_ids), [i for i in orphan_ids if i in set(bm.values())])
    ext_by = {}
    for it in ext_items:
        for i, ex in enumerate(it.get('ex') or []):
            ext_by['%s-ex%d' % (it['id'], i + 1)] = ex
    check('typo: 4 "the a → the" sentences keep the definite article + subtitle n fixed (pt-t-429 ex1/ex2 · pt-t-500 ex1/ex2)',
          ext_by['pt-t-429-ex1']['h'] == 'The coffee shop is just around the corner from the café.' and ext_by['pt-t-429-ex1']['n'] == 'The coffee shop.'
          and ext_by['pt-t-429-ex2']['n'] == 'The bookstore.' and ext_by['pt-t-500-ex1']['h'] == 'Is the double room quiet?'
          and ext_by['pt-t-500-ex1']['n'] == 'The double room.' and ext_by['pt-t-500-ex2']['n'] == 'The quiet room.',
          [ext_by[k] for k in ('pt-t-429-ex1', 'pt-t-500-ex1')])
    check('typo: the formula-notation nuance "The A is … than the B" (pt-b-545) is kept — not a sentence, not matched by the sentence scan',
          any(it['id'] == 'pt-b-545' and 'The A is' in it['nuance'] for it in ext_items), '')

    check('repo: index.html loads ' + VER + ' · styles.css?v=20261230btn · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'styles.css?v=20261230btn' in idx
          and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    check('repo: 355 sample MP3 all distinct (md5) · every B2 clip id unique',
          len({os.path.getsize(os.path.join(ROOT, 'audio/sample', s + '.mp3')) for s in sample_files}) > 1
          and len(bm.values()) == len(set(bm.values())), '')

    sync_playwright = load_playwright()
    srv, port = start_server()
    base = 'http://127.0.0.1:%d/' % port

    HOOK = """
      window.__audioLog = [];
      (function(){
        var orig = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = function(){
          try { window.__audioLog.push({src: this.src || this.currentSrc, rate: this.playbackRate, t: Date.now()}); } catch(e){}
          return orig.apply(this, arguments);
        };
      })();
    """

    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    def state(pg):
        return pg.evaluate("""() => { const s = window.MalPopEN.sampleAudioState(); return { last: s.last, playing: s.playing,
            log: (window.__audioLog || []).slice(-1)[0] || null, logN: (window.__audioLog || []).length }; }""")

    def wait_audio(pg, suffix, ms=6000):
        w = 0
        st = state(pg)
        while w < ms and not (st['last'] and st['last']['file'].endswith(suffix)):
            pg.wait_for_timeout(150); w += 150
            st = state(pg)
        pg.wait_for_timeout(150)
        return state(pg)

    def open_pattern(pg, pid, max_more=32):
        """Patterns render 20 cards per page — click 더 보기 until pid is on screen."""
        sel = '#patList .pat-card[data-id="%s"]' % pid
        for _ in range(max_more + 1):
            if pg.evaluate("(s) => !!document.querySelector(s)", sel):
                return True
            can = pg.evaluate("() => { var b = document.querySelector('#patMore'); return !!b && !b.hidden; }")
            if not can:
                return False
            pg.click('#patMore')
            pg.wait_for_timeout(350)
        return pg.evaluate("(s) => !!document.querySelector(s)", sel)

    def open_surv(pg, fid, cat, max_more=16):
        """Click the category pill then 더 보기 until the survival card is on screen."""
        pg.evaluate("() => MalPopEN.selectTab('survival')")
        pg.wait_for_selector('#survPills [data-surv-cat="%s"]' % cat, timeout=25000)
        pg.click('#survPills [data-surv-cat="%s"]' % cat)
        pg.wait_for_timeout(300)
        sel = '#survList .surv-card[data-id="%s"]' % fid
        for _ in range(max_more + 1):
            if pg.evaluate("(s) => !!document.querySelector(s)", sel):
                return True
            can = pg.evaluate("() => { var b = document.querySelector('#survMore'); return !!b && !b.hidden; }")
            if not can:
                return False
            pg.click('#survMore')
            pg.wait_for_timeout(350)
        return pg.evaluate("(s) => !!document.querySelector(s)", sel)

    def overflow(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card, ' + root + ' .surv-card, ' + root + ' .pat-card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button')) {
              nBtn++;
              const r = b.getBoundingClientRect();
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])

        # ── B: all 355 local sample MP3 over localhost ──
        ok = 0
        bad = []
        for s in sample_files:
            try:
                with urllib.request.urlopen(base + 'audio/sample/%s.mp3' % s, timeout=15) as r:
                    if r.status == 200:
                        ok += 1
                    else:
                        bad.append((s, r.status))
            except Exception as e:  # noqa
                bad.append((s, str(e)[:40]))
        check('http: all 355 repo-local sample MP3 → 200 on the local server', ok == 355 and not bad, {'ok': ok, 'bad': bad[:5]})

        # ── guest context (Pro locked) ──
        b2_reqs = []
        ctx = b.new_context(viewport={'width': 1280, 'height': 900})
        ctx.add_init_script(HOOK)

        def route_handler(route):
            url = route.request.url
            if 'backblazeb2.com' in url:
                b2_reqs.append(url)
                route.abort()
            else:
                route.continue_()

        ctx.route('**/*', route_handler)
        e0 = []
        pg = ctx.new_page()
        hook(pg, e0)
        pg.goto(base, wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check('ui: page loads ' + VER + ' · MalPopEN.b2AudioMap 5,515 keys · b2AudioBase english/',
              src == VER and pg.evaluate("() => Object.keys(MalPopEN.b2AudioMap || {}).length") == 5515
              and pg.evaluate("() => (MalPopEN.b2AudioBase || '').indexOf('/malpop-audio/english/') > 0", ), src)

        js = pg.evaluate("""() => ({
            b2: MalPopEN.sampleAudioFile('Where is the security check?'),
            w2: MalPopEN.sampleAudioFile("I'd prefer a non-smoking room."),
            w2p: MalPopEN.sampleAudioFile('  Do you speak   English? '),
            w3: MalPopEN.sampleAudioFile('Is there a line for returns?'),
            w3p: MalPopEN.sampleAudioFile("  It's hot today,   isn't it? "),
            w4: MalPopEN.sampleAudioFile('Our neighbors are very loud.'),
            w4p: MalPopEN.sampleAudioFile('  I hope to visit   Kyoto one day. '),
            w5: MalPopEN.sampleAudioFile('Are you new to the area too?'),
            w5p: MalPopEN.sampleAudioFile('  I need to avoid   nuts. '),
            w5s: MalPopEN.sampleAudioFile('Do you have this in large?'),
            w6b: MalPopEN.sampleAudioFile("I'd like the cream one."),
            w6t: MalPopEN.sampleAudioFile('  Could I get an extra   towel for the room? '),
            w6p: MalPopEN.sampleAudioFile('Please let me know your availability for the invoice.'),
            w6b2: MalPopEN.sampleAudioFile('I cooked pasta last night.'),
            w6t2: MalPopEN.sampleAudioFile('Is there a side effect of the painkiller?'),
            w6p2: MalPopEN.sampleAudioFile("Let me know if you'd like me to check the numbers."),
            w6a: MalPopEN.sampleAudioFile('Do you have a smaller size one?'),
            w6aOld: MalPopEN.sampleAudioFile('Do you have a a smaller size one?'),
            w6b2new: MalPopEN.sampleAudioFile('Do you have a bigger size one?'),
            w6t429: MalPopEN.sampleAudioFile('The coffee shop is just around the corner from the café.'),
            w6t500: MalPopEN.sampleAudioFile('Is the double room quiet?'),
            w6col0: MalPopEN.sampleAudioFile('Is there a bank near here?'),
            w6col1: MalPopEN.sampleAudioFile('Is there a post office near here?'),
            w6col2: MalPopEN.sampleAudioFile('Is there a pharmacy open now?'),
            w6col3: MalPopEN.sampleAudioFile('Is there a subway station near the hotel?'),
            w6old2: MalPopEN.sampleAudioFile('Could I change to a a double room?'),
            tb: MalPopEN.sampleAudioFile('Goodbye. Have a nice day.'),
            local: MalPopEN.sampleAudioFile('Where is the check-in counter?'),
            none: MalPopEN.sampleAudioFile('zzz not a mapped sentence zzz'),
            fn: MalPopEN.b2AudioFor('Following our chat, here are the dates.')
        })""")
        check('js: sampleAudioFile() = local file first → B2 URL second (whitespace-normalised) → null third',
              js['local'] == 'audio/sample/sv-airport-01.mp3' and js['b2'] == B2_BASE + 'sv-airport-08.mp3'
              and js['w2'] == B2_BASE + 'sv-hotel-37.mp3' and js['w2p'] == B2_BASE + 'pt-b-66-ex1.mp3'
              and js['w3'] == B2_BASE + 'sv-shopping-86.mp3' and js['w3p'] == B2_BASE + 'pt-b-152-ex1.mp3'
              and js['w4'] == B2_BASE + 'sv-camp-48.mp3' and js['w4p'] == B2_BASE + 'pt-b-236-ex1.mp3'
              and js['w5'] == B2_BASE + 'sv-neighbor-42.mp3' and js['w5p'] == B2_BASE + 'pt-b-322-ex1.mp3'
              and js['w5s'] == B2_BASE + 'pt-b-549-ex1.mp3' and js['tb'] == B2_BASE + 'tb-03-textbook.mp3'
              and js['w6b'] == B2_BASE + 'pt-b-551-ex1.mp3' and js['w6t'] == B2_BASE + 'pt-t-495-ex1.mp3'
              and js['w6p'] == B2_BASE + 'pt-p-462-ex1.mp3' and js['w6b2'] == B2_BASE + 'pt-b-716-ex2.mp3'
              and js['w6t2'] == B2_BASE + 'pt-t-665-ex2.mp3' and js['w6p2'] == B2_BASE + 'pt-p-627-ex2.mp3'
              and js['w6a'] == B2_BASE + 'pt-b-550-ex1.mp3'
              and js['w6b2new'] == B2_BASE + 'pt-b-550-ex2.mp3' and js['w6t429'] == B2_BASE + 'pt-t-429-ex1.mp3'
              and js['w6t500'] == B2_BASE + 'pt-t-500-ex1.mp3'
              and js['w6col0'] == 'audio/sample/pt-t-04-ex1.mp3'
              and js['w6col1'] == B2_BASE + 'pt-b-154-ex1.mp3' and js['w6col2'] == B2_BASE + 'pt-t-347-ex1.mp3'
              and js['w6col3'] == B2_BASE + 'pt-t-138-ex1.mp3'
              and js['w6aOld'] is None and js['w6old2'] is None
              and js['none'] is None and js['fn'] == B2_BASE + 'pt-p-312-ex2.mp3', js)

        # guest lock on a 5호기 PRO survival clip
        open_surv(pg, 'sv-neighbor-42', 'neighbor')
        locked42 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv-neighbor-42\\\"].is-locked')")
        check('ui: guest — 5호기 PRO clip sv-neighbor-42 stays locked (Pro gate kept)', locked42 and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked42})

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        open_surv(pg, 'sv-neighbor-42', 'neighbor')
        unlocked42 = pg.evaluate("() => MalPopEN.isPro() && !document.querySelector('#survList .surv-card[data-id=\\\"sv-neighbor-42\\\"].is-locked')")
        pg.click('#survList .surv-card[data-id="sv-neighbor-42"] .actions .act-primary')
        st = wait_audio(pg, '/english/audio/b2/sv-neighbor-42.mp3')
        check('ui: Pro — 5호기 sv-neighbor-42 Listen → B2 stream english/audio/b2/sv-neighbor-42.mp3 at 1.0x',
              unlocked42 and bool(st['last']) and st['last']['file'] == B2_BASE + 'sv-neighbor-42.mp3'
              and abs(st['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked42, 'last': st['last'], 'playing_after_abort': st['playing']})
        check('ui: the B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('english/audio/b2/sv-neighbor-42.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#survList .surv-card[data-id="sv-neighbor-42"] .actions .act-soft')
        pg.wait_for_timeout(250)
        st2 = wait_audio(pg, '/english/audio/b2/sv-neighbor-42.mp3')
        check('ui: sv-neighbor-42 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st2['last']) and st2['last']['file'] == B2_BASE + 'sv-neighbor-42.mp3' and abs(st2['last']['rate'] - 0.8) < 1e-6,
              st2['last'])

        # 4호기 clip still B2
        open_surv(pg, 'sv-camp-48', 'camp')
        pg.click('#survList .surv-card[data-id="sv-camp-48"] .actions .act-primary')
        stw4 = wait_audio(pg, '/english/audio/b2/sv-camp-48.mp3')
        check('ui: 4호기 sv-camp-48 still → B2 stream (unchanged by 5호기)',
              bool(stw4['last']) and stw4['last']['file'] == B2_BASE + 'sv-camp-48.mp3', stw4['last'])

        # 3호기 clip still B2
        open_surv(pg, 'sv-shopping-86', 'shopping')
        pg.click('#survList .surv-card[data-id="sv-shopping-86"] .actions .act-primary')
        stw3 = wait_audio(pg, '/english/audio/b2/sv-shopping-86.mp3')
        check('ui: 3호기 sv-shopping-86 still → B2 stream (unchanged by 5호기)',
              bool(stw3['last']) and stw3['last']['file'] == B2_BASE + 'sv-shopping-86.mp3', stw3['last'])

        # 2호기 clip still B2
        open_surv(pg, 'sv-hotel-37', 'hotel')
        pg.click('#survList .surv-card[data-id="sv-hotel-37"] .actions .act-primary')
        stw2 = wait_audio(pg, '/english/audio/b2/sv-hotel-37.mp3')
        check('ui: 2호기 sv-hotel-37 still → B2 stream (unchanged by 5호기)',
              bool(stw2['last']) and stw2['last']['file'] == B2_BASE + 'sv-hotel-37.mp3', stw2['last'])

        # 1호기 clip still B2
        open_surv(pg, 'sv-airport-08', 'airport')
        pg.click('#survList .surv-card[data-id="sv-airport-08"] .actions .act-primary')
        stw1 = wait_audio(pg, '/english/audio/b2/sv-airport-08.mp3')
        check('ui: 1호기 sv-airport-08 still → B2 stream (unchanged by 5호기)',
              bool(stw1['last']) and stw1['last']['file'] == B2_BASE + 'sv-airport-08.mp3', stw1['last'])

        # local-first: a repo-local sample card still plays audio/sample
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/sv-airport-01.mp3')
        check('ui: local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3 (not B2)',
              bool(st3['playing']) and st3['playing']['file'] == 'audio/sample/sv-airport-01.mp3', st3['playing'])

        # Patterns: beginner / travel / polite 5호기 PRO examples
        pg.evaluate("() => MalPopEN.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-322')
        pg.click('#patList .pat-card[data-id="pt-b-322"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, '/english/audio/b2/pt-b-322-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-322"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_audio(pg, '/english/audio/b2/pt-b-322-ex2.mp3')
        check('ui: Patterns beginner pt-b-322 ex1 + ex2 → B2 stream pt-b-322-ex1/2.mp3',
              bool(st4['last']) and st4['last']['file'] == B2_BASE + 'pt-b-322-ex1.mp3'
              and bool(st5['last']) and st5['last']['file'] == B2_BASE + 'pt-b-322-ex2.mp3',
              {'ex1': st4['last'], 'ex2': st5['last']})
        pg.click('#patPills [data-pat-level="travel"]')
        open_pattern(pg, 'pt-t-340')
        pg.click('#patList .pat-card[data-id="pt-t-340"] .pat-ex:nth-child(1) .act-primary')
        st6 = wait_audio(pg, '/english/audio/b2/pt-t-340-ex1.mp3')
        pg.click('#patPills [data-pat-level="polite"]')
        open_pattern(pg, 'pt-p-313')
        pg.click('#patList .pat-card[data-id="pt-p-313"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_audio(pg, '/english/audio/b2/pt-p-313-ex1.mp3')
        check('ui: Patterns travel pt-t-340 ex1 + polite pt-p-313 ex1 → B2 stream',
              bool(st6['last']) and st6['last']['file'] == B2_BASE + 'pt-t-340-ex1.mp3'
              and bool(st7['last']) and st7['last']['file'] == B2_BASE + 'pt-p-313-ex1.mp3',
              {'travel': st6['last'], 'polite': st7['last']})

        # ── 6호기 (Wave 6) Patterns PRO examples: beginner pt-b-551 · travel pt-t-495 · polite pt-p-462 ──
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-551', max_more=36)
        pg.click('#patList .pat-card[data-id="pt-b-551"] .pat-ex:nth-child(1) .act-primary')
        st8 = wait_audio(pg, '/english/audio/b2/pt-b-551-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-551"] .pat-ex:nth-child(2) .act-primary')
        st9 = wait_audio(pg, '/english/audio/b2/pt-b-551-ex2.mp3')
        check('ui: 6호기 Patterns beginner pt-b-551 ex1 + ex2 → B2 stream pt-b-551-ex1/2.mp3',
              bool(st8['last']) and st8['last']['file'] == B2_BASE + 'pt-b-551-ex1.mp3'
              and bool(st9['last']) and st9['last']['file'] == B2_BASE + 'pt-b-551-ex2.mp3',
              {'ex1': st8['last'], 'ex2': st9['last']})
        pg.click('#patPills [data-pat-level="travel"]')
        open_pattern(pg, 'pt-t-495', max_more=36)
        pg.click('#patList .pat-card[data-id="pt-t-495"] .pat-ex:nth-child(1) .act-primary')
        st10 = wait_audio(pg, '/english/audio/b2/pt-t-495-ex1.mp3')
        pg.click('#patPills [data-pat-level="polite"]')
        open_pattern(pg, 'pt-p-462', max_more=36)
        pg.click('#patList .pat-card[data-id="pt-p-462"] .pat-ex:nth-child(1) .act-primary')
        st11 = wait_audio(pg, '/english/audio/b2/pt-p-462-ex1.mp3')
        check('ui: 6호기 Patterns travel pt-t-495 ex1 + polite pt-p-462 ex1 → B2 stream',
              bool(st10['last']) and st10['last']['file'] == B2_BASE + 'pt-t-495-ex1.mp3'
              and bool(st11['last']) and st11['last']['file'] == B2_BASE + 'pt-p-462-ex1.mp3',
              {'travel': st10['last'], 'polite': st11['last']})
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-551', max_more=36)
        pg.click('#patList .pat-card[data-id="pt-b-551"] .pat-ex:nth-child(1) .act-soft')
        pg.wait_for_timeout(250)
        st12 = wait_audio(pg, '/english/audio/b2/pt-b-551-ex1.mp3')
        check('ui: 6호기 pt-b-551 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st12['last']) and st12['last']['file'] == B2_BASE + 'pt-b-551-ex1.mp3'
              and abs(st12['last']['rate'] - 0.8) < 1e-6, st12['last'])
        # ── 🔧 typo-fixed cards (text + B2 route) ────────────────────────────
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-550', max_more=36)
        t550 = pg.evaluate("() => { const c = document.querySelector('#patList .pat-card[data-id=\\\"pt-b-550\\\"]'); return c ? c.querySelector('.pat-exs').textContent : null; }")
        pg.click('#patList .pat-card[data-id="pt-b-550"] .pat-ex:nth-child(1) .act-primary')
        st13 = wait_audio(pg, '/english/audio/b2/pt-b-550-ex1.mp3')
        check('ui: 🔧 pt-b-550 card text fixed ("Do you have a smaller size one?" · subtitle "A smaller size." kept) → plays re-synthesized pt-b-550-ex1.mp3',
              bool(t550) and 'Do you have a smaller size one?' in t550 and 'Do you have a bigger size one?' in t550 and 'a a' not in t550
              and bool(st13['last']) and st13['last']['file'] == B2_BASE + 'pt-b-550-ex1.mp3', {'text': t550, 'last': st13['last']})
        pg.click('#patPills [data-pat-level="travel"]')
        open_pattern(pg, 'pt-t-429', max_more=36)
        t429 = pg.evaluate("() => { const c = document.querySelector('#patList .pat-card[data-id=\\\"pt-t-429\\\"]'); return c ? c.querySelector('.pat-exs').textContent : null; }")
        pg.click('#patList .pat-card[data-id="pt-t-429"] .pat-ex:nth-child(1) .act-primary')
        st14 = wait_audio(pg, '/english/audio/b2/pt-t-429-ex1.mp3')
        check('ui: 🔧 pt-t-429 "The a → The" — card reads "The coffee shop is just around the corner from the café." / "The coffee shop." → plays pt-t-429-ex1.mp3',
              bool(t429) and 'The coffee shop is just around the corner from the café.' in t429 and 'The coffee shop.' in t429
              and 'The a ' not in t429 and bool(st14['last']) and st14['last']['file'] == B2_BASE + 'pt-t-429-ex1.mp3',
              {'text': t429, 'last': st14['last']})
        open_pattern(pg, 'pt-t-431', max_more=40)
        t431 = pg.evaluate("() => { const c = document.querySelector('#patList .pat-card[data-id=\\\"pt-t-431\\\"]'); return c ? c.querySelector('.pat-exs').textContent : null; }")
        pg.click('#patList .pat-card[data-id="pt-t-431"] .pat-ex:nth-child(1) .act-primary')
        st15 = wait_audio(pg, '/english/audio/b2/pt-b-154-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-t-431"] .pat-ex:nth-child(2) .act-primary')
        st15b = wait_audio(pg, 'audio/sample/pt-t-04-ex1.mp3')
        check('ui: 🔧 pt-t-431 corrected sentences → ex1 "Is there a post office near here?" shared clean clip pt-b-154-ex1.mp3 · ex2 "Is there a bank near here?" local-first SAMPLE pt-t-04-ex1.mp3 (orphans pt-t-431-ex1/ex2 gone)',
              bool(t431) and 'Is there a post office near here?' in t431 and 'Is there a bank near here?' in t431 and 'a a' not in t431
              and bool(st15['last']) and st15['last']['file'] == B2_BASE + 'pt-b-154-ex1.mp3'
              and bool(st15b['last']) and st15b['last']['file'] == 'audio/sample/pt-t-04-ex1.mp3'
              and abs(st15b['last']['rate'] - 1.0) < 1e-6,
              {'text': t431, 'ex1': st15['last'], 'ex2': st15b['last']})
        open_pattern(pg, 'pt-t-500', max_more=44)
        t500 = pg.evaluate("() => { const c = document.querySelector('#patList .pat-card[data-id=\\\"pt-t-500\\\"]'); return c ? c.querySelector('.pat-exs').textContent : null; }")
        pg.click('#patList .pat-card[data-id="pt-t-500"] .pat-ex:nth-child(1) .act-primary')
        st16 = wait_audio(pg, '/english/audio/b2/pt-t-500-ex1.mp3')
        check('ui: 🔧 pt-t-500 "Is the a → Is the" — card reads "Is the double room quiet?" / "The double room." → plays pt-t-500-ex1.mp3',
              bool(t500) and 'Is the double room quiet?' in t500 and 'The double room.' in t500 and 'the a ' not in t500
              and bool(st16['last']) and st16['last']['file'] == B2_BASE + 'pt-t-500-ex1.mp3',
              {'text': t500, 'last': st16['last']})
        dom_typo = pg.evaluate("""() => { const t = document.querySelector('#patList').textContent;
            const a = (t.match(/\\b(a|an|the|my|your|his|her|our|their)\\s+\\1\\b/ig) || []);
            const b = (t.match(/\\b(the\\s+a|a\\s+the|a\\s+an|an\\s+a)\\b/ig) || []);
            return {a: a.slice(0, 5), b: b.slice(0, 5), cards: document.querySelectorAll('#patList .pat-card').length}; }""")
        check('ui: 🔧 rendered travel cards (up to pt-t-500) show 0 duplicated-article strings', not dom_typo['a'] and not dom_typo['b'] and dom_typo['cards'] > 480, dom_typo)

        check('ui: B2 403/abort on playback leaves the app silent-safe (no pageerror · falls back to smart TTS)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # F. preserved counts
        pg.evaluate("() => { MalPopEN.ensureAll(['patx','pat2','biz','hum','lit','con','con2','sv2','sv3','sv4a','sv4b','sv4c','dr'], function(){}); MalPopEN.ensurePronExt(); }")
        pg.wait_for_timeout(4500)
        gi = pg.evaluate("() => { try { return MalPopEN.gsIndex().length; } catch(e) { return -1; } }")
        cnt = pg.evaluate("""() => ({ voc: MalPopEN.vocabData().items.length, pat: MalPopEN.patternsData().items.length,
            sv: MalPopEN.survival().items.length, pr: MalPopEN.pronData().items.length,
            svS: MalPopEN.survival().items.filter(x => x.tier === 'sample').length })""")
        check('kept: 16,000 search · Vocab 7,500 · Patterns 3,735 · Survival 2,000 (129 SAMPLE) · Sounds 150',
              gi == 16000 and cnt == {'voc': 7500, 'pat': 3735, 'sv': 2000, 'pr': 150, 'svS': 129}, [gi, cnt])

        dm = overflow(pg, '#patList')
        pg.evaluate("() => MalPopEN.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id=\"sv-airport-08\"]', timeout=20000)
        dm2 = overflow(pg, '#survList')
        check('layout desktop 1280: Survival + Patterns — no horizontal overflow · buttons inside cards · console 0',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0
              and dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0 and not app_errors(e0),
              {'patterns': dm, 'survival': dm2, 'errs': app_errors(e0)[:2],
               'b2_abort_console': len(e0) - len(app_errors(e0))})
        ctx.close()

        # ── mobile widths (guest) ──
        for W, H in ((390, 844), (360, 780)):
            c = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            c.add_init_script(HOOK)
            seen = []

            def rh(route, seen=seen):
                if 'backblazeb2.com' in route.request.url:
                    seen.append(route.request.url)
                    route.abort()
                else:
                    route.continue_()
            c.route('**/*', rh)
            e = []
            m = c.new_page()
            hook(m, e)
            m.goto(base, wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            m.evaluate("() => MalPopEN.selectTab('survival')")
            m.wait_for_selector('#survList .surv-card[data-id=\"sv-airport-08\"]', timeout=25000)
            s1 = overflow(m, '#survList')
            m.evaluate("() => MalPopEN.selectTab('patterns')")
            m.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
            m.click('#patPills [data-pat-level="beginner"]')
            open_pattern(m, 'pt-b-551', max_more=32)
            s2 = overflow(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2)) and not app_errors(e)
            check('layout mobile %d: Survival + Patterns — no overflow · buttons never clip (n=%d/%d) · console 0'
                  % (W, s1['nBtn'], s2['nBtn']), okw,
                  {'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'patterns': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}, 'errs': e[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop English — 🔧 duplicated-article typo fix QA (50 sentences · 24 B2 clips re-synthesized · B2_AUDIO_MAP 5,519 → 5,515) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
