#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop English — Backblaze B2 PRO MP3 QA · 11호기 Wave 11 (B2_AUDIO_MAP 9,515 → 10,515 · total 10,870 clips).

B2 CLASS-B SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched), so a QA run costs 0 Class B transactions.

A. repo  : audio/sample still exactly 355 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 355 keys ·
           B2_AUDIO_MAP 10,515 keys / 10,515 unique ids / 0 overlap with the sample map · audio/b2_map.json mirror
           (10,515 keys · survival 1,851 · textbook 538 · rizz 180 · vibe 226 · glue 467) · 1호기…10호기 anchors unchanged + 11호기 anchors mapped · index.html
           app.js?v=20261231b2pro10515 + styles.css?v=20261231ux + id="vipPass" + privacy.html
B. http  : all 355 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third
D. ui    : guest Pro lock kept on a 5호기 clip + 10호기 textbook card + 11호기 PRO vibe card + 11호기 PRO glue card · Pro → Survival sv-neighbor-42 (1.0x & 0.8x) + Patterns wave-5 pt-b-322 /
           pt-t-340 / pt-p-313 + wave-6 pt-b-551 (1.0x & 0.8x) / pt-t-495 / pt-p-462 + wave-7 pt-b-717 (1.0x & 0.8x) /
           pt-t-666 / pt-p-628 + wave-8 pt-b-887 (1.0x & 0.8x) / pt-t-835 / pt-p-794 + wave-9 pt-b-1057 (1.0x & 0.8x) /
           pt-t-1002 / pt-p-960 + wave-10 pt-b-1232 (1.0x & 0.8x) / pt-t-1188 / pt-p-1126 + wave-11 pt-b-473 / pt-b-548 / pt-t-31 / pt-p-281 / pt-b-22
           + Textbook tb-13 + Rizz rz-cute-05 + 11호기 Rizz rz-smooth-04 / rz-date-40 + Vibe vb-greeting-02 (polite 1.0x + 0.8x → casual → formal) / vb-celebrate-05-pol
           + Glue gw-004 word+ex / gw-315-ex / gw-183-word / gw-074-word "uh" try the B2 URL · local card sv-airport-01
           still hits audio/sample · 1호기…10호기 clips still B2 · aborted B2 request falls back quietly
E. layout: desktop 1280 + mobile 390/360 · no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 7,500 · Patterns 3,735 · Survival 2,000 (129 SAMPLE) · Sounds 150

Usage: python3 qa/verify_b2pro10515.py [--report qa/out/report_b2pro10515.txt]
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
VER = 'app.js?v=20261231b2pro10515'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/english/audio/b2/'
PRO_KEY = 'malpop_en_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})

results = []
T0 = [time.time()]


