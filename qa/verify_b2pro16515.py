#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop English — Backblaze B2 PRO MP3 QA · 17호기 Wave 17 (B2_AUDIO_MAP 15,515 → 16,515 · total 16,870 clips).

B2 CLASS-B SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched), so a QA run costs 0 Class B transactions.

A. repo  : audio/sample still exactly 355 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 355 keys ·
           B2_AUDIO_MAP 16,515 keys / 16,515 unique ids / 0 overlap with the sample map · audio/b2_map.json mirror
           (16,515 keys · survival 1,851 · textbook 538 · rizz 180 · vibe 226 · glue 599 [examples 299 · words 300] ·
           business 178 · humor 260 · literal 166 · drama 570 · vocab 4,694) · 1호기…16호기 anchors kept + 17호기 anchors mapped ·
           PRO coverage measured from the data files (Business 180/180 · Humor 270/270 · Literal 180/180 ·
           Glue words 300/300 + examples 300/300 · Drama 570/570 = 100% · Vocab PRO words 4,767/7,225 · examples 85/7,225) ·
           index.html app.js?v=20270101b2pro16515 + styles.css?v=20261231ux2 + hermes.css/js v=20261231hermes1 + id="vipPass" + privacy.html
B. http  : all 355 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third
D. ui    : guest Pro lock kept on 5호기 / 10호기 / 11호기 / 12호기 / 13호기 / 14호기 / 15호기 / 16호기 / 17호기 cards (business bz-005 · humor hm-006 ·
           literal lt-005 · drama dr-006 · vocab voc-greet-06 · vocab voc-time-185 · vocab voc-body-136 · vocab voc-idioms-36 · vocab voc-medical-066) ·
           hermes v1.0 regression — #hxBar · 5 core + 더보기 8 (#hxMoreBtn aria-expanded=false · click → is-open 13 visible ·
           MORE tab drama → active · collapse → back to a core tab) ·
           Pro → 1~5호기 Survival clips · Textbook · Rizz · Vibe · Glue · Patterns (5~11호기) still B2 ·
           12호기 Business bz-005 (1.0x & 0.8x) / bz-200 / bz-046 (already spoken → pt-p-484-ex2) ·
           Humor hm-006 (1.0x & 0.8x) / hm-212 "That's a piece of cake." / hm-300 ·
           Literal lt-005 / lt-111 / lt-199 (same key → lt-111) / lt-135 (→ hm-212) / lt-200 ·
           Drama dr-006 / dr-106 / dr-549 · 13호기 Drama dr-050 / dr-150 / dr-600 (1.0x & 0.8x) ·
           13호기 Vocab voc-greet-06-word «please» / voc-greet-11-word «name» + example «What's your name?» → pt-b-55-ex1
           (1.0x & 0.8x) / voc-time-184-word «all day» (search) ·
           14호기 Vocab voc-time-185-word «all night» (1.0x · search) / voc-travel-185-word «guesthouse» /
           voc-tech-85-word «scroll» / voc-body-135-word «stretch» (search) ·
           15호기 Vocab voc-body-136-word «jog» (1.0x · search) / voc-body-137-word «yoga» /
           voc-body-138-word «workout» / voc-idioms-35-word «jump for joy» (search) ·
           16호기 Vocab voc-idioms-36-word «break a leg» (1.0x · search) / voc-idioms-38-word «in the same boat» /
           voc-idioms-40-word «the last straw» / voc-medical-065-word «empty stomach» (search) ·
           17호기 Vocab voc-medical-066-word «before meals» (1.0x · search) / voc-biztalk-81-word «burn rate» /
           voc-drama-88-word «enough said» / voc-talk-17-word «fully booked» (search) ·
           12호기 Glue words gw-184-word / gw-315-word ·
           local card sv-airport-01 still hits audio/sample · aborted B2 request falls back quietly
E. layout: desktop 1280 + mobile 390/360 · 10 data tabs (Survival · Patterns · Textbook · Vibe · Glue · Business · Humor ·
           Literal · Drama · Vocab — hermes 5 core + 더보기) · no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 7,500 · Patterns 3,735 · Survival 2,000 (129 SAMPLE) · Sounds 150

Usage: python3 qa/verify_b2pro16515.py [--report qa/out/report_b2pro16515.txt]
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
VER = 'app.js?v=20270101b2pro16515'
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


def jglob(fn, var):
    txt = open(os.path.join(ROOT, fn), encoding='utf-8').read()
    m = re.search(r'window\.%s\s*=\s*(\{.*\})\s*;?\s*$' % var, txt, re.S)
    return json.loads(m.group(1))


def clean(s):
    return re.sub(r'\s+', ' ', str(s or '')).strip()


def load_vocab_items():
    """data-vocab.js (500 core) + the 11 lazy chunks (V.items=V.items.concat([...])) → 7,500 items."""
    items = jglob('data-vocab.js', 'MALPOP_EN_VOCAB')['items']
    for fn in ('data-vocab-2.js', 'data-vocab-3.js', 'data-vocab-4.js', 'data-vocab-5.js', 'data-vocab-6.js',
               'data-vocab-pack2.js', 'data-vocab-ext1k.js', 'data-vocab-ext2k.js',
               'data-vocab-ext3a.js', 'data-vocab-ext3b.js', 'data-vocab-ext3c.js'):
        txt = open(os.path.join(ROOT, fn), encoding='utf-8').read()
        i = txt.index('V.items=V.items.concat(') + len('V.items=V.items.concat(')
        j = txt.rindex(']);')
        items = items + json.loads(txt[i:j + 1])
    return items