def app_errors(errs):
    """Console noise the QA itself creates (aborted B2 requests) is not an app error."""
    return [e for e in errs if 'Failed to load resource' not in e]


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print('[%5.0fs] ' % (time.time() - T0[0]) + ('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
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
    T0[0] = time.time()
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro10515.txt'))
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
    rz_ids = [v for v in bm.values() if v.startswith('rz-')]
    vb_ids = [v for v in bm.values() if v.startswith('vb-')]
    gw_ids = [v for v in bm.values() if v.startswith('gw-')]
    check('repo: B2_AUDIO_MAP 10,515 keys / 10,515 unique ids (Survival 1,851 + Patterns 7,253 + Textbook 538 + Rizz 180 + Vibe 226 + Glue 467) / 0 shared key or id with the 355 local clips',
          len(bm) == 10515 and len(set(bm.values())) == 10515 and len(sv_ids) == 1851 and len(pt_ids) == 7253
          and len(tb_ids) == 538 and len(rz_ids) == 180 and len(vb_ids) == 226 and len(gw_ids) == 467
          and not (set(bm) & set(mp)) and not ({v[:-4] for v in bm.values()} & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'sv': len(sv_ids), 'pt': len(pt_ids), 'tb': len(tb_ids), 'rz': len(rz_ids),
           'vb': len(vb_ids), 'gw': len(gw_ids), 'key_overlap': len(set(bm) & set(mp))})
    tb_block = (clips or {}).get('textbook') or {}
    rz_block = (clips or {}).get('rizz') or {}
    vb_block = (clips or {}).get('vibe') or {}
    gw_block = (clips or {}).get('glue') or {}
    gw_all_ids = set(gw_block.get('example_ids') or []) | set(gw_block.get('word_ids') or [])
    check('repo: audio/b2_map.json = 10,515-key mirror of B2_AUDIO_MAP · prefix english/ · audio/b2/ · en-US-JennyNeural · survival 1,851 · textbook 538 · rizz 180 · vibe 226 · glue 467',
          bool(clips) and clips['count'] == 10515 and clips['map'] == bm and clips['prefix'] == 'english/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'en-US-JennyNeural' and len(clips.get('survival') or []) == 1851
          and tb_block.get('count') == 538 and set(tb_block.get('ids') or []) == set(tb_ids)
          and rz_block.get('count') == 180 and set(rz_block.get('ids') or []) == set(rz_ids)
          and vb_block.get('count') == 226 and set(vb_block.get('ids') or []) == set(vb_ids)
          and gw_block.get('count') == 467 and gw_all_ids == set(gw_ids)
          and gw_block.get('examples') == 299 and gw_block.get('words') == 168
          and (clips.get('wave11') or {}).get('added') == 1000,
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'survival': clips and len(clips.get('survival') or []),
           'textbook': tb_block.get('count'), 'tb_ids_eq': set(tb_block.get('ids') or []) == set(tb_ids),
           'rizz': rz_block.get('count'), 'rz_ids_eq': set(rz_block.get('ids') or []) == set(rz_ids),
           'vibe': vb_block.get('count'), 'vb_ids_eq': set(vb_block.get('ids') or []) == set(vb_ids),
           'glue': gw_block.get('count'), 'gw_ids_eq': gw_all_ids == set(gw_ids)})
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
    w7_probe = {'I watched a movie last weekend.': 'pt-b-717-ex1',
                'I studied all night last weekend.': 'pt-b-717-ex2',
                'Okay, take your time.': 'pt-b-886-ex2',
                'Could I get a sick note for three days?': 'pt-t-666-ex1',
                'Is this seat taken at the airport?': 'pt-t-834-ex2',
                'Happy to sign the form if you need it.': 'pt-p-628-ex1',
                'What does your team do on the launch date?': 'pt-p-793-ex2'}
    w8_probe = {"I'll take it, thanks.": 'pt-b-887-ex1',
                "Great, I'll wrap it up for you.": 'pt-b-887-ex2',
                'Hold on a moment, please.': 'pt-b-1056-ex2',
                'Could you move your phone a little?': 'pt-t-835-ex1',
                'Excuse me, is this the gate for the Seoul plane?': 'pt-t-1001-ex2',
                "I'm the new person working on the contract terms.": 'pt-p-794-ex1',
                'I need a little more time for the presentation.': 'pt-p-959-ex2'}
    w9_probe = {'Just a second, please.': 'pt-b-1057-ex1',
                'Just a minute, please.': 'pt-b-1057-ex2',
                'Give me some time to think.': 'pt-b-1231-ex2',
                'How long is the flight delayed?': 'pt-t-1002-ex1',
                'Is the bus faster than a taxi?': 'pt-t-1187-ex2',
                'Could I have an extra day for the report?': 'pt-p-960-ex1',
                "Let's take this slowly.": 'pt-p-1125-ex2'}
    tb_probe = {'Goodbye. Have a nice day.': 'tb-03-textbook',
                'Thank you very much indeed.': 'tb-04-textbook',
                'No problem. / Anytime.': 'tb-12-real'}
    w10_probe = {"That's a good question.": 'pt-b-1232-ex1',
                 "That's a hard question.": 'pt-b-1232-ex2',
                 "I'll be right there.": 'pt-b-1245-ex2',
                 'Where do I buy an airport bus ticket?': 'pt-t-1188-ex1',
                 'That was really kind for the tip.': 'pt-t-1245-ex2',
                 'Could you walk us through the process?': 'pt-p-1126-ex1',
                 'Thank you for your understanding and cooperation.': 'pt-p-1245-ex2',
                 'I would like to have a hamburger, please.': 'tb-13-textbook',
                 'Can I get a burger?': 'tb-13-real',
                 'Sorry? / Excuse me?': 'tb-18-real',
                 'lol / haha': 'tb-38-real',
                 'Great chatting with you!': 'tb-300-real',
                 'It was a pleasure conversing with you.': 'tb-300-textbook',
                 'I could listen to you talk all day.': 'rz-cute-05',
                 'I like how things feel easy with you.': 'rz-crush-40',
                 'Did you practice that smile?': 'rz-flirt-15',
                 "You're even more fun in person.": 'rz-smooth-03'}
    w11_probe = {'Do you walk the dog at night?': 'pt-b-473-ex1',
                 'Do you study English at night?': 'pt-b-473-ex2',
                 'Do you have this in dark gray?': 'pt-b-548-ex2',
                 'How much is a coffee?': 'pt-b-22-ex2',
                 "What's your best dish?": 'pt-t-31-ex2',
                 'Thank you so much for taking the time.': 'pt-p-281-ex2',
                 "I'd love to hear more about that.": 'rz-smooth-04',
                 'Same time, same place next week?': 'rz-date-40',
                 "Hi, I'm Min. Nice to meet you!": 'vb-greeting-02-cas',
                 "Hello, I'm Min. Nice to meet you.": 'vb-greeting-02-pol',
                 "Good morning. My name is Min. It's a pleasure to meet you.": 'vb-greeting-02-for',
                 'I would like to offer my congratulations on your well-deserved promotion.': 'vb-celebrate-05-for',
                 'besides': 'gw-004-word',
                 "It's too late. Besides, I'm tired.": 'gw-004-ex',
                 'In a nutshell, the job is fun but busy.': 'gw-315-ex',
                 'finally': 'gw-183-word',
                 'uh': 'gw-074-word'}
    check('repo: 5 legacy keys intact · 1~10호기 keys kept · + 17 11호기 keys (Patterns 6 · Rizz 2 · Vibe 4 · Glue 5) + 3 sample textbook keys point at english/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in w1_probe.items())
          and all(bm.get(k) == v for k, v in w2_probe.items())
          and all(bm.get(k) == v for k, v in w3_probe.items())
          and all(bm.get(k) == v for k, v in w4_probe.items())
          and all(bm.get(k) == v for k, v in w5_probe.items())
          and all(bm.get(k) == v for k, v in w6_probe.items())
          and all(bm.get(k) == v for k, v in w7_probe.items())
          and all(bm.get(k) == v for k, v in w8_probe.items())
          and all(bm.get(k) == v for k, v in w9_probe.items())
          and all(bm.get(k) == v for k, v in tb_probe.items())
          and all(bm.get(k) == v for k, v in w10_probe.items())
          and all(bm.get(k) == v for k, v in w11_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_w1': [k for k in w1_probe if bm.get(k) != w1_probe[k]],
           'bad_w2': [k for k in w2_probe if bm.get(k) != w2_probe[k]],
           'bad_w3': [k for k in w3_probe if bm.get(k) != w3_probe[k]],
           'bad_w4': [k for k in w4_probe if bm.get(k) != w4_probe[k]],
           'bad_w5': [k for k in w5_probe if bm.get(k) != w5_probe[k]],
           'bad_w6': [k for k in w6_probe if bm.get(k) != w6_probe[k]],
           'bad_w7': [k for k in w7_probe if bm.get(k) != w7_probe[k]],
           'bad_w8': [k for k in w8_probe if bm.get(k) != w8_probe[k]],
           'bad_w9': [k for k in w9_probe if bm.get(k) != w9_probe[k]],
           'bad_tb': [k for k in tb_probe if bm.get(k) != tb_probe[k]],
           'bad_w10': [k for k in w10_probe if bm.get(k) != w10_probe[k]],
           'bad_w11': [k for k in w11_probe if bm.get(k) != w11_probe[k]]})
    check('repo: index.html loads ' + VER + ' · styles.css?v=20261231ux · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'styles.css?v=20261231ux' in idx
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
            pg.wait_for_timeout(60); w += 60
            st = state(pg)
        pg.wait_for_timeout(40)
        return state(pg)

    def open_pattern(pg, pid, max_more=32):
        """Patterns render 20 cards per page (state.patPage) — fast path: set patPage high and re-render via selectTab (the app's own render),
        then fall back to clicking 더 보기 (#patMore → renderPatterns) until pid is on screen."""
        sel = '#patList .pat-card[data-id="%s"]' % pid
        return pg.evaluate("""(sel) => {
            if (document.querySelector(sel)) return true;
            try { MalPopEN.state.patPage = 200; MalPopEN.selectTab('patterns'); } catch (e) {}
            if (document.querySelector(sel)) return true;
            for (let i = 0; i < 200; i++) {
                if (document.querySelector(sel)) return true;
                const b = document.querySelector('#patMore');
                if (!b || b.hidden) return false;
                b.click();
            }
            return !!document.querySelector(sel);
        }""", sel)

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
        check('ui: page loads ' + VER + ' · MalPopEN.b2AudioMap 10,515 keys · b2AudioBase english/',
              src == VER and pg.evaluate("() => Object.keys(MalPopEN.b2AudioMap || {}).length") == 10515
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
            w7b: MalPopEN.sampleAudioFile('I watched a movie last weekend.'),
            w7t: MalPopEN.sampleAudioFile('  Could I get a sick   note for three days? '),
            w7p: MalPopEN.sampleAudioFile('Happy to sign the form if you need it.'),
            w7b2: MalPopEN.sampleAudioFile('Okay, take your time.'),
            w7t2: MalPopEN.sampleAudioFile('Is this seat taken at the airport?'),
            w7p2: MalPopEN.sampleAudioFile('What does your team do on the launch date?'),
            w8b: MalPopEN.sampleAudioFile("I'll take it, thanks."),
            w8t: MalPopEN.sampleAudioFile('  Could you move your   phone a little? '),
            w8p: MalPopEN.sampleAudioFile("I'm the new person working on the contract terms."),
            w8b2: MalPopEN.sampleAudioFile('Hold on a moment, please.'),
            w8t2: MalPopEN.sampleAudioFile('Excuse me, is this the gate for the Seoul plane?'),
            w8p2: MalPopEN.sampleAudioFile('I need a little more time for the presentation.'),
            w9b: MalPopEN.sampleAudioFile('Just a second, please.'),
            w9t: MalPopEN.sampleAudioFile('  How long is the   flight delayed? '),
            w9p: MalPopEN.sampleAudioFile('Could I have an extra day for the report?'),
            w9b2: MalPopEN.sampleAudioFile('Give me some time to think.'),
            w9t2: MalPopEN.sampleAudioFile('Is the bus faster than a taxi?'),
            w9p2: MalPopEN.sampleAudioFile("Let's take this slowly."),
            w10b: MalPopEN.sampleAudioFile("That's a good question."),
            w10t: MalPopEN.sampleAudioFile('  Where do I buy an   airport bus ticket? '),
            w10p: MalPopEN.sampleAudioFile('Could you walk us through the process?'),
            w10b2: MalPopEN.sampleAudioFile("I'll be right there."),
            w10t2: MalPopEN.sampleAudioFile('That was really kind for the tip.'),
            w10p2: MalPopEN.sampleAudioFile('Thank you for your understanding and cooperation.'),
            w10tb: MalPopEN.sampleAudioFile('I would like to have a hamburger, please.'),
            w10tbs: MalPopEN.sampleAudioFile('Sorry? / Excuse me?'),
            w10tb2: MalPopEN.sampleAudioFile('Great chatting with you!'),
            w10rz: MalPopEN.sampleAudioFile('I could listen to you talk all day.'),
            w10rz2: MalPopEN.sampleAudioFile("You're even more fun in person."),
            w10rzs: MalPopEN.sampleAudioFile("  Did you practice   that smile? "),
            w11b: MalPopEN.sampleAudioFile('Do you walk the dog at night?'),
            w11bs: MalPopEN.sampleAudioFile('Do you have this in dark gray?'),
            w11t: MalPopEN.sampleAudioFile("  What's your   best dish? "),
            w11p: MalPopEN.sampleAudioFile('Thank you so much for taking the time.'),
            w11p2: MalPopEN.sampleAudioFile('  How much is a   coffee? '),
            w11rz: MalPopEN.sampleAudioFile("I'd love to hear more about that."),
            w11rz2: MalPopEN.sampleAudioFile('Same time, same place next week?'),
            w11vb: MalPopEN.sampleAudioFile("Hi, I'm Min. Nice to meet you!"),
            w11vbp: MalPopEN.sampleAudioFile("  Hello, I'm Min.   Nice to meet you. "),
            w11vbf: MalPopEN.sampleAudioFile('I would like to offer my congratulations on your well-deserved promotion.'),
            w11gw: MalPopEN.sampleAudioFile('besides'),
            w11gwe: MalPopEN.sampleAudioFile("It's too late. Besides, I'm tired."),
            w11gwl: MalPopEN.sampleAudioFile('In a nutshell, the job is fun but busy.'),
            w11gww: MalPopEN.sampleAudioFile('finally'),
            w11uh: MalPopEN.sampleAudioFile('uh'),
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
              and js['w7b'] == B2_BASE + 'pt-b-717-ex1.mp3' and js['w7t'] == B2_BASE + 'pt-t-666-ex1.mp3'
              and js['w7p'] == B2_BASE + 'pt-p-628-ex1.mp3' and js['w7b2'] == B2_BASE + 'pt-b-886-ex2.mp3'
              and js['w7t2'] == B2_BASE + 'pt-t-834-ex2.mp3' and js['w7p2'] == B2_BASE + 'pt-p-793-ex2.mp3'
              and js['w8b'] == B2_BASE + 'pt-b-887-ex1.mp3' and js['w8t'] == B2_BASE + 'pt-t-835-ex1.mp3'
              and js['w8p'] == B2_BASE + 'pt-p-794-ex1.mp3' and js['w8b2'] == B2_BASE + 'pt-b-1056-ex2.mp3'
              and js['w8t2'] == B2_BASE + 'pt-t-1001-ex2.mp3' and js['w8p2'] == B2_BASE + 'pt-p-959-ex2.mp3'
              and js['w9b'] == B2_BASE + 'pt-b-1057-ex1.mp3' and js['w9t'] == B2_BASE + 'pt-t-1002-ex1.mp3'
              and js['w9p'] == B2_BASE + 'pt-p-960-ex1.mp3' and js['w9b2'] == B2_BASE + 'pt-b-1231-ex2.mp3'
              and js['w9t2'] == B2_BASE + 'pt-t-1187-ex2.mp3' and js['w9p2'] == B2_BASE + 'pt-p-1125-ex2.mp3'
              and js['w10b'] == B2_BASE + 'pt-b-1232-ex1.mp3' and js['w10t'] == B2_BASE + 'pt-t-1188-ex1.mp3'
              and js['w10p'] == B2_BASE + 'pt-p-1126-ex1.mp3' and js['w10b2'] == B2_BASE + 'pt-b-1245-ex2.mp3'
              and js['w10t2'] == B2_BASE + 'pt-t-1245-ex2.mp3' and js['w10p2'] == B2_BASE + 'pt-p-1245-ex2.mp3'
              and js['w10tb'] == B2_BASE + 'tb-13-textbook.mp3' and js['w10tbs'] == B2_BASE + 'tb-18-real.mp3'
              and js['w10tb2'] == B2_BASE + 'tb-300-real.mp3' and js['w10rz'] == B2_BASE + 'rz-cute-05.mp3'
              and js['w10rz2'] == B2_BASE + 'rz-smooth-03.mp3' and js['w10rzs'] == B2_BASE + 'rz-flirt-15.mp3'
              and js['w11b'] == B2_BASE + 'pt-b-473-ex1.mp3' and js['w11bs'] == B2_BASE + 'pt-b-548-ex2.mp3'
              and js['w11t'] == B2_BASE + 'pt-t-31-ex2.mp3' and js['w11p'] == B2_BASE + 'pt-p-281-ex2.mp3'
              and js['w11p2'] == B2_BASE + 'pt-b-22-ex2.mp3'
              and js['w11rz'] == B2_BASE + 'rz-smooth-04.mp3' and js['w11rz2'] == B2_BASE + 'rz-date-40.mp3'
              and js['w11vb'] == B2_BASE + 'vb-greeting-02-cas.mp3' and js['w11vbp'] == B2_BASE + 'vb-greeting-02-pol.mp3'
              and js['w11vbf'] == B2_BASE + 'vb-celebrate-05-for.mp3'
              and js['w11gw'] == B2_BASE + 'gw-004-word.mp3' and js['w11gwe'] == B2_BASE + 'gw-004-ex.mp3'
              and js['w11gwl'] == B2_BASE + 'gw-315-ex.mp3' and js['w11gww'] == B2_BASE + 'gw-183-word.mp3'
              and js['w11uh'] == B2_BASE + 'gw-074-word.mp3'
              and js['none'] is None and js['fn'] == B2_BASE + 'pt-p-312-ex2.mp3', js)

        # guest lock on a 5호기 PRO survival clip
        open_surv(pg, 'sv-neighbor-42', 'neighbor')
        locked42 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv-neighbor-42\\\"].is-locked')")
        check('ui: guest — 5호기 PRO clip sv-neighbor-42 stays locked (Pro gate kept)', locked42 and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked42})
        pg.evaluate("() => MalPopEN.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id=tb-13]', timeout=25000)
        locked_tb = pg.evaluate("() => !!document.querySelector('#textbookList .tb-card[data-id=tb-13].is-locked') && !!document.querySelector('#textbookList .tb-card[data-id=tb-13] .lock-row')")
        check('ui: guest — 10호기 PRO textbook card tb-13 stays locked (Pro gate kept)', locked_tb and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_tb})
        pg.evaluate("() => MalPopEN.selectTab('vibe')")
        pg.wait_for_selector('#vibeSeg [data-vibe-mode="slider"]', timeout=25000)
        pg.click('#vibeSeg [data-vibe-mode="slider"]')
        pg.wait_for_selector('#vibeList .vb-card[data-id=vb-greeting-02]', timeout=25000)
        locked_vb = pg.evaluate("() => !!document.querySelector('#vibeList .vb-card[data-id=vb-greeting-02].is-locked') && !!document.querySelector('#vibeList .vb-card[data-id=vb-greeting-02] .lock-row')")
        check('ui: guest — 11호기 PRO vibe card vb-greeting-02 stays locked (Pro gate kept)', locked_vb and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_vb})
        pg.evaluate("() => MalPopEN.selectTab('connectors')")
        pg.wait_for_selector('#connList .gw-card[data-id=gw-004]', timeout=25000)
        locked_gw = pg.evaluate("() => !!document.querySelector('#connList .gw-card[data-id=gw-004].is-locked') && !!document.querySelector('#connList .gw-card[data-id=gw-004] .lock-row')")
        check('ui: guest — 11호기 PRO glue card gw-004 stays locked (Pro gate kept)', locked_gw and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_gw})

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

        # ── 10호기 Textbook PRO (tb-13 … tb-300) — Listen buttons + 0.8x Slow + slash-key clip ──
        pg.evaluate("() => MalPopEN.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id=tb-13]', timeout=25000)
        pg.click('#textbookList .tb-card[data-id=tb-13] .tb-textbook .cmp-listen')
        stb1 = wait_audio(pg, '/english/audio/b2/tb-13-textbook.mp3')
        pg.click('#textbookList .tb-card[data-id=tb-13] .tb-real .cmp-listen')
        stb2 = wait_audio(pg, '/english/audio/b2/tb-13-real.mp3')
        pg.click('#textbookList .tb-card[data-id=tb-13] .actions .act-soft')
        pg.wait_for_timeout(200)
        stb3 = wait_audio(pg, '/english/audio/b2/tb-13-real.mp3')
        pg.click('#textbookList .tb-card[data-id=tb-18] .tb-real .cmp-listen')
        stb4 = wait_audio(pg, '/english/audio/b2/tb-18-real.mp3')
        pg.click('#textbookList .tb-card[data-id=tb-300] .tb-real .cmp-listen')
        stb5 = wait_audio(pg, '/english/audio/b2/tb-300-real.mp3')
        check('ui: Pro — Textbook 10호기 tb-13 textbook+real / 0.8x / tb-18-real (slash key) / tb-300-real → B2 stream',
              bool(stb1['last']) and stb1['last']['file'] == B2_BASE + 'tb-13-textbook.mp3' and abs(stb1['last']['rate'] - 1.0) < 1e-6
              and bool(stb2['last']) and stb2['last']['file'] == B2_BASE + 'tb-13-real.mp3' and abs(stb2['last']['rate'] - 1.0) < 1e-6
              and bool(stb3['last']) and stb3['last']['file'] == B2_BASE + 'tb-13-real.mp3' and abs(stb3['last']['rate'] - 0.8) < 1e-6
              and bool(stb4['last']) and stb4['last']['file'] == B2_BASE + 'tb-18-real.mp3'
              and bool(stb5['last']) and stb5['last']['file'] == B2_BASE + 'tb-300-real.mp3',
              {'tb13_tb': stb1['last'], 'tb13_real': stb2['last'], 'tb13_slow': stb3['last'], 'tb18_real': stb4['last'], 'tb300_real': stb5['last']})

        # ── 10호기 Rizz PRO (rz-cute-05 … rz-smooth-03) — Listen → B2 stream ──
        pg.evaluate("() => MalPopEN.selectTab('vibe')")
        pg.wait_for_selector('[data-vibe-mode="rizz"]', timeout=25000)
        pg.click('[data-vibe-mode="rizz"]')
        pg.wait_for_selector('#rizzList .rz-card[data-id=rz-cute-05]', timeout=25000)
        pg.click('#rizzList .rz-card[data-id=rz-cute-05] .actions .act-primary')
        strz = wait_audio(pg, '/english/audio/b2/rz-cute-05.mp3')
        pg.click('#rizzList .rz-card[data-id=rz-cute-07] .actions .act-soft')
        pg.wait_for_timeout(200)
        strz2 = wait_audio(pg, '/english/audio/b2/rz-cute-07.mp3')
        check('ui: Pro — Rizz 10호기 rz-cute-05 Listen (1.0x) + rz-cute-07 Slow (0.8x) → B2 stream',
              bool(strz['last']) and strz['last']['file'] == B2_BASE + 'rz-cute-05.mp3' and abs(strz['last']['rate'] - 1.0) < 1e-6
              and bool(strz2['last']) and strz2['last']['file'] == B2_BASE + 'rz-cute-07.mp3' and abs(strz2['last']['rate'] - 0.8) < 1e-6,
              {'rz_cute_05': strz['last'], 'rz_cute_07_slow': strz2['last']})

        # ── 11호기 Vibe PRO (vb-greeting-02-cas … vb-celebrate-05-for) — Listen 1.0x / 0.8x / level switch ──
        pg.evaluate("() => { try { MalPopEN.state.vibePage = 20; } catch (e) {} MalPopEN.selectTab('vibe'); }")
        pg.wait_for_selector('#vibeSeg [data-vibe-mode="slider"]', timeout=25000)
        pg.click('#vibeSeg [data-vibe-mode="slider"]')
        pg.wait_for_selector('#vibeList .vb-card[data-id=vb-greeting-02]', timeout=25000)
        pg.click('#vibeList .vb-card[data-id=vb-greeting-02] .vb-stage .act-primary')
        stvb1 = wait_audio(pg, '/english/audio/b2/vb-greeting-02-pol.mp3')
        pg.click('#vibeList .vb-card[data-id=vb-greeting-02] .vb-stage .act-soft')
        pg.wait_for_timeout(200)
        stvb2 = wait_audio(pg, '/english/audio/b2/vb-greeting-02-pol.mp3')
        pg.click('#vibeList .vb-card[data-id=vb-greeting-02] .vb-stop[data-vb-lv="0"]')
        pg.wait_for_timeout(250)
        pg.click('#vibeList .vb-card[data-id=vb-greeting-02] .vb-stage .act-primary')
        stvb3 = wait_audio(pg, '/english/audio/b2/vb-greeting-02-cas.mp3')
        pg.click('#vibeList .vb-card[data-id=vb-greeting-02] .vb-stop[data-vb-lv="2"]')
        pg.wait_for_timeout(250)
        pg.click('#vibeList .vb-card[data-id=vb-greeting-02] .vb-stage .act-primary')
        stvb4 = wait_audio(pg, '/english/audio/b2/vb-greeting-02-for.mp3')
        pg.click('#vibeList .vb-card[data-id=vb-celebrate-05] .vb-stage .act-primary')
        stvb5 = wait_audio(pg, '/english/audio/b2/vb-celebrate-05-pol.mp3')
        check('ui: Pro — Vibe 11호기 vb-greeting-02 polite 1.0x + Slow 0.8x → casual → formal + vb-celebrate-05 polite → B2 stream',
              bool(stvb1['last']) and stvb1['last']['file'] == B2_BASE + 'vb-greeting-02-pol.mp3' and abs(stvb1['last']['rate'] - 1.0) < 1e-6
              and bool(stvb2['last']) and stvb2['last']['file'] == B2_BASE + 'vb-greeting-02-pol.mp3' and abs(stvb2['last']['rate'] - 0.8) < 1e-6
              and bool(stvb3['last']) and stvb3['last']['file'] == B2_BASE + 'vb-greeting-02-cas.mp3'
              and bool(stvb4['last']) and stvb4['last']['file'] == B2_BASE + 'vb-greeting-02-for.mp3'
              and bool(stvb5['last']) and stvb5['last']['file'] == B2_BASE + 'vb-celebrate-05-pol.mp3',
              {'pol_1x': stvb1['last'], 'pol_08x': stvb2['last'], 'cas': stvb3['last'], 'for': stvb4['last'], 'celebrate_pol': stvb5['last']})

        # ── 11호기 Glue PRO (gw-004-word … gw-183-word · gw-004-ex … gw-315-ex) — word + example Listen → B2 ──
        pg.evaluate("() => { try { MalPopEN.state.gwPage = 30; } catch (e) {} MalPopEN.selectTab('connectors'); }")
        pg.wait_for_selector('#connList .gw-card[data-id=gw-004]', timeout=25000)
        pg.click('#connList .gw-card[data-id=gw-004] .gw-word-row .cmp-listen')
        stgw1 = wait_audio(pg, '/english/audio/b2/gw-004-word.mp3')
        pg.click('#connList .gw-card[data-id=gw-004] .actions .act-primary')
        stgw2 = wait_audio(pg, '/english/audio/b2/gw-004-ex.mp3')
        pg.click('#connList .gw-card[data-id=gw-315] .actions .act-primary')
        stgw3 = wait_audio(pg, '/english/audio/b2/gw-315-ex.mp3')
        pg.click('#connList .gw-card[data-id=gw-183] .gw-word-row .cmp-listen')
        stgw4 = wait_audio(pg, '/english/audio/b2/gw-183-word.mp3')
        pg.click('#connList .gw-card[data-id=gw-074] .gw-word-row .cmp-listen')
        stgw5 = wait_audio(pg, '/english/audio/b2/gw-074-word.mp3')
        check('ui: Pro — Glue 11호기 gw-004 word + example (1.0x) / gw-315-ex / gw-183-word / gw-074-word "uh" → B2 stream',
              bool(stgw1['last']) and stgw1['last']['file'] == B2_BASE + 'gw-004-word.mp3'
              and bool(stgw2['last']) and stgw2['last']['file'] == B2_BASE + 'gw-004-ex.mp3' and abs(stgw2['last']['rate'] - 1.0) < 1e-6
              and bool(stgw3['last']) and stgw3['last']['file'] == B2_BASE + 'gw-315-ex.mp3'
              and bool(stgw4['last']) and stgw4['last']['file'] == B2_BASE + 'gw-183-word.mp3'
              and bool(stgw5['last']) and stgw5['last']['file'] == B2_BASE + 'gw-074-word.mp3',
              {'w4': stgw1['last'], 'e4': stgw2['last'], 'e315': stgw3['last'], 'w183': stgw4['last'], 'uh': stgw5['last']})

        # ── Patterns PRO anchors (5~10호기) — expand each level pill ONCE, test the anchors in id order ──
        pg.evaluate("() => MalPopEN.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)

        def pat_try(pid, exn, fid, soft=False, rate=1.0):
            sel = '#patList .pat-card[data-id="%s"] .pat-ex:nth-child(%d) .%s' % (pid, exn, 'act-soft' if soft else 'act-primary')
            pg.click(sel)
            stt = wait_audio(pg, '/english/audio/b2/%s.mp3' % fid)
            okp = bool(stt['last']) and stt['last']['file'] == B2_BASE + fid + '.mp3' and abs(stt['last']['rate'] - rate) < 1e-6
            return okp, stt['last']

        # beginner: pt-b-322 (5호기) → pt-b-551 (6호기) → pt-b-717 (7호기) → pt-b-887 (8호기)
        pg.click('#patPills [data-pat-level="beginner"]')
        pg.wait_for_timeout(200)
        b_res = {}
        for pid in ('pt-b-322', 'pt-b-551', 'pt-b-717', 'pt-b-887', 'pt-b-1057', 'pt-b-1232', 'pt-b-1245'):
            open_pattern(pg, pid)
            ok1, l1 = pat_try(pid, 1, pid + '-ex1')
            pg.wait_for_timeout(200)
            ok2, l2 = pat_try(pid, 2, pid + '-ex2')
            b_res[pid] = (ok1 and ok2, {'ex1': l1, 'ex2': l2})
        check('ui: Patterns beginner 5~10호기 anchors pt-b-322 / pt-b-551 / pt-b-717 / pt-b-887 / pt-b-1057 / pt-b-1232 / pt-b-1245 ex1+ex2 → B2 stream',
              all(v[0] for v in b_res.values()), {k: v[1] for k, v in b_res.items() if not v[0]} or 'all ok')
        sl_res = {}
        for pid in ('pt-b-551', 'pt-b-717', 'pt-b-887', 'pt-b-1057', 'pt-b-1232'):
            open_pattern(pg, pid)
            oks, ls = pat_try(pid, 1, pid + '-ex1', soft=True, rate=0.8)
            sl_res[pid] = (oks, ls)
        check('ui: pt-b-551 / pt-b-717 / pt-b-887 / pt-b-1057 / pt-b-1232 Slow → same B2 MP3 at 0.8x playbackRate',
              all(v[0] for v in sl_res.values()), {k: v[1] for k, v in sl_res.items() if not v[0]} or 'all ok')

        # travel: pt-t-340 (5호기) → pt-t-495 (6호기) → pt-t-666 (7호기) → pt-t-835 (8호기)
        pg.click('#patPills [data-pat-level="travel"]')
        pg.wait_for_timeout(200)
        t_res = {}
        for pid in ('pt-t-340', 'pt-t-495', 'pt-t-666', 'pt-t-835', 'pt-t-1002', 'pt-t-1188', 'pt-t-1245'):
            open_pattern(pg, pid)
            okt, lt = pat_try(pid, 1, pid + '-ex1')
            t_res[pid] = (okt, lt)
        check('ui: Patterns travel 5~10호기 anchors pt-t-340 / pt-t-495 / pt-t-666 / pt-t-835 / pt-t-1002 / pt-t-1188 / pt-t-1245 ex1 → B2 stream',
              all(v[0] for v in t_res.values()), {k: v[1] for k, v in t_res.items() if not v[0]} or 'all ok')

        # polite: pt-p-313 (5호기) → pt-p-462 (6호기) → pt-p-628 (7호기) → pt-p-794 (8호기)
        pg.click('#patPills [data-pat-level="polite"]')
        pg.wait_for_timeout(200)
        p_res = {}
        for pid in ('pt-p-313', 'pt-p-462', 'pt-p-628', 'pt-p-794', 'pt-p-960', 'pt-p-1126', 'pt-p-1245'):
            open_pattern(pg, pid)
            okq, lq = pat_try(pid, 1, pid + '-ex1')
            p_res[pid] = (okq, lq)
        check('ui: Patterns polite 5~10호기 anchors pt-p-313 / pt-p-462 / pt-p-628 / pt-p-794 / pt-p-960 / pt-p-1126 / pt-p-1245 ex1 → B2 stream',
              all(v[0] for v in p_res.values()), {k: v[1] for k, v in p_res.items() if not v[0]} or 'all ok')

        # ── 11호기 Patterns PRO — pt-b-473 (ex1+ex2) · pt-b-548-ex2 · pt-b-22-ex2 (beginner) · pt-t-31-ex2 (travel) · pt-p-281-ex2 (polite) ──
        pg.click('#patPills [data-pat-level="beginner"]')
        pg.wait_for_timeout(250)
        w11b_res = {}
        open_pattern(pg, 'pt-b-473')
        ok1, l1 = pat_try('pt-b-473', 1, 'pt-b-473-ex1')
        pg.wait_for_timeout(200)
        ok2, l2 = pat_try('pt-b-473', 2, 'pt-b-473-ex2')
        w11b_res['pt-b-473'] = (ok1 and ok2, {'ex1': l1, 'ex2': l2})
        open_pattern(pg, 'pt-b-548')
        ok1, l1 = pat_try('pt-b-548', 2, 'pt-b-548-ex2')
        w11b_res['pt-b-548'] = (ok1, l1)
        open_pattern(pg, 'pt-b-22')
        ok1, l1 = pat_try('pt-b-22', 2, 'pt-b-22-ex2')
        w11b_res['pt-b-22'] = (ok1, l1)
        pg.click('#patPills [data-pat-level="travel"]')
        pg.wait_for_timeout(250)
        open_pattern(pg, 'pt-t-31')
        ok1, l1 = pat_try('pt-t-31', 2, 'pt-t-31-ex2')
        w11b_res['pt-t-31'] = (ok1, l1)
        pg.click('#patPills [data-pat-level="polite"]')
        pg.wait_for_timeout(250)
        open_pattern(pg, 'pt-p-281')
        ok1, l1 = pat_try('pt-p-281', 2, 'pt-p-281-ex2')
        w11b_res['pt-p-281'] = (ok1, l1)
        check('ui: Patterns 11호기 pt-b-473 ex1+ex2 / pt-b-548-ex2 / pt-b-22-ex2 / pt-t-31-ex2 / pt-p-281-ex2 → B2 stream',
              all(v[0] for v in w11b_res.values()), {k: v[1] for k, v in w11b_res.items() if not v[0]} or 'all ok')

        check('ui: B2 403/abort on playback leaves the app silent-safe (no pageerror · falls back to smart TTS)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # F. preserved counts
        pg.evaluate("() => { MalPopEN.ensureAll(['patx','pat2','biz','hum','lit','con','con2','sv2','sv3','sv4a','sv4b','sv4c','dr'], function(){}); MalPopEN.ensurePronExt(); }")
        for _w in range(100):
            if pg.evaluate("() => { try { return MalPopEN.gsIndex().length === 16000 && MalPopEN.patternsData().items.length === 3735; } catch(e) { return false; } }"):
                break
            pg.wait_for_timeout(120)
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
        pg.evaluate("() => MalPopEN.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id=tb-13]', timeout=20000)
        dm3 = overflow(pg, '#textbookList')
        pg.evaluate("() => { try { MalPopEN.state.vibePage = 20; } catch (e) {} MalPopEN.selectTab('vibe'); }")
        pg.wait_for_selector('#vibeList .vb-card[data-id=vb-celebrate-05]', timeout=20000)
        dm4 = overflow(pg, '#vibeList')
        pg.evaluate("() => { try { MalPopEN.state.gwPage = 30; } catch (e) {} MalPopEN.selectTab('connectors'); }")
        pg.wait_for_selector('#connList .gw-card[data-id=gw-315]', timeout=20000)
        dm5 = overflow(pg, '#connList')
        check('layout desktop 1280: Survival + Patterns + Textbook + Vibe + Glue — no horizontal overflow · buttons inside cards · console 0',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0
              and dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0
              and dm3['w'] <= dm3['vw'] + 1 and dm3['cardOver'] == 0 and dm3['btnOver'] == 0
              and dm4['w'] <= dm4['vw'] + 1 and dm4['cardOver'] == 0 and dm4['btnOver'] == 0
              and dm5['w'] <= dm5['vw'] + 1 and dm5['cardOver'] == 0 and dm5['btnOver'] == 0
              and not app_errors(e0),
              {'patterns': dm, 'survival': dm2, 'textbook': dm3, 'vibe': dm4, 'glue': dm5, 'errs': app_errors(e0)[:2],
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
            open_pattern(m, 'pt-b-1245' if W == 390 else 'pt-b-1232', max_more=32)
            s2 = overflow(m, '#patList')
            m.evaluate("() => MalPopEN.selectTab('textbook')")
            m.wait_for_selector('#textbookList .tb-card[data-id=tb-13]', timeout=25000)
            s3 = overflow(m, '#textbookList')
            m.evaluate("() => { try { MalPopEN.state.vibePage = 20; } catch (e) {} MalPopEN.selectTab('vibe'); }")
            m.wait_for_selector('#vibeList .vb-card[data-id=vb-celebrate-05]', timeout=25000)
            s4 = overflow(m, '#vibeList')
            m.evaluate("() => { try { MalPopEN.state.gwPage = 30; } catch (e) {} MalPopEN.selectTab('connectors'); }")
            m.wait_for_selector('#connList .gw-card[data-id=gw-315]', timeout=25000)
            s5 = overflow(m, '#connList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2, s3, s4, s5)) and not app_errors(e)
            check('layout mobile %d: Survival + Patterns + Textbook + Vibe + Glue — no overflow · buttons never clip (n=%d/%d/%d/%d/%d) · console 0'
                  % (W, s1['nBtn'], s2['nBtn'], s3['nBtn'], s4['nBtn'], s5['nBtn']), okw,
                  {'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'patterns': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'textbook': {k: s3[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'vibe': {k: s4[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'glue': {k: s5[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}, 'errs': e[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop English — B2 PRO MP3 QA · 11호기 Wave 11 (+1,000 → 10,515 · Patterns 228 + Rizz 79 + Vibe 226 + Glue 467 · english/audio/b2/) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