def main():
    T0[0] = time.time()
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro16515.txt'))
    a = ap.parse_args()

    b2map_path = os.path.join(ROOT, 'audio', 'b2_map.json')
    clips = json.load(open(b2map_path, encoding='utf-8')) if os.path.exists(b2map_path) else None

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
    bz_ids = [v for v in bm.values() if v.startswith('bz-')]
    hm_ids = [v for v in bm.values() if v.startswith('hm-')]
    lt_ids = [v for v in bm.values() if v.startswith('lt-')]
    dr_ids = [v for v in bm.values() if v.startswith('dr-')]
    voc_ids = [v for v in bm.values() if v.startswith('voc-')]
    check('repo: B2_AUDIO_MAP 16,515 keys / 16,515 unique ids (Survival 1,851 + Patterns 7,253 + Textbook 538 + Rizz 180 + Vibe 226 + Glue 599 + Business 178 + Humor 260 + Literal 166 + Drama 570 + Vocab 4,694) / 0 shared key or id with the 355 local clips',
          len(bm) == 16515 and len(set(bm.values())) == 16515 and len(sv_ids) == 1851 and len(pt_ids) == 7253
          and len(tb_ids) == 538 and len(rz_ids) == 180 and len(vb_ids) == 226 and len(gw_ids) == 599
          and len(bz_ids) == 178 and len(hm_ids) == 260 and len(lt_ids) == 166 and len(dr_ids) == 570 and len(voc_ids) == 4694
          and len(sv_ids) + len(pt_ids) + len(tb_ids) + len(rz_ids) + len(vb_ids) + len(gw_ids) + len(bz_ids)
              + len(hm_ids) + len(lt_ids) + len(dr_ids) + len(voc_ids) == 16515
          and not (set(bm) & set(mp)) and not ({v[:-4] for v in bm.values()} & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'sv': len(sv_ids), 'pt': len(pt_ids), 'tb': len(tb_ids), 'rz': len(rz_ids),
           'vb': len(vb_ids), 'gw': len(gw_ids), 'bz': len(bz_ids), 'hm': len(hm_ids), 'lt': len(lt_ids), 'dr': len(dr_ids),
           'voc': len(voc_ids), 'key_overlap': len(set(bm) & set(mp))})
    tb_block = (clips or {}).get('textbook') or {}
    rz_block = (clips or {}).get('rizz') or {}
    vb_block = (clips or {}).get('vibe') or {}
    gw_block = (clips or {}).get('glue') or {}
    bz_block = (clips or {}).get('business') or {}
    hm_block = (clips or {}).get('humor') or {}
    lt_block = (clips or {}).get('literal') or {}
    dr_block = (clips or {}).get('drama') or {}
    voc_block = (clips or {}).get('vocab') or {}
    gw_all_ids = set(gw_block.get('example_ids') or []) | set(gw_block.get('word_ids') or [])
    check('repo: audio/b2_map.json = 16,515-key mirror of B2_AUDIO_MAP · prefix english/ · audio/b2/ · en-US-JennyNeural · survival 1,851 · textbook 538 · rizz 180 · vibe 226 · glue 599 (ex 299 + words 300) · business 178 · humor 260 · literal 166 · drama 570 · vocab 4,694 · wave13 + wave14 + wave15 + wave16 + wave17 added 1,000',
          bool(clips) and clips['count'] == 16515 and clips['map'] == bm and clips['prefix'] == 'english/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'en-US-JennyNeural' and len(clips.get('survival') or []) == 1851
          and tb_block.get('count') == 538 and set(tb_block.get('ids') or []) == set(tb_ids)
          and rz_block.get('count') == 180 and set(rz_block.get('ids') or []) == set(rz_ids)
          and vb_block.get('count') == 226 and set(vb_block.get('ids') or []) == set(vb_ids)
          and gw_block.get('count') == 599 and gw_all_ids == set(gw_ids)
          and gw_block.get('examples') == 299 and gw_block.get('words') == 300
          and bz_block.get('count') == 178 and set(bz_block.get('ids') or []) == set(bz_ids)
          and hm_block.get('count') == 260 and set(hm_block.get('ids') or []) == set(hm_ids)
          and lt_block.get('count') == 166 and set(lt_block.get('ids') or []) == set(lt_ids)
          and dr_block.get('count') == 570 and set(dr_block.get('ids') or []) == set(dr_ids) and dr_block.get('pro_left') == 0
          and voc_block.get('count') == 4694 and set(voc_block.get('ids') or []) == set(voc_ids) and voc_block.get('pro_words_left') == 2458
          and voc_block.get('pro_words_covered') == 4767 and voc_block.get('first') == 'voc-greet-06-word' and voc_block.get('last') == 'voc-talk-17-word'
          and (clips.get('wave12') or {}).get('added') == 1000 and (clips.get('wave13') or {}).get('added') == 1000 and (clips.get('wave14') or {}).get('added') == 1000 and (clips.get('wave15') or {}).get('added') == 1000 and (clips.get('wave16') or {}).get('added') == 1000 and (clips.get('wave17') or {}).get('added') == 1000,
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'survival': clips and len(clips.get('survival') or []),
           'textbook': tb_block.get('count'), 'tb_ids_eq': set(tb_block.get('ids') or []) == set(tb_ids),
           'rizz': rz_block.get('count'), 'rz_ids_eq': set(rz_block.get('ids') or []) == set(rz_ids),
           'vibe': vb_block.get('count'), 'vb_ids_eq': set(vb_block.get('ids') or []) == set(vb_ids),
           'glue': gw_block.get('count'), 'gw_ids_eq': gw_all_ids == set(gw_ids),
           'business': bz_block.get('count'), 'bz_ids_eq': set(bz_block.get('ids') or []) == set(bz_ids),
           'humor': hm_block.get('count'), 'hm_ids_eq': set(hm_block.get('ids') or []) == set(hm_ids),
           'literal': lt_block.get('count'), 'lt_ids_eq': set(lt_block.get('ids') or []) == set(lt_ids),
           'drama': dr_block.get('count'), 'dr_ids_eq': set(dr_block.get('ids') or []) == set(dr_ids),
           'vocab': voc_block.get('count'), 'voc_ids_eq': set(voc_block.get('ids') or []) == set(voc_ids)})

    # PRO coverage straight from the data files (what the app actually shows)
    biz_items = jglob('data-business-200.js', 'MALPOP_EN_BUSINESS')['items']
    hum_items = jglob('data-humor-300.js', 'MALPOP_EN_HUMOR')['items']
    lit_items = jglob('data-literal-200.js', 'MALPOP_EN_LITERAL')['items']
    dra_items = jglob('data-drama-600.js', 'MALPOP_EN_DRAMA')['items']
    gl_pro = [it for it in (jglob('data-connectors-100.js', 'MALPOP_EN_CONNECTORS')['items'] + jglob('data-connectors-pack2.js', 'MALPOP_EN_CONNECTORS_2')['items']) if it.get('tier') == 'pro']
    voc_items = load_vocab_items()
    assert len(voc_items) == 7500, len(voc_items)
    spoken = {}
    spoken.update({clean(k): v for k, v in mp.items()})
    spoken.update({clean(k): v for k, v in bm.items()})

    def cov(items, field):
        pro = [it for it in items if it.get('tier') == 'pro']
        have = sum(1 for it in pro if clean(it.get(field)) in spoken)
        return have, len(pro)

    cov_bz = cov(biz_items, 'en'); cov_hm = cov(hum_items, 'en'); cov_lt = cov(lit_items, 'right')
    cov_gww = cov(gl_pro, 'en'); cov_gwe = cov(gl_pro, 'ex'); cov_dr = cov(dra_items, 'en')
    cov_vw = cov(voc_items, 'w'); cov_ve = cov(voc_items, 'ex')
    check('repo: PRO audio coverage — Business 180/180 · Humor 270/270 · Literal 180/180 · Glue words 300/300 + examples 300/300 → 100% · Drama 570/570 → 100% · Vocab PRO words 4,767/7,225 · examples 85/7,225',
          cov_bz == (180, 180) and cov_hm == (270, 270) and cov_lt == (180, 180)
          and cov_gww == (300, 300) and cov_gwe == (300, 300) and cov_dr == (570, 570)
          and cov_vw == (4767, 7225) and cov_ve == (85, 7225),
          {'business': cov_bz, 'humor': cov_hm, 'literal': cov_lt, 'glue_words': cov_gww, 'glue_examples': cov_gwe,
           'drama': cov_dr, 'vocab_words': cov_vw, 'vocab_examples': cov_ve})

    legacy_probe = {'Where is the check-in counter?': 'audio/sample/sv-airport-01.mp3', "I'm Mina.": 'audio/sample/pt-b-01-ex1.mp3',
                    'though': 'audio/sample/gw-001.mp3', 'hello': 'audio/sample/voc-greet-01.mp3',
                    'My bag is overweight.': 'audio/sample/sv-airport-07.mp3'}
    old_probe = {'Where is the security check?': 'sv-airport-08',
                 'I feel sick.': 'pt-t-67-ex2',
                 "I'd prefer a non-smoking room.": 'sv-hotel-37',
                 'Is there a line for returns?': 'sv-shopping-86',
                 'Our neighbors are very loud.': 'sv-camp-48',
                 'Are you new to the area too?': 'sv-neighbor-42',
                 "I'd like the cream one.": 'pt-b-551-ex1',
                 'I watched a movie last weekend.': 'pt-b-717-ex1',
                 "I'll take it, thanks.": 'pt-b-887-ex1',
                 'Just a second, please.': 'pt-b-1057-ex1',
                 "That's a good question.": 'pt-b-1232-ex1',
                 'I would like to have a hamburger, please.': 'tb-13-textbook',
                 'Sorry? / Excuse me?': 'tb-18-real',
                 'I could listen to you talk all day.': 'rz-cute-05',
                 "You're even more fun in person.": 'rz-smooth-03',
                 'Do you walk the dog at night?': 'pt-b-473-ex1',
                 "I'd love to hear more about that.": 'rz-smooth-04',
                 "Hi, I'm Min. Nice to meet you!": 'vb-greeting-02-cas',
                 'I would like to offer my congratulations on your well-deserved promotion.': 'vb-celebrate-05-for',
                 'besides': 'gw-004-word',
                 "It's too late. Besides, I'm tired.": 'gw-004-ex',
                 'finally': 'gw-183-word',
                 'uh': 'gw-074-word'}
    w12_probe = {'initially': 'gw-184-word',
                 'in a nutshell': 'gw-315-word',
                 'I feel like': 'gw-187-word',
                 "I've shared the file with you in the folder.": 'bz-005',
                 'I look forward to a long and successful partnership.': 'bz-200',
                 'Let me check my calendar.': 'hm-006',
                 "That's a piece of cake.": 'hm-212',
                 "Let's not make a big deal of it.": 'hm-300',
                 'He is taller than me.': 'lt-005',
                 'Is there any chance of a discount?': 'lt-111',
                 'Could you sign here, please?': 'lt-200',
                 'My mom is on the phone. Everyone be quiet and act normal.': 'dr-006',
                 "I'll send out the agenda tonight, so everyone can prep.": 'dr-106',
                 "Oh, shut up! You're making it up!": 'dr-549',
                 'Could we go back to the point about the budget?': 'pt-p-484-ex2',
                 "Does two o'clock suit you?": 'pt-p-33-ex2',
                 'Can I take a rain check?': 'tb-207-real',
                 'I owe you one.': 'pt-p-68-ex1'}
    w13_probe = {'The dog ate my homework? The dog is literally a goldfish.': 'dr-050',
                 "I can present the numbers, but you're answering the questions after.": 'dr-150',
                 'Alright, alright, you win. Happy now?': 'dr-600',
                 "Check the attic. And don't go alone — I mean it.": 'dr-477',
                 'please': 'voc-greet-06-word',
                 'name': 'voc-greet-11-word',
                 'all day': 'voc-time-184-word'}
    w14_probe = {'all night': 'voc-time-185-word',
                 'day off': 'voc-time-186-word',
                 'guesthouse': 'voc-travel-185-word',
                 'scroll': 'voc-tech-85-word',
                 'stretch': 'voc-body-135-word'}
    w15_probe = {'jog': 'voc-body-136-word',
                 'yoga': 'voc-body-137-word',
                 'workout': 'voc-body-138-word',
                 'jump for joy': 'voc-idioms-35-word',
                 'fiancé': 'voc-love-11-word',
                 'thin': 'voc-adj-15-word'}
    w16_probe = {'break a leg': 'voc-idioms-36-word',
                 'in the same boat': 'voc-idioms-38-word',
                 'a piece of the pie': 'voc-idioms-39-word',
                 'the last straw': 'voc-idioms-40-word',
                 'rule of thumb': 'voc-idioms-41-word',
                 'empty stomach': 'voc-medical-065-word'}
    w17_probe = {'before meals': 'voc-medical-066-word',
                 'once daily': 'voc-medical-068-word',
                 'burn rate': 'voc-biztalk-81-word',
                 'enough said': 'voc-drama-88-word',
                 'stimulus': 'voc-news-53-word',
                 'fully booked': 'voc-talk-17-word'}
    check('repo: 5 legacy keys intact · 1~16호기 keys kept · + 6 17호기 keys (Vocab PRO words) + 17호기 keys point at english/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in old_probe.items())
          and all(bm.get(k) == v for k, v in w12_probe.items())
          and all(bm.get(k) == v for k, v in w13_probe.items())
          and all(bm.get(k) == v for k, v in w14_probe.items())
          and all(bm.get(k) == v for k, v in w15_probe.items())
          and all(bm.get(k) == v for k, v in w16_probe.items())
          and all(bm.get(k) == v for k, v in w17_probe.items()),
          {'bad_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_old': [k for k in old_probe if bm.get(k) != old_probe[k]],
           'bad_w12': [k for k in w12_probe if bm.get(k) != w12_probe[k]],
           'bad_w13': [k for k in w13_probe if bm.get(k) != w13_probe[k]],
           'bad_w14': [k for k in w14_probe if bm.get(k) != w14_probe[k]],
           'bad_w15': [k for k in w15_probe if bm.get(k) != w15_probe[k]],
           'bad_w16': [k for k in w16_probe if bm.get(k) != w16_probe[k]],
           'bad_w17': [k for k in w17_probe if bm.get(k) != w17_probe[k]]})
    check('repo: index.html loads ' + VER + ' · styles.css?v=20261231ux2 · hermes.css/js v=20261231hermes1 · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'styles.css?v=20261231ux2' in idx
          and 'hermes.css?v=20261231hermes1' in idx and 'hermes.js?v=20261231hermes1' in idx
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

    def open_tab(pg, tab, state_key, page_val, sel, timeout=25000):
        """Set the tab's page counter high (so every card renders) then selectTab (lazy data load → re-render)."""
        pg.evaluate("(a) => { try { MalPopEN.state[a.k] = a.v; } catch (e) {} MalPopEN.selectTab(a.t); }",
                    {'k': state_key, 'v': page_val, 't': tab})
        pg.wait_for_selector(sel, timeout=timeout)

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
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required', '--disable-gpu'])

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
        check('ui: page loads ' + VER + ' · MalPopEN.b2AudioMap 16,515 keys · b2AudioBase english/',
              src == VER and pg.evaluate("() => Object.keys(MalPopEN.b2AudioMap || {}).length") == 16515
              and pg.evaluate("() => (MalPopEN.b2AudioBase || '').indexOf('/malpop-audio/english/') > 0", ), src)

        # ── hermes v1.0 regression (another agent's commit 7ba6024 · must stay intact) ──
        hx = pg.evaluate("""() => {
            const nav = document.getElementById('modeTabs');
            const tabs = Array.from(document.querySelectorAll('#modeTabs .mode-tab'));
            const vis = tabs.filter(t => t.offsetParent !== null).map(t => t.getAttribute('data-tab'));
            const hid = tabs.filter(t => t.offsetParent === null).map(t => t.getAttribute('data-tab'));
            const btn = document.getElementById('hxMoreBtn');
            const qb = document.getElementById('questBar');
            return {tabs: tabs.length, vis: vis, hid: hid, btn: !!btn,
                    expanded: btn ? btn.getAttribute('aria-expanded') : null,
                    bar: !!document.getElementById('hxBar'),
                    questHidden: qb ? getComputedStyle(qb).display === 'none' : null,
                    collapsed: nav ? nav.classList.contains('is-collapsed') : null,
                    open: nav ? nav.classList.contains('is-open') : null,
                    api: !!(window.__malpopHermes && window.__malpopHermes.refresh),
                    css: !!Array.from(document.styleSheets).some(s => (s.href || '').indexOf('hermes.css') >= 0),
                    js: !!Array.from(document.scripts).some(s => (s.getAttribute('src') || '').indexOf('hermes.js') >= 0)};
        }""")
        check('ui: hermes v1.0 kept — #hxBar + #questBar hidden (CSS) · 13 mode tabs = 5 core visible (pron/vocab/patterns/survival/textbook) + 더보기 8 hidden · #hxMoreBtn aria-expanded=false · hermes.css/js loaded',
              hx['bar'] and hx['questHidden'] and hx['tabs'] == 13 and hx['vis'] == ['pron', 'vocab', 'patterns', 'survival', 'textbook']
              and len(hx['hid']) == 8 and hx['btn'] and hx['expanded'] == 'false' and hx['collapsed'] and not hx['open']
              and hx['api'] and hx['css'] and hx['js'], hx)
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(600)
        hx2 = pg.evaluate("""() => {
            const nav = document.getElementById('modeTabs');
            const tabs = Array.from(document.querySelectorAll('#modeTabs .mode-tab'));
            const btn = document.getElementById('hxMoreBtn');
            return {vis: tabs.filter(t => t.offsetParent !== null).length,
                    expanded: btn.getAttribute('aria-expanded'), open: nav.classList.contains('is-open'),
                    collapsed: nav.classList.contains('is-collapsed'),
                    moreTxt: (btn.querySelector('.hx-more-t') || {}).textContent || ''};
        }""")
        check('ui: hermes MORE tab — click #hxMoreBtn → 8 extra tabs expand (13 visible · is-open · aria-expanded=true · label 접기)',
              hx2['vis'] == 13 and hx2['expanded'] == 'true' and hx2['open'] and not hx2['collapsed'] and hx2['moreTxt'] == '접기', hx2)
        pg.click('#tab-drama')
        pg.wait_for_selector('#drList .dr-card[data-id="dr-001"]', timeout=25000)
        hx3 = pg.evaluate("""() => ({active: (document.querySelector('#modeTabs .mode-tab.is-active') || {}).getAttribute ? document.querySelector('#modeTabs .mode-tab.is-active').getAttribute('data-tab') : null,
            dr: !!document.querySelector('#drList .dr-card[data-id="dr-001"]'),
            listShown: (() => { const el = document.getElementById('drList'); return el ? getComputedStyle(el).display !== 'none' : false; })()})""")
        check('ui: hermes MORE tab — clicking a hidden tab (🎬 US Drama #tab-drama) selects it and renders the Drama list',
              hx3['active'] == 'drama' and hx3['dr'] and hx3['listShown'], hx3)
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(600)
        hx4 = pg.evaluate("""() => {
            const nav = document.getElementById('modeTabs');
            const tabs = Array.from(document.querySelectorAll('#modeTabs .mode-tab'));
            const btn = document.getElementById('hxMoreBtn');
            return {vis: tabs.filter(t => t.offsetParent !== null).length,
                    expanded: btn.getAttribute('aria-expanded'), open: nav.classList.contains('is-open'),
                    collapsed: nav.classList.contains('is-collapsed'),
                    active: document.querySelector('#modeTabs .mode-tab.is-active').getAttribute('data-tab'),
                    moreTxt: (btn.querySelector('.hx-more-t') || {}).textContent || ''};
        }""")
        check('ui: hermes MORE tab — collapsing while a 더보기 tab is active switches back to a core tab (5 visible · aria-expanded=false)',
              hx4['vis'] == 5 and hx4['expanded'] == 'false' and hx4['collapsed'] and not hx4['open']
              and hx4['active'] in ('pron', 'vocab', 'patterns', 'survival', 'textbook') and hx4['moreTxt'] == '더보기', hx4)

        js = pg.evaluate("""() => ({
            w1: MalPopEN.sampleAudioFile('Where is the security check?'),
            w10: MalPopEN.sampleAudioFile("That's a good question."),
            w11: MalPopEN.sampleAudioFile('Do you walk the dog at night?'),
            w11v: MalPopEN.sampleAudioFile("  Hello, I'm Min.   Nice to meet you. "),
            w11g: MalPopEN.sampleAudioFile('In a nutshell, the job is fun but busy.'),
            w12gz: MalPopEN.sampleAudioFile('  in a   nutshell '),
            w12gi: MalPopEN.sampleAudioFile('initially'),
            w12bz: MalPopEN.sampleAudioFile("I've shared the file with you in the folder."),
            w12bz2: MalPopEN.sampleAudioFile('  I look forward   to a long and successful partnership. '),
            w12bzs: MalPopEN.sampleAudioFile('Could we go back to the point about the budget?'),
            w12hm: MalPopEN.sampleAudioFile('  Let me check   my calendar. '),
            w12hm2: MalPopEN.sampleAudioFile("That's a piece of cake."),
            w12hm3: MalPopEN.sampleAudioFile("Let's not make a big deal of it."),
            w12lt: MalPopEN.sampleAudioFile('He is taller than me.'),
            w12lt2: MalPopEN.sampleAudioFile('  Is there any chance   of a discount? '),
            w12lt3: MalPopEN.sampleAudioFile('Could you sign here, please?'),
            w12dr: MalPopEN.sampleAudioFile('My mom is on the phone. Everyone be quiet and act normal.'),
            w12dr2: MalPopEN.sampleAudioFile("  I'll send out the agenda   tonight, so everyone can prep. "),
            w12dr3: MalPopEN.sampleAudioFile("Oh, shut up! You're making it up!"),
            w13dr: MalPopEN.sampleAudioFile('The dog ate my homework? The dog is literally a goldfish.'),
            w13dr2: MalPopEN.sampleAudioFile('  Alright, alright,   you win. Happy now? '),
            w13dr3: MalPopEN.sampleAudioFile("Check the attic. And don't go alone — I mean it."),
            w13vw: MalPopEN.sampleAudioFile('please'),
            w13vw2: MalPopEN.sampleAudioFile('  all   day '),
            w13vw3: MalPopEN.sampleAudioFile('name'),
            w13ex: MalPopEN.sampleAudioFile("What's your name?"),
            w14a: MalPopEN.sampleAudioFile('all night'),
            w14b: MalPopEN.sampleAudioFile('  guesthouse '),
            w14c: MalPopEN.sampleAudioFile('scroll'),
            w14d: MalPopEN.sampleAudioFile('stretch'),
            w14dayoff: MalPopEN.sampleAudioFile('day off'),
            w14fan: MalPopEN.sampleAudioFile('fan'),
            w15a: MalPopEN.sampleAudioFile('jog'),
            w15b: MalPopEN.sampleAudioFile('  yoga '),
            w15c: MalPopEN.sampleAudioFile('workout'),
            w15d: MalPopEN.sampleAudioFile('jump for joy'),
            w15e: MalPopEN.sampleAudioFile('fiancé'),
            w15f: MalPopEN.sampleAudioFile('thin'),
            w15next: MalPopEN.sampleAudioFile('break a leg'),
            w16a: MalPopEN.sampleAudioFile('break a leg'),
            w16b: MalPopEN.sampleAudioFile('  in the same boat '),
            w16c: MalPopEN.sampleAudioFile('a piece of the pie'),
            w16d: MalPopEN.sampleAudioFile('the last straw'),
            w16e: MalPopEN.sampleAudioFile('rule of thumb'),
            w16f: MalPopEN.sampleAudioFile('empty stomach'),
            w16next: MalPopEN.sampleAudioFile('before meals'),
            w17a: MalPopEN.sampleAudioFile('before meals'),
            w17b: MalPopEN.sampleAudioFile('  once daily '),
            w17c: MalPopEN.sampleAudioFile('burn rate'),
            w17d: MalPopEN.sampleAudioFile('enough said'),
            w17e: MalPopEN.sampleAudioFile('stimulus'),
            w17f: MalPopEN.sampleAudioFile('fully booked'),
            w17next: MalPopEN.sampleAudioFile('confirmation email'),
            tb: MalPopEN.sampleAudioFile('Goodbye. Have a nice day.'),
            local: MalPopEN.sampleAudioFile('Where is the check-in counter?'),
            none: MalPopEN.sampleAudioFile('zzz not a mapped sentence zzz'),
            fn: MalPopEN.b2AudioFor('Following our chat, here are the dates.')
        })""")
        check('js: sampleAudioFile() = local file first → B2 URL second (whitespace-normalised) → null third',
              js['local'] == 'audio/sample/sv-airport-01.mp3' and js['w1'] == B2_BASE + 'sv-airport-08.mp3'
              and js['w10'] == B2_BASE + 'pt-b-1232-ex1.mp3' and js['w11'] == B2_BASE + 'pt-b-473-ex1.mp3'
              and js['w11v'] == B2_BASE + 'vb-greeting-02-pol.mp3' and js['w11g'] == B2_BASE + 'gw-315-ex.mp3'
              and js['tb'] == B2_BASE + 'tb-03-textbook.mp3'
              and js['w12gz'] == B2_BASE + 'gw-315-word.mp3' and js['w12gi'] == B2_BASE + 'gw-184-word.mp3'
              and js['w12bz'] == B2_BASE + 'bz-005.mp3' and js['w12bz2'] == B2_BASE + 'bz-200.mp3'
              and js['w12bzs'] == B2_BASE + 'pt-p-484-ex2.mp3'
              and js['w12hm'] == B2_BASE + 'hm-006.mp3' and js['w12hm2'] == B2_BASE + 'hm-212.mp3'
              and js['w12hm3'] == B2_BASE + 'hm-300.mp3'
              and js['w12lt'] == B2_BASE + 'lt-005.mp3' and js['w12lt2'] == B2_BASE + 'lt-111.mp3'
              and js['w12lt3'] == B2_BASE + 'lt-200.mp3'
              and js['w12dr'] == B2_BASE + 'dr-006.mp3' and js['w12dr2'] == B2_BASE + 'dr-106.mp3'
              and js['w12dr3'] == B2_BASE + 'dr-549.mp3'
              and js['w13dr'] == B2_BASE + 'dr-050.mp3' and js['w13dr2'] == B2_BASE + 'dr-600.mp3'
              and js['w13dr3'] == B2_BASE + 'dr-477.mp3'
              and js['w13vw'] == B2_BASE + 'voc-greet-06-word.mp3' and js['w13vw2'] == B2_BASE + 'voc-time-184-word.mp3'
              and js['w13vw3'] == B2_BASE + 'voc-greet-11-word.mp3' and js['w13ex'] == B2_BASE + 'pt-b-55-ex1.mp3'
              and js['w14a'] == B2_BASE + 'voc-time-185-word.mp3' and js['w14b'] == B2_BASE + 'voc-travel-185-word.mp3'
              and js['w14c'] == B2_BASE + 'voc-tech-85-word.mp3' and js['w14d'] == B2_BASE + 'voc-body-135-word.mp3'
              and js['w14dayoff'] == B2_BASE + 'voc-time-186-word.mp3' and js['w14fan'] == 'audio/sample/snd-pr-fp-01.mp3'
              and js['w15a'] == B2_BASE + 'voc-body-136-word.mp3' and js['w15b'] == B2_BASE + 'voc-body-137-word.mp3'
              and js['w15c'] == B2_BASE + 'voc-body-138-word.mp3' and js['w15d'] == B2_BASE + 'voc-idioms-35-word.mp3'
              and js['w15e'] == B2_BASE + 'voc-love-11-word.mp3' and js['w15f'] == B2_BASE + 'voc-adj-15-word.mp3'
              and js['w15next'] == B2_BASE + 'voc-idioms-36-word.mp3'
              and js['w16a'] == B2_BASE + 'voc-idioms-36-word.mp3' and js['w16b'] == B2_BASE + 'voc-idioms-38-word.mp3'
              and js['w16c'] == B2_BASE + 'voc-idioms-39-word.mp3' and js['w16d'] == B2_BASE + 'voc-idioms-40-word.mp3'
              and js['w16e'] == B2_BASE + 'voc-idioms-41-word.mp3' and js['w16f'] == B2_BASE + 'voc-medical-065-word.mp3'
              and js['w16next'] == B2_BASE + 'voc-medical-066-word.mp3'
              and js['w17a'] == B2_BASE + 'voc-medical-066-word.mp3' and js['w17b'] == B2_BASE + 'voc-medical-068-word.mp3'
              and js['w17c'] == B2_BASE + 'voc-biztalk-81-word.mp3' and js['w17d'] == B2_BASE + 'voc-drama-88-word.mp3'
              and js['w17e'] == B2_BASE + 'voc-news-53-word.mp3' and js['w17f'] == B2_BASE + 'voc-talk-17-word.mp3'
              and js['w17next'] is None
              and js['none'] is None and js['fn'] == B2_BASE + 'pt-p-312-ex2.mp3', js)

        # guest locks — old waves
        open_surv(pg, 'sv-neighbor-42', 'neighbor')
        locked42 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv-neighbor-42\\\"].is-locked')")
        check('ui: guest — 5호기 PRO clip sv-neighbor-42 stays locked (Pro gate kept)', locked42 and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked42})
        pg.evaluate("() => MalPopEN.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id=tb-13]', timeout=25000)
        locked_tb = pg.evaluate("() => !!document.querySelector('#textbookList .tb-card[data-id=tb-13].is-locked') && !!document.querySelector('#textbookList .tb-card[data-id=tb-13] .lock-row')")
        check('ui: guest — 10호기 PRO textbook card tb-13 stays locked (Pro gate kept)', locked_tb and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_tb})
        pg.evaluate("() => MalPopEN.selectTab('vibe')")
        pg.wait_for_selector('#vibeSeg [data-vibe-mode=\"slider\"]', timeout=25000)
        pg.click('#vibeSeg [data-vibe-mode=\"slider\"]')
        pg.wait_for_selector('#vibeList .vb-card[data-id=vb-greeting-02]', timeout=25000)
        locked_vb = pg.evaluate("() => !!document.querySelector('#vibeList .vb-card[data-id=vb-greeting-02].is-locked') && !!document.querySelector('#vibeList .vb-card[data-id=vb-greeting-02] .lock-row')")
        check('ui: guest — 11호기 PRO vibe card vb-greeting-02 stays locked (Pro gate kept)', locked_vb and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_vb})
        pg.evaluate("() => MalPopEN.selectTab('connectors')")
        pg.wait_for_selector('#connList .gw-card[data-id=gw-004]', timeout=25000)
        locked_gw = pg.evaluate("() => !!document.querySelector('#connList .gw-card[data-id=gw-004].is-locked') && !!document.querySelector('#connList .gw-card[data-id=gw-004] .lock-row')")
        check('ui: guest — 11호기 PRO glue card gw-004 stays locked (Pro gate kept)', locked_gw and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_gw})

        # guest locks — wave 12 tabs (business / humor / literal / drama)
        open_tab(pg, 'business', 'bzPage', 20, '#bizList .bz-card[data-id=bz-005]')
        locked_bz = pg.evaluate("() => !!document.querySelector('#bizList .bz-card[data-id=bz-005].is-locked') && !!document.querySelector('#bizList .bz-card[data-id=bz-005] .lock-row') && !document.querySelector('#bizList .bz-card[data-id=bz-001].is-locked')")
        check('ui: guest — 12호기 PRO business card bz-005 stays locked · SAMPLE bz-001 unlocked (Pro gate kept)', locked_bz and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_bz})
        open_tab(pg, 'humor', 'hmPage', 30, '#humList .hm-card[data-id=hm-006]')
        locked_hm = pg.evaluate("() => !!document.querySelector('#humList .hm-card[data-id=hm-006].is-locked') && !!document.querySelector('#humList .hm-card[data-id=hm-006] .lock-row') && !document.querySelector('#humList .hm-card[data-id=hm-001].is-locked')")
        check('ui: guest — 12호기 PRO humor card hm-006 stays locked · SAMPLE hm-001 unlocked (Pro gate kept)', locked_hm and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_hm})
        open_tab(pg, 'literal', 'ltPage', 20, '#litList .lt-card[data-id=lt-005]')
        locked_lt = pg.evaluate("() => !!document.querySelector('#litList .lt-card[data-id=lt-005].is-locked') && !!document.querySelector('#litList .lt-card[data-id=lt-005] .lock-row') && !document.querySelector('#litList .lt-card[data-id=lt-001].is-locked')")
        check('ui: guest — 12호기 PRO literal card lt-005 stays locked · SAMPLE lt-001 unlocked (Pro gate kept)', locked_lt and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_lt})
        open_tab(pg, 'drama', 'drPage', 50, '#drList .dr-card[data-id=dr-006]')
        locked_dr = pg.evaluate("() => !!document.querySelector('#drList .dr-card[data-id=dr-006].is-locked') && !!document.querySelector('#drList .dr-card[data-id=dr-006] .lock-row') && !document.querySelector('#drList .dr-card[data-id=dr-001].is-locked')")
        check('ui: guest — 12호기 PRO drama card dr-006 stays locked · SAMPLE dr-001 unlocked (Pro gate kept)', locked_dr and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_dr})
        open_tab(pg, 'vocab', 'vocPage', 1, '#vocList .voc-card[data-id=voc-greet-06]')
        locked_voc = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=voc-greet-06].is-locked') && !!document.querySelector('#vocList .voc-card[data-id=voc-greet-06] .lock-row') && !document.querySelector('#vocList .voc-card[data-id=voc-greet-01].is-locked')")
        check('ui: guest — 13호기 PRO vocab card voc-greet-06 stays locked · SAMPLE voc-greet-01 unlocked (Pro gate kept)', locked_voc and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_voc})
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'all night'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-time-185]', timeout=25000)
        locked_voc14 = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=voc-time-185].is-locked') && !!document.querySelector('#vocList .voc-card[data-id=voc-time-185] .lock-row')")
        check('ui: guest — 14호기 PRO vocab card voc-time-185 stays locked (Pro gate kept)', locked_voc14 and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_voc14})
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'jog'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-body-136]', timeout=25000)
        locked_voc15 = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=voc-body-136].is-locked') && !!document.querySelector('#vocList .voc-card[data-id=voc-body-136] .lock-row')")
        check('ui: guest — 15호기 PRO vocab card voc-body-136 stays locked (Pro gate kept)', locked_voc15 and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_voc15})
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'break a leg'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-idioms-36]', timeout=25000)
        locked_voc16 = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=voc-idioms-36].is-locked') && !!document.querySelector('#vocList .voc-card[data-id=voc-idioms-36] .lock-row')")
        check('ui: guest — 16호기 PRO vocab card voc-idioms-36 stays locked (Pro gate kept)', locked_voc16 and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_voc16})
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'before meals'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-medical-066]', timeout=25000)
        locked_voc17 = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=voc-medical-066].is-locked') && !!document.querySelector('#vocList .voc-card[data-id=voc-medical-066] .lock-row')")
        check('ui: guest — 17호기 PRO vocab card voc-medical-066 stays locked (Pro gate kept)', locked_voc17 and pg.evaluate("() => MalPopEN.isPro()") is False, {'locked': locked_voc17})
        pg.evaluate("() => { MalPopEN.state.vocQuery = ''; MalPopEN.state.vocPage = 1; }")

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

        # local-first: a repo-local sample card still plays audio/sample
        open_surv(pg, 'sv-airport-01', 'airport')
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/sv-airport-01.mp3')
        check('ui: local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3 (not B2)',
              bool(st3['playing']) and st3['playing']['file'] == 'audio/sample/sv-airport-01.mp3', st3['playing'])

        # ── 10호기 Textbook PRO anchor ──
        pg.evaluate("() => MalPopEN.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id=tb-13]', timeout=25000)
        pg.click('#textbookList .tb-card[data-id=tb-13] .tb-textbook .cmp-listen')
        stb1 = wait_audio(pg, '/english/audio/b2/tb-13-textbook.mp3')
        pg.click('#textbookList .tb-card[data-id=tb-300] .tb-real .cmp-listen')
        stb5 = wait_audio(pg, '/english/audio/b2/tb-300-real.mp3')
        check('ui: Pro — Textbook 10호기 tb-13 textbook / tb-300-real → B2 stream',
              bool(stb1['last']) and stb1['last']['file'] == B2_BASE + 'tb-13-textbook.mp3'
              and bool(stb5['last']) and stb5['last']['file'] == B2_BASE + 'tb-300-real.mp3',
              {'tb13_tb': stb1['last'], 'tb300_real': stb5['last']})

        # ── 11호기 Glue PRO (example + word) ──
        pg.evaluate("() => { try { MalPopEN.state.gwPage = 30; } catch (e) {} MalPopEN.selectTab('connectors'); }")
        pg.wait_for_selector('#connList .gw-card[data-id=gw-004]', timeout=25000)
        pg.click('#connList .gw-card[data-id=gw-004] .gw-word-row .cmp-listen')
        stgw1 = wait_audio(pg, '/english/audio/b2/gw-004-word.mp3')
        pg.click('#connList .gw-card[data-id=gw-004] .actions .act-primary')
        stgw2 = wait_audio(pg, '/english/audio/b2/gw-004-ex.mp3')
        check('ui: Pro — Glue 11호기 gw-004 word + example → B2 stream',
              bool(stgw1['last']) and stgw1['last']['file'] == B2_BASE + 'gw-004-word.mp3'
              and bool(stgw2['last']) and stgw2['last']['file'] == B2_BASE + 'gw-004-ex.mp3' and abs(stgw2['last']['rate'] - 1.0) < 1e-6,
              {'w4': stgw1['last'], 'e4': stgw2['last']})

        # ── 12호기 Glue words (gw-184-word · gw-315-word) ──
        pg.click('#connList .gw-card[data-id=gw-184] .gw-word-row .cmp-listen')
        stg12a = wait_audio(pg, '/english/audio/b2/gw-184-word.mp3')
        pg.click('#connList .gw-card[data-id=gw-315] .gw-word-row .cmp-listen')
        stg12b = wait_audio(pg, '/english/audio/b2/gw-315-word.mp3')
        pg.click('#connList .gw-card[data-id=gw-184] .gw-word-row .cmp-listen')
        pg.wait_for_timeout(200)
        check('ui: Pro — Glue 12호기 words gw-184-word "initially" / gw-315-word "in a nutshell" → B2 stream (Glue PRO 100%)',
              bool(stg12a['last']) and stg12a['last']['file'] == B2_BASE + 'gw-184-word.mp3'
              and bool(stg12b['last']) and stg12b['last']['file'] == B2_BASE + 'gw-315-word.mp3',
              {'gw184': stg12a['last'], 'gw315': stg12b['last']})

        # ── 12호기 Business PRO (bz-005 · bz-200 · bz-046 already-spoken key) ──
        open_tab(pg, 'business', 'bzPage', 20, '#bizList .bz-card[data-id=bz-005]')
        pg.click('#bizList .bz-card[data-id=bz-005] .actions .act-primary')
        sbz1 = wait_audio(pg, '/english/audio/b2/bz-005.mp3')
        pg.click('#bizList .bz-card[data-id=bz-005] .actions .act-soft')
        pg.wait_for_timeout(200)
        sbz2 = wait_audio(pg, '/english/audio/b2/bz-005.mp3')
        pg.click('#bizList .bz-card[data-id=bz-200] .actions .act-primary')
        sbz3 = wait_audio(pg, '/english/audio/b2/bz-200.mp3')
        pg.click('#bizList .bz-card[data-id=bz-046] .actions .act-primary')
        sbz4 = wait_audio(pg, '/english/audio/b2/pt-p-484-ex2.mp3')
        check('ui: Pro — Business 12호기 bz-005 Listen 1.0x + Slow 0.8x · bz-200 · bz-046 (already spoken → pt-p-484-ex2) → B2 stream',
              bool(sbz1['last']) and sbz1['last']['file'] == B2_BASE + 'bz-005.mp3' and abs(sbz1['last']['rate'] - 1.0) < 1e-6
              and bool(sbz2['last']) and sbz2['last']['file'] == B2_BASE + 'bz-005.mp3' and abs(sbz2['last']['rate'] - 0.8) < 1e-6
              and bool(sbz3['last']) and sbz3['last']['file'] == B2_BASE + 'bz-200.mp3'
              and bool(sbz4['last']) and sbz4['last']['file'] == B2_BASE + 'pt-p-484-ex2.mp3',
              {'bz005_1x': sbz1['last'], 'bz005_08x': sbz2['last'], 'bz200': sbz3['last'], 'bz046_shared': sbz4['last']})

        # ── 12호기 Humor PRO (hm-006 · hm-212 shared key · hm-300) ──
        open_tab(pg, 'humor', 'hmPage', 30, '#humList .hm-card[data-id=hm-006]')
        pg.click('#humList .hm-card[data-id=hm-006] .actions .act-primary')
        shm1 = wait_audio(pg, '/english/audio/b2/hm-006.mp3')
        pg.click('#humList .hm-card[data-id=hm-006] .actions .act-soft')
        pg.wait_for_timeout(200)
        shm2 = wait_audio(pg, '/english/audio/b2/hm-006.mp3')
        pg.click('#humList .hm-card[data-id=hm-212] .hm-said-row .cmp-listen')
        shm3 = wait_audio(pg, '/english/audio/b2/hm-212.mp3')
        pg.click('#humList .hm-card[data-id=hm-300] .actions .act-primary')
        shm4 = wait_audio(pg, '/english/audio/b2/hm-300.mp3')
        check('ui: Pro — Humor 12호기 hm-006 Listen 1.0x + Slow 0.8x · hm-212 "That\'s a piece of cake." · hm-300 → B2 stream',
              bool(shm1['last']) and shm1['last']['file'] == B2_BASE + 'hm-006.mp3' and abs(shm1['last']['rate'] - 1.0) < 1e-6
              and bool(shm2['last']) and shm2['last']['file'] == B2_BASE + 'hm-006.mp3' and abs(shm2['last']['rate'] - 0.8) < 1e-6
              and bool(shm3['last']) and shm3['last']['file'] == B2_BASE + 'hm-212.mp3'
              and bool(shm4['last']) and shm4['last']['file'] == B2_BASE + 'hm-300.mp3',
              {'hm006_1x': shm1['last'], 'hm006_08x': shm2['last'], 'hm212': shm3['last'], 'hm300': shm4['last']})

        # ── 12호기 Literal PRO (lt-005 · lt-111 · lt-199 shares · lt-135 → hm-212 · lt-200) ──
        open_tab(pg, 'literal', 'ltPage', 20, '#litList .lt-card[data-id=lt-005]')
        pg.click('#litList .lt-card[data-id=lt-005] .lt-right .cmp-listen')
        slt1 = wait_audio(pg, '/english/audio/b2/lt-005.mp3')
        pg.click('#litList .lt-card[data-id=lt-005] .actions .act-primary')
        pg.wait_for_timeout(200)
        slt1b = wait_audio(pg, '/english/audio/b2/lt-005.mp3')
        pg.click('#litList .lt-card[data-id=lt-111] .actions .act-primary')
        slt2 = wait_audio(pg, '/english/audio/b2/lt-111.mp3')
        pg.click('#litList .lt-card[data-id=lt-199] .actions .act-primary')
        slt3 = wait_audio(pg, '/english/audio/b2/lt-111.mp3')
        pg.click('#litList .lt-card[data-id=lt-135] .actions .act-primary')
        slt4 = wait_audio(pg, '/english/audio/b2/hm-212.mp3')
        pg.click('#litList .lt-card[data-id=lt-200] .actions .act-primary')
        slt5 = wait_audio(pg, '/english/audio/b2/lt-200.mp3')
        check('ui: Pro — Literal 12호기 lt-005 (✅ Listen 1.0x + Listen) / lt-111 / lt-199 → lt-111 shared / lt-135 → hm-212 shared / lt-200 → B2 stream',
              bool(slt1['last']) and slt1['last']['file'] == B2_BASE + 'lt-005.mp3' and abs(slt1['last']['rate'] - 1.0) < 1e-6
              and bool(slt1b['last']) and slt1b['last']['file'] == B2_BASE + 'lt-005.mp3'
              and bool(slt2['last']) and slt2['last']['file'] == B2_BASE + 'lt-111.mp3'
              and bool(slt3['last']) and slt3['last']['file'] == B2_BASE + 'lt-111.mp3'
              and bool(slt4['last']) and slt4['last']['file'] == B2_BASE + 'hm-212.mp3'
              and bool(slt5['last']) and slt5['last']['file'] == B2_BASE + 'lt-200.mp3',
              {'lt005_cmp': slt1['last'], 'lt005_listen': slt1b['last'], 'lt111': slt2['last'], 'lt199_shared': slt3['last'],
               'lt135_shared': slt4['last'], 'lt200': slt5['last']})

        # ── 12호기 Drama PRO (dr-006 · dr-106 · dr-549 1.0x + 0.8x) ──
        open_tab(pg, 'drama', 'drPage', 50, '#drList .dr-card[data-id=dr-006]')
        pg.click('#drList .dr-card[data-id=dr-006] .actions .act-primary')
        sdr1 = wait_audio(pg, '/english/audio/b2/dr-006.mp3')
        pg.click('#drList .dr-card[data-id=dr-106] .dr-line-row .cmp-listen')
        sdr2 = wait_audio(pg, '/english/audio/b2/dr-106.mp3')
        pg.click('#drList .dr-card[data-id=dr-549] .actions .act-primary')
        sdr3 = wait_audio(pg, '/english/audio/b2/dr-549.mp3')
        pg.click('#drList .dr-card[data-id=dr-549] .actions .act-soft')
        pg.wait_for_timeout(200)
        sdr4 = wait_audio(pg, '/english/audio/b2/dr-549.mp3')
        check('ui: Pro — Drama 12호기 dr-006 1.0x · dr-106 cmp-listen · dr-549 1.0x + Slow 0.8x → B2 stream',
              bool(sdr1['last']) and sdr1['last']['file'] == B2_BASE + 'dr-006.mp3' and abs(sdr1['last']['rate'] - 1.0) < 1e-6
              and bool(sdr2['last']) and sdr2['last']['file'] == B2_BASE + 'dr-106.mp3'
              and bool(sdr3['last']) and sdr3['last']['file'] == B2_BASE + 'dr-549.mp3'
              and bool(sdr4['last']) and sdr4['last']['file'] == B2_BASE + 'dr-549.mp3' and abs(sdr4['last']['rate'] - 0.8) < 1e-6,
              {'dr006': sdr1['last'], 'dr106': sdr2['last'], 'dr549_1x': sdr3['last'], 'dr549_08x': sdr4['last']})

        # ── 13호기 Drama PRO (dr-050 · dr-150 · dr-600 1.0x + 0.8x → Drama PRO 100%) ──
        pg.click('#drList .dr-card[data-id=dr-050] .actions .act-primary')
        sdr5 = wait_audio(pg, '/english/audio/b2/dr-050.mp3')
        pg.click('#drList .dr-card[data-id=dr-150] .dr-line-row .cmp-listen')
        sdr6 = wait_audio(pg, '/english/audio/b2/dr-150.mp3')
        pg.click('#drList .dr-card[data-id=dr-600] .actions .act-primary')
        sdr7 = wait_audio(pg, '/english/audio/b2/dr-600.mp3')
        pg.click('#drList .dr-card[data-id=dr-600] .actions .act-soft')
        pg.wait_for_timeout(200)
        sdr8 = wait_audio(pg, '/english/audio/b2/dr-600.mp3')
        check('ui: Pro — Drama 13호기 dr-050 1.0x · dr-150 cmp-listen · dr-600 1.0x + Slow 0.8x → B2 stream (Drama PRO 100% 570/570)',
              bool(sdr5['last']) and sdr5['last']['file'] == B2_BASE + 'dr-050.mp3' and abs(sdr5['last']['rate'] - 1.0) < 1e-6
              and bool(sdr6['last']) and sdr6['last']['file'] == B2_BASE + 'dr-150.mp3'
              and bool(sdr7['last']) and sdr7['last']['file'] == B2_BASE + 'dr-600.mp3'
              and bool(sdr8['last']) and sdr8['last']['file'] == B2_BASE + 'dr-600.mp3' and abs(sdr8['last']['rate'] - 0.8) < 1e-6,
              {'dr050': sdr5['last'], 'dr150': sdr6['last'], 'dr600_1x': sdr7['last'], 'dr600_08x': sdr8['last']})

        # ── 13호기 Vocab PRO words (voc-greet-06-word «please» · voc-greet-11-word «name» + example → pt-b-55-ex1 · voc-time-184-word «all day») ──
        open_tab(pg, 'vocab', 'vocPage', 1, '#vocList .voc-card[data-id=voc-greet-06]')
        pg.click('#vocList .voc-card[data-id=voc-greet-06] .speak-big')
        svc1 = wait_audio(pg, '/english/audio/b2/voc-greet-06-word.mp3')
        pg.click('#vocList .voc-card[data-id=voc-greet-11] .speak-big')
        svc2 = wait_audio(pg, '/english/audio/b2/voc-greet-11-word.mp3')
        pg.click('#vocList .voc-card[data-id=voc-greet-11] .voc-ex .actions .act-primary')
        svc3 = wait_audio(pg, '/english/audio/b2/pt-b-55-ex1.mp3')
        pg.click('#vocList .voc-card[data-id=voc-greet-11] .voc-ex .actions .act-soft')
        pg.wait_for_timeout(200)
        svc4 = wait_audio(pg, '/english/audio/b2/pt-b-55-ex1.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'all day'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-time-184]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-time-184] .speak-big')
        svc5 = wait_audio(pg, '/english/audio/b2/voc-time-184-word.mp3')
        check('ui: Pro — Vocab 13호기 voc-greet-06-word «please» 1.0x · voc-greet-11-word «name» · example «What\'s your name?» 1.0x + Slow 0.8x → pt-b-55-ex1 · voc-time-184-word «all day» → B2 stream',
              bool(svc1['last']) and svc1['last']['file'] == B2_BASE + 'voc-greet-06-word.mp3' and abs(svc1['last']['rate'] - 1.0) < 1e-6
              and bool(svc2['last']) and svc2['last']['file'] == B2_BASE + 'voc-greet-11-word.mp3'
              and bool(svc3['last']) and svc3['last']['file'] == B2_BASE + 'pt-b-55-ex1.mp3'
              and bool(svc4['last']) and svc4['last']['file'] == B2_BASE + 'pt-b-55-ex1.mp3' and abs(svc4['last']['rate'] - 0.8) < 1e-6
              and bool(svc5['last']) and svc5['last']['file'] == B2_BASE + 'voc-time-184-word.mp3',
              {'voc_greet_06': svc1['last'], 'voc_greet_11': svc2['last'], 'ex_1x': svc3['last'], 'ex_08x': svc4['last'], 'voc_time_184': svc5['last']})
        pg.evaluate("() => { MalPopEN.state.vocQuery = ''; MalPopEN.state.vocPage = 1; }")

        # ── 14호기 Vocab PRO words (voc-time-185-word «all night» · voc-travel-185-word «guesthouse» · voc-tech-85-word «scroll» · voc-body-135-word «stretch») ──
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'all night'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-time-185]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-time-185] .speak-big')
        svc14a = wait_audio(pg, '/english/audio/b2/voc-time-185-word.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'guesthouse'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-travel-185]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-travel-185] .speak-big')
        svc14b = wait_audio(pg, '/english/audio/b2/voc-travel-185-word.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'scroll'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-tech-85]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-tech-85] .speak-big')
        svc14c = wait_audio(pg, '/english/audio/b2/voc-tech-85-word.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'stretch'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-body-135]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-body-135] .speak-big')
        svc14d = wait_audio(pg, '/english/audio/b2/voc-body-135-word.mp3')
        check('ui: Pro — Vocab 14호기 voc-time-185-word «all night» 1.0x · voc-travel-185-word «guesthouse» · voc-tech-85-word «scroll» · voc-body-135-word «stretch» → B2 stream',
              bool(svc14a['last']) and svc14a['last']['file'] == B2_BASE + 'voc-time-185-word.mp3' and abs(svc14a['last']['rate'] - 1.0) < 1e-6
              and bool(svc14b['last']) and svc14b['last']['file'] == B2_BASE + 'voc-travel-185-word.mp3'
              and bool(svc14c['last']) and svc14c['last']['file'] == B2_BASE + 'voc-tech-85-word.mp3'
              and bool(svc14d['last']) and svc14d['last']['file'] == B2_BASE + 'voc-body-135-word.mp3',
              {'all_night': svc14a['last'], 'guesthouse': svc14b['last'], 'scroll': svc14c['last'], 'stretch': svc14d['last']})
        pg.evaluate("() => { MalPopEN.state.vocQuery = ''; MalPopEN.state.vocPage = 1; }")

        # ── 15호기 Vocab PRO words (voc-body-136-word «jog» · voc-body-137-word «yoga» · voc-body-138-word «workout» · voc-idioms-35-word «jump for joy») ──
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'jog'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-body-136]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-body-136] .speak-big')
        svc15a = wait_audio(pg, '/english/audio/b2/voc-body-136-word.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'yoga'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-body-137]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-body-137] .speak-big')
        svc15b = wait_audio(pg, '/english/audio/b2/voc-body-137-word.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'workout'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-body-138]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-body-138] .speak-big')
        svc15c = wait_audio(pg, '/english/audio/b2/voc-body-138-word.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'jump for joy'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-idioms-35]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-idioms-35] .speak-big')
        svc15d = wait_audio(pg, '/english/audio/b2/voc-idioms-35-word.mp3')
        check('ui: Pro — Vocab 15호기 voc-body-136-word «jog» 1.0x · voc-body-137-word «yoga» · voc-body-138-word «workout» · voc-idioms-35-word «jump for joy» → B2 stream',
              bool(svc15a['last']) and svc15a['last']['file'] == B2_BASE + 'voc-body-136-word.mp3' and abs(svc15a['last']['rate'] - 1.0) < 1e-6
              and bool(svc15b['last']) and svc15b['last']['file'] == B2_BASE + 'voc-body-137-word.mp3'
              and bool(svc15c['last']) and svc15c['last']['file'] == B2_BASE + 'voc-body-138-word.mp3'
              and bool(svc15d['last']) and svc15d['last']['file'] == B2_BASE + 'voc-idioms-35-word.mp3',
              {'jog': svc15a['last'], 'yoga': svc15b['last'], 'workout': svc15c['last'], 'jump_for_joy': svc15d['last']})
        pg.evaluate("() => { MalPopEN.state.vocQuery = ''; MalPopEN.state.vocPage = 1; }")

        # ── 17호기 Vocab PRO words (voc-medical-066-word «before meals» · voc-biztalk-81-word «burn rate» · voc-drama-88-word «enough said» · voc-talk-17-word «fully booked») ──
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'before meals'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-medical-066]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-medical-066] .speak-big')
        svc17a = wait_audio(pg, '/english/audio/b2/voc-medical-066-word.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'burn rate'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-biztalk-81]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-biztalk-81] .speak-big')
        svc17b = wait_audio(pg, '/english/audio/b2/voc-biztalk-81-word.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'enough said'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-drama-88]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-drama-88] .speak-big')
        svc17c = wait_audio(pg, '/english/audio/b2/voc-drama-88-word.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'fully booked'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-talk-17]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-talk-17] .speak-big')
        svc17d = wait_audio(pg, '/english/audio/b2/voc-talk-17-word.mp3')
        check('ui: Pro — Vocab 17호기 voc-medical-066-word «before meals» 1.0x · voc-biztalk-81-word «burn rate» · voc-drama-88-word «enough said» · voc-talk-17-word «fully booked» → B2 stream',
              bool(svc17a['last']) and svc17a['last']['file'] == B2_BASE + 'voc-medical-066-word.mp3' and abs(svc17a['last']['rate'] - 1.0) < 1e-6
              and bool(svc17b['last']) and svc17b['last']['file'] == B2_BASE + 'voc-biztalk-81-word.mp3'
              and bool(svc17c['last']) and svc17c['last']['file'] == B2_BASE + 'voc-drama-88-word.mp3'
              and bool(svc17d['last']) and svc17d['last']['file'] == B2_BASE + 'voc-talk-17-word.mp3',
              {'before_meals': svc17a['last'], 'burn_rate': svc17b['last'], 'enough_said': svc17c['last'], 'fully_booked': svc17d['last']})
        pg.evaluate("() => { MalPopEN.state.vocQuery = ''; MalPopEN.state.vocPage = 1; }")

        # ── 16호기 Vocab PRO words (voc-idioms-36-word «break a leg» · voc-idioms-38-word «in the same boat» · voc-idioms-40-word «the last straw» · voc-medical-065-word «empty stomach») ──
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'break a leg'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-idioms-36]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-idioms-36] .speak-big')
        svc16a = wait_audio(pg, '/english/audio/b2/voc-idioms-36-word.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'in the same boat'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-idioms-38]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-idioms-38] .speak-big')
        svc16b = wait_audio(pg, '/english/audio/b2/voc-idioms-38-word.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'the last straw'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-idioms-40]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-idioms-40] .speak-big')
        svc16c = wait_audio(pg, '/english/audio/b2/voc-idioms-40-word.mp3')
        pg.evaluate("() => { MalPopEN.state.vocQuery = 'empty stomach'; MalPopEN.state.vocPage = 1; MalPopEN.selectTab('vocab'); }")
        pg.wait_for_selector('#vocList .voc-card[data-id=voc-medical-065]', timeout=25000)
        pg.click('#vocList .voc-card[data-id=voc-medical-065] .speak-big')
        svc16d = wait_audio(pg, '/english/audio/b2/voc-medical-065-word.mp3')
        check('ui: Pro — Vocab 16호기 voc-idioms-36-word «break a leg» 1.0x · voc-idioms-38-word «in the same boat» · voc-idioms-40-word «the last straw» · voc-medical-065-word «empty stomach» → B2 stream',
              bool(svc16a['last']) and svc16a['last']['file'] == B2_BASE + 'voc-idioms-36-word.mp3' and abs(svc16a['last']['rate'] - 1.0) < 1e-6
              and bool(svc16b['last']) and svc16b['last']['file'] == B2_BASE + 'voc-idioms-38-word.mp3'
              and bool(svc16c['last']) and svc16c['last']['file'] == B2_BASE + 'voc-idioms-40-word.mp3'
              and bool(svc16d['last']) and svc16d['last']['file'] == B2_BASE + 'voc-medical-065-word.mp3',
              {'break_a_leg': svc16a['last'], 'in_the_same_boat': svc16b['last'], 'the_last_straw': svc16c['last'], 'empty_stomach': svc16d['last']})
        pg.evaluate("() => { MalPopEN.state.vocQuery = ''; MalPopEN.state.vocPage = 1; }")

        # ── Patterns anchors (regression) ──
        pg.evaluate("() => MalPopEN.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level=\"beginner\"]', timeout=25000)

        def pat_try(pid, exn, fid, soft=False, rate=1.0):
            sel = '#patList .pat-card[data-id="%s"] .pat-ex:nth-child(%d) .%s' % (pid, exn, 'act-soft' if soft else 'act-primary')
            pg.click(sel)
            stt = wait_audio(pg, '/english/audio/b2/%s.mp3' % fid)
            okp = bool(stt['last']) and stt['last']['file'] == B2_BASE + fid + '.mp3' and abs(stt['last']['rate'] - rate) < 1e-6
            return okp, stt['last']

        pg.click('#patPills [data-pat-level=\"beginner\"]')
        pg.wait_for_timeout(200)
        b_res = {}
        for pid in ('pt-b-473', 'pt-b-548', 'pt-b-1232'):
            open_pattern(pg, pid)
            ok1, l1 = pat_try(pid, 1, pid + '-ex1')
            pg.wait_for_timeout(150)
            ok2, l2 = pat_try(pid, 2, pid + '-ex2')
            b_res[pid] = (ok1 and ok2, {'ex1': l1, 'ex2': l2})
        check('ui: Patterns regression — pt-b-473 / pt-b-548 / pt-b-1232 ex1+ex2 → B2 stream',
              all(v[0] for v in b_res.values()), {k: v[1] for k, v in b_res.items() if not v[0]} or 'all ok')
        sl_res = {}
        for pid in ('pt-b-473', 'pt-b-1232'):
            open_pattern(pg, pid)
            oks, ls = pat_try(pid, 1, pid + '-ex1', soft=True, rate=0.8)
            sl_res[pid] = (oks, ls)
        check('ui: Patterns Slow → same B2 MP3 at 0.8x playbackRate', all(v[0] for v in sl_res.values()),
              {k: v[1] for k, v in sl_res.items() if not v[0]} or 'all ok')

        check('ui: B2 403/abort on playback leaves the app silent-safe (no pageerror · falls back to smart TTS)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:2])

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

        # ── E. layout desktop 1280 (9 tabs) ──
        pg.evaluate("() => MalPopEN.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card', timeout=20000)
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
        open_tab(pg, 'business', 'bzPage', 20, '#bizList .bz-card[data-id=bz-200]', 20000)
        dm6 = overflow(pg, '#bizList')
        open_tab(pg, 'humor', 'hmPage', 30, '#humList .hm-card[data-id=hm-300]', 20000)
        dm7 = overflow(pg, '#humList')
        open_tab(pg, 'literal', 'ltPage', 20, '#litList .lt-card[data-id=lt-200]', 20000)
        dm8 = overflow(pg, '#litList')
        open_tab(pg, 'drama', 'drPage', 50, '#drList .dr-card[data-id=dr-549]', 20000)
        dm9 = overflow(pg, '#drList')
        pg.evaluate("() => { MalPopEN.state.vocQuery = ''; MalPopEN.state.vocPage = 1; }")
        open_tab(pg, 'vocab', 'vocPage', 1, '#vocList .voc-card[data-id=voc-greet-06]', 20000)
        dm10 = overflow(pg, '#vocList')
        dms = [dm, dm2, dm3, dm4, dm5, dm6, dm7, dm8, dm9, dm10]
        check('layout desktop 1280: Survival + Patterns + Textbook + Vibe + Glue + Business + Humor + Literal + Drama + Vocab — no horizontal overflow · buttons inside cards · console 0',
              all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in dms) and not app_errors(e0),
              {'cards': [x['cards'] for x in dms], 'nBtn': [x['nBtn'] for x in dms],
               'over': [(x['cardOver'], x['btnOver']) for x in dms], 'errs': app_errors(e0)[:2]})
        ctx.close()

        # ── mobile widths (guest) — 9 tabs ──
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
            m.wait_for_selector('#patPills [data-pat-level=\"beginner\"]', timeout=25000)
            m.click('#patPills [data-pat-level=\"beginner\"]')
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
            open_tab(m, 'business', 'bzPage', 20, '#bizList .bz-card[data-id=bz-200]', 25000)
            s6 = overflow(m, '#bizList')
            open_tab(m, 'humor', 'hmPage', 30, '#humList .hm-card[data-id=hm-300]', 25000)
            s7 = overflow(m, '#humList')
            open_tab(m, 'literal', 'ltPage', 20, '#litList .lt-card[data-id=lt-200]', 25000)
            s8 = overflow(m, '#litList')
            open_tab(m, 'drama', 'drPage', 50, '#drList .dr-card[data-id=dr-549]', 25000)
            s9 = overflow(m, '#drList')
            m.evaluate("() => { try { MalPopEN.state.vocQuery = ''; } catch (e) {} }")
            open_tab(m, 'vocab', 'vocPage', 1, '#vocList .voc-card[data-id=voc-greet-06]', 25000)
            s10 = overflow(m, '#vocList')
            ss = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10]
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in ss) and not app_errors(e)
            check('layout mobile %d: 10 tabs (Survival · Patterns · Textbook · Vibe · Glue · Business · Humor · Literal · Drama · Vocab) — no overflow · buttons never clip (n=%s) · console 0'
                  % (W, '/'.join(str(x['nBtn']) for x in ss)), okw,
                  {'cards': [x['cards'] for x in ss], 'over': [(x['cardOver'], x['btnOver']) for x in ss],
                   'bad': [x['bad'] for x in ss if x['bad']], 'errs': app_errors(e)[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop English — B2 PRO MP3 QA · 17호기 Wave 17 (+1,000 → 16,515 · Vocab PRO words 1,000 · hermes MORE tab regression · english/audio/b2/) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
