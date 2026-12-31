/* MalPop English v2.7 — app logic
   Pure vanilla JS. No external requests, no CDN (Web Speech API only).
   Data files: data-pron.js (45 base) + data-pron-ext.js lazy (+105 = Sounds 150) · data-vocab.js (500 core + data-vocab-2…6.js lazy = 3,000 · 15 categories) ·
   data-vibe.js + data-vibe-2.js (100 · 20 categories) · data-rizz.js (200 · 5 vibes) ·
   data-patterns.js + data-patterns-ext.js lazy (3,000 = 3 levels × 1,000 · 6,000 examples) ·
   data-survival.js (560, 9 situations + Klook affiliate banner) · data-regional.js + data-regional-2.js (200, 5 regions incl. London) ·
   data-textbook.js (100) · data-business-200.js lazy · data-humor-300.js lazy · data-literal-200.js lazy · data-connectors-100.js + pack2 lazy ·
   data-drama-600.js lazy (🎬 US Drama & Sitcom 600 · 6 genres × 100 · 100% original) ·
   v2.3: 📚 Vocab 4,000 → 5,000 (+1,000 · 10 new categories × 100 · data-vocab-ext1k.js lazy) · 🃏 3D swipe flashcard (3D flip · ←/→ swipe → SRS · shuffle · auto-play · N / M progress · category filter) ·
   v2.5: 📚 Vocab 5,000 → 6,000 (+1,000 · 10 new categories × 100 · data-vocab-ext2k.js lazy) · 🧳 Travel Survival 1,000 → 1,235 (+235 · 5 new situations × 47 · data-survival-pack3.js lazy) · global search (now 16,000 in v2.7) ·
   TTS: v2.7 MP3-first — 355 free-sample clips (audio/sample/*.mp3 · 24 kHz mono 48 kbps · loudnorm −16 LUFS · Aoede) = 155 (v2.6) + 200 core-200 (Survival 100 · Patterns 100) for Sounds/Vocab/Survival/Patterns/Vibe/Rizz/Regional/Textbook/Glue first-exposure cards (playbackRate 1.0x / 0.8x / 0.75x) → Web Speech API fallback (en-US / en-GB / en-AU + 10 UI-locale voices for hands-free meanings).
   +8,515 clips (2026-12-31 · 1호기 500 + 2호기 1,000 + 3호기 1,000 + 4호기 1,000 + 5호기 1,000 + 6호기 1,000 + 7호기 1,000 + 8호기 1,000 + 9호기 1,000 + 📚 Textbook SAMPLE 19 − 3 duplicate-sentence orphans) live on Backblaze B2 → see B2_AUDIO_MAP below (local audio/sample first → B2 stream → TTS) · 🔧 2026-12-31 중복 관사 오타 50문장 교정 (data-patterns-ext.js · B2 24클립 재합성/키 갱신).
   v2.7: 📚 Vocab 6,000 → 7,500 (+1,500 · 15 new categories × 100 · data-vocab-ext3a/b/c.js lazy · 55 categories · 275 SAMPLE / 7,225 PRO) ·
   🧳 Travel Survival 1,235 → 2,000 (+765 · 15 new situations × 51 · data-survival-pack4a/b/c.js lazy · 31 situations · 129 SAMPLE / 1,871 PRO) ·
   🧩 Core Patterns 3,000 → 3,735 (+735 · data-patterns-ext2.js lazy · beginner/travel/polite 1,245 each) · global search 16,000 items ·
   smart TTS voice picker (exact-locale match first · quality scoring Natural/Neural/Premium/Enhanced/Wavenet/Siri/Google/Online · eSpeak/compact penalty · session-once no-voice toast). */
(function () {
  'use strict';

  /* ═══════════════ i18n — 10 learner UI languages: ko · ja · zh · es · vi · th · fr · de · id · pt ═══════════════ */
  var I18N = {
    "ko": {"wpText": "en.malpop.com · v2.2", "langAria": "학습자 언어", "searchBtn": "검색", "searchAria": "전체 탭 검색", "streakOne": "🔥 1일 연속", "streakMany": "🔥 {n}일 연속", "heroTitle": "진짜 영어로 말해요,<br>한 입씩 팝처럼.", "heroSub": "발음 {pron} · 단어 {voc} · 바이브 {vb} · 리즈 {rz} · 패턴 {pat} · 생존 {surv} · US vs UK {rg} · 교과서 vs 현실 {tb} · 비즈니스 {bz} · 유머 {hm} · 자연영어 {lt} · 연결어 {gw} · 미드 {dr}", "phonTitle": "이지 포네틱", "phonSample": "“gonna · wanna” 스타일", "phonAria": "이지 포네틱", "tabPron": "🔤 발음 ({pron})", "tabVocab": "📚 단어 ({voc})", "tabVibe": "🌡️ 바이브 ({vb})", "tabPatterns": "🧩 패턴 ({pat})", "tabSurvival": "🧳 생존 ({surv})", "tabRegional": "🌍 US vs UK ({rg})", "tabTextbook": "📚 교과서 vs 현실 ({tb})", "tabQuiz": "🎮 퀴즈 · 5단계", "tabAria": "모드", "pronTitle": "발음 & 연음 치트시트 — {pron}개 소리", "pronSub": "TH · R/L · V/B · F/P 발음 대비 + 원어민이 정말 쓰는 연음: gonna, wanna, didja, gimme…", "pronAll": "전체 · {n}", "pronIpa": "IPA", "pronSay": "이렇게 발음", "pronTip": "소리 내는 법", "pronEx": "예문", "pronPick": "소리 타일을 눌러 들어 보세요.", "pronFoot": "팁: 모든 단어를 완벽하게 발음하려 하지 말고 원어민처럼 이어서 말해 보세요. 타일을 누르면 1.0x/0.8x로 듣고, 3회 반복도 할 수 있어요.", "pronG": "소리 그룹", "vocTitle": "단어 — 필수 {voc}개", "vocSub": "20개 카테고리 × 200개 고빈도 단어(4,000). 🔊로 단어를 듣고 예문을 1.0x/0.8x로 들어 보세요. ⭐는 나중에 볼 저장.", "vocSearch": "영어 또는 내 언어로 검색…", "vocAll": "전체 · {n}", "vocSaved": "⭐ 저장됨 · {n}", "vocCount": "{n}개 단어", "vocCountOne": "1개 단어", "vocExLabel": "예문", "vocEmptySearch": "검색과 맞는 단어가 없어요. 다른 단어로 해 보세요.", "vocEmptySaved": "저장한 단어가 아직 없어요 — 단어의 ⭐를 누르면 여기 모여요.", "vocEmptyCat": "이 카테고리에는 아직 단어가 없어요.", "metaHint": "{s} SAMPLE · {p} PRO · 🔊 눌러 듣기", "sample": "SAMPLE", "pro": "PRO", "tipTag": "팁", "noteTag": "노트", "vibeTag": "바이브", "listen": "듣기 1.0x", "slow": "천천히 0.8x", "survLock": "🔒 MalPop Pro로 열기", "survSavedOn": "내 목록에 저장 ⭐", "survSavedOff": "저장을 취소했어요", "survMore": "더 보기 · {n}개 남음", "starAria": "저장", "starAriaOn": "저장 취소", "catAllDesc": "모든 카테고리를 한 목록에 — 상황으로 걸러 보거나 내 언어로 검색하세요.", "catSavedDesc": "⭐ 저장한 항목은 이 기기에 남습니다(localStorage).", "vibeTitle": "Vibe 슬라이더 — {vb}개 온도 세트", "vibeSub": "같은 상황을 세 가지 온도로: 캐주얼 → 공손 → 포멀. 슬라이더를 밀고 차이를 들어 보세요.", "vibeSegAria": "바이브 구역", "vibeSegSlider": "🌡️ 슬라이더 · {vb}", "vibeSegRizz": "💘 리즈 · {rz}", "vibeCount": "{n}개 상황", "vibeCountOne": "1개 상황", "vibeEmpty": "이 카테고리에는 아직 상황이 없어요.", "vibeLvCasual": "1단계 · 캐주얼", "vibeLvPolite": "2단계 · 공손", "vibeLvFormal": "3단계 · 포멀", "vibeLvCasualSub": "친구 · 편하게", "vibeLvPoliteSub": "공손 · 일상", "vibeLvFormalSub": "격식 · 비즈니스", "vibeSliderAria": "온도: 캐주얼, 공손 또는 포멀", "rizzTitle": "💘 칭찬 & 오프너 — {rz}문장", "rizzSub": "건전한 칭찬과 설레는 한마디를 5가지 바이브로: 귀여운 칭찬 · 썸/설렘 · 플러팅 · 고백/진심 · 데이트/커플. 카드마다 언제 쓰면 되는지 알려 줘요.", "rizzAll": "전체 · {n}", "rizzSaved": "⭐ 저장됨 · {n}", "rizzCount": "{n}문장", "rizzCountOne": "1문장", "rizzTip": "이럴 때 사용", "rizzEmpty": "이 바이브에는 아직 문장이 없어요.", "vibeLabBtn": "🌡️ Vibe Lab 퀴즈", "patTitle": "핵심 패턴 — {pat}개 공식", "patSub": "입문 {patB} · 여행/일상 {patT} · 공손/비즈니스 {patE}. 빈칸에 단어를 끼워 바로 말해 보세요 — 패턴마다 활용 예문이 2개씩 있어요.", "patPillAll": "전체 · {n}", "patSearch": "패턴이나 예문 검색…", "patCount": "{n}개 패턴", "patCountOne": "1개 패턴", "patSlotTag": "빈칸", "patNuanceTag": "뉘앙스", "patAllDesc": "세 단계를 한 목록에 — 단계로 걸러 보거나 영어·내 언어로 검색하세요.", "patEmptySearch": "검색과 맞는 패턴이 없어요. 다른 단어로 해 보세요.", "survTitle": "여행 생존 회화 — {surv}문장", "survSub": "11가지 실제 상황 — 공항, 입국심사, 호텔, 식당, 택시, 카페, 쇼핑, 병원, 긴급, 교통·우버·지하철, 전화·예약. 🔊 듣기, 🐢 천천히, ⭐ 저장.", "survAll": "전체 · {n}", "survSaved": "⭐ 저장됨 · {n}", "survSearch": "영어 또는 내 언어로 검색…", "survClear": "검색 지우기", "survCount": "{n}문장", "survCountOne": "1문장", "survEmptySearch": "검색과 맞는 문장이 없어요. 다른 단어로 해 보세요.", "survEmptySaved": "저장한 문장이 아직 없어요 — 문장의 ⭐를 누르면 여기 모여요.", "survEmptyCat": "이 카테고리에는 아직 문장이 없어요.", "dialTitle": "US vs UK & 지역 비교 — {rg}개", "dialSub": "미국 vs 영국 · 호주 · 미국 남부 · 뉴욕 · 런던. 같은 뜻인데 단어도 소리도 달라요.", "dialAll": "전체 · {n}", "dialMeaning": "뜻", "dialEmpty": "이 지역에는 아직 비교가 없어요.", "dialUs": "미국", "textbookTitle": "교과서 vs 현실 영어 — {tb}장", "textbookSub": "교과서가 가르치는 말… 그리고 원어민이 실제로 쓰는 말. 전부 오리지널 문장.", "textbookTextbook": "교과서", "textbookReal": "현실", "quizTitle": "5단계 생존 퀴즈", "quizSub": "다섯 단계, 각 8문제: 단어 → 카페·쇼핑 → 여행·호텔 → US vs UK → 교과서 vs 현실. 즉시 피드백과 공유 결과 카드.", "quizLvBadge": "LV {n}", "quizLv1Name": "단어", "quizLv2Name": "카페 & 쇼핑", "quizLv3Name": "여행 & 호텔", "quizLv4Name": "US vs UK", "quizLv5Name": "교과서 vs 현실", "quizLv1Desc": "8문제 · 이 단어 무슨 뜻?", "quizLv2Desc": "8문제 · 주문하고 결제하고 쇼핑", "quizLv3Desc": "8문제 · 공항, 호텔, 택시", "quizLv4Desc": "8문제 · 영국·호주 사람은 뭐라고 할까?", "quizLv5Desc": "8문제 · 원어민은 정말 뭐라고 할까?", "quizStart": "시작", "quizBest": "최고 {s}/{n}", "quizNoBest": "아직 안 풀었어요", "quizBack": "단계로 돌아가기", "quizQof": "{i} / {n}", "quizScore": "점수 {s}", "quizPromptMeaning": "무슨 뜻일까요?", "quizPromptPhrase": "이 상황에서 쓰는 문장은?", "quizPromptWord": "“{m}”에 해당하는 단어는?", "quizPromptRegional": "{r} 사람은 이걸 어떻게 말할까요?", "quizPromptTextbook": "원어민은 정말 뭐라고 말할까요?", "quizCorrect": "정답! 🎉", "quizWrong": "아쉬워요 — 정답을 표시했어요.", "quizNext": "다음 →", "quizSeeResult": "결과 보기 →", "quizResultTitle": "단계 완료!", "quizResultScore": "{s} / {n} 정답", "quizResultPerfect": "완벽해요! 원어민 같아요.", "quizResultGreat": "훌륭해요 — 영어가 정말 늘고 있어요.", "quizResultGood": "잘했어요 — SAMPLE 카드를 훑고 다시 도전해요.", "quizResultTry": "좋은 시작이에요 — 탭을 둘러보고 더 강해져서 돌아와요.", "quizShare": "결과 공유", "quizShareCopied": "클립보드에 복사했어요!", "quizPlayAgain": "다시 풀기", "quizNextLevel": "다음 단계 →", "quizAllLevels": "← 전체 단계", "quizShareTitle": "MalPop English — 생존 퀴즈", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "퍼펙트 스코어", "quizRankGreat": "거의 완벽", "quizRankGood": "여행 준비 완료", "quizRankLow": "루키 탐험가", "proTitle": "MalPop Pro", "proSub": "모든 PRO 단어·문장·패턴·지역 카드·교과서 vs 현실 카드·바이브 세트·리즈 문장을 열어요.", "priceMonthly": "월간", "priceMonthlySub": "언제든 해지", "priceYearly": "연간", "priceYearlySub": "출시 시 7일 체험 · 월 $4.17", "saveBadge": "40% 할인", "priceLifetime": "출시 평생권", "priceLifetimeSub": "출시 가격 · 영구 보관", "perMo": "/월", "perYr": "/년", "once": "1회", "proCta": "Pro는 Google Play 출시 때 열려요", "proFine": "이 웹 미리보기는 탐색용으로 열려 있어요. 앱 출시 때 Google Play 결제로 Pro가 열립니다.", "proNoteGeneric": "PRO 항목은 출시 때 MalPop Pro로 열립니다. SAMPLE 표시 항목은 지금 바로 볼 수 있어요.", "qaUnlock": "QA 미리보기: 이 기기에서 전부 열기", "qaLock": "QA 미리보기: 다시 잠그기", "proUnlockedToast": "Pro 미리보기 켜짐 — 모든 PRO 항목이 열렸어요.", "proLockedToast": "Pro 미리보기 꺼짐 — SAMPLE 제한이 돌아왔어요.", "soonToast": "Pro는 출시 때 열려요 — 지금은 SAMPLE 항목을 즐겨요.", "close": "닫기", "footTerms": "약관: 교육용 미리보기. SAMPLE 항목은 자유롭게 보고, PRO 항목은 MalPop Pro로 열립니다. 모든 문장은 교과서·방송·출판사의 내용을 옮기지 않은 오리지널 콘텐츠입니다.", "footPrivacy": "개인정보처리방침", "footContact": "문의", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.2", "ttsUnsupported": "이 브라우저에서는 음성이 지원되지 않아요 — 발음 가이드를 소리 내어 읽어 보세요.", "loop3": "🔁 3회", "loop3Aria": "3번 듣기: 1.0x, 0.8x, 1.0x", "loopStopAria": "반복 멈추기", "gsearchTitle": "🔍 전부 검색", "gsearchPh": "영어 또는 내 언어로 검색…", "gsearchHint": "전체 탭에서 {n}개 일치", "gsearchEmpty": "일치하는 항목이 없어요 — 다른 단어로 해 보세요.", "gsearchStart": "영어 또는 내 언어로 단어를 입력하면 모든 탭을 한 번에 검색해요.", "gsearchGo": "탭 열기", "gsPron": "🔤 발음", "gsVocab": "📚 단어", "gsVibe": "🌡️ 바이브", "gsRizz": "💘 리즈", "gsPatterns": "🧩 패턴", "gsSurvival": "🧳 생존", "gsRegional": "🌍 US vs UK", "gsTextbook": "📚 교과서 vs 현실", "srcPron": "발음", "srcVocab": "단어", "srcSurvival": "생존", "srcPatterns": "패턴", "srcVibe": "바이브", "srcRizz": "리즈", "srcRegional": "US vs UK", "srcTextbook": "교과서 vs 현실", "srcQuiz": "퀴즈", "proNoteVocab": "PRO 단어({voc}개 중 {vocP}개)는 MalPop Pro로 열립니다. SAMPLE 단어 {vocS}개는 지금 바로 볼 수 있어요.", "proNoteVibe": "PRO 바이브 세트({vb}개 중 {vbP}개)는 MalPop Pro로 열립니다. SAMPLE 세트 {vbS}개(카테고리별 첫 세트)는 지금 바로 볼 수 있어요.", "proNoteRizz": "PRO 리즈 문장({rz}개 중 {rzP}개)은 MalPop Pro로 열립니다. SAMPLE 문장 {rzS}개(그룹별 4개)는 지금 바로 볼 수 있어요.", "proNotePatterns": "PRO 패턴({pat}개 중 {patP}개)은 MalPop Pro로 열립니다. SAMPLE 패턴 {patS}개는 지금 바로 볼 수 있어요.", "proNoteSurvival": "PRO 문장({surv}개 중 {survP}개)은 MalPop Pro로 열립니다. SAMPLE 문장 {survS}개(카테고리별 6개)는 지금 바로 볼 수 있어요.", "proNoteRegional": "PRO 지역 카드({rg}개 중 {rgP}개)는 MalPop Pro로 열립니다. SAMPLE 카드 {rgS}개(지역별 6개)는 지금 바로 볼 수 있어요.", "proNoteTextbook": "PRO 교과서 vs 현실 카드({tb}개 중 {tbP}개)는 MalPop Pro로 열립니다. SAMPLE 카드 {tbS}개는 지금 바로 볼 수 있어요.", "proF8t": "단어 · 패턴 · 생존 · 지역 · 교과서 vs 현실 — 모든 PRO 카드", "proF8s": "SAMPLE 항목은 지금 바로 볼 수 있어요", "emgTitle": "긴급 전화번호 — 누르면 바로 연결", "emg911": "미국 · 경찰 · 소방 · 구급", "emg999": "영국 · 긴급 (경찰 · 소방 · 구급)", "emg112": "유럽·영국 · 통합 긴급", "emgNote": "휴대폰에서 누르면 바로 전화가 연결됩니다. 지금 위험한 상황이라면 현지 긴급 번호로 먼저 전화하세요.", "ewTitle": "9:16 여행 비상 배경화면", "ewSub": "잠금화면 크기(1080×1920)에 긴급 번호, 알레르기, 호텔 주소를 담아 PNG로 저장해요.", "ewPeanut": "땅콩 없음", "ewPork": "돼지고기 없음", "ewShellfish": "갑각류 없음", "ewMild": "덜 맵게", "ewVeg": "채식", "ewPlacePh": "호텔·주소 (선택)", "ewGen": "배경화면 만들기 · PNG 저장", "ewPreviewAlt": "긴급 배경화면 미리보기", "ewSavedToast": "비상 배경화면 PNG를 저장했어요.", "ewDownload": "PNG 저장", "ewShare": "공유", "ewShareTitle": "여행 비상 배경화면 공유", "pronCount": "{n}개 소리", "pronCountOne": "1개 소리", "questAria": "매일 3분 코스", "questTitle": "🔥 오늘의 3분 코스", "questProgress": "{n} / 3 완료", "questListen": "3번 듣기", "questSave": "북마크 또는 복습 1회", "questQuiz": "퀴즈 1회", "questDoneMsg": "🎉 말팝이: 오늘의 3분 코스 완료! 내일 또 만나요.", "questStreak": "🔥 {n}일 연속", "questStreakZero": "🔥 오늘 시작", "questFreezeTitle": "주 1회 불꽃 냉동권 — 매주 월요일 충전, 하루 빠지면 자동 사용", "questWeekAria": "이번 주 불꽃 달력", "questDays": "월,화,수,목,금,토,일", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 복습", "questSrsDue": "오늘 복습: {n}개", "questNoDue": "오늘 복습 없음", "srsKicker": "🔁 다시 만날 날 · 1 · 3 · 7 · 14일", "srsTitle": "또 만나요", "srsSub": "틀리거나 저장한 카드가 1·3·7·14일 뒤 가장 좋은 날에 돌아옵니다.", "srsEmptyTitle": "아직 복습할 카드가 없어요", "srsEmptyBody": "카드의 ＋복습을 누르거나 퀴즈에서 틀리면 여기에 자동으로 모입니다.", "srsDue": "오늘 복습: {n}개", "srsTotal": "노트에 {n}개", "srsProgress": "{i} / {n}", "srsShow": "뜻 보기", "srsGood": "기억했어요 ✓", "srsForgot": "아직 헷갈려요 ✗", "srsNext": "다음 복습: {n}일 뒤", "srsWrongNote": "괜찮아요 — 내일 다시 만나요.", "srsDoneTitle": "복습 완료!", "srsDoneBody": "오늘 {n}장 복습했어요.", "srsClose": "완료", "srsMore": "더 복습하기", "srsLimit": "오늘 복습 {n}장을 마쳤어요 — Pro는 무제한.", "srsAdd": "＋ 복습", "srsAdded": "✓ 복습", "srsAddAria": "복습 노트에 담기", "srsToast": "복습 노트에 담았어요 — 첫 복습은 1일 뒤.", "srsAlready": "이미 복습 노트에 있어요.", "srsStep": "단계 {b}/4 · 다음은 {d}일 뒤", "srsFront": "뜻을 떠올려 보세요", "proNoteSrs": "복습 노트: 하루 10장까지 체험 — Pro는 무제한.", "proF9t": "복습 노트 (1 · 3 · 7 · 14일) — 무제한", "proF9s": "하루 10장 복습 체험 · Pro는 무제한", "tqLaunch": "🌡️ Vibe Lab 퀴즈", "tqKicker": "🌡️ VIBE LAB · 온도 퀴즈", "tqTitle": "이 표현, 몇 도일까요?", "tqSub": "상황을 읽고 맞는 영어를 고르세요 — 틀린 문장은 복습 노트로 자동 저장.", "tqQTemp": "이 문장은 어떤 온도일까요?", "tqQPick": "이 온도에 맞는 영어를 고르세요", "tqSituation": "상황", "tqCorrect": "정답!", "tqWrong": "아쉬워요 — 정답을 표시했어요.", "tqWhy": "👃 뉘앙스 포인트", "tqCompare": "세 가지 온도 비교", "tqSaveSet": "⭐ 이 세트 담기", "tqSavedSet": "✓ 복습에 담김", "tqNext": "다음 →", "tqSeeResult": "결과 보기", "tqDoneTitle": "Vibe Lab 완료!", "tqDoneScore": "{n}문제 중 {s}문제 정답", "tqDoneBest": "오늘 최고: {n} / 5", "tqPractice": "5문제 더 풀기 (Pro)", "tqClose": "완료", "tqDaily": "오늘: {n} / 5 답함 · Pro 무제한", "tqLimitTitle": "오늘의 5문제를 다 풀었어요", "tqLimitBody": "Pro는 {vb}개 상황 전체에서 무제한으로 연습할 수 있어요.", "tqWrongAdded": "복습 노트에 담았어요.", "tqSayIn": "{level}로 말하면?", "tqProgress": "{i} / {n}", "tqSaveToast": "복습 노트에 저장했어요.", "proNoteToneQuiz": "Vibe Lab: 하루 5문제 체험 — Pro는 {vb}개 세트 전체 무제한.", "proF10t": "Vibe Lab 퀴즈 — 무제한", "proF10s": "하루 5문제 · {vb}개 상황 · Pro는 무제한", "micAria": "마이크로 찾기", "micStopAria": "마이크 끄기", "micHint": "🎙️ 마이크로 말해 보세요", "micListening": "듣는 중… 말해 보세요", "micUnsupported": "이 브라우저는 음성 검색을 지원하지 않아요.", "micDenied": "마이크 권한이 거부됐어요.", "micError": "마이크 오류 — 다시 해 보세요.", "micNoSpeech": "잘 안 들렸어요 — 다시 말해 보세요.", "micResultToast": "음성 검색: “{q}”", "handsfreeBtn": "🎧 핸즈프리 연속 듣기", "handsfreeStop": "핸즈프리 멈추기", "handsfreeNow": "지금 듣는 중 · {i}/{n}", "handsfreeNextAria": "다음 문장", "handsfreeCloseAria": "플레이어 닫기", "handsfreeDone": "연속 듣기 끝! 수고했어요.", "handsfreeEmpty": "이 목록에는 들을 문장이 없어요.", "handsfreeTrialToast": "핸즈프리 맛보기 3문장을 다 들었어요 — Pro는 무제한이에요.", "proNoteMic": "🎙️ 마이크 음성 검색은 MalPop Pro 전용이에요 — 말한 단어를 10개 언어 음성 인식으로 찾아 검색창에 바로 넣어요.", "proNoteHandsfree": "🎧 핸즈프리 연속 듣기는 Pro 무제한이에요 — 비Pro는 3문장 맛보기 후 Pro 안내가 열려요.", "klookTitle": "🎟️ 여행 티켓 & 투어 · 클룩(Klook)", "klookSub": "공항 열차·공항철도, 명소 입장권, 일일 투어, eSIM까지 — 클룩에서 미리 예약하세요.", "klookBtn": "🎟️ 클룩에서 예약 ↗", "klookNote": "제휴 링크: 추가 비용 없이 소액의 수수료를 받을 수 있어요.", "vocLoading": "단어를 불러오는 중…", "tabBusiness": "💼 비즈니스 ({bz})", "tabHumor": "😂 유머·속뜻 ({hm})", "tabLiteral": "🔄 직역→자연 ({lt})", "tabConnectors": "🔗 연결어 ({gw})", "bizTitle": "비즈니스 영어 — {bz}문장", "bizSub": "이메일·메시지, 회의·발표, 일정·거절, 협상·요청, 호칭·매너 5가지 × 40. 🔊 듣기, ⭐ 저장, 🔁 복습.", "bizTipTag": "이렇게 쓰세요", "proNoteBusiness": "PRO 비즈니스 문장({bz}개 중 {bzP}개)은 MalPop Pro로 열립니다. SAMPLE {bzS}개(카테고리별 4개)는 지금 바로 볼 수 있어요.", "humTitle": "유머 & 속뜻 — {hm}개", "humSub": "겉뜻과 진짜 뜻이 다른 표현 — 완곡한 거절, 절제된 표현, 반어, 농담, 관용구, 상황별 속뜻. 눈치 팁까지.", "humSaid": "이렇게 말해요", "humLiteral": "겉뜻", "humReal": "진짜 뜻", "humNunchi": "눈치 팁", "proNoteHumor": "PRO 유머·속뜻({hm}개 중 {hmP}개)은 MalPop Pro로 열립니다. SAMPLE {hmS}개(카테고리별 5개)는 지금 바로 볼 수 있어요.", "litTitle": "직역 → 자연스러운 영어 — {lt}쌍", "litSub": "❌ 직역·콩글리시·교과서식 표현을 ✅ 원어민이 실제로 쓰는 자연스러운 영어로. 한 줄 이유까지.", "litWrong": "직역 (어색해요)", "litRight": "자연스러운 영어", "litWhy": "이유", "litCount": "{n}쌍", "litCountOne": "1쌍", "proNoteLiteral": "PRO 자연 영어({lt}쌍 중 {ltP}쌍)는 MalPop Pro로 열립니다. SAMPLE {ltS}쌍(카테고리별 4쌍)은 지금 바로 볼 수 있어요.", "connTitle": "연결어·접속사·부사 — {gw}팩", "connSub": "actually · though · however · by the way · kind of · anyway…. 문장을 이어 주는 315가지 연결어를 초보자도 바로 알아듣게 한 줄 쉬운 뜻풀이와 예문으로.", "connGuideTitle": "🔗 연결어가 뭐예요?", "connGuideBody": "문장과 문장을 이어 주는 ‘풀’ 같은 말이에요. 하나만 알아도 말이 훨씬 자연스러워져요.", "connEasy": "쉬운 뜻", "connExample": "예문", "gwCount": "{n}개", "gwCountOne": "1개", "proNoteConnectors": "PRO 연결어({gw}개 중 {gwP}개)는 MalPop Pro로 열립니다. SAMPLE {gwS}개(카테고리별 3개)는 지금 바로 볼 수 있어요.", "gsBusiness": "💼 비즈니스", "gsHumor": "😂 유머·속뜻", "gsLiteral": "🔄 자연 영어", "gsConnectors": "🔗 연결어", "srcBusiness": "비즈니스", "srcHumor": "유머·속뜻", "srcLiteral": "자연 영어", "srcConnectors": "연결어", "tabDrama": "🎬 미드 ({dr})", "dramaTitle": "미드 실전 표현 — {dr}개", "dramaSub": "시트콤 · 직장 · 연애 · 갈등 · 수사 · 리액션 6개 장르 × 100문장. 100% 오리지널 미드 감성 구어체 — 연음·발음 팁, 뜻, 한 줄 상황 팁까지.", "dramaSay": "연음·발음 팁", "dramaMeaning": "뜻", "dramaSit": "이럴 때 써요", "proNoteDrama": "PRO 미드 표현({dr}개 중 {drP}개)은 MalPop Pro로 열립니다. SAMPLE {drS}개(장르별 5개)는 지금 바로 볼 수 있어요.", "gsDrama": "🎬 미드", "srcDrama": "미드"},
    "ja": {"wpText": "en.malpop.com · v2.2", "langAria": "学習者の言語", "searchBtn": "検索", "searchAria": "全タブを検索", "streakOne": "🔥 1日連続", "streakMany": "🔥 {n}日連続", "heroTitle": "本物の英語を、<br>ポップにひと口ずつ。", "heroSub": "発音 {pron} · 単語 {voc} · バイブ {vb} · リズ {rz} · パターン {pat} · サバイバル {surv} · US vs UK {rg} · 教科書 vs リアル {tb} · ビジネス {bz} · ユーモア {hm} · 自然英語 {lt} · つなぎ言葉 {gw} · ドラマ {dr}", "phonTitle": "イージー・フォネティック", "phonSample": "“gonna · wanna” 風", "phonAria": "イージー・フォネティック", "tabPron": "🔤 発音 ({pron})", "tabVocab": "📚 単語 ({voc})", "tabVibe": "🌡️ バイブ ({vb})", "tabPatterns": "🧩 パターン ({pat})", "tabSurvival": "🧳 サバイバル ({surv})", "tabRegional": "🌍 US vs UK ({rg})", "tabTextbook": "📚 教科書 vs リアル ({tb})", "tabQuiz": "🎮 クイズ · 5段", "tabAria": "モード", "pronTitle": "発音＆連結チートシート — {pron}音", "pronSub": "TH・R/L・V/B・F/P の発音ペア ＋ ネイティブが本当に使う連結: gonna, wanna, didja, gimme…", "pronAll": "すべて · {n}", "pronIpa": "IPA", "pronSay": "こう言う", "pronTip": "音の出し方", "pronEx": "例文", "pronPick": "音のタイルをタップして聞いてみましょう。", "pronFoot": "ヒント: すべての単語を完璧に言おうとせず、ネイティブのように音をつなげてみましょう。タイルを押すと1.0x/0.8xで聞け、3回ループもできます。", "pronG": "音のグループ", "vocTitle": "単語 — 必須 {voc}語", "vocSub": "20カテゴリー × 200の頻出単語（4,000語）。🔊で単語を聞き、例文を1.0x/0.8xで聞きましょう。⭐は後で見る保存。", "vocSearch": "英語または自分の言語で検索…", "vocAll": "すべて · {n}", "vocSaved": "⭐ 保存済み · {n}", "vocCount": "{n}語", "vocCountOne": "1語", "vocExLabel": "例文", "vocEmptySearch": "検索に合う単語がありません。別の単語で試してください。", "vocEmptySaved": "保存した単語はまだありません — 単語の⭐を押すとここに集まります。", "vocEmptyCat": "このカテゴリーにはまだ単語がありません。", "metaHint": "{s} SAMPLE · {p} PRO · 🔊で聞く", "sample": "SAMPLE", "pro": "PRO", "tipTag": "ヒント", "noteTag": "メモ", "vibeTag": "バイブ", "listen": "1.0xで聞く", "slow": "ゆっくり 0.8x", "survLock": "🔒 MalPop Proで解放", "survSavedOn": "リストに保存 ⭐", "survSavedOff": "保存を解除しました", "survMore": "もっと見る · 残り{n}", "starAria": "保存", "starAriaOn": "保存を解除", "catAllDesc": "全カテゴリーを1つのリストに — 状況で絞るか、自分の言語で検索。", "catSavedDesc": "⭐を付けた項目はこの端末に残ります(localStorage)。", "vibeTitle": "Vibeスライダー — {vb}セット", "vibeSub": "同じ場面を3つの温度で: カジュアル → 丁寧 → フォーマル。スライダーを動かして違いを聞きましょう。", "vibeSegAria": "バイブのセクション", "vibeSegSlider": "🌡️ スライダー · {vb}", "vibeSegRizz": "💘 リズ · {rz}", "vibeCount": "{n}場面", "vibeCountOne": "1場面", "vibeEmpty": "このカテゴリーにはまだ場面がありません。", "vibeLvCasual": "Lv 1 · カジュアル", "vibeLvPolite": "Lv 2 · 丁寧", "vibeLvFormal": "Lv 3 · フォーマル", "vibeLvCasualSub": "友達 · くだけた", "vibeLvPoliteSub": "丁寧 · 日常", "vibeLvFormalSub": "フォーマル · ビジネス", "vibeSliderAria": "温度: カジュアル、丁寧、フォーマル", "rizzTitle": "💘 褒め言葉＆オープナー — {rz}フレーズ", "rizzSub": "健全な褒め言葉とドキドキの一言を5つのバイブで：キュート · ときめき · フラート · 告白・本音 · デート・カップル。各カードに使う場面を紹介。", "rizzAll": "すべて · {n}", "rizzSaved": "⭐ 保存済み · {n}", "rizzCount": "{n}フレーズ", "rizzCountOne": "1フレーズ", "rizzTip": "使う場面", "rizzEmpty": "このバイブにはまだフレーズがありません。", "vibeLabBtn": "🌡️ Vibe Lab クイズ", "patTitle": "コアパターン — {pat}公式", "patSub": "入門 {patB} · 旅行/日常 {patT} · 丁寧/ビジネス {patE}。空欄に単語を入れてすぐ話そう — パターンごとに例文2つ付き。", "patPillAll": "すべて · {n}", "patSearch": "パターンや例文を検索…", "patCount": "{n}パターン", "patCountOne": "1パターン", "patSlotTag": "空欄", "patNuanceTag": "ニュアンス", "patAllDesc": "3レベルを1つのリストに — レベルで絞るか、英語・自分の言語で検索。", "patEmptySearch": "検索に合うパターンがありません。別の単語で試してください。", "survTitle": "旅のサバイバル — {surv}フレーズ", "survSub": "11のリアルな場面 — 空港、入国審査、ホテル、レストラン、タクシー、カフェ、買い物、病院、緊急、交通・Uber・地下鉄、電話・予約。🔊聞く、🐢ゆっくり、⭐保存。", "survAll": "すべて · {n}", "survSaved": "⭐ 保存済み · {n}", "survSearch": "英語または自分の言語で検索…", "survClear": "検索を消す", "survCount": "{n}フレーズ", "survCountOne": "1フレーズ", "survEmptySearch": "検索に合うフレーズがありません。別の単語で試してください。", "survEmptySaved": "保存したフレーズはまだありません — フレーズの⭐を押すとここに集まります。", "survEmptyCat": "このカテゴリーにはまだフレーズがありません。", "dialTitle": "US vs UK＆地域比較 — {rg}個", "dialSub": "アメリカ vs イギリス・オーストラリア・アメリカ南部・ニューヨーク・ロンドン。同じ意味でも言葉も音も違います。", "dialAll": "すべて · {n}", "dialMeaning": "意味", "dialEmpty": "この地域にはまだ比較がありません。", "dialUs": "アメリカ", "textbookTitle": "教科書 vs リアル英語 — {tb}枚", "textbookSub": "教科書が教える言い方… そしてネイティブが実際に使う言い方。すべてオリジナル。", "textbookTextbook": "教科書", "textbookReal": "リアル", "quizTitle": "5段階サバイバルクイズ", "quizSub": "5レベル、各8問: 単語 → カフェ・買い物 → 旅行・ホテル → US vs UK → 教科書 vs リアル。即時フィードバックと共有できる結果カード。", "quizLvBadge": "LV {n}", "quizLv1Name": "単語", "quizLv2Name": "カフェ＆買い物", "quizLv3Name": "旅行＆ホテル", "quizLv4Name": "US vs UK", "quizLv5Name": "教科書 vs リアル", "quizLv1Desc": "8問 · この単語の意味は？", "quizLv2Desc": "8問 · 注文・支払い・買い物", "quizLv3Desc": "8問 · 空港・ホテル・タクシー", "quizLv4Desc": "8問 · イギリス人・オーストラリア人は何と言う？", "quizLv5Desc": "8問 · ネイティブは本当に何と言う？", "quizStart": "スタート", "quizBest": "ベスト {s}/{n}", "quizNoBest": "まだ未挑戦", "quizBack": "レベルへ戻る", "quizQof": "{i} / {n}", "quizScore": "スコア {s}", "quizPromptMeaning": "どういう意味？", "quizPromptPhrase": "この場面で使うフレーズは？", "quizPromptWord": "“{m}”を表す単語は？", "quizPromptRegional": "{r}の人はこれを何と言う？", "quizPromptTextbook": "ネイティブは本当に何と言う？", "quizCorrect": "正解！🎉", "quizWrong": "おしい — 正解をハイライトしました。", "quizNext": "次へ →", "quizSeeResult": "結果を見る →", "quizResultTitle": "レベルクリア！", "quizResultScore": "{s} / {n} 正解", "quizResultPerfect": "完璧！ネイティブみたいです。", "quizResultGreat": "すごい — 英語が本当に身についてきています。", "quizResultGood": "よくできました — SAMPLEカードを見直してもう一度。", "quizResultTry": "いいスタート — タブを見て、もっと強くなって戻ってきましょう。", "quizShare": "結果をシェア", "quizShareCopied": "クリップボードにコピーしました！", "quizPlayAgain": "もう一度", "quizNextLevel": "次のレベル →", "quizAllLevels": "← 全レベル", "quizShareTitle": "MalPop English — サバイバルクイズ", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "パーフェクト", "quizRankGreat": "ほぼ完璧", "quizRankGood": "旅の準備OK", "quizRankLow": "ルーキー探検家", "proTitle": "MalPop Pro", "proSub": "すべてのPRO単語・フレーズ・パターン・地域カード・教科書vsリアルカード・バイブセット・リズフレーズを解放。", "priceMonthly": "月額", "priceMonthlySub": "いつでも解約", "priceYearly": "年額", "priceYearlySub": "リリース時7日間トライアル · 月$4.17", "saveBadge": "40% OFF", "priceLifetime": "リリース限定 生涯版", "priceLifetimeSub": "リリース価格 · ずっと使える", "perMo": "/月", "perYr": "/年", "once": "一回", "proCta": "ProはGoogle Play公開時に解放", "proFine": "このウェブプレビューは閲覧用に開放されています。アプリ公開時にGoogle Playの課金でProが解放されます。", "proNoteGeneric": "PRO項目は公開時にMalPop Proで解放されます。SAMPLE表示の項目は今すぐ見られます。", "qaUnlock": "QAプレビュー: この端末ですべて解放", "qaLock": "QAプレビュー: もう一度ロック", "proUnlockedToast": "ProプレビューON — すべてのPRO項目が解放されました。", "proLockedToast": "ProプレビューOFF — SAMPLEの制限に戻りました。", "soonToast": "Proは公開時に解放 — 今はSAMPLE項目をお楽しみください。", "close": "閉じる", "footTerms": "規約: 教育用プレビュー。SAMPLE項目は自由に閲覧でき、PRO項目はMalPop Proで解放されます。すべてのフレーズは教科書・番組・出版社の内容を写さないオリジナルです。", "footPrivacy": "プライバシーポリシー", "footContact": "お問い合わせ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.2", "ttsUnsupported": "このブラウザでは音声が使えません — 発音ガイドを声に出して読んでみてください。", "loop3": "🔁 3回", "loop3Aria": "3回再生: 1.0x, 0.8x, 1.0x", "loopStopAria": "リピート停止", "gsearchTitle": "🔍 ぜんぶ検索", "gsearchPh": "英語または自分の言語で検索…", "gsearchHint": "全タブで{n}件一致", "gsearchEmpty": "一致なし — 別の単語で試してください。", "gsearchStart": "英語または自分の言語で単語を入力すると、全タブを一度に検索します。", "gsearchGo": "タブを開く", "gsPron": "🔤 発音", "gsVocab": "📚 単語", "gsVibe": "🌡️ バイブ", "gsRizz": "💘 リズ", "gsPatterns": "🧩 パターン", "gsSurvival": "🧳 サバイバル", "gsRegional": "🌍 US vs UK", "gsTextbook": "📚 教科書 vs リアル", "srcPron": "発音", "srcVocab": "単語", "srcSurvival": "サバイバル", "srcPatterns": "パターン", "srcVibe": "バイブ", "srcRizz": "リズ", "srcRegional": "US vs UK", "srcTextbook": "教科書 vs リアル", "srcQuiz": "クイズ", "proNoteVocab": "PRO単語（{voc}語中{vocP}語）はMalPop Proで解放。SAMPLE単語{vocS}語は今すぐ見られます。", "proNoteVibe": "PROバイブセット（{vb}中{vbP}）はMalPop Proで解放。SAMPLEセット{vbS}（各カテゴリーの最初の1つ）は今すぐ見られます。", "proNoteRizz": "PROリズフレーズ（{rz}中{rzP}）はMalPop Proで解放。SAMPLEフレーズ{rzS}（各グループ4つ）は今すぐ見られます。", "proNotePatterns": "PROパターン（{pat}中{patP}）はMalPop Proで解放。SAMPLEパターン{patS}は今すぐ見られます。", "proNoteSurvival": "PROフレーズ（{surv}中{survP}）はMalPop Proで解放。SAMPLEフレーズ{survS}（各カテゴリー6つ）は今すぐ見られます。", "proNoteRegional": "PRO地域カード（{rg}中{rgP}）はMalPop Proで解放。SAMPLEカード{rgS}（各地域6つ）は今すぐ見られます。", "proNoteTextbook": "PRO教科書vsリアルカード（{tb}中{tbP}）はMalPop Proで解放。SAMPLEカード{tbS}は今すぐ見られます。", "proF8t": "単語・パターン・サバイバル・地域・教科書 vs リアル — すべてのPROカード", "proF8s": "SAMPLE項目は今すぐ見られます", "emgTitle": "緊急電話番号 — タップで発信", "emg911": "アメリカ · 警察 · 消防 · 救急", "emg999": "イギリス · 緊急（警察・消防・救急）", "emg112": "ヨーロッパ・イギリス · 統合緊急", "emgNote": "スマホでタップするとすぐ発信できます。今まさに危険なときは、現地の緊急番号に先に電話してください。", "ewTitle": "9:16 旅行緊急壁紙", "ewSub": "ロック画面サイズ（1080×1920）に緊急番号・アレルギー・ホテル住所を入れてPNGで保存。", "ewPeanut": "ピーナッツなし", "ewPork": "豚肉なし", "ewShellfish": "甲殻類なし", "ewMild": "辛くしないで", "ewVeg": "ベジタリアン", "ewPlacePh": "ホテル・住所（任意）", "ewGen": "壁紙を作成・PNG保存", "ewPreviewAlt": "緊急壁紙のプレビュー", "ewSavedToast": "緊急壁紙のPNGを保存しました。", "ewDownload": "PNG保存", "ewShare": "シェア", "ewShareTitle": "旅行緊急壁紙をシェア", "pronCount": "{n}音", "pronCountOne": "1音", "questAria": "毎日3分コース", "questTitle": "🔥 今日の3分コース", "questProgress": "{n} / 3 完了", "questListen": "3回聞く", "questSave": "ブックマーク・復習 1回", "questQuiz": "クイズ1回", "questDoneMsg": "🎉 マルポピ：今日の3分コース完了！また明日。", "questStreak": "🔥 {n}日連続", "questStreakZero": "🔥 今日からスタート", "questFreezeTitle": "週1回の連続フリーズ — 毎週月曜に補充、1日空くと自動で使われます", "questWeekAria": "今週のフレームカレンダー", "questDays": "月,火,水,木,金,土,日", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 復習", "questSrsDue": "今日の復習：{n}枚", "questNoDue": "今日の復習なし", "srsKicker": "🔁 復習ノート · 1 · 3 · 7 · 14日", "srsTitle": "また会いましょう", "srsSub": "間違えたカードや保存したカードが、1・3・7・14日後のベストな日に戻ってきます。", "srsEmptyTitle": "復習するカードはまだありません", "srsEmptyBody": "カードの「＋復習」を押すか、クイズで間違えると、ここに自動でたまります。", "srsDue": "今日の復習：{n}枚", "srsTotal": "ノートに{n}枚", "srsProgress": "{i} / {n}", "srsShow": "意味を見る", "srsGood": "覚えてた ✓", "srsForgot": "あいまい ✗", "srsNext": "次の復習：{n}日後", "srsWrongNote": "大丈夫 — 明日また会いましょう。", "srsDoneTitle": "復習完了！", "srsDoneBody": "今日は{n}枚復習しました。", "srsClose": "完了", "srsMore": "もっと復習する", "srsLimit": "今日の復習は{n}枚完了 — Proなら無制限です。", "srsAdd": "＋復習", "srsAdded": "✓復習", "srsAddAria": "復習ノートに追加", "srsToast": "復習ノートに追加 — 初回の復習は1日後です。", "srsAlready": "すでに復習ノートに入っています。", "srsStep": "ステップ {b}/4 · 次は{d}日後", "srsFront": "意味を思い出してみましょう", "proNoteSrs": "復習ノート：1日10枚まで復習できます — Proは無制限。", "proF9t": "復習ノート（1・3・7・14日）— 無制限", "proF9s": "1日10枚の復習がお試し · Proで無制限", "tqLaunch": "🌡️ Vibe Lab クイズ", "tqKicker": "🌡️ Vibe Lab · 温度クイズ", "tqTitle": "この温度、どれ？", "tqSub": "場面を読んで正しい英語を選びましょう — 間違えた文は復習ノートに自動登録。", "tqQTemp": "この文はどの温度？", "tqQPick": "この温度に合う英語を選ぼう", "tqSituation": "場面", "tqCorrect": "正解！", "tqWrong": "おしい — 正解をハイライトしました。", "tqWhy": "👃 バイブのポイント", "tqCompare": "3つの温度をくらべる", "tqSaveSet": "⭐ このセットを保存", "tqSavedSet": "✓ 復習に保存済み", "tqNext": "次へ →", "tqSeeResult": "結果を見る", "tqDoneTitle": "Vibe Lab完了！", "tqDoneScore": "{n}問中 {s}問正解", "tqDoneBest": "今日のベスト：{n} / 5", "tqPractice": "もう5問（Pro）", "tqClose": "完了", "tqDaily": "今日：{n} / 5 回答済み · Proは無制限", "tqLimitTitle": "今日の5問が終わりました", "tqLimitBody": "Proなら{vb}すべての場面で無制限に練習できます。", "tqWrongAdded": "復習ノートに追加しました。", "tqSayIn": "{level}で言うと？", "tqProgress": "{i} / {n}", "tqSaveToast": "復習ノートに保存しました。", "proNoteToneQuiz": "Vibe Lab：1日5問お試し — Proは{vb}セットすべてで無制限。", "proF10t": "Vibe Lab クイズ — 無制限", "proF10s": "1日5問・{vb}場面 · Proで無制限", "micAria": "マイクで検索", "micStopAria": "マイクを止める", "micHint": "🎙️ マイクに向かって話してね", "micListening": "聞いています…話してください", "micUnsupported": "このブラウザは音声検索に対応していません。", "micDenied": "マイクの許可が拒否されました。", "micError": "マイクのエラー — もう一度お試しください。", "micNoSpeech": "聞き取れませんでした — もう一度話してください。", "micResultToast": "音声検索: “{q}”", "handsfreeBtn": "🎧 ハンズフリー連続再生", "handsfreeStop": "ハンズフリー停止", "handsfreeNow": "再生中 · {i}/{n}", "handsfreeNextAria": "次のフレーズ", "handsfreeCloseAria": "プレーヤーを閉じる", "handsfreeDone": "連続再生おわり！お疲れさま。", "handsfreeEmpty": "このリストに再生できるフレーズがありません。", "handsfreeTrialToast": "ハンズフリーお試し3フレーズが終わりました — Proは無制限です。", "proNoteMic": "🎙️ マイク音声検索はMalPop Pro専用 — 話した単語を10言語の音声認識で検索欄にすぐ入れます。", "proNoteHandsfree": "🎧 ハンズフリー連続再生はProで無制限 — 無料では3フレーズのお試し後にProのご案内が開きます。", "klookTitle": "🎟️ 旅行チケット＆ツアー · Klook", "klookSub": "空港列車、観光スポットのチケット、日帰りツアー、eSIM — Klookで事前予約。", "klookBtn": "🎟️ Klookで予約 ↗", "klookNote": "アフィリエイトリンク：追加費用なしで少額の手数料を受け取る場合があります。", "vocLoading": "単語を読み込み中…", "tabBusiness": "💼 ビジネス ({bz})", "tabHumor": "😂 ユーモア・本音 ({hm})", "tabLiteral": "🔄 直訳→自然 ({lt})", "tabConnectors": "🔗 つなぎ言葉 ({gw})", "bizTitle": "ビジネス英語 — {bz}フレーズ", "bizSub": "メール・メッセージ、会議・発表、日程・断り、交渉・依頼、敬称・マナーの5カテゴリー × 40。🔊 聞く、⭐ 保存、🔁 復習。", "bizTipTag": "使い方", "proNoteBusiness": "PROビジネスフレーズ（{bz}中{bzP}）はMalPop Proで解放。SAMPLE {bzS}つ（各カテゴリー4つ）は今すぐ見られます。", "humTitle": "ユーモア＆本音 — {hm}本", "humSub": "建前と本音が違う表現——やわらかい断り・控えめな表現・皮肉・冗談・慣用句・場面の本音。空気の読み方つき。", "humSaid": "こう言う", "humLiteral": "建前・表面の意味", "humReal": "本音・本当の意味", "humNunchi": "空気を読むヒント", "proNoteHumor": "PROユーモア・本音（{hm}中{hmP}）はMalPop Proで解放。SAMPLE {hmS}つ（各カテゴリー5つ）は今すぐ見られます。", "litTitle": "直訳→自然な英語 — {lt}組", "litSub": "❌ 直訳・コングリッシュ・教科書式を ✅ ネイティブが本当に使う自然な英語へ。理由もひとこと。", "litWrong": "直訳（不自然）", "litRight": "自然な英語", "litWhy": "理由", "litCount": "{n}組", "litCountOne": "1組", "proNoteLiteral": "PRO自然英語（{lt}組中{ltP}組）はMalPop Proで解放。SAMPLE {ltS}組（各カテゴリー4組）は今すぐ見られます。", "connTitle": "つなぎ言葉・接続詞・副詞 — {gw}パック", "connSub": "actually・though・however・by the way・kind of・anyway…。文をつなぐ315のつなぎ言葉を、初心者にもわかるひとこと解説と例文で。", "connGuideTitle": "🔗 つなぎ言葉って？", "connGuideBody": "文と文をくっつける「のり」のような言葉。ひとつ覚えるだけでぐっと自然になります。", "connEasy": "やさしい意味", "connExample": "例文", "gwCount": "{n}個", "gwCountOne": "1個", "proNoteConnectors": "PROつなぎ言葉（{gw}中{gwP}）はMalPop Proで解放。SAMPLE {gwS}個（各カテゴリー3個）は今すぐ見られます。", "gsBusiness": "💼 ビジネス", "gsHumor": "😂 ユーモア・本音", "gsLiteral": "🔄 自然な英語", "gsConnectors": "🔗 つなぎ言葉", "srcBusiness": "ビジネス", "srcHumor": "ユーモア・本音", "srcLiteral": "自然な英語", "srcConnectors": "つなぎ言葉", "tabDrama": "🎬 ドラマ ({dr})", "dramaTitle": "ドラマ実践フレーズ — {dr}フレーズ", "dramaSub": "シットコム・職場・恋愛・対立・捜査・リアクションの6ジャンル × 100。100%オリジナルのドラマ風口語 — 連結・発音のヒント、意味、場面のヒント付き。", "dramaSay": "連結・発音のヒント", "dramaMeaning": "意味", "dramaSit": "使う場面", "proNoteDrama": "PROドラマフレーズ（{dr}中{drP}）はMalPop Proで解放。SAMPLE {drS}文（各ジャンル5つ）は今すぐ見られます。", "gsDrama": "🎬 ドラマ", "srcDrama": "ドラマ"},
    "zh": {"wpText": "en.malpop.com · v2.2", "langAria": "学习者语言", "searchBtn": "搜索", "searchAria": "搜索所有标签页", "streakOne": "🔥 连续 1 天", "streakMany": "🔥 连续 {n} 天", "heroTitle": "说真正的英语，<br>像汽水一样一口一个。", "heroSub": "发音 {pron} · 单词 {voc} · 语气 {vb} · 撩人句 {rz} · 句型 {pat} · 生存 {surv} · US vs UK {rg} · 课本 vs 现实 {tb} · 商务 {bz} · 幽默 {hm} · 自然英语 {lt} · 连接词 {gw} · 美剧 {dr}", "phonTitle": "简易音标", "phonSample": "“gonna · wanna” 风格", "phonAria": "简易音标", "tabPron": "🔤 发音 ({pron})", "tabVocab": "📚 单词 ({voc})", "tabVibe": "🌡️ 语气 ({vb})", "tabPatterns": "🧩 句型 ({pat})", "tabSurvival": "🧳 生存 ({surv})", "tabRegional": "🌍 US vs UK ({rg})", "tabTextbook": "📚 课本 vs 现实 ({tb})", "tabQuiz": "🎮 测验 · 5 级", "tabAria": "模式", "pronTitle": "发音与连读小抄 — {pron} 个音", "pronSub": "TH · R/L · V/B · F/P 发音对比 ＋ 母语者真正在用的连读：gonna, wanna, didja, gimme…", "pronAll": "全部 · {n}", "pronIpa": "IPA", "pronSay": "这样读", "pronTip": "怎么发音", "pronEx": "例句", "pronPick": "点一下音块就能听。", "pronFoot": "提示：不要每个词都追求完美，像母语者一样把词连起来说。点任意音块可以用 1.0x / 0.8x 听，也可以循环 3 次。", "pronG": "发音组", "vocTitle": "单词 — 必备 {voc} 词", "vocSub": "20 个类别 × 200 个高频词（4,000 词）。点 🔊 听单词，再用 1.0x 或 0.8x 听例句。⭐ 收藏以后看。", "vocSearch": "搜英语或你的语言…", "vocAll": "全部 · {n}", "vocSaved": "⭐ 已收藏 · {n}", "vocCount": "{n} 个词", "vocCountOne": "1 个词", "vocExLabel": "例句", "vocEmptySearch": "没有匹配的单词，换一个词试试。", "vocEmptySaved": "还没有收藏的单词 — 点任意单词的 ⭐ 就会留在这里。", "vocEmptyCat": "这个类别还没有单词。", "metaHint": "{s} SAMPLE · {p} PRO · 点 🔊 听", "sample": "SAMPLE", "pro": "PRO", "tipTag": "提示", "noteTag": "注释", "vibeTag": "语气", "listen": "听 1.0x", "slow": "慢速 0.8x", "survLock": "🔒 用 MalPop Pro 解锁", "survSavedOn": "已加入收藏 ⭐", "survSavedOff": "已取消收藏", "survMore": "再看 · 还剩 {n} 个", "starAria": "收藏", "starAriaOn": "取消收藏", "catAllDesc": "所有类别在一个列表里 — 按情境筛选，或用你的语言搜索。", "catSavedDesc": "⭐ 收藏的项目保存在这台设备上(localStorage)。", "vibeTitle": "Vibe 滑杆 — {vb} 组温度", "vibeSub": "同一个情境，三种温度：随意 → 礼貌 → 正式。拖动滑杆听听区别。", "vibeSegAria": "语气分区", "vibeSegSlider": "🌡️ 滑杆 · {vb}", "vibeSegRizz": "💘 撩人句 · {rz}", "vibeCount": "{n} 个情境", "vibeCountOne": "1 个情境", "vibeEmpty": "这个类别还没有情境。", "vibeLvCasual": "Lv 1 · 随意", "vibeLvPolite": "Lv 2 · 礼貌", "vibeLvFormal": "Lv 3 · 正式", "vibeLvCasualSub": "朋友 · 放松", "vibeLvPoliteSub": "礼貌 · 日常", "vibeLvFormalSub": "正式 · 商务", "vibeSliderAria": "温度：随意、礼貌或正式", "rizzTitle": "💘 夸人与开场 — {rz} 句", "rizzSub": "健康得体的夸奖和撩人开场，五种气质：可爱 · 心动 · 撩人搭讪 · 告白真心 · 约会情侣。每张卡都告诉你什么时候用。", "rizzAll": "全部 · {n}", "rizzSaved": "⭐ 已收藏 · {n}", "rizzCount": "{n} 句", "rizzCountOne": "1 句", "rizzTip": "什么时候用", "rizzEmpty": "这种气质还没有句子。", "vibeLabBtn": "🌡️ Vibe Lab 测验", "patTitle": "核心句型 — {pat} 个公式", "patSub": "入门 {patB} · 旅行/日常 {patT} · 礼貌/商务 {patE}。把词填进空格就能说 — 每个句型配两个现成例句。", "patPillAll": "全部 · {n}", "patSearch": "搜句型或例句…", "patCount": "{n} 个句型", "patCountOne": "1 个句型", "patSlotTag": "空格", "patNuanceTag": "语气", "patAllDesc": "三个级别在一个列表里 — 按级别筛选，或搜英语或你的语言。", "patEmptySearch": "没有匹配的句型，换一个词试试。", "survTitle": "旅行生存 — {surv} 句", "survSub": "11 个真实情境 — 机场、入境、酒店、餐厅、出租车、咖啡店、购物、医院、紧急、交通·网约车·地铁、电话·预订。点 🔊 听，🐢 慢速，⭐ 收藏。", "survAll": "全部 · {n}", "survSaved": "⭐ 已收藏 · {n}", "survSearch": "搜英语或你的语言…", "survClear": "清除搜索", "survCount": "{n} 句", "survCountOne": "1 句", "survEmptySearch": "没有匹配的句子，换一个词试试。", "survEmptySaved": "还没有收藏的句子 — 点任意句子的 ⭐ 就会留在这里。", "survEmptyCat": "这个类别还没有句子。", "dialTitle": "US vs UK 与地区 — {rg} 个对比", "dialSub": "美国 vs 英国 · 澳大利亚 · 美国南部 · 纽约 · 伦敦。意思一样，用词和发音却不同。", "dialAll": "全部 · {n}", "dialMeaning": "意思", "dialEmpty": "这个地区还没有对比。", "dialUs": "美国", "textbookTitle": "课本 vs 现实英语 — {tb} 张", "textbookSub": "课本教你怎么说… 母语者实际上怎么说。全部原创句子。", "textbookTextbook": "课本", "textbookReal": "现实", "quizTitle": "5 级生存测验", "quizSub": "五个级别，每级 8 题：单词 → 咖啡与购物 → 旅行与酒店 → US vs UK → 课本 vs 现实。即时反馈和可分享的结果卡。", "quizLvBadge": "LV {n}", "quizLv1Name": "单词", "quizLv2Name": "咖啡与购物", "quizLv3Name": "旅行与酒店", "quizLv4Name": "US vs UK", "quizLv5Name": "课本 vs 现实", "quizLv1Desc": "8 题 · 这个词什么意思？", "quizLv2Desc": "8 题 · 点单、付款、购物", "quizLv3Desc": "8 题 · 机场、酒店、出租车", "quizLv4Desc": "8 题 · 英国人、澳大利亚人怎么说？", "quizLv5Desc": "8 题 · 母语者真的怎么说？", "quizStart": "开始", "quizBest": "最好 {s}/{n}", "quizNoBest": "还没玩过", "quizBack": "回到级别", "quizQof": "{i} / {n}", "quizScore": "得分 {s}", "quizPromptMeaning": "这是什么意思？", "quizPromptPhrase": "这个情境用哪一句？", "quizPromptWord": "“{m}”对应哪个单词？", "quizPromptRegional": "{r} 人这句话怎么说？", "quizPromptTextbook": "母语者真的会怎么说？", "quizCorrect": "答对了！🎉", "quizWrong": "差一点 — 已高亮正确答案。", "quizNext": "下一题 →", "quizSeeResult": "看结果 →", "quizResultTitle": "过关！", "quizResultScore": "{s} / {n} 正确", "quizResultPerfect": "完美！你说得像本地人。", "quizResultGreat": "太棒了 — 你的英语真的在进步。", "quizResultGood": "做得不错 — 复习一下 SAMPLE 卡片再来一次。", "quizResultTry": "好的开始 — 逛逛标签页，变强了再回来。", "quizShare": "分享结果", "quizShareCopied": "已复制到剪贴板！", "quizPlayAgain": "再玩一次", "quizNextLevel": "下一级 →", "quizAllLevels": "← 全部级别", "quizShareTitle": "MalPop English — 生存测验", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "满分", "quizRankGreat": "近乎完美", "quizRankGood": "旅行就绪", "quizRankLow": "新手探险家", "proTitle": "MalPop Pro", "proSub": "解锁所有 PRO 单词、句子、句型、地区卡、课本vs现实卡、语气组和撩人句。", "priceMonthly": "月付", "priceMonthlySub": "随时取消", "priceYearly": "年付", "priceYearlySub": "发布时 7 天试用 · 每月 $4.17", "saveBadge": "省 40%", "priceLifetime": "发布期终身版", "priceLifetimeSub": "发布价 · 永久使用", "perMo": "/月", "perYr": "/年", "once": "一次", "proCta": "Pro 将在 Google Play 发布时开放", "proFine": "这个网页预览开放浏览。应用发布时通过 Google Play 付费解锁 Pro。", "proNoteGeneric": "PRO 项目将在发布时用 MalPop Pro 解锁。标有 SAMPLE 的内容现在就能看。", "qaUnlock": "QA 预览：在这台设备上全部解锁", "qaLock": "QA 预览：重新锁定", "proUnlockedToast": "Pro 预览已开启 — 所有 PRO 项目已解锁。", "proLockedToast": "Pro 预览已关闭 — SAMPLE 限制恢复。", "soonToast": "Pro 发布时开放 — 先享受 SAMPLE 内容吧。", "close": "关闭", "footTerms": "条款：教育预览。SAMPLE 内容可自由浏览，PRO 内容用 MalPop Pro 解锁。所有句子均为原创，不摘自任何课本、节目或出版社。", "footPrivacy": "隐私政策", "footContact": "联系", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.2", "ttsUnsupported": "这个浏览器不支持语音 — 请把发音指南大声读出来。", "loop3": "🔁 3 次", "loop3Aria": "播放 3 次：1.0x、0.8x、1.0x", "loopStopAria": "停止重复", "gsearchTitle": "🔍 搜索全部", "gsearchPh": "搜英语或你的语言…", "gsearchHint": "所有标签页共 {n} 个匹配", "gsearchEmpty": "没有匹配 — 换一个词试试。", "gsearchStart": "输入英语或你的语言的词，一次搜索所有标签页。", "gsearchGo": "打开标签页", "gsPron": "🔤 发音", "gsVocab": "📚 单词", "gsVibe": "🌡️ 语气", "gsRizz": "💘 撩人句", "gsPatterns": "🧩 句型", "gsSurvival": "🧳 生存", "gsRegional": "🌍 US vs UK", "gsTextbook": "📚 课本 vs 现实", "srcPron": "发音", "srcVocab": "单词", "srcSurvival": "生存", "srcPatterns": "句型", "srcVibe": "语气", "srcRizz": "撩人句", "srcRegional": "US vs UK", "srcTextbook": "课本 vs 现实", "srcQuiz": "测验", "proNoteVocab": "PRO 单词（{voc} 个中的 {vocP} 个）用 MalPop Pro 解锁。SAMPLE 单词 {vocS} 个现在可看。", "proNoteVibe": "PRO 语气组（{vb} 组中的 {vbP} 组）用 MalPop Pro 解锁。SAMPLE 组 {vbS}（每类第一组）现在可看。", "proNoteRizz": "PRO 撩人句（{rz} 句中的 {rzP} 句）用 MalPop Pro 解锁。SAMPLE 句 {rzS}（每组 4 句）现在可看。", "proNotePatterns": "PRO 句型（{pat} 个中的 {patP} 个）用 MalPop Pro 解锁。SAMPLE 句型 {patS} 个现在可看。", "proNoteSurvival": "PRO 句子（{surv} 句中的 {survP} 句）用 MalPop Pro 解锁。SAMPLE 句 {survS}（每类 6 句）现在可看。", "proNoteRegional": "PRO 地区卡（{rg} 张中的 {rgP} 张）用 MalPop Pro 解锁。SAMPLE 卡 {rgS}（每区 6 张）现在可看。", "proNoteTextbook": "PRO 课本vs现实卡（{tb} 张中的 {tbP} 张）用 MalPop Pro 解锁。SAMPLE 卡 {tbS} 张现在可看。", "proF8t": "单词 · 句型 · 生存 · 地区 · 课本 vs 现实 — 所有 PRO 卡", "proF8s": "SAMPLE 内容现在可看", "emgTitle": "紧急电话 — 点击直接拨打", "emg911": "美国 · 警察 · 消防 · 救护车", "emg999": "英国 · 紧急（警察 · 消防 · 救护车）", "emg112": "欧洲与英国 · 统一紧急电话", "emgNote": "在手机上点击即可直接拨打。如果你现在正处于危险中，请先拨打当地紧急号码。", "ewTitle": "9:16 旅行紧急壁纸", "ewSub": "锁屏尺寸（1080×1920），包含紧急号码、过敏信息和酒店地址，保存为 PNG。", "ewPeanut": "不要花生", "ewPork": "不要猪肉", "ewShellfish": "不要贝类", "ewMild": "不辣", "ewVeg": "素食", "ewPlacePh": "酒店或地址（选填）", "ewGen": "生成壁纸 · 保存 PNG", "ewPreviewAlt": "紧急壁纸预览", "ewSavedToast": "已保存紧急壁纸 PNG。", "ewDownload": "保存 PNG", "ewShare": "分享", "ewShareTitle": "分享旅行紧急壁纸", "pronCount": "{n} 个音", "pronCountOne": "1 个音", "questAria": "每日3分钟课程", "questTitle": "🔥 今日3分钟课程", "questProgress": "{n} / 3 完成", "questListen": "听3次", "questSave": "收藏或复习 1次", "questQuiz": "完成1次测验", "questDoneMsg": "🎉 马尔波比：今天的3分钟课程完成！明天见。", "questStreak": "🔥 连续 {n} 天", "questStreakZero": "🔥 今天开始", "questFreezeTitle": "每周1次连续冻结 — 每周一自动补充，漏掉一天时自动使用", "questWeekAria": "本周火焰日历", "questDays": "一,二,三,四,五,六,日", "questToneBtn": "🌡️ 语气实验室", "questSrsBtn": "🔁 复习", "questSrsDue": "今日复习：{n} 张", "questNoDue": "今日无需复习", "srsKicker": "🔁 复习笔记本 · 1 · 3 · 7 · 14 天", "srsTitle": "再次相见", "srsSub": "答错或收藏的卡片会在 1、3、7、14 天后准时回来。", "srsEmptyTitle": "还没有要复习的卡片", "srsEmptyBody": "点击卡片上的「＋复习」，或者测验答错，就会自动收录在这里。", "srsDue": "今日复习：{n} 张", "srsTotal": "笔记本共 {n} 张", "srsProgress": "{i} / {n}", "srsShow": "显示意思", "srsGood": "记住了 ✓", "srsForgot": "有点模糊 ✗", "srsNext": "下次复习：{n} 天后", "srsWrongNote": "没关系 — 明天再见一次。", "srsDoneTitle": "复习完成！", "srsDoneBody": "今天复习了 {n} 张卡片。", "srsClose": "完成", "srsMore": "继续复习", "srsLimit": "今天已复习 {n} 张 — Pro 可无限复习。", "srsAdd": "＋复习", "srsAdded": "✓复习", "srsAddAria": "加入复习笔记本", "srsToast": "已加入复习笔记本 — 1 天后第一次复习。", "srsAlready": "已经在复习笔记本里了。", "srsStep": "阶段 {b}/4 · 下次 {d} 天后", "srsFront": "回想一下意思", "proNoteSrs": "复习笔记本：每天可复习 10 张 — Pro 无限。", "proF9t": "复习笔记本（1 · 3 · 7 · 14 天）— 无限", "proF9s": "每天可试 10 张 · Pro 无限", "tqLaunch": "🌡️ 语气实验室测验", "tqKicker": "🌡️ 语气实验室 · 温度测验", "tqTitle": "这句话是几度？", "tqSub": "看情境，选出正确的英语 — 答错的句子会自动进入复习笔记本。", "tqQTemp": "这句话是什么温度？", "tqQPick": "选出适合这个温度的说法", "tqSituation": "情境", "tqCorrect": "答对了！", "tqWrong": "差一点 — 已高亮正确答案。", "tqWhy": "👃 语感要点", "tqCompare": "三种温度对比", "tqSaveSet": "⭐ 收藏这一组", "tqSavedSet": "✓ 已存到复习", "tqNext": "下一题 →", "tqSeeResult": "查看结果", "tqDoneTitle": "语气实验室完成！", "tqDoneScore": "{n} 题答对 {s} 题", "tqDoneBest": "今日最佳：{n} / 5", "tqPractice": "再练 5 题（Pro）", "tqClose": "完成", "tqDaily": "今天：{n} / 5 已答 · Pro 无限", "tqLimitTitle": "今天的 5 题已完成", "tqLimitBody": "Pro 可在全部 {vb} 个情境中无限练习。", "tqWrongAdded": "已加入复习笔记本。", "tqSayIn": "用「{level}」怎么说？", "tqProgress": "{i} / {n}", "tqSaveToast": "已保存到复习笔记本。", "proNoteToneQuiz": "语气实验室：每天 5 题 — Pro 可在 {vb} 组全部无限练习。", "proF10t": "语气实验室测验 — 无限", "proF10s": "每天 5 题 · {vb} 个情境 · Pro 无限", "micAria": "语音搜索", "micStopAria": "停止语音", "micHint": "🎙️ 对着麦克风说", "micListening": "正在听…请说", "micUnsupported": "此浏览器不支持语音搜索。", "micDenied": "麦克风权限被拒绝。", "micError": "麦克风出错 — 请重试。", "micNoSpeech": "没听清 — 请再说一次。", "micResultToast": "语音搜索：“{q}”", "handsfreeBtn": "🎧 免提连续听", "handsfreeStop": "停止免提播放", "handsfreeNow": "正在播放 · {i}/{n}", "handsfreeNextAria": "下一句", "handsfreeCloseAria": "关闭播放器", "handsfreeDone": "连续听结束！辛苦了。", "handsfreeEmpty": "这个列表里没有可播放的句子。", "handsfreeTrialToast": "免提试用 3 句已听完 — Pro 可无限畅听。", "proNoteMic": "🎙️ 麦克风语音搜索是 MalPop Pro 专属 — 用 10 种语言的语音识别把你说的话填进搜索框。", "proNoteHandsfree": "🎧 免提连续听在 Pro 中无限畅听 — 免费用户试听 3 句后会弹出 Pro 提示。", "klookTitle": "🎟️ 旅行门票与一日游 · Klook", "klookSub": "机场快线、景点门票、一日游和 eSIM——提前在 Klook 预订。", "klookBtn": "🎟️ 在 Klook 预订 ↗", "klookNote": "联盟推广链接：我们可能获得少量佣金，您无需额外付费。", "vocLoading": "正在加载单词…", "tabBusiness": "💼 商务 ({bz})", "tabHumor": "😂 幽默·潜台词 ({hm})", "tabLiteral": "🔄 直译→自然 ({lt})", "tabConnectors": "🔗 连接词 ({gw})", "bizTitle": "商务英语 — {bz} 句", "bizSub": "邮件与消息、会议与汇报、日程与婉拒、谈判与请求、称呼与礼仪 5 类 × 40。🔊 听、⭐ 收藏、🔁 复习。", "bizTipTag": "用法", "proNoteBusiness": "PRO 商务句子（{bz} 句中 {bzP} 句）用 MalPop Pro 解锁。SAMPLE {bzS} 句（每类 4 句）现在就能看。", "humTitle": "幽默与潜台词 — {hm} 条", "humSub": "字面意思和真实含义不同的话——委婉拒绝、低调说法、反讽、玩笑、习语、场合潜台词，还有察言观色小贴士。", "humSaid": "他们会说", "humLiteral": "字面意思", "humReal": "真实含义", "humNunchi": "察言观色小贴士", "proNoteHumor": "PRO 幽默与潜台词（{hm} 条中 {hmP} 条）用 MalPop Pro 解锁。SAMPLE {hmS} 条（每类 5 条）现在就能看。", "litTitle": "直译→自然英语 — {lt} 对", "litSub": "❌ 直译、中式英语、课本式表达 → ✅ 母语者真正在用的自然英语，附一句话理由。", "litWrong": "直译（别扭）", "litRight": "自然英语", "litWhy": "原因", "litCount": "{n} 对", "litCountOne": "1 对", "proNoteLiteral": "PRO 自然英语（{lt} 对中 {ltP} 对）用 MalPop Pro 解锁。SAMPLE {ltS} 对（每类 4 对）现在就能看。", "connTitle": "连接词·连词·副词 — {gw} 词包", "connSub": "actually、though、however、by the way、kind of、anyway……把 315 个连接句子的词，配上初学者一看就懂的一句话解释和例句。", "connGuideTitle": "🔗 什么是连接词？", "connGuideBody": "就是把句子黏在一起的“胶水词”。记住一个，说话就自然很多。", "connEasy": "简单解释", "connExample": "例句", "gwCount": "{n} 个", "gwCountOne": "1 个", "proNoteConnectors": "PRO 连接词（{gw} 个中 {gwP} 个）用 MalPop Pro 解锁。SAMPLE {gwS} 个（每类 3 个）现在就能看。", "gsBusiness": "💼 商务", "gsHumor": "😂 幽默·潜台词", "gsLiteral": "🔄 自然英语", "gsConnectors": "🔗 连接词", "srcBusiness": "商务", "srcHumor": "幽默·潜台词", "srcLiteral": "自然英语", "srcConnectors": "连接词", "tabDrama": "🎬 美剧 ({dr})", "dramaTitle": "美剧实战表达 — {dr} 句", "dramaSub": "情景喜剧 · 职场 · 恋爱 · 冲突 · 侦查 · 反应，6 大题材 × 100 句。100% 原创的美剧口语 — 附连读发音提示、释义和场景提示。", "dramaSay": "连读 · 发音提示", "dramaMeaning": "释义", "dramaSit": "使用场景", "proNoteDrama": "PRO 美剧表达（{dr} 中 {drP}）需 MalPop Pro 解锁。SAMPLE {drS} 句（每题材 5 句）现在即可查看。", "gsDrama": "🎬 美剧", "srcDrama": "美剧"},
    "es": {"wpText": "en.malpop.com · v2.2", "langAria": "Idioma del aprendiz", "searchBtn": "Buscar", "searchAria": "Buscar en todas las pestañas", "streakOne": "🔥 Racha de 1 día", "streakMany": "🔥 Racha de {n} días", "heroTitle": "Habla inglés de verdad,<br>un pop a la vez.", "heroSub": "sonidos {pron} · vocab {voc} · vibe {vb} · rizz {rz} · patrones {pat} · supervivencia {surv} · US vs UK {rg} · libro vs real {tb} · negocios {bz} · humor {hm} · inglés natural {lt} · conectores {gw} · Series {dr}", "phonTitle": "Fonética fácil", "phonSample": "estilo “gonna · wanna”", "phonAria": "Fonética fácil", "tabPron": "🔤 Sonidos ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Patrones ({pat})", "tabSurvival": "🧳 Supervivencia ({surv})", "tabRegional": "🌍 US vs UK ({rg})", "tabTextbook": "📚 Libro vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modos", "pronTitle": "Chuleta de pronunciación y habla conectada — {pron} sonidos", "pronSub": "Parejas TH · R/L · V/B · F/P y cómo hablan de verdad los nativos: gonna, wanna, didja, gimme…", "pronAll": "Todos · {n}", "pronIpa": "IPA", "pronSay": "Dilo así", "pronTip": "Cómo hacer el sonido", "pronEx": "Frases de ejemplo", "pronPick": "Toca un azulejo de sonido para oírlo.", "pronFoot": "Consejo: no intentes decir cada palabra perfecta — une las palabras como un nativo. Toca cualquier azulejo para oírlo a 1.0x u 0.8x, o repítelo 3 veces.", "pronG": "Grupo de sonidos", "vocTitle": "Vocab — {voc} palabras esenciales", "vocSub": "20 categorías × 200 palabras frecuentes (4.000). Toca 🔊 para oír la palabra y el ejemplo a 1.0x u 0.8x. ⭐ guarda para después.", "vocSearch": "Busca en inglés o en tu idioma…", "vocAll": "Todas · {n}", "vocSaved": "⭐ Guardadas · {n}", "vocCount": "{n} palabras", "vocCountOne": "1 palabra", "vocExLabel": "EJEMPLO", "vocEmptySearch": "Ninguna palabra coincide. Prueba otra.", "vocEmptySaved": "Aún no hay palabras guardadas — toca ⭐ en cualquier palabra.", "vocEmptyCat": "Aún no hay palabras en esta categoría.", "metaHint": "{s} SAMPLE · {p} PRO · toca 🔊 para oírlo", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIP", "noteTag": "NOTA", "vibeTag": "VIBE", "listen": "Escuchar 1.0x", "slow": "Lento 0.8x", "survLock": "🔒 Desbloquea con MalPop Pro", "survSavedOn": "Guardado en tu lista ⭐", "survSavedOff": "Quitado de guardados", "survMore": "Ver más · quedan {n}", "starAria": "Guardar", "starAriaOn": "Quitar de guardados", "catAllDesc": "Todas las categorías en una lista — filtra por situación o busca en tu idioma.", "catSavedDesc": "Tus elementos con ⭐ se quedan en este dispositivo (localStorage).", "vibeTitle": "Vibe Slider — {vb} tríos de temperatura", "vibeSub": "Una situación en tres temperaturas: casual → educado → formal. Mueve el deslizador y oye la diferencia.", "vibeSegAria": "Sección Vibe", "vibeSegSlider": "🌡️ Deslizador · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "vibeCount": "{n} situaciones", "vibeCountOne": "1 situación", "vibeEmpty": "Aún no hay situaciones en esta categoría.", "vibeLvCasual": "Nv 1 · Casual", "vibeLvPolite": "Nv 2 · Educado", "vibeLvFormal": "Nv 3 · Formal", "vibeLvCasualSub": "amigos · relajado", "vibeLvPoliteSub": "educado · diario", "vibeLvFormalSub": "formal · negocios", "vibeSliderAria": "Temperatura: casual, educado o formal", "rizzTitle": "💘 Halagos y aperturas — {rz} frases", "rizzSub": "Elogios sanos y frases con chispa en 5 vibraciones: Tierno · Flechazo · Coqueteo · Confesión sincera · Citas y pareja. Cada tarjeta dice cuándo usarla.", "rizzAll": "Todas · {n}", "rizzSaved": "⭐ Guardadas · {n}", "rizzCount": "{n} frases", "rizzCountOne": "1 frase", "rizzTip": "CUÁNDO USARLO", "rizzEmpty": "Aún no hay frases en este vibe.", "vibeLabBtn": "🌡️ Quiz de Vibe Lab", "patTitle": "Patrones clave — {pat} fórmulas", "patSub": "Principiante {patB} · Viaje/Día a día {patT} · Educado/Negocios {patE}. Cambia los huecos y habla — cada patrón trae dos ejemplos listos.", "patPillAll": "Todos · {n}", "patSearch": "Busca patrones o ejemplos…", "patCount": "{n} patrones", "patCountOne": "1 patrón", "patSlotTag": "HUECO", "patNuanceTag": "MATIZ", "patAllDesc": "Los tres niveles en una lista — filtra por nivel o busca en inglés o tu idioma.", "patEmptySearch": "Ningún patrón coincide. Prueba otra palabra.", "survTitle": "Supervivencia viajera — {surv} frases", "survSub": "11 situaciones reales — aeropuerto, inmigración, hotel, restaurante, taxi, café, compras, hospital, emergencia, transporte, teléfono y reservas. Toca 🔊 para escuchar, 🐢 lento, ⭐ para guardar.", "survAll": "Todas · {n}", "survSaved": "⭐ Guardadas · {n}", "survSearch": "Busca en inglés o en tu idioma…", "survClear": "Borrar búsqueda", "survCount": "{n} frases", "survCountOne": "1 frase", "survEmptySearch": "Ninguna frase coincide. Prueba otra palabra.", "survEmptySaved": "Aún no hay frases guardadas — toca ⭐ en cualquier frase.", "survEmptyCat": "Aún no hay frases en esta categoría.", "dialTitle": "US vs UK y regional — {rg} comparaciones", "dialSub": "EE. UU. vs Reino Unido · Australia · el Sur de EE. UU. · Nueva York · Londres. Mismo significado, otras palabras — y otros sonidos.", "dialAll": "Todas · {n}", "dialMeaning": "Qué significa", "dialEmpty": "Aún no hay comparaciones en esta región.", "dialUs": "EE. UU.", "textbookTitle": "Libro vs inglés real — {tb} tarjetas", "textbookSub": "Lo que enseña el libro… y lo que dicen de verdad los nativos. Solo frases originales.", "textbookTextbook": "Libro", "textbookReal": "Vida real", "quizTitle": "Quiz de supervivencia · 5 niveles", "quizSub": "Cinco niveles, ocho preguntas cada uno: Vocabulario → Café y compras → Viaje y hoteles → US vs UK → Libro vs Real. Resultado inmediato y tarjeta para compartir.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulario", "quizLv2Name": "Café y compras", "quizLv3Name": "Viaje y hoteles", "quizLv4Name": "US vs UK", "quizLv5Name": "Libro vs Real", "quizLv1Desc": "8 preguntas · ¿qué significa esta palabra?", "quizLv2Desc": "8 preguntas · pedir, pagar y comprar", "quizLv3Desc": "8 preguntas · aeropuertos, hoteles y taxis", "quizLv4Desc": "8 preguntas · ¿qué diría un británico o un australiano?", "quizLv5Desc": "8 preguntas · ¿qué diría de verdad un nativo?", "quizStart": "Empezar", "quizBest": "Mejor {s}/{n}", "quizNoBest": "Sin jugar aún", "quizBack": "Volver a niveles", "quizQof": "{i} / {n}", "quizScore": "Puntos {s}", "quizPromptMeaning": "¿Qué significa?", "quizPromptPhrase": "¿Qué frase usas aquí?", "quizPromptWord": "¿Qué palabra significa “{m}”?", "quizPromptRegional": "¿Cómo diría esto alguien de {r}?", "quizPromptTextbook": "¿Qué diría realmente un nativo?", "quizCorrect": "¡Correcto! 🎉", "quizWrong": "Casi — la respuesta correcta está resaltada.", "quizNext": "Siguiente →", "quizSeeResult": "Ver resultado →", "quizResultTitle": "¡Nivel completado!", "quizResultScore": "{s} / {n} correctas", "quizResultPerfect": "¡Perfecto! Hablas como un local.", "quizResultGreat": "Excelente — tu inglés está mejorando de verdad.", "quizResultGood": "Buen trabajo — repasa las tarjetas SAMPLE e inténtalo otra vez.", "quizResultTry": "Buen comienzo — mira la pestaña y vuelve más fuerte.", "quizShare": "Compartir resultado", "quizShareCopied": "¡Copiado al portapapeles!", "quizPlayAgain": "Jugar otra vez", "quizNextLevel": "Siguiente nivel →", "quizAllLevels": "← Todos los niveles", "quizShareTitle": "MalPop English — Quiz de supervivencia", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Puntuación perfecta", "quizRankGreat": "Casi perfecto", "quizRankGood": "Listo para viajar", "quizRankLow": "Explorador novato", "proTitle": "MalPop Pro", "proSub": "Desbloquea cada palabra, frase, patrón, tarjeta regional, tarjeta libro-vs-real, set de vibe y frase rizz PRO.", "priceMonthly": "Mensual", "priceMonthlySub": "Cancela cuando quieras", "priceYearly": "Anual", "priceYearlySub": "Prueba de 7 días al lanzar · $4.17/mes", "saveBadge": "AHORRA 40%", "priceLifetime": "Lanzamiento vitalicio", "priceLifetimeSub": "Precio de lanzamiento · para siempre", "perMo": "/mes", "perYr": "/año", "once": "una vez", "proCta": "Pro se abre en el lanzamiento en Google Play", "proFine": "Esta vista web está abierta para navegar. Pro se desbloquea con el pago de Google Play cuando se lance la app.", "proNoteGeneric": "Los elementos PRO se desbloquean con MalPop Pro al lanzar. Todo lo marcado SAMPLE es tuyo para explorar ahora.", "qaUnlock": "Vista QA: desbloquear todo en este dispositivo", "qaLock": "Vista QA: bloquear de nuevo", "proUnlockedToast": "Vista Pro activada — todo lo PRO está desbloqueado.", "proLockedToast": "Vista Pro desactivada — límites SAMPLE restaurados.", "soonToast": "Pro se abre al lanzar — disfruta de los SAMPLE por ahora.", "close": "Cerrar", "footTerms": "Términos: vista educativa. Los elementos SAMPLE están abiertos; los PRO se desbloquean con MalPop Pro. Todas las frases son originales, no copiadas de libros, programas ni editoriales.", "footPrivacy": "Política de privacidad", "footContact": "Contacto", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.2", "ttsUnsupported": "La voz no está disponible en este navegador — lee en voz alta la guía de pronunciación.", "loop3": "🔁 3x", "loop3Aria": "Reproducir 3 veces: 1.0x, 0.8x, 1.0x", "loopStopAria": "Detener repetición", "gsearchTitle": "🔍 Buscar todo", "gsearchPh": "Busca en inglés o en tu idioma…", "gsearchHint": "{n} coincidencias en todas las pestañas", "gsearchEmpty": "Sin coincidencias — prueba otra palabra.", "gsearchStart": "Escribe una palabra en inglés o en tu idioma para buscar en todas las pestañas a la vez.", "gsearchGo": "Abrir pestaña", "gsPron": "🔤 Sonidos", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Patrones", "gsSurvival": "🧳 Supervivencia", "gsRegional": "🌍 US vs UK", "gsTextbook": "📚 Libro vs Real", "srcPron": "Sonidos", "srcVocab": "Vocab", "srcSurvival": "Supervivencia", "srcPatterns": "Patrones", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "US vs UK", "srcTextbook": "Libro vs Real", "srcQuiz": "Quiz", "proNoteVocab": "Las palabras PRO ({vocP} de {voc}) se desbloquean con MalPop Pro. {vocS} palabras SAMPLE están abiertas ahora.", "proNoteVibe": "Los sets de vibe PRO ({vbP} de {vb}) se desbloquean con MalPop Pro. {vbS} sets SAMPLE — el primero de cada categoría — están abiertos ahora.", "proNoteRizz": "Las frases Rizz PRO ({rzP} de {rz}) se abren con MalPop Pro. Las {rzS} frases SAMPLE (4 por grupo) ya están abiertas.", "proNotePatterns": "Los patrones PRO ({patP} de {pat}) se desbloquean con MalPop Pro. {patS} patrones SAMPLE están abiertos ahora.", "proNoteSurvival": "Las frases PRO ({survP} de {surv}) se desbloquean con MalPop Pro. {survS} frases SAMPLE — 6 por categoría — están abiertas ahora.", "proNoteRegional": "Las tarjetas regionales PRO ({rgP} de {rg}) se desbloquean con MalPop Pro. {rgS} tarjetas SAMPLE — 6 por región — están abiertas ahora.", "proNoteTextbook": "Las tarjetas libro-vs-real PRO ({tbP} de {tb}) se desbloquean con MalPop Pro. {tbS} tarjetas SAMPLE están abiertas ahora.", "proF8t": "Vocab · Patrones · Supervivencia · Regional · Libro vs Real — cada tarjeta PRO", "proF8s": "Los elementos SAMPLE están abiertos ahora", "emgTitle": "Números de emergencia — toca para llamar", "emg911": "EE. UU. · Policía · Bomberos · Ambulancia", "emg999": "Reino Unido · Emergencias (Policía · Bomberos · Ambulancia)", "emg112": "Europa y Reino Unido · Emergencias", "emgNote": "Toca para llamar desde tu teléfono. Si estás en peligro ahora mismo, llama primero al número local de emergencias.", "ewTitle": "Fondo de pantalla de emergencia de viaje 9:16", "ewSub": "Tamaño de pantalla de bloqueo (1080×1920) con los números de emergencia, tus alergias y la dirección del hotel, guardado como PNG.", "ewPeanut": "Sin cacahuetes", "ewPork": "Sin cerdo", "ewShellfish": "Sin mariscos", "ewMild": "Poco picante", "ewVeg": "Vegetariano", "ewPlacePh": "Hotel o dirección (opcional)", "ewGen": "Crear fondo · guardar PNG", "ewPreviewAlt": "Vista previa del fondo de emergencia", "ewSavedToast": "Fondo de emergencia PNG guardado.", "ewDownload": "Guardar PNG", "ewShare": "Compartir", "ewShareTitle": "Compartir fondo de emergencia de viaje", "pronCount": "{n} sonidos", "pronCountOne": "1 sonido", "questAria": "Curso diario de 3 minutos", "questTitle": "🔥 Curso de 3 minutos de hoy", "questProgress": "{n} / 3 hechas", "questListen": "Escuchar 3 veces", "questSave": "Guardar o repasar 1", "questQuiz": "Completar 1 quiz", "questDoneMsg": "🎉 Malpopi: ¡curso de 3 minutos completado! Nos vemos mañana.", "questStreak": "🔥 Racha de {n} días", "questStreakZero": "🔥 Empieza hoy", "questFreezeTitle": "Congelación semanal de racha — se recarga cada lunes y se usa sola si te saltas un día", "questWeekAria": "Calendario de llamas de esta semana", "questDays": "L,M,X,J,V,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Repaso", "questSrsDue": "Repaso de hoy: {n}", "questNoDue": "Sin repasos pendientes", "srsKicker": "🔁 CUADERNO DE REPASO · 1 · 3 · 7 · 14 DÍAS", "srsTitle": "Nos vemos otra vez", "srsSub": "Las tarjetas que falles o guardes vuelven en el día justo: 1, 3, 7 y 14 días después.", "srsEmptyTitle": "Aún no hay nada para repasar", "srsEmptyBody": "Pulsa ＋ Repaso en cualquier tarjeta o falla una pregunta del quiz — aparecerá aquí sola.", "srsDue": "Repaso de hoy: {n}", "srsTotal": "{n} en tu cuaderno", "srsProgress": "{i} / {n}", "srsShow": "Ver significado", "srsGood": "Lo recordé ✓", "srsForgot": "Aún no ✗", "srsNext": "Próximo repaso: en {n} día(s)", "srsWrongNote": "Sin problema — la veremos otra vez mañana.", "srsDoneTitle": "¡Repaso completo!", "srsDoneBody": "{n} tarjetas repasadas hoy.", "srsClose": "Listo", "srsMore": "Repasar más", "srsLimit": "Hoy ya repasaste {n} tarjetas — con Pro es ilimitado.", "srsAdd": "＋ Repaso", "srsAdded": "✓ Repaso", "srsAddAria": "Añadir al cuaderno de repaso", "srsToast": "Añadida al cuaderno de repaso — primer repaso en 1 día.", "srsAlready": "Ya está en tu cuaderno de repaso.", "srsStep": "Etapa {b}/4 · próximo en {d} días", "srsFront": "Recuerda el significado", "proNoteSrs": "Cuaderno de repaso: hasta 10 repasos al día — con Pro son ilimitados.", "proF9t": "Cuaderno de repaso (1 · 3 · 7 · 14 días) — ilimitado", "proF9s": "10 repasos al día de prueba · ilimitado con Pro", "tqLaunch": "🌡️ Quiz de Vibe Lab", "tqKicker": "🌡️ LAB DE TONO · QUIZ DE TEMPERATURA", "tqTitle": "¿A qué temperatura va?", "tqSub": "Lee la situación y elige el inglés correcto — los fallos van directos a tu cuaderno de repaso.", "tqQTemp": "¿Qué temperatura tiene esta frase?", "tqQPick": "Elige el inglés que va con esta temperatura", "tqSituation": "Situación", "tqCorrect": "¡Correcto!", "tqWrong": "Casi — la respuesta correcta está resaltada.", "tqWhy": "👃 Punto de matiz", "tqCompare": "Las 3 temperaturas", "tqSaveSet": "⭐ Guardar este set", "tqSavedSet": "✓ Guardado en Repaso", "tqNext": "Siguiente →", "tqSeeResult": "Ver resultado", "tqDoneTitle": "¡Vibe Lab completo!", "tqDoneScore": "{s} de {n} correctas", "tqDoneBest": "Mejor de hoy: {n} / 5", "tqPractice": "Practicar 5 más (Pro)", "tqClose": "Listo", "tqDaily": "Hoy: {n} / 5 respondidas · Pro ilimitado", "tqLimitTitle": "Has terminado las 5 preguntas de hoy", "tqLimitBody": "Pro desbloquea rondas ilimitadas en las {vb} situaciones.", "tqWrongAdded": "Añadida a tu cuaderno de repaso.", "tqSayIn": "¿Cómo se dice en {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Guardada en tu cuaderno de repaso.", "proNoteToneQuiz": "Tone Lab: 5 preguntas al día — Pro añade práctica ilimitada en los {vb} sets.", "proF10t": "Tone Lab Quiz — práctica ilimitada", "proF10s": "5 preguntas al día · {vb} situaciones · ilimitado con Pro", "micAria": "Buscar con micrófono", "micStopAria": "Detener micrófono", "micHint": "🎙️ Habla al micrófono", "micListening": "Escuchando… habla ahora", "micUnsupported": "Este navegador no admite búsqueda por voz.", "micDenied": "Se denegó el permiso del micrófono.", "micError": "Error de micrófono: inténtalo de nuevo.", "micNoSpeech": "No te escuché — intenta otra vez.", "micResultToast": "Búsqueda por voz: «{q}»", "handsfreeBtn": "🎧 Escucha manos libres", "handsfreeStop": "Detener manos libres", "handsfreeNow": "Reproduciendo · {i}/{n}", "handsfreeNextAria": "Siguiente", "handsfreeCloseAria": "Cerrar reproductor", "handsfreeDone": "¡Fin de la escucha! Buen trabajo.", "handsfreeEmpty": "No hay frases para reproducir en esta lista.", "handsfreeTrialToast": "Terminaste las 3 frases de prueba — con Pro es ilimitado.", "proNoteMic": "🎙️ La búsqueda por voz es exclusiva de MalPop Pro: reconoce lo que dices en 10 idiomas y lo escribe en el buscador.", "proNoteHandsfree": "🎧 La escucha manos libres es ilimitada con Pro — sin Pro se escuchan 3 frases de prueba y se abre el aviso de Pro.", "klookTitle": "🎟️ Boletos de viaje y tours · Klook", "klookSub": "Trenes al aeropuerto, entradas a atracciones, excursiones de un día y eSIM — reserva en Klook.", "klookBtn": "🎟️ Reserva en Klook ↗", "klookNote": "Enlace de afiliado: podemos ganar una pequeña comisión sin coste adicional para ti.", "vocLoading": "Cargando palabras…", "tabBusiness": "💼 Negocios ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Conectores ({gw})", "bizTitle": "Inglés de negocios — {bz} frases", "bizSub": "Correo, reuniones, agenda, negociación y tratamiento: 5 categorías × 40. 🔊 escuchar, ⭐ guardar, 🔁 repasar.", "bizTipTag": "Cómo usarlo", "proNoteBusiness": "Las frases PRO de negocios ({bzP} de {bz}) se abren con MalPop Pro. Las {bzS} SAMPLE (4 por categoría) ya se ven.", "humTitle": "Humor y doble sentido — {hm}", "humSub": "Lo que se dice y lo que se quiere decir: negativas suaves, subestimación, ironía, bromas, modismos y subtexto, con su clave de lectura.", "humSaid": "Así lo dicen", "humLiteral": "Literal", "humReal": "Lo que de verdad significa", "humNunchi": "Clave para leerlo", "proNoteHumor": "Las entradas PRO ({hmP} de {hm}) se abren con MalPop Pro. Las {hmS} SAMPLE (5 por categoría) ya se ven.", "litTitle": "Literal → natural — {lt} pares", "litSub": "❌ Traducción literal o de libro → ✅ inglés natural, con el motivo en una línea.", "litWrong": "Literal (suena raro)", "litRight": "Inglés natural", "litWhy": "Por qué", "litCount": "{n} pares", "litCountOne": "1 par", "proNoteLiteral": "Los pares PRO ({ltP} de {lt}) se abren con MalPop Pro. Los {ltS} SAMPLE (4 por categoría) ya se ven.", "connTitle": "Conectores, adverbios y muletillas — {gw}", "connSub": "actually, though, however, by the way, kind of, anyway… 315 palabras que unen ideas, con una explicación sencilla y un ejemplo.", "connGuideTitle": "🔗 ¿Qué son los conectores?", "connGuideBody": "Son como el pegamento entre dos frases. Con uno que aprendas, ya suena más natural.", "connEasy": "En simple", "connExample": "Ejemplo", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Las palabras PRO ({gwP} de {gw}) se abren con MalPop Pro. Las {gwS} SAMPLE (3 por categoría) ya se ven.", "gsBusiness": "💼 Negocios", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Inglés natural", "gsConnectors": "🔗 Conectores", "srcBusiness": "Negocios", "srcHumor": "Humor", "srcLiteral": "Inglés natural", "srcConnectors": "Conectores", "tabDrama": "🎬 Series ({dr})", "dramaTitle": "Inglés de series — {dr} frases", "dramaSub": "Sitcom, oficina, romance, conflicto, investigación y reacción: 6 géneros × 100 frases. Inglés hablado 100 % original estilo serie — con consejos de pronunciación, significado y situación.", "dramaSay": "Pronunciación y enlace", "dramaMeaning": "Significado", "dramaSit": "Cuándo se usa", "proNoteDrama": "Las frases PRO de series ({drP} de {dr}) se desbloquean con MalPop Pro. Las {drS} frases SAMPLE (5 por género) ya están disponibles.", "gsDrama": "🎬 Series", "srcDrama": "Series"},
    "vi": {"wpText": "en.malpop.com · v2.2", "langAria": "Ngôn ngữ người học", "searchBtn": "Tìm", "searchAria": "Tìm trong mọi tab", "streakOne": "🔥 Chuỗi 1 ngày", "streakMany": "🔥 Chuỗi {n} ngày", "heroTitle": "Nói tiếng Anh thật,<br>từng chút một.", "heroSub": "âm {pron} · từ vựng {voc} · sắc thái {vb} · rizz {rz} · mẫu câu {pat} · sinh tồn {surv} · US vs UK {rg} · sách vs thực tế {tb} · công sở {bz} · hài hước {hm} · tự nhiên {lt} · từ nối {gw} · Phim Mỹ {dr}", "phonTitle": "Phiên âm dễ", "phonSample": "kiểu “gonna · wanna”", "phonAria": "Phiên âm dễ", "tabPron": "🔤 Âm ({pron})", "tabVocab": "📚 Từ vựng ({voc})", "tabVibe": "🌡️ Sắc thái ({vb})", "tabPatterns": "🧩 Mẫu câu ({pat})", "tabSurvival": "🧳 Sinh tồn ({surv})", "tabRegional": "🌍 US vs UK ({rg})", "tabTextbook": "📚 Sách vs Thực tế ({tb})", "tabQuiz": "🎮 Quiz · 5 cấp", "tabAria": "Chế độ", "pronTitle": "Bảng phát âm & nối âm — {pron} âm", "pronSub": "Cặp âm TH · R/L · V/B · F/P và cách người bản xứ nói thật: gonna, wanna, didja, gimme…", "pronAll": "Tất cả · {n}", "pronIpa": "IPA", "pronSay": "Đọc thế này", "pronTip": "Cách tạo âm", "pronEx": "Câu ví dụ", "pronPick": "Chạm vào ô âm thanh để nghe.", "pronFoot": "Mẹo: đừng cố nói hoàn hảo từng từ — hãy nối các từ lại như người bản xứ. Chạm ô bất kỳ để nghe 1.0x hoặc 0.8x, hoặc lặp 3 lần.", "pronG": "Nhóm âm", "vocTitle": "Từ vựng — {voc} từ thiết yếu", "vocSub": "20 chủ đề × 200 từ thông dụng (4.000 từ). Nhấn 🔊 để nghe từ và nghe câu ví dụ ở 1.0x / 0.8x. ⭐ để lưu xem sau.", "vocSearch": "Tìm bằng tiếng Anh hoặc ngôn ngữ của bạn…", "vocAll": "Tất cả · {n}", "vocSaved": "⭐ Đã lưu · {n}", "vocCount": "{n} từ", "vocCountOne": "1 từ", "vocExLabel": "VÍ DỤ", "vocEmptySearch": "Không có từ nào khớp. Thử từ khác nhé.", "vocEmptySaved": "Chưa lưu từ nào — chạm ⭐ ở bất kỳ từ nào để giữ ở đây.", "vocEmptyCat": "Chủ đề này chưa có từ nào.", "metaHint": "{s} SAMPLE · {p} PRO · chạm 🔊 để nghe", "sample": "SAMPLE", "pro": "PRO", "tipTag": "MẸO", "noteTag": "GHI CHÚ", "vibeTag": "SẮC THÁI", "listen": "Nghe 1.0x", "slow": "Chậm 0.8x", "survLock": "🔒 Mở bằng MalPop Pro", "survSavedOn": "Đã lưu vào danh sách ⭐", "survSavedOff": "Đã bỏ lưu", "survMore": "Xem thêm · còn {n}", "starAria": "Lưu", "starAriaOn": "Bỏ lưu", "catAllDesc": "Mọi chủ đề trong một danh sách — lọc theo tình huống hoặc tìm bằng ngôn ngữ của bạn.", "catSavedDesc": "Mục ⭐ của bạn ở lại thiết bị này (localStorage).", "vibeTitle": "Vibe Slider — {vb} bộ ba sắc thái", "vibeSub": "Một tình huống ở ba nhiệt độ: thân mật → lịch sự → trang trọng. Kéo thanh trượt và nghe khác biệt.", "vibeSegAria": "Mục sắc thái", "vibeSegSlider": "🌡️ Thanh trượt · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "vibeCount": "{n} tình huống", "vibeCountOne": "1 tình huống", "vibeEmpty": "Chủ đề này chưa có tình huống nào.", "vibeLvCasual": "Cấp 1 · Thân mật", "vibeLvPolite": "Cấp 2 · Lịch sự", "vibeLvFormal": "Cấp 3 · Trang trọng", "vibeLvCasualSub": "bạn bè · thoải mái", "vibeLvPoliteSub": "lịch sự · hằng ngày", "vibeLvFormalSub": "trang trọng · công việc", "vibeSliderAria": "Nhiệt độ: thân mật, lịch sự hoặc trang trọng", "rizzTitle": "💘 Lời khen & câu mở chuyện — {rz} câu", "rizzSub": "Lời khen lành mạnh và câu mở đầu lãng mạn theo 5 phong cách: Ngọt ngào · Rung động · Tán tỉnh · Tỏ tình chân thành · Hẹn hò & cặp đôi. Mỗi thẻ cho biết khi nào nên dùng.", "rizzAll": "Tất cả · {n}", "rizzSaved": "⭐ Đã lưu · {n}", "rizzCount": "{n} câu", "rizzCountOne": "1 câu", "rizzTip": "KHI NÀO DÙNG", "rizzEmpty": "Sắc thái này chưa có câu nào.", "vibeLabBtn": "🌡️ Quiz Vibe Lab", "patTitle": "Mẫu câu cốt lõi — {pat} công thức", "patSub": "Sơ cấp {patB} · Du lịch/Hằng ngày {patT} · Lịch sự/Công việc {patE}. Thay chỗ trống và nói — mỗi mẫu câu có 2 ví dụ dùng ngay.", "patPillAll": "Tất cả · {n}", "patSearch": "Tìm mẫu câu hoặc ví dụ…", "patCount": "{n} mẫu câu", "patCountOne": "1 mẫu câu", "patSlotTag": "CHỖ TRỐNG", "patNuanceTag": "SẮC THÁI", "patAllDesc": "Cả ba cấp trong một danh sách — lọc theo cấp hoặc tìm bằng tiếng Anh/ngôn ngữ của bạn.", "patEmptySearch": "Không có mẫu câu nào khớp. Thử từ khác nhé.", "survTitle": "Sinh tồn du lịch — {surv} câu", "survSub": "11 tình huống thật — sân bay, nhập cảnh, khách sạn, nhà hàng, taxi, quán cà phê, mua sắm, bệnh viện, khẩn cấp, giao thông, điện thoại và đặt chỗ. Chạm 🔊 để nghe, 🐢 chậm, ⭐ để lưu.", "survAll": "Tất cả · {n}", "survSaved": "⭐ Đã lưu · {n}", "survSearch": "Tìm bằng tiếng Anh hoặc ngôn ngữ của bạn…", "survClear": "Xóa tìm kiếm", "survCount": "{n} câu", "survCountOne": "1 câu", "survEmptySearch": "Không có câu nào khớp. Thử từ khác nhé.", "survEmptySaved": "Chưa lưu câu nào — chạm ⭐ ở bất kỳ câu nào để giữ ở đây.", "survEmptyCat": "Chủ đề này chưa có câu nào.", "dialTitle": "US vs UK & vùng miền — {rg} so sánh", "dialSub": "Mỹ vs Anh · Úc · miền Nam Mỹ · New York · London. Cùng nghĩa, khác từ — và khác cả âm.", "dialAll": "Tất cả · {n}", "dialMeaning": "Nghĩa là gì", "dialEmpty": "Vùng này chưa có so sánh nào.", "dialUs": "Mỹ", "textbookTitle": "Sách vs tiếng Anh thật — {tb} thẻ", "textbookSub": "Sách dạy thế nào… và người bản xứ thật sự nói gì. Toàn bộ câu đều nguyên bản.", "textbookTextbook": "Sách", "textbookReal": "Thực tế", "quizTitle": "Quiz sinh tồn 5 cấp", "quizSub": "Năm cấp, mỗi cấp 8 câu: Từ vựng → Cà phê & mua sắm → Du lịch & khách sạn → US vs UK → Sách vs thực tế. Phản hồi ngay và thẻ kết quả chia sẻ được.", "quizLvBadge": "CẤP {n}", "quizLv1Name": "Từ vựng", "quizLv2Name": "Cà phê & mua sắm", "quizLv3Name": "Du lịch & khách sạn", "quizLv4Name": "US vs UK", "quizLv5Name": "Sách vs Thực tế", "quizLv1Desc": "8 câu · từ này nghĩa là gì?", "quizLv2Desc": "8 câu · gọi món, thanh toán, mua sắm", "quizLv3Desc": "8 câu · sân bay, khách sạn, taxi", "quizLv4Desc": "8 câu · người Anh/Úc sẽ nói gì?", "quizLv5Desc": "8 câu · người bản xứ thật sự nói gì?", "quizStart": "Bắt đầu", "quizBest": "Tốt nhất {s}/{n}", "quizNoBest": "Chưa chơi", "quizBack": "Về các cấp", "quizQof": "{i} / {n}", "quizScore": "Điểm {s}", "quizPromptMeaning": "Nghĩa là gì?", "quizPromptPhrase": "Tình huống này dùng câu nào?", "quizPromptWord": "Từ nào có nghĩa “{m}”?", "quizPromptRegional": "Người {r} sẽ nói câu này thế nào?", "quizPromptTextbook": "Người bản xứ thật sự sẽ nói gì?", "quizCorrect": "Chính xác! 🎉", "quizWrong": "Chưa đúng — đáp án đúng đã được tô sáng.", "quizNext": "Tiếp →", "quizSeeResult": "Xem kết quả →", "quizResultTitle": "Hoàn thành cấp!", "quizResultScore": "Đúng {s} / {n}", "quizResultPerfect": "Hoàn hảo! Bạn nói như người bản xứ.", "quizResultGreat": "Xuất sắc — tiếng Anh của bạn đang tiến bộ.", "quizResultGood": "Làm tốt — xem lại thẻ SAMPLE và thử lại.", "quizResultTry": "Khởi đầu tốt — xem qua tab rồi quay lại mạnh hơn.", "quizShare": "Chia sẻ kết quả", "quizShareCopied": "Đã sao chép!", "quizPlayAgain": "Chơi lại", "quizNextLevel": "Cấp tiếp theo →", "quizAllLevels": "← Tất cả cấp", "quizShareTitle": "MalPop English — Quiz sinh tồn", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Điểm tuyệt đối", "quizRankGreat": "Gần hoàn hảo", "quizRankGood": "Sẵn sàng du lịch", "quizRankLow": "Nhà thám hiểm tập sự", "proTitle": "MalPop Pro", "proSub": "Mở khóa mọi từ, câu, mẫu câu, thẻ vùng miền, thẻ sách-vs-thực tế, bộ sắc thái và câu rizz PRO.", "priceMonthly": "Hàng tháng", "priceMonthlySub": "Hủy bất cứ lúc nào", "priceYearly": "Hàng năm", "priceYearlySub": "Dùng thử 7 ngày khi ra mắt · $4.17/tháng", "saveBadge": "TIẾT KIỆM 40%", "priceLifetime": "Trọn đời ra mắt", "priceLifetimeSub": "Giá ra mắt · giữ mãi mãi", "perMo": "/tháng", "perYr": "/năm", "once": "một lần", "proCta": "Pro mở khi ra mắt trên Google Play", "proFine": "Bản xem trước web này mở để xem. Pro mở khóa bằng thanh toán Google Play khi ứng dụng ra mắt.", "proNoteGeneric": "Mục PRO mở khóa với MalPop Pro khi ra mắt. Mọi thứ ghi SAMPLE bạn xem được ngay.", "qaUnlock": "Xem QA: mở khóa tất cả trên thiết bị này", "qaLock": "Xem QA: khóa lại", "proUnlockedToast": "Đã bật xem Pro — mọi mục PRO đã mở.", "proLockedToast": "Đã tắt xem Pro — khôi phục giới hạn SAMPLE.", "soonToast": "Pro mở khi ra mắt — hãy tận hưởng các mục SAMPLE trước nhé.", "close": "Đóng", "footTerms": "Điều khoản: bản xem trước giáo dục. Mục SAMPLE xem tự do; mục PRO mở bằng MalPop Pro. Mọi câu đều là nội dung nguyên bản, không sao chép từ sách giáo khoa, chương trình hay nhà xuất bản.", "footPrivacy": "Chính sách quyền riêng tư", "footContact": "Liên hệ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.2", "ttsUnsupported": "Trình duyệt này không có giọng đọc — hãy đọc to hướng dẫn phát âm nhé.", "loop3": "🔁 3 lần", "loop3Aria": "Phát 3 lần: 1.0x, 0.8x, 1.0x", "loopStopAria": "Dừng lặp", "gsearchTitle": "🔍 Tìm tất cả", "gsearchPh": "Tìm bằng tiếng Anh hoặc ngôn ngữ của bạn…", "gsearchHint": "{n} kết quả trong mọi tab", "gsearchEmpty": "Không có kết quả — thử từ khác nhé.", "gsearchStart": "Nhập một từ bằng tiếng Anh hoặc ngôn ngữ của bạn để tìm trong mọi tab cùng lúc.", "gsearchGo": "Mở tab", "gsPron": "🔤 Âm", "gsVocab": "📚 Từ vựng", "gsVibe": "🌡️ Sắc thái", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Mẫu câu", "gsSurvival": "🧳 Sinh tồn", "gsRegional": "🌍 US vs UK", "gsTextbook": "📚 Sách vs Thực tế", "srcPron": "Âm", "srcVocab": "Từ vựng", "srcSurvival": "Sinh tồn", "srcPatterns": "Mẫu câu", "srcVibe": "Sắc thái", "srcRizz": "Rizz", "srcRegional": "US vs UK", "srcTextbook": "Sách vs Thực tế", "srcQuiz": "Quiz", "proNoteVocab": "Từ PRO ({vocP} / {voc}) mở bằng MalPop Pro. {vocS} từ SAMPLE đang mở.", "proNoteVibe": "Bộ sắc thái PRO ({vbP} / {vb}) mở bằng MalPop Pro. {vbS} bộ SAMPLE — bộ đầu mỗi chủ đề — đang mở.", "proNoteRizz": "Câu Rizz PRO ({rzP}/{rz}) mở bằng MalPop Pro. {rzS} câu SAMPLE (4 câu mỗi nhóm) xem được ngay.", "proNotePatterns": "Mẫu câu PRO ({patP} / {pat}) mở bằng MalPop Pro. {patS} mẫu câu SAMPLE đang mở.", "proNoteSurvival": "Câu PRO ({survP} / {surv}) mở bằng MalPop Pro. {survS} câu SAMPLE — 6 mỗi chủ đề — đang mở.", "proNoteRegional": "Thẻ vùng miền PRO ({rgP} / {rg}) mở bằng MalPop Pro. {rgS} thẻ SAMPLE — 6 mỗi vùng — đang mở.", "proNoteTextbook": "Thẻ sách-vs-thực tế PRO ({tbP} / {tb}) mở bằng MalPop Pro. {tbS} thẻ SAMPLE đang mở.", "proF8t": "Từ vựng · Mẫu câu · Sinh tồn · Vùng miền · Sách vs Thực tế — mọi thẻ PRO", "proF8s": "Mục SAMPLE đang mở", "emgTitle": "Số khẩn cấp — chạm để gọi", "emg911": "Mỹ · Cảnh sát · Cứu hỏa · Cấp cứu", "emg999": "Anh · Khẩn cấp (Cảnh sát · Cứu hỏa · Cấp cứu)", "emg112": "Châu Âu & Anh · Khẩn cấp", "emgNote": "Chạm để gọi ngay trên điện thoại. Nếu bạn đang gặp nguy hiểm ngay lúc này, hãy gọi số khẩn cấp địa phương trước.", "ewTitle": "Hình nền khẩn cấp du lịch 9:16", "ewSub": "Kích thước màn hình khóa (1080×1920) với số khẩn cấp, dị ứng của bạn và địa chỉ khách sạn — lưu thành PNG.", "ewPeanut": "Không đậu phộng", "ewPork": "Không thịt lợn", "ewShellfish": "Không hải sản có vỏ", "ewMild": "Ít cay", "ewVeg": "Ăn chay", "ewPlacePh": "Khách sạn hoặc địa chỉ (tùy chọn)", "ewGen": "Tạo hình nền · lưu PNG", "ewPreviewAlt": "Xem trước hình nền khẩn cấp", "ewSavedToast": "Đã lưu PNG hình nền khẩn cấp.", "ewDownload": "Lưu PNG", "ewShare": "Chia sẻ", "ewShareTitle": "Chia sẻ hình nền khẩn cấp du lịch", "pronCount": "{n} âm", "pronCountOne": "1 âm", "questAria": "Khóa học 3 phút hằng ngày", "questTitle": "🔥 Khóa 3 phút hôm nay", "questProgress": "{n} / 3 xong", "questListen": "Nghe 3 lần", "questSave": "Lưu hoặc ôn 1 lần", "questQuiz": "Xong 1 bài quiz", "questDoneMsg": "🎉 Malpopi: khóa 3 phút hôm nay hoàn thành! Hẹn gặp lại ngày mai.", "questStreak": "🔥 Chuỗi {n} ngày", "questStreakZero": "🔥 Bắt đầu hôm nay", "questFreezeTitle": "Đóng băng chuỗi hằng tuần — nạp lại mỗi thứ Hai, tự dùng khi bạn nghỉ một ngày", "questWeekAria": "Lịch ngọn lửa tuần này", "questDays": "T2,T3,T4,T5,T6,T7,CN", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Ôn tập", "questSrsDue": "Ôn hôm nay: {n}", "questNoDue": "Không có bài ôn", "srsKicker": "🔁 SỔ ÔN TẬP · 1 · 3 · 7 · 14 NGÀY", "srsTitle": "Gặp lại nhau nhé", "srsSub": "Thẻ bạn làm sai hoặc lưu sẽ quay lại đúng ngày — 1, 3, 7 và 14 ngày sau.", "srsEmptyTitle": "Chưa có gì để ôn", "srsEmptyBody": "Nhấn ＋ Ôn tập trên bất kỳ thẻ nào, hoặc sai một câu quiz — thẻ sẽ tự vào đây.", "srsDue": "Ôn hôm nay: {n}", "srsTotal": "{n} thẻ trong sổ", "srsProgress": "{i} / {n}", "srsShow": "Xem nghĩa", "srsGood": "Nhớ rồi ✓", "srsForgot": "Chưa nhớ ✗", "srsNext": "Lần ôn tới: sau {n} ngày", "srsWrongNote": "Không sao — mai gặp lại nhé.", "srsDoneTitle": "Ôn tập xong!", "srsDoneBody": "Hôm nay ôn {n} thẻ.", "srsClose": "Xong", "srsMore": "Ôn thêm", "srsLimit": "Hôm nay bạn đã ôn {n} thẻ — Pro thì không giới hạn.", "srsAdd": "＋ Ôn tập", "srsAdded": "✓ Ôn tập", "srsAddAria": "Thêm vào Sổ ôn tập", "srsToast": "Đã vào Sổ ôn tập — lần ôn đầu sau 1 ngày.", "srsAlready": "Thẻ này đã có trong Sổ ôn tập.", "srsStep": "Bậc {b}/4 · lần tới sau {d} ngày", "srsFront": "Nhớ lại nghĩa", "proNoteSrs": "Sổ ôn tập: tối đa 10 thẻ mỗi ngày — Pro không giới hạn.", "proF9t": "Sổ ôn tập (1 · 3 · 7 · 14 ngày) — không giới hạn", "proF9s": "10 thẻ ôn mỗi ngày để thử · không giới hạn với Pro", "tqLaunch": "🌡️ Quiz Vibe Lab", "tqKicker": "🌡️ LAB GIỌNG · QUIZ NHIỆT ĐỘ", "tqTitle": "Câu này ở mức nào?", "tqSub": "Đọc tình huống, chọn câu tiếng Anh đúng — câu sai tự vào Sổ ôn tập.", "tqQTemp": "Câu này có nhiệt độ nào?", "tqQPick": "Chọn câu tiếng Anh hợp với nhiệt độ này", "tqSituation": "Tình huống", "tqCorrect": "Chính xác!", "tqWrong": "Chưa đúng — đáp án đúng đã được tô sáng.", "tqWhy": "👃 Điểm sắc thái", "tqCompare": "Cả 3 nhiệt độ", "tqSaveSet": "⭐ Lưu bộ này", "tqSavedSet": "✓ Đã lưu vào Ôn tập", "tqNext": "Tiếp →", "tqSeeResult": "Xem kết quả", "tqDoneTitle": "Hoàn thành Vibe Lab!", "tqDoneScore": "Đúng {s} / {n}", "tqDoneBest": "Tốt nhất hôm nay: {n} / 5", "tqPractice": "Luyện thêm 5 câu (Pro)", "tqClose": "Xong", "tqDaily": "Hôm nay: {n} / 5 câu · Pro không giới hạn", "tqLimitTitle": "Bạn đã làm xong 5 câu hôm nay", "tqLimitBody": "Pro mở khóa luyện tập không giới hạn ở cả {vb} tình huống.", "tqWrongAdded": "Đã thêm vào Sổ ôn tập.", "tqSayIn": "Nói bằng {level} thì sao?", "tqProgress": "{i} / {n}", "tqSaveToast": "Đã lưu vào Sổ ôn tập.", "proNoteToneQuiz": "Tone Lab: 5 câu mỗi ngày — Pro thêm luyện tập không giới hạn ở {vb} bộ.", "proF10t": "Quiz Vibe Lab — không giới hạn", "proF10s": "5 câu mỗi ngày · {vb} tình huống · không giới hạn với Pro", "micAria": "Tìm bằng micrô", "micStopAria": "Tắt micrô", "micHint": "🎙️ Nói vào micrô", "micListening": "Đang nghe… hãy nói", "micUnsupported": "Trình duyệt này không hỗ trợ tìm kiếm bằng giọng nói.", "micDenied": "Quyền micrô đã bị từ chối.", "micError": "Lỗi micrô — hãy thử lại.", "micNoSpeech": "Không nghe rõ — thử nói lại nhé.", "micResultToast": "Tìm bằng giọng nói: “{q}”", "handsfreeBtn": "🎧 Nghe rảnh tay", "handsfreeStop": "Dừng nghe rảnh tay", "handsfreeNow": "Đang phát · {i}/{n}", "handsfreeNextAria": "Câu tiếp theo", "handsfreeCloseAria": "Đóng trình phát", "handsfreeDone": "Hết chuỗi nghe rồi! Giỏi lắm.", "handsfreeEmpty": "Danh sách này không có câu nào để nghe.", "handsfreeTrialToast": "Đã hết 3 câu dùng thử — Pro nghe không giới hạn.", "proNoteMic": "🎙️ Tìm kiếm bằng giọng nói chỉ có ở MalPop Pro — nhận dạng giọng nói 10 ngôn ngữ và điền ngay vào ô tìm kiếm.", "proNoteHandsfree": "🎧 Nghe rảnh tay không giới hạn với Pro — bản thường nghe thử 3 câu rồi mở thông báo Pro.", "klookTitle": "🎟️ Vé du lịch & tour · Klook", "klookSub": "Tàu sân bay, vé tham quan, tour trong ngày và eSIM — đặt trước trên Klook.", "klookBtn": "🎟️ Đặt trên Klook ↗", "klookNote": "Liên kết tiếp thị: chúng tôi có thể nhận hoa hồng nhỏ mà bạn không phải trả thêm.", "vocLoading": "Đang tải từ…", "tabBusiness": "💼 Công sở ({bz})", "tabHumor": "😂 Hài hước ({hm})", "tabLiteral": "🔄 Dịch thô→Tự nhiên ({lt})", "tabConnectors": "🔗 Từ nối ({gw})", "bizTitle": "Tiếng Anh công sở — {bz} câu", "bizSub": "Email, họp, lịch, đàm phán, xưng hô: 5 nhóm × 40. 🔊 nghe, ⭐ lưu, 🔁 ôn tập.", "bizTipTag": "Cách dùng", "proNoteBusiness": "Câu PRO ({bzP}/{bz}) mở khóa với MalPop Pro. {bzS} câu SAMPLE (4 mỗi nhóm) xem ngay.", "humTitle": "Hài hước & ý ngầm — {hm}", "humSub": "Nói một đằng, nghĩa một nẻo: từ chối khéo, nói giảm, mỉa mai, đùa, thành ngữ và ý ngầm, kèm mẹo đọc tình huống.", "humSaid": "Họ nói thế này", "humLiteral": "Nghĩa đen", "humReal": "Ý thật", "humNunchi": "Mẹo đọc tình huống", "proNoteHumor": "Mục PRO ({hmP}/{hm}) mở khóa với MalPop Pro. {hmS} mục SAMPLE (5 mỗi nhóm) xem ngay.", "litTitle": "Dịch thô → tự nhiên — {lt} cặp", "litSub": "❌ Dịch thô, Konglish, kiểu sách giáo khoa → ✅ tiếng Anh tự nhiên, kèm lý do ngắn.", "litWrong": "Dịch thô (nghe gượng)", "litRight": "Tiếng Anh tự nhiên", "litWhy": "Vì sao", "litCount": "{n} cặp", "litCountOne": "1 cặp", "proNoteLiteral": "Cặp PRO ({ltP}/{lt}) mở khóa với MalPop Pro. {ltS} cặp SAMPLE (4 mỗi nhóm) xem ngay.", "connTitle": "Từ nối, liên từ, trạng từ — {gw} gói", "connSub": "actually, though, however, by the way, kind of, anyway… 315 từ nối câu, kèm lời giải thích dễ hiểu và ví dụ.", "connGuideTitle": "🔗 Từ nối là gì?", "connGuideBody": "Chúng như keo dính hai câu lại. Biết một từ thôi là câu nói đã tự nhiên hơn nhiều.", "connEasy": "Nghĩa dễ hiểu", "connExample": "Ví dụ", "gwCount": "{n} mục", "gwCountOne": "1 mục", "proNoteConnectors": "Từ PRO ({gwP}/{gw}) mở khóa với MalPop Pro. {gwS} từ SAMPLE (3 mỗi nhóm) xem ngay.", "gsBusiness": "💼 Công sở", "gsHumor": "😂 Hài hước", "gsLiteral": "🔄 Tiếng Anh tự nhiên", "gsConnectors": "🔗 Từ nối", "srcBusiness": "Công sở", "srcHumor": "Hài hước", "srcLiteral": "Tiếng Anh tự nhiên", "srcConnectors": "Từ nối", "tabDrama": "🎬 Phim Mỹ ({dr})", "dramaTitle": "Tiếng Anh phim Mỹ — {dr} câu", "dramaSub": "Sitcom · công sở · tình yêu · xung đột · điều tra · phản ứng: 6 thể loại × 100 câu. Lối nói 100% nguyên bản kiểu phim Mỹ — kèm mẹo nối âm, phát âm, nghĩa và ngữ cảnh.", "dramaSay": "Mẹo nối âm · phát âm", "dramaMeaning": "Nghĩa", "dramaSit": "Khi nào dùng", "proNoteDrama": "Câu phim Mỹ PRO ({drP}/{dr}) mở khóa với MalPop Pro. {drS} câu SAMPLE (5 câu mỗi thể loại) xem được ngay.", "gsDrama": "🎬 Phim Mỹ", "srcDrama": "Phim Mỹ"},
    "th": {"wpText": "en.malpop.com · v2.2", "langAria": "ภาษาของผู้เรียน", "searchBtn": "ค้นหา", "searchAria": "ค้นหาทุกแท็บ", "streakOne": "🔥 ต่อเนื่อง 1 วัน", "streakMany": "🔥 ต่อเนื่อง {n} วัน", "heroTitle": "พูดภาษาอังกฤษจริง<br>ทีละคำแบบป๊อป", "heroSub": "เสียง {pron} · คำศัพท์ {voc} · โทน {vb} · ริซ {rz} · แพตเทิร์น {pat} · เอาตัวรอด {surv} · US vs UK {rg} · ตำรา vs จริง {tb} · ธุรกิจ {bz} · อารมณ์ขัน {hm} · ธรรมชาติ {lt} · คำเชื่อม {gw} · ซีรีส์ {dr}", "phonTitle": "ออกเสียงแบบง่าย", "phonSample": "แบบ “gonna · wanna”", "phonAria": "ออกเสียงแบบง่าย", "tabPron": "🔤 เสียง ({pron})", "tabVocab": "📚 คำศัพท์ ({voc})", "tabVibe": "🌡️ โทน ({vb})", "tabPatterns": "🧩 แพตเทิร์น ({pat})", "tabSurvival": "🧳 เอาตัวรอด ({surv})", "tabRegional": "🌍 US vs UK ({rg})", "tabTextbook": "📚 ตำรา vs จริง ({tb})", "tabQuiz": "🎮 ควิซ · 5 ระดับ", "tabAria": "โหมด", "pronTitle": "ชีต Pronúncia & เสียงเชื่อมคำ — {pron} เสียง", "pronSub": "คู่เสียง TH · R/L · V/B · F/P และวิธีพูดของเจ้าของภาษาจริง: gonna, wanna, didja, gimme…", "pronAll": "ทั้งหมด · {n}", "pronIpa": "IPA", "pronSay": "ออกเสียงแบบนี้", "pronTip": "วิธีออกเสียง", "pronEx": "ประโยคตัวอย่าง", "pronPick": "แตะช่องเสียงเพื่อฟัง", "pronFoot": "เคล็ดลับ: ไม่ต้องออกเสียงทุกคำให้สมบูรณ์แบบ — เชื่อมคำเหมือนเจ้าของภาษา แตะช่องใดก็ได้เพื่อฟังที่ 1.0x หรือ 0.8x หรือเล่นซ้ำ 3 รอบ", "pronG": "กลุ่มเสียง", "vocTitle": "คำศัพท์ — {voc} คำจำเป็น", "vocSub": "20 หมวด × 200 คำที่ใช้บ่อย (4,000 คำ) กด 🔊 เพื่อฟังคำและฟังประโยคตัวอย่างที่ 1.0x/0.8x ⭐ เก็บไว้อ่านทีหลัง", "vocSearch": "ค้นหาภาษาอังกฤษหรือภาษาของคุณ…", "vocAll": "ทั้งหมด · {n}", "vocSaved": "⭐ บันทึกแล้ว · {n}", "vocCount": "{n} คำ", "vocCountOne": "1 คำ", "vocExLabel": "ตัวอย่าง", "vocEmptySearch": "ไม่พบคำที่ค้นหา ลองคำอื่นดู", "vocEmptySaved": "ยังไม่มีคำที่บันทึก — แตะ ⭐ ที่คำใดก็ได้", "vocEmptyCat": "หมวดนี้ยังไม่มีคำ", "metaHint": "{s} SAMPLE · {p} PRO · แตะ 🔊 เพื่อฟัง", "sample": "SAMPLE", "pro": "PRO", "tipTag": "เคล็ดลับ", "noteTag": "หมายเหตุ", "vibeTag": "โทน", "listen": "ฟัง 1.0x", "slow": "ช้า 0.8x", "survLock": "🔒 ปลดล็อกด้วย MalPop Pro", "survSavedOn": "บันทึกในรายการแล้ว ⭐", "survSavedOff": "ยกเลิกการบันทึก", "survMore": "ดูเพิ่ม · เหลือ {n}", "starAria": "บันทึก", "starAriaOn": "ยกเลิกบันทึก", "catAllDesc": "ทุกหมวดในรายการเดียว — กรองตามสถานการณ์หรือค้นหาภาษาของคุณ", "catSavedDesc": "รายการ ⭐ ของคุณเก็บอยู่ในอุปกรณ์นี้ (localStorage)", "vibeTitle": "Vibe Slider — {vb} ชุดระดับความสุภาพ", "vibeSub": "สถานการณ์เดียวใน 3 ระดับ: สบายๆ → สุภาพ → เป็นทางการ เลื่อนแถบแล้วฟังความต่าง", "vibeSegAria": "ส่วนโทน", "vibeSegSlider": "🌡️ สไลเดอร์ · {vb}", "vibeSegRizz": "💘 ริซ · {rz}", "vibeCount": "{n} สถานการณ์", "vibeCountOne": "1 สถานการณ์", "vibeEmpty": "หมวดนี้ยังไม่มีสถานการณ์", "vibeLvCasual": "Lv 1 · สบายๆ", "vibeLvPolite": "Lv 2 · สุภาพ", "vibeLvFormal": "Lv 3 · เป็นทางการ", "vibeLvCasualSub": "เพื่อน · ผ่อนคลาย", "vibeLvPoliteSub": "สุภาพ · ทั่วไป", "vibeLvFormalSub": "ทางการ · ธุรกิจ", "vibeSliderAria": "ระดับ: สบายๆ สุภาพ หรือเป็นทางการ", "rizzTitle": "💘 คำชม & ประโยคเปิด — {rz} ประโยค", "rizzSub": "คำชมน่ารักและคำเปิดประตูหัวใจใน 5 สไตล์: น่ารัก · เขินๆ ใจเต้น · จีบเล่น · สารภาพจากใจ · เดตและคู่รัก การ์ดทุกใบบอกว่าเมื่อไหร่ควรใช้", "rizzAll": "ทั้งหมด · {n}", "rizzSaved": "⭐ บันทึกแล้ว · {n}", "rizzCount": "{n} ประโยค", "rizzCountOne": "1 ประโยค", "rizzTip": "ใช้เมื่อไหร่", "rizzEmpty": "โทนนี้ยังไม่มีประโยค", "vibeLabBtn": "🌡️ ควิซ Vibe Lab", "patTitle": "แพตเทิร์นหลัก — {pat} สูตร", "patSub": "เริ่มต้น {patB} · ท่องเที่ยว/ประจำวัน {patT} · สุภาพ/ธุรกิจ {patE} เปลี่ยนช่องว่างแล้วพูดได้เลย — ทุกแพตเทิร์นมีตัวอย่าง 2 ประโยค", "patPillAll": "ทั้งหมด · {n}", "patSearch": "ค้นหาแพตเทิร์นหรือตัวอย่าง…", "patCount": "{n} แพตเทิร์น", "patCountOne": "1 แพตเทิร์น", "patSlotTag": "ช่องว่าง", "patNuanceTag": "ความหมายแฝง", "patAllDesc": "ทั้ง 3 ระดับในรายการเดียว — กรองตามระดับหรือค้นหาภาษาอังกฤษ/ภาษาของคุณ", "patEmptySearch": "ไม่พบแพตเทิร์นที่ค้นหา ลองคำอื่นดู", "survTitle": "ท่องเที่ยวเอาตัวรอด — {surv} ประโยค", "survSub": "11 สถานการณ์จริง — สนามบิน ตรวจคนเข้าเมือง โรงแรม ร้านอาหาร แท็กซี่ คาเฟ่ ช้อปปิ้ง โรงพยาบาล เหตุฉุกเฉิน การเดินทาง โทรศัพท์และการจอง แตะ 🔊 ฟัง, 🐢 ช้า, ⭐ บันทึก", "survAll": "ทั้งหมด · {n}", "survSaved": "⭐ บันทึกแล้ว · {n}", "survSearch": "ค้นหาภาษาอังกฤษหรือภาษาของคุณ…", "survClear": "ล้างการค้นหา", "survCount": "{n} ประโยค", "survCountOne": "1 ประโยค", "survEmptySearch": "ไม่พบประโยคที่ค้นหา ลองคำอื่นดู", "survEmptySaved": "ยังไม่มีประโยคที่บันทึก — แตะ ⭐ ที่ประโยคใดก็ได้", "survEmptyCat": "หมวดนี้ยังไม่มีประโยค", "dialTitle": "US vs UK & ภูมิภาค — {rg} การเปรียบเทียบ", "dialSub": "สหรัฐฯ vs อังกฤษ · ออสเตรเลีย · ภาคใต้สหรัฐฯ · นิวยอร์ก · ลอนดอน ความหมายเดียวกัน แต่คำและเสียงต่างกัน", "dialAll": "ทั้งหมด · {n}", "dialMeaning": "ความหมาย", "dialEmpty": "ภูมิภาคนี้ยังไม่มีการเปรียบเทียบ", "dialUs": "สหรัฐฯ", "textbookTitle": "ตำรา vs ภาษาอังกฤษจริง — {tb} การ์ด", "textbookSub": "สิ่งที่ตำราสอน… และสิ่งที่เจ้าของภาษาพูดจริง ทุกประโยคเป็นต้นฉบับ", "textbookTextbook": "ตำรา", "textbookReal": "ชีวิตจริง", "quizTitle": "ควิซเอาตัวรอด 5 ระดับ", "quizSub": "ห้าระดับ ระดับละ 8 ข้อ: คำศัพท์ → คาเฟ่และช้อปปิ้ง → ท่องเที่ยวและโรงแรม → US vs UK → ตำรา vs จริง ป้อนกลับทันทีและการ์ดผลลัพธ์ที่แชร์ได้", "quizLvBadge": "LV {n}", "quizLv1Name": "คำศัพท์", "quizLv2Name": "คาเฟ่ & ช้อปปิ้ง", "quizLv3Name": "ท่องเที่ยว & โรงแรม", "quizLv4Name": "US vs UK", "quizLv5Name": "ตำรา vs จริง", "quizLv1Desc": "8 ข้อ · คำนี้แปลว่าอะไร?", "quizLv2Desc": "8 ข้อ · สั่ง จ่าย ช้อปปิ้ง", "quizLv3Desc": "8 ข้อ · สนามบิน โรงแรม แท็กซี่", "quizLv4Desc": "8 ข้อ · คนอังกฤษ/ออสเตรเลียจะพูดว่าอะไร?", "quizLv5Desc": "8 ข้อ · เจ้าของภาษาพูดจริงว่าอะไร?", "quizStart": "เริ่ม", "quizBest": "ดีที่สุด {s}/{n}", "quizNoBest": "ยังไม่ได้เล่น", "quizBack": "กลับไปหน้าระดับ", "quizQof": "{i} / {n}", "quizScore": "คะแนน {s}", "quizPromptMeaning": "แปลว่าอะไร?", "quizPromptPhrase": "สถานการณ์นี้ใช้ประโยคใด?", "quizPromptWord": "คำใดหมายถึง “{m}”?", "quizPromptRegional": "คน{r}จะพูดประโยคนี้ว่าอะไร?", "quizPromptTextbook": "เจ้าของภาษาจะพูดจริงว่าอะไร?", "quizCorrect": "ถูกต้อง! 🎉", "quizWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว", "quizNext": "ถัดไป →", "quizSeeResult": "ดูผลลัพธ์ →", "quizResultTitle": "ผ่านระดับแล้ว!", "quizResultScore": "ถูก {s} / {n}", "quizResultPerfect": "สมบูรณ์แบบ! พูดเหมือนคนท้องถิ่น", "quizResultGreat": "ยอดเยี่ยม — ภาษาอังกฤษของคุณกำลังดีขึ้นจริงๆ", "quizResultGood": "ทำได้ดี — ทบทวนการ์ด SAMPLE แล้วลองอีกครั้ง", "quizResultTry": "เริ่มต้นได้ดี — ดูแท็บอื่นแล้วกลับมาแข็งแกร่งขึ้น", "quizShare": "แชร์ผลลัพธ์", "quizShareCopied": "คัดลอกแล้ว!", "quizPlayAgain": "เล่นอีกครั้ง", "quizNextLevel": "ระดับถัดไป →", "quizAllLevels": "← ทุกระดับ", "quizShareTitle": "MalPop English — ควิซเอาตัวรอด", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "คะแนนเต็ม", "quizRankGreat": "เกือบสมบูรณ์แบบ", "quizRankGood": "พร้อมเที่ยว", "quizRankLow": "นักสำรวจมือใหม่", "proTitle": "MalPop Pro", "proSub": "ปลดล็อกทุกคำ ประโยค แพตเทิร์น การ์ดภูมิภาค การ์ดตำรา-vs-จริง ชุดโทน และประโยคริซแบบ PRO", "priceMonthly": "รายเดือน", "priceMonthlySub": "ยกเลิกได้ทุกเมื่อ", "priceYearly": "รายปี", "priceYearlySub": "ทดลอง 7 วันตอนเปิดตัว · $4.17/เดือน", "saveBadge": "ประหยัด 40%", "priceLifetime": "ตลอดชีพตอนเปิดตัว", "priceLifetimeSub": "ราคาเปิดตัว · เก็บไว้ตลอด", "perMo": "/เดือน", "perYr": "/ปี", "once": "ครั้งเดียว", "proCta": "Pro จะเปิดตอนเปิดตัวบน Google Play", "proFine": "หน้าเว็บตัวอย่างนี้เปิดให้ชม Pro จะปลดล็อกด้วยการชำระเงิน Google Play เมื่อแอปเปิดตัว", "proNoteGeneric": "รายการ PRO จะปลดล็อกด้วย MalPop Pro ตอนเปิดตัว ทุกอย่างที่ติด SAMPLE ดูได้เลยตอนนี้", "qaUnlock": "ดูตัวอย่าง QA: ปลดล็อกทั้งหมดในอุปกรณ์นี้", "qaLock": "ดูตัวอย่าง QA: ล็อกอีกครั้ง", "proUnlockedToast": "เปิดดูตัวอย่าง Pro แล้ว — ทุกอย่าง PRO ปลดล็อก", "proLockedToast": "ปิดดูตัวอย่าง Pro — กลับสู่ขีดจำกัด SAMPLE", "soonToast": "Pro จะเปิดตอนเปิดตัว — สนุกกับรายการ SAMPLE ไปก่อนนะ", "close": "ปิด", "footTerms": "เงื่อนไข: ตัวอย่างเพื่อการศึกษา รายการ SAMPLE เปิดให้ดู; PRO ปลดล็อกด้วย MalPop Pro ทุกประโยคเป็นเนื้อหาต้นฉบับ ไม่คัดลอกจากตำรา รายการ หรือสำนักพิมพ์ใด", "footPrivacy": "นโยบายความเป็นส่วนตัว", "footContact": "ติดต่อ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.2", "ttsUnsupported": "เบราว์เซอร์นี้ไม่รองรับเสียง — อ่านคู่มือออกเสียงออกเสียงดูนะ", "loop3": "🔁 3 รอบ", "loop3Aria": "เล่น 3 ครั้ง: 1.0x, 0.8x, 1.0x", "loopStopAria": "หยุดเล่นซ้ำ", "gsearchTitle": "🔍 ค้นหาทั้งหมด", "gsearchPh": "ค้นหาภาษาอังกฤษหรือภาษาของคุณ…", "gsearchHint": "ตรงกัน {n} รายการในทุกแท็บ", "gsearchEmpty": "ไม่พบรายการ — ลองคำอื่นดู", "gsearchStart": "พิมพ์คำในภาษาอังกฤษหรือภาษาของคุณเพื่อค้นหาทุกแท็บพร้อมกัน", "gsearchGo": "เปิดแท็บ", "gsPron": "🔤 เสียง", "gsVocab": "📚 คำศัพท์", "gsVibe": "🌡️ โทน", "gsRizz": "💘 ริซ", "gsPatterns": "🧩 แพตเทิร์น", "gsSurvival": "🧳 เอาตัวรอด", "gsRegional": "🌍 US vs UK", "gsTextbook": "📚 ตำรา vs จริง", "srcPron": "เสียง", "srcVocab": "คำศัพท์", "srcSurvival": "เอาตัวรอด", "srcPatterns": "แพตเทิร์น", "srcVibe": "โทน", "srcRizz": "ริซ", "srcRegional": "US vs UK", "srcTextbook": "ตำรา vs จริง", "srcQuiz": "ควิซ", "proNoteVocab": "คำ PRO ({vocP} จาก {voc}) ปลดล็อกด้วย MalPop Pro คำ SAMPLE {vocS} คำเปิดดูได้เลย", "proNoteVibe": "ชุดโทน PRO ({vbP} จาก {vb}) ปลดล็อกด้วย MalPop Pro ชุด SAMPLE {vbS} ชุด (ชุดแรกของแต่ละหมวด) เปิดดูได้เลย", "proNoteRizz": "วลี Rizz PRO ({rzP} จาก {rz}) ปลดล็อกด้วย MalPop Pro วลี SAMPLE {rzS} (กลุ่มละ 4) ดูได้เลย", "proNotePatterns": "แพตเทิร์น PRO ({patP} จาก {pat}) ปลดล็อกด้วย MalPop Pro แพตเทิร์น SAMPLE {patS} เปิดดูได้เลย", "proNoteSurvival": "ประโยค PRO ({survP} จาก {surv}) ปลดล็อกด้วย MalPop Pro ประโยค SAMPLE {survS} (6 ต่อหมวด) เปิดดูได้เลย", "proNoteRegional": "การ์ดภูมิภาค PRO ({rgP} จาก {rg}) ปลดล็อกด้วย MalPop Pro การ์ด SAMPLE {rgS} (6 ต่อภูมิภาค) เปิดดูได้เลย", "proNoteTextbook": "การ์ดตำรา-vs-จริง PRO ({tbP} จาก {tb}) ปลดล็อกด้วย MalPop Pro การ์ด SAMPLE {tbS} เปิดดูได้เลย", "proF8t": "คำศัพท์ · แพตเทิร์น · เอาตัวรอด · ภูมิภาค · ตำรา vs จริง — ทุกการ์ด PRO", "proF8s": "รายการ SAMPLE เปิดดูได้เลย", "emgTitle": "หมายเลขฉุกเฉิน — แตะเพื่อโทร", "emg911": "สหรัฐฯ · ตำรวจ · ดับเพลิง · รถพยาบาล", "emg999": "สหราชอาณาจักร · เหตุฉุกเฉิน (ตำรวจ · ดับเพลิง · รถพยาบาล)", "emg112": "ยุโรปและสหราชอาณาจักร · เหตุฉุกเฉิน", "emgNote": "แตะเพื่อโทรออกจากมือถือทันที หากคุณกำลังตกอยู่ในอันตราย ให้โทรหมายเลขฉุกเฉินในพื้นที่ก่อน", "ewTitle": "วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว 9:16", "ewSub": "ขนาดหน้าจอล็อก (1080×1920) มีหมายเลขฉุกเฉิน ข้อมูลแพ้อาหาร และที่อยู่โรงแรม บันทึกเป็น PNG", "ewPeanut": "ไม่ใส่ถั่วลิสง", "ewPork": "ไม่ใส่หมู", "ewShellfish": "ไม่ใส่อาหารทะเลมีเปลือก", "ewMild": "ไม่เผ็ด", "ewVeg": "มังสวิรัติ", "ewPlacePh": "โรงแรมหรือที่อยู่ (ไม่บังคับ)", "ewGen": "สร้างวอลเปเปอร์ · บันทึก PNG", "ewPreviewAlt": "ตัวอย่างวอลเปเปอร์ฉุกเฉิน", "ewSavedToast": "บันทึก PNG วอลเปเปอร์ฉุกเฉินแล้ว", "ewDownload": "บันทึก PNG", "ewShare": "แชร์", "ewShareTitle": "แชร์วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว", "pronCount": "{n} เสียง", "pronCountOne": "1 เสียง", "questAria": "คอร์สวันละ 3 นาที", "questTitle": "🔥 คอร์ส 3 นาทีวันนี้", "questProgress": "{n} / 3 เสร็จแล้ว", "questListen": "ฟัง 3 ครั้ง", "questSave": "บุ๊กมาร์กหรือทบทวน 1", "questQuiz": "ทำควิซ 1 ชุด", "questDoneMsg": "🎉 มาลป็อปปี้: คอร์ส 3 นาทีของวันนี้เสร็จแล้ว! เจอกันพรุ่งนี้", "questStreak": "🔥 ต่อเนื่อง {n} วัน", "questStreakZero": "🔥 เริ่มวันนี้", "questFreezeTitle": "ตั๋วแช่แข็งสตรีคสัปดาห์ละ 1 ครั้ง — เติมทุกวันจันทร์ และใช้ให้เองเมื่อขาด 1 วัน", "questWeekAria": "ปฏิทินเปลวไฟสัปดาห์นี้", "questDays": "จ,อ,พ,พฤ,ศ,ส,อา", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 ทบทวน", "questSrsDue": "ทบทวนวันนี้: {n}", "questNoDue": "ไม่มีทบทวนวันนี้", "srsKicker": "🔁 สมุดทบทวน · 1 · 3 · 7 · 14 วัน", "srsTitle": "เจอกันอีกครั้ง", "srsSub": "การ์ดที่ตอบผิดหรือบันทึกไว้จะกลับมาอีกครั้งในวันที่ مناسب — 1, 3, 7 และ 14 วันถัดไป", "srsEmptyTitle": "ยังไม่มีอะไรต้องทบทวน", "srsEmptyBody": "กด ＋ ทบทวนบนการ์ดใดก็ได้ หรือตอบควิซผิด — จะเข้ามาที่นี่อัตโนมัติ", "srsDue": "ทบทวนวันนี้: {n}", "srsTotal": "ในสมุดมี {n} ใบ", "srsProgress": "{i} / {n}", "srsShow": "ดูความหมาย", "srsGood": "จำได้ ✓", "srsForgot": "ยังไม่แน่ใจ ✗", "srsNext": "ทบทวนครั้งต่อไป: อีก {n} วัน", "srsWrongNote": "ไม่เป็นไร — พรุ่งนี้เจอกันอีก", "srsDoneTitle": "ทบทวนครบแล้ว!", "srsDoneBody": "วันนี้ทบทวน {n} ใบ", "srsClose": "เสร็จ", "srsMore": "ทบทวนต่อ", "srsLimit": "วันนี้ทบทวนไปแล้ว {n} ใบ — Pro ไม่จำกัด", "srsAdd": "＋ ทบทวน", "srsAdded": "✓ ทบทวน", "srsAddAria": "เพิ่มในสมุดทบทวน", "srsToast": "เพิ่มในสมุดทบทวนแล้ว — ทบทวนครั้งแรกใน 1 วัน", "srsAlready": "การ์ดนี้อยู่ในสมุดทบทวนแล้ว", "srsStep": "ขั้น {b}/4 · ครั้งต่อไปอีก {d} วัน", "srsFront": "นึกถึงความหมาย", "proNoteSrs": "สมุดทบทวน: ทบทวนได้สูงสุด 10 ใบ/วัน — Pro ไม่จำกัด", "proF9t": "สมุดทบทวน (1 · 3 · 7 · 14 วัน) — ไม่จำกัด", "proF9s": "ทบทวนได้ 10 ใบ/วัน · ไม่จำกัดด้วย Pro", "tqLaunch": "🌡️ ควิซ Vibe Lab", "tqKicker": "🌡️ Vibe Lab · ควิซระดับความสุภาพ", "tqTitle": "ประโยคนี้อยู่ระดับไหน?", "tqSub": "อ่านสถานการณ์แล้วเลือกภาษาอังกฤษให้ถูก — ข้อที่ผิดจะเข้าไปในสมุดทบทวนทันที", "tqQTemp": "ประโยคนี้เป็นระดับไหน?", "tqQPick": "เลือกภาษาอังกฤษที่เข้ากับระดับนี้", "tqSituation": "สถานการณ์", "tqCorrect": "ถูกต้อง!", "tqWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว", "tqWhy": "👃 จุดน้ำเสียง", "tqCompare": "ทั้ง 3 ระดับ", "tqSaveSet": "⭐ บันทึกชุดนี้", "tqSavedSet": "✓ บันทึกในทบทวนแล้ว", "tqNext": "ถัดไป →", "tqSeeResult": "ดูผลลัพธ์", "tqDoneTitle": "จบVibe Lab!", "tqDoneScore": "ถูก {s} จาก {n}", "tqDoneBest": "ดีที่สุดวันนี้: {n} / 5", "tqPractice": "ฝึกอีก 5 ข้อ (Pro)", "tqClose": "เสร็จ", "tqDaily": "วันนี้: {n} / 5 ข้อ · Pro ไม่จำกัด", "tqLimitTitle": "ทำครบ 5 ข้อของวันนี้แล้ว", "tqLimitBody": "Pro ปลดล็อกการฝึกไม่จำกัดในทั้ง {vb} สถานการณ์", "tqWrongAdded": "เพิ่มในสมุดทบทวนแล้ว", "tqSayIn": "พูดแบบ{level}ยังไง?", "tqProgress": "{i} / {n}", "tqSaveToast": "บันทึกในสมุดทบทวนแล้ว", "proNoteToneQuiz": "Tone Lab: วันละ 5 ข้อ — Pro ฝึกได้ไม่จำกัดในทั้ง {vb} ชุด", "proF10t": "ควิซ Vibe Lab — ไม่จำกัด", "proF10s": "วันละ 5 ข้อ · {vb} สถานการณ์ · ไม่จำกัดด้วย Pro", "micAria": "ค้นหาด้วยไมโครโฟน", "micStopAria": "หยุดไมโครโฟน", "micHint": "🎙️ พูดใส่ไมโครโฟนได้เลย", "micListening": "กำลังฟัง… พูดได้เลย", "micUnsupported": "เบราว์เซอร์นี้ไม่รองรับการค้นหาด้วยเสียง", "micDenied": "สิทธิ์ไมโครโฟนถูกปฏิเสธ", "micError": "ไมโครโฟนขัดข้อง — ลองอีกครั้ง", "micNoSpeech": "ฟังไม่ชัด — พูดใหม่อีกครั้ง", "micResultToast": "ค้นหาด้วยเสียง: “{q}”", "handsfreeBtn": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรี", "handsfreeStop": "หยุดโหมดแฮนด์ฟรี", "handsfreeNow": "กำลังเล่น · {i}/{n}", "handsfreeNextAria": "ประโยคถัดไป", "handsfreeCloseAria": "ปิดเครื่องเล่น", "handsfreeDone": "ฟังต่อเนื่องจบแล้ว! เก่งมาก", "handsfreeEmpty": "ไม่มีประโยคให้ฟังในรายการนี้", "handsfreeTrialToast": "ฟังตัวอย่าง 3 ประโยคครบแล้ว — Pro ฟังได้ไม่จำกัด", "proNoteMic": "🎙️ ค้นหาด้วยเสียงไมโครโฟนเป็นของ MalPop Pro — รองรับการรู้จำเสียง 10 ภาษาและเติมคำลงช่องค้นหาให้ทันที", "proNoteHandsfree": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรีไม่จำกัดใน Pro — รุ่น 일반ฟังตัวอย่าง 3 ประโยคแล้วเปิดแจ้งเตือน Pro", "klookTitle": "🎟️ ตั๋วท่องเที่ยวและทัวร์ · Klook", "klookSub": "รถไฟสนามบิน ตั๋วเข้าชม ทัวร์วันเดียว และ eSIM — จองล่วงหน้ากับ Klook", "klookBtn": "🎟️ จองผ่าน Klook ↗", "klookNote": "ลิงก์พันธมิตร: เราอาจได้รับค่าคอมมิชชั่นเล็กน้อยโดยคุณไม่ต้องจ่ายเพิ่ม", "vocLoading": "กำลังโหลดคำศัพท์…", "tabBusiness": "💼 ธุรกิจ ({bz})", "tabHumor": "😂 อารมณ์ขัน ({hm})", "tabLiteral": "🔄 แปลตรง→เป็นธรรมชาติ ({lt})", "tabConnectors": "🔗 คำเชื่อม ({gw})", "bizTitle": "ภาษาอังกฤษเพื่อธุรกิจ — {bz} ประโยค", "bizSub": "อีเมล การประชุม กำหนดการ การเจรจา คำเรียก: 5 หมวด × 40 🔊 ฟัง ⭐ บันทึก 🔁 ทบทวน", "bizTipTag": "วิธีใช้", "proNoteBusiness": "ประโยค PRO ({bzP} จาก {bz}) ปลดล็อกด้วย MalPop Pro · SAMPLE {bzS} ประโยค (หมวดละ 4) ดูได้เลย", "humTitle": "อารมณ์ขันและความหมายแฝง — {hm}", "humSub": "พูดอย่าง หมายอีกอย่าง: ปฏิเสธนุ่มนวล พูดถ่อมตัว ประชด หยอกล้อ สำนวน และความหมายแฝง พร้อมทิปอ่านใจ", "humSaid": "เขาพูดแบบนี้", "humLiteral": "ความหมายตรงตัว", "humReal": "ความหมายจริง", "humNunchi": "ทิปอ่านใจ", "proNoteHumor": "รายการ PRO ({hmP} จาก {hm}) ปลดล็อกด้วย MalPop Pro · SAMPLE {hmS} รายการ (หมวดละ 5) ดูได้เลย", "litTitle": "แปลตรง→ภาษาอังกฤษธรรมชาติ — {lt} คู่", "litSub": "❌ แปลตรงตัว คงก์ลิช แบบตำรา → ✅ ภาษาอังกฤษธรรมชาติที่เจ้าของภาษาพูดจริง พร้อมเหตุผลสั้น ๆ", "litWrong": "แปลตรงตัว (ฟังดูแปลก)", "litRight": "ภาษาอังกฤษธรรมชาติ", "litWhy": "เหตุผล", "litCount": "{n} คู่", "litCountOne": "1 คู่", "proNoteLiteral": "คู่ PRO ({ltP} จาก {lt}) ปลดล็อกด้วย MalPop Pro · SAMPLE {ltS} คู่ (หมวดละ 4) ดูได้เลย", "connTitle": "คำเชื่อม คำสันธาน คำวิเศษณ์ — {gw} แพ็ก", "connSub": "actually, though, however, by the way, kind of, anyway… คำเชื่อม 315 คำ พร้อมคำอธิบายสั้น ๆ ที่มือใหม่เข้าใจได้ทันทีและตัวอย่าง", "connGuideTitle": "🔗 คำเชื่อมคืออะไร?", "connGuideBody": "เปรียบเหมือนกาวที่เชื่อมสองประโยคไว้ด้วยกัน รู้จักแค่คำเดียวก็พูดเป็นธรรมชาติขึ้นมาก", "connEasy": "ความหมายง่าย ๆ", "connExample": "ตัวอย่าง", "gwCount": "{n} คำ", "gwCountOne": "1 คำ", "proNoteConnectors": "คำ PRO ({gwP} จาก {gw}) ปลดล็อกด้วย MalPop Pro · SAMPLE {gwS} คำ (หมวดละ 3) ดูได้เลย", "gsBusiness": "💼 ธุรกิจ", "gsHumor": "😂 อารมณ์ขัน", "gsLiteral": "🔄 ภาษาอังกฤษธรรมชาติ", "gsConnectors": "🔗 คำเชื่อม", "srcBusiness": "ธุรกิจ", "srcHumor": "อารมณ์ขัน", "srcLiteral": "ภาษาอังกฤษธรรมชาติ", "srcConnectors": "คำเชื่อม", "tabDrama": "🎬 ซีรีส์ ({dr})", "dramaTitle": "ภาษาอังกฤษจากซีรีส์ — {dr} ประโยค", "dramaSub": "ซิทคอม · ที่ทำงาน · ความรัก · ความขัดแย้ง · สืบสวน · ปฏิกิริยา 6 แนว × 100 ประโยค ภาษาพูดสไตล์ซีรีส์ 100% ออริจินัล พร้อมทริปการเชื่อมเสียง การออกเสียง ความหมาย และโอกาสใช้", "dramaSay": "ทริปการเชื่อมเสียง · การออกเสียง", "dramaMeaning": "ความหมาย", "dramaSit": "ใช้เมื่อไหร่", "proNoteDrama": "ประโยคซีรีส์ PRO ({drP} จาก {dr}) ปลดล็อกด้วย MalPop Pro ส่วน SAMPLE {drS} ประโยค (แนวละ 5) ดูได้เลยตอนนี้", "gsDrama": "🎬 ซีรีส์", "srcDrama": "ซีรีส์"},
    "fr": {"wpText": "en.malpop.com · v2.2", "langAria": "Langue de l'apprenant", "searchBtn": "Rechercher", "searchAria": "Rechercher dans tous les onglets", "streakOne": "🔥 Série de 1 jour", "streakMany": "🔥 Série de {n} jours", "heroTitle": "Parle un vrai anglais,<br>un pop à la fois.", "heroSub": "sons {pron} · vocab {voc} · vibe {vb} · rizz {rz} · structures {pat} · survie {surv} · US vs UK {rg} · manuel vs réel {tb} · affaires {bz} · humour {hm} · naturel {lt} · mots-liens {gw} · Séries {dr}", "phonTitle": "Phonétique facile", "phonSample": "style « gonna · wanna »", "phonAria": "Phonétique facile", "tabPron": "🔤 Sons ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Structures ({pat})", "tabSurvival": "🧳 Survie ({surv})", "tabRegional": "🌍 US vs UK ({rg})", "tabTextbook": "📚 Manuel vs Réel ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modes", "pronTitle": "Aide-mémoire prononciation & parole liée — {pron} sons", "pronSub": "Paires TH · R/L · V/B · F/P et comment parlent vraiment les natifs : gonna, wanna, didja, gimme…", "pronAll": "Tous · {n}", "pronIpa": "API", "pronSay": "Dis-le ainsi", "pronTip": "Comment faire le son", "pronEx": "Phrases d'exemple", "pronPick": "Touche une tuile de son pour l'entendre.", "pronFoot": "Astuce : n'essaie pas de dire chaque mot parfaitement — lie les mots comme un natif. Touche une tuile pour l'entendre à 1.0x ou 0.8x, ou en boucle 3 fois.", "pronG": "Groupe de sons", "vocTitle": "Vocab — {voc} mots essentiels", "vocSub": "20 catégories × 200 mots fréquents (4 000). Touchez 🔊 pour écouter le mot puis l'exemple à 1.0x ou 0.8x. ⭐ pour enregistrer.", "vocSearch": "Cherche en anglais ou dans ta langue…", "vocAll": "Tous · {n}", "vocSaved": "⭐ Enregistrés · {n}", "vocCount": "{n} mots", "vocCountOne": "1 mot", "vocExLabel": "EXEMPLE", "vocEmptySearch": "Aucun mot ne correspond. Essaie un autre mot.", "vocEmptySaved": "Pas encore de mots enregistrés — touche ⭐ sur n'importe quel mot.", "vocEmptyCat": "Pas encore de mots dans cette catégorie.", "metaHint": "{s} SAMPLE · {p} PRO · touche 🔊 pour entendre", "sample": "SAMPLE", "pro": "PRO", "tipTag": "ASTUCE", "noteTag": "NOTE", "vibeTag": "VIBE", "listen": "Écouter 1.0x", "slow": "Lent 0.8x", "survLock": "🔒 Débloque avec MalPop Pro", "survSavedOn": "Enregistré dans ta liste ⭐", "survSavedOff": "Retiré des enregistrés", "survMore": "Voir plus · {n} restants", "starAria": "Enregistrer", "starAriaOn": "Retirer des enregistrés", "catAllDesc": "Toutes les catégories en une liste — filtre par situation ou cherche dans ta langue.", "catSavedDesc": "Tes éléments ⭐ restent sur cet appareil (localStorage).", "vibeTitle": "Vibe Slider — {vb} trios de température", "vibeSub": "Une situation à trois températures : décontracté → poli → formel. Fais glisser le curseur et écoute la différence.", "vibeSegAria": "Section Vibe", "vibeSegSlider": "🌡️ Curseur · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "vibeCount": "{n} situations", "vibeCountOne": "1 situation", "vibeEmpty": "Pas encore de situations dans cette catégorie.", "vibeLvCasual": "Nv 1 · Décontracté", "vibeLvPolite": "Nv 2 · Poli", "vibeLvFormal": "Nv 3 · Formel", "vibeLvCasualSub": "amis · détendu", "vibeLvPoliteSub": "poli · quotidien", "vibeLvFormalSub": "formel · affaires", "vibeSliderAria": "Température : décontracté, poli ou formel", "rizzTitle": "💘 Compliments & ouvertures — {rz} phrases", "rizzSub": "Compliments sains et phrases qui font battre le cœur en 5 vibes : Mignon · Béguin · Drague légère · Aveu sincère · Rendez-vous et couple. Chaque carte dit quand l'utiliser.", "rizzAll": "Toutes · {n}", "rizzSaved": "⭐ Enregistrées · {n}", "rizzCount": "{n} phrases", "rizzCountOne": "1 phrase", "rizzTip": "QUAND L'UTILISER", "rizzEmpty": "Pas encore de phrases dans cette vibe.", "vibeLabBtn": "🌡️ Quiz Vibe Lab", "patTitle": "Structures clés — {pat} formules", "patSub": "Débutant {patB} · Voyage/Quotidien {patT} · Poli/Affaires {patE}. Change les cases et parle — chaque structure a deux exemples prêts à l'emploi.", "patPillAll": "Toutes · {n}", "patSearch": "Cherche une structure ou un exemple…", "patCount": "{n} structures", "patCountOne": "1 structure", "patSlotTag": "CASE", "patNuanceTag": "NUANCE", "patAllDesc": "Les trois niveaux en une liste — filtre par niveau ou cherche en anglais ou dans ta langue.", "patEmptySearch": "Aucune structure ne correspond. Essaie un autre mot.", "survTitle": "Survie en voyage — {surv} phrases", "survSub": "11 situations réelles — aéroport, douane, hôtel, restaurant, taxi, café, achats, hôpital, urgence, transports, téléphone et réservations. Touche 🔊 pour écouter, 🐢 lent, ⭐ pour garder.", "survAll": "Toutes · {n}", "survSaved": "⭐ Enregistrées · {n}", "survSearch": "Cherche en anglais ou dans ta langue…", "survClear": "Effacer la recherche", "survCount": "{n} phrases", "survCountOne": "1 phrase", "survEmptySearch": "Aucune phrase ne correspond. Essaie un autre mot.", "survEmptySaved": "Pas encore de phrases enregistrées — touche ⭐ sur n'importe quelle phrase.", "survEmptyCat": "Pas encore de phrases dans cette catégorie.", "dialTitle": "US vs UK & régions — {rg} comparaisons", "dialSub": "États-Unis vs Royaume-Uni · Australie · le Sud américain · New York · Londres. Même sens, autres mots — et autres sons.", "dialAll": "Toutes · {n}", "dialMeaning": "Ce que ça veut dire", "dialEmpty": "Pas encore de comparaisons dans cette région.", "dialUs": "États-Unis", "textbookTitle": "Manuel vs anglais réel — {tb} cartes", "textbookSub": "Ce que le manuel enseigne… et ce que disent vraiment les natifs. Uniquement des phrases originales.", "textbookTextbook": "Manuel", "textbookReal": "Vie réelle", "quizTitle": "Quiz de survie · 5 niveaux", "quizSub": "Cinq niveaux, huit questions chacun : Vocabulaire → Café et achats → Voyage et hôtels → US vs UK → Manuel vs Réel. Retour immédiat et carte de résultat à partager.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulaire", "quizLv2Name": "Café et achats", "quizLv3Name": "Voyage et hôtels", "quizLv4Name": "US vs UK", "quizLv5Name": "Manuel vs Réel", "quizLv1Desc": "8 questions · que veut dire ce mot ?", "quizLv2Desc": "8 questions · commander, payer, acheter", "quizLv3Desc": "8 questions · aéroports, hôtels et taxis", "quizLv4Desc": "8 questions · que dirait un Britannique ou un Australien ?", "quizLv5Desc": "8 questions · que dirait vraiment un natif ?", "quizStart": "Commencer", "quizBest": "Meilleur {s}/{n}", "quizNoBest": "Pas encore joué", "quizBack": "Retour aux niveaux", "quizQof": "{i} / {n}", "quizScore": "Score {s}", "quizPromptMeaning": "Qu'est-ce que ça veut dire ?", "quizPromptPhrase": "Quelle phrase utilises-tu ici ?", "quizPromptWord": "Quel mot veut dire « {m} » ?", "quizPromptRegional": "Comment dirait quelqu'un de {r} ?", "quizPromptTextbook": "Que dirait vraiment un natif ?", "quizCorrect": "Correct ! 🎉", "quizWrong": "Presque — la bonne réponse est surlignée.", "quizNext": "Suivant →", "quizSeeResult": "Voir le résultat →", "quizResultTitle": "Niveau terminé !", "quizResultScore": "{s} / {n} correctes", "quizResultPerfect": "Parfait ! Tu parles comme un local.", "quizResultGreat": "Excellent — ton anglais progresse vraiment.", "quizResultGood": "Bien joué — revois les cartes SAMPLE et réessaie.", "quizResultTry": "Bon début — explore l'onglet et reviens plus fort.", "quizShare": "Partager le résultat", "quizShareCopied": "Copié dans le presse-papiers !", "quizPlayAgain": "Rejouer", "quizNextLevel": "Niveau suivant →", "quizAllLevels": "← Tous les niveaux", "quizShareTitle": "MalPop English — Quiz de survie", "quizShareLine": "{lv} {name} : {s}/{n}", "quizRankPerfect": "Score parfait", "quizRankGreat": "Presque parfait", "quizRankGood": "Prêt pour le voyage", "quizRankLow": "Explorateur débutant", "proTitle": "MalPop Pro", "proSub": "Débloque chaque mot, phrase, structure, carte régionale, carte manuel-vs-réel, set de vibe et phrase rizz PRO.", "priceMonthly": "Mensuel", "priceMonthlySub": "Résiliable à tout moment", "priceYearly": "Annuel", "priceYearlySub": "Essai 7 jours au lancement · 4,17 $/mois", "saveBadge": "ÉCONOMISE 40 %", "priceLifetime": "À vie au lancement", "priceLifetimeSub": "Prix de lancement · pour toujours", "perMo": "/mois", "perYr": "/an", "once": "une fois", "proCta": "Pro s'ouvre au lancement sur Google Play", "proFine": "Cet aperçu web est ouvert à la navigation. Pro se débloque avec le paiement Google Play au lancement de l'app.", "proNoteGeneric": "Les éléments PRO se débloquent avec MalPop Pro au lancement. Tout ce qui est marqué SAMPLE est à explorer dès maintenant.", "qaUnlock": "Aperçu QA : tout débloquer sur cet appareil", "qaLock": "Aperçu QA : verrouiller à nouveau", "proUnlockedToast": "Aperçu Pro activé — tous les éléments PRO sont débloqués.", "proLockedToast": "Aperçu Pro désactivé — limites SAMPLE rétablies.", "soonToast": "Pro s'ouvre au lancement — profite des SAMPLE pour l'instant.", "close": "Fermer", "footTerms": "Conditions : aperçu éducatif. Les éléments SAMPLE sont ouverts ; les PRO se débloquent avec MalPop Pro. Toutes les phrases sont originales, non copiées de manuels, d'émissions ou d'éditeurs.", "footPrivacy": "Politique de confidentialité", "footContact": "Contact", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.2", "ttsUnsupported": "La voix n'est pas disponible sur ce navigateur — lis le guide de prononciation à voix haute.", "loop3": "🔁 3x", "loop3Aria": "Lire 3 fois : 1.0x, 0.8x, 1.0x", "loopStopAria": "Arrêter la répétition", "gsearchTitle": "🔍 Chercher partout", "gsearchPh": "Cherche en anglais ou dans ta langue…", "gsearchHint": "{n} résultats dans tous les onglets", "gsearchEmpty": "Aucun résultat — essaie un autre mot.", "gsearchStart": "Tape un mot en anglais ou dans ta langue pour chercher dans tous les onglets d'un coup.", "gsearchGo": "Ouvrir l'onglet", "gsPron": "🔤 Sons", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Structures", "gsSurvival": "🧳 Survie", "gsRegional": "🌍 US vs UK", "gsTextbook": "📚 Manuel vs Réel", "srcPron": "Sons", "srcVocab": "Vocab", "srcSurvival": "Survie", "srcPatterns": "Structures", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "US vs UK", "srcTextbook": "Manuel vs Réel", "srcQuiz": "Quiz", "proNoteVocab": "Les mots PRO ({vocP} sur {voc}) se débloquent avec MalPop Pro. {vocS} mots SAMPLE sont ouverts maintenant.", "proNoteVibe": "Les sets de vibe PRO ({vbP} sur {vb}) se débloquent avec MalPop Pro. {vbS} sets SAMPLE — le premier de chaque catégorie — sont ouverts maintenant.", "proNoteRizz": "Les phrases Rizz PRO ({rzP} sur {rz}) s'ouvrent avec MalPop Pro. Les {rzS} phrases SAMPLE (4 par groupe) sont déjà visibles.", "proNotePatterns": "Les structures PRO ({patP} sur {pat}) se débloquent avec MalPop Pro. {patS} structures SAMPLE sont ouvertes maintenant.", "proNoteSurvival": "Les phrases PRO ({survP} sur {surv}) se débloquent avec MalPop Pro. {survS} phrases SAMPLE — 6 par catégorie — sont ouvertes maintenant.", "proNoteRegional": "Les cartes régionales PRO ({rgP} sur {rg}) se débloquent avec MalPop Pro. {rgS} cartes SAMPLE — 6 par région — sont ouvertes maintenant.", "proNoteTextbook": "Les cartes manuel-vs-réel PRO ({tbP} sur {tb}) se débloquent avec MalPop Pro. {tbS} cartes SAMPLE sont ouvertes maintenant.", "proF8t": "Vocab · Structures · Survie · Régions · Manuel vs Réel — chaque carte PRO", "proF8s": "Les éléments SAMPLE sont ouverts maintenant", "emgTitle": "Numéros d'urgence — touchez pour appeler", "emg911": "États-Unis · Police · Pompiers · Ambulance", "emg999": "Royaume-Uni · Urgences (Police · Pompiers · Ambulance)", "emg112": "Europe et Royaume-Uni · Urgences", "emgNote": "Touchez pour appeler depuis votre téléphone. Si vous êtes en danger maintenant, appelez d'abord le numéro d'urgence local.", "ewTitle": "Fond d'écran d'urgence de voyage 9:16", "ewSub": "Format écran de verrouillage (1080×1920) avec les numéros d'urgence, vos allergies et l'adresse de l'hôtel — enregistré en PNG.", "ewPeanut": "Sans arachides", "ewPork": "Sans porc", "ewShellfish": "Sans crustacés", "ewMild": "Peu épicé", "ewVeg": "Végétarien", "ewPlacePh": "Hôtel ou adresse (facultatif)", "ewGen": "Créer le fond · enregistrer PNG", "ewPreviewAlt": "Aperçu du fond d'urgence", "ewSavedToast": "Fond d'urgence PNG enregistré.", "ewDownload": "Enregistrer PNG", "ewShare": "Partager", "ewShareTitle": "Partager le fond d'urgence de voyage", "pronCount": "{n} sons", "pronCountOne": "1 son", "questAria": "Cours quotidien de 3 minutes", "questTitle": "🔥 Cours de 3 minutes du jour", "questProgress": "{n} / 3 terminés", "questListen": "Écouter 3×", "questSave": "Favori ou révision 1", "questQuiz": "Terminer 1 quiz", "questDoneMsg": "🎉 Malpopi : cours de 3 minutes terminé ! À demain.", "questStreak": "🔥 Série de {n} jours", "questStreakZero": "🔥 Commence aujourd'hui", "questFreezeTitle": "Gel hebdomadaire de série — rechargé chaque lundi, utilisé automatiquement si tu manques un jour", "questWeekAria": "Calendrier des flammes de la semaine", "questDays": "L,M,M,J,V,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Révision", "questSrsDue": "Révision du jour : {n}", "questNoDue": "Rien à réviser", "srsKicker": "🔁 CARNET DE RÉVISION · 1 · 3 · 7 · 14 JOURS", "srsTitle": "On se revoit", "srsSub": "Les cartes ratées ou enregistrées reviennent le bon jour — 1, 3, 7 et 14 jours après.", "srsEmptyTitle": "Rien à réviser pour l'instant", "srsEmptyBody": "Appuie sur ＋ Révision sur une carte, ou rate une question de quiz — ça arrive ici tout seul.", "srsDue": "Révision du jour : {n}", "srsTotal": "{n} dans ton carnet", "srsProgress": "{i} / {n}", "srsShow": "Voir le sens", "srsGood": "Je m'en souviens ✓", "srsForgot": "Pas encore ✗", "srsNext": "Prochaine révision : dans {n} jour(s)", "srsWrongNote": "Pas grave — on se revoit demain.", "srsDoneTitle": "Révision terminée !", "srsDoneBody": "{n} cartes révisées aujourd'hui.", "srsClose": "Terminé", "srsMore": "Réviser encore", "srsLimit": "Tu as révisé {n} cartes aujourd'hui — avec Pro, c'est illimité.", "srsAdd": "＋ Révision", "srsAdded": "✓ Révision", "srsAddAria": "Ajouter au carnet de révision", "srsToast": "Ajouté au carnet de révision — première révision dans 1 jour.", "srsAlready": "Cette carte est déjà dans ton carnet de révision.", "srsStep": "Étape {b}/4 · prochaine dans {d} jours", "srsFront": "Rappelle-toi le sens", "proNoteSrs": "Carnet de révision : jusqu'à 10 révisions par jour — illimité avec Pro.", "proF9t": "Carnet de révision (1 · 3 · 7 · 14 jours) — illimité", "proF9s": "10 révisions par jour à essayer · illimité avec Pro", "tqLaunch": "🌡️ Quiz du Vibe Lab", "tqKicker": "🌡️ LABO TON · QUIZ DE TEMPÉRATURE", "tqTitle": "À quelle température ?", "tqSub": "Lis la situation, choisis le bon anglais — les erreurs filent dans ton carnet de révision.", "tqQTemp": "Quelle est la température de cette phrase ?", "tqQPick": "Choisis le anglais qui correspond à cette température", "tqSituation": "Situation", "tqCorrect": "Correct !", "tqWrong": "Presque — la bonne réponse est surlignée.", "tqWhy": "👃 Point nuance", "tqCompare": "Les 3 températures", "tqSaveSet": "⭐ Enregistrer ce trio", "tqSavedSet": "✓ Enregistré en révision", "tqNext": "Suivant →", "tqSeeResult": "Voir le résultat", "tqDoneTitle": "Vibe Lab terminé !", "tqDoneScore": "{s} / {n} correctes", "tqDoneBest": "Meilleur du jour : {n} / 5", "tqPractice": "S'entraîner sur 5 de plus (Pro)", "tqClose": "Terminé", "tqDaily": "Aujourd'hui : {n} / 5 répondues · Pro illimité", "tqLimitTitle": "Tu as terminé les 5 questions du jour", "tqLimitBody": "Pro débloque des séries illimitées sur les {vb} situations.", "tqWrongAdded": "Ajouté à ton carnet de révision.", "tqSayIn": "On le dit comment en {level} ?", "tqProgress": "{i} / {n}", "tqSaveToast": "Enregistré dans le carnet de révision.", "proNoteToneQuiz": "Tone Lab : 5 questions par jour — Pro ajoute un entraînement illimité sur les {vb} séries.", "proF10t": "Quiz du Vibe Lab — entraînement illimité", "proF10s": "5 questions par jour · {vb} situations · illimité avec Pro", "micAria": "Rechercher au micro", "micStopAria": "Arrêter le micro", "micHint": "🎙️ Parlez au micro", "micListening": "J'écoute… parlez", "micUnsupported": "Ce navigateur ne prend pas en charge la recherche vocale.", "micDenied": "L'accès au micro a été refusé.", "micError": "Erreur de micro — réessayez.", "micNoSpeech": "Je n'ai rien entendu — réessayez.", "micResultToast": "Recherche vocale : « {q} »", "handsfreeBtn": "🎧 Écoute mains libres", "handsfreeStop": "Arrêter mains libres", "handsfreeNow": "Lecture en cours · {i}/{n}", "handsfreeNextAria": "Suivant", "handsfreeCloseAria": "Fermer le lecteur", "handsfreeDone": "Écoute terminée ! Bravo.", "handsfreeEmpty": "Aucune phrase à écouter dans cette liste.", "handsfreeTrialToast": "Les 3 phrases d'essai sont finies — Pro, c'est illimité.", "proNoteMic": "🎙️ La recherche vocale est réservée à MalPop Pro — la reconnaissance vocale en 10 langues remplit le champ de recherche.", "proNoteHandsfree": "🎧 L'écoute mains libres est illimitée avec Pro — sans Pro, 3 phrases d'essai puis l'annonce Pro s'ouvre.", "klookTitle": "🎟️ Billets de voyage et circuits · Klook", "klookSub": "Trains d'aéroport, billets d'attractions, excursions d'une journée et eSIM — réservez sur Klook.", "klookBtn": "🎟️ Réservez sur Klook ↗", "klookNote": "Lien d'affiliation : nous pouvons percevoir une petite commission sans surcoût pour vous.", "vocLoading": "Chargement des mots…", "tabBusiness": "💼 Affaires ({bz})", "tabHumor": "😂 Humour ({hm})", "tabLiteral": "🔄 Littéral→Naturel ({lt})", "tabConnectors": "🔗 Mots-liens ({gw})", "bizTitle": "Anglais professionnel — {bz} phrases", "bizSub": "E-mail, réunions, agenda, négociation et titres : 5 catégories × 40. 🔊 écouter, ⭐ garder, 🔁 réviser.", "bizTipTag": "Mode d'emploi", "proNoteBusiness": "Les phrases PRO ({bzP} sur {bz}) s'ouvrent avec MalPop Pro. Les {bzS} SAMPLE (4 par catégorie) sont visibles.", "humTitle": "Humour et sous-entendus — {hm}", "humSub": "Ce qui est dit et ce qui est voulu : refus doux, litote, ironie, taquineries, idiomes et sous-entendus, avec la clé de lecture.", "humSaid": "Ils disent", "humLiteral": "Sens littéral", "humReal": "Vrai sens", "humNunchi": "Clé de lecture", "proNoteHumor": "Les fiches PRO ({hmP} sur {hm}) s'ouvrent avec MalPop Pro. Les {hmS} SAMPLE (5 par catégorie) sont visibles.", "litTitle": "Littéral → naturel — {lt} paires", "litSub": "❌ Traduction littérale ou de manuel → ✅ anglais naturel, avec la raison en une ligne.", "litWrong": "Littéral (bizarre)", "litRight": "Anglais naturel", "litWhy": "Pourquoi", "litCount": "{n} paires", "litCountOne": "1 paire", "proNoteLiteral": "Les paires PRO ({ltP} sur {lt}) s'ouvrent avec MalPop Pro. Les {ltS} SAMPLE (4 par catégorie) sont visibles.", "connTitle": "Mots-liens, connecteurs, adverbes — {gw}", "connSub": "actually, though, however, by the way, kind of, anyway… 315 mots qui relient les phrases, avec une explication simple et un exemple.", "connGuideTitle": "🔗 C'est quoi, un mot-lien ?", "connGuideBody": "Ce sont comme de la colle entre deux phrases. En connaître un seul rend déjà la phrase plus naturelle.", "connEasy": "En clair", "connExample": "Exemple", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Les mots PRO ({gwP} sur {gw}) s'ouvrent avec MalPop Pro. Les {gwS} SAMPLE (3 par catégorie) sont visibles.", "gsBusiness": "💼 Affaires", "gsHumor": "😂 Humour", "gsLiteral": "🔄 Anglais naturel", "gsConnectors": "🔗 Mots-liens", "srcBusiness": "Affaires", "srcHumor": "Humour", "srcLiteral": "Anglais naturel", "srcConnectors": "Mots-liens", "tabDrama": "🎬 Séries ({dr})", "dramaTitle": "Anglais des séries — {dr} répliques", "dramaSub": "Sitcom, bureau, romance, conflit, enquête et réaction : 6 genres × 100 répliques. Un anglais parlé 100 % original façon séries — avec astuce de prononciation, sens et contexte.", "dramaSay": "Astuce prononciation · liaison", "dramaMeaning": "Sens", "dramaSit": "Quand l'utiliser", "proNoteDrama": "Les répliques PRO des séries ({drP} sur {dr}) se débloquent avec MalPop Pro. Les {drS} répliques SAMPLE (5 par genre) sont déjà disponibles.", "gsDrama": "🎬 Séries", "srcDrama": "Séries"},
    "de": {"wpText": "en.malpop.com · v2.2", "langAria": "Lernsprache", "searchBtn": "Suchen", "searchAria": "Alle Tabs durchsuchen", "streakOne": "🔥 1 Tag in Folge", "streakMany": "🔥 {n} Tage in Folge", "heroTitle": "Sprich echtes Englisch,<br>ein Pop nach dem anderen.", "heroSub": "Laute {pron} · Wortschatz {voc} · Vibe {vb} · Rizz {rz} · Muster {pat} · Überleben {surv} · US vs UK {rg} · Lehrbuch vs Realität {tb} · Business {bz} · Humor {hm} · natürlich {lt} · Verbindungswörter {gw} · Serien {dr}", "phonTitle": "Einfache Lautschrift", "phonSample": "Stil „gonna · wanna“", "phonAria": "Einfache Lautschrift", "tabPron": "🔤 Laute ({pron})", "tabVocab": "📚 Vokabeln ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Muster ({pat})", "tabSurvival": "🧳 Überleben ({surv})", "tabRegional": "🌍 US vs UK ({rg})", "tabTextbook": "📚 Lehrbuch vs Realität ({tb})", "tabQuiz": "🎮 Quiz · 5 Stufen", "tabAria": "Modi", "pronTitle": "Aussprache- & Verbindungs-Spickzettel — {pron} Laute", "pronSub": "TH · R/L · V/B · F/P Lautpaare plus wie Muttersprachler wirklich sprechen: gonna, wanna, didja, gimme…", "pronAll": "Alle · {n}", "pronIpa": "IPA", "pronSay": "So sprichst du es", "pronTip": "Wie der Laut entsteht", "pronEx": "Beispielsätze", "pronPick": "Tippe auf eine Lautkachel, um sie zu hören.", "pronFoot": "Tipp: Versuche nicht jedes Wort perfekt zu sagen — verbinde die Wörter wie ein Muttersprachler. Tippe eine Kachel an, um sie bei 1.0x oder 0.8x zu hören, oder 3× in Schleife.", "pronG": "Lautgruppe", "vocTitle": "Vokabeln — {voc} wichtige Wörter", "vocSub": "20 Kategorien × 200 häufige Wörter (4.000). Tippe auf 🔊, um Wort und Beispielsatz in 1.0x oder 0.8x zu hören. ⭐ speichert für später.", "vocSearch": "Suche auf Englisch oder in deiner Sprache…", "vocAll": "Alle · {n}", "vocSaved": "⭐ Gespeichert · {n}", "vocCount": "{n} Wörter", "vocCountOne": "1 Wort", "vocExLabel": "BEISPIEL", "vocEmptySearch": "Keine Wörter gefunden. Versuche ein anderes Wort.", "vocEmptySaved": "Noch keine gespeicherten Wörter — tippe bei einem Wort auf ⭐.", "vocEmptyCat": "Noch keine Wörter in dieser Kategorie.", "metaHint": "{s} SAMPLE · {p} PRO · 🔊 antippen zum Hören", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIPP", "noteTag": "NOTIZ", "vibeTag": "VIBE", "listen": "Hören 1.0x", "slow": "Langsam 0.8x", "survLock": "🔒 Mit MalPop Pro freischalten", "survSavedOn": "In deiner Liste gespeichert ⭐", "survSavedOff": "Aus Gespeichertem entfernt", "survMore": "Mehr zeigen · {n} übrig", "starAria": "Speichern", "starAriaOn": "Aus Gespeichertem entfernen", "catAllDesc": "Alle Kategorien in einer Liste — filtere nach Situation oder suche in deiner Sprache.", "catSavedDesc": "Deine ⭐-Einträge bleiben auf diesem Gerät (localStorage).", "vibeTitle": "Vibe Slider — {vb} Temperatur-Trios", "vibeSub": "Eine Situation in drei Temperaturen: locker → höflich → formell. Ziehe den Regler und höre den Unterschied.", "vibeSegAria": "Vibe-Bereich", "vibeSegSlider": "🌡️ Regler · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "vibeCount": "{n} Situationen", "vibeCountOne": "1 Situation", "vibeEmpty": "Noch keine Situationen in dieser Kategorie.", "vibeLvCasual": "Stufe 1 · Locker", "vibeLvPolite": "Stufe 2 · Höflich", "vibeLvFormal": "Stufe 3 · Formell", "vibeLvCasualSub": "Freunde · entspannt", "vibeLvPoliteSub": "höflich · Alltag", "vibeLvFormalSub": "formell · Business", "vibeSliderAria": "Temperatur: locker, höflich oder formell", "rizzTitle": "💘 Komplimente & Opener — {rz} Zeilen", "rizzSub": "Wohlfühl-Komplimente und Herzklopfen-Sprüche in 5 Vibes: Süß · Schüchternes Kribbeln · Flirten · Ehrliches Geständnis · Dates & Paare. Jede Karte sagt, wann du sie nutzt.", "rizzAll": "Alle · {n}", "rizzSaved": "⭐ Gespeichert · {n}", "rizzCount": "{n} Zeilen", "rizzCountOne": "1 Zeile", "rizzTip": "WANN NUTZEN", "rizzEmpty": "Noch keine Zeilen in diesem Vibe.", "vibeLabBtn": "🌡️ Vibe-Lab-Quiz", "patTitle": "Kernmuster — {pat} Formeln", "patSub": "Anfänger {patB} · Reise/Alltag {patT} · Höflich/Business {patE}. Wechsle die Lücken und sprich — jedes Muster hat zwei fertige Beispiele.", "patPillAll": "Alle · {n}", "patSearch": "Muster oder Beispiele suchen…", "patCount": "{n} Muster", "patCountOne": "1 Muster", "patSlotTag": "LÜCKE", "patNuanceTag": "NUANCE", "patAllDesc": "Alle drei Stufen in einer Liste — filtere nach Stufe oder suche auf Englisch oder in deiner Sprache.", "patEmptySearch": "Keine Muster gefunden. Versuche ein anderes Wort.", "survTitle": "Reise-Überleben — {surv} Sätze", "survSub": "11 echte Situationen — Flughafen, Einreise, Hotel, Restaurant, Taxi, Café, Einkaufen, Krankenhaus, Notfall, Verkehr, Telefon und Reservierung. Tippe 🔊 zum Hören, 🐢 langsam, ⭐ zum Speichern.", "survAll": "Alle · {n}", "survSaved": "⭐ Gespeichert · {n}", "survSearch": "Suche auf Englisch oder in deiner Sprache…", "survClear": "Suche löschen", "survCount": "{n} Sätze", "survCountOne": "1 Satz", "survEmptySearch": "Keine Sätze gefunden. Versuche ein anderes Wort.", "survEmptySaved": "Noch keine gespeicherten Sätze — tippe bei einem Satz auf ⭐.", "survEmptyCat": "Noch keine Sätze in dieser Kategorie.", "dialTitle": "US vs UK & Regionen — {rg} Vergleiche", "dialSub": "USA vs Großbritannien · Australien · der US-Süden · New York City · London. Gleiche Bedeutung, andere Wörter — und andere Laute.", "dialAll": "Alle · {n}", "dialMeaning": "Was es bedeutet", "dialEmpty": "Noch keine Vergleiche in dieser Region.", "dialUs": "USA", "textbookTitle": "Lehrbuch vs echtes Englisch — {tb} Karten", "textbookSub": "Was das Lehrbuch lehrt… und was Muttersprachler wirklich sagen. Nur eigene Sätze.", "textbookTextbook": "Lehrbuch", "textbookReal": "Echte Welt", "quizTitle": "Überlebens-Quiz · 5 Stufen", "quizSub": "Fünf Stufen, je acht Fragen: Wortschatz → Café & Einkaufen → Reise & Hotels → US vs UK → Lehrbuch vs Realität. Sofortiges Feedback und teilbare Ergebniskarte.", "quizLvBadge": "STUFE {n}", "quizLv1Name": "Wortschatz", "quizLv2Name": "Café & Einkaufen", "quizLv3Name": "Reise & Hotels", "quizLv4Name": "US vs UK", "quizLv5Name": "Lehrbuch vs Realität", "quizLv1Desc": "8 Fragen · was bedeutet dieses Wort?", "quizLv2Desc": "8 Fragen · bestellen, zahlen, einkaufen", "quizLv3Desc": "8 Fragen · Flughäfen, Hotels und Taxis", "quizLv4Desc": "8 Fragen · was würde ein Brite oder Australier sagen?", "quizLv5Desc": "8 Fragen · was würde ein Muttersprachler wirklich sagen?", "quizStart": "Start", "quizBest": "Bestes {s}/{n}", "quizNoBest": "Noch nicht gespielt", "quizBack": "Zurück zu den Stufen", "quizQof": "{i} / {n}", "quizScore": "Punkte {s}", "quizPromptMeaning": "Was bedeutet das?", "quizPromptPhrase": "Welchen Satz nutzt du hier?", "quizPromptWord": "Welches Wort bedeutet „{m}“?", "quizPromptRegional": "Wie würde jemand aus {r} das sagen?", "quizPromptTextbook": "Was würde ein Muttersprachler wirklich sagen?", "quizCorrect": "Richtig! 🎉", "quizWrong": "Fast — die richtige Antwort ist markiert.", "quizNext": "Weiter →", "quizSeeResult": "Ergebnis ansehen →", "quizResultTitle": "Stufe geschafft!", "quizResultScore": "{s} / {n} richtig", "quizResultPerfect": "Perfekt! Du sprichst wie ein Einheimischer.", "quizResultGreat": "Ausgezeichnet — dein Englisch wird richtig gut.", "quizResultGood": "Gut gemacht — schau dir die SAMPLE-Karten an und versuche es noch einmal.", "quizResultTry": "Guter Start — schau dich im Tab um und komm stärker zurück.", "quizShare": "Ergebnis teilen", "quizShareCopied": "In die Zwischenablage kopiert!", "quizPlayAgain": "Nochmal spielen", "quizNextLevel": "Nächste Stufe →", "quizAllLevels": "← Alle Stufen", "quizShareTitle": "MalPop English — Überlebens-Quiz", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Perfekte Punktzahl", "quizRankGreat": "Fast perfekt", "quizRankGood": "Reisebereit", "quizRankLow": "Neuling-Entdecker", "proTitle": "MalPop Pro", "proSub": "Schalte jedes PRO-Wort, jeden Satz, jedes Muster, jede Regionskarte, Lehrbuch-vs-Realität-Karte, jedes Vibe-Set und jede Rizz-Zeile frei.", "priceMonthly": "Monatlich", "priceMonthlySub": "Jederzeit kündbar", "priceYearly": "Jährlich", "priceYearlySub": "7 Tage Test zum Start · 4,17 $/Monat", "saveBadge": "40 % SPAREN", "priceLifetime": "Start-Lebenslang", "priceLifetimeSub": "Startpreis · für immer behalten", "perMo": "/Monat", "perYr": "/Jahr", "once": "einmalig", "proCta": "Pro öffnet zum Start auf Google Play", "proFine": "Diese Web-Vorschau ist zum Stöbern offen. Pro wird beim App-Start über Google Play bezahlt freigeschaltet.", "proNoteGeneric": "PRO-Elemente werden zum Start mit MalPop Pro freigeschaltet. Alles mit SAMPLE ist jetzt für dich offen.", "qaUnlock": "QA-Vorschau: alles auf diesem Gerät freischalten", "qaLock": "QA-Vorschau: wieder sperren", "proUnlockedToast": "Pro-Vorschau an — alle PRO-Elemente sind frei.", "proLockedToast": "Pro-Vorschau aus — SAMPLE-Grenzen wiederhergestellt.", "soonToast": "Pro öffnet zum Start — genieße bis dahin die SAMPLE-Elemente.", "close": "Schließen", "footTerms": "Bedingungen: Bildungsvorschau. SAMPLE-Elemente sind offen; PRO-Elemente werden mit MalPop Pro freigeschaltet. Alle Sätze sind eigene Inhalte, nicht aus Lehrbüchern, Sendungen oder Verlagen kopiert.", "footPrivacy": "Datenschutzerklärung", "footContact": "Kontakt", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.2", "ttsUnsupported": "Sprachausgabe ist in diesem Browser nicht verfügbar — lies den Aussprache-Guide laut vor.", "loop3": "🔁 3×", "loop3Aria": "3× abspielen: 1.0x, 0.8x, 1.0x", "loopStopAria": "Wiederholung stoppen", "gsearchTitle": "🔍 Alles durchsuchen", "gsearchPh": "Suche auf Englisch oder in deiner Sprache…", "gsearchHint": "{n} Treffer in allen Tabs", "gsearchEmpty": "Keine Treffer — versuche ein anderes Wort.", "gsearchStart": "Gib ein Wort auf Englisch oder in deiner Sprache ein, um alle Tabs auf einmal zu durchsuchen.", "gsearchGo": "Tab öffnen", "gsPron": "🔤 Laute", "gsVocab": "📚 Vokabeln", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Muster", "gsSurvival": "🧳 Überleben", "gsRegional": "🌍 US vs UK", "gsTextbook": "📚 Lehrbuch vs Realität", "srcPron": "Laute", "srcVocab": "Vokabeln", "srcSurvival": "Überleben", "srcPatterns": "Muster", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "US vs UK", "srcTextbook": "Lehrbuch vs Realität", "srcQuiz": "Quiz", "proNoteVocab": "PRO-Wörter ({vocP} von {voc}) werden mit MalPop Pro freigeschaltet. {vocS} SAMPLE-Wörter sind jetzt offen.", "proNoteVibe": "PRO-Vibe-Sets ({vbP} von {vb}) werden mit MalPop Pro freigeschaltet. {vbS} SAMPLE-Sets — das erste pro Kategorie — sind jetzt offen.", "proNoteRizz": "PRO-Rizz-Zeilen ({rzP} von {rz}) öffnen sich mit MalPop Pro. Die {rzS} SAMPLE-Zeilen (4 pro Gruppe) sind schon offen.", "proNotePatterns": "PRO-Muster ({patP} von {pat}) werden mit MalPop Pro freigeschaltet. {patS} SAMPLE-Muster sind jetzt offen.", "proNoteSurvival": "PRO-Sätze ({survP} von {surv}) werden mit MalPop Pro freigeschaltet. {survS} SAMPLE-Sätze — 6 pro Kategorie — sind jetzt offen.", "proNoteRegional": "PRO-Regionskarten ({rgP} von {rg}) werden mit MalPop Pro freigeschaltet. {rgS} SAMPLE-Karten — 6 pro Region — sind jetzt offen.", "proNoteTextbook": "PRO-Lehrbuch-vs-Realität-Karten ({tbP} von {tb}) werden mit MalPop Pro freigeschaltet. {tbS} SAMPLE-Karten sind jetzt offen.", "proF8t": "Vokabeln · Muster · Überleben · Regionen · Lehrbuch vs Realität — jede PRO-Karte", "proF8s": "SAMPLE-Elemente sind jetzt offen", "emgTitle": "Notrufnummern — tippen zum Anrufen", "emg911": "USA · Polizei · Feuerwehr · Rettungsdienst", "emg999": "UK · Notruf (Polizei · Feuerwehr · Rettungsdienst)", "emg112": "Europa & UK · Notruf", "emgNote": "Tippen zum direkten Anrufen auf dem Handy. Wenn du gerade in Gefahr bist, rufe zuerst die örtliche Notrufnummer an.", "ewTitle": "9:16-Reise-Notfall-Hintergrund", "ewSub": "Sperrbildschirm-Größe (1080×1920) mit Notrufnummern, deinen Allergien und deiner Hoteladresse — als PNG gespeichert.", "ewPeanut": "Keine Erdnüsse", "ewPork": "Kein Schweinefleisch", "ewShellfish": "Keine Krustentiere", "ewMild": "Nicht scharf", "ewVeg": "Vegetarisch", "ewPlacePh": "Hotel oder Adresse (optional)", "ewGen": "Hintergrund erstellen · PNG speichern", "ewPreviewAlt": "Vorschau des Notfall-Hintergrunds", "ewSavedToast": "Notfall-Hintergrund als PNG gespeichert.", "ewDownload": "PNG speichern", "ewShare": "Teilen", "ewShareTitle": "Reise-Notfall-Hintergrund teilen", "pronCount": "{n} Laute", "pronCountOne": "1 Laut", "questAria": "Täglicher 3-Minuten-Kurs", "questTitle": "🔥 Heutiger 3-Minuten-Kurs", "questProgress": "{n} / 3 erledigt", "questListen": "3× hören", "questSave": "Lesezeichen oder Wiederholung 1", "questQuiz": "1 Quiz abschließen", "questDoneMsg": "🎉 Malpopi: Heutiger 3-Minuten-Kurs geschafft! Bis morgen.", "questStreak": "🔥 {n} Tage in Folge", "questStreakZero": "🔥 Heute starten", "questFreezeTitle": "Wöchentlicher Serien-Frost — wird jeden Montag aufgefüllt und greift automatisch, wenn du einen Tag auslässt", "questWeekAria": "Flammenkalender dieser Woche", "questDays": "M,D,M,D,F,S,S", "questToneBtn": "🌡️ Vibe-Labor", "questSrsBtn": "🔁 Wiederholung", "questSrsDue": "Heute zu wiederholen: {n}", "questNoDue": "Nichts zu wiederholen", "srsKicker": "🔁 WIEDERHOLUNGSHEFT · 1 · 3 · 7 · 14 TAGE", "srsTitle": "Wir sehen uns wieder", "srsSub": "Karten, die du verpasst oder speicherst, kommen am richtigen Tag zurück — nach 1, 3, 7 und 14 Tagen.", "srsEmptyTitle": "Noch nichts zu wiederholen", "srsEmptyBody": "Tippe auf ＋ Wiederholung bei einer Karte oder verpasse eine Quizfrage — sie landet automatisch hier.", "srsDue": "Heute zu wiederholen: {n}", "srsTotal": "{n} in deinem Heft", "srsProgress": "{i} / {n}", "srsShow": "Bedeutung zeigen", "srsGood": "Gemerkt ✓", "srsForgot": "Noch nicht ✗", "srsNext": "Nächste Wiederholung: in {n} Tag(en)", "srsWrongNote": "Kein Problem — wir sehen uns morgen wieder.", "srsDoneTitle": "Wiederholung fertig!", "srsDoneBody": "Heute {n} Karten wiederholt.", "srsClose": "Fertig", "srsMore": "Mehr wiederholen", "srsLimit": "Heute hast du {n} Karten wiederholt — mit Pro unbegrenzt.", "srsAdd": "＋ Wiederholung", "srsAdded": "✓ Wiederholung", "srsAddAria": "Zum Wiederholungsheft hinzufügen", "srsToast": "Zum Wiederholungsheft hinzugefügt — erste Wiederholung in 1 Tag.", "srsAlready": "Diese Karte ist schon im Wiederholungsheft.", "srsStep": "Stufe {b}/4 · nächste in {d} Tagen", "srsFront": "Erinnere dich an die Bedeutung", "proNoteSrs": "Wiederholungsheft: bis zu 10 Wiederholungen pro Tag — mit Pro unbegrenzt.", "proF9t": "Wiederholungsheft (1 · 3 · 7 · 14 Tage) — unbegrenzt", "proF9s": "10 Karten-Wiederholungen pro Tag zum Testen · mit Pro unbegrenzt", "tqLaunch": "🌡️ Vibe-Lab-Quiz", "tqKicker": "🌡️ TON-LABOR · TEMPERATUR-QUIZ", "tqTitle": "Welche Temperatur passt?", "tqSub": "Lies die Situation und wähle das richtige Englisch — Fehler landen direkt im Wiederholungsheft.", "tqQTemp": "Welche Temperatur hat dieser Satz?", "tqQPick": "Wähle das Englisch für diese Temperatur", "tqSituation": "Situation", "tqCorrect": "Richtig!", "tqWrong": "Fast — die richtige Antwort ist markiert.", "tqWhy": "👃 Gefühl-Punkt", "tqCompare": "Alle 3 Temperaturen", "tqSaveSet": "⭐ Dieses Set speichern", "tqSavedSet": "✓ In Wiederholung gespeichert", "tqNext": "Weiter →", "tqSeeResult": "Ergebnis ansehen", "tqDoneTitle": "Vibe-Labor geschafft!", "tqDoneScore": "{s} von {n} richtig", "tqDoneBest": "Bestes heute: {n} / 5", "tqPractice": "5 weitere üben (Pro)", "tqClose": "Fertig", "tqDaily": "Heute: {n} / 5 beantwortet · Pro unbegrenzt", "tqLimitTitle": "Du hast die 5 Fragen von heute geschafft", "tqLimitBody": "Pro öffnet unbegrenzte Runden in allen {vb} Situationen.", "tqWrongAdded": "Zum Wiederholungsheft hinzugefügt.", "tqSayIn": "Wie sagt man das in {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Im Wiederholungsheft gespeichert.", "proNoteToneQuiz": "Tone Lab: 5 Fragen pro Tag — Pro ergänzt unbegrenztes Üben in allen {vb} Sets.", "proF10t": "Vibe-Lab-Quiz — unbegrenzt üben", "proF10s": "5 Fragen pro Tag · {vb} Situationen · mit Pro unbegrenzt", "micAria": "Mit Mikrofon suchen", "micStopAria": "Mikrofon stoppen", "micHint": "🎙️ Sprich ins Mikrofon", "micListening": "Ich höre zu… sprich", "micUnsupported": "Dieser Browser unterstützt keine Sprachsuche.", "micDenied": "Mikrofon-Berechtigung wurde abgelehnt.", "micError": "Mikrofonfehler — versuche es erneut.", "micNoSpeech": "Nichts gehört — versuch es noch einmal.", "micResultToast": "Sprachsuche: „{q}“", "handsfreeBtn": "🎧 Freihändig hören", "handsfreeStop": "Freihändig stoppen", "handsfreeNow": "Läuft gerade · {i}/{n}", "handsfreeNextAria": "Weiter", "handsfreeCloseAria": "Player schließen", "handsfreeDone": "Durchgehört! Gut gemacht.", "handsfreeEmpty": "In dieser Liste gibt es nichts zum Anhören.", "handsfreeTrialToast": "Die 3 Probefragen sind durch — mit Pro unbegrenzt.", "proNoteMic": "🎙️ Die Sprachsuche per Mikrofon gibt es nur mit MalPop Pro – Spracherkennung in 10 Sprachen trägt deine Worte direkt ins Suchfeld ein.", "proNoteHandsfree": "🎧 Freihändiges Dauerhören ist mit Pro unbegrenzt – ohne Pro gibt es 3 Probefragen, danach öffnet sich der Pro-Hinweis.", "klookTitle": "🎟️ Reisetickets und Touren · Klook", "klookSub": "Flughafenzüge, Attraktions-Tickets, Tagestouren und eSIM – im Voraus auf Klook buchen.", "klookBtn": "🎟️ Auf Klook buchen ↗", "klookNote": "Affiliate-Link: Wir erhalten ggf. eine kleine Provision – ohne Mehrkosten für dich.", "vocLoading": "Wörter werden geladen…", "tabBusiness": "💼 Business ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Wörtlich→Natürlich ({lt})", "tabConnectors": "🔗 Verbindungswörter ({gw})", "bizTitle": "Business-Englisch — {bz} Sätze", "bizSub": "E-Mail, Meetings, Termine, Verhandlung, Anrede: 5 Kategorien × 40. 🔊 hören, ⭐ speichern, 🔁 wiederholen.", "bizTipTag": "So geht's", "proNoteBusiness": "PRO-Sätze ({bzP} von {bz}) öffnen mit MalPop Pro. {bzS} SAMPLE (4 je Kategorie) sind sofort sichtbar.", "humTitle": "Humor & Zwischentöne — {hm}", "humSub": "Was gesagt wird und was gemeint ist: sanftes Nein, Untertreibung, Ironie, Neckerei, Idiome und Zwischentöne — mit Lese-Tipp.", "humSaid": "So sagen sie es", "humLiteral": "Wörtlich", "humReal": "Eigentlich gemeint", "humNunchi": "Lese-Tipp", "proNoteHumor": "PRO-Einträge ({hmP} von {hm}) öffnen mit MalPop Pro. {hmS} SAMPLE (5 je Kategorie) sind sofort sichtbar.", "litTitle": "Wörtlich → natürlich — {lt} Paare", "litSub": "❌ Wörtlich, Konglisch, Lehrbuchdeutsch → ✅ natürliches Englisch, mit Grund in einer Zeile.", "litWrong": "Wörtlich (klingt komisch)", "litRight": "Natürliches Englisch", "litWhy": "Warum", "litCount": "{n} Paare", "litCountOne": "1 Paar", "proNoteLiteral": "PRO-Paare ({ltP} von {lt}) öffnen mit MalPop Pro. {ltS} SAMPLE (4 je Kategorie) sind sofort sichtbar.", "connTitle": "Verbindungswörter, Konnektoren, Adverbien — {gw}", "connSub": "actually, though, however, by the way, kind of, anyway… 315 Wörter, die Sätze verbinden — mit einfacher Erklärung und Beispiel.", "connGuideTitle": "🔗 Was sind Verbindungswörter?", "connGuideBody": "Sie sind wie Klebstoff zwischen zwei Sätzen. Ein einziges Wort macht deine Sätze schon natürlicher.", "connEasy": "Einfach erklärt", "connExample": "Beispiel", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "PRO-Wörter ({gwP} von {gw}) öffnen mit MalPop Pro. {gwS} SAMPLE (3 je Kategorie) sind sofort sichtbar.", "gsBusiness": "💼 Business", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Natürliches Englisch", "gsConnectors": "🔗 Verbindungswörter", "srcBusiness": "Business", "srcHumor": "Humor", "srcLiteral": "Natürliches Englisch", "srcConnectors": "Verbindungswörter", "tabDrama": "🎬 Serien ({dr})", "dramaTitle": "Serien-Englisch — {dr} Sätze", "dramaSub": "Sitcom, Büro, Liebe, Konflikt, Ermittlung und Reaktion: 6 Genres × 100 Sätze. 100 % originales Serien-Umgangsenglisch — mit Aussprache-Tipp, Bedeutung und Situation.", "dramaSay": "Aussprache- & Verbindungs-Tipp", "dramaMeaning": "Bedeutung", "dramaSit": "Wann du es sagst", "proNoteDrama": "Die PRO-Serien-Sätze ({drP} von {dr}) gibt es mit MalPop Pro. Die {drS} SAMPLE-Sätze (5 pro Genre) sind sofort frei.", "gsDrama": "🎬 Serien", "srcDrama": "Serien"},
    "id": {"wpText": "en.malpop.com · v2.2", "langAria": "Bahasa pelajar", "searchBtn": "Cari", "searchAria": "Cari di semua tab", "streakOne": "🔥 Runtun 1 hari", "streakMany": "🔥 Runtun {n} hari", "heroTitle": "Bicara bahasa Inggris asli,<br>sedikit demi sedikit.", "heroSub": "bunyi {pron} · kosakata {voc} · vibe {vb} · rizz {rz} · pola {pat} · bertahan {surv} · US vs UK {rg} · buku vs nyata {tb} · bisnis {bz} · humor {hm} · alami {lt} · penghubung {gw} · Drama {dr}", "phonTitle": "Fonetik mudah", "phonSample": "gaya “gonna · wanna”", "phonAria": "Fonetik mudah", "tabPron": "🔤 Bunyi ({pron})", "tabVocab": "📚 Kosakata ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Pola ({pat})", "tabSurvival": "🧳 Bertahan ({surv})", "tabRegional": "🌍 US vs UK ({rg})", "tabTextbook": "📚 Buku vs Nyata ({tb})", "tabQuiz": "🎮 Kuis · 5 LV", "tabAria": "Mode", "pronTitle": "Cheat sheet pelafalan & ucapan tersambung — {pron} bunyi", "pronSub": "Pasangan bunyi TH · R/L · V/B · F/P plus cara penutur asli benar-benar bicara: gonna, wanna, didja, gimme…", "pronAll": "Semua · {n}", "pronIpa": "IPA", "pronSay": "Ucapkan begini", "pronTip": "Cara membentuk bunyi", "pronEx": "Kalimat contoh", "pronPick": "Ketuk ubin bunyi untuk mendengar.", "pronFoot": "Tips: jangan coba setiap kata sempurna — sambungkan kata seperti penutur asli. Ketuk ubin mana pun untuk mendengar 1.0x atau 0.8x, atau ulangi 3 kali.", "pronG": "Kelompok bunyi", "vocTitle": "Kosakata — {voc} kata penting", "vocSub": "20 kategori × 200 kata yang sering dipakai (4.000 kata). Ketuk 🔊 untuk mendengar kata dan contoh kalimat pada 1.0x atau 0.8x. ⭐ untuk disimpan.", "vocSearch": "Cari bahasa Inggris atau bahasamu…", "vocAll": "Semua · {n}", "vocSaved": "⭐ Tersimpan · {n}", "vocCount": "{n} kata", "vocCountOne": "1 kata", "vocExLabel": "CONTOH", "vocEmptySearch": "Tidak ada kata yang cocok. Coba kata lain.", "vocEmptySaved": "Belum ada kata tersimpan — ketuk ⭐ pada kata mana pun.", "vocEmptyCat": "Belum ada kata di kategori ini.", "metaHint": "{s} SAMPLE · {p} PRO · ketuk 🔊 untuk mendengar", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIPS", "noteTag": "CATATAN", "vibeTag": "VIBE", "listen": "Dengar 1.0x", "slow": "Lambat 0.8x", "survLock": "🔒 Buka dengan MalPop Pro", "survSavedOn": "Disimpan ke daftarmu ⭐", "survSavedOff": "Dihapus dari simpanan", "survMore": "Lihat lebih · sisa {n}", "starAria": "Simpan", "starAriaOn": "Hapus dari simpanan", "catAllDesc": "Semua kategori dalam satu daftar — saring per situasi atau cari dalam bahasamu.", "catSavedDesc": "Item ⭐ kamu tetap di perangkat ini (localStorage).", "vibeTitle": "Vibe Slider — {vb} trio suhu", "vibeSub": "Satu situasi dalam tiga suhu: santai → sopan → formal. Geser slider dan dengar bedanya.", "vibeSegAria": "Bagian Vibe", "vibeSegSlider": "🌡️ Slider · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "vibeCount": "{n} situasi", "vibeCountOne": "1 situasi", "vibeEmpty": "Belum ada situasi di kategori ini.", "vibeLvCasual": "Lv 1 · Santai", "vibeLvPolite": "Lv 2 · Sopan", "vibeLvFormal": "Lv 3 · Formal", "vibeLvCasualSub": "teman · santai", "vibeLvPoliteSub": "sopan · sehari-hari", "vibeLvFormalSub": "formal · bisnis", "vibeSliderAria": "Suhu: santai, sopan, atau formal", "rizzTitle": "💘 Pujian & pembuka — {rz} kalimat", "rizzSub": "Pujian sehat dan kalimat pembuka yang bikin deg-degan dalam 5 gaya: Manis · Deg-degan pemalu · Godaan · Pengakuan tulus · Kencan & pasangan. Tiap kartu menjelaskan kapan dipakai.", "rizzAll": "Semua · {n}", "rizzSaved": "⭐ Tersimpan · {n}", "rizzCount": "{n} kalimat", "rizzCountOne": "1 kalimat", "rizzTip": "KAPAN DIPAKAI", "rizzEmpty": "Belum ada kalimat di vibe ini.", "vibeLabBtn": "🌡️ Kuis Vibe Lab", "patTitle": "Pola inti — {pat} formula", "patSub": "Pemula {patB} · Perjalanan/Harian {patT} · Sopan/Bisnis {patE}. Ganti isinya dan bicara — tiap pola punya dua contoh siap pakai.", "patPillAll": "Semua · {n}", "patSearch": "Cari pola atau contoh…", "patCount": "{n} pola", "patCountOne": "1 pola", "patSlotTag": "SLOT", "patNuanceTag": "NUANSA", "patAllDesc": "Ketiga level dalam satu daftar — saring per level atau cari bahasa Inggris/bahasamu.", "patEmptySearch": "Tidak ada pola yang cocok. Coba kata lain.", "survTitle": "Bertahan saat bepergian — {surv} frasa", "survSub": "11 situasi nyata — bandara, imigrasi, hotel, restoran, taksi, kafe, belanja, rumah sakit, darurat, transportasi, telepon dan reservasi. Ketuk 🔊 untuk dengar, 🐢 lambat, ⭐ simpan.", "survAll": "Semua · {n}", "survSaved": "⭐ Tersimpan · {n}", "survSearch": "Cari bahasa Inggris atau bahasamu…", "survClear": "Hapus pencarian", "survCount": "{n} frasa", "survCountOne": "1 frasa", "survEmptySearch": "Tidak ada frasa yang cocok. Coba kata lain.", "survEmptySaved": "Belum ada frasa tersimpan — ketuk ⭐ pada frasa mana pun.", "survEmptyCat": "Belum ada frasa di kategori ini.", "dialTitle": "US vs UK & daerah — {rg} perbandingan", "dialSub": "AS vs Inggris · Australia · AS Selatan · New York City · London. Makna sama, kata lain — dan bunyi lain.", "dialAll": "Semua · {n}", "dialMeaning": "Artinya", "dialEmpty": "Belum ada perbandingan di daerah ini.", "dialUs": "AS", "textbookTitle": "Buku vs bahasa Inggris nyata — {tb} kartu", "textbookSub": "Apa yang diajarkan buku… dan apa yang benar-benar dikatakan penutur asli. Semua kalimat orisinal.", "textbookTextbook": "Buku", "textbookReal": "Nyata", "quizTitle": "Kuis bertahan 5 level", "quizSub": "Lima level, delapan soal masing-masing: Kosakata → Kafe & Belanja → Perjalanan & Hotel → US vs UK → Buku vs Nyata. Umpan balik langsung dan kartu hasil yang bisa dibagikan.", "quizLvBadge": "LV {n}", "quizLv1Name": "Kosakata", "quizLv2Name": "Kafe & Belanja", "quizLv3Name": "Perjalanan & Hotel", "quizLv4Name": "US vs UK", "quizLv5Name": "Buku vs Nyata", "quizLv1Desc": "8 soal · apa arti kata ini?", "quizLv2Desc": "8 soal · pesan, bayar, belanja", "quizLv3Desc": "8 soal · bandara, hotel, taksi", "quizLv4Desc": "8 soal · apa kata orang Inggris/Australia?", "quizLv5Desc": "8 soal · apa kata penutur asli sungguhan?", "quizStart": "Mulai", "quizBest": "Terbaik {s}/{n}", "quizNoBest": "Belum dimainkan", "quizBack": "Kembali ke level", "quizQof": "{i} / {n}", "quizScore": "Skor {s}", "quizPromptMeaning": "Apa artinya?", "quizPromptPhrase": "Frasa mana yang kamu pakai di sini?", "quizPromptWord": "Kata mana yang berarti “{m}”?", "quizPromptRegional": "Bagaimana orang {r} mengatakan ini?", "quizPromptTextbook": "Apa yang benar-benar dikatakan penutur asli?", "quizCorrect": "Benar! 🎉", "quizWrong": "Hampir — jawaban benar disorot.", "quizNext": "Berikutnya →", "quizSeeResult": "Lihat hasil →", "quizResultTitle": "Level selesai!", "quizResultScore": "{s} / {n} benar", "quizResultPerfect": "Sempurna! Kamu bicara seperti penduduk lokal.", "quizResultGreat": "Luar biasa — bahasa Inggrismu makin maju.", "quizResultGood": "Bagus — tinjau kartu SAMPLE lalu coba lagi.", "quizResultTry": "Awal yang bagus — lihat tab dulu lalu kembali lebih kuat.", "quizShare": "Bagikan hasil", "quizShareCopied": "Disalin ke papan klip!", "quizPlayAgain": "Main lagi", "quizNextLevel": "Level berikutnya →", "quizAllLevels": "← Semua level", "quizShareTitle": "MalPop English — Kuis Bertahan", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Skor Sempurna", "quizRankGreat": "Hampir Sempurna", "quizRankGood": "Siap Bepergian", "quizRankLow": "Penjelajah Pemula", "proTitle": "MalPop Pro", "proSub": "Buka semua kata, frasa, pola, kartu daerah, kartu buku-vs-nyata, set vibe, dan kalimat rizz PRO.", "priceMonthly": "Bulanan", "priceMonthlySub": "Batal kapan saja", "priceYearly": "Tahunan", "priceYearlySub": "Uji coba 7 hari saat rilis · $4,17/bln", "saveBadge": "HEMAT 40%", "priceLifetime": "Seumur Hidup Rilis", "priceLifetimeSub": "Harga rilis · simpan selamanya", "perMo": "/bln", "perYr": "/thn", "once": "sekali", "proCta": "Pro terbuka saat rilis di Google Play", "proFine": "Pratinjau web ini terbuka untuk dijelajahi. Pro terbuka lewat pembayaran Google Play saat aplikasi rilis.", "proNoteGeneric": "Item PRO terbuka dengan MalPop Pro saat rilis. Semua yang bertanda SAMPLE bisa kamu jelajahi sekarang.", "qaUnlock": "Pratinjau QA: buka semuanya di perangkat ini", "qaLock": "Pratinjau QA: kunci lagi", "proUnlockedToast": "Pratinjau Pro aktif — semua item PRO terbuka.", "proLockedToast": "Pratinjau Pro mati — batas SAMPLE kembali.", "soonToast": "Pro terbuka saat rilis — nikmati item SAMPLE dulu.", "close": "Tutup", "footTerms": "Ketentuan: pratinjau edukasi. Item SAMPLE terbuka; item PRO terbuka dengan MalPop Pro. Semua frasa orisinal, tidak disalin dari buku, acara, atau penerbit mana pun.", "footPrivacy": "Kebijakan Privasi", "footContact": "Kontak", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.2", "ttsUnsupported": "Suara tidak tersedia di browser ini — baca panduan fonetik dengan suara keras.", "loop3": "🔁 3×", "loop3Aria": "Putar 3 kali: 1.0x, 0.8x, 1.0x", "loopStopAria": "Hentikan ulangan", "gsearchTitle": "🔍 Cari semuanya", "gsearchPh": "Cari bahasa Inggris atau bahasamu…", "gsearchHint": "{n} cocok di semua tab", "gsearchEmpty": "Tidak ada yang cocok — coba kata lain.", "gsearchStart": "Ketik kata dalam bahasa Inggris atau bahasamu untuk mencari di semua tab sekaligus.", "gsearchGo": "Buka tab", "gsPron": "🔤 Bunyi", "gsVocab": "📚 Kosakata", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Pola", "gsSurvival": "🧳 Bertahan", "gsRegional": "🌍 US vs UK", "gsTextbook": "📚 Buku vs Nyata", "srcPron": "Bunyi", "srcVocab": "Kosakata", "srcSurvival": "Bertahan", "srcPatterns": "Pola", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "US vs UK", "srcTextbook": "Buku vs Nyata", "srcQuiz": "Kuis", "proNoteVocab": "Kata PRO ({vocP} dari {voc}) terbuka dengan MalPop Pro. {vocS} kata SAMPLE terbuka sekarang.", "proNoteVibe": "Set vibe PRO ({vbP} dari {vb}) terbuka dengan MalPop Pro. {vbS} set SAMPLE — yang pertama di tiap kategori — terbuka sekarang.", "proNoteRizz": "Kalimat Rizz PRO ({rzP} dari {rz}) dibuka dengan MalPop Pro. {rzS} kalimat SAMPLE (4 per grup) sudah bisa dilihat.", "proNotePatterns": "Pola PRO ({patP} dari {pat}) terbuka dengan MalPop Pro. {patS} pola SAMPLE terbuka sekarang.", "proNoteSurvival": "Frasa PRO ({survP} dari {surv}) terbuka dengan MalPop Pro. {survS} frasa SAMPLE — 6 per kategori — terbuka sekarang.", "proNoteRegional": "Kartu daerah PRO ({rgP} dari {rg}) terbuka dengan MalPop Pro. {rgS} kartu SAMPLE — 6 per daerah — terbuka sekarang.", "proNoteTextbook": "Kartu buku-vs-nyata PRO ({tbP} dari {tb}) terbuka dengan MalPop Pro. {tbS} kartu SAMPLE terbuka sekarang.", "proF8t": "Kosakata · Pola · Bertahan · Daerah · Buku vs Nyata — semua kartu PRO", "proF8s": "Item SAMPLE terbuka sekarang", "emgTitle": "Nomor darurat — ketuk untuk menelepon", "emg911": "AS · Polisi · Pemadam Kebakaran · Ambulans", "emg999": "Inggris · Darurat (Polisi · Pemadam Kebakaran · Ambulans)", "emg112": "Eropa & Inggris · Darurat", "emgNote": "Ketuk untuk langsung menelepon dari ponsel. Jika kamu dalam bahaya saat ini, hubungi nomor darurat setempat lebih dulu.", "ewTitle": "Wallpaper darurat perjalanan 9:16", "ewSub": "Ukuran layar kunci (1080×1920) dengan nomor darurat, alergimu, dan alamat hotel — disimpan sebagai PNG.", "ewPeanut": "Tanpa kacang", "ewPork": "Tanpa babi", "ewShellfish": "Tanpa seafood bercangkang", "ewMild": "Tidak pedas", "ewVeg": "Vegetarian", "ewPlacePh": "Hotel atau alamat (opsional)", "ewGen": "Buat wallpaper · simpan PNG", "ewPreviewAlt": "Pratinjau wallpaper darurat", "ewSavedToast": "Wallpaper darurat PNG disimpan.", "ewDownload": "Simpan PNG", "ewShare": "Bagikan", "ewShareTitle": "Bagikan wallpaper darurat perjalanan", "pronCount": "{n} bunyi", "pronCountOne": "1 bunyi", "questAria": "Kursus Harian 3 Menit", "questTitle": "🔥 Kursus 3 Menit Hari Ini", "questProgress": "{n} / 3 selesai", "questListen": "Dengar 3×", "questSave": "Simpan atau ulas 1", "questQuiz": "Selesaikan 1 kuis", "questDoneMsg": "🎉 Malpopi: kursus 3 menit hari ini selesai! Sampai jumpa besok.", "questStreak": "🔥 Runtun {n} hari", "questStreakZero": "🔥 Mulai hari ini", "questFreezeTitle": "Pembekuan runtun mingguan — diisi ulang tiap Senin, dipakai otomatis kalau kamu absen sehari", "questWeekAria": "Kalender api minggu ini", "questDays": "S,S,R,K,J,S,M", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Ulasan", "questSrsDue": "Ulasan hari ini: {n}", "questNoDue": "Tidak ada ulasan", "srsKicker": "🔁 BUKU ULASAN · 1 · 3 · 7 · 14 HARI", "srsTitle": "Ketemu lagi", "srsSub": "Kartu yang salah atau kamu simpan akan kembali di hari yang tepat — 1, 3, 7, dan 14 hari kemudian.", "srsEmptyTitle": "Belum ada yang perlu diulas", "srsEmptyBody": "Tekan ＋ Ulasan di kartu mana pun, atau salah jawab kuis — otomatis masuk ke sini.", "srsDue": "Ulasan hari ini: {n}", "srsTotal": "{n} di buku ulasanmu", "srsProgress": "{i} / {n}", "srsShow": "Lihat arti", "srsGood": "Ingat ✓", "srsForgot": "Belum ✗", "srsNext": "Ulasan berikutnya: {n} hari lagi", "srsWrongNote": "Tidak apa-apa — kita ketemu lagi besok.", "srsDoneTitle": "Ulasan selesai!", "srsDoneBody": "{n} kartu diulas hari ini.", "srsClose": "Selesai", "srsMore": "Ulas lagi", "srsLimit": "Hari ini kamu sudah mengulas {n} kartu — Pro jadi tanpa batas.", "srsAdd": "＋ Ulasan", "srsAdded": "✓ Ulasan", "srsAddAria": "Tambah ke Buku Ulasan", "srsToast": "Masuk Buku Ulasan — ulasan pertama 1 hari lagi.", "srsAlready": "Sudah ada di Buku Ulasan.", "srsStep": "Tahap {b}/4 · berikutnya {d} hari lagi", "srsFront": "Ingat kembali artinya", "proNoteSrs": "Buku Ulasan: sampai 10 ulasan sehari — Pro tanpa batas.", "proF9t": "Buku Ulasan (1 · 3 · 7 · 14 hari) — tanpa batas", "proF9s": "10 kartu ulasan sehari untuk dicoba · tanpa batas dengan Pro", "tqLaunch": "🌡️ Kuis Vibe Lab", "tqKicker": "🌡️ LAB NADA · KUIS SUHU", "tqTitle": "Suhu yang mana?", "tqSub": "Baca situasinya, pilih bahasa Inggris yang tepat — yang salah langsung masuk Buku Ulasan.", "tqQTemp": "Kalimat ini bersuhu apa?", "tqQPick": "Pilih bahasa Inggris yang cocok dengan suhu ini", "tqSituation": "Situasi", "tqCorrect": "Benar!", "tqWrong": "Hampir — jawaban benar disorot.", "tqWhy": "👃 Poin nuansa", "tqCompare": "Ketiga suhu", "tqSaveSet": "⭐ Simpan set ini", "tqSavedSet": "✓ Tersimpan di Ulasan", "tqNext": "Berikutnya →", "tqSeeResult": "Lihat hasil", "tqDoneTitle": "Vibe Lab selesai!", "tqDoneScore": "{s} dari {n} benar", "tqDoneBest": "Terbaik hari ini: {n} / 5", "tqPractice": "Latihan 5 lagi (Pro)", "tqClose": "Selesai", "tqDaily": "Hari ini: {n} / 5 dijawab · Pro tanpa batas", "tqLimitTitle": "Kamu sudah menyelesaikan 5 soal hari ini", "tqLimitBody": "Pro membuka latihan tanpa batas di semua {vb} situasi.", "tqWrongAdded": "Ditambahkan ke Buku Ulasan.", "tqSayIn": "Bagaimana mengatakannya dalam {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Disimpan ke Buku Ulasan.", "proNoteToneQuiz": "Tone Lab: 5 soal sehari — Pro menambah latihan tanpa batas di {vb} set.", "proF10t": "Kuis Vibe Lab — tanpa batas", "proF10s": "5 soal sehari · {vb} situasi · tanpa batas dengan Pro", "micAria": "Cari dengan mikrofon", "micStopAria": "Hentikan mikrofon", "micHint": "🎙️ Bicara ke mikrofon", "micListening": "Mendengarkan… silakan bicara", "micUnsupported": "Browser ini tidak mendukung pencarian suara.", "micDenied": "Izin mikrofon ditolak.", "micError": "Kesalahan mikrofon — coba lagi.", "micNoSpeech": "Tidak terdengar — coba lagi.", "micResultToast": "Pencarian suara: “{q}”", "handsfreeBtn": "🎧 Dengar tanpa tangan", "handsfreeStop": "Hentikan mode bebas tangan", "handsfreeNow": "Sedang diputar · {i}/{n}", "handsfreeNextAria": "Berikutnya", "handsfreeCloseAria": "Tutup pemutar", "handsfreeDone": "Selesai mendengarkan! Hebat.", "handsfreeEmpty": "Tidak ada kalimat untuk diputar di daftar ini.", "handsfreeTrialToast": "3 kalimat percobaan selesai — Pro tanpa batas.", "proNoteMic": "🎙️ Pencarian suara dengan mikrofon khusus MalPop Pro — pengenalan suara 10 bahasa langsung menulis ke kotak pencarian.", "proNoteHandsfree": "🎧 Mendengar tanpa tangan tanpa batas di Pro — versi biasa mendengar 3 kalimat percobaan lalu muncul info Pro.", "klookTitle": "🎟️ Tiket perjalanan & tur · Klook", "klookSub": "Kereta bandara, tiket atraksi, wisata sehari, dan eSIM — pesan di Klook.", "klookBtn": "🎟️ Pesan di Klook ↗", "klookNote": "Tautan afiliasi: kami bisa mendapat komisi kecil tanpa biaya tambahan bagi Anda.", "vocLoading": "Memuat kata…", "tabBusiness": "💼 Bisnis ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Harfiah→Alami ({lt})", "tabConnectors": "🔗 Kata penghubung ({gw})", "bizTitle": "Bahasa Inggris bisnis — {bz} kalimat", "bizSub": "Email, rapat, jadwal, negosiasi, sapaan: 5 kategori × 40. 🔊 dengar, ⭐ simpan, 🔁 ulangi.", "bizTipTag": "Cara pakai", "proNoteBusiness": "Kalimat PRO ({bzP} dari {bz}) terbuka dengan MalPop Pro. {bzS} SAMPLE (4 per kategori) bisa langsung dilihat.", "humTitle": "Humor & makna tersembunyi — {hm}", "humSub": "Kata dan maksudnya bisa berbeda: penolakan halus, meremehkan, ironi, canda, idiom, dan subteks, plus tips membaca situasi.", "humSaid": "Mereka bilang", "humLiteral": "Arti harfiah", "humReal": "Maksud sebenarnya", "humNunchi": "Tips membaca situasi", "proNoteHumor": "Entri PRO ({hmP} dari {hm}) terbuka dengan MalPop Pro. {hmS} SAMPLE (5 per kategori) bisa langsung dilihat.", "litTitle": "Harfiah → alami — {lt} pasang", "litSub": "❌ Terjemahan harfiah, Konglish, gaya buku → ✅ bahasa Inggris alami, plus alasannya.", "litWrong": "Harfiah (terdengar aneh)", "litRight": "Bahasa Inggris alami", "litWhy": "Alasan", "litCount": "{n} pasang", "litCountOne": "1 pasang", "proNoteLiteral": "Pasangan PRO ({ltP} dari {lt}) terbuka dengan MalPop Pro. {ltS} SAMPLE (4 per kategori) bisa langsung dilihat.", "connTitle": "Kata penghubung, konjungsi, adverbia — {gw} paket", "connSub": "actually, though, however, by the way, kind of, anyway… 315 kata penghubung kalimat, dengan penjelasan mudah dan contoh.", "connGuideTitle": "🔗 Apa itu kata penghubung?", "connGuideBody": "Seperti lem yang merekatkan dua kalimat. Cukup tahu satu saja, kalimatmu jadi jauh lebih alami.", "connEasy": "Arti mudah", "connExample": "Contoh", "gwCount": "{n} kata", "gwCountOne": "1 kata", "proNoteConnectors": "Kata PRO ({gwP} dari {gw}) terbuka dengan MalPop Pro. {gwS} SAMPLE (3 per kategori) bisa langsung dilihat.", "gsBusiness": "💼 Bisnis", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Bahasa Inggris alami", "gsConnectors": "🔗 Kata penghubung", "srcBusiness": "Bisnis", "srcHumor": "Humor", "srcLiteral": "Bahasa Inggris alami", "srcConnectors": "Kata penghubung", "tabDrama": "🎬 Drama ({dr})", "dramaTitle": "Bahasa Inggris drama — {dr} kalimat", "dramaSub": "Sitcom, kantor, cinta, konflik, investigasi, dan reaksi: 6 genre × 100 kalimat. Bahasa lisan ala drama 100% orisinal — dengan tips pelafalan, arti, dan situasi.", "dramaSay": "Tips pelafalan & sambungan", "dramaMeaning": "Arti", "dramaSit": "Kapan dipakai", "proNoteDrama": "Kalimat drama PRO ({drP} dari {dr}) terbuka dengan MalPop Pro. {drS} kalimat SAMPLE (5 per genre) bisa langsung dilihat.", "gsDrama": "🎬 Drama", "srcDrama": "Drama"},
    "pt": {"wpText": "en.malpop.com · v2.2", "langAria": "Idioma do aprendiz", "searchBtn": "Buscar", "searchAria": "Buscar em todas as abas", "streakOne": "🔥 Sequência de 1 dia", "streakMany": "🔥 Sequência de {n} dias", "heroTitle": "Fale inglês de verdade,<br>um pop de cada vez.", "heroSub": "sons {pron} · vocabulário {voc} · vibe {vb} · rizz {rz} · padrões {pat} · sobrevivência {surv} · US vs UK {rg} · livro vs real {tb} · negócios {bz} · humor {hm} · natural {lt} · conectores {gw} · Séries {dr}", "phonTitle": "Fonética fácil", "phonSample": "estilo “gonna · wanna”", "phonAria": "Fonética fácil", "tabPron": "🔤 Sons ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Padrões ({pat})", "tabSurvival": "🧳 Sobrevivência ({surv})", "tabRegional": "🌍 US vs UK ({rg})", "tabTextbook": "📚 Livro vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modos", "pronTitle": "Folha de pronúncia e fala conectada — {pron} sons", "pronSub": "Pares TH · R/L · V/B · F/P e como os nativos realmente falam: gonna, wanna, didja, gimme…", "pronAll": "Todos · {n}", "pronIpa": "AFI", "pronSay": "Diga assim", "pronTip": "Como fazer o som", "pronEx": "Frases de exemplo", "pronPick": "Toque num bloco de som para ouvir.", "pronFoot": "Dica: não tente dizer cada palavra perfeita — conecte as palavras como um nativo. Toque em qualquer bloco para ouvir a 1.0x ou 0.8x, ou repita 3 vezes.", "pronG": "Grupo de sons", "vocTitle": "Vocab — {voc} palavras essenciais", "vocSub": "20 categorias × 200 palavras frequentes (4.000). Toque em 🔊 para ouvir a palavra e o exemplo a 1.0x ou 0.8x. ⭐ salva para depois.", "vocSearch": "Busque em inglês ou no seu idioma…", "vocAll": "Todas · {n}", "vocSaved": "⭐ Salvas · {n}", "vocCount": "{n} palavras", "vocCountOne": "1 palavra", "vocExLabel": "EXEMPLO", "vocEmptySearch": "Nenhuma palavra corresponde. Tente outra.", "vocEmptySaved": "Ainda não há palavras salvas — toque ⭐ em qualquer palavra.", "vocEmptyCat": "Ainda não há palavras nesta categoria.", "metaHint": "{s} SAMPLE · {p} PRO · toque 🔊 para ouvir", "sample": "SAMPLE", "pro": "PRO", "tipTag": "DICA", "noteTag": "NOTA", "vibeTag": "VIBE", "listen": "Ouvir 1.0x", "slow": "Lento 0.8x", "survLock": "🔒 Desbloqueie com MalPop Pro", "survSavedOn": "Salvo na sua lista ⭐", "survSavedOff": "Removido dos salvos", "survMore": "Ver mais · {n} restantes", "starAria": "Salvar", "starAriaOn": "Remover dos salvos", "catAllDesc": "Todas as categorias numa lista — filtre por situação ou busque no seu idioma.", "catSavedDesc": "Seus itens ⭐ ficam neste aparelho (localStorage).", "vibeTitle": "Vibe Slider — {vb} trios de temperatura", "vibeSub": "Uma situação em três temperaturas: casual → educado → formal. Arraste o controle e ouça a diferença.", "vibeSegAria": "Seção Vibe", "vibeSegSlider": "🌡️ Controle · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "vibeCount": "{n} situações", "vibeCountOne": "1 situação", "vibeEmpty": "Ainda não há situações nesta categoria.", "vibeLvCasual": "Nv 1 · Casual", "vibeLvPolite": "Nv 2 · Educado", "vibeLvFormal": "Nv 3 · Formal", "vibeLvCasualSub": "amigos · relaxado", "vibeLvPoliteSub": "educado · dia a dia", "vibeLvFormalSub": "formal · negócios", "vibeSliderAria": "Temperatura: casual, educado ou formal", "rizzTitle": "💘 Elogios e aberturas — {rz} frases", "rizzSub": "Elogios saudáveis e frases que aceleram o coração em 5 vibes: Fofo · Flechada tímida · Flertar · Confissão sincera · Encontros e casal. Cada cartão diz quando usar.", "rizzAll": "Todas · {n}", "rizzSaved": "⭐ Salvas · {n}", "rizzCount": "{n} frases", "rizzCountOne": "1 frase", "rizzTip": "QUANDO USAR", "rizzEmpty": "Ainda não há frases nesta vibe.", "vibeLabBtn": "🌡️ Quiz do Vibe Lab", "patTitle": "Padrões essenciais — {pat} fórmulas", "patSub": "Iniciante {patB} · Viagem/Dia a dia {patT} · Educado/Negócios {patE}. Troque as lacunas e fale — cada padrão tem dois exemplos prontos.", "patPillAll": "Todos · {n}", "patSearch": "Busque padrões ou exemplos…", "patCount": "{n} padrões", "patCountOne": "1 padrão", "patSlotTag": "LACUNA", "patNuanceTag": "NUANCE", "patAllDesc": "Os três níveis numa lista — filtre por nível ou busque em inglês ou no seu idioma.", "patEmptySearch": "Nenhum padrão corresponde. Tente outra palavra.", "survTitle": "Sobrevivência em viagem — {surv} frases", "survSub": "11 situações reais — aeroporto, imigração, hotel, restaurante, táxi, café, compras, hospital, emergência, transporte, telefone e reservas. Toque 🔊 para ouvir, 🐢 lento, ⭐ para salvar.", "survAll": "Todas · {n}", "survSaved": "⭐ Salvas · {n}", "survSearch": "Busque em inglês ou no seu idioma…", "survClear": "Limpar busca", "survCount": "{n} frases", "survCountOne": "1 frase", "survEmptySearch": "Nenhuma frase corresponde. Tente outra palavra.", "survEmptySaved": "Ainda não há frases salvas — toque ⭐ em qualquer frase.", "survEmptyCat": "Ainda não há frases nesta categoria.", "dialTitle": "US vs UK e regiões — {rg} comparações", "dialSub": "EUA vs Reino Unido · Austrália · o Sul dos EUA · Nova York · Londres. Mesmo sentido, outras palavras — e outros sons.", "dialAll": "Todas · {n}", "dialMeaning": "O que significa", "dialEmpty": "Ainda não há comparações nesta região.", "dialUs": "EUA", "textbookTitle": "Livro vs inglês real — {tb} cartões", "textbookSub": "O que o livro ensina… e o que os nativos dizem de verdade. Só frases originais.", "textbookTextbook": "Livro", "textbookReal": "Vida real", "quizTitle": "Quiz de sobrevivência · 5 níveis", "quizSub": "Cinco níveis, oito perguntas cada: Vocabulário → Café e compras → Viagem e hotéis → US vs UK → Livro vs Real. Resposta imediata e cartão de resultado para compartilhar.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulário", "quizLv2Name": "Café e compras", "quizLv3Name": "Viagem e hotéis", "quizLv4Name": "US vs UK", "quizLv5Name": "Livro vs Real", "quizLv1Desc": "8 perguntas · o que esta palavra significa?", "quizLv2Desc": "8 perguntas · pedir, pagar e comprar", "quizLv3Desc": "8 perguntas · aeroportos, hotéis e táxis", "quizLv4Desc": "8 perguntas · o que diria um britânico ou australiano?", "quizLv5Desc": "8 perguntas · o que um nativo diria de verdade?", "quizStart": "Começar", "quizBest": "Melhor {s}/{n}", "quizNoBest": "Ainda não jogou", "quizBack": "Voltar aos níveis", "quizQof": "{i} / {n}", "quizScore": "Pontos {s}", "quizPromptMeaning": "O que significa?", "quizPromptPhrase": "Qual frase você usa aqui?", "quizPromptWord": "Qual palavra significa “{m}”?", "quizPromptRegional": "Como alguém de {r} diria isso?", "quizPromptTextbook": "O que um nativo diria de verdade?", "quizCorrect": "Certo! 🎉", "quizWrong": "Quase — a resposta certa está destacada.", "quizNext": "Próxima →", "quizSeeResult": "Ver resultado →", "quizResultTitle": "Nível concluído!", "quizResultScore": "{s} / {n} certas", "quizResultPerfect": "Perfeito! Você fala como um local.", "quizResultGreat": "Excelente — seu inglês está evoluindo de verdade.", "quizResultGood": "Bom trabalho — revise os cartões SAMPLE e tente de novo.", "quizResultTry": "Bom começo — explore a aba e volte mais forte.", "quizShare": "Compartilhar resultado", "quizShareCopied": "Copiado para a área de transferência!", "quizPlayAgain": "Jogar de novo", "quizNextLevel": "Próximo nível →", "quizAllLevels": "← Todos os níveis", "quizShareTitle": "MalPop English — Quiz de Sobrevivência", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Pontuação perfeita", "quizRankGreat": "Quase perfeito", "quizRankGood": "Pronto para viajar", "quizRankLow": "Explorador iniciante", "proTitle": "MalPop Pro", "proSub": "Desbloqueie cada palavra, frase, padrão, cartão regional, cartão livro-vs-real, set de vibe e frase rizz PRO.", "priceMonthly": "Mensal", "priceMonthlySub": "Cancele quando quiser", "priceYearly": "Anual", "priceYearlySub": "Teste de 7 dias no lançamento · US$ 4,17/mês", "saveBadge": "ECONOMIZE 40%", "priceLifetime": "Vitalício de lançamento", "priceLifetimeSub": "Preço de lançamento · para sempre", "perMo": "/mês", "perYr": "/ano", "once": "uma vez", "proCta": "A Pro abre no lançamento no Google Play", "proFine": "Esta prévia web está aberta para navegar. A Pro é desbloqueada com o pagamento do Google Play quando o app for lançado.", "proNoteGeneric": "Os itens PRO são desbloqueados com o MalPop Pro no lançamento. Tudo marcado SAMPLE é seu para explorar agora.", "qaUnlock": "Prévia QA: desbloquear tudo neste aparelho", "qaLock": "Prévia QA: bloquear de novo", "proUnlockedToast": "Prévia Pro ligada — todo item PRO está desbloqueado.", "proLockedToast": "Prévia Pro desligada — limites SAMPLE restaurados.", "soonToast": "A Pro abre no lançamento — aproveite os itens SAMPLE por enquanto.", "close": "Fechar", "footTerms": "Termos: prévia educativa. Itens SAMPLE estão abertos; itens PRO são desbloqueados com o MalPop Pro. Todas as frases são conteúdo original, não copiadas de livros, programas ou editoras.", "footPrivacy": "Política de Privacidade", "footContact": "Contato", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.2", "ttsUnsupported": "A voz não está disponível neste navegador — leia o guia de pronúncia em voz alta.", "loop3": "🔁 3x", "loop3Aria": "Tocar 3 vezes: 1.0x, 0.8x, 1.0x", "loopStopAria": "Parar repetição", "gsearchTitle": "🔍 Buscar tudo", "gsearchPh": "Busque em inglês ou no seu idioma…", "gsearchHint": "{n} resultados em todas as abas", "gsearchEmpty": "Sem resultados — tente outra palavra.", "gsearchStart": "Digite uma palavra em inglês ou no seu idioma para buscar em todas as abas de uma vez.", "gsearchGo": "Abrir aba", "gsPron": "🔤 Sons", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Padrões", "gsSurvival": "🧳 Sobrevivência", "gsRegional": "🌍 US vs UK", "gsTextbook": "📚 Livro vs Real", "srcPron": "Sons", "srcVocab": "Vocab", "srcSurvival": "Sobrevivência", "srcPatterns": "Padrões", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "US vs UK", "srcTextbook": "Livro vs Real", "srcQuiz": "Quiz", "proNoteVocab": "As palavras PRO ({vocP} de {voc}) desbloqueiam com o MalPop Pro. {vocS} palavras SAMPLE estão abertas agora.", "proNoteVibe": "Os sets de vibe PRO ({vbP} de {vb}) desbloqueiam com o MalPop Pro. {vbS} sets SAMPLE — o primeiro de cada categoria — estão abertos agora.", "proNoteRizz": "As frases Rizz PRO ({rzP} de {rz}) abrem com o MalPop Pro. As {rzS} frases SAMPLE (4 por grupo) já estão abertas.", "proNotePatterns": "Os padrões PRO ({patP} de {pat}) desbloqueiam com o MalPop Pro. {patS} padrões SAMPLE estão abertos agora.", "proNoteSurvival": "As frases PRO ({survP} de {surv}) desbloqueiam com o MalPop Pro. {survS} frases SAMPLE — 6 por categoria — estão abertas agora.", "proNoteRegional": "Os cartões regionais PRO ({rgP} de {rg}) desbloqueiam com o MalPop Pro. {rgS} cartões SAMPLE — 6 por região — estão abertos agora.", "proNoteTextbook": "Os cartões livro-vs-real PRO ({tbP} de {tb}) desbloqueiam com o MalPop Pro. {tbS} cartões SAMPLE estão abertos agora.", "proF8t": "Vocab · Padrões · Sobrevivência · Regiões · Livro vs Real — cada cartão PRO", "proF8s": "Itens SAMPLE estão abertos agora", "emgTitle": "Números de emergência — toque para ligar", "emg911": "EUA · Polícia · Bombeiros · Ambulância", "emg999": "Reino Unido · Emergência (Polícia · Bombeiros · Ambulância)", "emg112": "Europa e Reino Unido · Emergência", "emgNote": "Toque para ligar direto do celular. Se você estiver em perigo agora, ligue primeiro para o número de emergência local.", "ewTitle": "Papel de parede de emergência de viagem 9:16", "ewSub": "Tamanho de tela de bloqueio (1080×1920) com os números de emergência, suas alergias e o endereço do hotel — salvo em PNG.", "ewPeanut": "Sem amendoim", "ewPork": "Sem carne de porco", "ewShellfish": "Sem frutos do mar", "ewMild": "Pouco apimentado", "ewVeg": "Vegetariano", "ewPlacePh": "Hotel ou endereço (opcional)", "ewGen": "Criar papel de parede · salvar PNG", "ewPreviewAlt": "Prévia do papel de parede de emergência", "ewSavedToast": "Papel de parede de emergência PNG salvo.", "ewDownload": "Salvar PNG", "ewShare": "Compartilhar", "ewShareTitle": "Compartilhar papel de parede de emergência de viagem", "pronCount": "{n} sons", "pronCountOne": "1 som", "questAria": "Curso diário de 3 minutos", "questTitle": "🔥 Curso de 3 minutos de hoje", "questProgress": "{n} / 3 feitos", "questListen": "Ouvir 3×", "questSave": "Salvar ou revisar 1", "questQuiz": "Completar 1 quiz", "questDoneMsg": "🎉 Malpopi: curso de 3 minutos de hoje concluído! Até amanhã.", "questStreak": "🔥 Sequência de {n} dias", "questStreakZero": "🔥 Comece hoje", "questFreezeTitle": "Congelamento semanal da sequência — recarrega toda segunda-feira e é usado sozinho se você faltar um dia", "questWeekAria": "Calendário de chamas desta semana", "questDays": "S,T,Q,Q,S,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Revisão", "questSrsDue": "Revisão de hoje: {n}", "questNoDue": "Nada para revisar", "srsKicker": "🔁 CADERNO DE REVISÃO · 1 · 3 · 7 · 14 DIAS", "srsTitle": "Vamos nos ver de novo", "srsSub": "Os cards que você errar ou salvar voltam no dia certo — 1, 3, 7 e 14 dias depois.", "srsEmptyTitle": "Nada para revisar ainda", "srsEmptyBody": "Toque em ＋ Revisão em qualquer card ou erre uma questão do quiz — aparece aqui automaticamente.", "srsDue": "Revisão de hoje: {n}", "srsTotal": "{n} no seu caderno", "srsProgress": "{i} / {n}", "srsShow": "Ver significado", "srsGood": "Lembrei ✓", "srsForgot": "Ainda não ✗", "srsNext": "Próxima revisão: em {n} dia(s)", "srsWrongNote": "Sem problema — nos vemos de novo amanhã.", "srsDoneTitle": "Revisão concluída!", "srsDoneBody": "{n} cards revisados hoje.", "srsClose": "Concluir", "srsMore": "Revisar mais", "srsLimit": "Hoje você já revisou {n} cards — com Pro é ilimitado.", "srsAdd": "＋ Revisão", "srsAdded": "✓ Revisão", "srsAddAria": "Adicionar ao caderno de revisão", "srsToast": "Adicionado ao caderno de revisão — primeira revisão em 1 dia.", "srsAlready": "Este card já está no caderno de revisão.", "srsStep": "Etapa {b}/4 · próxima em {d} dias", "srsFront": "Lembre o significado", "proNoteSrs": "Caderno de revisão: até 10 revisões por dia — com Pro é ilimitado.", "proF9t": "Caderno de revisão (1 · 3 · 7 · 14 dias) — ilimitado", "proF9s": "10 revisões por dia para testar · ilimitado com Pro", "tqLaunch": "🌡️ Quiz do Vibe Lab", "tqKicker": "🌡️ LAB DE TOM · QUIZ DE TEMPERATURA", "tqTitle": "Qual é a temperatura?", "tqSub": "Leia a situação e escolha o inglês certo — os erros vão direto para o seu caderno de revisão.", "tqQTemp": "Qual é a temperatura desta frase?", "tqQPick": "Escolha o inglês que combina com esta temperatura", "tqSituation": "Situação", "tqCorrect": "Certo!", "tqWrong": "Quase — a resposta certa está destacada.", "tqWhy": "👃 Ponto de nuance", "tqCompare": "As 3 temperaturas", "tqSaveSet": "⭐ Salvar este conjunto", "tqSavedSet": "✓ Salvo na Revisão", "tqNext": "Próxima →", "tqSeeResult": "Ver resultado", "tqDoneTitle": "Vibe Lab concluído!", "tqDoneScore": "{s} de {n} certas", "tqDoneBest": "Melhor de hoje: {n} / 5", "tqPractice": "Praticar mais 5 (Pro)", "tqClose": "Concluir", "tqDaily": "Hoje: {n} / 5 respondidas · Pro ilimitado", "tqLimitTitle": "Você terminou as 5 perguntas de hoje", "tqLimitBody": "O Pro libera rodadas ilimitadas nas {vb} situações.", "tqWrongAdded": "Adicionado ao seu caderno de revisão.", "tqSayIn": "Como dizer em {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Salvo no caderno de revisão.", "proNoteToneQuiz": "Tone Lab: 5 perguntas por dia — Pro adiciona prática ilimitada nos {vb} conjuntos.", "proF10t": "Quiz do Vibe Lab — prática ilimitada", "proF10s": "5 perguntas por dia · {vb} situações · ilimitado com Pro", "micAria": "Buscar com microfone", "micStopAria": "Parar microfone", "micHint": "🎙️ Fale no microfone", "micListening": "Ouvindo… fale agora", "micUnsupported": "Este navegador não suporta busca por voz.", "micDenied": "A permissão do microfone foi negada.", "micError": "Erro no microfone — tente de novo.", "micNoSpeech": "Não ouvi direito — tente de novo.", "micResultToast": "Busca por voz: “{q}”", "handsfreeBtn": "🎧 Escuta mãos livres", "handsfreeStop": "Parar mãos livres", "handsfreeNow": "Tocando · {i}/{n}", "handsfreeNextAria": "Próximo", "handsfreeCloseAria": "Fechar player", "handsfreeDone": "Fim da escuta! Muito bem.", "handsfreeEmpty": "Não há frases para ouvir nesta lista.", "handsfreeTrialToast": "As 3 frases de teste acabaram — no Pro é ilimitado.", "proNoteMic": "🎙️ A busca por voz com microfone é exclusiva do MalPop Pro — o reconhecimento em 10 idiomas preenche a busca na hora.", "proNoteHandsfree": "🎧 A escuta mãos livres é ilimitada no Pro — sem Pro, você ouve 3 frases de teste e o aviso do Pro abre.", "klookTitle": "🎟️ Bilhetes de viagem e passeios · Klook", "klookSub": "Trens do aeroporto, ingressos, passeios de um dia e eSIM — reserve no Klook.", "klookBtn": "🎟️ Reserve no Klook ↗", "klookNote": "Link de afiliado: podemos receber uma pequena comissão sem custo extra para você.", "vocLoading": "Carregando palavras…", "tabBusiness": "💼 Negócios ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Conectores ({gw})", "bizTitle": "Inglês de negócios — {bz} frases", "bizSub": "E-mail, reuniões, agenda, negociação e tratamento: 5 categorias × 40. 🔊 ouvir, ⭐ salvar, 🔁 revisar.", "bizTipTag": "Como usar", "proNoteBusiness": "As frases PRO ({bzP} de {bz}) abrem com o MalPop Pro. As {bzS} SAMPLE (4 por categoria) já aparecem.", "humTitle": "Humor e entrelinhas — {hm}", "humSub": "O que se diz e o que se quer dizer: não suave, atenuação, ironia, brincadeira, expressões e entrelinhas, com dica de leitura.", "humSaid": "Eles dizem", "humLiteral": "Sentido literal", "humReal": "Sentido real", "humNunchi": "Dica para entender", "proNoteHumor": "As entradas PRO ({hmP} de {hm}) abrem com o MalPop Pro. As {hmS} SAMPLE (5 por categoria) já aparecem.", "litTitle": "Literal → natural — {lt} pares", "litSub": "❌ Tradução literal, Konglish, estilo livro → ✅ inglês natural, com o motivo em uma linha.", "litWrong": "Literal (soa estranho)", "litRight": "Inglês natural", "litWhy": "Por quê", "litCount": "{n} pares", "litCountOne": "1 par", "proNoteLiteral": "Os pares PRO ({ltP} de {lt}) abrem com o MalPop Pro. Os {ltS} SAMPLE (4 por categoria) já aparecem.", "connTitle": "Conectores, conjunções e advérbios — {gw}", "connSub": "actually, though, however, by the way, kind of, anyway… 315 palavras que ligam frases, com explicação simples e exemplo.", "connGuideTitle": "🔗 O que são conectores?", "connGuideBody": "São como cola entre duas frases. Só de saber um já deixa sua fala bem mais natural.", "connEasy": "Em palavras simples", "connExample": "Exemplo", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "As palavras PRO ({gwP} de {gw}) abrem com o MalPop Pro. As {gwS} SAMPLE (3 por categoria) já aparecem.", "gsBusiness": "💼 Negócios", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Inglês natural", "gsConnectors": "🔗 Conectores", "srcBusiness": "Negócios", "srcHumor": "Humor", "srcLiteral": "Inglês natural", "srcConnectors": "Conectores", "tabDrama": "🎬 Séries ({dr})", "dramaTitle": "Inglês de séries — {dr} falas", "dramaSub": "Sitcom, escritório, romance, conflito, investigação e reação: 6 gêneros × 100 falas. Inglês falado 100% original estilo série — com dica de pronúncia, sentido e situação.", "dramaSay": "Dica de pronúncia · ligação", "dramaMeaning": "Sentido", "dramaSit": "Quando usar", "proNoteDrama": "As falas PRO de séries ({drP} de {dr}) abrem com o MalPop Pro. As {drS} falas SAMPLE (5 por gênero) já estão liberadas.", "gsDrama": "🎬 Séries", "srcDrama": "Séries"}
  };

  /* ═══════════════ v2.3 i18n — 📚 Vocab 5,000 · 🃏 3D swipe flashcard (10 UI languages) ═══════════════ */
  var I18N_V23 = {"ko":{"wpText":"en.malpop.com · v2.3","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.3","vocSub":"30개 카테고리 · 고빈도 단어 {voc}개. 🔊로 단어를 듣고 예문을 1.0x·0.8x로 들어 보세요. ⭐ 저장 · 🃏 3D 플래시카드.","vocModeList":"📋 목록","vocModeFlash":"🃏 플래시카드","vocFlashConfused":"아직 헷갈려","vocFlashGotIt":"외웠어!","vocFlashSwipeHint":"← 아직 헷갈려 · 외웠어! →","vocFlashSwipeAria":"카드를 왼쪽으로 밀면 아직 헷갈려, 오른쪽으로 밀면 외웠어로 넘어가요 — ← → 키도 돼요","vocFlashShuffle":"🔀 셔플","vocFlashAuto":"▶ 자동 재생","vocFlashAutoStop":"⏸ 자동 재생 멈춤","vocFlashProgAria":"카드 진행","vocFlashToolsAria":"플래시카드 도구","vocFlashAddedSrs":"복습 노트북에 담았어요 — 내일 다시 만나요.","vocFlashGotItToast":"외웠어! 다음 카드 →","vocFlashFlipHint":"탭해서 뒤집기","vocFlashPrev":"이전 카드","vocFlashNext":"다음 카드","vocViewAria":"단어장 보기","vocFlashHfLabel":"핸즈프리"},"ja":{"wpText":"en.malpop.com · v2.3","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.3","vocSub":"30カテゴリー · 頻出単語 {voc}語。🔊で単語を聞き、例文を1.0x/0.8xで聞きましょう。⭐ 保存 · 🃏 3Dフラッシュカード。","vocModeList":"📋 リスト","vocModeFlash":"🃏 フラッシュカード","vocFlashConfused":"まだ不安","vocFlashGotIt":"覚えた！","vocFlashSwipeHint":"← まだ不安 · 覚えた！ →","vocFlashSwipeAria":"カードを左にスワイプするとまだ不安、右にスワイプすると覚えた！に進みます — ← → キーも使えます","vocFlashShuffle":"🔀 シャッフル","vocFlashAuto":"▶ 自動再生","vocFlashAutoStop":"⏸ 自動再生を停止","vocFlashProgAria":"カードの進み具合","vocFlashToolsAria":"フラッシュカードツール","vocFlashAddedSrs":"復習ノートに追加しました — また明日。","vocFlashGotItToast":"覚えた！次のカード →","vocFlashFlipHint":"タップでめくる","vocFlashPrev":"前のカード","vocFlashNext":"次のカード","vocViewAria":"単語帳の表示","vocFlashHfLabel":"ハンズフリー"},"zh":{"wpText":"en.malpop.com · v2.3","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.3","vocSub":"30 个类别 · {voc} 个高频词。点 🔊 听单词，再用 1.0x / 0.8x 听例句。⭐ 收藏 · 🃏 3D 单词卡。","vocModeList":"📋 列表","vocModeFlash":"🃏 单词卡","vocFlashConfused":"还不太熟","vocFlashGotIt":"记住了！","vocFlashSwipeHint":"← 还不太熟 · 记住了！ →","vocFlashSwipeAria":"卡片向左滑是「还不太熟」，向右滑是「记住了！」— 也可用 ← → 键操作","vocFlashShuffle":"🔀 随机排序","vocFlashAuto":"▶ 自动播放","vocFlashAutoStop":"⏸ 停止自动播放","vocFlashProgAria":"卡片进度","vocFlashToolsAria":"单词卡工具","vocFlashAddedSrs":"已加入复习笔记本 — 明天再见一次。","vocFlashGotItToast":"记住了！下一张 →","vocFlashFlipHint":"点一下翻面","vocFlashPrev":"上一张","vocFlashNext":"下一张","vocViewAria":"单词库视图","vocFlashHfLabel":"免提"},"es":{"wpText":"en.malpop.com · v2.3","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.3","vocSub":"30 categorías · {voc} palabras frecuentes. Toca 🔊 para oír la palabra y el ejemplo a 1.0x o 0.8x. ⭐ guarda · 🃏 tarjetas 3D.","vocModeList":"📋 Lista","vocModeFlash":"🃏 Tarjeta","vocFlashConfused":"Aún dudo","vocFlashGotIt":"¡Lo sé!","vocFlashSwipeHint":"← Aún dudo · ¡Lo sé! →","vocFlashSwipeAria":"Desliza la tarjeta a la izquierda para «Aún dudo» y a la derecha para «¡Lo sé!» — también puedes usar ← →","vocFlashShuffle":"🔀 Mezclar","vocFlashAuto":"▶ Reproducción auto","vocFlashAutoStop":"⏸ Detener auto","vocFlashProgAria":"Progreso de tarjetas","vocFlashToolsAria":"Herramientas de tarjetas","vocFlashAddedSrs":"Añadida al cuaderno de repaso — nos vemos mañana.","vocFlashGotItToast":"¡Lo sé! Siguiente tarjeta →","vocFlashFlipHint":"Toca para girar","vocFlashPrev":"Tarjeta anterior","vocFlashNext":"Tarjeta siguiente","vocViewAria":"Vista de vocabulario","vocFlashHfLabel":"Manos libres"},"vi":{"wpText":"en.malpop.com · v2.3","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.3","vocSub":"30 chủ đề · {voc} từ thường gặp. Chạm 🔊 để nghe từ, rồi nghe câu ví dụ ở 1.0x hoặc 0.8x. ⭐ lưu · 🃏 thẻ 3D.","vocModeList":"📋 Danh sách","vocModeFlash":"🃏 Thẻ nhớ","vocFlashConfused":"Còn phân vân","vocFlashGotIt":"Đã thuộc!","vocFlashSwipeHint":"← Còn phân vân · Đã thuộc! →","vocFlashSwipeAria":"Vuốt thẻ sang trái nếu còn phân vân, sang phải nếu đã thuộc — hoặc dùng phím ← →","vocFlashShuffle":"🔀 Xáo trộn","vocFlashAuto":"▶ Tự động phát","vocFlashAutoStop":"⏸ Dừng tự động","vocFlashProgAria":"Tiến độ thẻ","vocFlashToolsAria":"Công cụ thẻ nhớ","vocFlashAddedSrs":"Đã vào Sổ ôn tập — mai gặp lại nhé.","vocFlashGotItToast":"Đã thuộc! Thẻ tiếp theo →","vocFlashFlipHint":"Chạm để lật","vocFlashPrev":"Thẻ trước","vocFlashNext":"Thẻ tiếp","vocViewAria":"Chế độ xem từ vựng","vocFlashHfLabel":"Rảnh tay"},"th":{"wpText":"en.malpop.com · v2.3","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.3","vocSub":"30 หมวด · {voc} คำที่ใช้บ่อย แตะ 🔊 เพื่อฟังคำ แล้วฟังประโยคตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึก · 🃏 บัตรคำ 3D","vocModeList":"📋 รายการ","vocModeFlash":"🃏 แฟลชการ์ด","vocFlashConfused":"ยังไม่แน่ใจ","vocFlashGotIt":"จำได้แล้ว!","vocFlashSwipeHint":"← ยังไม่แน่ใจ · จำได้แล้ว! →","vocFlashSwipeAria":"ปัดการ์ดไปทางซ้ายสำหรับยังไม่แน่ใจ ไปทางขวาสำหรับจำได้แล้ว — หรือใช้ปุ่ม ← →","vocFlashShuffle":"🔀 สุ่ม","vocFlashAuto":"▶ เล่นอัตโนมัติ","vocFlashAutoStop":"⏸ หยุดเล่นอัตโนมัติ","vocFlashProgAria":"ความคืบหน้าการ์ด","vocFlashToolsAria":"เครื่องมือแฟลชการ์ด","vocFlashAddedSrs":"เพิ่มในสมุดทบทวนแล้ว — เจอกันพรุ่งนี้","vocFlashGotItToast":"จำได้แล้ว! การ์ดถัดไป →","vocFlashFlipHint":"แตะเพื่อพลิก","vocFlashPrev":"การ์ดก่อนหน้า","vocFlashNext":"การ์ดถัดไป","vocViewAria":"มุมมองคำศัพท์","vocFlashHfLabel":"แฮนด์ฟรี"},"fr":{"wpText":"en.malpop.com · v2.3","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.3","vocSub":"30 catégories · {voc} mots fréquents. Touchez 🔊 pour entendre le mot, puis l’exemple à 1.0x ou 0.8x. ⭐ garde · 🃏 cartes 3D.","vocModeList":"📋 Liste","vocModeFlash":"🃏 Flashcard","vocFlashConfused":"Encore hésitant","vocFlashGotIt":"C’est acquis !","vocFlashSwipeHint":"← Encore hésitant · C’est acquis ! →","vocFlashSwipeAria":"Glisse la carte à gauche pour Encore hésitant, à droite pour C’est acquis ! — ou utilise les touches ← →","vocFlashShuffle":"🔀 Mélanger","vocFlashAuto":"▶ Lecture auto","vocFlashAutoStop":"⏸ Arrêter l’auto","vocFlashProgAria":"Progression des cartes","vocFlashToolsAria":"Outils de cartes","vocFlashAddedSrs":"Ajouté au carnet de révision — à demain.","vocFlashGotItToast":"C’est acquis ! Carte suivante →","vocFlashFlipHint":"Appuie pour retourner","vocFlashPrev":"Carte précédente","vocFlashNext":"Carte suivante","vocViewAria":"Vue du vocabulaire","vocFlashHfLabel":"Mains libres"},"de":{"wpText":"en.malpop.com · v2.3","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.3","vocSub":"30 Kategorien · {voc} häufige Wörter. Tippe 🔊 für das Wort und höre dann den Beispielsatz bei 1.0x oder 0.8x. ⭐ speichert · 🃏 3D-Karteikarten.","vocModeList":"📋 Liste","vocModeFlash":"🃏 Karteikarte","vocFlashConfused":"Noch unsicher","vocFlashGotIt":"Gelernt!","vocFlashSwipeHint":"← Noch unsicher · Gelernt! →","vocFlashSwipeAria":"Wische die Karte links für Noch unsicher, rechts für Gelernt — oder nutze ← →","vocFlashShuffle":"🔀 Mischen","vocFlashAuto":"▶ Autoplay","vocFlashAutoStop":"⏸ Autoplay stoppen","vocFlashProgAria":"Kartenfortschritt","vocFlashToolsAria":"Karteikarten-Werkzeuge","vocFlashAddedSrs":"Zum Wiederholungsheft hinzugefügt — bis morgen.","vocFlashGotItToast":"Gelernt! Nächste Karte →","vocFlashFlipHint":"Tippen zum Umdrehen","vocFlashPrev":"Vorherige Karte","vocFlashNext":"Nächste Karte","vocViewAria":"Wortschatz-Ansicht","vocFlashHfLabel":"Freisprechen"},"id":{"wpText":"en.malpop.com · v2.3","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.3","vocSub":"30 kategori · {voc} kata yang sering dipakai. Ketuk 🔊 untuk mendengar katanya, lalu contohnya di 1.0x atau 0.8x. ⭐ simpan · 🃏 kartu flash 3D.","vocModeList":"📋 Daftar","vocModeFlash":"🃏 Kartu Flash","vocFlashConfused":"Masih bingung","vocFlashGotIt":"Sudah hafal!","vocFlashSwipeHint":"← Masih bingung · Sudah hafal! →","vocFlashSwipeAria":"Geser kartu ke kiri untuk Masih bingung, ke kanan untuk Sudah hafal — atau pakai tombol ← →","vocFlashShuffle":"🔀 Acak","vocFlashAuto":"▶ Putar otomatis","vocFlashAutoStop":"⏸ Hentikan otomatis","vocFlashProgAria":"Kemajuan kartu","vocFlashToolsAria":"Alat kartu flash","vocFlashAddedSrs":"Masuk Buku Ulasan — ketemu lagi besok.","vocFlashGotItToast":"Sudah hafal! Kartu berikutnya →","vocFlashFlipHint":"Ketuk untuk membalik","vocFlashPrev":"Kartu sebelumnya","vocFlashNext":"Kartu berikutnya","vocViewAria":"Tampilan kosakata","vocFlashHfLabel":"Tanpa tangan"},"pt":{"wpText":"en.malpop.com · v2.3","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.3","vocSub":"30 categorias · {voc} palavras frequentes. Toque em 🔊 para ouvir a palavra e depois o exemplo em 1.0x ou 0.8x. ⭐ guarda · 🃏 cartões 3D.","vocModeList":"📋 Lista","vocModeFlash":"🃏 Cartão Flash","vocFlashConfused":"Ainda confuso","vocFlashGotIt":"Decorei!","vocFlashSwipeHint":"← Ainda confuso · Decorei! →","vocFlashSwipeAria":"Deslize o cartão para a esquerda para Ainda confuso e para a direita para Decorei — ou use ← →","vocFlashShuffle":"🔀 Embaralhar","vocFlashAuto":"▶ Reprodução automática","vocFlashAutoStop":"⏸ Parar automático","vocFlashProgAria":"Progresso dos cartões","vocFlashToolsAria":"Ferramentas de cartões","vocFlashAddedSrs":"Adicionado ao caderno de revisão — até amanhã.","vocFlashGotItToast":"Decorei! Próximo cartão →","vocFlashFlipHint":"Toque para virar","vocFlashPrev":"Cartão anterior","vocFlashNext":"Próximo cartão","vocViewAria":"Visualização do vocabulário","vocFlashHfLabel":"Mãos livres"}};
  Object.keys(I18N_V23).forEach(function (l) {
    if (!I18N[l]) return;
    Object.keys(I18N_V23[l]).forEach(function (k) { I18N[l][k] = I18N_V23[l][k]; });
  });

  /* ═══════════════ v2.4 i18n — Sound Cheat Sheet 150 (10 UI languages) ═══════════════ */
  var I18N_V24 = {"ko":{"wpText":"en.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.4","pronSub":"모음·자음·TH·R/L·V/B·F/P·F/V + 연음·축약·강세·미국 vs 영국 발음 — 실전 발음 150개.","pronMean":"뜻"},"ja":{"wpText":"en.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.4","pronSub":"母音・子音・TH・R/L・V/B・F/P・F/V ＋ 連結・短縮・強勢・アメリカ vs イギリス発音 — 実戦の発音150。","pronMean":"意味"},"zh":{"wpText":"en.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.4","pronSub":"元音·辅音·TH·R/L·V/B·F/P·F/V ＋ 连读·缩略·重音·美式 vs 英式发音 — 实战发音 150 条。","pronMean":"字义"},"es":{"wpText":"en.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.4","pronSub":"Vocales · consonantes · TH · R/L · V/B · F/P · F/V + enlace, reducciones, acento y EE. UU. vs Reino Unido — 150 sonidos reales.","pronMean":"Significado"},"vi":{"wpText":"en.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.4","pronSub":"Nguyên âm · phụ âm · TH · R/L · V/B · F/P · F/V + nối âm, rút gọn, trọng âm và Mỹ vs Anh — 150 âm thực chiến.","pronMean":"Nghĩa"},"th":{"wpText":"en.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.4","pronSub":"สระ · พยัญชนะ · TH · R/L · V/B · F/P · F/V + การเชื่อมเสียง การย่อคำ การเน้นเสียง และอเมริกา vs อังกฤษ — 150 เสียงใช้จริง","pronMean":"ความหมาย"},"fr":{"wpText":"en.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.4","pronSub":"Voyelles · consonnes · TH · R/L · V/B · F/P · F/V + liaison, réductions, accent et États-Unis vs Royaume-Uni — 150 sons.","pronMean":"Sens"},"de":{"wpText":"en.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.4","pronSub":"Vokale · Konsonanten · TH · R/L · V/B · F/P · F/V + Binden, Verkürzungen, Betonung und USA vs UK — 150 Laute.","pronMean":"Bedeutung"},"id":{"wpText":"en.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.4","pronSub":"Vokal · konsonan · TH · R/L · V/B · F/P · F/V + penyambungan, pemendekan, tekanan, dan AS vs Inggris — 150 bunyi.","pronMean":"Arti"},"pt":{"wpText":"en.malpop.com · v2.4","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.4","pronSub":"Vogais · consoantes · TH · R/L · V/B · F/P · F/V + ligação, reduções, acento e EUA vs Reino Unido — 150 sons.","pronMean":"Significado"}};
  Object.keys(I18N_V24).forEach(function (l) {
    if (!I18N[l]) return;
    Object.keys(I18N_V24[l]).forEach(function (k) { I18N[l][k] = I18N_V24[l][k]; });
  });

  /* ═══════════════ v2.5 i18n — 📚 Vocab 6,000 (40 categories) · 🧳 Survival 1,235 (16 situations) (10 UI languages) ═══════════════ */
  var I18N_V25 = {"ko":{"wpText":"en.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.5","vocSub":"40개 카테고리 · 고빈도 단어 {voc}개. 🔊로 단어를 듣고 예문을 1.0x·0.8x로 들어 보세요. ⭐ 저장 · 🃏 3D 플래시카드.","survSub":"16가지 실제 상황 — 공항, 입국심사, 호텔, 식당, 택시, 카페, 쇼핑, 병원, 긴급, 교통·우버·지하철, 전화·예약, 은행·환전, 약국, 관광·투어, 렌터카·운전, 분실·경찰 신고. 🔊 듣기, 🐢 천천히, ⭐ 저장."},"ja":{"wpText":"en.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.5","vocSub":"40カテゴリー · 頻出単語 {voc}語。🔊で単語を聞き、例文を1.0x/0.8xで聞きましょう。⭐ 保存 · 🃏 3Dフラッシュカード。","survSub":"16のリアルな場面 — 空港、入国審査、ホテル、レストラン、タクシー、カフェ、買い物、病院、緊急、交通・Uber・地下鉄、電話・予約、銀行・両替、薬局、観光・ツアー、レンタカー・運転、紛失・警察への届け出。🔊聞く、🐢ゆっくり、⭐保存。"},"zh":{"wpText":"en.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.5","vocSub":"40 个类别 · {voc} 个高频词。点 🔊 听单词，再用 1.0x / 0.8x 听例句。⭐ 收藏 · 🃏 3D 单词卡。","survSub":"16 个真实情境 — 机场、入境、酒店、餐厅、出租车、咖啡店、购物、医院、紧急、交通·网约车·地铁、电话·预订、银行·换汇、药房、观光·游览、租车·驾驶、失物招领·报警。点 🔊 听，🐢 慢速，⭐ 收藏。"},"es":{"wpText":"en.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.5","vocSub":"40 categorías · {voc} palabras frecuentes. Toca 🔊 para oír la palabra y el ejemplo a 1.0x o 0.8x. ⭐ guarda · 🃏 tarjetas 3D.","survSub":"16 situaciones reales — aeropuerto, inmigración, hotel, restaurante, taxi, café, compras, hospital, emergencia, transporte, teléfono y reservas, banco y cambio, farmacia, turismo y tours, alquiler de coches, objetos perdidos y policía. Toca 🔊 para escuchar, 🐢 lento, ⭐ para guardar."},"vi":{"wpText":"en.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.5","vocSub":"40 chủ đề · {voc} từ thường gặp. Chạm 🔊 để nghe từ, rồi nghe câu ví dụ ở 1.0x hoặc 0.8x. ⭐ lưu · 🃏 thẻ 3D.","survSub":"16 tình huống thật — sân bay, nhập cảnh, khách sạn, nhà hàng, taxi, quán cà phê, mua sắm, bệnh viện, khẩn cấp, giao thông, điện thoại và đặt chỗ, ngân hàng và đổi tiền, hiệu thuốc, tham quan và tour, thuê xe, thất lạc và cảnh sát. Chạm 🔊 để nghe, 🐢 chậm, ⭐ để lưu."},"th":{"wpText":"en.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.5","vocSub":"40 หมวด · {voc} คำที่ใช้บ่อย แตะ 🔊 เพื่อฟังคำ แล้วฟังประโยคตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึก · 🃏 บัตรคำ 3D","survSub":"16 สถานการณ์จริง — สนามบิน ตรวจคนเข้าเมือง โรงแรม ร้านอาหาร แท็กซี่ คาเฟ่ ช้อปปิ้ง โรงพยาบาล เหตุฉุกเฉิน การเดินทาง โทรศัพท์และการจอง ธนาคารและแลกเงิน ร้านขายยา เที่ยวชมและทัวร์ รถเช่า ของหายและตำรวจ แตะ 🔊 ฟัง, 🐢 ช้า, ⭐ บันทึก"},"fr":{"wpText":"en.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.5","vocSub":"40 catégories · {voc} mots fréquents. Touchez 🔊 pour entendre le mot, puis l’exemple à 1.0x ou 0.8x. ⭐ garde · 🃏 cartes 3D.","survSub":"16 situations réelles — aéroport, douane, hôtel, restaurant, taxi, café, achats, hôpital, urgence, transports, téléphone et réservations, banque et change, pharmacie, visites et excursions, location de voiture, objets perdus et police. Touche 🔊 pour écouter, 🐢 lent, ⭐ pour garder."},"de":{"wpText":"en.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.5","vocSub":"40 Kategorien · {voc} häufige Wörter. Tippe 🔊 für das Wort und höre dann den Beispielsatz bei 1.0x oder 0.8x. ⭐ speichert · 🃏 3D-Karteikarten.","survSub":"16 echte Situationen — Flughafen, Einreise, Hotel, Restaurant, Taxi, Café, Einkaufen, Krankenhaus, Notfall, Verkehr, Telefon und Reservierung, Bank und Geldwechsel, Apotheke, Besichtigung und Touren, Mietwagen, Fundbüro und Polizei. Tippe 🔊 zum Hören, 🐢 langsam, ⭐ zum Speichern."},"id":{"wpText":"en.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.5","vocSub":"40 kategori · {voc} kata yang sering dipakai. Ketuk 🔊 untuk mendengar katanya, lalu contohnya di 1.0x atau 0.8x. ⭐ simpan · 🃏 kartu flash 3D.","survSub":"16 situasi nyata — bandara, imigrasi, hotel, restoran, taksi, kafe, belanja, rumah sakit, darurat, transportasi, telepon dan reservasi, bank dan penukaran uang, apotek, wisata dan tur, sewa mobil, barang hilang dan polisi. Ketuk 🔊 untuk dengar, 🐢 lambat, ⭐ simpan."},"pt":{"wpText":"en.malpop.com · v2.5","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.5","vocSub":"40 categorias · {voc} palavras frequentes. Toque em 🔊 para ouvir a palavra e depois o exemplo em 1.0x ou 0.8x. ⭐ guarda · 🃏 cartões 3D.","survSub":"16 situações reais — aeroporto, imigração, hotel, restaurante, táxi, café, compras, hospital, emergência, transporte, telefone e reservas, banco e câmbio, farmácia, turismo e passeios, aluguel de carro, achados e perdidos e polícia. Toque em 🔊 para ouvir, 🐢 lento, ⭐ para salvar."}};
  Object.keys(I18N_V25).forEach(function (l) {
    if (!I18N[l]) return;
    Object.keys(I18N_V25[l]).forEach(function (k) { I18N[l][k] = I18N_V25[l][k]; });
  });

  /* ═══════════════ v2.7 i18n — 📚 Vocab 7,500 (55 categories) · 🧳 Survival 2,000 (31 situations) · 🧩 Patterns 3,735 · smart voice no-voice toast (10 UI languages) ═══════════════ */
  var I18N_V27 = {"ko":{"wpText":"en.malpop.com · v2.7","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.7","vocSub":"55개 카테고리 · 고빈도 단어 {voc}개. 🔊로 단어를 듣고 예문을 1.0x·0.8x로 들어 보세요. ⭐ 저장 · 🃏 3D 플래시카드.","survSub":"31가지 실제 상황 — 공항·입국·호텔·식당·택시·카페·쇼핑·병원·긴급·교통·전화·은행·약국·관광·렌터카·분실·해변·캠핑·스파·영화관·우체국·미용실·세탁·유심·배달·아이 동반·반려동물·어학원·이웃·날씨·경기장. 🔊 듣기, 🐢 천천히, ⭐ 저장.","ttsNoVoice":"이 기기에서 쓸 수 있는 음성이 없어요 — 발음 가이드를 소리 내어 읽어 보세요."},"ja":{"wpText":"en.malpop.com · v2.7","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.7","vocSub":"55カテゴリー · 頻出単語 {voc}語。🔊で単語を聞き、例文を1.0x/0.8xで聞きましょう。⭐ 保存 · 🃏 3Dフラッシュカード。","survSub":"31のリアルな場面 — 空港、入国審査、ホテル、レストラン、タクシー、カフェ、買い物、病院、緊急、交通、電話、銀行、薬局、観光、レンタカー、紛失、ビーチ、キャンプ、スパ、映画館、郵便局、美容室、コインランドリー、SIM、デリバリー、子ども連れ、ペット、語学学校、ご近所、天気、スタジアム。🔊聞く、🐢ゆっくり、⭐保存。","ttsNoVoice":"この端末で使える音声がありません — 発音ガイドを声に出して読んでみてください。"},"zh":{"wpText":"en.malpop.com · v2.7","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.7","vocSub":"55 个类别 · {voc} 个高频词。点 🔊 听单词，再用 1.0x / 0.8x 听例句。⭐ 收藏 · 🃏 3D 单词卡。","survSub":"31 个真实情境 — 机场、入境、酒店、餐厅、出租车、咖啡店、购物、医院、紧急、交通、电话、银行、药房、观光、租车、失物、海滩、露营、按摩水疗、电影院、邮局、美发店、自助洗衣、手机卡、外卖、带孩子、宠物、语言学校、邻里、天气、体育场。点 🔊 听，🐢 慢速，⭐ 收藏。","ttsNoVoice":"这台设备上没有可用的语音 — 请大声朗读发音指南吧。"},"es":{"wpText":"en.malpop.com · v2.7","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.7","vocSub":"55 categorías · {voc} palabras frecuentes. Toca 🔊 para oír la palabra y el ejemplo a 1.0x o 0.8x. ⭐ guarda · 🃏 tarjetas 3D.","survSub":"31 situaciones reales — aeropuerto, inmigración, hotel, restaurante, taxi, café, compras, hospital, emergencia, transporte, teléfono, banco, farmacia, turismo, alquiler de coches, objetos perdidos, playa, camping, spa, cine, correos, peluquería, lavandería, SIM, delivery, viajar con niños, mascotas, escuela de idiomas, vecinos, clima, estadio. Toca 🔊 para escuchar, 🐢 lento, ⭐ para guardar.","ttsNoVoice":"No hay voces disponibles en este dispositivo — lee la guía de pronunciación en voz alta."},"vi":{"wpText":"en.malpop.com · v2.7","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.7","vocSub":"55 chủ đề · {voc} từ thường gặp. Chạm 🔊 để nghe từ, rồi nghe câu ví dụ ở 1.0x hoặc 0.8x. ⭐ lưu · 🃏 thẻ 3D.","survSub":"31 tình huống thật — sân bay, nhập cảnh, khách sạn, nhà hàng, taxi, quán cà phê, mua sắm, bệnh viện, khẩn cấp, giao thông, điện thoại, ngân hàng, hiệu thuốc, tham quan, thuê xe, thất lạc, bãi biển, cắm trại, spa, rạp phim, bưu điện, tiệm tóc, giặt là, SIM, giao đồ ăn, đi cùng trẻ em, thú cưng, trường ngoại ngữ, hàng xóm, thời tiết, sân vận động. Chạm 🔊 để nghe, 🐢 chậm, ⭐ để lưu.","ttsNoVoice":"Thiết bị này không có giọng đọc khả dụng — hãy đọc to hướng dẫn phát âm nhé."},"th":{"wpText":"en.malpop.com · v2.7","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.7","vocSub":"55 หมวด · {voc} คำที่ใช้บ่อย แตะ 🔊 เพื่อฟังคำ แล้วฟังประโยคตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึก · 🃏 บัตรคำ 3D","survSub":"31 สถานการณ์จริง — สนามบิน ตรวจคนเข้าเมือง โรงแรม ร้านอาหาร แท็กซี่ คาเฟ่ ช้อปปิ้ง โรงพยาบาล เหตุฉุกเฉิน การเดินทาง โทรศัพท์ ธนาคาร ร้านขายยา เที่ยวชม รถเช่า ของหาย ชายหาด แคมป์ปิ้ง สปา โรงหนัง ไปรษณีย์ ร้านทำผม ซักผ้า ซิม เดลิเวอรี พาเด็กเที่ยว สัตว์เลี้ยง โรงเรียนภาษา เพื่อนบ้าน อากาศ สนามกีฬา แตะ 🔊 ฟัง, 🐢 ช้า, ⭐ บันทึก","ttsNoVoice":"อุปกรณ์นี้ไม่มีเสียงอ่านที่ใช้ได้ — ลองอ่านคู่มือการออกเสียงออกเสียงดัง ๆ"},"fr":{"wpText":"en.malpop.com · v2.7","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.7","vocSub":"55 catégories · {voc} mots fréquents. Touchez 🔊 pour entendre le mot, puis l’exemple à 1.0x ou 0.8x. ⭐ garde · 🃏 cartes 3D.","survSub":"31 situations réelles — aéroport, douane, hôtel, restaurant, taxi, café, achats, hôpital, urgence, transports, téléphone, banque, pharmacie, visites, location de voiture, objets perdus, plage, camping, spa, cinéma, poste, coiffeur, laverie, SIM, livraison, enfants, animaux, école de langues, voisins, météo, stade. Touche 🔊 pour écouter, 🐢 lent, ⭐ pour garder.","ttsNoVoice":"Aucune voix n’est disponible sur cet appareil — lis le guide de prononciation à voix haute."},"de":{"wpText":"en.malpop.com · v2.7","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.7","vocSub":"55 Kategorien · {voc} häufige Wörter. Tippe 🔊 für das Wort und höre dann den Beispielsatz bei 1.0x oder 0.8x. ⭐ speichert · 🃏 3D-Karteikarten.","survSub":"31 echte Situationen — Flughafen, Einreise, Hotel, Restaurant, Taxi, Café, Einkaufen, Krankenhaus, Notfall, Verkehr, Telefon, Bank, Apotheke, Besichtigung, Mietwagen, Fundbüro, Strand, Camping, Spa, Kino, Post, Friseur, Waschsalon, SIM, Lieferung, Kinder, Haustiere, Sprachschule, Nachbarn, Wetter, Stadion. Tippe 🔊 zum Hören, 🐢 langsam, ⭐ zum Speichern.","ttsNoVoice":"Auf diesem Gerät ist keine Stimme verfügbar — lies den Aussprache-Guide laut vor."},"id":{"wpText":"en.malpop.com · v2.7","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.7","vocSub":"55 kategori · {voc} kata yang sering dipakai. Ketuk 🔊 untuk mendengar katanya, lalu contohnya di 1.0x atau 0.8x. ⭐ simpan · 🃏 kartu flash 3D.","survSub":"31 situasi nyata — bandara, imigrasi, hotel, restoran, taksi, kafe, belanja, rumah sakit, darurat, transportasi, telepon, bank, apotek, wisata, sewa mobil, barang hilang, pantai, camping, spa, bioskop, kantor pos, salon, laundry, SIM, pesan antar, anak, hewan peliharaan, sekolah bahasa, tetangga, cuaca, stadion. Ketuk 🔊 untuk dengar, 🐢 lambat, ⭐ simpan.","ttsNoVoice":"Tidak ada suara yang tersedia di perangkat ini — baca panduan pelafalan dengan suara keras."},"pt":{"wpText":"en.malpop.com · v2.7","footCopy":"© 2026 ONVIA TRADING Co., Ltd. · MalPop English v2.7","vocSub":"55 categorias · {voc} palavras frequentes. Toque em 🔊 para ouvir a palavra e depois o exemplo em 1.0x ou 0.8x. ⭐ guarda · 🃏 cartões 3D.","survSub":"31 situações reais — aeroporto, imigração, hotel, restaurante, táxi, café, compras, hospital, emergência, transporte, telefone, banco, farmácia, turismo, aluguel de carro, achados e perdidos, praia, camping, spa, cinema, correios, salão, lavanderia, chip, delivery, crianças, pets, escola de idiomas, vizinhos, clima, estádio. Toque em 🔊 para ouvir, 🐢 lento, ⭐ para salvar.","ttsNoVoice":"Não há vozes disponíveis neste aparelho — leia o guia de pronúncia em voz alta."}};
  Object.keys(I18N_V27).forEach(function (l) {
    if (!I18N[l]) return;
    Object.keys(I18N_V27[l]).forEach(function (k) { I18N[l][k] = I18N_V27[l][k]; });
  });

  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_en_lang_v1', phon: 'malpop_en_phon_v1', pro: 'malpop_en_pro_v1',
    streak: 'malpop_en_streak_v1', saved: 'malpop_en_saved_v1', quiz: 'malpop_en_quiz_v1',
    quest: 'malpop_en_quest_v2', srs: 'malpop_en_srs_v1', tq: 'malpop_en_vibelab_v1',
    vocSaved: 'malpop_en_vocab_saved_v1', vibeSaved: 'malpop_en_vibe_saved_v1'
  };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    remove: function (k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  };

  var LANGS = ['ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt'];
  var state = {
    lang: 'ko', tab: 'pron', phon: true,
    prFilter: 'all', prSel: 'pr-th-01',
    patLevel: 'all', patQuery: '', patPage: 1,
    survCat: 'all', survQuery: '', survPage: 1,
    vocCat: 'all', vocQuery: '', vocPage: 1, vocSaved: {},
    vibeMode: 'slider', vibeCat: 'all', vibePage: 1, vibeSel: {}, vbSaved: {},
    rizzGroup: 'all', rizzPage: 1,
    dialRegion: 'all', dialOpen: null,
    bzCat: 'all', bzPage: 1, hmCat: 'all', hmPage: 1, ltCat: 'all', ltPage: 1, gwCat: 'all', gwPage: 1, drCat: 'all', drPage: 1,
    saved: {},
    gsQuery: '',
    quiz: { view: 'levels', level: null, qs: [], idx: 0, score: 0, answered: false, chosen: -1 }
  };
  var PAGE = 12;
  var VOC_PAGE = 12;
  var VB_PAGE = 10;
  var RZ_PAGE = 12;
  var PAT_PAGE = 20;
  var BZ_PAGE = 12;
  var HM_PAGE = 12;
  var LT_PAGE = 12;
  var GW_PAGE = 12;
  var DR_PAGE = 12;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function extend(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }

  /* ═══════════════ i18n ═══════════════ */
  function t(key) {
    var d = I18N[state.lang] || I18N.ko;
    var v = d[key] != null ? d[key] : (I18N.ko[key] != null ? I18N.ko[key] : key);
    return fmtCounts(v);
  }
  function fmt(key, vars) {
    var s = t(key);
    for (var k in vars) s = s.split('{' + k + '}').join(String(vars[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ','));
    return s;
  }
  function pickL(obj, base) {
    if (!obj) return '';
    var v = obj[base + '_' + state.lang];
    if (v != null && v !== '') return v;
    v = obj[base + '_ko'];
    return v != null ? v : '';
  }

  /* ═══════════════ 2026-12-31 — category banner descriptions · Korean UI (en.malpop.com) ═══════════════ */
  var CAT_DESC_KO = {
    "Email and message lines — openers, follow-ups, attachments and sign-offs.": "이메일·메시지 문장 — 첫인사, 후속 연락, 첨부, 마무리 인사.",
    "Meetings — opening, agreeing, asking for updates and taking the floor.": "회의 — 시작하기, 동의하기, 진행 상황 묻기, 발언권 잡기.",
    "Scheduling — proposing times, rescheduling and polite refusals.": "일정 조율 — 시간 제안, 일정 변경, 정중한 거절.",
    "Negotiation and requests — quotes, prices, terms and follow-ups.": "협상과 요청 — 견적, 가격, 조건, 후속 확인.",
    "Titles and etiquette — greetings, introductions, thanks and sign-offs.": "호칭과 매너 — 인사, 소개, 감사, 마무리 인사.",
    "Roommates, best friends, neighbors and family — daily banter from the living room.": "룸메이트, 단짝, 이웃, 가족 — 거실에서 오가는 일상 티키타카.",
    "Cubicles, bosses, meetings and deadlines — the funny side of office life.": "칸막이 사무실, 상사, 회의, 마감 — 직장 생활의 웃긴 면.",
    "Crushes, first dates, texts, breakups and make-ups.": "첫사랑, 첫 데이트, 문자, 이별과 화해.",
    "Arguments, comebacks and satisfying clap-backs — standing your ground.": "말다툼, 반격, 통쾌한 한 방 — 물러서지 않는 말.",
    "Interrogations, alibis, evidence and twist endings from crime stories.": "심문, 알리바이, 증거, 반전 결말 — 범죄물 속 대사.",
    "One-line reactions, gasps and comebacks — the short lines everyone quotes.": "한 줄 리액션, 탄성, 받아치기 — 다들 인용하는 짧은 대사.",
    "Polite brush-offs — what sounds like a maybe is usually a no.": "완곡한 거절 — ‘maybe’처럼 들려도 사실은 ‘no’.",
    "Understatement — British-style “not bad” that actually means a lot more.": "절제된 표현 — 영국식 “not bad”는 사실 훨씬 큰 칭찬.",
    "Sarcasm and irony — the words say one thing, the tone says the opposite.": "비꼼과 반어 — 말은 이렇게, 말투는 정반대로.",
    "Friendly teasing — playful lines between friends, not insults.": "친한 사이의 놀림 — 모욕이 아닌 장난스러운 말.",
    "Everyday idioms — the literal words don’t add up to the real meaning.": "일상 관용표현 — 단어를 그대로 더해도 뜻이 나오지 않는 말.",
    "Situational subtext — what people actually mean at work, home and online.": "상황별 속뜻 — 직장, 집, 온라인에서 사람들이 진짜로 뜻하는 것.",
    "Grammar traps — the literal word-for-word sentence that breaks a basic rule.": "문법 함정 — 단어를 그대로 옮기면 기본 규칙이 깨지는 문장.",
    "Word order — the same words in a different order sound native.": "어순 — 같은 단어도 순서를 바꾸면 원어민처럼.",
    "Word choice — Konglish or textbook words swapped for what natives really say.": "단어 선택 — 콩글리시·교과서 단어를 원어민이 실제로 쓰는 말로.",
    "Idiom fixes — literal translations that nobody actually says.": "관용 표현 교정 — 직역이라 아무도 실제로 쓰지 않는 말.",
    "Politeness — the direct translation that sounds rude, and the natural soft version.": "공손함 — 무례하게 들리는 직역과, 자연스럽게 부드러운 말.",
    "The 400 building blocks — be, have, want, like and questions.": "400개의 기본 뼈대 — be, have, want, like와 의문문.",
    "400 patterns for airports, hotels, restaurants, directions and daily plans.": "공항, 호텔, 식당, 길 찾기, 하루 계획을 위한 400개 패턴.",
    "400 polite, professional and everyday-natural phrases.": "공손하게, 프로답게, 일상답게 — 400개 표현.",
    "TH vs S, T and D — tongue between the teeth.": "TH vs S·T·D — 혀끝을 이 사이에.",
    "R and L — curl back vs tongue touch.": "R과 L — 혀를 뒤로 말기 vs 윗잇몸에 닿기.",
    "V vs B — teeth on lip vs lip pop.": "V vs B — 윗니를 아랫입술에 vs 입술을 터뜨리기.",
    "F vs P — air flow vs lip puff.": "F vs P — 공기 흐름 vs 입술을 터뜨리기.",
    "F vs V — teeth on lip with air vs with voice.": "F vs V — 이에 댄 입술로 공기만 vs 목소리까지.",
    "Every vowel sound — short, long and gliding — plus the vowel pairs learners mix up.": "모든 모음 소리 — 짧게, 길게, 미끄러지듯 — 헷갈리는 모음 짝까지.",
    "Voiceless vs voiced pairs, consonant clusters, -ed / -s endings and silent letters.": "무성음·유성음 짝, 자음군, -ed/-s 끝소리, 묵음.",
    "How natives really say it: gonna, wanna, didja, gimme, tryna, wouldja…": "원어민은 정말 이렇게 말해요: gonna, wanna, didja, gimme, tryna, wouldja…",
    "Link consonant to vowel, glides, h-dropping and the flap — how words flow together.": "자음과 모음을 잇기, 활음, h 탈락, 플랩 — 단어가 흐르는 법.",
    "Word stress, sentence stress and intonation — which word gets the beat.": "단어 강세, 문장 강세, 억양 — 어느 단어에 박자를 주는지.",
    "The sounds that change across the Atlantic: R, T, vowels and a few tricky words.": "대서양 건너 바뀌는 소리: R, T, 모음, 몇 가지 까다로운 단어.",
    "US vs London — slang, phrases and sounds from the capital.": "미국 vs 런던 — 영국 수도에서 쓰는 슬랭, 표현, 소리.",
    "US vs UK — words and sounds that change across the Atlantic.": "미국 vs 영국 — 대서양 건너 바뀌는 단어와 소리.",
    "US vs Australia — mate, brekky, arvo and more.": "미국 vs 호주 — mate, brekky, arvo 그리고 더.",
    "US vs the South — y’all, fixin’ to and Southern warmth.": "미국 vs 남부 — y’all, fixin’ to, 남부 특유의 다정함.",
    "US vs NYC — stoops, bodegas and subway speed.": "미국 vs 뉴욕 — 스투프, 보데가, 지하철 속도.",
    "Sweet, playful compliments for someone you like.": "좋아하는 사람에게 건네는 다정하고 장난스러운 칭찬.",
    "Butterflies and first sparks — sweet, shy hints.": "설렘의 첫 불꽃 — 달콤하고 수줍은 암시.",
    "Playful, confident lines to make them smile.": "웃게 만드는 장난스럽고 자신 있는 한마디.",
    "Honest, sincere words to share your feelings.": "마음을 전하는 솔직하고 진심인 말.",
    "Warm lines for dates, couples and quiet moments together.": "데이트, 연인, 함께하는 조용한 순간을 위한 따뜻한 말.",
    "Subways, buses, trains and app rides.": "지하철, 버스, 기차, 앱 호출 택시.",
    "Phone calls, bookings and reservations.": "전화, 예약, 좌석 잡기.",
    "ATMs, exchange desks, cards and cash.": "ATM, 환전소, 카드, 현금.",
    "Describe symptoms, ask for medicine and check the dose.": "증상 설명, 약 요청, 복용량 확인.",
    "Tickets, tours, landmarks and photo spots.": "입장권, 투어, 명소, 포토 스팟.",
    "Rent a car, find parking and fill up.": "렌터카, 주차 자리, 주유.",
    "Report a loss, call the police and contact your embassy.": "분실 신고, 경찰 신고, 대사관 연락.",
    "Beach days — sunbeds, waves, sunscreen and water safety.": "해변 — 선베드, 파도, 선크림, 물놀이 안전.",
    "Camping and glamping — book a pitch, light a fire and stay safe.": "캠핑·글램핑 — 사이트 예약, 불 피우기, 안전.",
    "Massage, sauna and spa bookings — ask for what you want.": "마사지·사우나·스파 예약 — 원하는 것 말하기.",
    "Movie tickets, showtimes, seats and snacks.": "영화 표, 상영 시간, 좌석, 간식.",
    "Post office, stamps, parcels and customs.": "우체국, 우표, 소포, 세관.",
    "Hair salon and barbershop — explain the cut you want.": "미용실·이발소 — 원하는 스타일 설명하기.",
    "Coin laundry, dry cleaning and stains.": "코인세탁, 드라이클리닝, 얼룩.",
    "SIM cards, data plans, Wi-Fi and topping up.": "유심, 데이터 요금제, 와이파이, 충전.",
    "Food delivery, pickup orders and delivery apps.": "음식 배달, 픽업 주문, 배달 앱.",
    "Travel with kids — strollers, kid menus and family tickets.": "아이와 여행 — 유모차, 키즈 메뉴, 가족권.",
    "Traveling with a pet — pet-friendly stays and rules.": "반려동물과 여행 — 동반 숙소와 규칙.",
    "Language school — enrollment, classes and level tests.": "어학원 — 등록, 수업, 레벨 테스트.",
    "Neighborly small talk and street life.": "이웃과의 스몰토크, 거리 풍경.",
    "Weather warnings and nature — heat, storms and closures.": "기상 경보와 자연 — 폭염, 폭풍, 휴장.",
    "Stadium and sports events — tickets, seats and fan gear.": "경기장·스포츠 — 티켓, 좌석, 응원 굿즈.",
    "Check-in, security, gates and baggage.": "체크인, 보안검색, 탑승구, 수하물.",
    "What border officers ask — and how to answer.": "입국심사관이 묻는 것 — 그리고 답하는 법.",
    "Check-in, room problems and check-out.": "체크인, 객실 문제, 체크아웃.",
    "Ordering, allergies, splitting the bill.": "주문, 알레르기, 더치페이.",
    "Fares, stops and getting to your address.": "요금, 하차 지점, 목적지까지 가는 법.",
    "Coffee orders, milk swaps and Wi-Fi.": "커피 주문, 우유 변경, 와이파이.",
    "Prices, sizes, receipts and refunds.": "가격, 사이즈, 영수증, 환불.",
    "Symptoms, allergies and the pharmacy.": "증상, 알레르기, 약국.",
    "Police, ambulance, theft and getting help fast.": "경찰, 구급차, 도난, 빠르게 도움 받기.",
    "Zip codes, leases, bills, insurance and repairs — the paperwork that runs everyday life in the US.": "우편번호, 임대 계약, 청구서, 보험, 수리 — 미국 일상을 굴러가게 하는 서류.",
    "Check-in counters, luggage, tours and transit — practical words for a smooth trip abroad.": "체크인 카운터, 수하물, 투어, 대중교통 — 해외여행을 매끄럽게 하는 실전 단어.",
    "Circle back, loop in, deep dive — the phrases that drive real meetings, emails and deals.": "Circle back, loop in, deep dive — 실제 회의·이메일·계약을 이끄는 표현.",
    "You gotta be kidding, fair enough, my treat — the lines you hear in every episode.": "You gotta be kidding, fair enough, my treat — 매 회차 듣는 대사.",
    "Lowkey, no cap, it's giving — the slang and internet words everyone uses right now.": "Lowkey, no cap, it's giving — 지금 다들 쓰는 슬랭과 인터넷 용어.",
    "Deploy, pull request, prompt engineering — the words of modern software and AI teams.": "Deploy, pull request, prompt engineering — 현대 소프트웨어·AI 팀의 말.",
    "Headlines, elections, tariffs and climate — the words that explain the news.": "헤드라인, 선거, 관세, 기후 — 뉴스를 설명하는 말.",
    "Syllabus, midterm, thesis defense — school words from the first lecture to graduation.": "Syllabus, midterm, thesis defense — 첫 강의부터 졸업까지 학교에서 쓰는 말.",
    "Squat, plank, protein shake — gym moves, training plans and healthy habits.": "스쿼트, 플랭크, 프로틴 셰이크 — 헬스 동작, 훈련 계획, 건강한 습관.",
    "On hold, book a table, confirm my booking — real phrases for phone calls and reservations.": "On hold, book a table, confirm my booking — 전화와 예약에 쓰는 실전 표현.",
    "Simmer, saute, whisk — cooking verbs and the kitchen tools you actually touch.": "Simmer, saute, whisk — 요리 동사와 손이 실제로 닿는 주방 도구.",
    "Weather forecast, humid, drizzle — talk about the weather like a local.": "일기예보, 습하다, 이슬비 — 현지인처럼 날씨 이야기하기.",
    "Leash, kibble, vet — everything you say about a dog, a cat or a goldfish.": "목줄, 사료, 동물병원 — 개, 고양이, 금붕어에 대해 하는 모든 말.",
    "Windshield, rearview mirror, tow truck — words for the road.": "앞유리, 백미러, 견인차 — 도로에서 쓰는 단어.",
    "Chorus, encore, setlist — from the first chord to the last bow.": "후렴, 앵콜, 셋리스트 — 첫 코드부터 마지막 인사까지.",
    "Trail, canyon, wildlife — words for the great outdoors.": "오솔길, 협곡, 야생동물 — 대자연에서 쓰는 단어.",
    "Referee, penalty, championship — cheer, play and talk sports.": "심판, 페널티, 챔피언십 — 응원하고 즐기고 이야기하는 스포츠.",
    "Experiment, molecule, orbit — simple science words for big ideas.": "실험, 분자, 궤도 — 큰 생각을 담는 쉬운 과학 단어.",
    "Seed, sprout, compost — grow plants and keep them alive.": "씨앗, 새싹, 퇴비 — 식물을 키우고 살려두는 말.",
    "Diaper, pacifier, lullaby — everyday words for new parents.": "기저귀, 쪽쪽이, 자장가 — 초보 부모의 일상 단어.",
    "Bank accounts, cards, bills and saving — the words you need to handle money abroad.": "계좌, 카드, 청구서, 저축 — 해외에서 돈을 다룰 때 필요한 단어.",
    "Rent, lease, deposit and moving — find a place to live and talk to your landlord.": "집세, 임대차, 보증금, 이사 — 집을 구하고 집주인과 이야기하기.",
    "Contracts, rights, claims and courts — plain legal words you hear in real life.": "계약, 권리, 청구, 법원 — 실생활에서 듣는 쉬운 법률 용어.",
    "Aisles, carts, produce and checkout — shop for food like a local.": "진열대, 카트, 신선식품, 계산대 — 현지인처럼 장 보기.",
    "Subject lines, replies, attachments and CC — write emails people answer.": "제목, 답장, 첨부, 참조 — 답장이 오는 이메일 쓰기.",
    "Memory, focus, stress and habits — talk about how your mind works.": "기억, 집중, 스트레스, 습관 — 내 머릿속이 돌아가는 방식 이야기.",
    "Paint, sketch, gallery and craft — words for making and seeing art.": "그리기, 스케치, 갤러리, 공예 — 만들고 보고 즐기는 미술의 말.",
    "Recycle, pollution, climate and energy — talk about the planet.": "재활용, 오염, 기후, 에너지 — 지구 이야기하기.",
    "Résumé, interview, salary and promotion — words for growing your career.": "이력서, 면접, 연봉, 승진 — 커리어를 키우는 단어.",
    "Invites, gifts, cake and cheers — celebrate birthdays and holidays.": "초대, 선물, 케이크, 건배 — 생일과 명절 축하하기.",
    "Hammer, drill, screwdriver and repair — fix things around the house.": "망치, 드릴, 드라이버, 수리 — 집 안 곳곳 고치기.",
    "Package, courier, tracking and delivery — send and receive mail.": "소포, 택배, 송장 추적, 배송 — 보내고 받는 우편.",
    "Collecting, puzzles, clubs and crafts — talk about what you do for fun.": "수집, 퍼즐, 동호회, 공예 — 재미로 하는 일 이야기.",
    "Museums, festivals, traditions and folklore — words for culture and heritage.": "박물관, 축제, 전통, 민속 — 문화와 유산의 단어.",
    "Fire, flood, quake and first aid — safety words for emergencies.": "화재, 홍수, 지진, 응급처치 — 비상 상황의 안전 단어.",
    "Say hello, thanks and sorry like a local.": "현지인처럼 인사하고, 고맙고, 미안하다고 말하기.",
    "Time, days, numbers and routines.": "시간, 요일, 숫자, 하루 일과.",
    "What you order, eat, drink and cook.": "주문하고 먹고 마시고 요리하는 것.",
    "Airports, hotels, trains and streets.": "공항, 호텔, 기차, 거리.",
    "Meetings, email and the office.": "회의, 이메일, 사무실.",
    "Phones, apps and the internet.": "휴대폰, 앱, 인터넷.",
    "How you feel and who you are.": "기분과 나라는 사람.",
    "Rooms, furniture and daily chores.": "방, 가구, 매일의 집안일.",
    "Body parts, symptoms and the pharmacy.": "신체 부위, 증상, 약국.",
    "Action verbs for everyday life.": "일상의 동작 동사.",
    "Shops, prices, clothes and accessories.": "가게, 가격, 옷, 액세서리.",
    "Dating, couples, weddings and family.": "연애, 연인, 결혼, 가족.",
    "Describe size, quality, feeling and how you do things.": "크기, 품질, 느낌, 하는 방식을 나타내기.",
    "Everyday verb + particle combinations like get up and look for.": "get up, look for처럼 매일 쓰는 동사 + 전치사 조합.",
    "Common English idioms — what they mean and when to use them.": "흔한 영어 관용표현 — 무슨 뜻이고 언제 쓰는지.",
    "Everyday errands, home life, holidays and cultural traditions.": "심부름, 집안일, 명절, 문화 전통.",
    "Business words for meetings, deals and the office.": "회의, 계약, 사무실을 위한 비즈니스 단어.",
    "Social media, creators, devices and online safety.": "소셜 미디어, 크리에이터, 기기, 온라인 안전.",
    "Skincare, makeup, hair, nails and fashion.": "스킨케어, 메이크업, 헤어, 네일, 패션.",
    "Doctors, hospital visits, medicine and insurance.": "의사, 병원 방문, 약, 보험.",
    "Sentence glue — words that join two ideas, like though, however and therefore.": "문장을 잇는 풀 — though, however, therefore처럼 두 생각을 연결하는 말.",
    "Little words that change how strong or how sure a sentence feels — actually, definitely, probably.": "문장의 강도와 확신을 바꾸는 작은 말 — actually, definitely, probably.",
    "Soft words that make a sentence less direct — kind of, maybe, I guess.": "문장을 부드럽게 덜 직접적으로 만드는 말 — kind of, maybe, I guess.",
    "Conversation filler that buys time or keeps the talk flowing — well, anyway, you know.": "시간을 벌거나 대화를 이어 주는 추임새 — well, anyway, you know.",
    "Two- or three-word glue for longer sentences — by the way, in other words, at least.": "긴 문장을 이어 주는 두세 단어 — by the way, in other words, at least."
  };
  function catDesc(c, field) {
    if (!c) return '';
    var en = c[field || 'desc_en'] || '';
    if (state.lang === 'ko' && en && CAT_DESC_KO[en]) return CAT_DESC_KO[en];
    return en;
  }
  function pick(localized) { return localized && localized[state.lang] != null ? localized[state.lang] : (localized ? localized.ko : ''); }

  /* ═══════════════ Data access ═══════════════ */
  /* 🔤 v2.4 — Sounds 150: data-pron.js ships the first 45 items + 11 groups; +105 arrive via data-pron-ext.js (lazy: Sounds tab / 🔍 search). */
  var prMerged = null;
  function pronData() {
    var base = window.MALPOP_EN_PRON || { groups: [], items: [] };
    var ext = window.MALPOP_EN_PRON_EXT;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!prMerged) prMerged = { version: 2, total: base.items.length + ext.items.length, groups: base.groups, items: base.items.concat(ext.items) };
    return prMerged;
  }
  function pronExtLoaded() {
    var P = window.MALPOP_EN_PRON, X = window.MALPOP_EN_PRON_EXT;
    return !!(X && X.items && X.items.length && P && P.ext && X.items.length >= P.ext);
  }
  var prExtLoading = false, prExtWaiters = [];
  function ensurePronExt(cb) {
    if (pronExtLoaded()) { if (cb) cb(); return; }
    if (cb) prExtWaiters.push(cb);
    if (prExtLoading) return;
    prExtLoading = true;
    var sc = document.createElement('script');
    sc.src = 'data-pron-ext.js'; sc.async = true;
    sc.onload = function () {
      prExtLoading = false; prMerged = null;
      gsCache = null; gsFp = '';
      try { applyStaticI18n(); } catch (e) {}
      var ws = prExtWaiters; prExtWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[pron-ext]', e); } });
      if (state.tab === 'pron') renderPron();
      if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
      if (hf.active) hfUpdateBar();
    };
    sc.onerror = function () { prExtLoading = false; console.error('MalPop English: data-pron-ext.js failed to load'); };
    document.body.appendChild(sc);
  }
  function pronMeanText(it) {
    if (!it) return '';
    var v = it['mean_' + state.lang];
    if (v != null && String(v).trim()) return v;
    if (it.mean_ko) return it.mean_ko;
    return it.mean || '';
  }
  function pronTipText(it) {
    if (!it) return '';
    var v = it['tip_' + state.lang];
    if (v != null && String(v).trim()) return v;
    if (it.tip_ko) return it.tip_ko;
    return it.tip || '';
  }
  function pronGroup(id) { var r = null; pronData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function pronById(id) { var r = null; pronData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var svMerged = null;
  function survival() {
    var base = window.MALPOP_EN_SURVIVAL || { categories: [], items: [] };
    var ext = window.MALPOP_EN_SURVIVAL_2;
    var ext3 = window.MALPOP_EN_SURVIVAL_3;
    var ext4 = window.MALPOP_EN_SURVIVAL_4;
    var items = base.items, cats = base.categories, any = false;
    if (ext && ext.items && ext.items.length) { items = items.concat(ext.items); cats = cats.concat(ext.categories || []); any = true; }
    if (ext3 && ext3.items && ext3.items.length) { items = items.concat(ext3.items); cats = cats.concat(ext3.categories || []); any = true; }
    if (ext4 && ext4.items && ext4.items.length) { items = items.concat(ext4.items); cats = cats.concat(ext4.categories || []); any = true; }
    if (!any) return base;
    if (!svMerged) svMerged = { version: 1, packId: 'survival-2000', total: items.length, categories: cats, items: items };
    return svMerged;
  }
  function survCat(id) { var r = null; survival().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }

  var regMerged = null;
  function regionalData() {
    var base = window.MALPOP_EN_REGIONAL || { regions: [], items: [] };
    var ext = window.MALPOP_EN_REGIONAL_2;
    var ext3 = window.MALPOP_EN_REGIONAL_3;
    var items = base.items, regions = base.regions, any = false;
    if (ext && ext.items && ext.items.length) { items = items.concat(ext.items); regions = regions.concat(ext.regions || []); any = true; }
    if (ext3 && ext3.items && ext3.items.length) { items = items.concat(ext3.items); regions = regions.concat(ext3.regions || []); any = true; }
    if (!any) return base;
    if (!regMerged) regMerged = { version: 1, packId: 'regional-400', total: items.length, regions: regions, items: items };
    return regMerged;
  }
  function regionalRegion(id) { var r = null; regionalData().regions.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function regionLang(id) { return (id === 'uk' || id === 'london') ? 'en-GB' : id === 'aus' ? 'en-AU' : 'en-US'; }

  var tbMerged = null;
  function textbookData() {
    var base = window.MALPOP_EN_TEXTBOOK || { items: [] };
    var ext = window.MALPOP_EN_TEXTBOOK_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!tbMerged) tbMerged = { version: 1, packId: 'textbook-300', total: base.items.length + ext.items.length, items: base.items.concat(ext.items) };
    return tbMerged;
  }

  function vocabData() { return window.MALPOP_EN_VOCAB || { categories: [], items: [] }; }
  function vocCat(id) { var r = null; vocabData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  /* 🃏 v2.3 — data-vocab-ext1k.js (Vocab 4,000 → 5,000, +10 categories × 100): lazy-loaded the first time the Vocab tab or 🔍 search needs it. */
  var vocExtLoading = false, vocExtWaiters = [];
  function vocExtLoaded() {
    var V = window.MALPOP_EN_VOCAB;
    return !!(V && V._loaded && V._loaded.ext1k);
  }
  function ensureVocabExt(cb) {
    if (vocExtLoaded()) { if (cb) cb(); return; }
    if (cb) vocExtWaiters.push(cb);
    if (vocExtLoading) return;
    vocExtLoading = true;
    var sc = document.createElement('script');
    sc.src = 'data-vocab-ext1k.js'; sc.async = true;
    sc.onload = function () {
      vocExtLoading = false;
      gsCache = null; gsFp = '';
      try { var _V = window.MALPOP_EN_VOCAB; if (_V && _V._ext3n >= 3) { _V.counts = { total: 7500, sample: 275, pro: 7225 }; _V.total = 7500; } } catch (e) {}
      try { applyStaticI18n(); } catch (e) {}
      var ws = vocExtWaiters; vocExtWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[vocab-ext]', e); } });
      if (state.tab === 'vocab') renderVocab();
      if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
      if (hf.active) hfUpdateBar();
      if ($('#srsModal') && !$('#srsModal').hidden) { try { renderSrs(); } catch (e) {} }
    };
    sc.onerror = function () { vocExtLoading = false; console.error('MalPop English: data-vocab-ext1k.js failed to load'); };
    document.body.appendChild(sc);
  }
  /* 📚 v2.5 — data-vocab-ext2k.js (Vocab 5,000 → 6,000, +10 categories × 100): lazy-loaded the first time the Vocab tab or 🔍 search needs it. */
  var vocExt2Loading = false, vocExt2Waiters = [];
  function vocExt2Loaded() {
    var V = window.MALPOP_EN_VOCAB;
    return !!(V && V._loaded && V._loaded.ext2k);
  }
  function ensureVocabExt2(cb) {
    if (vocExt2Loaded()) { if (cb) cb(); return; }
    if (cb) vocExt2Waiters.push(cb);
    if (vocExt2Loading) return;
    vocExt2Loading = true;
    var sc = document.createElement('script');
    sc.src = 'data-vocab-ext2k.js'; sc.async = true;
    sc.onload = function () {
      vocExt2Loading = false;
      gsCache = null; gsFp = '';
      try { var _V = window.MALPOP_EN_VOCAB; if (_V && _V._ext3n >= 3) { _V.counts = { total: 7500, sample: 275, pro: 7225 }; _V.total = 7500; } } catch (e) {}
      try { applyStaticI18n(); } catch (e) {}
      var ws = vocExt2Waiters; vocExt2Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[vocab-ext2]', e); } });
      if (state.tab === 'vocab') renderVocab();
      if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
      if (hf.active) hfUpdateBar();
      if ($('#srsModal') && !$('#srsModal').hidden) { try { renderSrs(); } catch (e) {} }
    };
    sc.onerror = function () { vocExt2Loading = false; console.error('MalPop English: data-vocab-ext2k.js failed to load'); };
    document.body.appendChild(sc);
  }
  /* 📚 v2.7 — data-vocab-ext3a/b/c.js (Vocab 6,000 → 7,500, +15 categories × 100): 3 lazy chunks, all-or-nothing callback. */
  var vocExt3Loading = false, vocExt3Waiters = [];
  function vocExt3Loaded() {
    var V = window.MALPOP_EN_VOCAB;
    return !!(V && V._loaded && V._loaded.ext3a && V._loaded.ext3b && V._loaded.ext3c);
  }
  function ensureVocabExt3(cb) {
    if (vocExt3Loaded()) { if (cb) cb(); return; }
    if (cb) vocExt3Waiters.push(cb);
    if (vocExt3Loading) return;
    vocExt3Loading = true;
    var srcs = ['data-vocab-ext3a.js', 'data-vocab-ext3b.js', 'data-vocab-ext3c.js'];
    var left = srcs.length;
    function one() {
      if (--left > 0) return;
      vocExt3Loading = false;
      gsCache = null; gsFp = '';
      try { var _V3 = window.MALPOP_EN_VOCAB; if (_V3 && _V3._ext3n >= 3) { _V3.counts = { total: 7500, sample: 275, pro: 7225 }; _V3.total = 7500; } } catch (e) {}
      try { applyStaticI18n(); } catch (e) {}
      var ws = vocExt3Waiters; vocExt3Waiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) { console.warn('[vocab-ext3]', e); } });
      if (state.tab === 'vocab') renderVocab();
      if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
      if (hf.active) hfUpdateBar();
      if ($('#srsModal') && !$('#srsModal').hidden) { try { renderSrs(); } catch (e) {} }
    }
    srcs.forEach(function (src) {
      var sc = document.createElement('script');
      sc.src = src; sc.async = true;
      sc.onload = one;
      sc.onerror = function () { console.error('MalPop English: ' + src + ' failed to load'); one(); };
      document.body.appendChild(sc);
    });
  }
  function vocById(id) { var r = null; vocabData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* Vocab lazy chunks — data-vocab.js ships the first 500 words; 2,500 more arrive via data-vocab-2.js … data-vocab-6.js */
  var VOC_CHUNKS = ['data-vocab-2.js', 'data-vocab-3.js', 'data-vocab-4.js', 'data-vocab-5.js', 'data-vocab-6.js', 'data-vocab-pack2.js'];
  var vocChunkState = 0, vocChunkCbs = [];
  function vocabReady() {
    var V = window.MALPOP_EN_VOCAB;
    if (!V || !V._chunks) return true;
    return !!(V._loaded && V._loadedCount >= V._chunks) && V.items.length >= ((V.counts && V.counts.total) || 0);
  }
  function loadVocabChunks(cb) {
    if (vocabReady()) { if (cb) cb(); return; }
    if (cb) vocChunkCbs.push(cb);
    if (vocChunkState === 1) return;
    vocChunkState = 1;
    var left = VOC_CHUNKS.length;
    function done() {
      if (--left > 0) return;
      vocChunkState = 2;
      gsCache = null; gsFp = '';
      var cbs = vocChunkCbs; vocChunkCbs = [];
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    }
    VOC_CHUNKS.forEach(function (src) {
      var sc = document.createElement('script');
      sc.src = src; sc.async = true; sc.onload = done; sc.onerror = done;
      document.body.appendChild(sc);
    });
  }

  var vibeMerged = null;
  function vibeData() {
    var base = window.MALPOP_EN_VIBE || { categories: [], items: [] };
    var ext = window.MALPOP_EN_VIBE_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!vibeMerged) vibeMerged = { version: 1, packId: 'vibe-100', total: base.items.length + ext.items.length, categories: base.categories.concat(ext.categories || []), items: base.items.concat(ext.items) };
    return vibeMerged;
  }
  function vibeCat(id) { var r = null; vibeData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vbById(id) { var r = null; vibeData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  function rizzData() { return window.MALPOP_EN_RIZZ || { groups: [], items: [] }; }
  function rizzGroup(id) { var r = null; rizzData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function rzById(id) { var r = null; rizzData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var patMerged = null;
  function patternsData() {
    var base = window.MALPOP_EN_PATTERNS || { levels: [], items: [] };
    var ext = window.MALPOP_EN_PATTERNS_EXT;
    var ext2 = window.MALPOP_EN_PATTERNS_EXT2;
    var items = base.items, any = false;
    if (ext && ext.items && ext.items.length) { items = items.concat(ext.items); any = true; }
    if (ext2 && ext2.items && ext2.items.length) { items = items.concat(ext2.items); any = true; }
    if (!any) return base;
    if (!patMerged) patMerged = { version: 1, packId: 'core-3735', levels: base.levels, counts: base.counts, items: items };
    return patMerged;
  }
  function patLevel(id) { var r = null; patternsData().levels.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function patById(id) { var r = null; patternsData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* ═══════════════ v2.0 packs — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal 200 · 🔗 Glue Words 100 (lazy loaded) ═══════════════ */
  function businessData() { return window.MALPOP_EN_BUSINESS || { categories: [], items: [] }; }
  function bizCat(id) { var r = null; businessData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function humorData() { return window.MALPOP_EN_HUMOR || { categories: [], items: [] }; }
  function humCat(id) { var r = null; humorData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function literalData() { return window.MALPOP_EN_LITERAL || { categories: [], items: [] }; }
  function litCat(id) { var r = null; literalData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  var connMerged = null;
  function connectorsData() {
    var base = window.MALPOP_EN_CONNECTORS || { categories: [], items: [] };
    var ext = window.MALPOP_EN_CONNECTORS_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!connMerged) {
      var its = base.items.concat(ext.items);
      var sc = tierCount(its);
      connMerged = { version: 1, packId: 'glue-words-315', total: its.length, counts: { total: its.length, sample: sc, pro: its.length - sc }, categories: base.categories.concat(ext.categories || []), items: its };
    }
    return connMerged;
  }
  function connCat(id) { var r = null; connectorsData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function connEasyText(it) {
    if (!it) return '';
    var v = it['easy_' + state.lang];
    if (v != null && String(v).trim()) return v;
    if (state.lang === 'ko' && it.ko) return it.ko;
    return it.easy || '';
  }
  function bizTipText(it) {
    if (!it) return '';
    var v = it['tip_' + state.lang];
    if (v != null && String(v).trim()) return v;
    return it.tip || '';
  }
  /* 🎬 US Drama & Sitcom 600 — lazy pack (data-drama-600.js) */
  function dramaData() { return window.MALPOP_EN_DRAMA || { categories: [], items: [] }; }
  function drCat(id) { var r = null; dramaData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function drMeaningText(it) {
    if (!it) return '';
    var v = it['meaning_' + state.lang];
    if (v != null && String(v).trim()) return v;
    if (it.meaning_ko) return it.meaning_ko;
    return it.meaning || '';
  }
  function drSitText(it) {
    if (!it) return '';
    var v = it['sit_' + state.lang];
    if (v != null && String(v).trim()) return v;
    if (it.sit_ko) return it.sit_ko;
    return it.sit || '';
  }

  var LAZY = {
    patx: { src: 'data-patterns-ext.js', test: function () { return !!(window.MALPOP_EN_PATTERNS_EXT && window.MALPOP_EN_PATTERNS_EXT.items); } },
    biz: { src: 'data-business-200.js', test: function () { return !!(window.MALPOP_EN_BUSINESS && window.MALPOP_EN_BUSINESS.items); } },
    hum: { src: 'data-humor-300.js', test: function () { return !!(window.MALPOP_EN_HUMOR && window.MALPOP_EN_HUMOR.items); } },
    lit: { src: 'data-literal-200.js', test: function () { return !!(window.MALPOP_EN_LITERAL && window.MALPOP_EN_LITERAL.items); } },
    con: { src: 'data-connectors-100.js', test: function () { return !!(window.MALPOP_EN_CONNECTORS && window.MALPOP_EN_CONNECTORS.items); } },
    con2: { src: 'data-connectors-pack2.js', test: function () { return !!(window.MALPOP_EN_CONNECTORS_2 && window.MALPOP_EN_CONNECTORS_2.items); } },
    sv2: { src: 'data-survival-pack2.js', test: function () { return !!(window.MALPOP_EN_SURVIVAL_2 && window.MALPOP_EN_SURVIVAL_2.items); } },
    sv3: { src: 'data-survival-pack3.js', test: function () { return !!(window.MALPOP_EN_SURVIVAL_3 && window.MALPOP_EN_SURVIVAL_3.items); } },
    dr: { src: 'data-drama-600.js', test: function () { return !!(window.MALPOP_EN_DRAMA && window.MALPOP_EN_DRAMA.items); } },
    pat2: { src: 'data-patterns-ext2.js', test: function () { return !!(window.MALPOP_EN_PATTERNS_EXT2 && window.MALPOP_EN_PATTERNS_EXT2.items && window.MALPOP_EN_PATTERNS_EXT2.items.length); } },
    sv4a: { src: 'data-survival-pack4a.js', test: function () { return !!(window.MALPOP_EN_SURVIVAL_4 && window.MALPOP_EN_SURVIVAL_4._loaded && window.MALPOP_EN_SURVIVAL_4._loaded.a); } },
    sv4b: { src: 'data-survival-pack4b.js', test: function () { return !!(window.MALPOP_EN_SURVIVAL_4 && window.MALPOP_EN_SURVIVAL_4._loaded && window.MALPOP_EN_SURVIVAL_4._loaded.b); } },
    sv4c: { src: 'data-survival-pack4c.js', test: function () { return !!(window.MALPOP_EN_SURVIVAL_4 && window.MALPOP_EN_SURVIVAL_4._loaded && window.MALPOP_EN_SURVIVAL_4._loaded.c); } }
  };
  var lazyState = {}, lazyCbs = {};
  function lazyReady(key) { return !!(LAZY[key] && LAZY[key].test()); }
  function ensureData(key, cb) {
    if (!LAZY[key] || lazyReady(key)) { if (cb) cb(); return; }
    if (cb) { lazyCbs[key] = lazyCbs[key] || []; lazyCbs[key].push(cb); }
    if (lazyState[key] === 1) return;
    lazyState[key] = 1;
    var sc = document.createElement('script');
    sc.src = LAZY[key].src; sc.async = true;
    sc.onload = function () {
      lazyState[key] = 2;
      patMerged = null; vibeMerged = null; regMerged = null; svMerged = null; tbMerged = null; connMerged = null;
      gsCache = null; gsFp = '';
      afterDataLoaded(key);
      var cbs = lazyCbs[key] || []; lazyCbs[key] = [];
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    };
    sc.onerror = function () { lazyState[key] = 0; console.error('MalPop English: ' + LAZY[key].src + ' failed to load'); };
    document.body.appendChild(sc);
  }
  function ensureAll(keys, cb) {
    var i = 0;
    function next() {
      if (i >= keys.length) { if (cb) cb(); return; }
      var k = keys[i++];
      if (!LAZY[k] || lazyReady(k)) { next(); return; }
      ensureData(k, next);
    }
    next();
  }
  function afterDataLoaded(key) {
    applyStaticI18n();
    if ((key === 'patx' || key === 'pat2') && state.tab === 'patterns') renderPatterns();
    if (key === 'biz' && state.tab === 'business') renderBusiness();
    if (key === 'hum' && state.tab === 'humor') renderHumor();
    if (key === 'lit' && state.tab === 'literal') renderLiteral();
    if (key === 'con' && state.tab === 'connectors') renderConnectors();
    if (key === 'con2' && state.tab === 'connectors') renderConnectors();
    if ((key === 'sv2' || key === 'sv3' || key === 'sv4a' || key === 'sv4b' || key === 'sv4c') && state.tab === 'survival') renderSurv();
    if (key === 'dr' && state.tab === 'drama') renderDrama();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if (hf.active) hfUpdateBar();
  }

  /* Live counts — every number shown in the UI is computed from the data files. */
  function tierCount(list) { var n = 0; list.forEach(function (x) { if (x.tier === 'sample') n++; }); return n; }
  function dataCounts() {
    var pr = pronData().items, sv = survival().items, pt = patternsData().items, rg = regionalData().items, tb = textbookData().items;
    var v = vocabData().items, vb = vibeData().items, rz = rizzData().items;
    var Pm = (window.MALPOP_EN_PATTERNS && window.MALPOP_EN_PATTERNS.counts) || {};
    var lv = { beginner: 0, travel: 0, polite: 0 };
    pt.forEach(function (x) { if (lv[x.level] != null) lv[x.level]++; });
    var pat2Loaded = !!(window.MALPOP_EN_PATTERNS_EXT2 && window.MALPOP_EN_PATTERNS_EXT2.items && window.MALPOP_EN_PATTERNS_EXT2.items.length);
    var pLv = pat2Loaded ? lv : { beginner: ((Pm.levels && Pm.levels.beginner) || 1000) + 245, travel: ((Pm.levels && Pm.levels.travel) || 1000) + 245, polite: ((Pm.levels && Pm.levels.polite) || 1000) + 245 };
    var pat = pat2Loaded ? pt.length : (Pm.total || pt.length) + 735;
    var patS = Pm.sample != null ? Pm.sample : tierCount(pt);
    var patP = pat - patS;
    var bz = (window.MALPOP_EN_BUSINESS && window.MALPOP_EN_BUSINESS.counts) || { total: 200, sample: 20, pro: 180 };
    var hm = (window.MALPOP_EN_HUMOR && window.MALPOP_EN_HUMOR.counts) || { total: 300, sample: 30, pro: 270 };
    var lt = (window.MALPOP_EN_LITERAL && window.MALPOP_EN_LITERAL.counts) || { total: 200, sample: 20, pro: 180 };
    var cw = window.MALPOP_EN_CONNECTORS_2;
    var gw = (cw && cw.items && cw.items.length && window.MALPOP_EN_CONNECTORS) ? { total: window.MALPOP_EN_CONNECTORS.items.length + cw.items.length, sample: 15, pro: window.MALPOP_EN_CONNECTORS.items.length + cw.items.length - 15 } : { total: 315, sample: 15, pro: 300 };
    var dpk = window.MALPOP_EN_DRAMA;
    var drN = (dpk && dpk.items && dpk.items.length) ? dpk.items.length : 600;
    var drS = (dpk && dpk.items && dpk.items.length) ? tierCount(dpk.items) : 30;
    var sv2Loaded = !!(window.MALPOP_EN_SURVIVAL_2 && window.MALPOP_EN_SURVIVAL_2.items);
    var sv3Loaded = !!(window.MALPOP_EN_SURVIVAL_3 && window.MALPOP_EN_SURVIVAL_3.items);
    var sv4 = window.MALPOP_EN_SURVIVAL_4;
    var sv4n = (sv4 && sv4.items && sv4.items.length) ? sv4.items.length : 0;
    var svN = sv.length + (sv2Loaded ? 0 : 440) + (sv3Loaded ? 0 : 235) + (765 - sv4n);
    var VV = window.MALPOP_EN_VOCAB;
    var vocExt3Done = !!(VV && VV._loaded && VV._loaded.ext3a && VV._loaded.ext3b && VV._loaded.ext3c);
    var vocN = vocExt3Done ? v.length : 7500;
    var vocSN = vocExt3Done ? tierCount(v) : 275;
    return {
      pron: pr.length,
      pat: pat, patS: patS, patP: patP,
      patB: pLv.beginner || 0, patT: pLv.travel || 0, patE: pLv.polite || 0,
      surv: svN, survS: tierCount(sv), survP: svN - tierCount(sv),
      rg: rg.length, rgS: tierCount(rg), rgP: rg.length - tierCount(rg),
      tb: tb.length, tbS: tierCount(tb), tbP: tb.length - tierCount(tb),
      voc: vocN,
      vocS: vocSN,
      vocP: vocN - vocSN,
      vb: vb.length, vbS: tierCount(vb), vbP: vb.length - tierCount(vb),
      rz: rz.length, rzS: tierCount(rz), rzP: rz.length - tierCount(rz),
      bz: bz.total, bzS: bz.sample, bzP: bz.pro,
      hm: hm.total, hmS: hm.sample, hmP: hm.pro,
      lt: lt.total, ltS: lt.sample, ltP: lt.pro,
      gw: gw.total, gwS: gw.sample, gwP: gw.pro,
      dr: drN, drS: drS, drP: drN - drS
    };
  }
  function fmtCounts(str) {
    var c = dataCounts();
    return String(str).replace(/\{(pron|patB|patT|patE|patS|patP|pat|survS|survP|surv|rgS|rgP|rg|tbS|tbP|tb|voc|vocS|vocP|vb|vbS|vbP|rz|rzS|rzP|bz|bzS|bzP|hm|hmS|hmP|lt|ltS|ltP|gw|gwS|gwP|dr|drS|drP)\}/g, function (m, k) {
      return c[k] != null ? String(c[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : m;
    });
  }

  /* ═══════════════ TTS (Web Speech API — en-US / en-GB / en-AU, safe fallback) ═══════════════ */
  /* v2.7 smart voice picker: exact locale first (en-US exact beats en-GB/en-AU — those are used only for the regional tab or as fallback),
     quality scoring (Natural · Neural · Premium · Enhanced · Wavenet · Siri · Google · Online +40, online voice +6) and penalty (eSpeak · compact · novelty −80). */
  var voiceCache = {};
  var VOICE_BOOST_RE = /(natural|neural|premium|enhanced|wavenet|siri|google|online)/i;
  var VOICE_PENALTY_RE = /(espeak|compact|novelty|whisper|zarvox|bubbles|trinoids|bad news|good news|jester|organ|superstar|albert|bahh|cellos|boing|bells)/i;
  function getVoices() {
    try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
  }
  function voiceScore(v, want, base) {
    if (!v) return -1;
    var vl = String(v.lang || v.language || '').toLowerCase().replace('_', '-');
    var score;
    if (vl === want) score = 1000;
    else if (base && vl.indexOf(base + '-') === 0) score = 100;
    else if (base === 'en' && /^en/i.test(vl)) score = 50;
    else return -1;
    var nm = String(v.name || '') + ' ' + String(v.voiceURI || '');
    if (VOICE_BOOST_RE.test(nm)) score += 40;
    if (VOICE_PENALTY_RE.test(nm)) score -= 80;
    if (v.localService === false) score += 6;
    return score + 2;
  }
  function voiceFor(lang) {
    var want = String(lang || 'en-US').toLowerCase().replace('_', '-');
    if (want.indexOf('-') === -1) want = want === 'en' ? 'en-us' : want;
    var base = want.split('-')[0];
    var vs = getVoices();
    if (!vs.length) return null;
    var hit = voiceCache[lang];
    if (hit && hit.n === vs.length) return hit.v;
    var best = null, bestScore = -1;
    for (var i = 0; i < vs.length; i++) {
      var s = voiceScore(vs[i], want, base);
      if (s > bestScore) { bestScore = s; best = vs[i]; }
    }
    if (best) voiceCache[lang] = { n: vs.length, v: best };
    return best;
  }
  var voiceEvBound = false;
  function bindVoiceEvents() {
    if (voiceEvBound) return;
    if (!('speechSynthesis' in window)) return;
    voiceEvBound = true;
    var onV = function () { voiceCache = {}; };
    try {
      if (typeof window.speechSynthesis.addEventListener === 'function') window.speechSynthesis.addEventListener('voiceschanged', onV);
      else window.speechSynthesis.onvoiceschanged = onV;
    } catch (e) {
      try { window.speechSynthesis.onvoiceschanged = onV; } catch (e2) {}
    }
  }
  try { bindVoiceEvents(); } catch (e) {}
  /* v2.7 — no voice at all on this device: show ttsNoVoice toast once per session (sessionStorage flag + in-memory guard). */
  var NOVOICE_KEY = 'malpop_en_tts_novoice_v1';
  var noVoiceShown = false;
  function notifyNoVoice() {
    if (noVoiceShown) return;
    noVoiceShown = true;
    try {
      if (window.sessionStorage && window.sessionStorage.getItem(NOVOICE_KEY)) return;
      if (window.sessionStorage) window.sessionStorage.setItem(NOVOICE_KEY, '1');
    } catch (e) {}
    try { showToast(t('ttsNoVoice')); } catch (e) {}
  }
  /* ═══════════════ 🔊 Native sample MP3 — MP3-first playback + speechSynthesis fallback (v2.6 · 2026-12-30) ═══════════════ */
  var SAMPLE_AUDIO_MAP = {
    "think": "audio/sample/snd-pr-th-01.mp3",
    "three": "audio/sample/snd-pr-th-02.mp3",
    "I think it's the right sink.": "audio/sample/snd-pr-th-01-ex.mp3",
    "right": "audio/sample/snd-pr-rl-01.mp3",
    "rice": "audio/sample/snd-pr-rl-02.mp3",
    "The right light is too bright.": "audio/sample/snd-pr-rl-01-ex.mp3",
    "very": "audio/sample/snd-pr-vb-01.mp3",
    "vest": "audio/sample/snd-pr-vb-02.mp3",
    "It's very cold today.": "audio/sample/snd-pr-vb-01-ex.mp3",
    "fan": "audio/sample/snd-pr-fp-01.mp3",
    "fine": "audio/sample/snd-pr-fp-02.mp3",
    "ship": "audio/sample/snd-pr-vow-01.mp3",
    "bed": "audio/sample/snd-pr-vow-02.mp3",
    "The ship left the port at noon.": "audio/sample/snd-pr-vow-01-ex.mp3",
    "pig": "audio/sample/snd-pr-con-01.mp3",
    "tie": "audio/sample/snd-pr-con-02.mp3",
    "The pig is in the mud.": "audio/sample/snd-pr-con-01-ex.mp3",
    "gonna (= going to)": "audio/sample/snd-pr-link-01.mp3",
    "wanna (= want to)": "audio/sample/snd-pr-link-02.mp3",
    "I'm gonna call you later.": "audio/sample/snd-pr-link-01-ex.mp3",
    "turn it on": "audio/sample/snd-pr-lnk-01.mp3",
    "pick it up": "audio/sample/snd-pr-lnk-02.mp3",
    "Turn it on, please.": "audio/sample/snd-pr-lnk-01-ex.mp3",
    "REcord": "audio/sample/snd-pr-str-01.mp3",
    "PREsent": "audio/sample/snd-pr-str-02.mp3",
    "Keep a record of your spending.": "audio/sample/snd-pr-str-01-ex.mp3",
    "car": "audio/sample/snd-pr-uk-01.mp3",
    "water": "audio/sample/snd-pr-uk-02.mp3",
    "hello": "audio/sample/voc-greet-01.mp3",
    "Hello! Nice to meet you.": "audio/sample/voc-greet-01-ex.mp3",
    "time": "audio/sample/voc-time-01.mp3",
    "What time is it?": "audio/sample/voc-time-01-ex.mp3",
    "A glass of water, please.": "audio/sample/voc-food-01-ex.mp3",
    "airport": "audio/sample/voc-travel-01.mp3",
    "How do I get to the airport?": "audio/sample/voc-travel-01-ex.mp3",
    "job": "audio/sample/voc-work-01.mp3",
    "I'm looking for a new job.": "audio/sample/voc-work-01-ex.mp3",
    "phone": "audio/sample/voc-tech-01.mp3",
    "My phone is dead.": "audio/sample/voc-tech-01-ex.mp3",
    "happy": "audio/sample/voc-feel-01.mp3",
    "I'm so happy today.": "audio/sample/voc-feel-01-ex.mp3",
    "house": "audio/sample/voc-home-01.mp3",
    "We rented a small house.": "audio/sample/voc-home-01-ex.mp3",
    "body": "audio/sample/voc-body-01.mp3",
    "Keep your body hydrated.": "audio/sample/voc-body-01-ex.mp3",
    "go": "audio/sample/voc-verb-01.mp3",
    "Let's go now.": "audio/sample/voc-verb-01-ex.mp3",
    "dollar": "audio/sample/voc-shopping-01.mp3",
    "This T-shirt is ten dollars.": "audio/sample/voc-shopping-01-ex.mp3",
    "relationship": "audio/sample/voc-love-01.mp3",
    "They have a close relationship.": "audio/sample/voc-love-01-ex.mp3",
    "big": "audio/sample/voc-adj-01.mp3",
    "They live in a big house.": "audio/sample/voc-adj-01-ex.mp3",
    "get up": "audio/sample/voc-phrasal-01.mp3",
    "I get up at six every day.": "audio/sample/voc-phrasal-01-ex.mp3",
    "break the ice": "audio/sample/voc-idioms-01.mp3",
    "A funny joke can break the ice.": "audio/sample/voc-idioms-01-ex.mp3",
    "errand": "audio/sample/voc-daily-001.mp3",
    "I have a few errands to run after work.": "audio/sample/voc-daily-001-ex.mp3",
    "onboarding": "audio/sample/voc-biz-001.mp3",
    "Our onboarding program takes two weeks.": "audio/sample/voc-biz-001-ex.mp3",
    "repost": "audio/sample/voc-sns-001.mp3",
    "I had to repost her recipe because it looked so good.": "audio/sample/voc-sns-001-ex.mp3",
    "cleanser": "audio/sample/voc-beauty-001.mp3",
    "Use a gentle cleanser every morning and night.": "audio/sample/voc-beauty-001-ex.mp3",
    "physician": "audio/sample/voc-medical-001.mp3",
    "Please make an appointment with the physician on duty.": "audio/sample/voc-medical-001-ex.mp3",
    "Where is the check-in counter?": "audio/sample/sv-airport-01.mp3",
    "Which terminal is my flight?": "audio/sample/sv-airport-02.mp3",
    "I'd like a window seat, please.": "audio/sample/sv-airport-03.mp3",
    "I'd like an aisle seat, please.": "audio/sample/sv-airport-04.mp3",
    "I'm here on holiday.": "audio/sample/sv-immigration-01.mp3",
    "I'm here for business.": "audio/sample/sv-immigration-02.mp3",
    "I'm staying for two weeks.": "audio/sample/sv-immigration-03.mp3",
    "I'm staying at the Hilton Hotel.": "audio/sample/sv-immigration-04.mp3",
    "I have a reservation for tonight.": "audio/sample/sv-hotel-01.mp3",
    "I'm here to check in.": "audio/sample/sv-hotel-02.mp3",
    "I booked through an app.": "audio/sample/sv-hotel-03.mp3",
    "Is breakfast included?": "audio/sample/sv-hotel-04.mp3",
    "We'd like a table for three, please.": "audio/sample/sv-restaurant-01.mp3",
    "We don't have a reservation.": "audio/sample/sv-restaurant-02.mp3",
    "Could we sit outside?": "audio/sample/sv-restaurant-03.mp3",
    "Could we sit by the window?": "audio/sample/sv-restaurant-04.mp3",
    "Are you free?": "audio/sample/sv-taxi-01.mp3",
    "How much to the airport?": "audio/sample/sv-taxi-02.mp3",
    "Could you use the meter, please?": "audio/sample/sv-taxi-03.mp3",
    "How long will it take?": "audio/sample/sv-taxi-04.mp3",
    "What do you recommend?": "audio/sample/sv-cafe-01.mp3",
    "Could I get an iced latte?": "audio/sample/sv-cafe-02.mp3",
    "Can I get a cappuccino with oat milk?": "audio/sample/sv-cafe-03.mp3",
    "How much is this?": "audio/sample/sv-shopping-01.mp3",
    "Is this on sale?": "audio/sample/sv-shopping-02.mp3",
    "Do you have this in another color?": "audio/sample/sv-shopping-03.mp3",
    "I'd like to see a doctor.": "audio/sample/sv-hospital-01.mp3",
    "I have an appointment at three.": "audio/sample/sv-hospital-02.mp3",
    "Help!": "audio/sample/sv-emergency-01.mp3",
    "Call the police!": "audio/sample/sv-emergency-02.mp3",
    "I'm Mina.": "audio/sample/pt-b-01-ex1.mp3",
    "I'm a nurse.": "audio/sample/pt-b-01-ex2.mp3",
    "My name is Daniel Park.": "audio/sample/pt-b-02-ex1.mp3",
    "My name is Sofia.": "audio/sample/pt-b-02-ex2.mp3",
    "Nice to meet you.": "audio/sample/pt-b-03-ex1.mp3",
    "Nice to see you again.": "audio/sample/pt-b-03-ex2.mp3",
    "This is my friend, Ana.": "audio/sample/pt-b-04-ex1.mp3",
    "This is my bag.": "audio/sample/pt-b-04-ex2.mp3",
    "Where can I buy tickets?": "audio/sample/pt-t-01-ex1.mp3",
    "Where can I get a taxi?": "audio/sample/pt-t-01-ex2.mp3",
    "How do I get to downtown?": "audio/sample/pt-t-02-ex2.mp3",
    "Is it far from here?": "audio/sample/pt-t-03-ex1.mp3",
    "Is it within walking distance?": "audio/sample/pt-t-03-ex2.mp3",
    "Is there a bank near here?": "audio/sample/pt-t-04-ex1.mp3",
    "Is there a café near here?": "audio/sample/pt-t-04-ex2.mp3",
    "I'd like to change my booking, if possible.": "audio/sample/pt-p-01-ex1.mp3",
    "I'd like to ask a question, if possible.": "audio/sample/pt-p-01-ex2.mp3",
    "Could you please send me the file?": "audio/sample/pt-p-02-ex1.mp3",
    "Could you please call me back?": "audio/sample/pt-p-02-ex2.mp3",
    "Would you mind checking this?": "audio/sample/pt-p-03-ex1.mp3",
    "Would you mind waiting a moment?": "audio/sample/pt-p-03-ex2.mp3",
    "Would it be possible to change the date?": "audio/sample/pt-p-04-ex1.mp3",
    "Would it be possible to get a receipt?": "audio/sample/pt-p-04-ex2.mp3",
    "Hey! Long time no see!": "audio/sample/vb-greeting-01-casual.mp3",
    "It's so good to see you! How have you been?": "audio/sample/vb-greeting-01-polite.mp3",
    "Good afternoon. It is a pleasure to see you again.": "audio/sample/vb-greeting-01-formal.mp3",
    "Can I get a latte?": "audio/sample/vb-cafe-01-casual.mp3",
    "I'd like a latte, please.": "audio/sample/vb-cafe-01-polite.mp3",
    "Good morning. I would like a latte, if possible.": "audio/sample/vb-cafe-01-formal.mp3",
    "Your smile totally made my day.": "audio/sample/rz-cute-01.mp3",
    "I get a little nervous around you — in a good way.": "audio/sample/rz-crush-01.mp3",
    "Are you always this charming, or is it just for me?": "audio/sample/rz-flirt-11.mp3",
    "You always make people feel welcome.": "audio/sample/rz-classy-01.mp3",
    "What are you in the mood for — cozy café or a long walk?": "audio/sample/rz-date-01.mp3",
    "I'll get a coffee to go.": "audio/sample/rg-uk-01-us.mp3",
    "I'll get a coffee to take away.": "audio/sample/rg-uk-01-other.mp3",
    "How's it going?": "audio/sample/rg-aus-01-us.mp3",
    "G'day! How ya going?": "audio/sample/rg-aus-01-other.mp3",
    "Hi, everyone!": "audio/sample/rg-south-01-us.mp3",
    "Hi, y'all!": "audio/sample/rg-south-01-other.mp3",
    "Take the 2 train downtown.": "audio/sample/rg-nyc-01-us.mp3",
    "Take the uptown 6.": "audio/sample/rg-nyc-01-other.mp3",
    "Hi, how are you?": "audio/sample/rg-london-01-us.mp3",
    "Alright, mate?": "audio/sample/rg-london-01-other.mp3",
    "How are you? I'm fine, thank you. And you?": "audio/sample/tb-01-textbook.mp3",
    "How's it going? / What's up?": "audio/sample/tb-01-real.mp3",
    "My name is Kim. I am a student.": "audio/sample/tb-02-textbook.mp3",
    "I'm Kim. I'm a student.": "audio/sample/tb-02-real.mp3",
    "though": "audio/sample/gw-001.mp3",
    "It's expensive. I like it, though.": "audio/sample/gw-001-ex.mp3",
    "actually": "audio/sample/gw-021.mp3",
    "It looks easy, but actually it's quite hard.": "audio/sample/gw-021-ex.mp3",
    "kind of": "audio/sample/gw-041.mp3",
    "I'm kind of tired today.": "audio/sample/gw-041-ex.mp3",
    "anyway": "audio/sample/gw-061.mp3",
    "Anyway, let's talk about it tomorrow.": "audio/sample/gw-061-ex.mp3",
    "by the way": "audio/sample/gw-081.mp3",
    "By the way, did you get my email?": "audio/sample/gw-081-ex.mp3",
    "How many bags can I check?": "audio/sample/sv-airport-05.mp3",
    "Is this bag okay as carry-on?": "audio/sample/sv-airport-06.mp3",
    "I'm staying with a friend.": "audio/sample/sv-immigration-05.mp3",
    "Here is my return ticket.": "audio/sample/sv-immigration-06.mp3",
    "What time is breakfast?": "audio/sample/sv-hotel-05.mp3",
    "When is check-out time?": "audio/sample/sv-hotel-06.mp3",
    "Could I have the menu in English?": "audio/sample/sv-restaurant-05.mp3",
    "What's today's special?": "audio/sample/sv-restaurant-06.mp3",
    "Please drive carefully.": "audio/sample/sv-taxi-05.mp3",
    "Could you turn on the AC?": "audio/sample/sv-taxi-06.mp3",
    "One small black coffee, please.": "audio/sample/sv-cafe-04.mp3",
    "Do you have decaf?": "audio/sample/sv-cafe-05.mp3",
    "Could I get it extra hot?": "audio/sample/sv-cafe-06.mp3",
    "Do you have this in a smaller size?": "audio/sample/sv-shopping-04.mp3",
    "Do you have this in a bigger size?": "audio/sample/sv-shopping-05.mp3",
    "Could I try these on?": "audio/sample/sv-shopping-06.mp3",
    "I don't have an appointment.": "audio/sample/sv-hospital-03.mp3",
    "I have a fever and a cough.": "audio/sample/sv-hospital-04.mp3",
    "I have a stomachache.": "audio/sample/sv-hospital-05.mp3",
    "My throat hurts.": "audio/sample/sv-hospital-06.mp3",
    "Call an ambulance!": "audio/sample/sv-emergency-03.mp3",
    "There's been an accident.": "audio/sample/sv-emergency-04.mp3",
    "Someone is injured.": "audio/sample/sv-emergency-05.mp3",
    "She's unconscious.": "audio/sample/sv-emergency-06.mp3",
    "Where is the nearest public beach?": "audio/sample/sv-beach-01.mp3",
    "Can I rent a sunbed and umbrella here?": "audio/sample/sv-beach-02.mp3",
    "How much is a sunbed for the day?": "audio/sample/sv-beach-03.mp3",
    "Is there a changing room nearby?": "audio/sample/sv-beach-04.mp3",
    "Is the water safe for swimming today?": "audio/sample/sv-beach-05.mp3",
    "Can we book a campsite for two nights?": "audio/sample/sv-camp-01.mp3",
    "Do you have a pitch with electricity?": "audio/sample/sv-camp-02.mp3",
    "How much is a tent pitch per night?": "audio/sample/sv-camp-03.mp3",
    "Is there space for a large tent?": "audio/sample/sv-camp-04.mp3",
    "Do you rent tents for beginners?": "audio/sample/sv-camp-05.mp3",
    "I'd like to book a massage, please.": "audio/sample/sv-spa-01.mp3",
    "Do you have any openings today?": "audio/sample/sv-spa-02.mp3",
    "How much is a sixty-minute massage?": "audio/sample/sv-spa-03.mp3",
    "What types of massage do you offer?": "audio/sample/sv-spa-04.mp3",
    "I'd like a relaxing Swedish massage.": "audio/sample/sv-spa-05.mp3",
    "Two tickets for the eight o'clock show, please.": "audio/sample/sv-cinema-01.mp3",
    "Is the film in English with subtitles?": "audio/sample/sv-cinema-02.mp3",
    "What time does the next show start?": "audio/sample/sv-cinema-03.mp3",
    "Which screen is the film on?": "audio/sample/sv-cinema-04.mp3",
    "Can I choose my seat online?": "audio/sample/sv-cinema-05.mp3",
    "Where is the nearest post office?": "audio/sample/sv-post-01.mp3",
    "What time does the post office open?": "audio/sample/sv-post-02.mp3",
    "I'd like to send this parcel to Korea.": "audio/sample/sv-post-03.mp3",
    "How much is the postage to the US?": "audio/sample/sv-post-04.mp3",
    "How long will it take to arrive?": "audio/sample/sv-post-05.mp3",
    "I'd like a haircut, please.": "audio/sample/sv-salon-01.mp3",
    "Just a trim, please.": "audio/sample/sv-salon-02.mp3",
    "Not too short, please.": "audio/sample/sv-salon-03.mp3",
    "Please cut about two centimeters off.": "audio/sample/sv-salon-04.mp3",
    "I'd like layers and side bangs.": "audio/sample/sv-salon-05.mp3",
    "Where is the nearest laundromat?": "audio/sample/sv-laundry-01.mp3",
    "Is this machine for washing or drying?": "audio/sample/sv-laundry-02.mp3",
    "How much is one wash?": "audio/sample/sv-laundry-03.mp3",
    "Do I need coins for the machine?": "audio/sample/sv-laundry-04.mp3",
    "Where can I get change?": "audio/sample/sv-laundry-05.mp3",
    "Where can I get a SIM card near here?": "audio/sample/sv-sim-01.mp3",
    "I'd like a prepaid SIM card.": "audio/sample/sv-sim-02.mp3",
    "How much is a SIM card with data?": "audio/sample/sv-sim-03.mp3",
    "Which plan has the most data?": "audio/sample/sv-sim-04.mp3",
    "I need a SIM for seven days.": "audio/sample/sv-sim-05.mp3",
    "I'd like to order food delivery.": "audio/sample/sv-delivery-01.mp3",
    "Can we order from this app?": "audio/sample/sv-delivery-02.mp3",
    "Do you deliver to this address?": "audio/sample/sv-delivery-03.mp3",
    "How long is the delivery time?": "audio/sample/sv-delivery-04.mp3",
    "Is there a delivery fee?": "audio/sample/sv-delivery-05.mp3",
    "Do you have a family ticket for two adults?": "audio/sample/sv-family-01.mp3",
    "Is there a discount for children?": "audio/sample/sv-family-02.mp3",
    "How much is a child's ticket?": "audio/sample/sv-family-03.mp3",
    "Can we rent a stroller here?": "audio/sample/sv-family-04.mp3",
    "Is the place stroller friendly?": "audio/sample/sv-family-05.mp3",
    "Is this hotel pet friendly?": "audio/sample/sv-pet-01.mp3",
    "Can we bring our small dog?": "audio/sample/sv-pet-02.mp3",
    "What is the pet fee per night?": "audio/sample/sv-pet-03.mp3",
    "Are pets allowed in the room?": "audio/sample/sv-pet-04.mp3",
    "Can my dog stay in the lobby?": "audio/sample/sv-pet-05.mp3",
    "I'd like to enroll in an English course.": "audio/sample/sv-school-01.mp3",
    "What courses do you offer?": "audio/sample/sv-school-02.mp3",
    "How much is the tuition per month?": "audio/sample/sv-school-03.mp3",
    "How long is the course?": "audio/sample/sv-school-04.mp3",
    "What level am I in?": "audio/sample/sv-school-05.mp3",
    "Hi, I just moved in next door.": "audio/sample/sv-neighbor-01.mp3",
    "I'm your new neighbor.": "audio/sample/sv-neighbor-02.mp3",
    "Nice to meet you — I'm Mina.": "audio/sample/sv-neighbor-03.mp3",
    "How long have you lived here?": "audio/sample/sv-neighbor-04.mp3",
    "Is this a quiet street?": "audio/sample/sv-neighbor-05.mp3",
    "What's the weather forecast for today?": "audio/sample/sv-weather-01.mp3",
    "Is it supposed to rain this afternoon?": "audio/sample/sv-weather-02.mp3",
    "Is there a storm warning today?": "audio/sample/sv-weather-03.mp3",
    "Will the typhoon hit this area?": "audio/sample/sv-weather-04.mp3",
    "Is it safe to go outside now?": "audio/sample/sv-weather-05.mp3",
    "Two tickets for the match on Saturday, please.": "audio/sample/sv-stadium-01.mp3",
    "Where is the ticket office?": "audio/sample/sv-stadium-02.mp3",
    "Are there seats in the shade?": "audio/sample/sv-stadium-03.mp3",
    "How much is a seat behind the goal?": "audio/sample/sv-stadium-04.mp3",
    "Can I buy a ticket at the gate?": "audio/sample/sv-stadium-05.mp3",
    "My bag is overweight.": "audio/sample/sv-airport-07.mp3",
    "That's my seat.": "audio/sample/pt-b-05-ex1.mp3",
    "That's a good idea.": "audio/sample/pt-b-05-ex2.mp3",
    "It's cold today.": "audio/sample/pt-b-06-ex1.mp3",
    "It's ten o'clock.": "audio/sample/pt-b-06-ex2.mp3",
    "This is a big city.": "audio/sample/pt-b-07-ex1.mp3",
    "This is a small room.": "audio/sample/pt-b-07-ex2.mp3",
    "I have two brothers.": "audio/sample/pt-b-08-ex1.mp3",
    "I have a question.": "audio/sample/pt-b-08-ex2.mp3",
    "I don't have a pen.": "audio/sample/pt-b-09-ex1.mp3",
    "I don't have time.": "audio/sample/pt-b-09-ex2.mp3",
    "I want a coffee, please.": "audio/sample/pt-b-10-ex1.mp3",
    "I want to go home.": "audio/sample/pt-b-10-ex2.mp3",
    "I'd like a table for two.": "audio/sample/pt-b-11-ex1.mp3",
    "I'd like to book a room.": "audio/sample/pt-b-11-ex2.mp3",
    "I need water.": "audio/sample/pt-b-12-ex1.mp3",
    "I need to go now.": "audio/sample/pt-b-12-ex2.mp3",
    "Do you like coffee?": "audio/sample/pt-b-13-ex1.mp3",
    "Do you have a map?": "audio/sample/pt-b-13-ex2.mp3",
    "Do you like pizza?": "audio/sample/pt-b-14-ex1.mp3",
    "Do you like reading?": "audio/sample/pt-b-14-ex2.mp3",
    "Are you a student?": "audio/sample/pt-b-15-ex1.mp3",
    "Are you okay?": "audio/sample/pt-b-15-ex2.mp3",
    "Is this your bag?": "audio/sample/pt-b-16-ex1.mp3",
    "Is this the station?": "audio/sample/pt-b-16-ex2.mp3",
    "Where is the bathroom?": "audio/sample/pt-b-17-ex1.mp3",
    "Where is the exit?": "audio/sample/pt-b-17-ex2.mp3",
    "What is this?": "audio/sample/pt-b-18-ex1.mp3",
    "What is your name?": "audio/sample/pt-b-18-ex2.mp3",
    "Who is that?": "audio/sample/pt-b-19-ex1.mp3",
    "Who is your teacher?": "audio/sample/pt-b-19-ex2.mp3",
    "When is the meeting?": "audio/sample/pt-b-20-ex1.mp3",
    "When is check-out?": "audio/sample/pt-b-20-ex2.mp3",
    "How are you?": "audio/sample/pt-b-21-ex1.mp3",
    "I'm good, thanks. And you?": "audio/sample/pt-b-21-ex2.mp3",
    "Turn left at the corner.": "audio/sample/pt-t-05-ex1.mp3",
    "Turn right at the traffic light.": "audio/sample/pt-t-05-ex2.mp3",
    "Go straight for two blocks.": "audio/sample/pt-t-06-ex1.mp3",
    "Go straight for three blocks.": "audio/sample/pt-t-06-ex2.mp3",
    "It's five minutes on foot.": "audio/sample/pt-t-07-ex1.mp3",
    "It's ten minutes on foot.": "audio/sample/pt-t-07-ex2.mp3",
    "Take Line 2 to City Hall.": "audio/sample/pt-t-08-ex1.mp3",
    "Take the 15 bus to the market.": "audio/sample/pt-t-08-ex2.mp3",
    "Which line goes to the airport?": "audio/sample/pt-t-09-ex1.mp3",
    "Which line goes to the stadium?": "audio/sample/pt-t-09-ex2.mp3",
    "Does this bus go to downtown?": "audio/sample/pt-t-10-ex1.mp3",
    "Does this bus go to the beach?": "audio/sample/pt-t-10-ex2.mp3",
    "Where do I get off?": "audio/sample/pt-t-11-ex1.mp3",
    "Which stop do I get off at?": "audio/sample/pt-t-11-ex2.mp3",
    "How many stops is it?": "audio/sample/pt-t-12-ex1.mp3",
    "Is it two stops from here?": "audio/sample/pt-t-12-ex2.mp3",
    "Could you take me to this address?": "audio/sample/pt-t-13-ex1.mp3",
    "Could you take me to the airport?": "audio/sample/pt-t-13-ex2.mp3",
    "Please stop here.": "audio/sample/pt-t-14-ex1.mp3",
    "You can stop at the corner.": "audio/sample/pt-t-14-ex2.mp3",
    "Keep the change.": "audio/sample/pt-t-15-ex1.mp3",
    "Here's twenty, keep the change.": "audio/sample/pt-t-15-ex2.mp3",
    "How much is it to the airport?": "audio/sample/pt-t-16-ex1.mp3",
    "How much is it to the station?": "audio/sample/pt-t-16-ex2.mp3",
    "I'd like to check in.": "audio/sample/pt-t-17-ex1.mp3",
    "I have a reservation under Park.": "audio/sample/pt-t-18-ex1.mp3",
    "I have a booking under Sofia.": "audio/sample/pt-t-18-ex2.mp3",
    "I'd like a double room.": "audio/sample/pt-t-19-ex1.mp3",
    "I'd like a quiet room.": "audio/sample/pt-t-19-ex2.mp3",
    "Is breakfast included in the price?": "audio/sample/pt-t-20-ex2.mp3",
    "What time is check-out?": "audio/sample/pt-t-21-ex1.mp3",
    "Is late check-out possible?": "audio/sample/pt-t-21-ex2.mp3",
    "I was wondering if you could help me.": "audio/sample/pt-p-05-ex1.mp3",
    "I was wondering if you have a minute.": "audio/sample/pt-p-05-ex2.mp3",
    "Is it okay if I open the window?": "audio/sample/pt-p-06-ex1.mp3",
    "Is it okay if I sit here?": "audio/sample/pt-p-06-ex2.mp3",
    "Do you mind if I join you?": "audio/sample/pt-p-07-ex1.mp3",
    "Do you mind if I ask something?": "audio/sample/pt-p-07-ex2.mp3",
    "I'm calling about my order.": "audio/sample/pt-p-08-ex1.mp3",
    "I'm calling about a booking.": "audio/sample/pt-p-08-ex2.mp3",
    "I'm writing to confirm our meeting.": "audio/sample/pt-p-09-ex1.mp3",
    "I'm writing to ask about the price.": "audio/sample/pt-p-09-ex2.mp3",
    "Thanks for replying so quickly.": "audio/sample/pt-p-10-ex1.mp3",
    "Thanks for sending the file so quickly.": "audio/sample/pt-p-10-ex2.mp3",
    "I appreciate your help.": "audio/sample/pt-p-11-ex1.mp3",
    "I appreciate your patience.": "audio/sample/pt-p-11-ex2.mp3",
    "Please let me know if you need anything.": "audio/sample/pt-p-12-ex1.mp3",
    "Please let me know if it works.": "audio/sample/pt-p-12-ex2.mp3",
    "Let me know when you're free.": "audio/sample/pt-p-13-ex1.mp3",
    "Let me know by Friday.": "audio/sample/pt-p-13-ex2.mp3",
    "Looking forward to hearing from you.": "audio/sample/pt-p-14-ex1.mp3",
    "Looking forward to the meeting.": "audio/sample/pt-p-14-ex2.mp3",
    "Sorry for the delay.": "audio/sample/pt-p-15-ex1.mp3",
    "Sorry for the late reply.": "audio/sample/pt-p-15-ex2.mp3",
    "My apologies for the mistake.": "audio/sample/pt-p-16-ex1.mp3",
    "My apologies for the confusion.": "audio/sample/pt-p-16-ex2.mp3",
    "Could you clarify this point?": "audio/sample/pt-p-17-ex1.mp3",
    "Could you clarify the timing?": "audio/sample/pt-p-17-ex2.mp3",
    "Just to confirm, you want two?": "audio/sample/pt-p-18-ex1.mp3",
    "Just to confirm, it's at three.": "audio/sample/pt-p-18-ex2.mp3",
    "Could you please confirm the date?": "audio/sample/pt-p-19-ex1.mp3",
    "Could you please confirm your attendance?": "audio/sample/pt-p-19-ex2.mp3",
    "I'd like to confirm my booking.": "audio/sample/pt-p-20-ex1.mp3",
    "I'd like to confirm the details.": "audio/sample/pt-p-20-ex2.mp3",
    "Regarding your email, I agree.": "audio/sample/pt-p-21-ex1.mp3",
    "Regarding the contract, we have a question.": "audio/sample/pt-p-21-ex2.mp3"
  };
  var sampleAudio = { el: null, token: 0, playing: null, last: null };
  /* ═══════════════ ☁️ Backblaze B2 PRO MP3 index (english/audio/b2/<id>.mp3 · 8,515 clips · 2026-12-31 · en-US-JennyNeural · edge-tts)
     1호기 500: Survival 250 (PRO front of the 9 base situations: sv-airport-08 … sv-hotel-36)
       + Patterns 250 (125 patterns × both examples: beginner pt-b-23 … pt-b-65 · travel pt-t-22 … pt-t-67 · polite pt-p-22 … pt-p-62).
     2호기 1,000: Survival 500 (next PRO cards in list order: sv-hotel-37 … sv-shopping-85 — hotel · restaurant · taxi · cafe ·
       shopping · airport · immigration · hospital · emergency) + Patterns 500 (250 patterns × both examples: beginner pt-b-66 … pt-b-151 ·
       travel pt-t-68 … pt-t-158 · polite pt-p-63 … pt-p-145).
     3호기 1,000: Survival 500 (next PRO cards in list order: sv-shopping-86 … sv-camp-47 — shopping · bank · pharmacy · tour · lost ·
       car · beach · camp · transit · hospital · emergency · phone) + Patterns 500 (250 patterns × both examples: beginner pt-b-152 … pt-b-235 ·
       travel pt-t-159 … pt-t-252 · polite pt-p-146 … pt-p-228).
     4호기 1,000: Survival 500 (next PRO cards in list order: sv-camp-48 … sv-neighbor-41 — camp · spa · cinema · post · salon · laundry ·
       sim · delivery · family · pet · school · neighbor) + Patterns 500 (250 patterns × both examples: beginner pt-b-236 … pt-b-321 ·
       travel pt-t-253 … pt-t-339 · polite pt-p-229 … pt-p-312).
     5호기 1,000 (Wave 5): Survival 101 — every remaining PRO card (sv-neighbor-42 … sv-stadium-50 — neighbor · weather · stadium; PRO Survival pool exhausted)
       + Patterns 899 — 449 patterns × both examples (beginner pt-b-322 … pt-b-472 · travel pt-t-340 … pt-t-494 · polite pt-p-313 … pt-p-461)
       + 1 completing example pt-b-549-ex1 (sibling ex2 already mapped to sv-shopping-34).
     6호기 1,000 (Wave 6): Patterns PRO only — 500 patterns × both examples (beginner pt-b-550 … pt-b-716 · travel pt-t-495 … pt-t-665 · polite pt-p-462 … pt-p-627; round-robin · 4 partial travel patterns skipped).
     7호기 1,000 (Wave 7): Patterns PRO only — 500 patterns × both examples (beginner pt-b-717 … pt-b-886 · travel pt-t-666 … pt-t-834 · polite pt-p-628 … pt-p-793; round-robin · 5 partial patterns skipped: pt-b-802 · pt-t-781 · pt-b-853 · pt-t-805 · pt-b-884).
     8호기 1,000 (Wave 8): Patterns PRO only — 500 patterns × both examples (beginner pt-b-887 … pt-b-1056 · travel pt-t-835 … pt-t-1001 · polite pt-p-794 … pt-p-959; round-robin · 3 partial patterns skipped: pt-b-890 · pt-b-901 · pt-b-1016).
     9호기 1,000 (Wave 9): Patterns PRO only — 500 patterns × both examples (beginner pt-b-1057 … pt-b-1231 · travel pt-t-1002 … pt-t-1187 · polite pt-p-960 … pt-p-1125; round-robin · 27 partial patterns skipped: pt-t-1021 · pt-t-1027 · pt-t-1033 · pt-b-1090 · pt-b-1097 · pt-b-1098 · pt-b-1103 · pt-t-1050 · pt-t-1051 · pt-t-1054 · pt-b-1114 · pt-t-1063 · pt-b-1126 · pt-t-1082 · pt-t-1086 · pt-t-1094 · pt-t-1097 · pt-t-1102 · pt-b-1162 · pt-t-1118 · pt-t-1123 · pt-t-1131 · pt-t-1140 · pt-t-1141 · pt-b-1200 · pt-t-1169 · pt-t-1184).
     🔧 2026-12-31 duplicated-article typo fix (data-patterns-ext.js · 50 sentences: a a→a 28 · the the→the 16 · the a→the 4 · my my→My 2):
       24 already-mapped clips re-synthesized (en-US-JennyNeural) and overwritten on B2 — 20 keep their id under the corrected key
       (pt-b-550-ex1/ex2 · pt-t-429-ex1/ex2 · pt-t-432-ex1/ex2 · pt-t-433-ex1/ex2 · pt-t-434-ex2 · pt-t-435-ex1/ex2 ·
       pt-t-436-ex1/ex2 · pt-t-497-ex1/ex2 · pt-t-498-ex1/ex2 · pt-t-500-ex1/ex2 · pt-t-503-ex2) and 4 corrected sentences were already
       covered — 3 by a clean B2 clip (Is there a post office near here? → pt-b-154-ex1 · Is there a pharmacy open now? → pt-t-347-ex1 ·
       Is there a subway station near the hotel? → pt-t-138-ex1) and 1 by a local SAMPLE clip (Is there a bank near here? →
       audio/sample/pt-t-04-ex1.mp3, local-first) — so those 4 old typo keys and their 4 orphan clips were removed.
       B2_AUDIO_MAP 5,519 → 5,515 keys (B2 objects 5,515) · QA qa/verify_typo_fix.py.
     Streamed from the public Backblaze B2 bucket `malpop-audio`:
     https://f004.backblazeb2.com/file/malpop-audio/english/audio/b2/<id>.mp3 (CORS + Range enabled · audio/mpeg).
     Textbook SAMPLE 19 (2026-12-31): 📚 교과서 vs 현실 SAMPLE 12장(tb-01…tb-12) 중 미매핑 19문장 — tb-03-textbook … tb-12-real
       (tb-01·tb-02 textbook+real 4개는 repo 로컬 샘플, tb-11 real "How's it going?"은 rg-aus-01-us.mp3 로컬 기존 매핑 → 제외).
       TTS는 "/"를 공백으로 읽음("Totally. / For sure." → "Totally. For sure.") · B2_AUDIO_MAP 키는 원문 그대로 · 저장소 MP3 추가 0.
     Playback order: repo-local audio/sample/*.mp3 (SAMPLE_AUDIO_MAP · 355 clips) FIRST → B2 stream (this map · 8,515 clips) → smart en-US TTS.
     Mirror of audio/b2_map.json (8,515 keys). ═══════════════ */
  var B2_AUDIO_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/english/';
  var B2_AUDIO_DIR = 'audio/b2/';
  var B2_AUDIO_MAP = {
    "Where is the security check?": "sv-airport-08",
    "Do I need to take off my shoes?": "sv-airport-09",
    "Which gate does the flight leave from?": "sv-airport-10",
    "Is the flight delayed?": "sv-airport-11",
    "How long is the delay?": "sv-airport-12",
    "Has boarding started?": "sv-airport-13",
    "Is this the line for boarding?": "sv-airport-14",
    "My flight was cancelled.": "sv-airport-15",
    "What are my options for the next flight?": "sv-airport-16",
    "Where is the baggage claim?": "sv-airport-17",
    "My luggage didn't arrive.": "sv-airport-18",
    "I can't find my suitcase.": "sv-airport-19",
    "Where do I catch the shuttle bus?": "sv-airport-20",
    "Is there a lounge?": "sv-airport-21",
    "Where can I get a trolley?": "sv-airport-22",
    "How much is the excess baggage fee?": "sv-airport-23",
    "Can I change my flight?": "sv-airport-24",
    "Where is the transfer desk?": "sv-airport-25",
    "Do I need to collect my bags between flights?": "sv-airport-26",
    "What time does boarding close?": "sv-airport-27",
    "Where are the restrooms?": "sv-airport-28",
    "My passport is at the check-in desk.": "sv-airport-29",
    "Is the airport shuttle running now?": "sv-airport-30",
    "Here is my hotel booking.": "sv-immigration-07",
    "I'm traveling alone.": "sv-immigration-08",
    "I'm traveling with my family.": "sv-immigration-09",
    "This is my first visit.": "sv-immigration-10",
    "I'm visiting for tourism.": "sv-immigration-11",
    "I'm visiting relatives.": "sv-immigration-12",
    "I'm a student.": "sv-immigration-13",
    "I have an invitation letter.": "sv-immigration-14",
    "I don't have anything to declare.": "sv-immigration-15",
    "These are gifts for my family.": "sv-immigration-16",
    "I'm carrying only personal items.": "sv-immigration-17",
    "These are my personal belongings.": "sv-immigration-18",
    "I don't speak much English.": "sv-immigration-19",
    "Could I have an interpreter?": "sv-immigration-20",
    "Is this the line for visitors?": "sv-immigration-21",
    "Where is the e-passport gate?": "sv-immigration-22",
    "Where do I fill out the arrival card?": "sv-immigration-23",
    "Do I need a visa?": "sv-immigration-24",
    "I'm here to see my family.": "sv-immigration-25",
    "Could I have a late check-out?": "sv-hotel-07",
    "Could I get a room with a view?": "sv-hotel-08",
    "Is there an elevator?": "sv-hotel-09",
    "Is there a gym?": "sv-hotel-10",
    "How do I connect to the wi-fi?": "sv-hotel-11",
    "The room is too noisy.": "sv-hotel-12",
    "The room is too cold.": "sv-hotel-13",
    "Could someone look at the air conditioning?": "sv-hotel-14",
    "There are no towels in my room.": "sv-hotel-15",
    "Could I get more toilet paper?": "sv-hotel-16",
    "Could someone clean my room?": "sv-hotel-17",
    "Is room service available?": "sv-hotel-18",
    "Could I have an extra bed?": "sv-hotel-19",
    "Could I store my luggage until noon?": "sv-hotel-20",
    "Could you book a taxi for 7 a.m.?": "sv-hotel-21",
    "Can you recommend a good restaurant nearby?": "sv-hotel-22",
    "Is there a laundry service?": "sv-hotel-23",
    "I lost my room key.": "sv-hotel-24",
    "I'd like to check out, please.": "sv-hotel-25",
    "Could you print my invoice?": "sv-hotel-26",
    "Is there a pool?": "sv-hotel-27",
    "What's the address of the hotel?": "sv-hotel-28",
    "Could I change rooms?": "sv-hotel-29",
    "Thank you for a lovely stay.": "sv-hotel-30",
    "What's the soup of the day?": "sv-restaurant-07",
    "Is this dish vegetarian?": "sv-restaurant-08",
    "Does this contain nuts?": "sv-restaurant-09",
    "I'd like it medium rare, please.": "sv-restaurant-10",
    "I'd like it well done, please.": "sv-restaurant-11",
    "Could I have it without onion?": "sv-restaurant-12",
    "Could I have the sauce on the side?": "sv-restaurant-13",
    "Could I get some more water, please?": "sv-restaurant-14",
    "Excuse me, this isn't what I ordered.": "sv-restaurant-15",
    "I ordered the chicken, not the fish.": "sv-restaurant-16",
    "Could you take this back, please?": "sv-restaurant-17",
    "Could I have some bread, please?": "sv-restaurant-18",
    "This is delicious!": "sv-restaurant-19",
    "Could we get some napkins?": "sv-restaurant-20",
    "Could we get the bill when you have a moment?": "sv-restaurant-21",
    "Can we split the bill?": "sv-restaurant-22",
    "Can I pay with cash?": "sv-restaurant-23",
    "Is service charge included?": "sv-restaurant-24",
    "Could I get a doggy bag?": "sv-restaurant-25",
    "Where is the restroom?": "sv-restaurant-26",
    "Do you have a kids' menu?": "sv-restaurant-27",
    "Could you turn down the music a little?": "sv-restaurant-28",
    "I have a reservation under Kim.": "sv-restaurant-29",
    "Thank you, that was lovely.": "sv-restaurant-30",
    "Can you open the window?": "sv-taxi-07",
    "Could you stop at the next corner?": "sv-taxi-08",
    "Just drop me here, please.": "sv-taxi-09",
    "Can you wait for me here?": "sv-taxi-10",
    "I'll be back in five minutes.": "sv-taxi-11",
    "Could you help me with my luggage?": "sv-taxi-12",
    "I need to go to this address.": "sv-taxi-13",
    "Do you take credit cards?": "sv-taxi-14",
    "Is tipping expected?": "sv-taxi-15",
    "Could I get a receipt?": "sv-taxi-16",
    "Here's the fare.": "sv-taxi-17",
    "Do you know this restaurant?": "sv-taxi-18",
    "Can I book you for tomorrow?": "sv-taxi-19",
    "I'd like a receipt for the company.": "sv-taxi-20",
    "Could you take the highway?": "sv-taxi-21",
    "Which way is faster?": "sv-taxi-22",
    "Is this the right way to the station?": "sv-taxi-23",
    "Could you pull over here?": "sv-taxi-24",
    "Thanks, have a good day.": "sv-taxi-25",
    "Could I get it with less sugar?": "sv-cafe-07",
    "Is there a password for the Wi-Fi?": "sv-cafe-08",
    "Could I get that in a paper cup?": "sv-cafe-09",
    "Do you have any vegan pastries?": "sv-cafe-10",
    "What sizes do you have?": "sv-cafe-11",
    "Could I get a refill?": "sv-cafe-12",
    "Could you warm this up?": "sv-cafe-13",
    "Is this seat taken?": "sv-cafe-14",
    "Could I have a napkin?": "sv-cafe-15",
    "Where do I pick up my order?": "sv-cafe-16",
    "I'd like it for here, please.": "sv-cafe-17",
    "Actually, I said no ice.": "sv-cafe-18",
    "Sorry, I think this is someone else's order.": "sv-cafe-19",
    "Could I get a receipt, please?": "sv-cafe-20",
    "Do you accept cards?": "sv-cafe-21",
    "Could you make it a bit sweeter?": "sv-cafe-22",
    "Could I get a bottle of water?": "sv-cafe-23",
    "Do you sell coffee beans?": "sv-cafe-24",
    "Thank you, have a nice day!": "sv-cafe-25",
    "Is this real leather?": "sv-shopping-07",
    "Can you show me that one?": "sv-shopping-08",
    "I'll take this one.": "sv-shopping-09",
    "I'll take two.": "sv-shopping-10",
    "Can I get a bag with that?": "sv-shopping-11",
    "Is tax included in the price?": "sv-shopping-12",
    "Can I pay with my phone?": "sv-shopping-13",
    "Do you have a gift box?": "sv-shopping-14",
    "Can I get a tax refund?": "sv-shopping-15",
    "Yes, I'd like a receipt, please.": "sv-shopping-16",
    "Can I get it wrapped?": "sv-shopping-17",
    "Could you check the price again?": "sv-shopping-18",
    "This is cheaper across the street.": "sv-shopping-19",
    "Could you give me a discount?": "sv-shopping-20",
    "I'm looking for a gift for my mom.": "sv-shopping-21",
    "I'm looking for a pair of sneakers.": "sv-shopping-22",
    "Where is the pharmacy section?": "sv-shopping-23",
    "Is there a pharmacy here?": "sv-shopping-24",
    "Do you sell postcards?": "sv-shopping-25",
    "Can I return this tomorrow?": "sv-shopping-26",
    "I think there's a mistake in the price.": "sv-shopping-27",
    "Do you have this in stock?": "sv-shopping-28",
    "Could you order it for me?": "sv-shopping-29",
    "Thanks, have a good one.": "sv-shopping-30",
    "I've had a headache for two days.": "sv-hospital-07",
    "I have a rash.": "sv-hospital-08",
    "I sprained my ankle.": "sv-hospital-09",
    "I think I broke my arm.": "sv-hospital-10",
    "I cut my finger.": "sv-hospital-11",
    "I'm allergic to penicillin.": "sv-hospital-12",
    "I'm taking these medications.": "sv-hospital-13",
    "I'm pregnant.": "sv-hospital-14",
    "I have diabetes.": "sv-hospital-15",
    "Is it serious?": "sv-hospital-16",
    "Do I need an injection?": "sv-hospital-17",
    "How long will it take to recover?": "sv-hospital-18",
    "Where is the pharmacy?": "sv-hospital-19",
    "Can I have a receipt for insurance?": "sv-hospital-20",
    "How much is the consultation?": "sv-hospital-21",
    "Can I pay by card?": "sv-hospital-22",
    "Do I need a follow-up appointment?": "sv-hospital-23",
    "Thank you, doctor.": "sv-hospital-24",
    "Where is the nearest emergency room?": "sv-hospital-25",
    "He's not breathing.": "sv-emergency-07",
    "I need a doctor right now.": "sv-emergency-08",
    "Where is the hospital?": "sv-emergency-09",
    "We need help here.": "sv-emergency-10",
    "My wallet was stolen.": "sv-emergency-11",
    "My phone was stolen.": "sv-emergency-12",
    "I've been robbed.": "sv-emergency-13",
    "Someone stole my bag.": "sv-emergency-14",
    "There's a fire!": "sv-emergency-15",
    "Can you help me, please?": "sv-emergency-16",
    "I can't find my child.": "sv-emergency-17",
    "My friend is missing.": "sv-emergency-18",
    "Is there an English-speaking officer?": "sv-emergency-19",
    "Thank you for coming so quickly.": "sv-emergency-20",
    "Where do I drop off my bags?": "sv-airport-31",
    "Is this the right line for my airline?": "sv-airport-32",
    "Can I have an extra bag tag?": "sv-airport-33",
    "My name is spelled wrong on the ticket.": "sv-airport-34",
    "Can I move to an exit row?": "sv-airport-35",
    "I'd like to sit next to my friend.": "sv-airport-36",
    "Is the flight on time?": "sv-airport-37",
    "Which carousel is my baggage on?": "sv-airport-38",
    "My bag is damaged.": "sv-airport-39",
    "I left my backpack on the plane.": "sv-airport-40",
    "Where is the lost and found?": "sv-airport-41",
    "How do I get to the city from here?": "sv-airport-42",
    "Is the train to the city running?": "sv-airport-43",
    "Where can I buy a SIM card?": "sv-airport-44",
    "Is there free Wi-Fi here?": "sv-airport-45",
    "Do I have to go through security again?": "sv-airport-47",
    "How long is the layover?": "sv-airport-48",
    "Where is the boarding pass scanner?": "sv-airport-49",
    "Can I bring this bottle through security?": "sv-airport-50",
    "Is there a water fountain past security?": "sv-airport-51",
    "What time do the shops open?": "sv-airport-52",
    "Where is the currency exchange?": "sv-airport-53",
    "Can I check in my carry-on too?": "sv-airport-54",
    "Is there a priority lane for security?": "sv-airport-55",
    "My connecting flight was missed.": "sv-airport-56",
    "Can you put me on the next flight?": "sv-airport-57",
    "Where do I go for transit passengers?": "sv-airport-58",
    "Could you page my travel partner?": "sv-airport-59",
    "Do I need to pick up my bags and recheck them?": "sv-airport-60",
    "I'm here to visit friends.": "sv-immigration-26",
    "I'm traveling for two weeks.": "sv-immigration-27",
    "My return flight is on the tenth.": "sv-immigration-28",
    "I have a hotel reservation for five nights.": "sv-immigration-29",
    "Here is my address in the city.": "sv-immigration-30",
    "I'm staying at this address.": "sv-immigration-31",
    "This is my first time in the country.": "sv-immigration-32",
    "I'm traveling with my wife and child.": "sv-immigration-33",
    "I have a connecting flight tomorrow.": "sv-immigration-34",
    "I'm here for a short vacation.": "sv-immigration-35",
    "I'm here to attend a conference.": "sv-immigration-36",
    "I'm here to study for a semester.": "sv-immigration-37",
    "I have a student visa.": "sv-immigration-38",
    "I have a work permit.": "sv-immigration-39",
    "I have nothing to declare.": "sv-immigration-40",
    "I'm carrying clothes and gifts.": "sv-immigration-41",
    "I have some souvenirs in my bag.": "sv-immigration-42",
    "I'm not carrying any food.": "sv-immigration-43",
    "I'm carrying only a small amount of cash.": "sv-immigration-44",
    "Sorry, I didn't understand the question.": "sv-immigration-45",
    "Could you repeat that, please?": "sv-immigration-46",
    "Could you speak more slowly, please?": "sv-immigration-47",
    "Is this the correct line for non-citizens?": "sv-immigration-48",
    "Where should I go for the interview?": "sv-immigration-49",
    "Do I need to take off my hat?": "sv-immigration-50",
    "Should I remove my shoes and belt?": "sv-immigration-51",
    "My fingerprints are ready.": "sv-immigration-52",
    "Where do I get my passport stamped?": "sv-immigration-53",
    "I have my travel insurance here.": "sv-immigration-54",
    "Thank you, have a good day.": "sv-immigration-55",
    "Do you have any rooms available tonight?": "sv-hotel-31",
    "How much is a room for one night?": "sv-hotel-32",
    "Does the room have a private bathroom?": "sv-hotel-33",
    "Is there free breakfast included?": "sv-hotel-34",
    "Could I see the room first?": "sv-hotel-35",
    "Is the room on a quiet floor?": "sv-hotel-36",
    "How many people?": "pt-b-23-ex1",
    "How many tickets do you need?": "pt-b-23-ex2",
    "Could I have the wi-fi password?": "pt-t-22-ex1",
    "What's the wi-fi password?": "pt-t-22-ex2",
    "With regard to the invoice, it is paid.": "pt-p-22-ex1",
    "With regard to your request, we can help.": "pt-p-22-ex2",
    "How long does it take?": "pt-b-24-ex1",
    "How long is the meeting?": "pt-b-24-ex2",
    "The air conditioning isn't working.": "pt-t-23-ex1",
    "The hot water isn't working.": "pt-t-23-ex2",
    "As discussed, we will meet at three.": "pt-p-23-ex1",
    "As discussed, the price is fixed.": "pt-p-23-ex2",
    "I'm from Vietnam.": "pt-b-25-ex1",
    "I'm from Busan.": "pt-b-25-ex2",
    "Could I get an extra towel?": "pt-t-24-ex1",
    "Could I get an extra pillow?": "pt-t-24-ex2",
    "As mentioned earlier, the deadline is Friday.": "pt-p-24-ex1",
    "As mentioned in the email, please sign.": "pt-p-24-ex2",
    "I live in Seoul.": "pt-b-26-ex1",
    "I live in a small apartment.": "pt-b-26-ex2",
    "Could you keep my luggage?": "pt-t-25-ex1",
    "Could I leave my bags here?": "pt-t-25-ex2",
    "Please find the report attached.": "pt-p-25-ex1",
    "Please find my resume attached.": "pt-p-25-ex2",
    "I work at a bank.": "pt-b-27-ex1",
    "I work as a designer.": "pt-b-27-ex2",
    "Could you call a taxi for me?": "pt-t-26-ex1",
    "Could you call me a taxi?": "pt-t-26-ex2",
    "Attached is the invoice for June.": "pt-p-26-ex1",
    "Attached is the file you asked for.": "pt-p-26-ex2",
    "I'm learning English.": "pt-b-28-ex1",
    "I'm learning to drive.": "pt-b-28-ex2",
    "Can I leave my bags here?": "pt-t-27-ex1",
    "Can I leave my bags until noon?": "pt-t-27-ex2",
    "Please see the details below.": "pt-p-27-ex1",
    "Please see the table below.": "pt-p-27-ex2",
    "Can I have the menu?": "pt-b-29-ex1",
    "Can I sit here?": "pt-b-29-ex2",
    "A table for two, please.": "pt-t-28-ex1",
    "A table for four, please.": "pt-t-28-ex2",
    "I'm reaching out about a job opening.": "pt-p-28-ex1",
    "I'm reaching out about your product.": "pt-p-28-ex2",
    "Can you help me?": "pt-b-30-ex1",
    "Can you say that again?": "pt-b-30-ex2",
    "Do you have a table for two?": "pt-t-29-ex1",
    "Do you have a table for three?": "pt-t-29-ex2",
    "Could we meet by Wednesday?": "pt-p-29-ex1",
    "Could we finish this by Friday?": "pt-p-29-ex2",
    "Could you help me, please?": "pt-b-31-ex1",
    "Could you speak slowly?": "pt-b-31-ex2",
    "Can I see the menu, please?": "pt-t-30-ex1",
    "Could we get the menu?": "pt-t-30-ex2",
    "Can we schedule a call for Monday?": "pt-p-30-ex1",
    "Can we schedule a meeting for ten?": "pt-p-30-ex2",
    "Can I have a water, please?": "pt-b-32-ex1",
    "Can I have a receipt?": "pt-b-32-ex2",
    "I'll have this, please.": "pt-t-32-ex1",
    "I'll have the pasta.": "pt-t-32-ex2",
    "Would three o'clock work for you?": "pt-p-31-ex1",
    "Would Friday work for you?": "pt-p-31-ex2",
    "I can swim.": "pt-b-33-ex1",
    "I can speak a little English.": "pt-b-33-ex2",
    "I'd like the salad without onions.": "pt-t-33-ex1",
    "I'd like it without cheese.": "pt-t-33-ex2",
    "Are you available on Monday?": "pt-p-32-ex1",
    "Are you available on the 12th?": "pt-p-32-ex2",
    "I can't eat spicy food.": "pt-b-34-ex1",
    "I can't find my phone.": "pt-b-34-ex2",
    "I'm allergic to nuts.": "pt-t-34-ex1",
    "I'm allergic to seafood.": "pt-t-34-ex2",
    "Does Tuesday suit you?": "pt-p-33-ex1",
    "Does two o'clock suit you?": "pt-p-33-ex2",
    "I don't eat meat.": "pt-b-35-ex1",
    "I don't understand.": "pt-b-35-ex2",
    "Is it spicy?": "pt-t-35-ex1",
    "Is it very spicy?": "pt-t-35-ex2",
    "Let's move the meeting to three.": "pt-p-34-ex1",
    "Let's move the meeting to tomorrow.": "pt-p-34-ex2",
    "I usually drink tea.": "pt-b-36-ex1",
    "I usually get up at seven.": "pt-b-36-ex2",
    "Could I get this to go?": "pt-t-36-ex1",
    "Could I get a box for the rest?": "pt-t-36-ex2",
    "I'm afraid I have to cancel.": "pt-p-35-ex1",
    "I'm afraid I have to say no.": "pt-p-35-ex2",
    "I'm waiting for the bus.": "pt-b-37-ex1",
    "I'm working from home.": "pt-b-37-ex2",
    "Could we have the bill, please?": "pt-t-37-ex1",
    "Could we get the check?": "pt-t-37-ex2",
    "Unfortunately, we're fully booked.": "pt-p-36-ex1",
    "Unfortunately, I can't make it.": "pt-p-36-ex2",
    "There is a bank near here.": "pt-b-38-ex1",
    "There is a problem.": "pt-b-38-ex2",
    "Is the tip included?": "pt-t-39-ex1",
    "Do you add a service charge?": "pt-t-39-ex2",
    "I'm afraid that change is not possible.": "pt-p-37-ex1",
    "I'm afraid early check-in is not possible.": "pt-p-37-ex2",
    "There are two rooms.": "pt-b-39-ex1",
    "There are many people here.": "pt-b-39-ex2",
    "Can I get a receipt?": "pt-t-41-ex1",
    "Could I get a receipt with the name?": "pt-t-41-ex2",
    "We regret to inform you that your flight is cancelled.": "pt-p-38-ex1",
    "We regret to inform you that the event is cancelled.": "pt-p-38-ex2",
    "Is there a pharmacy around here?": "pt-b-40-ex1",
    "Is there wi-fi?": "pt-b-40-ex2",
    "I'm just looking, thanks.": "pt-t-42-ex1",
    "I'm just browsing, thanks.": "pt-t-42-ex2",
    "Thank you for your understanding.": "pt-p-39-ex1",
    "Thank you for your patience and understanding.": "pt-p-39-ex2",
    "Let's go.": "pt-b-41-ex1",
    "Let's take a taxi.": "pt-b-41-ex2",
    "Do you have this in a large?": "pt-t-43-ex1",
    "Do you have this in black?": "pt-t-43-ex2",
    "I'd be happy to help.": "pt-p-40-ex1",
    "I'd be happy to send it today.": "pt-p-40-ex2",
    "I think it's good.": "pt-b-42-ex1",
    "I think so.": "pt-b-42-ex2",
    "Can I try this on?": "pt-t-44-ex1",
    "Where can I try this on?": "pt-t-44-ex2",
    "I'd be glad to join the meeting.": "pt-p-41-ex1",
    "I'd be glad to assist.": "pt-p-41-ex2",
    "I like this city.": "pt-b-43-ex1",
    "I like trying new food.": "pt-b-43-ex2",
    "Where is the fitting room?": "pt-t-45-ex1",
    "Is the fitting room free?": "pt-t-45-ex2",
    "Let me check for you.": "pt-p-42-ex1",
    "Let me call and confirm for you.": "pt-p-42-ex2",
    "I don't like noisy places.": "pt-b-44-ex1",
    "I don't like waiting.": "pt-b-44-ex2",
    "How much is it with tax?": "pt-t-46-ex1",
    "Is tax included?": "pt-t-46-ex2",
    "I'll look into it right away.": "pt-p-43-ex1",
    "I'll look into the issue today.": "pt-p-43-ex2",
    "I'm not from here.": "pt-b-45-ex1",
    "I'm not hungry.": "pt-b-45-ex2",
    "Is there a discount?": "pt-t-47-ex1",
    "Is there anything on sale?": "pt-t-47-ex2",
    "I'll get back to you by Friday.": "pt-p-44-ex1",
    "I'll get back to you later today.": "pt-p-44-ex2",
    "It's not far.": "pt-b-46-ex1",
    "It's not my bag.": "pt-b-46-ex2",
    "Can I get a refund?": "pt-t-48-ex1",
    "Can I get a refund within seven days?": "pt-t-48-ex2",
    "I'll follow up next week.": "pt-p-45-ex1",
    "I'll follow up tomorrow morning.": "pt-p-45-ex2",
    "Tea and toast, please.": "pt-b-47-ex1",
    "Mom and Dad are here.": "pt-b-47-ex2",
    "Can I exchange this?": "pt-t-49-ex1",
    "Can I exchange it for a bigger size?": "pt-t-49-ex2",
    "Please don't hesitate to contact me.": "pt-p-46-ex1",
    "Please don't hesitate to ask.": "pt-p-46-ex2",
    "It's small but clean.": "pt-b-48-ex1",
    "I want to go, but I'm tired.": "pt-b-48-ex2",
    "I'd like three of these.": "pt-t-50-ex1",
    "I'd like two of those, please.": "pt-t-50-ex2",
    "Please reach out if you have questions.": "pt-p-47-ex1",
    "Please reach out if you need help.": "pt-p-47-ex2",
    "I'm late because of the rain.": "pt-b-49-ex1",
    "I like it because it's quiet.": "pt-b-49-ex2",
    "Could I get a bag, please?": "pt-t-51-ex1",
    "Could I get a small bag?": "pt-t-51-ex2",
    "Should you have any questions, please ask.": "pt-p-48-ex1",
    "Should you have any questions, contact me.": "pt-p-48-ex2",
    "I'm tired, so I'm going home.": "pt-b-50-ex1",
    "It was raining, so we stayed in.": "pt-b-50-ex2",
    "A large coffee, please.": "pt-t-52-ex1",
    "A medium tea, please.": "pt-t-52-ex2",
    "If you have any questions, just ask.": "pt-p-49-ex1",
    "If you have any questions, let me know.": "pt-p-49-ex2",
    "Where are you going?": "pt-b-51-ex1",
    "Where are you staying?": "pt-b-51-ex2",
    "For here, please.": "pt-t-53-ex1",
    "To go, please.": "pt-t-53-ex2",
    "Let me know your thoughts.": "pt-p-50-ex1",
    "Let me know your thoughts when you can.": "pt-p-50-ex2",
    "What kind of tea do you have?": "pt-b-53-ex1",
    "What kind of music do you like?": "pt-b-53-ex2",
    "Could I get it with oat milk?": "pt-t-54-ex1",
    "Could I get it with less ice?": "pt-t-54-ex2",
    "Could I get your feedback on the plan?": "pt-p-51-ex1",
    "Could I get your feedback on the design?": "pt-p-51-ex2",
    "Which bus goes downtown?": "pt-b-54-ex1",
    "Which do you prefer?": "pt-b-54-ex2",
    "No sugar, please.": "pt-t-55-ex1",
    "No ice, please.": "pt-t-55-ex2",
    "I agree with you.": "pt-p-52-ex1",
    "I agree with that idea.": "pt-p-52-ex2",
    "What's your name?": "pt-b-55-ex1",
    "What's your phone number?": "pt-b-55-ex2",
    "Could I get another cup?": "pt-t-56-ex1",
    "Could I get another spoon?": "pt-t-56-ex2",
    "I completely agree.": "pt-p-53-ex1",
    "I completely agree with that point.": "pt-p-53-ex2",
    "This is delicious.": "pt-b-56-ex1",
    "This is heavy.": "pt-b-56-ex2",
    "Where's the nearest pharmacy?": "pt-t-57-ex1",
    "Where's the nearest toilet?": "pt-t-57-ex2",
    "I see your point, but we need more time.": "pt-p-54-ex1",
    "I see your point, but I have a concern.": "pt-p-54-ex2",
    "I'm looking for the station.": "pt-b-57-ex1",
    "I'm looking for a hotel.": "pt-b-57-ex2",
    "I need help.": "pt-t-58-ex1",
    "Excuse me, I need help.": "pt-t-58-ex2",
    "That's a fair point.": "pt-p-55-ex1",
    "That's a fair point, thank you.": "pt-p-55-ex2",
    "I'm going to visit my parents.": "pt-b-58-ex1",
    "I'm going to take the train.": "pt-b-58-ex2",
    "I'm lost.": "pt-t-59-ex1",
    "I think I'm lost.": "pt-t-59-ex2",
    "Could I add something?": "pt-p-56-ex1",
    "Could I add one thing?": "pt-p-56-ex2",
    "I'm going to the airport.": "pt-b-59-ex1",
    "I'm going to bed.": "pt-b-59-ex2",
    "Could you show me on the map?": "pt-t-60-ex1",
    "Could you point it out on my map?": "pt-t-60-ex2",
    "To be honest, I prefer plan A.": "pt-p-57-ex1",
    "To be honest, I'm not sure.": "pt-p-57-ex2",
    "I want to buy a ticket.": "pt-b-60-ex1",
    "I want to rest.": "pt-b-60-ex2",
    "Can you write it down?": "pt-t-61-ex1",
    "Could you write the address down?": "pt-t-61-ex2",
    "In my opinion, we should wait.": "pt-p-58-ex1",
    "In my opinion, the price is fair.": "pt-p-58-ex2",
    "I'd like to try that.": "pt-b-61-ex1",
    "I'd like to order.": "pt-b-61-ex2",
    "Could you say that slower?": "pt-t-62-ex1",
    "Could you repeat that more slowly?": "pt-t-62-ex2",
    "From my point of view, this works well.": "pt-p-59-ex1",
    "From my point of view, it's too early.": "pt-p-59-ex2",
    "I have to go now.": "pt-b-62-ex1",
    "I have to pay first.": "pt-b-62-ex2",
    "I'm sorry, I didn't catch that.": "pt-t-64-ex1",
    "Sorry, could you say that again?": "pt-t-64-ex2",
    "I think we should wait.": "pt-p-60-ex1",
    "I think we should start now.": "pt-p-60-ex2",
    "I need to use the bathroom.": "pt-b-63-ex1",
    "I need to charge my phone.": "pt-b-63-ex2",
    "Could you translate this for me?": "pt-t-65-ex1",
    "Could you read this for me?": "pt-t-65-ex2",
    "Maybe we could try another way.": "pt-p-61-ex1",
    "Maybe we could ask the client.": "pt-p-61-ex2",
    "I don't know, sorry.": "pt-b-64-ex1",
    "I don't know where it is.": "pt-b-64-ex2",
    "I need to see a doctor.": "pt-t-66-ex1",
    "I need to see a dentist.": "pt-t-66-ex2",
    "What if we ask them directly?": "pt-p-62-ex1",
    "What if we move it to Friday?": "pt-p-62-ex2",
    "I understand, thank you.": "pt-b-65-ex1",
    "Sorry, I don't understand.": "pt-b-65-ex2",
    "I don't feel well.": "pt-t-67-ex1",
    "I feel sick.": "pt-t-67-ex2",
    "I'd prefer a non-smoking room.": "sv-hotel-37",
    "Could I have a room on a low floor?": "sv-hotel-38",
    "What is the Wi-Fi password?": "sv-hotel-39",
    "Is breakfast served in the lobby?": "sv-hotel-40",
    "What time does the front desk close?": "sv-hotel-41",
    "Could you keep my passport in the safe?": "sv-hotel-42",
    "Is there a safe in the room?": "sv-hotel-43",
    "Could I get a blanket for the sofa?": "sv-hotel-45",
    "The TV isn't working.": "sv-hotel-46",
    "The light in the bathroom is broken.": "sv-hotel-47",
    "The shower has no hot water.": "sv-hotel-48",
    "Could someone fix the toilet?": "sv-hotel-49",
    "The key card doesn't work.": "sv-hotel-50",
    "Could you make up a new key card?": "sv-hotel-51",
    "Could I have a wake-up call at six?": "sv-hotel-52",
    "Is it okay to leave my bags after check-out?": "sv-hotel-53",
    "Could you call me a taxi to the airport?": "sv-hotel-54",
    "How far is it from here to the station?": "sv-hotel-55",
    "Where is the nearest convenience store?": "sv-hotel-56",
    "Could you write down the Wi-Fi code?": "sv-hotel-57",
    "Can I check in early?": "sv-hotel-58",
    "Can I pay for the room when I leave?": "sv-hotel-59",
    "Is there a shuttle to the airport tomorrow?": "sv-hotel-60",
    "Could we have a booth, please?": "sv-restaurant-32",
    "Could we sit near the window?": "sv-restaurant-33",
    "Is there a wait right now?": "sv-restaurant-34",
    "How long is the wait?": "sv-restaurant-35",
    "Could I see the drinks menu?": "sv-restaurant-36",
    "What do you recommend here?": "sv-restaurant-37",
    "Is this dish very spicy?": "sv-restaurant-38",
    "Does this have dairy in it?": "sv-restaurant-39",
    "I'm allergic to peanuts.": "sv-restaurant-40",
    "Could I have it without nuts?": "sv-restaurant-41",
    "Could I order without cheese, please?": "sv-restaurant-42",
    "I'll have the same as my friend.": "sv-restaurant-43",
    "Could I get the sauce on the side?": "sv-restaurant-44",
    "Could we order some appetizers first?": "sv-restaurant-45",
    "Could I have another glass of water?": "sv-restaurant-46",
    "Could I get some ice, please?": "sv-restaurant-47",
    "Is there a kids' portion?": "sv-restaurant-48",
    "Could I get extra napkins?": "sv-restaurant-49",
    "Sorry, we're still deciding.": "sv-restaurant-50",
    "Could we have the check, please?": "sv-restaurant-51",
    "Is service included in the bill?": "sv-restaurant-52",
    "Can we pay separately?": "sv-restaurant-53",
    "Do you take mobile pay?": "sv-restaurant-54",
    "Could you box this up for me?": "sv-restaurant-55",
    "I think the bill is wrong.": "sv-restaurant-56",
    "This isn't what I ordered.": "sv-restaurant-57",
    "Could we move to another table?": "sv-restaurant-58",
    "It's a bit cold in here.": "sv-restaurant-59",
    "Could we have a candle, please?": "sv-restaurant-60",
    "Can you take me to this hotel?": "sv-taxi-26",
    "Do you know where this place is?": "sv-taxi-27",
    "How much is the fare to downtown?": "sv-taxi-28",
    "Is the meter running?": "sv-taxi-29",
    "Please turn on the meter.": "sv-taxi-30",
    "Can you drive slower, please?": "sv-taxi-31",
    "Can you go faster? I'm in a hurry.": "sv-taxi-32",
    "I'm late for a flight.": "sv-taxi-33",
    "How long to the airport at this time?": "sv-taxi-34",
    "Could you avoid the highway?": "sv-taxi-35",
    "Is this the fastest route?": "sv-taxi-36",
    "Please take the tunnel.": "sv-taxi-37",
    "Could you wait for me here?": "sv-taxi-38",
    "I'll only be two minutes.": "sv-taxi-39",
    "Could you pop the trunk, please?": "sv-taxi-40",
    "Could you help me put this in the trunk?": "sv-taxi-41",
    "Could you lower the air conditioning?": "sv-taxi-43",
    "Please turn here.": "sv-taxi-44",
    "Please pull over at the next gas station.": "sv-taxi-45",
    "Could you stop right in front of the door?": "sv-taxi-46",
    "Can I get out here?": "sv-taxi-47",
    "Do you have change for a fifty?": "sv-taxi-48",
    "I only have a card. Do you take cards?": "sv-taxi-49",
    "Could you give me a receipt?": "sv-taxi-50",
    "Could you call another taxi for me?": "sv-taxi-51",
    "Do you have a phone number I can call?": "sv-taxi-52",
    "Are you available at eight tomorrow?": "sv-taxi-53",
    "Is the tip included in the fare?": "sv-taxi-54",
    "Have a good night, thank you.": "sv-taxi-55",
    "Could I get a large cappuccino, please?": "sv-cafe-26",
    "Could I get a medium drip coffee?": "sv-cafe-27",
    "Do you have any decaf espresso?": "sv-cafe-28",
    "Could I get an extra shot?": "sv-cafe-29",
    "Could I get it in a to-go cup?": "sv-cafe-30",
    "Is there a charge for oat milk?": "sv-cafe-31",
    "Could I get soy milk instead?": "sv-cafe-32",
    "No sweetener, please.": "sv-cafe-33",
    "Could I have two sugars?": "sv-cafe-34",
    "Do you have any gluten-free snacks?": "sv-cafe-35",
    "What's your best seller?": "sv-cafe-36",
    "Could I get the sandwich heated?": "sv-cafe-37",
    "Is the soup vegetarian?": "sv-cafe-38",
    "Does this pastry have nuts?": "sv-cafe-39",
    "Could I get a croissant, please?": "sv-cafe-40",
    "Could I get a glass of tap water?": "sv-cafe-41",
    "Could I get a cup of hot water?": "sv-cafe-42",
    "Could I get a lid for the cup?": "sv-cafe-43",
    "Could I have a stirrer, please?": "sv-cafe-44",
    "Is the Wi-Fi password on the board?": "sv-cafe-45",
    "Could I plug in my laptop here?": "sv-cafe-46",
    "Could I sit at that table?": "sv-cafe-47",
    "Could you clear this table, please?": "sv-cafe-48",
    "Could I get a receipt for the order?": "sv-cafe-49",
    "Actually, I ordered it with ice.": "sv-cafe-50",
    "Could I get a straw, please?": "sv-cafe-51",
    "Could you put it in a ceramic cup?": "sv-cafe-52",
    "Do you sell sandwiches to go?": "sv-cafe-53",
    "Could I get a refill of coffee?": "sv-cafe-54",
    "Could I get the Wi-Fi password, please?": "sv-cafe-55",
    "Excuse me, how much is this?": "sv-shopping-31",
    "Is this the price with tax?": "sv-shopping-32",
    "Do you have this in medium?": "sv-shopping-33",
    "Do you have this in extra large?": "sv-shopping-34",
    "Do you have it in black?": "sv-shopping-35",
    "Do you have a smaller size in this style?": "sv-shopping-36",
    "Could I try on this jacket?": "sv-shopping-37",
    "Is this machine washable?": "sv-shopping-39",
    "Is this made of cotton?": "sv-shopping-40",
    "Is this on sale this week?": "sv-shopping-41",
    "Is there a discount for members?": "sv-shopping-42",
    "Do you have any other colors?": "sv-shopping-43",
    "Do you have this in a different style?": "sv-shopping-44",
    "I'd like to buy two of these.": "sv-shopping-45",
    "Are these the same price?": "sv-shopping-46",
    "Could you check the stock in another store?": "sv-shopping-47",
    "Could you hold this for me until tomorrow?": "sv-shopping-48",
    "Can I pay by credit card here?": "sv-shopping-49",
    "Do you accept mobile payment?": "sv-shopping-50",
    "Could you gift wrap this?": "sv-shopping-52",
    "Can I get a receipt, please?": "sv-shopping-53",
    "What is your return policy?": "sv-shopping-54",
    "Can I exchange this for a different size?": "sv-shopping-55",
    "Could I get a tax refund form?": "sv-shopping-56",
    "I think the label shows a different price.": "sv-shopping-57",
    "Is this available online too?": "sv-shopping-58",
    "Do you have any recommendations for a gift?": "sv-shopping-59",
    "Thank you, I'll think about it.": "sv-shopping-60",
    "I need to see a doctor, please.": "sv-hospital-26",
    "I have a cold and a sore throat.": "sv-hospital-27",
    "I have a headache and a fever.": "sv-hospital-28",
    "I've had a cough for a week.": "sv-hospital-29",
    "My ears are hurting.": "sv-hospital-30",
    "I have a toothache.": "sv-hospital-31",
    "I hurt my back yesterday.": "sv-hospital-32",
    "I twisted my ankle.": "sv-hospital-33",
    "I have a cut on my hand.": "sv-hospital-34",
    "I think I have food poisoning.": "sv-hospital-35",
    "I feel dizzy.": "sv-hospital-36",
    "I have a rash on my arm.": "sv-hospital-37",
    "I'm having trouble breathing.": "sv-hospital-38",
    "I have chest pain.": "sv-hospital-39",
    "I'm allergic to shellfish.": "sv-hospital-40",
    "I'm allergic to aspirin.": "sv-hospital-41",
    "I'm taking blood pressure medicine.": "sv-hospital-42",
    "Is there a doctor who speaks English?": "sv-hospital-43",
    "Could you write that down for me?": "sv-hospital-44",
    "How often should I take this medicine?": "sv-hospital-45",
    "Should I take it with food?": "sv-hospital-46",
    "How long will I be sick?": "sv-hospital-47",
    "Do I need to come back tomorrow?": "sv-hospital-48",
    "Could I get a doctor's note for work?": "sv-hospital-49",
    "Is there a restroom here?": "sv-hospital-50",
    "I need help!": "sv-emergency-21",
    "Please call an ambulance.": "sv-emergency-22",
    "My friend is hurt.": "sv-emergency-23",
    "I cut my hand and it won't stop bleeding.": "sv-emergency-24",
    "I fell down the stairs.": "sv-emergency-25",
    "Someone is having a seizure.": "sv-emergency-26",
    "He can't breathe.": "sv-emergency-27",
    "She has chest pain.": "sv-emergency-28",
    "My child is missing.": "sv-emergency-29",
    "Please call the police.": "sv-emergency-30",
    "My passport was stolen.": "sv-emergency-31",
    "My bag was stolen from the hotel.": "sv-emergency-32",
    "Someone broke into my car.": "sv-emergency-33",
    "There's been a car accident.": "sv-emergency-34",
    "There's a fire in the building.": "sv-emergency-35",
    "I'm stuck in the elevator.": "sv-emergency-36",
    "Someone is following me.": "sv-emergency-37",
    "Please send someone right away.": "sv-emergency-38",
    "Our hotel is at this address.": "sv-emergency-39",
    "I need an interpreter.": "sv-emergency-40",
    "Is there a hospital nearby?": "sv-emergency-41",
    "Could you take us to the nearest hospital?": "sv-emergency-42",
    "I don't know where I am.": "sv-emergency-43",
    "Could you write down the police station address?": "sv-emergency-44",
    "Please help me find my family.": "sv-emergency-45",
    "Where can I get a luggage cart?": "sv-airport-61",
    "Is this the line for security?": "sv-airport-62",
    "Do I need to take out my laptop?": "sv-airport-63",
    "My gate number isn't on the screen.": "sv-airport-64",
    "How long is the wait at security?": "sv-airport-65",
    "Is there a charging station nearby?": "sv-airport-66",
    "Where do I pick up my bags?": "sv-airport-67",
    "I'm on vacation.": "sv-immigration-56",
    "I'm staying for ten days.": "sv-immigration-57",
    "I'm staying at the Grand Hotel.": "sv-immigration-58",
    "I have a return ticket.": "sv-immigration-59",
    "This is a gift for my friend.": "sv-immigration-60",
    "Nothing to declare.": "sv-immigration-61",
    "Do I need to fill out this form?": "sv-immigration-62",
    "Is the pool open now?": "sv-hotel-61",
    "What's the Wi-Fi password?": "sv-hotel-62",
    "Could I have a wake-up call at seven?": "sv-hotel-63",
    "Is there a shuttle to the airport?": "sv-hotel-64",
    "Can I have the receipt, please?": "sv-hotel-65",
    "Is it possible to get a quiet room?": "sv-hotel-66",
    "Do you have a menu in English?": "sv-restaurant-61",
    "What soup do you have today?": "sv-restaurant-62",
    "Can I get another bottle of water?": "sv-restaurant-63",
    "How long will the food take?": "sv-restaurant-64",
    "Could I have the leftover boxed?": "sv-restaurant-65",
    "Does this dish have any meat?": "sv-restaurant-66",
    "Can we sit by the window?": "sv-restaurant-67",
    "Please use the meter.": "sv-taxi-56",
    "Could you open the trunk?": "sv-taxi-57",
    "Can you wait here a moment?": "sv-taxi-58",
    "Please drive slowly.": "sv-taxi-59",
    "Is this the hotel entrance?": "sv-taxi-60",
    "Could I get that to go?": "sv-cafe-56",
    "Is there a drink without sugar?": "sv-cafe-57",
    "Could I get a smaller size?": "sv-cafe-58",
    "Could I pay by phone?": "sv-cafe-60",
    "Do you have non-dairy milk?": "sv-cafe-61",
    "Do you accept this card?": "sv-shopping-61",
    "Is there a discount on this?": "sv-shopping-62",
    "Is this the right size for a gift?": "sv-shopping-64",
    "Could you wrap it as a gift?": "sv-shopping-65",
    "Is the price in dollars or won?": "sv-shopping-66",
    "I have a fever and a headache.": "sv-hospital-51",
    "I'm in pain here.": "sv-hospital-52",
    "I need a doctor who speaks English.": "sv-hospital-53",
    "How many times a day do I take this?": "sv-hospital-54",
    "Is there a pharmacy nearby?": "sv-hospital-55",
    "I need an ambulance, please.": "sv-emergency-46",
    "There was an accident.": "sv-emergency-47",
    "Someone is hurt.": "sv-emergency-48",
    "Please come quickly.": "sv-emergency-49",
    "I need help right now.": "sv-emergency-50",
    "Which way is the taxi stand?": "sv-airport-68",
    "Can I store my luggage after check-out?": "sv-hotel-67",
    "Is service included?": "sv-restaurant-68",
    "Do you have other colors?": "sv-shopping-67",
    "I'm allergic to this medicine.": "sv-hospital-56",
    "Where can I check in for my flight?": "sv-airport-69",
    "Is this the line for economy class?": "sv-airport-70",
    "I'd like to check in this bag.": "sv-airport-71",
    "How many bags are included in my ticket?": "sv-airport-72",
    "Is my carry-on too big?": "sv-airport-73",
    "Could I have an aisle seat if one is available?": "sv-airport-74",
    "Can we sit together?": "sv-airport-75",
    "Is my flight on time?": "sv-airport-76",
    "Has the gate changed?": "sv-airport-77",
    "How much is the baggage fee?": "sv-airport-78",
    "Where do I drop off my bag?": "sv-airport-79",
    "Where is the security checkpoint?": "sv-airport-80",
    "Should I put my laptop in a separate tray?": "sv-airport-81",
    "Should I remove my shoes before the X-ray?": "sv-airport-82",
    "Can I carry this medicine in my bag?": "sv-airport-83",
    "Where do I put my belt and watch?": "sv-airport-84",
    "Is there a restroom near the gate?": "sv-airport-85",
    "Where can I buy a bottle of water?": "sv-airport-86",
    "Which desk handles connecting flights?": "sv-airport-87",
    "I have a connecting flight. Which gate is it?": "sv-airport-88",
    "How long is my layover?": "sv-airport-89",
    "Will my luggage go to the final destination?": "sv-airport-90",
    "My flight has been delayed. What time is boarding now?": "sv-airport-91",
    "My flight was canceled. What should I do?": "sv-airport-92",
    "Can you rebook me on the next flight?": "sv-airport-93",
    "Where is the baggage claim area?": "sv-airport-94",
    "My suitcase didn't come out.": "sv-airport-95",
    "The handle on my suitcase is broken.": "sv-airport-96",
    "Where do I report lost luggage?": "sv-airport-97",
    "How do I get to the city center from here?": "sv-airport-98",
    "Where is the bus stop for the airport shuttle?": "sv-airport-99",
    "Is there Wi-Fi in the terminal?": "sv-airport-100",
    "Where can I charge my phone?": "sv-airport-101",
    "Is there a quiet place to wait?": "sv-airport-102",
    "Where is the boarding gate?": "sv-airport-103",
    "When does boarding start?": "sv-airport-104",
    "Excuse me, I think this is my seat.": "sv-airport-105",
    "Could I move to a different seat?": "sv-airport-106",
    "Where is the exit row?": "sv-airport-107",
    "I'm feeling airsick. Do you have a bag?": "sv-airport-108",
    "Here is my passport and arrival card.": "sv-immigration-63",
    "It's just me on this trip.": "sv-immigration-64",
    "We're traveling together. We're married.": "sv-immigration-65",
    "I'm visiting my family.": "sv-immigration-66",
    "I'll be staying at this hotel.": "sv-immigration-67",
    "I'm staying for five days.": "sv-immigration-68",
    "This is my return ticket.": "sv-immigration-69",
    "There is nothing extra in my bags.": "sv-immigration-70",
    "I'm carrying gifts for my family.": "sv-immigration-71",
    "I'm attending a trade fair this week.": "sv-immigration-72",
    "I'm a student. I'm here on a student visa.": "sv-immigration-73",
    "I'm traveling with my child.": "sv-immigration-74",
    "Could you tell me where baggage claim is?": "sv-immigration-75",
    "Where can I find a taxi?": "sv-immigration-76",
    "I have a copy of my hotel booking.": "sv-immigration-77",
    "My employer is a company in Seoul.": "sv-immigration-78",
    "I'm staying for three months.": "sv-immigration-79",
    "I plan to leave on December twentieth.": "sv-immigration-80",
    "I'm here on vacation for ten days.": "sv-immigration-81",
    "Nothing to declare — these are all personal items.": "sv-immigration-82",
    "These are my personal medications.": "sv-immigration-83",
    "I bought this as a gift.": "sv-immigration-84",
    "Do I need to fill out a customs form?": "sv-immigration-85",
    "Where do I get a customs form?": "sv-immigration-86",
    "Could you help me with this form?": "sv-immigration-87",
    "I don't understand. Could you repeat that?": "sv-immigration-88",
    "Could you write it down for me?": "sv-immigration-89",
    "May I see an immigration officer who speaks Korean?": "sv-immigration-90",
    "Is this line for foreign passports?": "sv-immigration-91",
    "Where should I stand for the photo?": "sv-immigration-92",
    "Please place your fingers on the scanner.": "sv-immigration-93",
    "My fingerprints didn't read. Should I try again?": "sv-immigration-94",
    "Do I need a stamp in my passport?": "sv-immigration-95",
    "I lost my arrival card. Can I get a new one?": "sv-immigration-96",
    "Is there a tax refund desk here?": "sv-immigration-97",
    "Where is the international departure gate?": "sv-immigration-98",
    "How long does the visa take?": "sv-immigration-99",
    "Can I extend my stay?": "sv-immigration-100",
    "Here is my hotel address written in English.": "sv-immigration-101",
    "Thank you for your help.": "sv-immigration-102",
    "Could I have a room with two beds?": "sv-hotel-68",
    "Have you got a room for one night?": "sv-hotel-69",
    "I'd like a quiet room, please.": "sv-hotel-70",
    "Could I get a room on a high floor?": "sv-hotel-71",
    "What time is check-in?": "sv-hotel-72",
    "Can I leave my bags here before check-in?": "sv-hotel-73",
    "Could I check in early?": "sv-hotel-74",
    "Would it be possible to check out at two?": "sv-hotel-75",
    "Does the room rate include breakfast?": "sv-hotel-76",
    "What time is breakfast served?": "sv-hotel-77",
    "Where is the breakfast room?": "sv-hotel-78",
    "Do you have a map of the area?": "sv-hotel-79",
    "Could I have the Wi-Fi password?": "sv-hotel-80",
    "The Wi-Fi is not working in my room.": "sv-hotel-81",
    "The air conditioner is not working.": "sv-hotel-82",
    "The heating is not working.": "sv-hotel-83",
    "There is no hot water.": "sv-hotel-84",
    "Could I get extra towels?": "sv-hotel-85",
    "Could housekeeping bring up one more blanket?": "sv-hotel-86",
    "The bathroom light is not working.": "sv-hotel-87",
    "Could someone fix the leak?": "sv-hotel-88",
    "There is a strange smell in the room.": "sv-hotel-89",
    "Could I change to another room?": "sv-hotel-90",
    "My key card is not working.": "sv-hotel-91",
    "Could the bell desk hold my suitcase until five?": "sv-hotel-93",
    "I'd like to check out.": "sv-hotel-94",
    "Could I have the bill, please?": "sv-hotel-95",
    "I think there is a mistake on my bill.": "sv-hotel-96",
    "Do you accept international credit cards?": "sv-hotel-97",
    "Could I have a receipt?": "sv-hotel-98",
    "Is there a pool in the hotel?": "sv-hotel-99",
    "Is there a gym here?": "sv-hotel-100",
    "Could I book a tour at the desk?": "sv-hotel-102",
    "Please call me a doctor.": "sv-hotel-103",
    "I left something in my room.": "sv-hotel-104",
    "Could I keep my room for one more night?": "sv-hotel-105",
    "Do you have a laundry service?": "sv-hotel-106",
    "Thank you. Everything was comfortable.": "sv-hotel-107",
    "Could we get a menu, please?": "sv-restaurant-69",
    "Could we get an English menu, please?": "sv-restaurant-70",
    "What is today's special?": "sv-restaurant-71",
    "Is this dish spicy?": "sv-restaurant-72",
    "Could you make it mild?": "sv-restaurant-73",
    "Could you check if this has peanuts in it?": "sv-restaurant-74",
    "Does this contain dairy?": "sv-restaurant-75",
    "Could you tell me which dishes have no meat?": "sv-restaurant-76",
    "Could I have this without onions?": "sv-restaurant-77",
    "Could we order two of these?": "sv-restaurant-78",
    "Could I get the dressing on the side?": "sv-restaurant-79",
    "Could we have some more water, please?": "sv-restaurant-80",
    "Could I get a refill on my soda?": "sv-restaurant-81",
    "Could we get some bread?": "sv-restaurant-82",
    "Sorry, I think there's been a mix-up with my order.": "sv-restaurant-83",
    "My food is cold.": "sv-restaurant-84",
    "Could we get a box for the leftovers?": "sv-restaurant-86",
    "Could we get the check, please?": "sv-restaurant-87",
    "Could we have two separate checks?": "sv-restaurant-88",
    "Could we pay separately?": "sv-restaurant-89",
    "I'd like to pay by card.": "sv-restaurant-90",
    "Is a tip expected here?": "sv-restaurant-91",
    "Do you accept tips?": "sv-restaurant-92",
    "Is there a waiting list?": "sv-restaurant-93",
    "About how long until a table opens up?": "sv-restaurant-94",
    "Is there a table near the window available?": "sv-restaurant-95",
    "Could we sit at that table over there?": "sv-restaurant-96",
    "Could I get a high chair for my child?": "sv-restaurant-97",
    "Could we get a smaller plate for my son?": "sv-restaurant-98",
    "Could you recommend a local dish?": "sv-restaurant-99",
    "What is the most popular dish?": "sv-restaurant-100",
    "Could we have dessert menus?": "sv-restaurant-101",
    "Could I have one scoop of ice cream?": "sv-restaurant-102",
    "Could you bring us some extra napkins, please?": "sv-restaurant-103",
    "Could I have a fork instead of chopsticks?": "sv-restaurant-104",
    "Excuse me, could we get our table cleaned?": "sv-restaurant-105",
    "Could we take some photos first?": "sv-restaurant-106",
    "Is the restaurant open late?": "sv-restaurant-107",
    "Everything was delicious, thank you.": "sv-restaurant-108",
    "I've booked a ride on the app.": "sv-taxi-62",
    "Are you the driver for my ride?": "sv-taxi-63",
    "Could you confirm the destination?": "sv-taxi-64",
    "Please take the fastest route.": "sv-taxi-65",
    "Could you take the local roads instead?": "sv-taxi-66",
    "How much will the fare cost about?": "sv-taxi-67",
    "Can I tap my card here?": "sv-taxi-68",
    "Can I pay with the app?": "sv-taxi-69",
    "Please stop at the next corner.": "sv-taxi-70",
    "Could you stop here for a minute?": "sv-taxi-71",
    "Please wait for me here.": "sv-taxi-72",
    "Could you pop the trunk?": "sv-taxi-73",
    "Could you lift the trunk for my bag?": "sv-taxi-74",
    "Could you turn on the air conditioner?": "sv-taxi-75",
    "Could you turn down the radio?": "sv-taxi-76",
    "Could you open the window a little?": "sv-taxi-77",
    "Could you drop me at the main entrance?": "sv-taxi-78",
    "Could you drop me at the side gate?": "sv-taxi-79",
    "Is this the right place?": "sv-taxi-80",
    "Which side of the street should I stand on?": "sv-taxi-81",
    "My driver is not showing up.": "sv-taxi-82",
    "The driver asked me to cancel.": "sv-taxi-83",
    "I left my phone in the car.": "sv-taxi-84",
    "I left my bag in the taxi.": "sv-taxi-85",
    "Could you write me a receipt?": "sv-taxi-86",
    "Please drive carefully; I feel dizzy.": "sv-taxi-87",
    "Could you take me to this hotel?": "sv-taxi-88",
    "How long will it take to get there?": "sv-taxi-89",
    "Is there a surcharge at night?": "sv-taxi-90",
    "Does the meter include the toll?": "sv-taxi-91",
    "How much is on the meter so far?": "sv-taxi-92",
    "Could you drop us off at the airport departures?": "sv-taxi-93",
    "Which terminal should I get off at?": "sv-taxi-94",
    "Could you wait at the taxi stand?": "sv-taxi-95",
    "Is there a phone charger here?": "sv-taxi-96",
    "Could you help me find this address?": "sv-taxi-97",
    "Please wake me when we arrive.": "sv-taxi-98",
    "Could you stop right at the corner?": "sv-taxi-99",
    "Thank you. Keep the change.": "sv-taxi-100",
    "Have a safe drive.": "sv-taxi-101",
    "Could I get a hot latte, please?": "sv-cafe-62",
    "Could I get a decaf coffee?": "sv-cafe-63",
    "Could I get a vanilla latte?": "sv-cafe-64",
    "Could I add one more espresso shot?": "sv-cafe-65",
    "Could I get less ice?": "sv-cafe-66",
    "Could I get some hot water with lemon?": "sv-cafe-67",
    "Could I get a tea bag on the side?": "sv-cafe-68",
    "Could I get a fork for my cake?": "sv-cafe-69",
    "Could I get my coffee to stay?": "sv-cafe-70",
    "Could I get my coffee to go?": "sv-cafe-71",
    "Is this cup reusable?": "sv-cafe-72",
    "Do you have any vegan milk?": "sv-cafe-73",
    "Could you make it sweeter?": "sv-cafe-74",
    "Could you make it less sweet?": "sv-cafe-75",
    "Could I get a small size instead?": "sv-cafe-76",
    "Is the pastry fresh today?": "sv-cafe-77",
    "Could you heat up my muffin?": "sv-cafe-78",
    "Could I get a printed receipt?": "sv-cafe-79",
    "Could I get the Wi-Fi password?": "sv-cafe-80",
    "Is there a power outlet here?": "sv-cafe-81",
    "Could you keep an eye on my bag?": "sv-cafe-82",
    "Is there a bathroom I can use?": "sv-cafe-83",
    "Could I get a glass of water?": "sv-cafe-84",
    "Do you have any drinks without sugar?": "sv-cafe-85",
    "Could I get a second straw?": "sv-cafe-86",
    "Could I get a lid for this cup?": "sv-cafe-87",
    "Could I get a small snack?": "sv-cafe-88",
    "Could I get this to go with a carrier?": "sv-cafe-89",
    "Could I use my own cup?": "sv-cafe-90",
    "Do you have a seasonal drink?": "sv-cafe-91",
    "What is the most popular drink here?": "sv-cafe-92",
    "Could I get a drink with less caffeine?": "sv-cafe-93",
    "Could I get whipped cream on top?": "sv-cafe-94",
    "Could I get the drink in a ceramic cup?": "sv-cafe-95",
    "Could we sit at the small table outside?": "sv-cafe-96",
    "Could I get a napkin?": "sv-cafe-97",
    "Could I get a croissant warmed?": "sv-cafe-98",
    "Could you call my name when it's ready?": "sv-cafe-100",
    "This coffee is perfect, thank you.": "sv-cafe-101",
    "Could you help me find this item?": "sv-shopping-68",
    "Do you have this in a larger size?": "sv-shopping-69",
    "Do you have this in a medium?": "sv-shopping-70",
    "Could I try this on?": "sv-shopping-71",
    "Which way is the fitting room, please?": "sv-shopping-72",
    "How many items can I take into the fitting room?": "sv-shopping-73",
    "It's a little too tight.": "sv-shopping-74",
    "It's a little too loose.": "sv-shopping-75",
    "Do you have another color?": "sv-shopping-76",
    "Is this the only one you have?": "sv-shopping-77",
    "Could you check if another store has it?": "sv-shopping-78",
    "Does this come with a warranty?": "sv-shopping-79",
    "Does the price shown include sales tax?": "sv-shopping-80",
    "Is there any discount today?": "sv-shopping-81",
    "Could I get a tax refund as a visitor?": "sv-shopping-82",
    "Can I pay in cash?": "sv-shopping-83",
    "Could you split the payment between two cards?": "sv-shopping-84",
    "Where is the checkout counter?": "sv-shopping-85",
    "Do you speak English?": "pt-b-66-ex1",
    "Do you speak Korean?": "pt-b-66-ex2",
    "I have a headache.": "pt-t-68-ex1",
    "I have a fever.": "pt-t-68-ex2",
    "Why don't we take a break?": "pt-p-63-ex1",
    "Why don't we ask first?": "pt-p-63-ex2",
    "How do you say this in English?": "pt-b-67-ex1",
    "How do you say \"gracias\" in English?": "pt-b-67-ex2",
    "It hurts here.": "pt-t-69-ex1",
    "It hurts when I walk.": "pt-t-69-ex2",
    "Would you be able to join us?": "pt-p-64-ex1",
    "Would you be able to send it today?": "pt-p-64-ex2",
    "What does \"queue\" mean?": "pt-b-68-ex1",
    "What does this sign mean?": "pt-b-68-ex2",
    "Do I need a prescription?": "pt-t-71-ex1",
    "Can I buy this without a prescription?": "pt-t-71-ex2",
    "Do you think you could help me?": "pt-p-65-ex1",
    "Do you think you could finish it by noon?": "pt-p-65-ex2",
    "I'm twenty-five years old.": "pt-b-69-ex1",
    "I'm thirty.": "pt-b-69-ex2",
    "How often should I take it?": "pt-t-72-ex1",
    "How many times a day?": "pt-t-72-ex2",
    "I was hoping you could help.": "pt-p-66-ex1",
    "I was hoping you could cover for me.": "pt-p-66-ex2",
    "It's my bag.": "pt-b-70-ex1",
    "It's my first visit.": "pt-b-70-ex2",
    "Call an ambulance, please.": "pt-t-73-ex1",
    "Please call an ambulance right now.": "pt-t-73-ex2",
    "Could you do me a favor?": "pt-p-67-ex1",
    "Could you do me a quick favor?": "pt-p-67-ex2",
    "This is my first time here.": "pt-b-72-ex1",
    "This is my first time trying it.": "pt-b-72-ex2",
    "Where is the nearest hospital?": "pt-t-74-ex1",
    "Take me to the nearest hospital.": "pt-t-74-ex2",
    "I owe you one.": "pt-p-68-ex1",
    "Thanks, I owe you one.": "pt-p-68-ex2",
    "I'm good at cooking.": "pt-b-73-ex1",
    "I'm not good at names.": "pt-b-73-ex2",
    "I lost my passport.": "pt-t-75-ex1",
    "I lost my phone.": "pt-t-75-ex2",
    "Thanks again for your help.": "pt-p-69-ex1",
    "Thanks again for coming.": "pt-p-69-ex2",
    "That sounds great!": "pt-b-74-ex1",
    "That sounds fun.": "pt-b-74-ex2",
    "I need a police report.": "pt-t-78-ex1",
    "Could I get a copy of the report?": "pt-t-78-ex2",
    "No worries.": "pt-p-70-ex1",
    "No worries at all.": "pt-p-70-ex2",
    "I'm sorry I'm late.": "pt-b-75-ex1",
    "I'm sorry, I didn't hear you.": "pt-b-75-ex2",
    "Is it safe to walk here at night?": "pt-t-79-ex1",
    "Is this area safe at night?": "pt-t-79-ex2",
    "It's not a problem.": "pt-p-71-ex1",
    "It's not a problem at all.": "pt-p-71-ex2",
    "Excuse me, where is the toilet?": "pt-b-76-ex1",
    "Excuse me, do you have a minute?": "pt-b-76-ex2",
    "What's the emergency number?": "pt-t-80-ex1",
    "Is it 911 or 112 here?": "pt-t-80-ex2",
    "I have a request.": "pt-p-72-ex1",
    "I have a question about my bill.": "pt-p-72-ex2",
    "You're welcome.": "pt-b-78-ex1",
    "No problem.": "pt-b-78-ex2",
    "I'm waiting for my friend.": "pt-t-81-ex1",
    "I'm waiting for my family.": "pt-t-81-ex2",
    "There seems to be a mistake.": "pt-p-73-ex1",
    "There seems to be a delay.": "pt-p-73-ex2",
    "No problem at all.": "pt-b-79-ex1",
    "No problem, I can wait.": "pt-b-79-ex2",
    "I'll be there in five minutes.": "pt-t-82-ex1",
    "I'll be there in ten minutes.": "pt-t-82-ex2",
    "I think there's been a misunderstanding.": "pt-p-74-ex1",
    "I think there's been a mix-up.": "pt-p-74-ex2",
    "Here you are, your coffee.": "pt-b-80-ex1",
    "Here is your change.": "pt-b-80-ex2",
    "Sorry to keep you waiting.": "pt-t-83-ex1",
    "Thanks for waiting.": "pt-t-83-ex2",
    "Could you check the price for me?": "pt-p-75-ex1",
    "Could you check my booking for me?": "pt-p-75-ex2",
    "Just a moment, please.": "pt-b-81-ex1",
    "One moment, please.": "pt-b-81-ex2",
    "Let's meet at the station.": "pt-t-84-ex1",
    "Let's meet at six.": "pt-t-84-ex2",
    "Could you double-check the date?": "pt-p-76-ex1",
    "Could you double-check the total?": "pt-p-76-ex2",
    "How about pizza?": "pt-b-82-ex1",
    "How about tomorrow?": "pt-b-82-ex2",
    "Are you free tonight?": "pt-t-85-ex1",
    "Are you free tomorrow afternoon?": "pt-t-85-ex2",
    "I'd like to make a complaint.": "pt-p-77-ex1",
    "I'd like to make a request.": "pt-p-77-ex2",
    "I'm from Spain. What about you?": "pt-b-83-ex1",
    "I like it. What about you?": "pt-b-83-ex2",
    "What are you doing this weekend?": "pt-t-86-ex1",
    "What are you doing tonight?": "pt-t-86-ex2",
    "I'd like to cancel my reservation.": "pt-p-78-ex1",
    "I'd like to cancel the order.": "pt-p-78-ex2",
    "I love it! — Me too!": "pt-b-84-ex1",
    "I'm hungry. — Me too.": "pt-b-84-ex2",
    "Do you want to get lunch?": "pt-t-87-ex1",
    "Do you want to come along?": "pt-t-87-ex2",
    "I'd like to reschedule the meeting.": "pt-p-79-ex1",
    "I'd like to reschedule my appointment.": "pt-p-79-ex2",
    "I don't like coffee. — Me neither.": "pt-b-85-ex1",
    "I can't swim. — Me neither.": "pt-b-85-ex2",
    "Let's grab coffee.": "pt-t-88-ex1",
    "Let's grab lunch.": "pt-t-88-ex2",
    "I'd like to request a late check-out.": "pt-p-80-ex1",
    "I'd like to request an invoice.": "pt-p-80-ex2",
    "I'm afraid it's full.": "pt-b-86-ex1",
    "I'm afraid I can't come.": "pt-b-86-ex2",
    "I'm on my way.": "pt-t-89-ex1",
    "I'm on my way now.": "pt-t-89-ex2",
    "Is it possible to pay later?": "pt-p-81-ex1",
    "Is it possible to change it?": "pt-p-81-ex2",
    "I'd love to come.": "pt-b-87-ex1",
    "I'd love to try that dish.": "pt-b-87-ex2",
    "I'm running late.": "pt-t-90-ex1",
    "Sorry, I'm running late.": "pt-t-90-ex2",
    "Is there any chance you could help?": "pt-p-82-ex1",
    "Is there any chance of an earlier time?": "pt-p-82-ex2",
    "Sure, no problem.": "pt-b-88-ex1",
    "Of course, go ahead.": "pt-b-88-ex2",
    "See you at seven.": "pt-t-91-ex1",
    "See you at noon.": "pt-t-91-ex2",
    "Would there be any way to speed it up?": "pt-p-83-ex1",
    "Would there be any way to get a discount?": "pt-p-83-ex2",
    "Do you like it? — Not really.": "pt-b-89-ex1",
    "Are you tired? — Not really.": "pt-b-89-ex2",
    "Text me when you arrive.": "pt-t-92-ex1",
    "Call me when you get here.": "pt-t-92-ex2",
    "I'd really appreciate it if you could call me.": "pt-p-84-ex1",
    "I'd really appreciate it if you could check.": "pt-p-84-ex2",
    "I'm not sure, sorry.": "pt-b-90-ex1",
    "I'm not sure about that.": "pt-b-90-ex2",
    "Could you send me the address?": "pt-t-93-ex1",
    "Could you drop me the pin?": "pt-t-93-ex2",
    "Thank you in advance for your help.": "pt-p-85-ex1",
    "Thank you in advance.": "pt-p-85-ex2",
    "Let me check.": "pt-b-91-ex1",
    "Let me help you.": "pt-b-91-ex2",
    "Which app do you use for taxis?": "pt-t-94-ex1",
    "Which app do you use for maps?": "pt-t-94-ex2",
    "Please excuse my late reply.": "pt-p-86-ex1",
    "Please excuse the mess.": "pt-p-86-ex2",
    "I'll take it.": "pt-b-92-ex1",
    "I'll call you later.": "pt-b-92-ex2",
    "What time do you close?": "pt-t-95-ex1",
    "What time do you open?": "pt-t-95-ex2",
    "Apologies for the late reply.": "pt-p-87-ex1",
    "Apologies for the late response.": "pt-p-87-ex2",
    "I'm going to call you later.": "pt-b-93-ex1",
    "I'm going to study tonight.": "pt-b-93-ex2",
    "How do I get back to my hotel?": "pt-t-96-ex1",
    "Which bus goes back to my hotel?": "pt-t-96-ex2",
    "Thank you for your patience.": "pt-p-88-ex1",
    "Thank you for your patience while we check.": "pt-p-88-ex2",
    "It's three o'clock.": "pt-b-94-ex1",
    "It's half past six.": "pt-b-94-ex2",
    "What's the best way to get around?": "pt-t-100-ex1",
    "Should I rent a car?": "pt-t-100-ex2",
    "Let's keep in touch.": "pt-p-89-ex1",
    "Let's keep in touch on LinkedIn.": "pt-p-89-ex2",
    "It's on the second floor.": "pt-b-95-ex1",
    "It's on your left.": "pt-b-95-ex2",
    "Is this the gate for flight 204?": "pt-t-101-ex1",
    "Is this the gate for the flight to Rome?": "pt-t-101-ex2",
    "It was great meeting you.": "pt-p-90-ex1",
    "It was great meeting you today.": "pt-p-90-ex2",
    "It's easy to learn.": "pt-b-96-ex1",
    "It's nice to meet you.": "pt-b-96-ex2",
    "When does our flight start boarding?": "pt-t-102-ex1",
    "When does the next flight start boarding?": "pt-t-102-ex2",
    "It was nice talking to you.": "pt-p-91-ex1",
    "It was nice talking to you, bye!": "pt-p-91-ex2",
    "The coffee is hot.": "pt-b-97-ex1",
    "My room is small.": "pt-b-97-ex2",
    "Could I change to an earlier flight?": "pt-t-103-ex1",
    "Could I change to a later seat?": "pt-t-103-ex2",
    "Have a good one!": "pt-p-92-ex1",
    "Have a good one, see you.": "pt-p-92-ex2",
    "The buses are late.": "pt-b-98-ex1",
    "The rooms are clean.": "pt-b-98-ex2",
    "Is there another flight to Busan?": "pt-t-104-ex1",
    "Is there a direct flight to my city?": "pt-t-104-ex2",
    "Have a safe trip!": "pt-p-93-ex1",
    "Have a safe trip home.": "pt-p-93-ex2",
    "There's a bank next door.": "pt-b-99-ex1",
    "There's a problem with my bill.": "pt-b-99-ex2",
    "How long is the flight to Tokyo?": "pt-t-105-ex1",
    "How long is the flight to London?": "pt-t-105-ex2",
    "Please give my regards to your family.": "pt-p-94-ex1",
    "Please give my regards to your team.": "pt-p-94-ex2",
    "Have a nice day!": "pt-b-100-ex1",
    "Have a great trip!": "pt-b-100-ex2",
    "I have a laptop in my bag.": "pt-t-106-ex1",
    "I have medicine in my bag.": "pt-t-106-ex2",
    "I hope to hear from you soon.": "pt-p-95-ex1",
    "I hope to hear from you soon. Thank you.": "pt-p-95-ex2",
    "I drink coffee every day.": "pt-b-101-ex1",
    "I walk to work every day.": "pt-b-101-ex2",
    "Where do I put my laptop?": "pt-t-107-ex1",
    "Where do I put my liquids?": "pt-t-107-ex2",
    "Please let us know your decision by Friday.": "pt-p-96-ex1",
    "Please let us know your decision by the 20th.": "pt-p-96-ex2",
    "I usually get up at six thirty.": "pt-b-102-ex1",
    "I usually have lunch at noon.": "pt-b-102-ex2",
    "Do I need to show my passport?": "pt-t-108-ex1",
    "Do I need to print my ticket?": "pt-t-108-ex2",
    "I'd like to place an order for two boxes.": "pt-p-97-ex1",
    "I'd like to place an order for the cake.": "pt-p-97-ex2",
    "I never drink soda.": "pt-b-103-ex1",
    "I never watch TV in the morning.": "pt-b-103-ex2",
    "Could you keep an eye on my bag for a minute?": "pt-t-109-ex1",
    "Could you watch my seat for a minute?": "pt-t-109-ex2",
    "Could you send me a quote for the work?": "pt-p-98-ex1",
    "Could you send me a quote for the design?": "pt-p-98-ex2",
    "I often study at the library.": "pt-b-104-ex1",
    "I often meet friends at a café.": "pt-b-104-ex2",
    "My flight is delayed.": "pt-t-111-ex1",
    "My connection is delayed.": "pt-t-111-ex2",
    "What's the best price you can offer?": "pt-p-99-ex1",
    "Could you do a better price?": "pt-p-99-ex2",
    "I sometimes cook dinner at home.": "pt-b-105-ex1",
    "I sometimes take the bus to school.": "pt-b-105-ex2",
    "Could you rebook me on the next flight?": "pt-t-112-ex1",
    "Could you rebook me on another airline?": "pt-t-112-ex2",
    "Thank you for your business.": "pt-p-100-ex1",
    "Thank you for your business, see you soon.": "pt-p-100-ex2",
    "He works at nine.": "pt-b-106-ex1",
    "She starts early on Mondays.": "pt-b-106-ex2",
    "Where can I claim my baggage?": "pt-t-113-ex1",
    "Where can I claim compensation?": "pt-t-113-ex2",
    "Dear Ms. Park,": "pt-p-101-ex1",
    "Dear Alex,": "pt-p-101-ex2",
    "She calls her mom every evening.": "pt-b-107-ex1",
    "She visits her aunt every weekend.": "pt-b-107-ex2",
    "I'd like to report a missing bag.": "pt-t-114-ex1",
    "I'd like to report a damaged suitcase.": "pt-t-114-ex2",
    "I hope this email finds you well.": "pt-p-102-ex1",
    "I hope this email finds you in good spirits.": "pt-p-102-ex2",
    "We play soccer together on Saturdays.": "pt-b-108-ex1",
    "We study together on Fridays.": "pt-b-108-ex2",
    "Does this airport have a shower?": "pt-t-115-ex1",
    "Does this airport have a prayer room?": "pt-t-115-ex2",
    "Thank you for reaching out.": "pt-p-103-ex1",
    "Thank you for your quick reply.": "pt-p-103-ex2",
    "They go out after work.": "pt-b-109-ex1",
    "They eat out after class.": "pt-b-109-ex2",
    "How far is the gate from here?": "pt-t-116-ex1",
    "How far is the lounge from here?": "pt-t-116-ex2",
    "I'm reaching out to follow up on our call.": "pt-p-104-ex1",
    "I'm reaching out to confirm the order.": "pt-p-104-ex2",
    "I'm not hungry today.": "pt-b-110-ex1",
    "I'm not busy today.": "pt-b-110-ex2",
    "Is there a pharmacy on this floor?": "pt-t-117-ex1",
    "Is there a water fountain on this floor?": "pt-t-117-ex2",
    "I hope you don't mind me following up.": "pt-p-105-ex1",
    "I hope you don't mind me checking in.": "pt-p-105-ex2",
    "Are you ready right now?": "pt-b-111-ex1",
    "Are you hungry right now?": "pt-b-111-ex2",
    "Could you call the gate for me?": "pt-t-118-ex1",
    "Could you page my friend for me?": "pt-t-118-ex2",
    "Just a quick note to say thank you.": "pt-p-106-ex1",
    "Just a quick note to confirm the time.": "pt-p-106-ex2",
    "Is he sleeping now?": "pt-b-112-ex1",
    "Is she working now?": "pt-b-112-ex2",
    "I have a connecting flight to Bangkok.": "pt-t-119-ex1",
    "I have a connecting flight to Paris.": "pt-t-119-ex2",
    "I'd appreciate it if you could confirm receipt.": "pt-p-107-ex1",
    "I'd appreciate it if you could reply by Friday.": "pt-p-107-ex2",
    "What are you doing?": "pt-b-113-ex1",
    "What are you watching?": "pt-b-113-ex2",
    "Do I go through customs first?": "pt-t-120-ex1",
    "Do I go through immigration first?": "pt-t-120-ex2",
    "I look forward to hearing from you.": "pt-p-108-ex1",
    "I look forward to seeing you at the meeting.": "pt-p-108-ex2",
    "I'm waiting at the station.": "pt-b-114-ex1",
    "I'm studying at home.": "pt-b-114-ex2",
    "I'd like to check in for my flight.": "pt-t-121-ex1",
    "I'd like to check in for the morning flight.": "pt-t-121-ex2",
    "Warm regards, Jin.": "pt-p-109-ex1",
    "Warm regards, the support team.": "pt-p-109-ex2",
    "Where does your sister live?": "pt-b-115-ex1",
    "Where does your dad work?": "pt-b-115-ex2",
    "Is late check-out possible today?": "pt-t-122-ex1",
    "Is late check-out possible on Sunday?": "pt-t-122-ex2",
    "Should you need anything else, please let me know.": "pt-p-110-ex1",
    "Should you need anything else, feel free to reach out.": "pt-p-110-ex2",
    "What time does the class start?": "pt-b-116-ex1",
    "What time does the ferry leave?": "pt-b-116-ex2",
    "Could I leave my bags until three?": "pt-t-123-ex1",
    "Could I leave my bags after check-out?": "pt-t-123-ex2",
    "I'm following up on my previous email.": "pt-p-111-ex1",
    "I'm following up on our conversation last week.": "pt-p-111-ex2",
    "Does she like coffee?": "pt-b-117-ex1",
    "Does he speak English?": "pt-b-117-ex2",
    "What floor is the pool on?": "pt-t-124-ex1",
    "What floor is the breakfast room on?": "pt-t-124-ex2",
    "In reply to your message, ...": "pt-p-112-ex1",
    "In reply to your question about the invoice, ...": "pt-p-112-ex2",
    "I work on Mondays.": "pt-b-118-ex1",
    "I exercise on Sundays.": "pt-b-118-ex2",
    "Is breakfast included in the rate?": "pt-t-125-ex1",
    "Is the city tax included in the rate?": "pt-t-125-ex2",
    "Thank you for your kindness.": "pt-p-113-ex1",
    "Thank you for your support.": "pt-p-113-ex2",
    "I wake up at six.": "pt-b-119-ex1",
    "I go to bed at midnight.": "pt-b-119-ex2",
    "Could I get a room away from the street?": "pt-t-126-ex1",
    "Could I get a room on a higher floor?": "pt-t-126-ex2",
    "I wanted to share an update.": "pt-p-114-ex1",
    "I wanted to ask a quick question.": "pt-p-114-ex2",
    "I don't work on Sundays.": "pt-b-120-ex1",
    "I don't study on Saturdays.": "pt-b-120-ex2",
    "The air conditioner in my room isn't working.": "pt-t-127-ex1",
    "The shower in my room isn't hot.": "pt-t-127-ex2",
    "I've attached the invoice for you.": "pt-p-115-ex1",
    "I've attached the schedule for you.": "pt-p-115-ex2",
    "I'm trying to learn Spanish.": "pt-b-121-ex1",
    "I'm trying to save money.": "pt-b-121-ex2",
    "Could someone come and fix it?": "pt-t-128-ex1",
    "Could someone come and check the lock?": "pt-t-128-ex2",
    "As promised, here is the file.": "pt-p-116-ex1",
    "As promised, I'm sending the details.": "pt-p-116-ex2",
    "She's cooking right now.": "pt-b-122-ex1",
    "She's waiting right now.": "pt-b-122-ex2",
    "I checked in this morning.": "pt-t-129-ex1",
    "I checked in an hour ago.": "pt-t-129-ex2",
    "I trust all is well.": "pt-p-117-ex1",
    "I trust this works for you.": "pt-p-117-ex2",
    "We're going to meet at the station.": "pt-b-123-ex1",
    "We're going to walk to the park.": "pt-b-123-ex2",
    "I believe there's been a mistake.": "pt-t-130-ex1",
    "I believe there's been a mix-up.": "pt-t-130-ex2",
    "Please keep me posted on any changes.": "pt-p-118-ex1",
    "Please keep me posted about the delivery.": "pt-p-118-ex2",
    "It opens at nine.": "pt-b-124-ex1",
    "It closes at six.": "pt-b-124-ex2",
    "Is there any way to change rooms?": "pt-t-131-ex1",
    "Is there any way to get an early check-in?": "pt-t-131-ex2",
    "I'm cc'ing my colleague, who handles your account.": "pt-p-119-ex1",
    "I'm cc'ing our manager, who will join us.": "pt-p-119-ex2",
    "The shop opens at ten.": "pt-b-125-ex1",
    "The bank closes at four.": "pt-b-125-ex2",
    "Could you call me at seven?": "pt-t-132-ex1",
    "Could you wake me up at six thirty?": "pt-t-132-ex2",
    "Sorry for the delay in getting back to you.": "pt-p-120-ex1",
    "Sorry for the delay in replying.": "pt-p-120-ex2",
    "My mom loves tea.": "pt-b-126-ex1",
    "My brother makes great photos.": "pt-b-126-ex2",
    "Where can I buy a SIM card around here?": "pt-t-133-ex1",
    "Where can I find a pharmacy around here?": "pt-t-133-ex2",
    "Can we set up a call next week?": "pt-p-121-ex1",
    "Can we meet in person on Thursday?": "pt-p-121-ex2",
    "I always eat breakfast before school.": "pt-b-127-ex1",
    "I always check my phone before bed.": "pt-b-127-ex2",
    "Is the pool open early in the morning?": "pt-t-134-ex1",
    "Is the gym open on Sundays?": "pt-t-134-ex2",
    "Are you available on Monday morning?": "pt-p-122-ex1",
    "Are you available for a 30-minute call?": "pt-p-122-ex2",
    "How often do you exercise?": "pt-b-128-ex1",
    "How often do you cook?": "pt-b-128-ex2",
    "Could I get more towels sent up?": "pt-t-135-ex1",
    "Could I get a toothbrush sent up?": "pt-t-135-ex2",
    "What does your schedule look like this week?": "pt-p-123-ex1",
    "What does your calendar look like on Friday?": "pt-p-123-ex2",
    "I go to the gym three times a week.": "pt-b-129-ex1",
    "I call home twice a day.": "pt-b-129-ex2",
    "I'd like to extend my stay.": "pt-t-136-ex1",
    "I'd like to extend my booking.": "pt-t-136-ex2",
    "I'm available anytime after two.": "pt-p-124-ex1",
    "I'm available all afternoon.": "pt-p-124-ex2",
    "In the morning, I read the news.": "pt-b-130-ex1",
    "After dinner, I take a walk.": "pt-b-130-ex2",
    "Could you look up the availability for me?": "pt-t-137-ex1",
    "Could you look up what's included for me?": "pt-t-137-ex2",
    "Let's reschedule the meeting to Thursday.": "pt-p-125-ex1",
    "Let's move the meeting to next week.": "pt-p-125-ex2",
    "Do you work on Saturdays?": "pt-b-131-ex1",
    "Do you study on Sundays?": "pt-b-131-ex2",
    "Is there a subway station near the hotel?": "pt-t-138-ex1",
    "Is there a pharmacy near the hotel?": "pt-t-138-ex2",
    "Does Tuesday at ten still work for you?": "pt-p-126-ex1",
    "Does our 3 p.m. call still work for you?": "pt-p-126-ex2",
    "Do you have a pen?": "pt-b-132-ex1",
    "Do you have a minute?": "pt-b-132-ex2",
    "I'd like to check out now.": "pt-t-139-ex1",
    "I'd like to check out at eleven.": "pt-t-139-ex2",
    "I've sent you a calendar invite.": "pt-p-127-ex1",
    "I've sent you the meeting link.": "pt-p-127-ex2",
    "Do you know Mina?": "pt-b-133-ex1",
    "Do you know this café?": "pt-b-133-ex2",
    "Could I have the final bill, please?": "pt-t-140-ex1",
    "Could I have the taxi voucher, please?": "pt-t-140-ex2",
    "Please join the call at ten.": "pt-p-128-ex1",
    "Please join the review at three.": "pt-p-128-ex2",
    "Do you want some water?": "pt-b-134-ex1",
    "Do you want to come with us?": "pt-b-134-ex2",
    "We're still looking at the menu.": "pt-t-141-ex1",
    "We're still looking at the wine list.": "pt-t-141-ex2",
    "Could we push the meeting back by an hour?": "pt-p-129-ex1",
    "Could we bring it forward to Monday?": "pt-p-129-ex2",
    "Do you need a bag?": "pt-b-135-ex1",
    "Do you need to rest?": "pt-b-135-ex2",
    "What's the fish of the day?": "pt-t-142-ex1",
    "What's the cake of the day?": "pt-t-142-ex2",
    "I have a conflict at that time.": "pt-p-130-ex1",
    "I have a conflict on Friday morning.": "pt-p-130-ex2",
    "Do you like jazz?": "pt-b-136-ex1",
    "Do you like spicy food?": "pt-b-136-ex2",
    "Could we get menus for two?": "pt-t-143-ex1",
    "Could we get spoons for four?": "pt-t-143-ex2",
    "Can we keep it to 30 minutes?": "pt-p-131-ex1",
    "Can we keep it to an hour?": "pt-p-131-ex2",
    "Do you live near here?": "pt-b-137-ex1",
    "Do you live alone?": "pt-b-137-ex2",
    "Do you have vegetarian options?": "pt-t-144-ex1",
    "Do you have kids' meal options?": "pt-t-144-ex2",
    "I'll send the agenda ahead of time.": "pt-p-132-ex1",
    "I'll send the slides ahead of time.": "pt-p-132-ex2",
    "Do you work from home?": "pt-b-138-ex1",
    "Do you work on weekends?": "pt-b-138-ex2",
    "How is the steak cooked?": "pt-t-145-ex1",
    "How is the fish cooked?": "pt-t-145-ex2",
    "Could you book a room for the meeting?": "pt-p-133-ex1",
    "Could you share the notes from the meeting?": "pt-p-133-ex2",
    "Does it open on Sundays?": "pt-b-139-ex1",
    "Does it close early?": "pt-b-139-ex2",
    "Could I get rice instead?": "pt-t-146-ex1",
    "Could I get a side salad instead?": "pt-t-146-ex2",
    "We're meeting at two in the conference room.": "pt-p-134-ex1",
    "We're meeting at noon in the lobby.": "pt-p-134-ex2",
    "Does Tom like soccer?": "pt-b-140-ex1",
    "Does Mina play video games?": "pt-b-140-ex2",
    "Is the soup very spicy?": "pt-t-147-ex1",
    "Is the sauce very sweet?": "pt-t-147-ex2",
    "Shall we start the meeting?": "pt-p-135-ex1",
    "Shall we wrap up the meeting?": "pt-p-135-ex2",
    "What music do you like?": "pt-b-141-ex1",
    "What kind of food do you cook?": "pt-b-141-ex2",
    "Could we have some water for the table?": "pt-t-148-ex1",
    "Could we have extra plates for the table?": "pt-t-148-ex2",
    "I'll arrive ten minutes early.": "pt-p-136-ex1",
    "I'll arrive by the start.": "pt-p-136-ex2",
    "What do you do after work?": "pt-b-142-ex1",
    "What do you do on Sundays?": "pt-b-142-ex2",
    "I'd like my salad separately.": "pt-t-149-ex1",
    "I'd like my steak separately.": "pt-t-149-ex2",
    "Can we move the deadline to Friday?": "pt-p-137-ex1",
    "Can we move our session to later in the week?": "pt-p-137-ex2",
    "Where do you shop?": "pt-b-143-ex1",
    "Where do you get your hair cut?": "pt-b-143-ex2",
    "Could you split it for me?": "pt-t-150-ex1",
    "Could you pack it for me?": "pt-t-150-ex2",
    "I'd like to add one point in the meeting.": "pt-p-138-ex1",
    "I'd like to raise a quick question in the meeting.": "pt-p-138-ex2",
    "Where do you go on weekends?": "pt-b-144-ex1",
    "Where do you eat for lunch?": "pt-b-144-ex2",
    "What about the side dishes?": "pt-t-151-ex1",
    "What about drinks?": "pt-t-151-ex2",
    "Thank you all for joining.": "pt-p-139-ex1",
    "Thank you all for making the time.": "pt-p-139-ex2",
    "When do you get up?": "pt-b-145-ex1",
    "When do you have free time?": "pt-b-145-ex2",
    "We'll have two of those.": "pt-t-152-ex1",
    "We'll have three of those.": "pt-t-152-ex2",
    "Let me update you on the timing.": "pt-p-140-ex1",
    "Let me brief you on the timing.": "pt-p-140-ex2",
    "Who do you live with?": "pt-b-146-ex1",
    "Who do you study with?": "pt-b-146-ex2",
    "How big is the pizza?": "pt-t-153-ex1",
    "How big is the portion?": "pt-t-153-ex2",
    "Could you please send over the report?": "pt-p-141-ex1",
    "Could you please review the draft?": "pt-p-141-ex2",
    "Why do you like it?": "pt-b-147-ex1",
    "Why do you study English?": "pt-b-147-ex2",
    "Do you have Wi-Fi for guests?": "pt-t-154-ex1",
    "Do you have Wi-Fi for customers?": "pt-t-154-ex2",
    "Would you be so kind as to share the file?": "pt-p-142-ex1",
    "Would you be so kind as to confirm the date?": "pt-p-142-ex2",
    "How do you say this?": "pt-b-148-ex1",
    "How do you get to the station?": "pt-b-148-ex2",
    "Can I get dressing on the side?": "pt-t-156-ex1",
    "Can I get fries on the side?": "pt-t-156-ex2",
    "I was wondering if you could help me with the report.": "pt-p-143-ex1",
    "I was wondering if you could take a look at my draft.": "pt-p-143-ex2",
    "How much do you pay for rent?": "pt-b-149-ex1",
    "How much do you practice?": "pt-b-149-ex2",
    "Is there a café nearby?": "pt-t-157-ex1",
    "Is there a food court nearby?": "pt-t-157-ex2",
    "When you get a chance, could you check the invoice?": "pt-p-144-ex1",
    "When you get a chance, could you send the link?": "pt-p-144-ex2",
    "That's a great idea, isn't it?": "pt-b-150-ex1",
    "That's delicious, isn't it?": "pt-b-150-ex2",
    "Could I get a plate to share?": "pt-t-158-ex1",
    "Could I get some bread to share?": "pt-t-158-ex2",
    "It would mean a lot if you could help.": "pt-p-145-ex1",
    "It would mean a lot if you shared your feedback.": "pt-p-145-ex2",
    "You don't eat meat, do you?": "pt-b-151-ex1",
    "You don't like rain, do you?": "pt-b-151-ex2",
    "Is there a line for returns?": "sv-shopping-86",
    "I'd like to return this item.": "sv-shopping-87",
    "I bought the wrong size.": "sv-shopping-88",
    "Could I exchange this for a different color?": "sv-shopping-89",
    "The zipper is broken.": "sv-shopping-90",
    "I have the receipt right here.": "sv-shopping-91",
    "Can I get a refund to my card?": "sv-shopping-92",
    "How long does a refund take?": "sv-shopping-93",
    "Could I have a gift receipt?": "sv-shopping-94",
    "Could you wrap this as a gift?": "sv-shopping-95",
    "Where is the elevator to the parking lot?": "sv-shopping-96",
    "Could you deliver this to my hotel?": "sv-shopping-97",
    "How much for delivery?": "sv-shopping-98",
    "Can I get a bag, please?": "sv-shopping-99",
    "Is this machine giving change?": "sv-shopping-100",
    "Could you break a large bill?": "sv-shopping-101",
    "Do you have a smaller size in the back?": "sv-shopping-102",
    "Is this item in stock?": "sv-shopping-103",
    "Could you write the price down for me?": "sv-shopping-104",
    "Where are the restrooms in this mall?": "sv-shopping-105",
    "Do you have an outlet in this mall?": "sv-shopping-106",
    "Thanks so much for your help in the store.": "sv-shopping-107",
    "Could you help me see a doctor?": "sv-hospital-57",
    "Is there a doctor who can speak a little English?": "sv-hospital-58",
    "I've got a high fever and a pounding headache.": "sv-hospital-59",
    "I've had this pain for three days.": "sv-hospital-60",
    "I can't take penicillin.": "sv-hospital-62",
    "This is my list of medicines.": "sv-hospital-63",
    "These are my blood pressure tablets.": "sv-hospital-64",
    "I'm expecting a baby.": "sv-hospital-65",
    "I have health insurance.": "sv-hospital-66",
    "I don't have travel insurance.": "sv-hospital-67",
    "Could I pay by card for the hospital bill?": "sv-hospital-68",
    "How much will the visit cost?": "sv-hospital-69",
    "Do I need an appointment?": "sv-hospital-70",
    "How many people are ahead of me?": "sv-hospital-71",
    "Could I get a receipt for my insurance?": "sv-hospital-72",
    "Where is the pharmacy in the hospital?": "sv-hospital-73",
    "How many times a day should I take this medicine?": "sv-hospital-74",
    "Should I take this with food?": "sv-hospital-75",
    "Are there any side effects?": "sv-hospital-76",
    "Could you explain the dosage in simple words?": "sv-hospital-77",
    "I think I might have food poisoning.": "sv-hospital-78",
    "I have a stomach ache.": "sv-hospital-79",
    "The room keeps spinning.": "sv-hospital-80",
    "I have a bad cough.": "sv-hospital-81",
    "I've got red, itchy spots on my forearm.": "sv-hospital-82",
    "It's hard to breathe.": "sv-hospital-83",
    "I need an X-ray.": "sv-hospital-84",
    "Where is the X-ray room?": "sv-hospital-85",
    "Could I get a medical certificate for work?": "sv-hospital-86",
    "Could you write a note that I'm not able to work?": "sv-hospital-87",
    "I need a doctor's note for insurance.": "sv-hospital-88",
    "Is this medicine available over the counter?": "sv-hospital-89",
    "Could I get a copy of my prescription?": "sv-hospital-90",
    "Where is the emergency room entrance?": "sv-hospital-91",
    "My child is sick.": "sv-hospital-92",
    "My child has a fever of 38.5.": "sv-hospital-93",
    "Is there a pediatrician here?": "sv-hospital-94",
    "I'm feeling better now, thank you.": "sv-hospital-95",
    "When can I go back to work?": "sv-hospital-96",
    "Please help me — it's urgent.": "sv-emergency-51",
    "My wallet has been stolen.": "sv-emergency-52",
    "Someone stole my phone.": "sv-emergency-53",
    "My passport is missing.": "sv-emergency-54",
    "I've lost my bag.": "sv-emergency-55",
    "There has been a car accident.": "sv-emergency-56",
    "My friend has fallen and can't stand up.": "sv-emergency-57",
    "She is bleeding badly.": "sv-emergency-58",
    "He has fainted.": "sv-emergency-59",
    "Please send an ambulance to this address.": "sv-emergency-60",
    "I don't know the address.": "sv-emergency-61",
    "It's an emergency.": "sv-emergency-62",
    "I'm in danger.": "sv-emergency-63",
    "I can't find my daughter anywhere.": "sv-emergency-64",
    "There's a man following me down the street.": "sv-emergency-65",
    "Smoke is coming out of the kitchen.": "sv-emergency-66",
    "The building is flooding.": "sv-emergency-67",
    "Someone is breaking in.": "sv-emergency-68",
    "There is a fight outside.": "sv-emergency-69",
    "Please hurry — she's getting worse.": "sv-emergency-70",
    "I've burned my hand.": "sv-emergency-71",
    "I swallowed something poisonous.": "sv-emergency-72",
    "I'm having an allergic reaction.": "sv-emergency-73",
    "I have severe chest pain.": "sv-emergency-74",
    "I can't breathe properly.": "sv-emergency-75",
    "I think my leg is broken.": "sv-emergency-76",
    "There was a flood in my hotel.": "sv-emergency-77",
    "Could you help me report this to the police?": "sv-emergency-78",
    "Could you call an interpreter?": "sv-emergency-80",
    "Could I speak to a doctor?": "sv-emergency-81",
    "I need to contact my embassy.": "sv-emergency-82",
    "Is there an international hospital nearby?": "sv-emergency-83",
    "Please don't move until help arrives.": "sv-emergency-84",
    "I've lost my medicine.": "sv-emergency-85",
    "Can you give me the police station address?": "sv-emergency-86",
    "A man took my wallet on the train.": "sv-emergency-87",
    "I'd like to file a police report.": "sv-emergency-88",
    "Could I get a copy of the report for insurance?": "sv-emergency-89",
    "Thank you for your help. I'm safe now.": "sv-emergency-90",
    "Where is the nearest subway station?": "sv-transit-01",
    "Which line goes to the city center?": "sv-transit-02",
    "Could you show me the way to the platform?": "sv-transit-03",
    "Is this the right platform for the airport?": "sv-transit-04",
    "Which direction is the train going?": "sv-transit-05",
    "How often do the trains run?": "sv-transit-06",
    "Do I need to transfer?": "sv-transit-07",
    "Where do I transfer for the blue line?": "sv-transit-08",
    "How much is a one-way ticket?": "sv-transit-09",
    "Could you help me use the ticket machine?": "sv-transit-10",
    "Which button should I press?": "sv-transit-11",
    "Do you accept banknotes on the bus?": "sv-transit-12",
    "Where do I buy a transit card?": "sv-transit-13",
    "How much should I top up my card?": "sv-transit-14",
    "Could you top up my card for five days?": "sv-transit-15",
    "Is this bus going downtown?": "sv-transit-16",
    "Does this bus stop at the museum?": "sv-transit-17",
    "Which bus number goes to the beach?": "sv-transit-18",
    "When is the next bus?": "sv-transit-19",
    "Where do I get off for the market?": "sv-transit-20",
    "Could you tell me when we reach my stop?": "sv-transit-21",
    "Excuse me, is anyone sitting here?": "sv-transit-22",
    "Is this the last stop?": "sv-transit-23",
    "How many stops until the station?": "sv-transit-24",
    "I've called a car on the app.": "sv-transit-25",
    "Where is the pickup spot for app rides?": "sv-transit-26",
    "Is this the right car for my ride?": "sv-transit-27",
    "Could you drop me by the hotel doors?": "sv-transit-28",
    "Could you wait a moment while I get my bag?": "sv-transit-29",
    "How long is the ride from here?": "sv-transit-30",
    "Can I pay by card on the bus?": "sv-transit-31",
    "Where is the taxi stand?": "sv-transit-32",
    "Is there an express train to the airport?": "sv-transit-33",
    "What time is the last train?": "sv-transit-34",
    "Which exit should I take for the hotel?": "sv-transit-35",
    "Where is the elevator to the platform?": "sv-transit-36",
    "Could you help me with my heavy bag?": "sv-transit-37",
    "Is there a waiting room here?": "sv-transit-38",
    "Could I get a receipt for the ticket?": "sv-transit-39",
    "Thank you. Have a good day.": "sv-transit-40",
    "Hello, could I make a reservation?": "sv-phone-01",
    "I'd like a table for four tonight.": "sv-phone-02",
    "Do you have any openings at seven?": "sv-phone-03",
    "Could we book for tomorrow evening?": "sv-phone-04",
    "I'd like to book a tour for two people.": "sv-phone-05",
    "Could I reserve a seat by the window?": "sv-phone-06",
    "Is there a cancellation fee?": "sv-phone-07",
    "Could I change the time to eight?": "sv-phone-08",
    "Could you book a taxi for me at six?": "sv-phone-10",
    "Could someone give me a wake-up call at six?": "sv-phone-11",
    "Could you call me back in ten minutes?": "sv-phone-12",
    "Hello, can you hear me?": "sv-phone-13",
    "I'm sorry, the connection is bad.": "sv-phone-14",
    "Could you speak a little slower?": "sv-phone-15",
    "Sorry, could you say that once more?": "sv-phone-16",
    "Could you spell that for me?": "sv-phone-17",
    "May I leave a message?": "sv-phone-18",
    "Could you tell her I called?": "sv-phone-19",
    "This is a message for Mr. Lee.": "sv-phone-20",
    "I'd like to confirm my appointment.": "sv-phone-21",
    "Could I reschedule my appointment to Friday?": "sv-phone-22",
    "Could you check my booking under my name?": "sv-phone-24",
    "My reservation number is 4821.": "sv-phone-25",
    "I'm calling to confirm the booking.": "sv-phone-26",
    "Could I get a confirmation by email?": "sv-phone-27",
    "Could you send the details by text?": "sv-phone-28",
    "What time do you close today?": "sv-phone-29",
    "Are you open on Tuesday?": "sv-phone-30",
    "Could you give me directions by phone?": "sv-phone-31",
    "I'll call back later. Thank you.": "sv-phone-32",
    "Sorry, I have the wrong number.": "sv-phone-33",
    "Could I speak to someone in English?": "sv-phone-34",
    "Is there a Korean speaker there?": "sv-phone-35",
    "Could you tell me the price per night?": "sv-phone-36",
    "Does the room include breakfast?": "sv-phone-37",
    "Could I add my child to the booking?": "sv-phone-38",
    "Thank you for your help. Goodbye.": "sv-phone-39",
    "I'll wait for your message.": "sv-phone-40",
    "Where is the nearest ATM?": "sv-bank-01",
    "Is there an ATM inside the airport?": "sv-bank-02",
    "Does this ATM accept foreign cards?": "sv-bank-03",
    "The machine kept my card.": "sv-bank-04",
    "I'd like to exchange some dollars for euros.": "sv-bank-05",
    "What is today's exchange rate?": "sv-bank-06",
    "Is there a fee for exchanging money?": "sv-bank-07",
    "Can I get smaller bills, please?": "sv-bank-08",
    "Could I have some coins as well?": "sv-bank-09",
    "I need to break a hundred-dollar bill.": "sv-bank-10",
    "Please count the money in front of me.": "sv-bank-11",
    "I'd like to withdraw some cash.": "sv-bank-12",
    "My card was declined at the machine.": "sv-bank-13",
    "Can I withdraw money with this card?": "sv-bank-14",
    "What is the daily withdrawal limit?": "sv-bank-15",
    "The ATM is out of cash.": "sv-bank-16",
    "Where can I find a currency exchange office?": "sv-bank-17",
    "Do you charge commission on exchanges?": "sv-bank-18",
    "I want to exchange these bills for new ones.": "sv-bank-19",
    "Can I pay by card here?": "sv-bank-20",
    "Do you accept debit cards?": "sv-bank-21",
    "The card reader isn't working.": "sv-bank-22",
    "Do you take mobile payments?": "sv-bank-23",
    "Can I split the payment between cash and card?": "sv-bank-24",
    "Could you write down the total for me?": "sv-bank-25",
    "I think I was charged twice.": "sv-bank-26",
    "Could I have a receipt for this exchange?": "sv-bank-27",
    "There's a mistake on my bill.": "sv-bank-28",
    "I'd like to send money to my account abroad.": "sv-bank-29",
    "How long does an international transfer take?": "sv-bank-30",
    "What documents do I need to open an account?": "sv-bank-31",
    "I need a bank statement for my visa.": "sv-bank-32",
    "Is there a branch near the hotel?": "sv-bank-33",
    "What are your opening hours?": "sv-bank-34",
    "Do you have a money transfer service?": "sv-bank-35",
    "I lost my wallet. Can you freeze my card?": "sv-bank-36",
    "I need to report my card as lost.": "sv-bank-37",
    "Can you call my bank for me?": "sv-bank-38",
    "Is there a Western Union counter here?": "sv-bank-39",
    "Can I cash a traveler's check?": "sv-bank-40",
    "The exchange rate here is better than at the hotel.": "sv-bank-41",
    "How much is the service fee?": "sv-bank-42",
    "Please give me the rest in twenties.": "sv-bank-43",
    "Can I use this ATM after midnight?": "sv-bank-44",
    "Where is the keypad for my PIN?": "sv-bank-45",
    "The screen is asking for my PIN.": "sv-bank-46",
    "Please keep your card after the transaction.": "sv-bank-47",
    "Where is the nearest pharmacy?": "sv-pharmacy-01",
    "Is there a pharmacy open late tonight?": "sv-pharmacy-02",
    "I'd like to pick up a prescription.": "sv-pharmacy-03",
    "Here is my prescription from the doctor.": "sv-pharmacy-04",
    "Do I need a prescription for this?": "sv-pharmacy-05",
    "What's the dosage for an adult?": "sv-pharmacy-06",
    "How many times a day should I take it?": "sv-pharmacy-07",
    "Should I take it with food or on an empty stomach?": "sv-pharmacy-08",
    "Does this medicine have any side effects?": "sv-pharmacy-09",
    "Will this make me sleepy?": "sv-pharmacy-10",
    "Can I take this with other medicine?": "sv-pharmacy-11",
    "I have an allergy to penicillin.": "sv-pharmacy-12",
    "Do you have a generic version?": "sv-pharmacy-13",
    "Is there a cheaper option?": "sv-pharmacy-14",
    "How much does this cost?": "sv-pharmacy-15",
    "Can I pay for this with a card?": "sv-pharmacy-16",
    "I need something for a headache.": "sv-pharmacy-17",
    "Do you have anything for a cold?": "sv-pharmacy-18",
    "I've had a sore throat for two days.": "sv-pharmacy-19",
    "I can't stop coughing at night.": "sv-pharmacy-20",
    "My child has a fever.": "sv-pharmacy-21",
    "I have a stomachache after eating.": "sv-pharmacy-22",
    "I think it's food poisoning.": "sv-pharmacy-23",
    "I need a thermometer.": "sv-pharmacy-24",
    "Do you sell bandages and antiseptic?": "sv-pharmacy-25",
    "I cut my hand. What should I use?": "sv-pharmacy-26",
    "I sprained my ankle. Do you have a support bandage?": "sv-pharmacy-27",
    "Do you have insect bite cream?": "sv-pharmacy-28",
    "I got sunburned. What do you recommend?": "sv-pharmacy-29",
    "I need rehydration tablets.": "sv-pharmacy-30",
    "I need to refill this medicine.": "sv-pharmacy-31",
    "Can you give me a copy of the receipt for insurance?": "sv-pharmacy-32",
    "How long until the medicine starts working?": "sv-pharmacy-33",
    "Should I finish the whole course?": "sv-pharmacy-34",
    "Is it safe for children?": "sv-pharmacy-35",
    "I'm pregnant. Is this okay for me?": "sv-pharmacy-36",
    "Do you have medicine for motion sickness?": "sv-pharmacy-37",
    "I need contact lens solution.": "sv-pharmacy-38",
    "Do you have a blood pressure monitor?": "sv-pharmacy-39",
    "Can I get a flu shot here?": "sv-pharmacy-40",
    "Where can I find vitamin C?": "sv-pharmacy-41",
    "What time does the pharmacist come in?": "sv-pharmacy-42",
    "Should I keep this in the fridge?": "sv-pharmacy-43",
    "Is this medicine over the counter?": "sv-pharmacy-44",
    "Do you have anything for a bee sting?": "sv-pharmacy-45",
    "I need a prescription for antibiotics.": "sv-pharmacy-46",
    "Please explain how to use this inhaler.": "sv-pharmacy-47",
    "What time does the museum open?": "sv-tour-01",
    "Is it open on Sundays?": "sv-tour-02",
    "How much is an adult ticket?": "sv-tour-03",
    "Do you have student or senior discounts?": "sv-tour-04",
    "Can I buy tickets online?": "sv-tour-05",
    "Is there a guided tour in English?": "sv-tour-06",
    "How long does the tour last?": "sv-tour-07",
    "Where does the tour start?": "sv-tour-08",
    "What time is the next tour?": "sv-tour-09",
    "Is this ticket valid for the whole day?": "sv-tour-10",
    "Do I need to book in advance?": "sv-tour-11",
    "Is this attraction wheelchair accessible?": "sv-tour-12",
    "Are photos allowed inside?": "sv-tour-13",
    "Can I take pictures here?": "sv-tour-14",
    "Could you take a picture of us?": "sv-tour-15",
    "Where is the best view of the city?": "sv-tour-16",
    "Is there an audio guide?": "sv-tour-17",
    "Does the audio guide come in Korean?": "sv-tour-18",
    "What is the most famous landmark here?": "sv-tour-19",
    "Can you recommend a half-day tour?": "sv-tour-20",
    "Does this tour include lunch?": "sv-tour-21",
    "Is hotel pickup included?": "sv-tour-22",
    "What's the meeting point?": "sv-tour-23",
    "The bus is late. Is the tour canceled?": "sv-tour-24",
    "What's the refund policy if it rains?": "sv-tour-25",
    "Is there a restroom nearby?": "sv-tour-26",
    "Where can I buy souvenirs?": "sv-tour-27",
    "How far is it from here?": "sv-tour-28",
    "Can we walk there?": "sv-tour-29",
    "How long does it take to walk there?": "sv-tour-30",
    "Is there a hop-on hop-off bus?": "sv-tour-31",
    "Does this bus stop at the castle?": "sv-tour-32",
    "What stop should I get off for the market?": "sv-tour-33",
    "Is it crowded on weekends?": "sv-tour-34",
    "What time does it close?": "sv-tour-35",
    "What's the last entry time?": "sv-tour-36",
    "Is there a locker for my bags?": "sv-tour-37",
    "Can I bring a backpack inside?": "sv-tour-38",
    "Could I get a map of this area?": "sv-tour-39",
    "What's the dress code for the temple?": "sv-tour-40",
    "Is there a night tour?": "sv-tour-41",
    "Is the view better at sunset?": "sv-tour-42",
    "Can I join the tour late?": "sv-tour-43",
    "Do you have a city pass?": "sv-tour-44",
    "Does the city pass include public transport?": "sv-tour-45",
    "I want to book a tour for two, please.": "sv-tour-46",
    "Please pick us up at this address.": "sv-tour-47",
    "I'd like to rent a car for three days.": "sv-car-01",
    "How much is it per day?": "sv-car-02",
    "Is insurance included?": "sv-car-03",
    "What does the basic insurance cover?": "sv-car-04",
    "Is there a mileage limit?": "sv-car-05",
    "Can I return the car at the airport?": "sv-car-06",
    "Do I need to return it with a full tank?": "sv-car-07",
    "What happens if I'm late returning it?": "sv-car-08",
    "Can I add another driver?": "sv-car-09",
    "Here is my driver's license.": "sv-car-10",
    "Do you need a credit card for the deposit?": "sv-car-11",
    "What's the deposit amount?": "sv-car-12",
    "Does the car have a GPS?": "sv-car-13",
    "Does it have a phone charger?": "sv-car-14",
    "Is the tank full now?": "sv-car-15",
    "Where do I drop off the keys?": "sv-car-16",
    "Can I extend the rental by one day?": "sv-car-17",
    "I'd like to report a scratch on the car.": "sv-car-18",
    "Please check the car with me before I leave.": "sv-car-19",
    "The car won't start.": "sv-car-20",
    "The tire is flat.": "sv-car-21",
    "There's a strange noise from the engine.": "sv-car-22",
    "Can you send a tow truck?": "sv-car-24",
    "Where is the nearest gas station?": "sv-car-25",
    "Please fill it up with regular gas.": "sv-car-26",
    "Pump number five, please.": "sv-car-27",
    "Can I pay at the pump?": "sv-car-28",
    "Where is the restroom at this station?": "sv-car-29",
    "How do I open the gas tank?": "sv-car-30",
    "Do I need a parking permit?": "sv-car-31",
    "Can I park here for an hour?": "sv-car-32",
    "Is parking allowed on Sundays?": "sv-car-33",
    "Where can I park overnight?": "sv-car-34",
    "Is this a no-parking zone?": "sv-car-35",
    "I got a parking ticket. Where do I pay?": "sv-car-36",
    "How do I use this parking meter?": "sv-car-37",
    "Which lane should I take for the highway?": "sv-car-38",
    "What's the speed limit on this road?": "sv-car-39",
    "Do I need a toll pass?": "sv-car-40",
    "How do I pay the toll?": "sv-car-41",
    "Can I make a U-turn here?": "sv-car-42",
    "Is this street one-way?": "sv-car-43",
    "The car is stuck in the snow.": "sv-car-44",
    "I locked the keys inside the car.": "sv-car-45",
    "Can you help me jump-start the battery?": "sv-car-46",
    "Where can I wash the car before returning it?": "sv-car-47",
    "I lost my wallet.": "sv-lost-01",
    "Where can I find the lost and found office?": "sv-lost-02",
    "Has anyone turned in a black bag?": "sv-lost-03",
    "I left my phone in the taxi.": "sv-lost-04",
    "I think I dropped my passport somewhere.": "sv-lost-05",
    "Could you help me look for my bag?": "sv-lost-06",
    "It's a small brown backpack with a laptop inside.": "sv-lost-07",
    "When did you last see it?": "sv-lost-08",
    "Did you check the restroom?": "sv-lost-09",
    "Please describe the item for the report.": "sv-lost-10",
    "I want to file a police report today.": "sv-lost-11",
    "Where is the nearest police station?": "sv-lost-12",
    "Can someone speak English?": "sv-lost-13",
    "I want to report a theft.": "sv-lost-14",
    "My wallet was stolen on the train.": "sv-lost-15",
    "Someone took my phone from my bag.": "sv-lost-16",
    "Do I need this report for my insurance?": "sv-lost-17",
    "Could I have a copy of the report?": "sv-lost-18",
    "What's the report number?": "sv-lost-19",
    "Will the police contact my embassy?": "sv-lost-20",
    "I need to call my embassy.": "sv-lost-21",
    "Can you give me the embassy's phone number?": "sv-lost-22",
    "My passport is gone. What should I do?": "sv-lost-23",
    "Can I get an emergency travel document?": "sv-lost-24",
    "I can't find my room key anywhere.": "sv-lost-25",
    "I left my umbrella on the bus.": "sv-lost-26",
    "I forgot my bag at the restaurant.": "sv-lost-27",
    "Could you call the restaurant for me?": "sv-lost-28",
    "My little boy is missing!": "sv-lost-29",
    "Have you seen a little boy in a red jacket?": "sv-lost-30",
    "I can't find my tour group.": "sv-lost-31",
    "Where is the information desk?": "sv-lost-32",
    "Please make an announcement for me.": "sv-lost-33",
    "Is there a camera in this area?": "sv-lost-34",
    "Can we check the security footage?": "sv-lost-35",
    "I left my phone charger in the hotel room.": "sv-lost-36",
    "Could you contact my hotel for me?": "sv-lost-37",
    "Someone found my bag and called me.": "sv-lost-38",
    "Where can I pick up my lost item?": "sv-lost-39",
    "Do I need to bring my ID to collect it?": "sv-lost-40",
    "Please keep this bag at the front desk.": "sv-lost-41",
    "I'd like to leave my suitcase here for two hours.": "sv-lost-42",
    "Is there a storage locker nearby?": "sv-lost-43",
    "What time does the lost and found close?": "sv-lost-44",
    "Thank you for helping me find it.": "sv-lost-45",
    "I already canceled my card.": "sv-lost-46",
    "Please write down the address of the police station.": "sv-lost-47",
    "What do the beach flags mean?": "sv-beach-06",
    "The red flag is up — can we go in?": "sv-beach-07",
    "Is there a lifeguard on duty now?": "sv-beach-08",
    "The water is colder than I expected.": "sv-beach-09",
    "Is it safe to walk on the rocks?": "sv-beach-10",
    "I think I got sunburned.": "sv-beach-11",
    "Do you sell sunscreen here?": "sv-beach-12",
    "Do you have any shade for kids?": "sv-beach-13",
    "Is there a shower to wash the sand off?": "sv-beach-14",
    "Where can I leave my things safely?": "sv-beach-15",
    "Is it far to the nearest restroom?": "sv-beach-16",
    "Could I get a beach towel, please?": "sv-beach-17",
    "Do you rent snorkel gear on the beach?": "sv-beach-18",
    "Look, I think I stepped on something.": "sv-beach-19",
    "I have a jellyfish sting. What should I do?": "sv-beach-20",
    "Do you have first aid at the beach?": "sv-beach-21",
    "Is the tide coming in or going out?": "sv-beach-22",
    "What time does the beach close?": "sv-beach-23",
    "Is it allowed to bring a dog to the beach?": "sv-beach-24",
    "Is there a quieter part of the beach?": "sv-beach-25",
    "Can I swim out to the floating platform?": "sv-beach-26",
    "My friend is drifting away on the float.": "sv-beach-27",
    "How deep is the water here?": "sv-beach-28",
    "Is there a strong current today?": "sv-beach-29",
    "I lost my sunglasses in the waves.": "sv-beach-30",
    "Can I buy a beach mat and hat here?": "sv-beach-31",
    "Is the ice cream cart around today?": "sv-beach-32",
    "Could we get two cold drinks, please?": "sv-beach-33",
    "Is it okay to eat on the sand?": "sv-beach-34",
    "Where is the boardwalk entrance?": "sv-beach-35",
    "Is there parking near the beach?": "sv-beach-36",
    "Do you have a map of the beach?": "sv-beach-37",
    "Can I pay by card at the kiosk?": "sv-beach-38",
    "Is the beach clean to sit on today?": "sv-beach-39",
    "I want to rent a surfboard for an hour.": "sv-beach-40",
    "Do you give surfing lessons for beginners?": "sv-beach-41",
    "Is the surf good for beginners today?": "sv-beach-42",
    "Where do the boats land on the beach?": "sv-beach-43",
    "Is this the right spot to watch the sunset?": "sv-beach-44",
    "Could you take a photo of us, please?": "sv-beach-45",
    "Is there a beach volleyball court here?": "sv-beach-46",
    "Where can we change into swimwear?": "sv-beach-47",
    "My towel smells funny — can I wash it?": "sv-beach-48",
    "Excuse me, is this spot taken?": "sv-beach-49",
    "Is the sand hot enough to need shoes?": "sv-beach-50",
    "Thank you — we had a lovely morning.": "sv-beach-51",
    "What time is check-in and check-out?": "sv-camp-06",
    "Is the campsite open all year?": "sv-camp-07",
    "Can we choose our own spot?": "sv-camp-08",
    "Is there drinking water on site?": "sv-camp-09",
    "Where can I fill my water bottle?": "sv-camp-10",
    "Is there a shower with hot water?": "sv-camp-11",
    "Are there toilets at the campsite?": "sv-camp-12",
    "Can we light a campfire here?": "sv-camp-13",
    "Is a barbecue allowed at the pitch?": "sv-camp-14",
    "Do you sell firewood and charcoal?": "sv-camp-15",
    "Where can we buy ice and drinks?": "sv-camp-16",
    "Are there wild animals around here?": "sv-camp-17",
    "Do we need to keep food in a car?": "sv-camp-18",
    "It's getting dark — where is our pitch?": "sv-camp-19",
    "Can you show us the way to the lake?": "sv-camp-20",
    "Is there a night walk or stargazing spot?": "sv-camp-21",
    "Are there mosquitoes at night?": "sv-camp-22",
    "Do you have a mosquito net to rent?": "sv-camp-23",
    "Can we leave our bags at the office?": "sv-camp-24",
    "Is there a washing machine here?": "sv-camp-25",
    "Is there Wi-Fi near the office?": "sv-camp-26",
    "Is the path to the waterfall easy?": "sv-camp-27",
    "How long does the waterfall trail take?": "sv-camp-28",
    "Can we rent a kayak from the camp?": "sv-camp-29",
    "Is fishing allowed at the lake?": "sv-camp-30",
    "What time is quiet at night?": "sv-camp-31",
    "Is music allowed after ten?": "sv-camp-32",
    "Can I plug in my phone somewhere?": "sv-camp-33",
    "Our tent pole is broken.": "sv-camp-34",
    "We forgot the tent pegs.": "sv-camp-35",
    "There is water in our tent.": "sv-camp-36",
    "Is it safe to stay out here in a storm?": "sv-camp-37",
    "Is there a cabin we can move to?": "sv-camp-38",
    "What is the refund if we leave early?": "sv-camp-39",
    "Do you have bikes for rent?": "sv-camp-40",
    "Is there a trail for beginners?": "sv-camp-41",
    "Where can we see the sunset?": "sv-camp-42",
    "Can we park one more car here?": "sv-camp-43",
    "Is there a bus from the camp to town?": "sv-camp-44",
    "Where do we leave rubbish?": "sv-camp-45",
    "Is there a playground for children?": "sv-camp-46",
    "Can we buy coffee in the morning?": "sv-camp-47",
    "It's hot today, isn't it?": "pt-b-152-ex1",
    "It's windy today, isn't it?": "pt-b-152-ex2",
    "What time do you close tonight?": "pt-t-159-ex1",
    "What time do you stop serving?": "pt-t-159-ex2",
    "I'd really appreciate your help with this.": "pt-p-146-ex1",
    "I'd really appreciate a quick reply.": "pt-p-146-ex2",
    "Is it nearby?": "pt-b-153-ex1",
    "Is it open?": "pt-b-153-ex2",
    "I'll have the same as her.": "pt-t-162-ex1",
    "I'll have the same as before.": "pt-t-162-ex2",
    "Could you keep me in the loop on this project?": "pt-p-147-ex1",
    "Could you keep me in the loop as things move forward?": "pt-p-147-ex2",
    "Is there a post office near here?": "pt-b-154-ex1",
    "Is there a pharmacy near here?": "pt-b-154-ex2",
    "Is this fish fresh today?": "pt-t-163-ex1",
    "Is this juice fresh today?": "pt-t-163-ex2",
    "Just checking in on the status.": "pt-p-148-ex1",
    "Just checking in about the delivery.": "pt-p-148-ex2",
    "Are there any tickets for tonight?": "pt-b-155-ex1",
    "Are there any seats left?": "pt-b-155-ex2",
    "Could you bring the coffee first?": "pt-t-164-ex1",
    "Could you bring the kids' food first?": "pt-t-164-ex2",
    "Did you get a chance to look at my email?": "pt-p-149-ex1",
    "Did you get a chance to review the proposal?": "pt-p-149-ex2",
    "Which do you prefer, tea or coffee?": "pt-b-156-ex1",
    "Which do you like more?": "pt-b-156-ex2",
    "How do I get to the airport from here?": "pt-t-165-ex1",
    "How do I get to the old town from here?": "pt-t-165-ex2",
    "I'd like to request a copy of the invoice.": "pt-p-150-ex1",
    "I'd like to ask for a small favor.": "pt-p-150-ex2",
    "What's your hometown like?": "pt-b-157-ex1",
    "What's your job like?": "pt-b-157-ex2",
    "Is it walking distance to the beach?": "pt-t-166-ex1",
    "Is it walking distance to the museum?": "pt-t-166-ex2",
    "Could you confirm the numbers by tomorrow?": "pt-p-151-ex1",
    "Could you get back to me by the end of the day?": "pt-p-151-ex2",
    "Who's your teacher?": "pt-b-158-ex1",
    "Who's that guy?": "pt-b-158-ex2",
    "Which bus goes to the harbor?": "pt-t-167-ex1",
    "Which subway line goes to downtown?": "pt-t-167-ex2",
    "Please review the attachment at your earliest convenience.": "pt-p-152-ex1",
    "Please send the payment at your earliest convenience.": "pt-p-152-ex2",
    "Whose bag is this?": "pt-b-159-ex1",
    "Whose umbrella is this?": "pt-b-159-ex2",
    "Where do I buy a ticket for the airport train?": "pt-t-168-ex1",
    "Where do I wait for the ferry?": "pt-t-168-ex2",
    "Could you forward that email to me?": "pt-p-153-ex1",
    "Could you forward the invoice to me?": "pt-p-153-ex2",
    "How do I say your name?": "pt-b-160-ex1",
    "How do I spell that word?": "pt-b-160-ex2",
    "Does this bus stop at the market?": "pt-t-169-ex1",
    "Does this train stop at the university?": "pt-t-169-ex2",
    "I'd be grateful if you could confirm receipt.": "pt-p-154-ex1",
    "I'd be grateful if you could let me know.": "pt-p-154-ex2",
    "I visited my aunt yesterday.": "pt-b-161-ex1",
    "I went to the cinema last night.": "pt-b-161-ex2",
    "How many stops to the center?": "pt-t-170-ex1",
    "How many stations to the stadium?": "pt-t-170-ex2",
    "Could you send me a quick update?": "pt-p-155-ex1",
    "Could you send me your thoughts on this?": "pt-p-155-ex2",
    "I didn't sleep well last night.": "pt-b-162-ex1",
    "I didn't go out yesterday.": "pt-b-162-ex2",
    "Is there a taxi stand near the station?": "pt-t-172-ex1",
    "Is there a bike rental near the station?": "pt-t-172-ex2",
    "Feel free to call me anytime.": "pt-p-156-ex1",
    "Feel free to email me anytime.": "pt-p-156-ex2",
    "Did you have fun last night?": "pt-b-163-ex1",
    "Did you get my text?": "pt-b-163-ex2",
    "What's the fare for a day pass?": "pt-t-173-ex1",
    "What's the fare for a taxi to the airport?": "pt-t-173-ex2",
    "Could you follow up with the client?": "pt-p-157-ex1",
    "Could you follow up with the vendor?": "pt-p-157-ex2",
    "Where did you go?": "pt-b-164-ex1",
    "Where did you buy that?": "pt-b-164-ex2",
    "Please take me to this address.": "pt-t-175-ex1",
    "Please take me to the train station.": "pt-t-175-ex2",
    "Let me know what you think about the timeline.": "pt-p-158-ex1",
    "Let me know what you think once you've read it.": "pt-p-158-ex2",
    "What did you eat?": "pt-b-165-ex1",
    "What did you do?": "pt-b-165-ex2",
    "Can I get a taxi here?": "pt-t-176-ex1",
    "Can I get a ticket here?": "pt-t-176-ex2",
    "Could you finish it by noon?": "pt-p-159-ex1",
    "Could you send it by Friday?": "pt-p-159-ex2",
    "Was it good?": "pt-b-166-ex1",
    "Was it difficult?": "pt-b-166-ex2",
    "Is this seat free?": "pt-t-177-ex1",
    "Is this table free?": "pt-t-177-ex2",
    "I'm checking in to make sure we're on track.": "pt-p-160-ex1",
    "I'm checking in to confirm the details.": "pt-p-160-ex2",
    "Were you tired?": "pt-b-167-ex1",
    "Were you at home?": "pt-b-167-ex2",
    "Could you move your bag?": "pt-t-178-ex1",
    "Could you move your backpack?": "pt-t-178-ex2",
    "Just to make sure I understand correctly, ...": "pt-p-161-ex1",
    "Just to make sure we're on the same page, ...": "pt-p-161-ex2",
    "I was nervous before the test.": "pt-b-168-ex1",
    "I was late this morning.": "pt-b-168-ex2",
    "How long until we arrive?": "pt-t-179-ex1",
    "How long until we reach the beach?": "pt-t-179-ex2",
    "Do you mean the blue version?": "pt-p-162-ex1",
    "Do you mean we should start today?": "pt-p-162-ex2",
    "It was so much fun.": "pt-b-169-ex1",
    "It was a long day.": "pt-b-169-ex2",
    "Is there a bus at this hour?": "pt-t-180-ex1",
    "Is there a tram at this hour?": "pt-t-180-ex2",
    "Could you elaborate on that point?": "pt-p-163-ex1",
    "Could you elaborate on the last part?": "pt-p-163-ex2",
    "There was a big line.": "pt-b-170-ex1",
    "There was a problem.": "pt-b-170-ex2",
    "Where is the station entrance?": "pt-t-181-ex1",
    "Where is the building entrance?": "pt-t-181-ex2",
    "What do you mean by that?": "pt-p-164-ex1",
    "What do you mean by short notice?": "pt-p-164-ex2",
    "There were many people.": "pt-b-171-ex1",
    "There were no seats.": "pt-b-171-ex2",
    "Could you show me the route on the map?": "pt-t-182-ex1",
    "Could you show me the stop on the map?": "pt-t-182-ex2",
    "Could you say that again?": "pt-p-165-ex1",
    "Could you say that in simpler terms?": "pt-p-165-ex2",
    "I stayed at a hotel for two nights.": "pt-b-172-ex1",
    "I stayed with friends last weekend.": "pt-b-172-ex2",
    "Is it safe at this time?": "pt-t-183-ex1",
    "Is it busy at this time?": "pt-t-183-ex2",
    "If I understand correctly, we need it by Friday.": "pt-p-166-ex1",
    "If I understand correctly, you want two versions.": "pt-p-166-ex2",
    "I had a great time last night.": "pt-b-173-ex1",
    "I had a headache this morning.": "pt-b-173-ex2",
    "How often does the bus run?": "pt-t-184-ex1",
    "How often does the ferry run?": "pt-t-184-ex2",
    "So, what you're saying is the price changed.": "pt-p-167-ex1",
    "So, what you're saying is we'll try a new plan.": "pt-p-167-ex2",
    "I met my new neighbor yesterday.": "pt-b-174-ex1",
    "I met my old friend at the party.": "pt-b-174-ex2",
    "Where can I find local snacks?": "pt-t-185-ex1",
    "Where can I find souvenirs?": "pt-t-185-ex2",
    "Could you explain what you meant?": "pt-p-168-ex1",
    "Could you explain the next steps?": "pt-p-168-ex2",
    "We went to the beach last Sunday.": "pt-b-175-ex1",
    "We went to a concert on Friday.": "pt-b-175-ex2",
    "Do you have candles made here?": "pt-t-186-ex1",
    "Do you have sandals made here?": "pt-t-186-ex2",
    "To put it another way, you need more time.": "pt-p-169-ex1",
    "To put it another way, the order is delayed.": "pt-p-169-ex2",
    "She told me she was busy.": "pt-b-176-ex1",
    "She told me the meeting was cancelled.": "pt-b-176-ex2",
    "Is this bag locally made?": "pt-t-187-ex1",
    "Is this soap locally made?": "pt-t-187-ex2",
    "Could you walk me through the process?": "pt-p-170-ex1",
    "Could you walk me through the numbers?": "pt-p-170-ex2",
    "He said he'd call later.": "pt-b-177-ex1",
    "He said it was fine.": "pt-b-177-ex2",
    "What's the price in local currency?": "pt-t-188-ex1",
    "What's the fee in local currency?": "pt-t-188-ex2",
    "What exactly do you need for this task?": "pt-p-171-ex1",
    "What exactly do you need on your end?": "pt-p-171-ex2",
    "I bought some bread at the bakery.": "pt-b-178-ex1",
    "I bought a new jacket yesterday.": "pt-b-178-ex2",
    "Could I smell it before I buy?": "pt-t-189-ex1",
    "Could I test it before I buy?": "pt-t-189-ex2",
    "So, to confirm, the meeting is at three.": "pt-p-172-ex1",
    "So, to confirm, we agreed on the price.": "pt-p-172-ex2",
    "I took a lot of photos at the park.": "pt-b-179-ex1",
    "I took a taxi to the airport.": "pt-b-179-ex2",
    "Is cash okay?": "pt-t-190-ex1",
    "Is a card okay?": "pt-t-190-ex2",
    "Does that make sense?": "pt-p-173-ex1",
    "Does that work for you?": "pt-p-173-ex2",
    "I forgot my keys.": "pt-b-180-ex1",
    "I forgot to call you.": "pt-b-180-ex2",
    "Could you wrap it for a gift?": "pt-t-191-ex1",
    "Could you pack it for a gift?": "pt-t-191-ex2",
    "Could you give me an example of that?": "pt-p-174-ex1",
    "Could you give me an example in your report?": "pt-p-174-ex2",
    "I couldn't sleep.": "pt-b-181-ex1",
    "I couldn't find the address.": "pt-b-181-ex2",
    "Is there a souvenir shop near here?": "pt-t-192-ex1",
    "Is there a market near here?": "pt-t-192-ex2",
    "I'm not sure I follow that part.": "pt-p-175-ex1",
    "I'm not sure I follow your reasoning.": "pt-p-175-ex2",
    "I started learning English last year.": "pt-b-182-ex1",
    "I started working out last month.": "pt-b-182-ex2",
    "How much for both?": "pt-t-193-ex1",
    "How much for all three?": "pt-t-193-ex2",
    "Do you mean Monday or Tuesday?": "pt-p-176-ex1",
    "Do you mean here or at the office?": "pt-p-176-ex2",
    "I finished the report last night.": "pt-b-183-ex1",
    "I finished my homework just now.": "pt-b-183-ex2",
    "Could you make it thirty?": "pt-t-194-ex1",
    "Could you make it a round number?": "pt-t-194-ex2",
    "Could you confirm that in writing?": "pt-p-177-ex1",
    "Could you confirm the details in writing?": "pt-p-177-ex2",
    "I saw a great movie at the cinema.": "pt-b-184-ex1",
    "I saw your brother at the mall.": "pt-b-184-ex2",
    "I'll take it if it's twenty.": "pt-t-195-ex1",
    "I'll take it if it's fifteen.": "pt-t-195-ex2",
    "Which part do you mean?": "pt-p-178-ex1",
    "Which option do you mean?": "pt-p-178-ex2",
    "It took an hour to get there.": "pt-b-185-ex1",
    "It took ten minutes to cook dinner.": "pt-b-185-ex2",
    "Do you have this dress in a bigger size?": "pt-t-196-ex1",
    "Do you have these shoes in a bigger size?": "pt-t-196-ex2",
    "So the plan is to launch on Friday.": "pt-p-179-ex1",
    "So the plan is to wait for the client.": "pt-p-179-ex2",
    "I used to live in Busan.": "pt-b-186-ex1",
    "I used to play tennis in college.": "pt-b-186-ex2",
    "Could I have a look?": "pt-t-197-ex1",
    "Could I take a look?": "pt-t-197-ex2",
    "Let me check and get back to you.": "pt-p-180-ex1",
    "Let me check and get back to the team.": "pt-p-180-ex2",
    "Did you ever try this dish?": "pt-b-187-ex1",
    "Did you ever travel alone?": "pt-b-187-ex2",
    "Is this watch authentic?": "pt-t-198-ex1",
    "Is this leather authentic?": "pt-t-198-ex2",
    "I hear you, but I see it differently.": "pt-p-181-ex1",
    "I hear you, but we have a tight budget.": "pt-p-181-ex2",
    "I've never been there.": "pt-b-188-ex1",
    "I've never tried sushi.": "pt-b-188-ex2",
    "What's the warranty on this?": "pt-t-199-ex1",
    "What's the return policy on this?": "pt-t-199-ex2",
    "With respect, I'd suggest another way.": "pt-p-182-ex1",
    "With respect, that may not work.": "pt-p-182-ex2",
    "I've already finished.": "pt-b-189-ex1",
    "I've already eaten.": "pt-b-189-ex2",
    "Could you lower the price?": "pt-t-200-ex1",
    "Could you write down the price?": "pt-t-200-ex2",
    "I'm not sure I agree with that.": "pt-p-183-ex1",
    "I'm not sure I agree on the timeline.": "pt-p-183-ex2",
    "I haven't decided yet.": "pt-b-190-ex1",
    "I haven't seen it yet.": "pt-b-190-ex2",
    "I'm buying a gift for my mom.": "pt-t-201-ex1",
    "I'm buying a scarf for my friend.": "pt-t-201-ex2",
    "That's one way to look at it, but there's another option.": "pt-p-184-ex1",
    "That's one way to look at it, but the data says otherwise.": "pt-p-184-ex2",
    "I'm going to study after dinner.": "pt-b-191-ex1",
    "I'm going to visit my parents this weekend.": "pt-b-191-ex2",
    "Do you ship internationally?": "pt-t-202-ex1",
    "Do you ship to my hotel?": "pt-t-202-ex2",
    "From my experience, this takes longer.": "pt-p-185-ex1",
    "From my experience, customers prefer email.": "pt-p-185-ex2",
    "I'll call you after the meeting.": "pt-b-192-ex1",
    "I'll be there at six.": "pt-b-192-ex2",
    "Where's the checkout counter?": "pt-t-203-ex1",
    "Where's the customer service counter?": "pt-t-203-ex2",
    "I'd argue that we need more time.": "pt-p-186-ex1",
    "I'd argue that the price is fair.": "pt-p-186-ex2",
    "Are you going to come?": "pt-b-193-ex1",
    "Are you going to watch the game?": "pt-b-193-ex2",
    "Could I get the receipt with that?": "pt-t-204-ex1",
    "Could I get a box with that?": "pt-t-204-ex2",
    "I think we should consider another option.": "pt-p-187-ex1",
    "I think we should consider the cost.": "pt-p-187-ex2",
    "What are you going to do this weekend?": "pt-b-194-ex1",
    "What are you going to wear tonight?": "pt-b-194-ex2",
    "Do you have tours available today?": "pt-t-205-ex1",
    "Do you have tickets available today?": "pt-t-205-ex2",
    "Have you considered asking the client?": "pt-p-188-ex1",
    "Have you considered trying a smaller test?": "pt-p-188-ex2",
    "I'm planning to take a trip.": "pt-b-195-ex1",
    "I'm planning to start a blog.": "pt-b-195-ex2",
    "How long is the tour?": "pt-t-206-ex1",
    "How long is the boat trip?": "pt-t-206-ex2",
    "The way I see it, we're moving too fast.": "pt-p-189-ex1",
    "The way I see it, this is a good start.": "pt-p-189-ex2",
    "I'm thinking of moving.": "pt-b-196-ex1",
    "I'm thinking of changing jobs.": "pt-b-196-ex2",
    "What time does the tour start?": "pt-t-207-ex1",
    "What time does the show start?": "pt-t-207-ex2",
    "I'd suggest waiting a week.": "pt-p-190-ex1",
    "I'd suggest doing it in stages.": "pt-p-190-ex2",
    "I'm going to be busy tomorrow.": "pt-b-197-ex1",
    "I'm going to be at home all week.": "pt-b-197-ex2",
    "Is a guide included in the ticket?": "pt-t-208-ex1",
    "Is lunch included in the ticket?": "pt-t-208-ex2",
    "To play devil's advocate, what if the price drops?": "pt-p-191-ex1",
    "To play devil's advocate, we may lose the client.": "pt-p-191-ex2",
    "I'll let you know.": "pt-b-198-ex1",
    "I'll let you try it.": "pt-b-198-ex2",
    "Could I book this tour for two?": "pt-t-209-ex1",
    "Could I book tickets for two?": "pt-t-209-ex2",
    "I understand where you're coming from, however the deadline is fixed.": "pt-p-192-ex1",
    "I understand where you're coming from, however we have other priorities.": "pt-p-192-ex2",
    "I'll take the early train.": "pt-b-199-ex1",
    "I'll take a small one.": "pt-b-199-ex2",
    "Is the museum accessible?": "pt-t-210-ex1",
    "Is the tour accessible?": "pt-t-210-ex2",
    "Could we look at this from another angle?": "pt-p-193-ex1",
    "Could we look at the budget from another angle?": "pt-p-193-ex2",
    "I'll have the soup.": "pt-b-200-ex1",
    "I'll have a coffee.": "pt-b-200-ex2",
    "Where do I meet the tour?": "pt-t-212-ex1",
    "Where do I join the tour?": "pt-t-212-ex2",
    "I'd lean toward the second option.": "pt-p-194-ex1",
    "I'd lean toward waiting.": "pt-p-194-ex2",
    "We're going to have a party on Saturday.": "pt-b-201-ex1",
    "We're going to go hiking next month.": "pt-b-201-ex2",
    "Is there a student discount?": "pt-t-213-ex1",
    "Is there a group discount?": "pt-t-213-ex2",
    "In my view, the plan is solid.": "pt-p-195-ex1",
    "In my view, we should ask the client first.": "pt-p-195-ex2",
    "I'm not going to miss it.": "pt-b-202-ex1",
    "I'm not going to stay up late.": "pt-b-202-ex2",
    "Could you take a photo of us?": "pt-t-214-ex1",
    "Could you take one more of us?": "pt-t-214-ex2",
    "That's a fair point, but we still need a backup.": "pt-p-196-ex1",
    "That's a fair point, but time is short.": "pt-p-196-ex2",
    "It's going to rain tomorrow.": "pt-b-203-ex1",
    "It's going to be sunny this afternoon.": "pt-b-203-ex2",
    "What's the best time to visit?": "pt-t-215-ex1",
    "What's the best time to see the sunset?": "pt-t-215-ex2",
    "I'm afraid I have to disagree on this one.": "pt-p-197-ex1",
    "I'm afraid I have to disagree with the estimate.": "pt-p-197-ex2",
    "I'm about to leave.": "pt-b-204-ex1",
    "I'm about to eat.": "pt-b-204-ex2",
    "Is it worth visiting?": "pt-t-216-ex1",
    "Is it worth taking the tour?": "pt-t-216-ex2",
    "What if we tried a different approach?": "pt-p-198-ex1",
    "What if the client says no?": "pt-p-198-ex2",
    "I'm going to call you when I arrive.": "pt-b-205-ex1",
    "I'm going to message you when I get home.": "pt-b-205-ex2",
    "Are there any beaches near here?": "pt-t-217-ex1",
    "Are there any viewpoints near here?": "pt-t-217-ex2",
    "My concern is the timeline.": "pt-p-199-ex1",
    "My concern is the extra cost.": "pt-p-199-ex2",
    "Let's meet at noon.": "pt-b-206-ex1",
    "Let's have lunch next week.": "pt-b-206-ex2",
    "What's this town famous for?": "pt-t-218-ex1",
    "What's this area famous for?": "pt-t-218-ex2",
    "Could I offer a different view?": "pt-p-200-ex1",
    "Could I offer another suggestion?": "pt-p-200-ex2",
    "Shall we go?": "pt-b-207-ex1",
    "Shall we start?": "pt-b-207-ex2",
    "How do I get tickets for the museum?": "pt-t-220-ex1",
    "How do I get tickets for the show?": "pt-t-220-ex2",
    "I'm sorry for the inconvenience.": "pt-p-201-ex1",
    "I'm sorry for the confusion.": "pt-p-201-ex2",
    "Should we bring a gift?": "pt-b-208-ex1",
    "Should we order more rice?": "pt-b-208-ex2",
    "Is there a guided tour today?": "pt-t-221-ex1",
    "Is there a night market today?": "pt-t-221-ex2",
    "I apologize for the delay.": "pt-p-202-ex1",
    "I apologize for the mistake.": "pt-p-202-ex2",
    "Do you want to join us tonight?": "pt-b-209-ex1",
    "Do you want to grab dinner after work?": "pt-b-209-ex2",
    "What should I see here?": "pt-t-222-ex1",
    "What should I try here?": "pt-t-222-ex2",
    "We sincerely apologize for the trouble.": "pt-p-203-ex1",
    "We sincerely apologize for the late reply.": "pt-p-203-ex2",
    "Would you like to come?": "pt-b-210-ex1",
    "Would you like to see it?": "pt-b-210-ex2",
    "Is the garden open to the public?": "pt-t-223-ex1",
    "Is the temple open to the public?": "pt-t-223-ex2",
    "Please accept our apologies for this error.": "pt-p-204-ex1",
    "Please accept our apologies for the wait.": "pt-p-204-ex2",
    "I'd love to join you.": "pt-b-211-ex1",
    "I'd love to try that.": "pt-b-211-ex2",
    "Can I take photos inside?": "pt-t-224-ex1",
    "Can I take a backpack inside?": "pt-t-224-ex2",
    "I'd like to raise a problem with my order.": "pt-p-205-ex1",
    "I'd like to raise an issue.": "pt-p-205-ex2",
    "I can't wait to see you.": "pt-b-212-ex1",
    "I can't wait to go there.": "pt-b-212-ex2",
    "Do I need a prescription for this cream?": "pt-t-226-ex1",
    "Do I need a prescription for antibiotics?": "pt-t-226-ex2",
    "I'm not happy with the service.": "pt-p-206-ex1",
    "I'm not happy with the quality.": "pt-p-206-ex2",
    "See you tomorrow.": "pt-b-213-ex1",
    "See you at the station.": "pt-b-213-ex2",
    "How do I take this medicine?": "pt-t-227-ex1",
    "How do I take these pills?": "pt-t-227-ex2",
    "This isn't what I expected.": "pt-p-207-ex1",
    "This isn't what I asked for.": "pt-p-207-ex2",
    "I'm coming soon.": "pt-b-214-ex1",
    "I'm coming in ten minutes.": "pt-b-214-ex2",
    "Can I take this with food?": "pt-t-228-ex1",
    "Can I take painkillers with food?": "pt-t-228-ex2",
    "Could you please look into this?": "pt-p-208-ex1",
    "Could you please fix this?": "pt-p-208-ex2",
    "I have to work tomorrow.": "pt-b-215-ex1",
    "I have to be there at nine.": "pt-b-215-ex2",
    "Is there an English-speaking doctor?": "pt-t-229-ex1",
    "Is there an English-speaking pharmacist?": "pt-t-229-ex2",
    "I'd like a refund.": "pt-p-209-ex1",
    "I'd like a replacement.": "pt-p-209-ex2",
    "I'm going to need a hand.": "pt-b-216-ex1",
    "I'm going to need more time.": "pt-b-216-ex2",
    "Where is the nearest clinic?": "pt-t-230-ex1",
    "Where is the nearest 24-hour hospital?": "pt-t-230-ex2",
    "This needs to be fixed by tomorrow.": "pt-p-210-ex1",
    "This needs to be resolved by Friday.": "pt-p-210-ex2",
    "I'll be back soon.": "pt-b-217-ex1",
    "I'll be back in an hour.": "pt-b-217-ex2",
    "How long is the wait to see a doctor?": "pt-t-231-ex1",
    "How long is the wait to get a test?": "pt-t-231-ex2",
    "I understand mistakes happen, but this is the second time.": "pt-p-211-ex1",
    "I understand mistakes happen, but I need a solution.": "pt-p-211-ex2",
    "When are you leaving?": "pt-b-218-ex1",
    "When are you free?": "pt-b-218-ex2",
    "I've had a fever for two days.": "pt-t-232-ex1",
    "I've had a sore throat for a week.": "pt-t-232-ex2",
    "Could I speak to a manager?": "pt-p-212-ex1",
    "Could I speak to someone in charge?": "pt-p-212-ex2",
    "This weekend I'm going to relax.": "pt-b-219-ex1",
    "This month I'm going to save money.": "pt-b-219-ex2",
    "It hurts when I climb stairs.": "pt-t-233-ex1",
    "It hurts right here.": "pt-t-233-ex2",
    "Thank you for fixing it so quickly.": "pt-p-213-ex1",
    "Thank you for looking into this so quickly.": "pt-p-213-ex2",
    "I'm not sure if I can come.": "pt-b-220-ex1",
    "I'm not sure if it's worth it.": "pt-b-220-ex2",
    "Could you give me a receipt for insurance?": "pt-t-235-ex1",
    "Could you give me a sick note?": "pt-t-235-ex2",
    "I'm sorry about that.": "pt-p-214-ex1",
    "I'm sorry about the misunderstanding.": "pt-p-214-ex2",
    "Can you pass the salt?": "pt-b-221-ex1",
    "Can you send the file?": "pt-b-221-ex2",
    "Should I come back tomorrow?": "pt-t-236-ex1",
    "Should I come back if it gets worse?": "pt-t-236-ex2",
    "That wasn't my intention.": "pt-p-215-ex1",
    "That wasn't my meaning.": "pt-p-215-ex2",
    "Could I borrow this?": "pt-b-222-ex1",
    "Could I ask a question?": "pt-b-222-ex2",
    "How much is the visit without insurance?": "pt-t-237-ex1",
    "How much is the medicine without insurance?": "pt-t-237-ex2",
    "Let me make this right.": "pt-p-216-ex1",
    "Let me put this right.": "pt-p-216-ex2",
    "May I come in?": "pt-b-223-ex1",
    "May I use your phone?": "pt-b-223-ex2",
    "Is this medicine safe for me?": "pt-t-239-ex1",
    "Is this cream safe for me?": "pt-t-239-ex2",
    "I'd appreciate it if this could be resolved soon.": "pt-p-217-ex1",
    "I'd appreciate it if this could be sorted out soon.": "pt-p-217-ex2",
    "You should rest.": "pt-b-224-ex1",
    "You should try it.": "pt-b-224-ex2",
    "Where is the emergency room here?": "pt-t-241-ex1",
    "Where is the pharmacy counter here?": "pt-t-241-ex2",
    "Just following up on my complaint.": "pt-p-218-ex1",
    "Just following up on my request.": "pt-p-218-ex2",
    "You shouldn't skip breakfast.": "pt-b-225-ex1",
    "You shouldn't worry.": "pt-b-225-ex2",
    "I'm dizzy and nauseous.": "pt-t-242-ex1",
    "I'm cold and shivering.": "pt-t-242-ex2",
    "To make up for the delay, we'd like to offer a discount.": "pt-p-219-ex1",
    "To make up for the trouble, here's a free upgrade.": "pt-p-219-ex2",
    "We should leave early.": "pt-b-226-ex1",
    "We should book now.": "pt-b-226-ex2",
    "Will I have to stay in bed?": "pt-t-243-ex1",
    "Will I have to finish the whole course?": "pt-t-243-ex2",
    "I'm sorry to bother you.": "pt-p-220-ex1",
    "I'm sorry to keep you waiting.": "pt-p-220-ex2",
    "You must see this.": "pt-b-227-ex1",
    "You must try it.": "pt-b-227-ex2",
    "Thank you for helping me.": "pt-t-244-ex1",
    "Thank you for seeing me.": "pt-t-244-ex2",
    "Hello, this is Jin from MalPop speaking.": "pt-p-221-ex1",
    "Hello, this is Alex speaking.": "pt-p-221-ex2",
    "You mustn't touch that.": "pt-b-228-ex1",
    "You mustn't forget it.": "pt-b-228-ex2",
    "Where's the nearest ATM?": "pt-t-246-ex1",
    "Where's the nearest currency exchange?": "pt-t-246-ex2",
    "May I speak to Mr. Lee?": "pt-p-222-ex1",
    "May I speak to the person in charge?": "pt-p-222-ex2",
    "I've got to run now.": "pt-b-229-ex1",
    "I've got to study for a test.": "pt-b-229-ex2",
    "Is there an ATM around here?": "pt-t-247-ex1",
    "Is there a bank around here?": "pt-t-247-ex2",
    "Is this a good time to talk?": "pt-p-223-ex1",
    "Is this a good time to call?": "pt-p-223-ex2",
    "I don't have to work today.": "pt-b-230-ex1",
    "I don't have to worry.": "pt-b-230-ex2",
    "Could you call the bank for me?": "pt-t-248-ex1",
    "Could you call my hotel for me?": "pt-t-248-ex2",
    "Sorry, I think we have a bad connection.": "pt-p-224-ex1",
    "Sorry, I think we have a noisy line.": "pt-p-224-ex2",
    "Do I have to pay here?": "pt-b-231-ex1",
    "Do I have to bring my ID?": "pt-b-231-ex2",
    "I think I lost my wallet.": "pt-t-249-ex1",
    "I think I lost my passport.": "pt-t-249-ex2",
    "Could you speak up a little?": "pt-p-225-ex1",
    "Could you speak up, please?": "pt-p-225-ex2",
    "I can drive a truck.": "pt-b-232-ex1",
    "I can fix it.": "pt-b-232-ex2",
    "Someone stole my backpack.": "pt-t-250-ex1",
    "Someone stole my camera.": "pt-t-250-ex2",
    "Could you hold on for a moment?": "pt-p-226-ex1",
    "Could you hold on a second?": "pt-p-226-ex2",
    "I can't come tonight.": "pt-b-233-ex1",
    "I can't make it on Friday.": "pt-b-233-ex2",
    "Could I get a copy of the police report?": "pt-t-251-ex1",
    "Could I get a copy of the receipt?": "pt-t-251-ex2",
    "I'm calling regarding the order I placed.": "pt-p-227-ex1",
    "I'm calling regarding your email.": "pt-p-227-ex2",
    "Can I sit here for a minute?": "pt-b-234-ex1",
    "Can I taste this?": "pt-b-234-ex2",
    "My card doesn't work.": "pt-t-252-ex1",
    "My phone doesn't work.": "pt-t-252-ex2",
    "Could I leave a message?": "pt-p-228-ex1",
    "Could I leave my number?": "pt-p-228-ex2",
    "Can I help you with that?": "pt-b-235-ex1",
    "Can I help you find something?": "pt-b-235-ex2",
    "Our neighbors are very loud.": "sv-camp-48",
    "Thank you — can we keep the pitch map?": "sv-camp-49",
    "What is the latest checkout time?": "sv-camp-50",
    "Is there a doctor or clinic nearby?": "sv-camp-51",
    "Could I have a deep tissue massage?": "sv-spa-06",
    "I have a shoulder pain — can you help?": "sv-spa-07",
    "Please use lighter pressure.": "sv-spa-08",
    "A little firmer, please.": "sv-spa-09",
    "That spot is a little sore.": "sv-spa-10",
    "Do you have a private room?": "sv-spa-11",
    "Where should I change my clothes?": "sv-spa-12",
    "Do I need to shower before the massage?": "sv-spa-13",
    "Is it okay to keep my underwear on?": "sv-spa-14",
    "Could I get a robe and slippers?": "sv-spa-15",
    "Is oil okay for my skin?": "sv-spa-16",
    "I have sensitive skin.": "sv-spa-17",
    "How long is the session including rest?": "sv-spa-18",
    "Do you offer a couples massage room?": "sv-spa-19",
    "Can two of us book at the same time?": "sv-spa-20",
    "Is the sauna included in the price?": "sv-spa-21",
    "What time is the last booking?": "sv-spa-22",
    "How long should I wait for the sauna?": "sv-spa-23",
    "Is the hot tub open today?": "sv-spa-24",
    "Do I need to book the jacuzzi ahead?": "sv-spa-25",
    "Where can I put my valuables?": "sv-spa-26",
    "Is there a locker with a key?": "sv-spa-27",
    "What method of payment do you take?": "sv-spa-28",
    "Should I tip the therapist?": "sv-spa-29",
    "Could I have some water, please?": "sv-spa-30",
    "Do you have herbal tea?": "sv-spa-31",
    "I'd like a facial next time.": "sv-spa-32",
    "Is this mask good for oily skin?": "sv-spa-33",
    "Do you do waxing and nail care?": "sv-spa-34",
    "Can you trim my eyebrows?": "sv-spa-35",
    "I'd like a foot massage after walking.": "sv-spa-36",
    "My feet are very tired from the trip.": "sv-spa-37",
    "Is the steam room open now?": "sv-spa-38",
    "How hot is the sauna?": "sv-spa-39",
    "I feel dizzy — can I step out?": "sv-spa-40",
    "Is there a shower after the sauna?": "sv-spa-41",
    "Could I get a receipt for the massage?": "sv-spa-42",
    "Can I pay with a foreign card?": "sv-spa-43",
    "Is there a package deal with sauna?": "sv-spa-44",
    "Do I need an appointment on Sunday?": "sv-spa-45",
    "Can I book for tomorrow morning?": "sv-spa-46",
    "Where is the towel bin?": "sv-spa-47",
    "Could you call me a taxi after this?": "sv-spa-48",
    "What is your cancellation policy?": "sv-spa-49",
    "That was wonderful — thank you.": "sv-spa-50",
    "Do you have a loyalty card here?": "sv-spa-51",
    "Where is seat F12?": "sv-cinema-06",
    "Are the middle seats taken?": "sv-cinema-07",
    "Is the theater busy tonight?": "sv-cinema-08",
    "How much is a student ticket?": "sv-cinema-09",
    "Do you have a family ticket?": "sv-cinema-10",
    "Is there a discount for seniors?": "sv-cinema-11",
    "Can we get a refund if the film is cancelled?": "sv-cinema-12",
    "Is the film dubbed or subtitled?": "sv-cinema-13",
    "How long is the film?": "sv-cinema-14",
    "Is there an intermission?": "sv-cinema-15",
    "Is the film okay for children?": "sv-cinema-16",
    "What is the age rating for this film?": "sv-cinema-17",
    "Can we bring snacks from outside?": "sv-cinema-18",
    "Could I get one popcorn and a soda?": "sv-cinema-19",
    "What size is the large popcorn?": "sv-cinema-20",
    "Is the popcorn fresh?": "sv-cinema-21",
    "Could we get two medium drinks?": "sv-cinema-22",
    "I'd like one hot dog, please.": "sv-cinema-23",
    "Do you accept cards at the snack bar?": "sv-cinema-24",
    "Where do I pick up my online tickets?": "sv-cinema-25",
    "My QR code won't scan.": "sv-cinema-26",
    "Are these seats for the evening show?": "sv-cinema-27",
    "Could we sit further back?": "sv-cinema-28",
    "Can you turn on the subtitles?": "sv-cinema-29",
    "The sound is too loud.": "sv-cinema-30",
    "Could you turn the lights down?": "sv-cinema-31",
    "Someone is talking during the film.": "sv-cinema-32",
    "Excuse me, you're in my seat.": "sv-cinema-33",
    "The screen is out of focus.": "sv-cinema-34",
    "Where are the restrooms in this cinema?": "sv-cinema-35",
    "Is there a coat check here?": "sv-cinema-36",
    "Is the theater wheelchair accessible?": "sv-cinema-37",
    "Is there a lift to the balcony?": "sv-cinema-38",
    "Where is the exit after the show?": "sv-cinema-39",
    "Is there a nice café nearby?": "sv-cinema-40",
    "Could you take a photo of us in front?": "sv-cinema-41",
    "Is there a movie poster for sale?": "sv-cinema-42",
    "Do you do late-night screenings?": "sv-cinema-43",
    "Can I buy a gift card here?": "sv-cinema-44",
    "How early should we arrive?": "sv-cinema-45",
    "Do we need to print the ticket?": "sv-cinema-46",
    "Can we bring in a water bottle?": "sv-cinema-47",
    "The line is very long — is there another desk?": "sv-cinema-48",
    "Is there a student discount on weekdays?": "sv-cinema-49",
    "Could I have a receipt, please?": "sv-cinema-50",
    "That was a great film!": "sv-cinema-51",
    "Do you have express mail?": "sv-post-06",
    "I need a box for this, please.": "sv-post-07",
    "Could you pack this for me safely?": "sv-post-08",
    "Is this box okay to send?": "sv-post-09",
    "Could you weigh this parcel, please?": "sv-post-10",
    "Is there a weight limit for this box?": "sv-post-11",
    "I'd like to send a letter to Japan.": "sv-post-12",
    "How much is a stamp for a postcard?": "sv-post-13",
    "Do you sell postcard stamps?": "sv-post-14",
    "Where can I drop off this letter?": "sv-post-15",
    "I'd like registered mail, please.": "sv-post-16",
    "Does this come with tracking?": "sv-post-17",
    "Could I get a tracking number, please?": "sv-post-18",
    "What is the customs form for?": "sv-post-19",
    "Could you help me fill out the customs form?": "sv-post-20",
    "It is a gift for my family.": "sv-post-21",
    "It is a sample, not for sale.": "sv-post-22",
    "I need it to arrive by Friday.": "sv-post-23",
    "Is insurance available for parcels?": "sv-post-24",
    "How much is insurance for a hundred dollars?": "sv-post-25",
    "What happens if the parcel is lost?": "sv-post-26",
    "The parcel has not arrived yet.": "sv-post-27",
    "Can I check the tracking for you?": "sv-post-28",
    "I'd like to return this parcel to the sender.": "sv-post-29",
    "What is the cost to send this back?": "sv-post-30",
    "Could you hold the parcel for me?": "sv-post-31",
    "I got a notice to collect a parcel.": "sv-post-32",
    "Could I pick it up today?": "sv-post-33",
    "What ID do I need to collect it?": "sv-post-34",
    "I'd like to buy a stamp book.": "sv-post-35",
    "Do you sell envelopes here?": "sv-post-36",
    "Couple of stamps, please.": "sv-post-37",
    "Can I send this as a document?": "sv-post-38",
    "Is this address correct for a parcel?": "sv-post-39",
    "Where is the mailbox on the street?": "sv-post-40",
    "Can I use a stamp machine here?": "sv-post-41",
    "The machine is out of stamps.": "sv-post-42",
    "What is the cheapest way to send clothes?": "sv-post-43",
    "Could you write the address for me?": "sv-post-44",
    "I'd like a receipt for this postage.": "sv-post-45",
    "How do I send cash safely?": "sv-post-46",
    "Do you accept cards at the counter?": "sv-post-47",
    "Is there a poste restante service?": "sv-post-48",
    "Can I have my parcel delivered to the hotel?": "sv-post-49",
    "Thank you — is that all?": "sv-post-50",
    "I'd like to close my post box today.": "sv-post-51",
    "I'd like it shorter at the back.": "sv-salon-06",
    "Please keep the length in front.": "sv-salon-07",
    "Do you have photos of styles?": "sv-salon-08",
    "Can I get a shampoo and cut?": "sv-salon-09",
    "I want my hair dyed brown.": "sv-salon-10",
    "Will the color damage my hair?": "sv-salon-11",
    "How long will the color take?": "sv-salon-12",
    "Can I make an appointment for Saturday?": "sv-salon-13",
    "How much is a cut and blow-dry?": "sv-salon-14",
    "Do you have a student discount?": "sv-salon-15",
    "I'd like a shave and a beard trim.": "sv-salon-16",
    "Could you trim my beard shorter?": "sv-salon-17",
    "Just the sides, keep the top.": "sv-salon-18",
    "Can you fade the sides a little?": "sv-salon-19",
    "Please thin it out a bit.": "sv-salon-20",
    "Is my hair too dry?": "sv-salon-21",
    "My scalp is a bit itchy.": "sv-salon-22",
    "Can you straighten my hair?": "sv-salon-23",
    "I'd like a perm, please.": "sv-salon-24",
    "How long does a perm last?": "sv-salon-25",
    "Could you curl the ends a little?": "sv-salon-26",
    "Do you do bridal hair styling?": "sv-salon-27",
    "Can you do my hair for a wedding?": "sv-salon-28",
    "Do I need to pay extra for a wash?": "sv-salon-29",
    "Should I wash my hair before I come?": "sv-salon-30",
    "Can I book a color and cut together?": "sv-salon-31",
    "I'm allergic to strong products.": "sv-salon-32",
    "Do you have a gentle shampoo?": "sv-salon-33",
    "Can I pay by card at the salon?": "sv-salon-34",
    "Could I have a receipt for my visit?": "sv-salon-35",
    "Is there a place to hang my coat?": "sv-salon-36",
    "Where is the restroom, please?": "sv-salon-37",
    "How soon can I get an appointment?": "sv-salon-38",
    "Do you take walk-ins today?": "sv-salon-39",
    "Could I book for tomorrow afternoon?": "sv-salon-40",
    "Can I see the color book, please?": "sv-salon-41",
    "Is this color natural looking?": "sv-salon-42",
    "Will it last until I go home?": "sv-salon-43",
    "Can I get a deep conditioning treatment?": "sv-salon-44",
    "How should I dry my hair at home?": "sv-salon-45",
    "What product do you recommend?": "sv-salon-46",
    "Could I have the nail polish color lighter?": "sv-salon-47",
    "My hair is too short on this side.": "sv-salon-48",
    "Could we check the back in the mirror?": "sv-salon-49",
    "That looks great — thank you!": "sv-salon-50",
    "Do you have a loyalty card?": "sv-salon-51",
    "How do I use this washing machine?": "sv-laundry-06",
    "Which setting should I choose?": "sv-laundry-07",
    "Is this a cold water wash?": "sv-laundry-08",
    "Can I wash whites and colors together?": "sv-laundry-09",
    "Do you have detergent for sale?": "sv-laundry-10",
    "How much detergent should I use?": "sv-laundry-11",
    "Is there fabric softener in the machine?": "sv-laundry-12",
    "I have a stain on this shirt.": "sv-laundry-13",
    "Can this stain come out?": "sv-laundry-14",
    "Do you do dry cleaning here?": "sv-laundry-15",
    "How much is dry cleaning for a suit?": "sv-laundry-16",
    "When will it be ready?": "sv-laundry-17",
    "Can you rush this order?": "sv-laundry-18",
    "I need this back by tomorrow.": "sv-laundry-19",
    "This is a silk blouse — can it be washed?": "sv-laundry-20",
    "Please use gentle soap for this.": "sv-laundry-21",
    "Can you iron this shirt for me?": "sv-laundry-22",
    "How much is ironing per shirt?": "sv-laundry-23",
    "Do you fold the clothes after drying?": "sv-laundry-24",
    "Can I leave my laundry here for pickup?": "sv-laundry-25",
    "Do you have a delivery service?": "sv-laundry-26",
    "I'd like to pick up my laundry.": "sv-laundry-27",
    "Here is my laundry ticket.": "sv-laundry-28",
    "I think this is not my shirt.": "sv-laundry-29",
    "The color ran onto my white towel.": "sv-laundry-30",
    "There is a small hole in this shirt.": "sv-laundry-31",
    "My clothes smell of smoke.": "sv-laundry-32",
    "Is the dryer hot?": "sv-laundry-33",
    "How long does the drying take?": "sv-laundry-34",
    "Can I dry my sneakers here?": "sv-laundry-35",
    "Where do I put the empty basket?": "sv-laundry-36",
    "Is there a place to fold clothes?": "sv-laundry-37",
    "This machine took my coin.": "sv-laundry-38",
    "The machine is stuck on the spin cycle.": "sv-laundry-39",
    "Do you have a number to call for repairs?": "sv-laundry-40",
    "What time does the laundromat close?": "sv-laundry-41",
    "Are you open on Sundays?": "sv-laundry-42",
    "Is there Wi-Fi here?": "sv-laundry-43",
    "Is there a restroom in the laundromat?": "sv-laundry-44",
    "Can I wait here for my laundry?": "sv-laundry-45",
    "Could you check my order number?": "sv-laundry-46",
    "I'd like a receipt, please.": "sv-laundry-47",
    "Can I pay by card at the machines?": "sv-laundry-48",
    "Is there a discount for a big load?": "sv-laundry-49",
    "Is my laundry done yet?": "sv-laundry-50",
    "Thank you — everything smells clean!": "sv-laundry-51",
    "Does this plan work in other cities?": "sv-sim-06",
    "Can I keep my phone number?": "sv-sim-07",
    "Is the SIM for a phone or a router?": "sv-sim-08",
    "How much is a pocket Wi-Fi rental?": "sv-sim-09",
    "Do I need my passport to buy a SIM?": "sv-sim-10",
    "Do you take a photo for the SIM?": "sv-sim-11",
    "How do I activate this SIM?": "sv-sim-12",
    "Can you insert the SIM for me?": "sv-sim-13",
    "What is the APN setting?": "sv-sim-14",
    "How do I check my data balance?": "sv-sim-15",
    "How do I top up my phone?": "sv-sim-16",
    "I'd like to top up ten dollars.": "sv-sim-17",
    "Can I top up online?": "sv-sim-18",
    "My data ran out already.": "sv-sim-19",
    "Is there unlimited data on this plan?": "sv-sim-20",
    "How fast is the data network here?": "sv-sim-21",
    "Is there Wi-Fi at the station?": "sv-sim-22",
    "How do I connect to the hotel Wi-Fi?": "sv-sim-23",
    "What is the Wi-Fi password for this room?": "sv-sim-24",
    "Does the Wi-Fi reach the room?": "sv-sim-25",
    "My roaming is very expensive.": "sv-sim-26",
    "Can I use my home SIM in this country?": "sv-sim-27",
    "Is eSIM available here?": "sv-sim-28",
    "Can you set up an eSIM for me?": "sv-sim-29",
    "The QR code for the eSIM won't work.": "sv-sim-30",
    "My phone shows no signal.": "sv-sim-31",
    "I can't make calls but data works.": "sv-sim-32",
    "Can I call home at a low rate?": "sv-sim-33",
    "Is there a contract I must sign?": "sv-sim-34",
    "Can I cancel the plan anytime?": "sv-sim-35",
    "How long does the plan last?": "sv-sim-36",
    "What happens after the plan expires?": "sv-sim-37",
    "Can I get a refund if the SIM fails?": "sv-sim-38",
    "Could you write the plan details down?": "sv-sim-39",
    "Do I need to keep the SIM card holder?": "sv-sim-40",
    "Where is the nearest phone shop?": "sv-sim-41",
    "Do you sell phone chargers?": "sv-sim-42",
    "My phone battery is low.": "sv-sim-43",
    "Can I charge my phone here?": "sv-sim-44",
    "Do you have a data plan for two phones?": "sv-sim-45",
    "Is the internet fast enough for video calls?": "sv-sim-46",
    "Can I use this SIM in my tablet?": "sv-sim-47",
    "Which SIM size do I need for this phone?": "sv-sim-48",
    "How do I return the pocket Wi-Fi?": "sv-sim-49",
    "Could you test the speed for me?": "sv-sim-50",
    "Thanks — everything works now!": "sv-sim-51",
    "What is the minimum order?": "sv-delivery-06",
    "Can I pay by card on delivery?": "sv-delivery-07",
    "Can I pay online?": "sv-delivery-08",
    "Do you take cash?": "sv-delivery-09",
    "Please leave it at the door.": "sv-delivery-10",
    "Please ring the doorbell twice.": "sv-delivery-11",
    "Please call me when you arrive.": "sv-delivery-12",
    "The gate code is 1234.": "sv-delivery-13",
    "I'm in room 502.": "sv-delivery-14",
    "Can you meet me in the lobby?": "sv-delivery-15",
    "I didn't get a confirmation yet.": "sv-delivery-16",
    "My order is late.": "sv-delivery-17",
    "How much longer will it take?": "sv-delivery-18",
    "Can I cancel my order?": "sv-delivery-19",
    "I ordered the wrong item.": "sv-delivery-20",
    "My order is missing a drink.": "sv-delivery-21",
    "This is not what I ordered.": "sv-delivery-22",
    "The soup spilled in the bag.": "sv-delivery-23",
    "Can I get a refund for this?": "sv-delivery-24",
    "The food arrived cold.": "sv-delivery-25",
    "Please change the delivery address.": "sv-delivery-26",
    "Can I change my order?": "sv-delivery-27",
    "Do you have any vegetarian dishes?": "sv-delivery-28",
    "Is this noodle dish very spicy?": "sv-delivery-29",
    "Can you make it less spicy?": "sv-delivery-30",
    "No onions in my noodles, please.": "sv-delivery-31",
    "Could you add extra napkins?": "sv-delivery-32",
    "Could you add an extra portion of rice?": "sv-delivery-33",
    "Do you have kid meals?": "sv-delivery-34",
    "I'd like to pick up my order.": "sv-delivery-35",
    "What time will my pickup be ready?": "sv-delivery-36",
    "Can I eat here?": "sv-delivery-37",
    "Where is the pickup counter?": "sv-delivery-38",
    "Here is my order number.": "sv-delivery-39",
    "Could I get a receipt with my order?": "sv-delivery-40",
    "Can I tip the driver in the app?": "sv-delivery-41",
    "Is there a tip for the shop?": "sv-delivery-42",
    "Is the driver nearby?": "sv-delivery-43",
    "The driver called about the address.": "sv-delivery-44",
    "I didn't hear the knock.": "sv-delivery-45",
    "What is the name of the restaurant?": "sv-delivery-46",
    "Can I order for tomorrow lunch?": "sv-delivery-47",
    "How do I contact the driver?": "sv-delivery-48",
    "Please bring change for twenty.": "sv-delivery-49",
    "Thank you — enjoy your meal!": "sv-delivery-50",
    "Can I rate my delivery?": "sv-delivery-51",
    "Is there a family room?": "sv-family-06",
    "Do you have a high chair?": "sv-family-07",
    "Can I get a kid's menu?": "sv-family-08",
    "Is this dish okay for children?": "sv-family-09",
    "Could we get a table near the window?": "sv-family-10",
    "Can we get two kids' meals?": "sv-family-11",
    "Do you have a baby changing room?": "sv-family-12",
    "Where can I warm up a bottle?": "sv-family-13",
    "Is there a playground here?": "sv-family-14",
    "What time does the kids' show start?": "sv-family-15",
    "Is there a family discount for the tour?": "sv-family-16",
    "Can we join the tour with a baby?": "sv-family-17",
    "Is the boat ride safe for kids?": "sv-family-18",
    "Can my child sit on my lap?": "sv-family-19",
    "Do we need a car seat for the taxi?": "sv-family-20",
    "Is the pool shallow enough for kids?": "sv-family-21",
    "Does the hotel have a kids' club?": "sv-family-22",
    "Is there a lifeguard at the pool?": "sv-family-23",
    "Where are the family restrooms?": "sv-family-24",
    "Can I store the stroller at the desk?": "sv-family-25",
    "Is the museum good for young kids?": "sv-family-26",
    "Are there activities for kids here?": "sv-family-27",
    "Is there a quiet room for nursing?": "sv-family-28",
    "Can we take a family photo here?": "sv-family-29",
    "Do you have a family package?": "sv-family-30",
    "Is there an entrance without steps?": "sv-family-31",
    "Can we bring snacks for the kids?": "sv-family-32",
    "Is there a microwave for bottles?": "sv-family-33",
    "What time do kids need to leave?": "sv-family-34",
    "Is the water slide open today?": "sv-family-35",
    "Can my child ride alone?": "sv-family-36",
    "Is there a lost child meeting point?": "sv-family-37",
    "What should we do if we get separated?": "sv-family-38",
    "Could you keep my ticket while I run?": "sv-family-39",
    "Is there a family photo discount?": "sv-family-40",
    "Can I get a refund for the child ticket?": "sv-family-41",
    "Is the train ride long for a toddler?": "sv-family-42",
    "Do you have earplugs for children?": "sv-family-43",
    "Is there a children's first aid kit?": "sv-family-44",
    "My child needs the restroom urgently.": "sv-family-45",
    "Can you help me find my child?": "sv-family-46",
    "Is there a place to rest for parents?": "sv-family-47",
    "Can we order half a portion?": "sv-family-48",
    "Do you have a family bathroom?": "sv-family-49",
    "Thank you — the kids loved it!": "sv-family-50",
    "Is the exit near the family area?": "sv-family-51",
    "Do you have a pet bed?": "sv-pet-06",
    "Where can I walk my dog?": "sv-pet-07",
    "Is there a dog park nearby?": "sv-pet-08",
    "Can my cat stay in the room?": "sv-pet-09",
    "Do you allow large dogs?": "sv-pet-10",
    "Do we need a pet passport?": "sv-pet-11",
    "Is there a pet shop near here?": "sv-pet-12",
    "Where is the nearest vet?": "sv-pet-13",
    "My dog is not feeling well.": "sv-pet-14",
    "Can I bring my pet to the restaurant?": "sv-pet-15",
    "Is there a pet relief area?": "sv-pet-16",
    "Should my dog wear a leash?": "sv-pet-17",
    "Can my dog swim here?": "sv-pet-18",
    "Is the beach pet friendly in summer?": "sv-pet-19",
    "Can I leave my pet in the room alone?": "sv-pet-20",
    "Is there a pet sitter nearby?": "sv-pet-21",
    "How much is dog day care?": "sv-pet-22",
    "Does the train allow pets?": "sv-pet-23",
    "Can I take my cat on the bus?": "sv-pet-24",
    "Is there a pet carrier for rent?": "sv-pet-25",
    "Where can I wash my dog?": "sv-pet-26",
    "Is there a garden for the dog?": "sv-pet-27",
    "My dog needs water.": "sv-pet-28",
    "Do you sell dog food?": "sv-pet-29",
    "Is the park okay off-leash?": "sv-pet-30",
    "What time is the park quiet?": "sv-pet-31",
    "Can we tie the dog outside the shop?": "sv-pet-32",
    "Is there shade for the dog?": "sv-pet-33",
    "Can my dog ride the boat?": "sv-pet-34",
    "Are pets allowed on the tour?": "sv-pet-35",
    "Do you have a pet-friendly room?": "sv-pet-36",
    "Can we leave the dog at the desk?": "sv-pet-37",
    "Is the carpet safe for a puppy?": "sv-pet-38",
    "Where can I dispose of pet waste?": "sv-pet-39",
    "Do you charge for pet cleaning?": "sv-pet-40",
    "Is the hotel close to a park?": "sv-pet-41",
    "Can my dog sit at the outdoor table?": "sv-pet-42",
    "Is there a pet water fountain?": "sv-pet-43",
    "Does the taxi take pets?": "sv-pet-44",
    "Is there a pet lock on the door?": "sv-pet-45",
    "Where do I report a lost pet?": "sv-pet-46",
    "Is there an emergency vet open now?": "sv-pet-47",
    "Can we bring the dog to the pool?": "sv-pet-48",
    "My dog is barking in the room.": "sv-pet-49",
    "Thank you — the dog loved it here!": "sv-pet-50",
    "Can I book a pet-friendly room again?": "sv-pet-51",
    "Do I need a level test?": "sv-school-06",
    "How long is the level test?": "sv-school-07",
    "Can I try one trial lesson first?": "sv-school-08",
    "When does the next term start?": "sv-school-09",
    "How many students are in a class?": "sv-school-10",
    "Who is the teacher?": "sv-school-11",
    "Is the class in English only?": "sv-school-12",
    "What time are the classes?": "sv-school-13",
    "Can I choose a morning class?": "sv-school-14",
    "Can I change my class time?": "sv-school-15",
    "Is attendance required?": "sv-school-16",
    "What happens if I miss a class?": "sv-school-17",
    "Can I get a certificate at the end?": "sv-school-18",
    "Do you help with a student visa?": "sv-school-19",
    "Do you provide accommodation?": "sv-school-20",
    "Can I pay in installments?": "sv-school-21",
    "Is there a registration fee?": "sv-school-22",
    "Do you have a digital library?": "sv-school-23",
    "Can I borrow books from the library?": "sv-school-24",
    "Is there Wi-Fi for students?": "sv-school-25",
    "Where is the classroom?": "sv-school-26",
    "Is the school near the station?": "sv-school-27",
    "What should I bring on the first day?": "sv-school-28",
    "Do I need to buy a textbook?": "sv-school-29",
    "Can I pause my course?": "sv-school-30",
    "Can I get a refund if I cancel?": "sv-school-31",
    "Is there homework every day?": "sv-school-32",
    "How much homework should I expect?": "sv-school-33",
    "Can I practice speaking outside class?": "sv-school-34",
    "Do you have a conversation club?": "sv-school-35",
    "Are there after-school activities?": "sv-school-36",
    "Is there a test at the end?": "sv-school-37",
    "What if I fail the test?": "sv-school-38",
    "Can I switch to another level?": "sv-school-39",
    "Do you offer private lessons?": "sv-school-40",
    "Can I join a class to try it?": "sv-school-41",
    "Is there a student card?": "sv-school-42",
    "What are the school hours?": "sv-school-43",
    "Is lunch available at school?": "sv-school-44",
    "Can my parents visit the class?": "sv-school-45",
    "Where do I check my grades?": "sv-school-46",
    "Is there a graduation ceremony?": "sv-school-47",
    "Can I take a break next week?": "sv-school-48",
    "What is the school's contact number?": "sv-school-49",
    "Thank you — I learned a lot today!": "sv-school-50",
    "I'd like to continue next term.": "sv-school-51",
    "Where is the nearest supermarket?": "sv-neighbor-06",
    "What day is the rubbish collection?": "sv-neighbor-07",
    "Which bin is for recycling?": "sv-neighbor-08",
    "Is there a good bakery around here?": "sv-neighbor-09",
    "Do you know a good local café?": "sv-neighbor-10",
    "Where can I park my car?": "sv-neighbor-11",
    "Do I need a permit to park on this street?": "sv-neighbor-12",
    "Is there a neighborhood group chat?": "sv-neighbor-13",
    "Can I ask you for a small favor?": "sv-neighbor-14",
    "Could you help me carry this box?": "sv-neighbor-15",
    "Can I borrow a ladder for an hour?": "sv-neighbor-16",
    "Could I borrow some sugar?": "sv-neighbor-17",
    "Do you know a good plumber?": "sv-neighbor-18",
    "Do you know a good electrician?": "sv-neighbor-19",
    "Is there a key shop nearby?": "sv-neighbor-20",
    "The lift is broken again.": "sv-neighbor-21",
    "Is the water off today?": "sv-neighbor-22",
    "My package was left at your door.": "sv-neighbor-23",
    "Can I have my parcel delivered to you?": "sv-neighbor-24",
    "Does the building have a Facebook group?": "sv-neighbor-25",
    "Is there a quiet hour rule at night?": "sv-neighbor-26",
    "Is the neighborhood safe at night?": "sv-neighbor-27",
    "Where can I find a pharmacy nearby?": "sv-neighbor-28",
    "Do you know a good school nearby?": "sv-neighbor-29",
    "Where is the nearest bus stop?": "sv-neighbor-30",
    "Is there a market on weekends?": "sv-neighbor-31",
    "Could you recommend a good restaurant?": "sv-neighbor-32",
    "Are there any community events?": "sv-neighbor-33",
    "Is there a gym near here?": "sv-neighbor-34",
    "Do you know a good dog walker?": "sv-neighbor-35",
    "Where can I recycle glass bottles?": "sv-neighbor-36",
    "Is there a community garden here?": "sv-neighbor-37",
    "Do you have a spare key for the gate?": "sv-neighbor-38",
    "Could you sign for my package?": "sv-neighbor-39",
    "Thank you so much for your help.": "sv-neighbor-40",
    "Let me know if you need anything.": "sv-neighbor-41",
    "I hope to visit Kyoto one day.": "pt-b-236-ex1",
    "I hope to run a marathon one day.": "pt-b-236-ex2",
    "Is there a withdrawal fee?": "pt-t-253-ex1",
    "Is there a transaction fee?": "pt-t-253-ex2",
    "Could you call me back in an hour?": "pt-p-229-ex1",
    "Could you call me back tomorrow morning?": "pt-p-229-ex2",
    "I'd rather stay in.": "pt-b-237-ex1",
    "I'd rather walk.": "pt-b-237-ex2",
    "Could you walk me to the police station?": "pt-t-254-ex1",
    "Could you take me to the embassy?": "pt-t-254-ex2",
    "I'll transfer you to my colleague.": "pt-p-230-ex1",
    "I'll transfer you to the right team.": "pt-p-230-ex2",
    "Would you rather watch or go out?": "pt-b-238-ex1",
    "Would you rather have tea or coffee?": "pt-b-238-ex2",
    "Where can I report my lost passport?": "pt-t-255-ex1",
    "Where can I collect my package?": "pt-t-255-ex2",
    "Let me put you on hold.": "pt-p-231-ex1",
    "Let me put you on speaker.": "pt-p-231-ex2",
    "Would you like some tea?": "pt-b-239-ex1",
    "Would you like a seat?": "pt-b-239-ex2",
    "Can I call from here?": "pt-t-256-ex1",
    "Can I withdraw cash from here?": "pt-t-256-ex2",
    "Can you see my screen?": "pt-p-232-ex1",
    "Can you see my slides?": "pt-p-232-ex2",
    "Could you open the window?": "pt-b-240-ex1",
    "Could you repeat that?": "pt-b-240-ex2",
    "My bag was stolen.": "pt-t-257-ex1",
    "My wallet was left on the bus.": "pt-t-257-ex2",
    "You're on mute now.": "pt-p-233-ex1",
    "You're on speaker now.": "pt-p-233-ex2",
    "I could help you tomorrow.": "pt-b-241-ex1",
    "I could drive you after work.": "pt-b-241-ex2",
    "Is there a number I can call?": "pt-t-258-ex1",
    "Is there anyone I can call?": "pt-t-258-ex2",
    "Sorry, I was muted.": "pt-p-234-ex1",
    "Sorry, I was on mute.": "pt-p-234-ex2",
    "It might rain later.": "pt-b-242-ex1",
    "It might take time until next week.": "pt-b-242-ex2",
    "Could you explain it in English?": "pt-t-259-ex1",
    "Could you write it down in English?": "pt-t-259-ex2",
    "Could you fill me in on the project?": "pt-p-235-ex1",
    "Could you update me on what I missed?": "pt-p-235-ex2",
    "Maybe we can meet.": "pt-b-243-ex1",
    "Maybe we can try that.": "pt-b-243-ex2",
    "I don't understand this form.": "pt-t-260-ex1",
    "I don't understand the fee.": "pt-t-260-ex2",
    "I'll let you go now.": "pt-p-236-ex1",
    "I'll let you go to your meeting.": "pt-p-236-ex2",
    "I should go to bed.": "pt-b-244-ex1",
    "I should call my mom.": "pt-b-244-ex2",
    "Where do I send the form for the insurance claim?": "pt-t-261-ex1",
    "Where do I get the report for the insurance claim?": "pt-t-261-ex2",
    "Thanks for your time today.": "pt-p-237-ex1",
    "Thanks for your time on the call.": "pt-p-237-ex2",
    "You'd better hurry.": "pt-b-245-ex1",
    "You'd better take an umbrella.": "pt-b-245-ex2",
    "Can I get that in writing?": "pt-t-262-ex1",
    "Can I get the details in writing?": "pt-t-262-ex2",
    "Could we continue this by email?": "pt-p-238-ex1",
    "Could we discuss this by email?": "pt-p-238-ex2",
    "I used to be able to run fast.": "pt-b-246-ex1",
    "I used to be able to speak French.": "pt-b-246-ex2",
    "That's more expensive than I expected.": "pt-t-263-ex1",
    "That's quieter than I expected.": "pt-t-263-ex2",
    "The line is breaking up.": "pt-p-239-ex1",
    "The line is really bad.": "pt-p-239-ex2",
    "Can you tell me where it is?": "pt-b-247-ex1",
    "Can you tell me how much it costs?": "pt-b-247-ex2",
    "Could you translate this menu for me?": "pt-t-264-ex1",
    "Could you check this for me?": "pt-t-264-ex2",
    "I'll send you the summary right after the call.": "pt-p-240-ex1",
    "I'll send you the files right after the call.": "pt-p-240-ex2",
    "Is it all right if I sit here?": "pt-b-248-ex1",
    "Is it all right if I open the window?": "pt-b-248-ex2",
    "Is this your first time visiting?": "pt-t-265-ex1",
    "Is this your first time in the city?": "pt-t-265-ex2",
    "I'm applying for the sales position.": "pt-p-241-ex1",
    "I'm applying for a part-time job.": "pt-p-241-ex2",
    "Would it be okay if I came late?": "pt-b-249-ex1",
    "Would it be okay if I brought a friend?": "pt-b-249-ex2",
    "What do you love about this city?": "pt-t-267-ex1",
    "What do you love about living here?": "pt-t-267-ex2",
    "I have three years of experience in marketing.": "pt-p-242-ex1",
    "I have five years of experience in customer service.": "pt-p-242-ex2",
    "I'd better go.": "pt-b-250-ex1",
    "I'd better check my email.": "pt-b-250-ex2",
    "Any food spots you'd recommend?": "pt-t-268-ex1",
    "Any hidden gems you'd recommend?": "pt-t-268-ex2",
    "I'm good at solving problems and leading teams.": "pt-p-243-ex1",
    "I'm good at planning events and talking to clients.": "pt-p-243-ex2",
    "I love this song.": "pt-b-251-ex1",
    "I love cooking.": "pt-b-251-ex2",
    "I'm here for a few days.": "pt-t-269-ex1",
    "I'm here for a week.": "pt-t-269-ex2",
    "My strength is communication.": "pt-p-244-ex1",
    "My strength is attention to detail.": "pt-p-244-ex2",
    "I really enjoy reading.": "pt-b-252-ex1",
    "I really enjoy hiking.": "pt-b-252-ex2",
    "This is my first trip to this country.": "pt-t-270-ex1",
    "This is my first trip to the coast.": "pt-t-270-ex2",
    "I'm searching for a new challenge.": "pt-p-245-ex1",
    "I'm searching for a full-time role.": "pt-p-245-ex2",
    "I'm into photography.": "pt-b-253-ex1",
    "I'm into k-pop.": "pt-b-253-ex2",
    "Are you from around here?": "pt-t-271-ex1",
    "Are you from the city?": "pt-t-271-ex2",
    "Could you tell me more about the role?": "pt-p-246-ex1",
    "Could you tell me more about the company culture?": "pt-p-246-ex2",
    "I'm not into horror movies.": "pt-b-254-ex1",
    "I'm not into spicy food.": "pt-b-254-ex2",
    "Do you come here often?": "pt-t-272-ex1",
    "Do you eat here often?": "pt-t-272-ex2",
    "What does a typical day look like?": "pt-p-247-ex1",
    "What does a typical day involve?": "pt-p-247-ex2",
    "My favorite drink is latte.": "pt-b-255-ex1",
    "My favorite season is spring.": "pt-b-255-ex2",
    "What's the best restaurant around here?": "pt-t-273-ex1",
    "What's the best beach around here?": "pt-t-273-ex2",
    "I'd like to grow my career.": "pt-p-248-ex1",
    "I'd like to develop my career.": "pt-p-248-ex2",
    "I prefer tea to coffee.": "pt-b-256-ex1",
    "I prefer walking to driving.": "pt-b-256-ex2",
    "Do you have any plans for tomorrow?": "pt-t-274-ex1",
    "Do you have any tips for tomorrow?": "pt-t-274-ex2",
    "Could I have a day to think about it?": "pt-p-249-ex1",
    "Could I have until Monday to think about it?": "pt-p-249-ex2",
    "I'd rather cook than order in.": "pt-b-257-ex1",
    "I'd rather walk than drive.": "pt-b-257-ex2",
    "I'm learning English, so please be patient.": "pt-t-275-ex1",
    "I'm learning English, so go easy on me.": "pt-t-275-ex2",
    "Thank you for the opportunity to interview.": "pt-p-250-ex1",
    "Thank you for the opportunity to apply.": "pt-p-250-ex2",
    "I've always been good at math.": "pt-b-258-ex1",
    "I've always been good at drawing.": "pt-b-258-ex2",
    "Could we walk together?": "pt-t-276-ex1",
    "Could we hang out together?": "pt-t-276-ex2",
    "Could you let me know the next steps?": "pt-p-251-ex1",
    "Could you let me know your decision?": "pt-p-251-ex2",
    "I'm not good at singing.": "pt-b-259-ex1",
    "I'm not good at directions.": "pt-b-259-ex2",
    "What do you do for fun?": "pt-t-277-ex1",
    "What do you do for work?": "pt-t-277-ex2",
    "I'm currently working as an accountant at a small firm.": "pt-p-252-ex1",
    "I'm currently working as a designer at a tech company.": "pt-p-252-ex2",
    "I'm really bad at cooking.": "pt-b-260-ex1",
    "I'm really bad at remembering names.": "pt-b-260-ex2",
    "I like your jacket.": "pt-t-278-ex1",
    "I like your accent.": "pt-t-278-ex2",
    "I'd like to apply for the position.": "pt-p-253-ex1",
    "I'd like to apply for this job.": "pt-p-253-ex2",
    "I'm interested in history.": "pt-b-261-ex1",
    "I'm interested in learning languages.": "pt-b-261-ex2",
    "Do you know a good place for coffee?": "pt-t-279-ex1",
    "Do you know a good place for live music?": "pt-t-279-ex2",
    "Could you check my CV?": "pt-p-254-ex1",
    "Could you look over my CV?": "pt-p-254-ex2",
    "I'm crazy about dogs.": "pt-b-262-ex1",
    "I'm crazy about basketball.": "pt-b-262-ex2",
    "Would you like to join us?": "pt-t-280-ex1",
    "Would you like to come along with us?": "pt-t-280-ex2",
    "I'm available to start from Monday.": "pt-p-255-ex1",
    "I'm available to start next month.": "pt-p-255-ex2",
    "I don't mind waiting.": "pt-b-263-ex1",
    "I don't mind cooking.": "pt-b-263-ex2",
    "Can I ask you a question?": "pt-t-281-ex1",
    "Can I ask you something?": "pt-t-281-ex2",
    "What are the working hours for this role?": "pt-p-256-ex1",
    "What are the requirements for this role?": "pt-p-256-ex2",
    "I can't stand loud music.": "pt-b-264-ex1",
    "I can't stand waiting.": "pt-b-264-ex2",
    "What is your favorite food?": "pt-t-282-ex1",
    "What is your dream trip?": "pt-t-282-ex2",
    "I'm looking forward to joining the team.": "pt-p-257-ex1",
    "I'm looking forward to working with the team.": "pt-p-257-ex2",
    "I'm happy with my room.": "pt-b-265-ex1",
    "I'm happy with the result.": "pt-b-265-ex2",
    "I had no idea it was so beautiful.": "pt-t-283-ex1",
    "I had no idea the food was this good.": "pt-t-283-ex2",
    "Could you tell me about the salary range?": "pt-p-258-ex1",
    "Could you tell me about the benefits?": "pt-p-258-ex2",
    "I'm worried about the exam.": "pt-b-266-ex1",
    "I'm worried about my mom.": "pt-b-266-ex2",
    "Thanks for showing me around.": "pt-t-284-ex1",
    "Thanks for helping me.": "pt-t-284-ex2",
    "I'd like to discuss my salary.": "pt-p-259-ex1",
    "I'd like to discuss my schedule.": "pt-p-259-ex2",
    "I'm excited about the trip.": "pt-b-267-ex1",
    "I'm excited about meeting you.": "pt-b-267-ex2",
    "What's the weather like today?": "pt-t-285-ex1",
    "What's the weather like tomorrow?": "pt-t-285-ex2",
    "Thank you for considering my application.": "pt-p-260-ex1",
    "Thank you for considering me for this role.": "pt-p-260-ex2",
    "I'm tired of this rain.": "pt-b-268-ex1",
    "I'm tired of waiting.": "pt-b-268-ex2",
    "It's supposed to rain later.": "pt-t-286-ex1",
    "It's supposed to be sunny this weekend.": "pt-t-286-ex2",
    "Could you offer me a better price?": "pt-p-261-ex1",
    "Could you give me a better price?": "pt-p-261-ex2",
    "I'm afraid of heights.": "pt-b-269-ex1",
    "I'm afraid of dogs.": "pt-b-269-ex2",
    "How about going for a walk after lunch?": "pt-t-287-ex1",
    "How about grabbing lunch on Saturday?": "pt-t-287-ex2",
    "What's your best price?": "pt-p-262-ex1",
    "What's your lowest price?": "pt-p-262-ex2",
    "I'm proud of my work.": "pt-b-270-ex1",
    "I'm proud of my sister.": "pt-b-270-ex2",
    "We could have a picnic if the weather is nice.": "pt-t-288-ex1",
    "We could watch a movie if you're tired.": "pt-t-288-ex2",
    "If we order more, could you lower the price?": "pt-p-263-ex1",
    "If we pay upfront, could you offer a discount?": "pt-p-263-ex2",
    "I feel like eating pizza.": "pt-b-271-ex1",
    "I feel like crying.": "pt-b-271-ex2",
    "That sounds like fun.": "pt-t-289-ex1",
    "That sounds like a great plan.": "pt-t-289-ex2",
    "We're looking for a long-term partner.": "pt-p-264-ex1",
    "We're looking for a better rate.": "pt-p-264-ex2",
    "I'm in the mood for something sweet.": "pt-b-272-ex1",
    "I'm in the mood for a walk.": "pt-b-272-ex2",
    "I'm in for Saturday.": "pt-t-290-ex1",
    "I'm in for the movie.": "pt-t-290-ex2",
    "That's slightly above our budget.": "pt-p-265-ex1",
    "That's slightly above what we expected.": "pt-p-265-ex2",
    "Coffee makes me happy.": "pt-b-273-ex1",
    "Rain makes me sleepy.": "pt-b-273-ex2",
    "Count me in for Saturday.": "pt-t-291-ex1",
    "Count me in for dinner.": "pt-t-291-ex2",
    "Could you revise the quote?": "pt-p-266-ex1",
    "Could you send the quote?": "pt-p-266-ex2",
    "That makes me so happy.": "pt-b-274-ex1",
    "That makes me nervous.": "pt-b-274-ex2",
    "What time works best for you?": "pt-t-292-ex1",
    "What time works best for everyone?": "pt-t-292-ex2",
    "We'd like to increase the order.": "pt-p-267-ex1",
    "We'd like to double the order.": "pt-p-267-ex2",
    "I'm so glad for you.": "pt-b-275-ex1",
    "I'm so glad for them.": "pt-b-275-ex2",
    "Let's meet in front of the station at six.": "pt-t-293-ex1",
    "Let's meet at the café at noon.": "pt-t-293-ex2",
    "Is there any flexibility on the price?": "pt-p-268-ex1",
    "Is there any flexibility on the delivery date?": "pt-p-268-ex2",
    "It feels like spring.": "pt-b-276-ex1",
    "It feels great.": "pt-b-276-ex2",
    "I might be a little late.": "pt-t-294-ex1",
    "I might be a bit early.": "pt-t-294-ex2",
    "We can offer free shipping.": "pt-p-269-ex1",
    "We can offer a 10% discount.": "pt-p-269-ex2",
    "I'm here for you.": "pt-b-277-ex1",
    "I'm here for him.": "pt-b-277-ex2",
    "Text me when you get there.": "pt-t-295-ex1",
    "Text me if plans change.": "pt-t-295-ex2",
    "Could you confirm the delivery date?": "pt-p-270-ex1",
    "Could you secure the delivery date?": "pt-p-270-ex2",
    "You look tired.": "pt-b-278-ex1",
    "You look happy.": "pt-b-278-ex2",
    "Should I bring a jacket?": "pt-t-296-ex1",
    "Should I bring anything?": "pt-t-296-ex2",
    "Let's agree on the price.": "pt-p-271-ex1",
    "Let's settle on a discount.": "pt-p-271-ex2",
    "I'm sure it'll be fine.": "pt-b-279-ex1",
    "I'm sure you can do it.": "pt-b-279-ex2",
    "Do you want to walk or take a taxi?": "pt-t-297-ex1",
    "Do you want to eat in or go out?": "pt-t-297-ex2",
    "What's the minimum order quantity?": "pt-p-272-ex1",
    "What's the minimum contract length?": "pt-p-272-ex2",
    "I'm not sure about that plan.": "pt-b-280-ex1",
    "I'm not sure if it's open.": "pt-b-280-ex2",
    "It's freezing outside.": "pt-t-298-ex1",
    "It's so nice outside.": "pt-t-298-ex2",
    "Could you send a sample?": "pt-p-273-ex1",
    "Could you share a sample?": "pt-p-273-ex2",
    "That's too expensive.": "pt-b-282-ex1",
    "That's too big.": "pt-b-282-ex2",
    "Don't forget your umbrella.": "pt-t-299-ex1",
    "Don't forget your jacket.": "pt-t-299-ex2",
    "We're happy to proceed.": "pt-p-274-ex1",
    "We're happy to move forward with the deal.": "pt-p-274-ex2",
    "Do you have anything cheaper?": "pt-b-283-ex1",
    "Do you have anything smaller?": "pt-b-283-ex2",
    "Hope you can make it.": "pt-t-300-ex1",
    "Hope you can come.": "pt-t-300-ex2",
    "Could you write up the terms?": "pt-p-275-ex1",
    "Could you explain the terms?": "pt-p-275-ex2",
    "I'm trying to find a gift.": "pt-b-284-ex1",
    "I'm trying to find a new phone.": "pt-b-284-ex2",
    "Could you show me the station on the map?": "pt-t-301-ex1",
    "Could you show me this street on the map?": "pt-t-301-ex2",
    "I'd like to make a counteroffer.": "pt-p-276-ex1",
    "I'd like to discuss a counteroffer.": "pt-p-276-ex2",
    "Could you show me this one?": "pt-b-285-ex1",
    "Could you show me another size?": "pt-b-285-ex2",
    "Could you point me to the bus stop?": "pt-t-302-ex1",
    "Could you point me to a cash machine?": "pt-t-302-ex2",
    "What do you need to close the deal?": "pt-p-277-ex1",
    "What do you need to finalize the deal?": "pt-p-277-ex2",
    "I'll think about it.": "pt-b-286-ex1",
    "I'll think about that offer.": "pt-b-286-ex2",
    "Roughly how long to get there?": "pt-t-303-ex1",
    "Roughly how long to walk it?": "pt-t-303-ex2",
    "We'll sign today if you include shipping.": "pt-p-278-ex1",
    "We'll agree if you throw in a discount.": "pt-p-278-ex2",
    "I'm just browsing, thank you.": "pt-b-287-ex1",
    "I'm just looking around, thanks.": "pt-b-287-ex2",
    "Do I need to pay for this?": "pt-t-304-ex1",
    "Do I need to book a ticket for this?": "pt-t-304-ex2",
    "Could we draft a contract?": "pt-p-279-ex1",
    "Could we review a contract?": "pt-p-279-ex2",
    "That's a bargain.": "pt-b-288-ex1",
    "That's a good deal.": "pt-b-288-ex2",
    "What's the best way to get to the city?": "pt-t-305-ex1",
    "What's the best way to buy tickets?": "pt-t-305-ex2",
    "Thank you for the offer.": "pt-p-280-ex1",
    "Thank you for the quick turnaround.": "pt-p-280-ex2",
    "I'll pay in cash.": "pt-b-289-ex1",
    "I'll pay by card.": "pt-b-289-ex2",
    "Am I allowed to take photos here?": "pt-t-306-ex1",
    "Am I allowed to park here?": "pt-t-306-ex2",
    "I really appreciate your support.": "pt-p-282-ex1",
    "I really appreciate your advice.": "pt-p-282-ex2",
    "Could I pay in cash?": "pt-b-290-ex1",
    "Could I pay by card?": "pt-b-290-ex2",
    "Any idea where I can find a taxi?": "pt-t-307-ex1",
    "Any idea where I can buy a ticket?": "pt-t-307-ex2",
    "Congratulations on your new job.": "pt-p-283-ex1",
    "Congratulations on the launch.": "pt-p-283-ex2",
    "Keep the change, thanks.": "pt-b-291-ex1",
    "Keep the receipt.": "pt-b-291-ex2",
    "Is it okay if I bring my dog?": "pt-t-308-ex1",
    "Is it fine if I pay later?": "pt-t-308-ex2",
    "Well done on the project.": "pt-p-284-ex1",
    "Well done on the presentation.": "pt-p-284-ex2",
    "Could I have my change back?": "pt-b-292-ex1",
    "Could I have my deposit back?": "pt-b-292-ex2",
    "I'd like to book a table, please.": "pt-t-309-ex1",
    "I'd like to withdraw some money, please.": "pt-t-309-ex2",
    "That's fantastic news about the promotion.": "pt-p-285-ex1",
    "That's fantastic news to hear.": "pt-p-285-ex2",
    "Do you offer delivery?": "pt-b-293-ex1",
    "Do you offer gift wrapping?": "pt-b-293-ex2",
    "Any chance you could speak a bit slower?": "pt-t-310-ex1",
    "Any chance you could speak more clearly?": "pt-t-310-ex2",
    "You deserve it.": "pt-p-286-ex1",
    "You deserve the recognition.": "pt-p-286-ex2",
    "How much is the total?": "pt-b-295-ex1",
    "How much is the deposit?": "pt-b-295-ex2",
    "Sorry, I didn't catch that.": "pt-t-311-ex1",
    "Sorry, I didn't catch that — could you repeat it?": "pt-t-311-ex2",
    "Thanks again for accommodating me.": "pt-p-287-ex1",
    "Thanks again for joining me.": "pt-p-287-ex2",
    "Is service tax included?": "pt-b-296-ex1",
    "Is delivery included?": "pt-b-296-ex2",
    "Is this the right bus for the port?": "pt-t-312-ex1",
    "Is this the right bus for the museum?": "pt-t-312-ex2",
    "I owe you one, seriously.": "pt-p-288-ex1",
    "I owe you a coffee.": "pt-p-288-ex2",
    "Can I get it today?": "pt-b-297-ex1",
    "Can I get it by Friday?": "pt-b-297-ex2",
    "What's the price of a single ticket?": "pt-t-313-ex1",
    "What's the price of a family pass?": "pt-t-313-ex2",
    "It was a pleasure meeting you.": "pt-p-289-ex1",
    "It was a pleasure working with you.": "pt-p-289-ex2",
    "I'd like to return this shirt.": "pt-b-298-ex1",
    "I'd like to return these shoes.": "pt-b-298-ex2",
    "How late are you open?": "pt-t-315-ex1",
    "How late are you open on Fridays?": "pt-t-315-ex2",
    "Please give my thanks to your team.": "pt-p-290-ex1",
    "Please give my regards to your parents.": "pt-p-290-ex2",
    "I paid twenty dollars for it.": "pt-b-299-ex1",
    "I paid too much for it.": "pt-b-299-ex2",
    "Where's the closest supermarket around?": "pt-t-318-ex1",
    "Where's the closest optician around?": "pt-t-318-ex2",
    "I'm so happy for you.": "pt-p-291-ex1",
    "I'm so happy for your team.": "pt-p-291-ex2",
    "It's cheaper than I thought.": "pt-b-300-ex1",
    "It's heavier than I thought.": "pt-b-300-ex2",
    "How far away is the beach?": "pt-t-319-ex1",
    "How far away is the castle?": "pt-t-319-ex2",
    "You've earned it.": "pt-p-292-ex1",
    "You've earned this award.": "pt-p-292-ex2",
    "That's ten dollars too much.": "pt-b-301-ex1",
    "That's a bit too much.": "pt-b-301-ex2",
    "Can you call a taxi for me?": "pt-t-320-ex1",
    "Can you call a taxi for me, please?": "pt-t-320-ex2",
    "That's wonderful news!": "pt-p-293-ex1",
    "That's exciting news!": "pt-p-293-ex2",
    "Could you do forty?": "pt-b-302-ex1",
    "Could you do a little less?": "pt-b-302-ex2",
    "Could you drive me to the airport?": "pt-t-321-ex1",
    "Could you drive me to this hotel?": "pt-t-321-ex2",
    "I just wanted to say great job.": "pt-p-294-ex1",
    "I just wanted to say thank you.": "pt-p-294-ex2",
    "I'll go with this one.": "pt-b-303-ex1",
    "I'll go with the blue one.": "pt-b-303-ex2",
    "Could you stop here, please?": "pt-t-322-ex1",
    "Could you stop here, please? I'll walk.": "pt-t-322-ex2",
    "Sorry to interrupt, could I ask a quick question?": "pt-p-295-ex1",
    "Sorry to interrupt, may I add something?": "pt-p-295-ex2",
    "Can I get a receipt emailed to me?": "pt-b-304-ex1",
    "Can I get a bag?": "pt-b-304-ex2",
    "How much will it cost to go by taxi?": "pt-t-323-ex1",
    "How much will it cost to send a parcel?": "pt-t-323-ex2",
    "Could you excuse me for a moment?": "pt-p-296-ex1",
    "Could you excuse me for a second?": "pt-p-296-ex2",
    "Where should I pay?": "pt-b-305-ex1",
    "Where should I wait?": "pt-b-305-ex2",
    "The reservation should be under Lee.": "pt-t-324-ex1",
    "The reservation should be under Sarah.": "pt-t-324-ex2",
    "Please go ahead, Mr. Lee.": "pt-p-297-ex1",
    "Please go ahead, everyone.": "pt-p-297-ex2",
    "Is this the right size?": "pt-b-306-ex1",
    "Is this the same brand?": "pt-b-306-ex2",
    "Could I change my reservation?": "pt-t-325-ex1",
    "Could I change my reservation to Friday?": "pt-t-325-ex2",
    "Thank you for waiting patiently.": "pt-p-298-ex1",
    "Thank you for listening patiently.": "pt-p-298-ex2",
    "What's the price for this?": "pt-b-307-ex1",
    "What's the warranty for this?": "pt-b-307-ex2",
    "Could I push check-out back an hour?": "pt-t-326-ex1",
    "Could I push check-out back to noon?": "pt-t-326-ex2",
    "I'm sorry to hear that.": "pt-p-299-ex1",
    "I'm sorry to hear about your loss.": "pt-p-299-ex2",
    "Do you have this sweater in stock?": "pt-b-308-ex1",
    "Do you have that model in stock?": "pt-b-308-ex2",
    "Could you keep my bags for a few hours?": "pt-t-327-ex1",
    "Could you keep my bags for a few hours, please?": "pt-t-327-ex2",
    "Let me know if there's anything I can do.": "pt-p-300-ex1",
    "Let me know if there's anything you need.": "pt-p-300-ex2",
    "Could I get a discount if I buy two?": "pt-b-309-ex1",
    "Could I get a discount if I pay in cash?": "pt-b-309-ex2",
    "I'm trying to locate the ticket office.": "pt-t-328-ex1",
    "I'm trying to locate my gate.": "pt-t-328-ex2",
    "Many thanks for sending it over.": "pt-p-301-ex1",
    "Many thanks for your quick help.": "pt-p-301-ex2",
    "Thanks, I'll come back later.": "pt-b-310-ex1",
    "Thanks, I'll come back tomorrow.": "pt-b-310-ex2",
    "Does this come in a larger size?": "pt-t-329-ex1",
    "Does this come in navy?": "pt-t-329-ex2",
    "I'm grateful for your advice.": "pt-p-302-ex1",
    "I'm grateful for your time.": "pt-p-302-ex2",
    "I'm really hungry.": "pt-b-311-ex1",
    "I'm really thirsty.": "pt-b-311-ex2",
    "Do you mind if I try this on?": "pt-t-330-ex1",
    "Do you mind if I try this on before I buy?": "pt-t-330-ex2",
    "Please make sure to bring ID.": "pt-p-303-ex1",
    "Please make sure to sign it.": "pt-p-303-ex2",
    "I want to eat something light.": "pt-b-312-ex1",
    "I want to eat pasta.": "pt-b-312-ex2",
    "Is this real leather or cotton?": "pt-t-331-ex1",
    "Is this cotton or wool?": "pt-t-331-ex2",
    "Would you consider joining us?": "pt-p-304-ex1",
    "Would you consider extending the deadline?": "pt-p-304-ex2",
    "What's in this dish?": "pt-b-313-ex1",
    "What's in the soup?": "pt-b-313-ex2",
    "What's good here?": "pt-t-332-ex1",
    "What's good here for lunch?": "pt-t-332-ex2",
    "Do you mind coming earlier?": "pt-p-305-ex1",
    "Do you mind checking it?": "pt-p-305-ex2",
    "Does it have meat in it?": "pt-b-314-ex1",
    "Does it have sugar in it?": "pt-b-314-ex2",
    "Is there pork in this dish?": "pt-t-333-ex1",
    "Is there milk in this dish?": "pt-t-333-ex2",
    "Would it help if I sent you an example?": "pt-p-306-ex1",
    "Would it help if we talked by phone?": "pt-p-306-ex2",
    "I'll have it rare.": "pt-b-315-ex1",
    "I'll have it with ice.": "pt-b-315-ex2",
    "Could I have it without onions?": "pt-t-334-ex1",
    "Could I have it without sugar?": "pt-t-334-ex2",
    "Do you have a moment to talk?": "pt-p-307-ex1",
    "Do you have a moment to review this?": "pt-p-307-ex2",
    "Could I get another fork?": "pt-b-316-ex1",
    "Could I get some bread?": "pt-b-316-ex2",
    "How hot is it?": "pt-t-335-ex1",
    "How hot is it on a scale of one to ten?": "pt-t-335-ex2",
    "Please confirm if this date works.": "pt-p-308-ex1",
    "Please confirm if the address is correct.": "pt-p-308-ex2",
    "That smells great.": "pt-b-317-ex1",
    "That smells amazing.": "pt-b-317-ex2",
    "Could we get a table for two?": "pt-t-336-ex1",
    "Could we get a table for four?": "pt-t-336-ex2",
    "Reach out anytime if you need help.": "pt-p-309-ex1",
    "Reach out anytime if you have questions.": "pt-p-309-ex2",
    "It tastes delicious.": "pt-b-318-ex1",
    "It tastes too salty.": "pt-b-318-ex2",
    "Do you have a window table?": "pt-t-337-ex1",
    "Do you have a quiet table?": "pt-t-337-ex2",
    "I'm writing to ask about the invoice.": "pt-p-310-ex1",
    "I'm writing to follow up about the order.": "pt-p-310-ex2",
    "Could I have it less spicy?": "pt-b-319-ex1",
    "Could I have it a little bigger?": "pt-b-319-ex2",
    "I think there's a mistake on the bill.": "pt-t-338-ex1",
    "I think there's a mistake on the bill — we ordered one coffee.": "pt-t-338-ex2",
    "Further to our conversation, please see the details below.": "pt-p-311-ex1",
    "Further to our conversation, I have updated the file.": "pt-p-311-ex2",
    "For breakfast, I usually have fruit.": "pt-b-320-ex1",
    "For dinner, I usually cook rice.": "pt-b-320-ex2",
    "Something is wrong with the shower.": "pt-t-339-ex1",
    "Something is wrong with the air conditioner.": "pt-t-339-ex2",
    "Following our chat, I've sent the file.": "pt-p-312-ex1",
    "Following our chat, here are the dates.": "pt-p-312-ex2",
    "Could we get two coffees?": "pt-b-321-ex1",
    "Could we get the dessert menu?": "pt-b-321-ex2",
    "Goodbye. Have a nice day.": "tb-03-textbook",
    "See you! / Take care!": "tb-03-real",
    "Thank you very much indeed.": "tb-04-textbook",
    "Thanks a lot! / I really appreciate it.": "tb-04-real",
    "I am very sorry. Please forgive me.": "tb-05-textbook",
    "Sorry about that! / My bad.": "tb-05-real",
    "Pardon me, would you please repeat that?": "tb-06-textbook",
    "Sorry, what was that?": "tb-06-real",
    "Yes, certainly.": "tb-07-textbook",
    "Yeah, sure. / Yep.": "tb-07-real",
    "No, I am afraid not.": "tb-08-textbook",
    "Nope. / Nah.": "tb-08-real",
    "I quite agree with you.": "tb-09-textbook",
    "Totally. / For sure.": "tb-09-real",
    "I disagree with your opinion.": "tb-10-textbook",
    "I don't really see it that way.": "tb-10-real",
    "How do you do?": "tb-11-textbook",
    "Not at all.": "tb-12-textbook",
    "No problem. / Anytime.": "tb-12-real",
    "Are you new to the area too?": "sv-neighbor-42",
    "What time does the store close?": "sv-neighbor-43",
    "Is there a playground close by?": "sv-neighbor-44",
    "Could I join your morning walk?": "sv-neighbor-45",
    "How do I report a broken light?": "sv-neighbor-46",
    "Is there a community noticeboard?": "sv-neighbor-47",
    "Do you know where to buy stamps?": "sv-neighbor-48",
    "Have a great weekend!": "sv-neighbor-49",
    "Could you keep an eye on my flat?": "sv-neighbor-50",
    "Welcome to the neighborhood!": "sv-neighbor-51",
    "Is there a heat wave warning?": "sv-weather-06",
    "Is it too hot to walk around today?": "sv-weather-07",
    "What time will the rain start?": "sv-weather-08",
    "Is it humid all year here?": "sv-weather-09",
    "Should I carry an umbrella today?": "sv-weather-10",
    "Is the fog going to clear?": "sv-weather-11",
    "Is the road closed because of snow?": "sv-weather-12",
    "How cold does it get in winter?": "sv-weather-13",
    "Did the rain stop?": "sv-weather-14",
    "Is the beach safe under a yellow flag?": "sv-weather-15",
    "What is the air quality today?": "sv-weather-16",
    "Is the air quality bad outside?": "sv-weather-17",
    "Is there a flood warning here?": "sv-weather-18",
    "How high is the water level now?": "sv-weather-19",
    "Is the ferry running in this weather?": "sv-weather-20",
    "Are flights delayed because of the storm?": "sv-weather-21",
    "Is the museum closed on rainy days?": "sv-weather-22",
    "What indoors is nice on a rainy day?": "sv-weather-23",
    "Is it supposed to clear up later?": "sv-weather-24",
    "Is the wind strong at the coast?": "sv-weather-25",
    "Is it safe to go hiking today?": "sv-weather-26",
    "What should I wear today?": "sv-weather-27",
    "Is it going to be cold tonight?": "sv-weather-28",
    "Do you think it will snow tonight?": "sv-weather-29",
    "Is the mountain road open?": "sv-weather-30",
    "Is the snow deep at the resort?": "sv-weather-31",
    "When does spring start here?": "sv-weather-32",
    "What are spring showers like?": "sv-weather-33",
    "Is autumn cool here in October?": "sv-weather-34",
    "Is it going to be sunny all weekend?": "sv-weather-35",
    "Is the sun very strong at noon?": "sv-weather-36",
    "Is there an ozone warning today?": "sv-weather-37",
    "Is it safe to swim after the storm?": "sv-weather-38",
    "Is the electricity off in this area?": "sv-weather-39",
    "Where do we shelter during the storm?": "sv-weather-40",
    "Is the airport open this morning?": "sv-weather-41",
    "Are the schools closed today?": "sv-weather-42",
    "Is this weather normal for July?": "sv-weather-43",
    "Did the storm cause flooding?": "sv-weather-44",
    "Is the bridge closed to cars?": "sv-weather-45",
    "Is the subway running after the storm?": "sv-weather-46",
    "How long will the rain last?": "sv-weather-47",
    "Is it supposed to thunder tonight?": "sv-weather-48",
    "Do I need a warm coat today?": "sv-weather-49",
    "Stay dry out there!": "sv-weather-50",
    "I hope the weather clears for us.": "sv-weather-51",
    "Is the stadium sold out?": "sv-stadium-06",
    "Which gate is my ticket for?": "sv-stadium-07",
    "Where is the home fan section?": "sv-stadium-08",
    "Is there an away fan section?": "sv-stadium-09",
    "Where is the food stall?": "sv-stadium-10",
    "What is on the menu at the stand?": "sv-stadium-11",
    "Is alcohol allowed in the stadium?": "sv-stadium-12",
    "How much is a team jersey?": "sv-stadium-13",
    "Do you sell team scarves?": "sv-stadium-14",
    "Can I bring a bottle inside?": "sv-stadium-15",
    "Are umbrellas allowed inside?": "sv-stadium-16",
    "Is there a bag check?": "sv-stadium-17",
    "Where can I leave my backpack?": "sv-stadium-18",
    "What time do gates open?": "sv-stadium-19",
    "When does the match start?": "sv-stadium-20",
    "How long is the half-time break?": "sv-stadium-21",
    "Where are my seats, section B row 12?": "sv-stadium-22",
    "Can you show me the way to my seat?": "sv-stadium-23",
    "Excuse me, this is my seat.": "sv-stadium-24",
    "Can we move to a better seat?": "sv-stadium-25",
    "Where are the restrooms in this stadium?": "sv-stadium-26",
    "Is there a place for wheelchairs?": "sv-stadium-27",
    "Can I take a photo of the field?": "sv-stadium-28",
    "Where can I see the players warm up?": "sv-stadium-29",
    "Can I get a photo with the mascot?": "sv-stadium-30",
    "When does the team come out?": "sv-stadium-31",
    "Is there a fan store inside?": "sv-stadium-32",
    "Can I pay by card at the stall?": "sv-stadium-33",
    "Do you have a kids' ticket price?": "sv-stadium-34",
    "Is there a family section?": "sv-stadium-35",
    "Where is the away team bus?": "sv-stadium-36",
    "Is there parking at the stadium?": "sv-stadium-37",
    "Which train goes to the stadium?": "sv-stadium-38",
    "When is the last train after the match?": "sv-stadium-39",
    "Is there a first aid station?": "sv-stadium-40",
    "I think I lost my ticket.": "sv-stadium-41",
    "Where do I collect lost items?": "sv-stadium-42",
    "Can I leave early without pushing?": "sv-stadium-43",
    "Is the roof closed for this match?": "sv-stadium-44",
    "How loud will the stadium be?": "sv-stadium-45",
    "Do I need earplugs for the match?": "sv-stadium-46",
    "Where is the team shop closing time?": "sv-stadium-47",
    "Can I bring a small flag?": "sv-stadium-48",
    "What happens if the match is cancelled?": "sv-stadium-49",
    "What a great game!": "sv-stadium-50",
    "I need to avoid nuts.": "pt-b-322-ex1",
    "I need to avoid dairy.": "pt-b-322-ex2",
    "The card key is not working.": "pt-t-340-ex1",
    "The elevator is not working.": "pt-t-340-ex2",
    "Please find attached the report.": "pt-p-313-ex1",
    "Please find attached the invoice.": "pt-p-313-ex2",
    "Is this fresh?": "pt-b-323-ex1",
    "Is this very sweet?": "pt-b-323-ex2",
    "Could you send someone to fix it?": "pt-t-341-ex1",
    "Could you send someone to fix it soon?": "pt-t-341-ex2",
    "Please see below for the details.": "pt-p-314-ex1",
    "Please see below for the schedule.": "pt-p-314-ex2",
    "Can I get that with ice?": "pt-b-324-ex1",
    "Can I get that without ice?": "pt-b-324-ex2",
    "I can't find my phone anywhere.": "pt-t-343-ex1",
    "I can't find my bag.": "pt-t-343-ex2",
    "I've attached the contract for your reference.": "pt-p-315-ex1",
    "I've attached the photos for your reference.": "pt-p-315-ex2",
    "I'd like tea with milk.": "pt-b-325-ex1",
    "I'd like toast with butter.": "pt-b-325-ex2",
    "Excuse me, could you give me a hand?": "pt-t-345-ex1",
    "Excuse me, could you give me a hand with the map?": "pt-t-345-ex2",
    "Could you confirm the delivery address?": "pt-p-316-ex1",
    "Could you confirm the meeting time?": "pt-p-316-ex2",
    "What would you like to order?": "pt-b-326-ex1",
    "What would you like to drink?": "pt-b-326-ex2",
    "I'm not feeling great.": "pt-t-346-ex1",
    "I'm not feeling great — is there a clinic nearby?": "pt-t-346-ex2",
    "Could you shed some light on the delay?": "pt-p-317-ex1",
    "Could you shed some light on this charge?": "pt-p-317-ex2",
    "Let me get the bill.": "pt-b-327-ex1",
    "Let me get dessert.": "pt-b-327-ex2",
    "Is there a pharmacy open now?": "pt-t-347-ex1",
    "Is there a pharmacy open now near here?": "pt-t-347-ex2",
    "Confirming that I received your email.": "pt-p-318-ex1",
    "Confirming that the booking is complete.": "pt-p-318-ex2",
    "This one's on me.": "pt-b-328-ex1",
    "This one's on us.": "pt-b-328-ex2",
    "Will it rain tomorrow?": "pt-t-348-ex1",
    "Will it rain this afternoon?": "pt-t-348-ex2",
    "Just a quick reminder about the deadline.": "pt-p-319-ex1",
    "Just a quick reminder about tomorrow's call.": "pt-p-319-ex2",
    "I'll skip dessert.": "pt-b-329-ex1",
    "I'll skip the coffee.": "pt-b-329-ex2",
    "Do I need a reservation?": "pt-t-349-ex1",
    "Do I need a reservation for lunch?": "pt-t-349-ex2",
    "Sorry it took so long to reply.": "pt-p-320-ex1",
    "Sorry it took so long to get back to you.": "pt-p-320-ex2",
    "No milk, please.": "pt-b-330-ex1",
    "No onions, please.": "pt-b-330-ex2",
    "Can I walk there?": "pt-t-350-ex1",
    "Can I walk there from the station?": "pt-t-350-ex2",
    "We apologize for keeping you waiting.": "pt-p-321-ex1",
    "We apologize for the confusion.": "pt-p-321-ex2",
    "Could we get it to go?": "pt-b-331-ex1",
    "Could we get it later?": "pt-b-331-ex2",
    "Sounds great to me.": "pt-t-351-ex1",
    "Sounds perfect to me.": "pt-t-351-ex2",
    "Thanks for bearing with us.": "pt-p-322-ex1",
    "Thanks for bearing with us while we fix it.": "pt-p-322-ex2",
    "Is the pie homemade?": "pt-b-332-ex1",
    "Is the soup homemade?": "pt-b-332-ex2",
    "I'm here for three days.": "pt-t-352-ex1",
    "I'm here for five days on business.": "pt-t-352-ex2",
    "I'm afraid we're closed on Sunday.": "pt-p-323-ex1",
    "I'm afraid the room is taken.": "pt-p-323-ex2",
    "I'm too full to eat.": "pt-b-333-ex1",
    "I'm too tired to cook.": "pt-b-333-ex2",
    "This is my first time in Korea.": "pt-t-354-ex1",
    "This is my first time in this city.": "pt-t-354-ex2",
    "Sadly, we can't make it.": "pt-p-324-ex1",
    "Sadly, the shop has closed.": "pt-p-324-ex2",
    "Could you heat up the soup?": "pt-b-334-ex1",
    "Could you wrap up the leftovers?": "pt-b-334-ex2",
    "Could you snap a photo of us?": "pt-t-355-ex1",
    "Could you snap a photo of us by the sign?": "pt-t-355-ex2",
    "It is with regret that we must cancel the order.": "pt-p-325-ex1",
    "It is with regret that we inform you of the change.": "pt-p-325-ex2",
    "The service was great.": "pt-b-335-ex1",
    "The soup was a bit cold.": "pt-b-335-ex2",
    "Any way you could wait ten minutes?": "pt-t-356-ex1",
    "Any way you could help me lift this?": "pt-t-356-ex2",
    "I'm more than happy to help.": "pt-p-326-ex1",
    "I'm more than happy to show you.": "pt-p-326-ex2",
    "I'll pay for both.": "pt-b-336-ex1",
    "I'll pay for the drinks.": "pt-b-336-ex2",
    "Lovely weather, isn't it?": "pt-t-357-ex1",
    "Lovely garden, isn't it?": "pt-t-357-ex2",
    "We'd be delighted to join you.": "pt-p-327-ex1",
    "We'd be delighted to host you.": "pt-p-327-ex2",
    "We're ready to order.": "pt-b-337-ex1",
    "We're ready to pay.": "pt-b-337-ex2",
    "What a beautiful view!": "pt-t-358-ex1",
    "What a lovely place!": "pt-t-358-ex2",
    "Happy to help with the setup.": "pt-p-328-ex1",
    "Happy to help with the planning.": "pt-p-328-ex2",
    "Could we order dessert later?": "pt-b-338-ex1",
    "Could we order coffee later?": "pt-b-338-ex2",
    "I wonder if the shop is open.": "pt-t-359-ex1",
    "I wonder where everyone is.": "pt-t-359-ex2",
    "Let me look into this issue and get back to you.": "pt-p-329-ex1",
    "Let me look into it and get back to you soon.": "pt-p-329-ex2",
    "It's too spicy for me.": "pt-b-339-ex1",
    "It's just right for me.": "pt-b-339-ex2",
    "I think we're lost.": "pt-t-360-ex1",
    "I think it's closed today.": "pt-t-360-ex2",
    "I'll follow up with the team.": "pt-p-330-ex1",
    "I'll follow up with our manager.": "pt-p-330-ex2",
    "Want to grab a bite?": "pt-b-340-ex1",
    "Want to share a pizza?": "pt-b-340-ex2",
    "It seems like it's going to rain.": "pt-t-361-ex1",
    "It seems like the road is closed.": "pt-t-361-ex2",
    "Please keep me posted on the progress.": "pt-p-331-ex1",
    "Please keep me posted on the delivery.": "pt-p-331-ex2",
    "What time is it now?": "pt-b-341-ex1",
    "What time is the meeting?": "pt-b-341-ex2",
    "I heard that this café is famous.": "pt-t-362-ex1",
    "I heard that the line is long.": "pt-t-362-ex2",
    "Could you keep me updated?": "pt-p-332-ex1",
    "Could you keep me updated on the schedule?": "pt-p-332-ex2",
    "It's ten past eleven.": "pt-b-342-ex1",
    "It's five past nine.": "pt-b-342-ex2",
    "Apparently the museum is closed on Mondays.": "pt-t-363-ex1",
    "Apparently the train is late.": "pt-t-363-ex2",
    "I'll keep you informed.": "pt-p-333-ex1",
    "I'll keep you informed about the date.": "pt-p-333-ex2",
    "It's quarter to seven.": "pt-b-343-ex1",
    "It's quarter to ten.": "pt-b-343-ex2",
    "Honestly, it's better than I expected.": "pt-t-364-ex1",
    "Honestly, I'm a bit tired.": "pt-t-364-ex2",
    "Let's schedule a call for Monday morning.": "pt-p-334-ex1",
    "Let's schedule a call for three o'clock.": "pt-p-334-ex2",
    "It's seven in the morning.": "pt-b-344-ex1",
    "It's nine in the morning.": "pt-b-344-ex2",
    "The thing is, we don't have much time.": "pt-t-365-ex1",
    "The thing is, I forgot my wallet.": "pt-t-365-ex2",
    "Does Wednesday suit you?": "pt-p-335-ex1",
    "Does next Monday suit you?": "pt-p-335-ex2",
    "I'm free after six.": "pt-b-345-ex1",
    "I'm free on Sunday.": "pt-b-345-ex2",
    "By the way, is there a supermarket nearby?": "pt-t-366-ex1",
    "By the way, thanks for the tip.": "pt-t-366-ex2",
    "How does ten o'clock sound?": "pt-p-336-ex1",
    "How does Friday morning sound?": "pt-p-336-ex2",
    "I'm busy this morning.": "pt-b-346-ex1",
    "I'm busy until five.": "pt-b-346-ex2",
    "Anyway, we should go soon.": "pt-t-367-ex1",
    "Anyway, let's check the time.": "pt-t-367-ex2",
    "I'll send you a calendar invite.": "pt-p-337-ex1",
    "I'll send you a calendar invite right away.": "pt-p-337-ex2",
    "See you at lunchtime.": "pt-b-347-ex1",
    "See you in an hour.": "pt-b-347-ex2",
    "Speaking of food, I'm hungry.": "pt-t-368-ex1",
    "Speaking of the trip, when do we leave?": "pt-t-368-ex2",
    "Could we move the meeting to Thursday?": "pt-p-338-ex1",
    "Could we move the meeting to after lunch?": "pt-p-338-ex2",
    "I'll be there at eight.": "pt-b-348-ex1",
    "I'll be there in a minute.": "pt-b-348-ex2",
    "As for the hotel, I'll book it.": "pt-t-369-ex1",
    "As for me, I'd like to walk.": "pt-t-369-ex2",
    "I have to reschedule our call.": "pt-p-339-ex1",
    "I have to reschedule Tuesday's meeting.": "pt-p-339-ex2",
    "It takes twenty minutes to get home.": "pt-b-349-ex1",
    "It takes an hour to cook.": "pt-b-349-ex2",
    "In terms of price, it's a good deal.": "pt-t-370-ex1",
    "In terms of location, this is perfect.": "pt-t-370-ex2",
    "I'll be out of the office until Monday.": "pt-p-340-ex1",
    "I'll be out of the office until the 5th.": "pt-p-340-ex2",
    "I usually sleep around eleven.": "pt-b-350-ex1",
    "I usually wake up around seven.": "pt-b-350-ex2",
    "Compared to last year, it's busier.": "pt-t-371-ex1",
    "Compared to Seoul, this city is quiet.": "pt-t-371-ex2",
    "Please contact my colleague Mina if you need anything.": "pt-p-341-ex1",
    "Please contact the front desk if you need anything.": "pt-p-341-ex2",
    "I've been here for an hour.": "pt-b-351-ex1",
    "I've been here since morning.": "pt-b-351-ex2",
    "Instead of taking a taxi, let's walk.": "pt-t-372-ex1",
    "Instead of waiting, let's grab coffee.": "pt-t-372-ex2",
    "We appreciate your understanding.": "pt-p-342-ex1",
    "We appreciate your understanding in this busy period.": "pt-p-342-ex2",
    "I'll finish it by Friday.": "pt-b-352-ex1",
    "I'll finish it in an hour.": "pt-b-352-ex2",
    "Thanks to your help, we found it.": "pt-t-373-ex1",
    "Thanks to the app, we didn't get lost.": "pt-t-373-ex2",
    "Thanks for getting back to me so fast.": "pt-p-343-ex1",
    "Thanks for getting back to me so fast — that helps a lot.": "pt-p-343-ex2",
    "We're late for the movie.": "pt-b-353-ex1",
    "We're early for the train.": "pt-b-353-ex2",
    "Because of the rain, the tour was canceled.": "pt-t-374-ex1",
    "Because of the traffic, we're late.": "pt-t-374-ex2",
    "Well received, thank you.": "pt-p-344-ex1",
    "Well received, thank you for sending it.": "pt-p-344-ex2",
    "The class starts at nine.": "pt-b-354-ex1",
    "The concert starts at seven.": "pt-b-354-ex2",
    "Despite the rain, we had fun.": "pt-t-375-ex1",
    "Despite the price, it was worth it.": "pt-t-375-ex2",
    "Noted with thanks.": "pt-p-345-ex1",
    "Noted with thanks — I'll check today.": "pt-p-345-ex2",
    "The meeting ends at five.": "pt-b-355-ex1",
    "The movie ends at ten.": "pt-b-355-ex2",
    "In case it rains, bring an umbrella.": "pt-t-376-ex1",
    "In case you get lost, save my number.": "pt-t-376-ex2",
    "Please advise on the next step.": "pt-p-346-ex1",
    "Please advise on the delivery date.": "pt-p-346-ex2",
    "I have a class at ten.": "pt-b-356-ex1",
    "I have an appointment at two.": "pt-b-356-ex2",
    "As long as we leave early, we'll be fine.": "pt-t-377-ex1",
    "As long as it's not too spicy, I'll try it.": "pt-t-377-ex2",
    "Could you share the file with me?": "pt-p-347-ex1",
    "Could you share your screen with me?": "pt-p-347-ex2",
    "I need ten minutes to get ready.": "pt-b-357-ex1",
    "I need a day to rest.": "pt-b-357-ex2",
    "Unless it rains, we'll walk.": "pt-t-378-ex1",
    "Unless you're hungry, let's skip lunch.": "pt-t-378-ex2",
    "I'd like to ask for your help.": "pt-p-348-ex1",
    "I'd like to ask for a favor.": "pt-p-348-ex2",
    "Is three o'clock okay for you?": "pt-b-359-ex1",
    "Is Friday okay for you?": "pt-b-359-ex2",
    "Even if it's far, I want to go.": "pt-t-379-ex1",
    "Even if it's expensive, we'll try it once.": "pt-t-379-ex2",
    "We would like to order ten boxes.": "pt-p-349-ex1",
    "We would like to order two of these.": "pt-p-349-ex2",
    "Does tonight work for you?": "pt-b-360-ex1",
    "Does tomorrow morning work for you?": "pt-b-360-ex2",
    "The more we walk, the more tired we get.": "pt-t-380-ex1",
    "The more you look, the more you find.": "pt-t-380-ex2",
    "Looking forward to working with you.": "pt-p-350-ex1",
    "Looking forward to your reply.": "pt-p-350-ex2",
    "I'll be ready in five minutes.": "pt-b-361-ex1",
    "I'll be ready by seven.": "pt-b-361-ex2",
    "Getting there takes about an hour.": "pt-t-381-ex1",
    "Getting there takes twenty minutes by bus.": "pt-t-381-ex2",
    "It would be great if you could send it today.": "pt-p-351-ex1",
    "It would be great if we could meet this week.": "pt-p-351-ex2",
    "I'm running late for dinner.": "pt-b-362-ex1",
    "I'm running early.": "pt-b-362-ex2",
    "It depends on the traffic.": "pt-t-382-ex1",
    "It depends on the weather.": "pt-t-382-ex2",
    "It might be better to wait.": "pt-p-352-ex1",
    "It might be better to ask first.": "pt-p-352-ex2",
    "The store is open until nine.": "pt-b-363-ex1",
    "The store is open on weekends.": "pt-b-363-ex2",
    "It turns out the shop was closed.": "pt-t-383-ex1",
    "It turns out we had the wrong address.": "pt-t-383-ex2",
    "I suggest we meet at nine.": "pt-p-353-ex1",
    "I suggest that we book early.": "pt-p-353-ex2",
    "It's Monday today.": "pt-b-364-ex1",
    "It's my birthday today.": "pt-b-364-ex2",
    "I'd prefer tea over coffee.": "pt-t-384-ex1",
    "I'd prefer a quiet place over a busy one.": "pt-t-384-ex2",
    "May I suggest the soup of the day?": "pt-p-354-ex1",
    "May I suggest a different route?": "pt-p-354-ex2",
    "My day off is on Friday.": "pt-b-365-ex1",
    "My birthday is on Sunday.": "pt-b-365-ex2",
    "I'm just about to order.": "pt-t-385-ex1",
    "I'm just about to head out.": "pt-t-385-ex2",
    "Is there a chance you could stay late?": "pt-p-355-ex1",
    "Is there a chance you could review this?": "pt-p-355-ex2",
    "I've got an hour until the train leaves.": "pt-b-366-ex1",
    "I've got ten minutes until the meeting.": "pt-b-366-ex2",
    "I used to live here.": "pt-t-386-ex1",
    "I used to travel a lot.": "pt-t-386-ex2",
    "Could you possibly check again?": "pt-p-356-ex1",
    "Could you possibly call back after five?": "pt-p-356-ex2",
    "Every morning, I go for a run.": "pt-b-367-ex1",
    "Every weekend, I visit my parents.": "pt-b-367-ex2",
    "I'm supposed to meet my friend at five.": "pt-t-387-ex1",
    "I'm supposed to check out today.": "pt-t-387-ex2",
    "What are the chances of getting it by Friday?": "pt-p-357-ex1",
    "What are the chances it will rain?": "pt-p-357-ex2",
    "I haven't seen him since last year.": "pt-b-368-ex1",
    "I haven't been there since 2020.": "pt-b-368-ex2",
    "I'm working on my itinerary.": "pt-t-388-ex1",
    "I'm working on my English.": "pt-t-388-ex2",
    "I'd appreciate it if you could reply today.": "pt-p-358-ex1",
    "I'd appreciate it if you could keep it quiet.": "pt-p-358-ex2",
    "It's been a while since we met.": "pt-b-369-ex1",
    "It's been three years since I moved.": "pt-b-369-ex2",
    "My plan is to visit the market.": "pt-t-389-ex1",
    "My plan is to rent a bike.": "pt-t-389-ex2",
    "We'd appreciate your feedback.": "pt-p-359-ex1",
    "We'd appreciate your quick reply.": "pt-p-359-ex2",
    "I'll be a little late.": "pt-b-370-ex1",
    "I'll be a little early.": "pt-b-370-ex2",
    "I ended up walking home.": "pt-t-390-ex1",
    "I ended up staying another night.": "pt-t-390-ex2",
    "Your opinion is very important to us.": "pt-p-360-ex1",
    "Your feedback is very important to us.": "pt-p-360-ex2",
    "She's kind and funny.": "pt-b-371-ex1",
    "He's tall and friendly.": "pt-b-371-ex2",
    "I can't help laughing at that sign.": "pt-t-391-ex1",
    "I can't help checking my ticket.": "pt-t-391-ex2",
    "Please accept our apologies for the delay.": "pt-p-361-ex1",
    "Please accept our apologies for the mistake.": "pt-p-361-ex2",
    "He has a big smile.": "pt-b-372-ex1",
    "She has blue eyes.": "pt-b-372-ex2",
    "I'm looking forward to seeing the city.": "pt-t-392-ex1",
    "I'm looking forward to trying the food.": "pt-t-392-ex2",
    "We apologize for any inconvenience.": "pt-p-362-ex1",
    "We apologize for any inconvenience caused.": "pt-p-362-ex2",
    "He's wearing a blue jacket.": "pt-b-373-ex1",
    "She's wearing glasses.": "pt-b-373-ex2",
    "It's worth visiting the old town.": "pt-t-393-ex1",
    "It's worth waiting for a table.": "pt-t-393-ex2",
    "Thank you for bringing this to our attention.": "pt-p-363-ex1",
    "Thank you for bringing this to our attention. We'll fix it.": "pt-p-363-ex2",
    "He looks like my uncle.": "pt-b-374-ex1",
    "She looks like a movie star.": "pt-b-374-ex2",
    "There's no point in going now.": "pt-t-394-ex1",
    "There's no point in rushing.": "pt-t-394-ex2",
    "We'll take care of it right away.": "pt-p-364-ex1",
    "We'll take care of your order right away.": "pt-p-364-ex2",
    "She's the kind of person who always helps.": "pt-b-375-ex1",
    "He's the kind of person who never gives up.": "pt-b-375-ex2",
    "How come the gate changed?": "pt-t-395-ex1",
    "How come the shop is closed?": "pt-t-395-ex2",
    "We value your business.": "pt-p-365-ex1",
    "We value your trust.": "pt-p-365-ex2",
    "This place is so peaceful.": "pt-b-376-ex1",
    "This place is too crowded.": "pt-b-376-ex2",
    "Suppose we miss the last train?": "pt-t-396-ex1",
    "Suppose it rains all day?": "pt-t-396-ex2",
    "In case you have questions, please call me.": "pt-p-366-ex1",
    "In case you have questions, please read the guide.": "pt-p-366-ex2",
    "It's the best café in town.": "pt-b-377-ex1",
    "It's the tallest building in the city.": "pt-b-377-ex2",
    "What's meant by this symbol?": "pt-t-397-ex1",
    "What's meant by that word?": "pt-t-397-ex2",
    "For any questions, please email our team.": "pt-p-367-ex1",
    "For any questions, please call the front desk.": "pt-p-367-ex2",
    "It's bigger than it looks.": "pt-b-378-ex1",
    "It's bigger than I thought.": "pt-b-378-ex2",
    "How can I pronounce this word?": "pt-t-398-ex1",
    "How can I pronounce that dish?": "pt-t-398-ex2",
    "For more information, please visit our website.": "pt-p-368-ex1",
    "For more information, please call the front desk.": "pt-p-368-ex2",
    "It's made of wood.": "pt-b-379-ex1",
    "It's made of glass.": "pt-b-379-ex2",
    "Let me think about it.": "pt-t-400-ex1",
    "Let me think about it and get back to you.": "pt-t-400-ex2",
    "Please refer to the attached guide for details.": "pt-p-369-ex1",
    "Please refer to page two for details.": "pt-p-369-ex2",
    "It's small and cozy.": "pt-b-380-ex1",
    "It's cheap and tasty.": "pt-b-380-ex2",
    "How do I get to the station from my hotel?": "pt-t-401-ex1",
    "How do I get to the airport from my hotel?": "pt-t-401-ex2",
    "According to the schedule, the train leaves at six.": "pt-p-370-ex1",
    "According to the map, it's two blocks away.": "pt-p-370-ex2",
    "It has a great view.": "pt-b-381-ex1",
    "It has a long line.": "pt-b-381-ex2",
    "How do I get to the hotel from the station?": "pt-t-402-ex1",
    "How do I get to the café from the station?": "pt-t-402-ex2",
    "Based on our records, the order was sent Monday.": "pt-p-371-ex1",
    "Based on the number, it's almost full.": "pt-p-371-ex2",
    "The food is amazing.": "pt-b-382-ex1",
    "The price is reasonable.": "pt-b-382-ex2",
    "How do I get to the park by subway?": "pt-t-403-ex1",
    "How do I get to the library by subway?": "pt-t-403-ex2",
    "Regarding your order, it will arrive tomorrow.": "pt-p-372-ex1",
    "Regarding the meeting, I'll be a little late.": "pt-p-372-ex2",
    "I like people who are honest.": "pt-b-383-ex1",
    "I like people who make me laugh.": "pt-b-383-ex2",
    "How do I get to the supermarket by bus?": "pt-t-404-ex1",
    "How do I get to the pharmacy by bus?": "pt-t-404-ex2",
    "With regard to your request, we need more time.": "pt-p-373-ex1",
    "With regard to the contract, please sign below.": "pt-p-373-ex2",
    "He's good with kids.": "pt-b-384-ex1",
    "She's good with computers.": "pt-b-384-ex2",
    "How do I get to the bank on foot?": "pt-t-405-ex1",
    "How do I get to the museum on foot?": "pt-t-405-ex2",
    "In response to your email, we have checked the order.": "pt-p-374-ex1",
    "In response to your inquiry, here is the price.": "pt-p-374-ex2",
    "She's always smiling.": "pt-b-385-ex1",
    "She's always busy.": "pt-b-385-ex2",
    "How do I get to the beach at night?": "pt-t-406-ex1",
    "How do I get to the gym at night?": "pt-t-406-ex2",
    "In reference to your call, please see the update.": "pt-p-375-ex1",
    "In reference to the invoice, payment is due Friday.": "pt-p-375-ex2",
    "He never gives up.": "pt-b-386-ex1",
    "She never stops talking.": "pt-b-386-ex2",
    "How do I get to the office on Sunday?": "pt-t-407-ex1",
    "How do I get to the mall on Sunday?": "pt-t-407-ex2",
    "Please be advised that the store will close early today.": "pt-p-376-ex1",
    "Please be advised that parking is limited.": "pt-p-376-ex2",
    "My brother is taller than me.": "pt-b-387-ex1",
    "My sister is very outgoing.": "pt-b-387-ex2",
    "Could you tell me the way to downtown?": "pt-t-408-ex1",
    "Could you tell me the way to the bus stop?": "pt-t-408-ex2",
    "Please note that the meeting starts at nine.": "pt-p-377-ex1",
    "Please note that the price does not include tax.": "pt-p-377-ex2",
    "Busan is famous for its beaches.": "pt-b-388-ex1",
    "Paris is famous for its museums.": "pt-b-388-ex2",
    "Is it within walking distance of the station?": "pt-t-409-ex1",
    "Is it within walking distance of the airport?": "pt-t-409-ex2",
    "Kindly wait here.": "pt-p-378-ex1",
    "Kindly sign below and return the form.": "pt-p-378-ex2",
    "There's a nice park near my house.": "pt-b-389-ex1",
    "There's a new shop near the station.": "pt-b-389-ex2",
    "Which platform does the train to the park leave from?": "pt-t-411-ex1",
    "Which platform does the train to the library leave from?": "pt-t-411-ex2",
    "We kindly ask you to keep your voice down.": "pt-p-379-ex1",
    "We kindly ask you to arrive on time.": "pt-p-379-ex2",
    "It's close to the station.": "pt-b-390-ex1",
    "It's close to here.": "pt-b-390-ex2",
    "Which bus stop is for the supermarket?": "pt-t-412-ex1",
    "Which bus stop is for the pharmacy?": "pt-t-412-ex2",
    "We request that you confirm by Friday.": "pt-p-380-ex1",
    "We request that you do not smoke here.": "pt-p-380-ex2",
    "It's ten minutes away by bus.": "pt-b-391-ex1",
    "It's five minutes away by taxi.": "pt-b-391-ex2",
    "Does this subway go past the airport?": "pt-t-413-ex1",
    "Does this bus go past the hotel?": "pt-t-413-ex2",
    "You are cordially invited to our opening event.": "pt-p-381-ex1",
    "You are cordially invited to the dinner.": "pt-p-381-ex2",
    "It's on the third floor.": "pt-b-392-ex1",
    "It's on Main Street.": "pt-b-392-ex2",
    "How many stops until the bank?": "pt-t-414-ex1",
    "How many stops until the museum?": "pt-t-414-ex2",
    "Please join us for a coffee.": "pt-p-382-ex1",
    "Please join us for lunch at noon.": "pt-p-382-ex2",
    "The people here are so friendly.": "pt-b-393-ex1",
    "The people here are very quiet.": "pt-b-393-ex2",
    "Is the next stop the beach?": "pt-t-415-ex1",
    "Is the next stop the gym?": "pt-t-415-ex2",
    "We look forward to welcoming you.": "pt-p-383-ex1",
    "We look forward to welcoming you next week.": "pt-p-383-ex2",
    "I think he's really funny.": "pt-b-394-ex1",
    "I think this app is useful.": "pt-b-394-ex2",
    "Could you let me know when we get to the office?": "pt-t-416-ex1",
    "Could you let me know when we get to the mall?": "pt-t-416-ex2",
    "Thank you for choosing our hotel.": "pt-p-384-ex1",
    "Thank you for choosing our store.": "pt-p-384-ex2",
    "He's the owner of this café.": "pt-b-395-ex1",
    "She's the leader of our team.": "pt-b-395-ex2",
    "Is downtown on this side of the street?": "pt-t-417-ex1",
    "Is the bus stop on this side of the street?": "pt-t-417-ex2",
    "Have a pleasant stay.": "pt-p-385-ex1",
    "Have a pleasant flight.": "pt-p-385-ex2",
    "She works as a designer at a studio.": "pt-b-396-ex1",
    "He works as a chef at a hotel.": "pt-b-396-ex2",
    "Are we heading the right way for the station?": "pt-t-418-ex1",
    "Are we heading the right way for the airport?": "pt-t-418-ex2",
    "We wish you a pleasant journey.": "pt-p-386-ex1",
    "We wish you a pleasant stay with us.": "pt-p-386-ex2",
    "He's into sports.": "pt-b-397-ex1",
    "She's into music.": "pt-b-397-ex2",
    "I think I took the wrong taxi.": "pt-t-419-ex1",
    "I think I took the wrong train.": "pt-t-419-ex2",
    "Enjoy your meal.": "pt-p-387-ex1",
    "Enjoy your trip!": "pt-p-387-ex2",
    "It's similar to the one in Seoul.": "pt-b-398-ex1",
    "It's similar to mine.": "pt-b-398-ex2",
    "Could you show me where the hotel is on the map?": "pt-t-420-ex1",
    "Could you show me where the café is on the map?": "pt-t-420-ex2",
    "Let us know if you need anything.": "pt-p-388-ex1",
    "Let us know if anything is wrong.": "pt-p-388-ex2",
    "It's different from what I expected.": "pt-b-399-ex1",
    "It's different from the picture.": "pt-b-399-ex2",
    "Which way is the park?": "pt-t-421-ex1",
    "Which way is the library?": "pt-t-421-ex2",
    "Don't hesitate to ask.": "pt-p-389-ex1",
    "Don't hesitate to call us.": "pt-p-389-ex2",
    "What does she look like?": "pt-b-400-ex1",
    "What does he look like?": "pt-b-400-ex2",
    "Just go straight and turn left at the supermarket.": "pt-t-422-ex1",
    "Just go straight and turn left at the pharmacy.": "pt-t-422-ex2",
    "Should you need anything else, please let us know.": "pt-p-390-ex1",
    "Should you need more towels, please let us know.": "pt-p-390-ex2",
    "I always call a taxi after lunch.": "pt-b-401-ex1",
    "I always book a table before work.": "pt-b-401-ex2",
    "It's on your right, just past the bank.": "pt-t-423-ex1",
    "It's on your right, just past the museum.": "pt-t-423-ex2",
    "In case of fire, please use the stairs.": "pt-p-391-ex1",
    "In case of emergency, please call this number.": "pt-p-391-ex2",
    "I usually check my email after dinner.": "pt-b-402-ex1",
    "I usually buy groceries at night.": "pt-b-402-ex2",
    "It's across from the beach.": "pt-t-424-ex1",
    "It's across from the gym.": "pt-t-424-ex2",
    "For your safety, please keep your seat belt on.": "pt-p-392-ex1",
    "For your safety, please stand behind the line.": "pt-p-392-ex2",
    "I often take a walk on weekends.": "pt-b-403-ex1",
    "I often watch a movie before bed.": "pt-b-403-ex2",
    "It's next to a pharmacy.": "pt-t-425-ex1",
    "It's next to a convenience store.": "pt-t-425-ex2",
    "Please mind the step.": "pt-p-393-ex1",
    "Please mind the gap.": "pt-p-393-ex2",
    "I sometimes cook dinner after class.": "pt-b-404-ex1",
    "I sometimes do the laundry in the morning.": "pt-b-404-ex2",
    "It's about ten minutes by bus.": "pt-t-426-ex1",
    "It's about an hour by taxi.": "pt-t-426-ex2",
    "Please be careful with the glass door.": "pt-p-394-ex1",
    "Please be careful with your bags.": "pt-p-394-ex2",
    "I rarely walk the dog after lunch.": "pt-b-405-ex1",
    "I rarely study English before work.": "pt-b-405-ex2",
    "Take the subway and get off at the airport.": "pt-t-427-ex1",
    "Take a bus and get off at the hotel.": "pt-t-427-ex2",
    "We reserve the right to change the schedule.": "pt-p-395-ex1",
    "We reserve the right to refuse entry.": "pt-p-395-ex2",
    "I never meet a friend after dinner.": "pt-b-406-ex1",
    "I never clean my room at night.": "pt-b-406-ex2",
    "Change to ferry at the library.": "pt-t-428-ex1",
    "Change to tram at the supermarket.": "pt-t-428-ex2",
    "Please allow extra time for security checks.": "pt-p-396-ex1",
    "Please allow 30 minutes for delivery.": "pt-p-396-ex2",
    "We always check email after lunch.": "pt-b-407-ex1",
    "We always buy groceries before work.": "pt-b-407-ex2",
    "The coffee shop is just around the corner from the café.": "pt-t-429-ex1",
    "The bookstore is just around the corner from the park.": "pt-t-429-ex2",
    "Please fill out this form in full.": "pt-p-397-ex1",
    "Please fill out the form in full and sign.": "pt-p-397-ex2",
    "We usually take a walk after dinner.": "pt-b-408-ex1",
    "We usually watch a movie at night.": "pt-b-408-ex2",
    "Follow the signs to the office.": "pt-t-430-ex1",
    "Follow the signs to the mall.": "pt-t-430-ex2",
    "Please sign and date the form.": "pt-p-398-ex1",
    "Please sign and date the contract.": "pt-p-398-ex2",
    "We often cook dinner on weekends.": "pt-b-409-ex1",
    "We often do the laundry before bed.": "pt-b-409-ex2",
    "Please return the key to the front desk.": "pt-p-399-ex1",
    "Please return the form to the office.": "pt-p-399-ex2",
    "We sometimes walk the dog after class.": "pt-b-410-ex1",
    "We sometimes study English in the morning.": "pt-b-410-ex2",
    "Is there a subway station around here?": "pt-t-432-ex1",
    "Is there a supermarket around here?": "pt-t-432-ex2",
    "I'll get back to you by Monday.": "pt-p-400-ex1",
    "I'll get back to you by tomorrow morning.": "pt-p-400-ex2",
    "We rarely meet friends after lunch.": "pt-b-411-ex1",
    "We rarely clean the house before work.": "pt-b-411-ex2",
    "Is there a bakery near the station?": "pt-t-433-ex1",
    "Is there a flower shop near the station?": "pt-t-433-ex2",
    "I hope you're having a good music.": "pt-p-401-ex1",
    "I hope you're having a good food.": "pt-p-401-ex2",
    "We never send texts after dinner.": "pt-b-412-ex1",
    "We never pay bills at night.": "pt-b-412-ex2",
    "Is there a convenience store open now?": "pt-t-434-ex2",
    "Thank you for taking the time to send the report.": "pt-p-402-ex1",
    "Thank you for taking the time to review the draft.": "pt-p-402-ex2",
    "They always read books on weekends.": "pt-b-413-ex1",
    "They always listen to music before bed.": "pt-b-413-ex2",
    "Is there a coffee shop open on Sunday?": "pt-t-435-ex1",
    "Is there a bookstore open on Sunday?": "pt-t-435-ex2",
    "Thank you for getting back to me so tired.": "pt-p-403-ex1",
    "Thank you for getting back to me so hungry.": "pt-p-403-ex2",
    "They usually go to bed early after class.": "pt-b-414-ex1",
    "They usually get up early in the morning.": "pt-b-414-ex2",
    "Is there a post office close to the hotel?": "pt-t-436-ex1",
    "Is there a bank close to the hotel?": "pt-t-436-ex2",
    "I'm getting back to you about the new project.": "pt-p-404-ex1",
    "I'm getting back to you about the budget.": "pt-p-404-ex2",
    "They often have breakfast after lunch.": "pt-b-415-ex1",
    "They often take a shower before work.": "pt-b-415-ex2",
    "What time does downtown open?": "pt-t-437-ex1",
    "What time does the bus stop open?": "pt-t-437-ex2",
    "I'm following up on my message about the schedule.": "pt-p-405-ex1",
    "I'm following up on my message about the launch date.": "pt-p-405-ex2",
    "They sometimes check email after dinner.": "pt-b-416-ex1",
    "They sometimes buy groceries at night.": "pt-b-416-ex2",
    "What time does the station close?": "pt-t-438-ex1",
    "What time does the airport close?": "pt-t-438-ex2",
    "Just a quick reminder about the contract terms.": "pt-p-406-ex1",
    "Just a quick reminder about the hiring plan.": "pt-p-406-ex2",
    "They rarely take a walk on weekends.": "pt-b-417-ex1",
    "They rarely watch a movie before bed.": "pt-b-417-ex2",
    "What time does the hotel open on Saturday?": "pt-t-439-ex1",
    "What time does the café open on Saturday?": "pt-t-439-ex2",
    "I just wanted to check in on the new project.": "pt-p-407-ex1",
    "I just wanted to check in on the budget.": "pt-p-407-ex2",
    "They never cook dinner after class.": "pt-b-418-ex1",
    "They never do the laundry in the morning.": "pt-b-418-ex2",
    "What time does the park close on holidays?": "pt-t-440-ex1",
    "What time does the library close on holidays?": "pt-t-440-ex2",
    "I wanted to follow up on our conversation about the schedule.": "pt-p-408-ex1",
    "I wanted to follow up on our conversation about the launch date.": "pt-p-408-ex2",
    "She always calls a taxi after lunch.": "pt-b-419-ex1",
    "She always books a table before work.": "pt-b-419-ex2",
    "It's about two hours on foot.": "pt-t-441-ex1",
    "It's about half a day on foot.": "pt-t-441-ex2",
    "As promised, I'm sending you the report.": "pt-p-409-ex1",
    "As promised, I'm sending you the contract.": "pt-p-409-ex2",
    "She usually checks email after dinner.": "pt-b-420-ex1",
    "She usually buys groceries at night.": "pt-b-420-ex2",
    "It's about a whole week by subway.": "pt-t-442-ex1",
    "It's about thirty minutes by subway.": "pt-t-442-ex2",
    "Please find the invoice attached to this email.": "pt-p-410-ex1",
    "Please find the agenda attached to this email.": "pt-p-410-ex2",
    "She often takes a walk on weekends.": "pt-b-421-ex1",
    "She often watches a movie before bed.": "pt-b-421-ex2",
    "It's about twenty minutes by taxi.": "pt-t-443-ex1",
    "It's about three days by taxi.": "pt-t-443-ex2",
    "I've attached the budget sheet for your review.": "pt-p-411-ex1",
    "I've attached the presentation for your review.": "pt-p-411-ex2",
    "She never cooks dinner after class.": "pt-b-422-ex1",
    "She never does the laundry in the morning.": "pt-b-422-ex2",
    "It's about an hour by bus.": "pt-t-444-ex1",
    "It's about two hours by bus.": "pt-t-444-ex2",
    "Could you take a look at the report when you have a moment?": "pt-p-412-ex1",
    "Could you take a look at the contract when you have a moment?": "pt-p-412-ex2",
    "He always walks the dog after lunch.": "pt-b-423-ex1",
    "He always studies English before work.": "pt-b-423-ex2",
    "It's about half a day from the hotel.": "pt-t-445-ex1",
    "It's about a whole week from the hotel.": "pt-t-445-ex2",
    "Please review the invoice before the meeting.": "pt-p-413-ex1",
    "Please review the agenda before the meeting.": "pt-p-413-ex2",
    "He usually meets friends after dinner.": "pt-b-424-ex1",
    "He usually cleans the house at night.": "pt-b-424-ex2",
    "A ticket to the supermarket, please.": "pt-t-446-ex1",
    "A ticket to the pharmacy, please.": "pt-t-446-ex2",
    "I've shared the budget sheet with you in the folder.": "pt-p-414-ex1",
    "I've shared the presentation with you in the folder.": "pt-p-414-ex2",
    "He often sends texts on weekends.": "pt-b-425-ex1",
    "He often pays bills before bed.": "pt-b-425-ex2",
    "How much is a ticket to the bank?": "pt-t-447-ex1",
    "How much is a ticket to the museum?": "pt-t-447-ex2",
    "Could you send me the report by the 15th?": "pt-p-415-ex1",
    "Could you send me the contract by this afternoon?": "pt-p-415-ex2",
    "He never reads books after class.": "pt-b-426-ex1",
    "He never listens to music in the morning.": "pt-b-426-ex2",
    "Is this the right platform for the beach?": "pt-t-448-ex1",
    "Is this the right platform for the gym?": "pt-t-448-ex2",
    "I'll send you the invoice as soon as I have it.": "pt-p-416-ex1",
    "I'll send you the agenda as soon as I have it.": "pt-p-416-ex2",
    "I send a text before breakfast.": "pt-b-427-ex1",
    "I pay the bill before breakfast.": "pt-b-427-ex2",
    "When is the next subway to the pharmacy?": "pt-t-449-ex1",
    "When is the next bus to the bank?": "pt-t-449-ex2",
    "I'm copying the project manager on this email.": "pt-p-417-ex1",
    "I'm copying the designer on this email.": "pt-p-417-ex2",
    "I read a book after lunch.": "pt-b-428-ex1",
    "I listen to music after lunch.": "pt-b-428-ex2",
    "How often does the taxi to the museum run?": "pt-t-450-ex1",
    "How often does the train to the beach run?": "pt-t-450-ex2",
    "Please keep the client in the loop on this.": "pt-p-418-ex1",
    "Please keep the supplier in the loop on this.": "pt-p-418-ex2",
    "I play the guitar before bed.": "pt-b-429-ex1",
    "I go to bed early before bed.": "pt-b-429-ex2",
    "Does the ferry to the gym run on Sunday?": "pt-t-451-ex1",
    "Does the tram to the office run on Sunday?": "pt-t-451-ex2",
    "I've looped in the sales team so everyone is on the same page.": "pt-p-419-ex1",
    "I've looped in the project manager so everyone is on the same page.": "pt-p-419-ex2",
    "I get up early after work.": "pt-b-430-ex1",
    "I have breakfast after work.": "pt-b-430-ex2",
    "How long is the ride to the office?": "pt-t-452-ex1",
    "How long is the ride to the mall?": "pt-t-452-ex2",
    "Let me know if you need anything else from me on the contract terms.": "pt-p-420-ex1",
    "Let me know if you need anything else from me on the hiring plan.": "pt-p-420-ex2",
    "I take a shower on Sunday mornings.": "pt-b-431-ex1",
    "I catch the bus on Sunday mornings.": "pt-b-431-ex2",
    "Where can I buy a ticket for downtown?": "pt-t-453-ex1",
    "Where can I buy a ticket for the bus stop?": "pt-t-453-ex2",
    "Please let me know if you need any changes to the budget sheet.": "pt-p-421-ex1",
    "Please let me know if you need any changes to the presentation.": "pt-p-421-ex2",
    "I fix my bike every Friday.": "pt-b-432-ex1",
    "I water the plants every Friday.": "pt-b-432-ex2",
    "Can I buy a ticket on the subway?": "pt-t-454-ex1",
    "Can I buy a ticket on the bus?": "pt-t-454-ex2",
    "I've made the changes you asked for in the report.": "pt-p-422-ex1",
    "I've made the changes you asked for in the contract.": "pt-p-422-ex2",
    "I call a taxi at lunchtime.": "pt-b-433-ex1",
    "I book a table at lunchtime.": "pt-b-433-ex2",
    "Is there a direct taxi to the bus stop?": "pt-t-455-ex1",
    "Is there a direct train to the station?": "pt-t-455-ex2",
    "Could you confirm that you received the invoice?": "pt-p-423-ex1",
    "Could you confirm that you received the agenda?": "pt-p-423-ex2",
    "I check my email after dinner.": "pt-b-434-ex1",
    "I buy groceries after dinner.": "pt-b-434-ex2",
    "Do I need to change ferry at the airport?": "pt-t-456-ex1",
    "Do I need to change tram at the hotel?": "pt-t-456-ex2",
    "Just confirming that I received the budget sheet — thank you.": "pt-p-424-ex1",
    "Just confirming that I received the presentation — thank you.": "pt-p-424-ex2",
    "I take a walk before class.": "pt-b-435-ex1",
    "I watch a movie before class.": "pt-b-435-ex2",
    "How much is the fare to the station?": "pt-t-457-ex1",
    "How much is the fare to the airport?": "pt-t-457-ex2",
    "Thanks for the update on the new project.": "pt-p-425-ex1",
    "Thanks for the update on the budget.": "pt-p-425-ex2",
    "I cook dinner on rainy days.": "pt-b-436-ex1",
    "I do the laundry on rainy days.": "pt-b-436-ex2",
    "Could you take me to the hotel please?": "pt-t-458-ex1",
    "Could you take me to the café please?": "pt-t-458-ex2",
    "Thanks for clarifying the schedule.": "pt-p-426-ex1",
    "Thanks for clarifying the launch date.": "pt-p-426-ex2",
    "I usually walk the dog before breakfast.": "pt-b-437-ex1",
    "I usually study English before breakfast.": "pt-b-437-ex2",
    "How much will it cost to go to the park?": "pt-t-459-ex1",
    "How much will it cost to go to the library?": "pt-t-459-ex2",
    "That makes sense — thanks for explaining the contract terms.": "pt-p-427-ex1",
    "That makes sense — thanks for explaining the hiring plan.": "pt-p-427-ex2",
    "I usually meet a friend after lunch.": "pt-b-438-ex1",
    "I usually clean my room after lunch.": "pt-b-438-ex2",
    "Could you drop me off at the supermarket?": "pt-t-460-ex1",
    "Could you drop me off at the pharmacy?": "pt-t-460-ex2",
    "Could you clarify the new project for me?": "pt-p-428-ex1",
    "Could you clarify the budget for me?": "pt-p-428-ex2",
    "I usually send a text before bed.": "pt-b-439-ex1",
    "I usually pay the bill before bed.": "pt-b-439-ex2",
    "Could you wait for me at the bank?": "pt-t-461-ex1",
    "Could you wait for me at the museum?": "pt-t-461-ex2",
    "Could you send over the details for the schedule?": "pt-p-429-ex1",
    "Could you send over the details for the launch date?": "pt-p-429-ex2",
    "I usually read a book after work.": "pt-b-440-ex1",
    "I usually listen to music after work.": "pt-b-440-ex2",
    "I need to be at the beach by 6 p.m.": "pt-t-462-ex1",
    "I need to be at the gym by 9:30.": "pt-t-462-ex2",
    "I'd like to confirm the details of the contract terms.": "pt-p-430-ex1",
    "I'd like to confirm the details of the hiring plan.": "pt-p-430-ex2",
    "I usually play the guitar on Sunday mornings.": "pt-b-441-ex1",
    "I usually go to bed early on Sunday mornings.": "pt-b-441-ex2",
    "Please wake me up when we reach the office.": "pt-t-463-ex1",
    "Please wake me up when we reach the mall.": "pt-t-463-ex2",
    "Could you share the latest version of the report?": "pt-p-431-ex1",
    "Could you share the latest version of the contract?": "pt-p-431-ex2",
    "I usually get up early every Friday.": "pt-b-442-ex1",
    "I usually have breakfast every Friday.": "pt-b-442-ex2",
    "Could you use the highway to downtown?": "pt-t-464-ex1",
    "Could you use the highway to the bus stop?": "pt-t-464-ex2",
    "I think I'm looking at an old version of the invoice.": "pt-p-432-ex1",
    "I think I'm looking at an old version of the agenda.": "pt-p-432-ex2",
    "I usually take a shower at lunchtime.": "pt-b-443-ex1",
    "I usually catch the bus at lunchtime.": "pt-b-443-ex2",
    "Can you go a little faster?": "pt-t-465-ex1",
    "Can you go a little slower?": "pt-t-465-ex2",
    "Which file should I use for the new project?": "pt-p-433-ex1",
    "Which file should I use for the budget?": "pt-p-433-ex2",
    "I usually fix my bike after dinner.": "pt-b-444-ex1",
    "I usually water the plants after dinner.": "pt-b-444-ex2",
    "Where can I rent a bike?": "pt-t-466-ex1",
    "Where can I rent a car?": "pt-t-466-ex2",
    "I'll summarize our discussion about the schedule in this email.": "pt-p-434-ex1",
    "I'll summarize our discussion about the launch date in this email.": "pt-p-434-ex2",
    "I call a taxi every morning.": "pt-b-445-ex1",
    "I book a table every morning.": "pt-b-445-ex2",
    "How much is it to rent a scooter for a day?": "pt-t-467-ex1",
    "How much is it to rent a van for a day?": "pt-t-467-ex2",
    "Here's a quick summary of what we agreed on the contract terms.": "pt-p-435-ex1",
    "Here's a quick summary of what we agreed on the hiring plan.": "pt-p-435-ex2",
    "I check my email every weekend.": "pt-b-446-ex1",
    "I buy groceries every weekend.": "pt-b-446-ex2",
    "Do I need a license to rent a surfboard?": "pt-t-468-ex1",
    "Do I need a license to rent a kayak?": "pt-t-468-ex2",
    "Please correct me if I've missed anything about the new project.": "pt-p-436-ex1",
    "Please correct me if I've missed anything about the budget.": "pt-p-436-ex2",
    "I take a walk once a week.": "pt-b-447-ex1",
    "I watch a movie once a week.": "pt-b-447-ex2",
    "Is insurance included with a bike?": "pt-t-469-ex1",
    "Is insurance included with a car?": "pt-t-469-ex2",
    "I'll keep this short — just one point about the schedule.": "pt-p-437-ex1",
    "I'll keep this short — just one point about the launch date.": "pt-p-437-ex2",
    "I cook dinner twice a month.": "pt-b-448-ex1",
    "I do the laundry twice a month.": "pt-b-448-ex2",
    "Where should I park a scooter?": "pt-t-470-ex1",
    "Where should I park a van?": "pt-t-470-ex2",
    "I'm writing on behalf of my manager about the budget.": "pt-p-438-ex1",
    "I'm writing on behalf of the client about the schedule.": "pt-p-438-ex2",
    "I walk the dog on weekdays.": "pt-b-449-ex1",
    "I study English on weekdays.": "pt-b-449-ex2",
    "Can I buy a one-day pass here?": "pt-t-471-ex1",
    "Can I buy a round-trip ticket here?": "pt-t-471-ex2",
    "I'm writing to follow up on the budget sheet.": "pt-p-439-ex1",
    "I'm writing to follow up on the presentation.": "pt-p-439-ex2",
    "I meet a friend three times a year.": "pt-b-450-ex1",
    "I clean my room three times a year.": "pt-b-450-ex2",
    "Can I buy a city pass online?": "pt-t-472-ex1",
    "Can I buy a guided tour ticket online?": "pt-t-472-ex2",
    "I'm writing to ask about the contract terms.": "pt-p-440-ex1",
    "I'm writing to ask about the hiring plan.": "pt-p-440-ex2",
    "I send a text after breakfast.": "pt-b-451-ex1",
    "I pay the bill after breakfast.": "pt-b-451-ex2",
    "Can I buy a skip-the-line ticket at the station?": "pt-t-473-ex1",
    "Can I buy a student ticket at the station?": "pt-t-473-ex2",
    "I'm writing to let you know that a small delay came up.": "pt-p-441-ex1",
    "I'm writing to let you know that a misunderstanding came up.": "pt-p-441-ex2",
    "I read a book before dinner.": "pt-b-452-ex1",
    "I listen to music before dinner.": "pt-b-452-ex2",
    "Can I buy an audio guide ticket on the bus?": "pt-t-474-ex1",
    "Can I buy a one-day pass on the bus?": "pt-t-474-ex2",
    "I'm writing to thank you for the report.": "pt-p-442-ex1",
    "I'm writing to thank you for the contract.": "pt-p-442-ex2",
    "I play the guitar every night.": "pt-b-453-ex1",
    "I go to bed early every night.": "pt-b-453-ex2",
    "Can I buy a round-trip ticket at the counter?": "pt-t-475-ex1",
    "Can I buy a city pass at the counter?": "pt-t-475-ex2",
    "Please don't reply to this email — it's just an update on the new project.": "pt-p-443-ex1",
    "Please don't reply to this email — it's just an update on the budget.": "pt-p-443-ex2",
    "I get up early once a month.": "pt-b-454-ex1",
    "I have breakfast once a month.": "pt-b-454-ex2",
    "Does the subway go to the café?": "pt-t-476-ex1",
    "Does the bus go to the park?": "pt-t-476-ex2",
    "No action is needed from you on the schedule — just keeping you posted.": "pt-p-444-ex1",
    "No action is needed from you on the launch date — just keeping you posted.": "pt-p-444-ex2",
    "I take a shower twice a week.": "pt-b-455-ex1",
    "I catch the bus twice a week.": "pt-b-455-ex2",
    "How much is the taxi to the library?": "pt-t-477-ex1",
    "How much is the train to the supermarket?": "pt-t-477-ex2",
    "I'll be out of the office until Monday — please contact the designer if anything is urgent.": "pt-p-445-ex1",
    "I'll be out of the office until Tuesday — please contact the client if anything is urgent.": "pt-p-445-ex2",
    "I fix my bike at noon.": "pt-b-456-ex1",
    "I water the plants at noon.": "pt-b-456-ex2",
    "Where does the ferry to the pharmacy leave from?": "pt-t-478-ex1",
    "Where does the tram to the bank leave from?": "pt-t-478-ex2",
    "I'm back in the office and catching up on the contract terms.": "pt-p-446-ex1",
    "I'm back in the office and catching up on the hiring plan.": "pt-p-446-ex2",
    "I usually call a taxi after a snack.": "pt-b-457-ex1",
    "I usually book a table after brunch.": "pt-b-457-ex2",
    "The subway to the museum leaves at noon.": "pt-t-479-ex1",
    "The bus to the beach leaves at 6 p.m.": "pt-t-479-ex2",
    "Thanks for your patience while I looked into the new project.": "pt-p-447-ex1",
    "Thanks for your patience while I looked into the budget.": "pt-p-447-ex2",
    "I often check my email after breakfast.": "pt-b-458-ex1",
    "I often buy groceries after lunch.": "pt-b-458-ex2",
    "I missed the last taxi to the gym.": "pt-t-480-ex1",
    "I missed the last train to the office.": "pt-t-480-ex2",
    "Sorry for the slow reply — I was busy with the invoice.": "pt-p-448-ex1",
    "Sorry for the slow reply — I was busy with the agenda.": "pt-p-448-ex2",
    "I sometimes take a walk after dinner.": "pt-b-459-ex1",
    "I sometimes watch a movie after a snack.": "pt-b-459-ex2",
    "Is the station the last stop on this line?": "pt-t-481-ex1",
    "Is the airport the last stop on this line?": "pt-t-481-ex2",
    "Here's the information you asked about the schedule.": "pt-p-449-ex1",
    "Here's the information you asked about the launch date.": "pt-p-449-ex2",
    "I never cook dinner after brunch.": "pt-b-460-ex1",
    "I never do the laundry after breakfast.": "pt-b-460-ex2",
    "Could you tell me when to get off for the hotel?": "pt-t-482-ex1",
    "Could you tell me when to get off for the café?": "pt-t-482-ex2",
    "Could you put that in writing for the contract terms?": "pt-p-450-ex1",
    "Could you put that in writing for the hiring plan?": "pt-p-450-ex2",
    "I usually walk the dog before lunch.": "pt-b-461-ex1",
    "I usually study English before dinner.": "pt-b-461-ex2",
    "Do I need to tap my card when I enter the ferry?": "pt-t-483-ex1",
    "Do I need to tap my card when I enter the tram?": "pt-t-483-ex2",
    "I'll put the details of the new project in writing.": "pt-p-451-ex1",
    "I'll put the details of the budget in writing.": "pt-p-451-ex2",
    "I often meet a friend before a snack.": "pt-b-462-ex1",
    "I often clean my room before brunch.": "pt-b-462-ex2",
    "Is there a day pass for the subway in Seoul?": "pt-t-484-ex1",
    "Is there a day pass for the bus in Tokyo?": "pt-t-484-ex2",
    "Please use the subject line the budget sheet for this thread.": "pt-p-452-ex1",
    "Please use the subject line the presentation for this thread.": "pt-p-452-ex2",
    "I sometimes send a text before breakfast.": "pt-b-463-ex1",
    "I sometimes pay the bill before lunch.": "pt-b-463-ex2",
    "How much is a guided tour ticket for Seoul?": "pt-t-485-ex1",
    "How much is a skip-the-line ticket for Tokyo?": "pt-t-485-ex2",
    "Let's move this conversation to email so we have a record of the schedule.": "pt-p-453-ex1",
    "Let's move this conversation to email so we have a record of the launch date.": "pt-p-453-ex2",
    "I never read a book before dinner.": "pt-b-464-ex1",
    "I never listen to music before a snack.": "pt-b-464-ex2",
    "Can I use a student ticket on the bus?": "pt-t-486-ex1",
    "Can I use an audio guide ticket on the taxi?": "pt-t-486-ex2",
    "Could you add the designer to the next email about the budget?": "pt-p-454-ex1",
    "Could you add the client to the next email about the schedule?": "pt-p-454-ex2",
    "I usually play the guitar at 8:30.": "pt-b-465-ex1",
    "I usually go to bed early at noon.": "pt-b-465-ex2",
    "I booked a room for two nights.": "pt-t-487-ex1",
    "I booked a room for three nights.": "pt-t-487-ex2",
    "I've put together a short note on the contract terms for you.": "pt-p-455-ex1",
    "I've put together a short note on the hiring plan for you.": "pt-p-455-ex2",
    "I often get up early at 6 p.m.": "pt-b-466-ex1",
    "I often have breakfast at 9:30.": "pt-b-466-ex2",
    "Is there a room available for four nights?": "pt-t-488-ex1",
    "Is there a room available for five nights?": "pt-t-488-ex2",
    "I hope this answers your question about the new project.": "pt-p-456-ex1",
    "I hope this answers your question about the budget.": "pt-p-456-ex2",
    "I sometimes take a shower at midnight.": "pt-b-467-ex1",
    "I sometimes catch the bus at 5:15.": "pt-b-467-ex2",
    "I'd like a room with a hairdryer.": "pt-t-489-ex1",
    "I'd like a room with a safe.": "pt-t-489-ex2",
    "If anything is still unclear about the schedule, just ask.": "pt-p-457-ex1",
    "If anything is still unclear about the launch date, just ask.": "pt-p-457-ex2",
    "I always fix my bike at 10 a.m.": "pt-b-468-ex1",
    "I always water the plants at 7 a.m.": "pt-b-468-ex2",
    "Is early check-in possible at 7 a.m.?": "pt-t-490-ex1",
    "Is early check-in possible at 8:30?": "pt-t-490-ex2",
    "Thanks again for your help with the contract terms.": "pt-p-458-ex1",
    "Thanks again for your help with the hiring plan.": "pt-p-458-ex2",
    "I usually call a taxi on Sundays.": "pt-b-469-ex1",
    "I usually book a table on Mondays.": "pt-b-469-ex2",
    "Is late check-out possible until noon?": "pt-t-491-ex1",
    "Is late check-out possible until 6 p.m.?": "pt-t-491-ex2",
    "Looking forward to hearing your thoughts on the report.": "pt-p-459-ex1",
    "Looking forward to hearing your thoughts on the contract.": "pt-p-459-ex2",
    "I often check my email on Tuesdays.": "pt-b-470-ex1",
    "I often buy groceries on Wednesdays.": "pt-b-470-ex2",
    "Is breakfast served at 9:30?": "pt-t-492-ex1",
    "Is breakfast served at midnight?": "pt-t-492-ex2",
    "Looking forward to working with you on the new project.": "pt-p-460-ex1",
    "Looking forward to working with you on the budget.": "pt-p-460-ex2",
    "I sometimes take a walk on Thursdays.": "pt-b-471-ex1",
    "I sometimes watch a movie on Fridays.": "pt-b-471-ex2",
    "Is breakfast served in the park?": "pt-t-493-ex1",
    "Is breakfast served in the library?": "pt-t-493-ex2",
    "Best regards from the supplier.": "pt-p-461-ex1",
    "Best regards from the sales team.": "pt-p-461-ex2",
    "I never cook dinner on Saturdays.": "pt-b-472-ex1",
    "I never do the laundry on Sundays.": "pt-b-472-ex2",
    "Could I get a wake-up call at 5:15?": "pt-t-494-ex1",
    "Could I get a wake-up call at 10 a.m.?": "pt-t-494-ex2",
    "Do you have this in large?": "pt-b-549-ex1",
    "Do you have a smaller size one?": "pt-b-550-ex1",
    "Do you have a bigger size one?": "pt-b-550-ex2",
    "Could I get an extra towel for the room?": "pt-t-495-ex1",
    "Could I get an extra pillow for the room?": "pt-t-495-ex2",
    "Please let me know your availability for the invoice.": "pt-p-462-ex1",
    "Please let me know your availability for the agenda.": "pt-p-462-ex2",
    "I'd like the cream one.": "pt-b-551-ex1",
    "I'd like the bright red one.": "pt-b-551-ex2",
    "Could you send blanket up to my room?": "pt-t-496-ex1",
    "Could you send hanger up to my room?": "pt-t-496-ex2",
    "I'll send a calendar invite for the schedule.": "pt-p-463-ex1",
    "I'll send a calendar invite for the launch date.": "pt-p-463-ex2",
    "I'm looking for a soft pink notebook.": "pt-b-552-ex1",
    "I'm looking for a mustard yellow watch.": "pt-b-552-ex2",
    "Could I change to a double room?": "pt-t-497-ex1",
    "Could I change to a quiet room?": "pt-t-497-ex2",
    "Could you send a calendar invite for our chat about the contract terms?": "pt-p-464-ex1",
    "Could you send a calendar invite for our chat about the hiring plan?": "pt-p-464-ex2",
    "Which phone is lighter?": "pt-b-553-ex1",
    "Which bag is heavier?": "pt-b-553-ex2",
    "Is there a room with a view available tonight?": "pt-t-498-ex1",
    "Is there a non-smoking room available tonight?": "pt-t-498-ex2",
    "I've sent the invite for our meeting about the new project.": "pt-p-465-ex1",
    "I've sent the invite for our meeting about the budget.": "pt-p-465-ex2",
    "Whose jacket is this?": "pt-b-554-ex1",
    "Whose camera is this?": "pt-b-554-ex2",
    "How much is a twin room per night?": "pt-t-499-ex1",
    "How much is a corner room per night?": "pt-t-499-ex2",
    "Could you resend the budget sheet to my email? I can't open it.": "pt-p-466-ex1",
    "Could you resend the presentation to my email? I can't open it.": "pt-p-466-ex2",
    "This is my sister 's bag.": "pt-b-555-ex1",
    "This is my brother 's jacket.": "pt-b-555-ex2",
    "Is the double room quiet?": "pt-t-500-ex1",
    "Is the quiet room quiet?": "pt-t-500-ex2",
    "Is there a deadline for the schedule that I should know about?": "pt-p-467-ex1",
    "Is there a deadline for the launch date that I should know about?": "pt-p-467-ex2",
    "This chair is for my cousin.": "pt-b-556-ex1",
    "This lamp is for my sister.": "pt-b-556-ex2",
    "Is there a mini fridge in the room?": "pt-t-501-ex1",
    "Is there a coffee maker in the room?": "pt-t-501-ex2",
    "I've noted the deadline for the contract terms in my calendar.": "pt-p-468-ex1",
    "I've noted the deadline for the hiring plan in my calendar.": "pt-p-468-ex2",
    "The table is on the counter.": "pt-b-557-ex1",
    "The bottle is on the bed.": "pt-b-557-ex2",
    "Is the Wi-Fi tired in the room?": "pt-t-502-ex1",
    "Is the Wi-Fi hungry in the room?": "pt-t-502-ex2",
    "Let's keep emails about the new project short and clear.": "pt-p-469-ex1",
    "Let's keep emails about the budget short and clear.": "pt-p-469-ex2",
    "Where is my wallet?": "pt-b-558-ex1",
    "Where is my phone?": "pt-b-558-ex2",
    "Is there a supermarket near the hotel?": "pt-t-503-ex2",
    "Could you confirm the spelling of Mina for the contract?": "pt-p-470-ex1",
    "Could you confirm the spelling of Daniel for the invoice?": "pt-p-470-ex2",
    "I can't find my passport.": "pt-b-559-ex1",
    "I can't find my umbrella.": "pt-b-559-ex2",
    "Can I store my luggage until 7 a.m.?": "pt-t-504-ex1",
    "Can I store my luggage until 8:30?": "pt-t-504-ex2",
    "Hello Sofia, I hope this is a good time to write about the launch date.": "pt-p-471-ex1",
    "Hello Alex, I hope this is a good time to write about the contract terms.": "pt-p-471-ex2",
    "Have you seen my charger?": "pt-b-560-ex1",
    "Have you seen my keys?": "pt-b-560-ex2",
    "Could you call a taxi to the supermarket?": "pt-t-505-ex1",
    "Could you call a taxi to the pharmacy?": "pt-t-505-ex2",
    "Hi Hana, thanks for sending over the presentation.": "pt-p-472-ex1",
    "Hi Joon, thanks for sending over the report.": "pt-p-472-ex2",
    "I put my glasses on the wall.": "pt-b-561-ex1",
    "I put my backpack on the table.": "pt-b-561-ex2",
    "Could you book a city tour for us at the front desk?": "pt-t-506-ex1",
    "Could you book a guided hike for us at the front desk?": "pt-t-506-ex2",
    "Let's set up a meeting to discuss the schedule.": "pt-p-473-ex1",
    "Let's set up a meeting to discuss the launch date.": "pt-p-473-ex2",
    "I left my headphones on the desk.": "pt-b-562-ex1",
    "I left my notebook on the shelf.": "pt-b-562-ex2",
    "Is there a shuttle to the bank?": "pt-t-507-ex1",
    "Is there a shuttle to the museum?": "pt-t-507-ex2",
    "Can we schedule a meeting about the contract terms for Monday?": "pt-p-474-ex1",
    "Can we schedule a meeting about the hiring plan for Tuesday?": "pt-p-474-ex2",
    "I'm waiting for my best friend outside.": "pt-b-563-ex1",
    "I'm waiting for my mom outside.": "pt-b-563-ex2",
    "What time does the shuttle leave for the beach?": "pt-t-508-ex1",
    "What time does the shuttle leave for the gym?": "pt-t-508-ex2",
    "Could we meet on Wednesday to review the agenda?": "pt-p-475-ex1",
    "Could we meet on Thursday to review the budget sheet?": "pt-p-475-ex2",
    "I'm looking for my wallet.": "pt-b-564-ex1",
    "I'm looking for my phone.": "pt-b-564-ex2",
    "I think the sink is leaking.": "pt-t-509-ex1",
    "I think the Wi-Fi is slow.": "pt-t-509-ex2",
    "Could we meet in Room A at 8:30?": "pt-p-476-ex1",
    "Could we meet in the big conference room at noon?": "pt-p-476-ex2",
    "I'm worried about my passport.": "pt-b-565-ex1",
    "I'm worried about my umbrella.": "pt-b-565-ex2",
    "Sorry to bother you, but the AC isn't working.": "pt-t-510-ex1",
    "Sorry to bother you, but the room key doesn't work.": "pt-t-510-ex2",
    "I'll join the 3rd-floor meeting room a few minutes early.": "pt-p-477-ex1",
    "I'll join the online call a few minutes early.": "pt-p-477-ex2",
    "I'm happy with my charger.": "pt-b-566-ex1",
    "I'm happy with my keys.": "pt-b-566-ex2",
    "Could I get another room because the TV has no signal.": "pt-t-511-ex1",
    "Could I get another room because there's no hot water.": "pt-t-511-ex2",
    "Is the café downstairs still available at midnight?": "pt-p-478-ex1",
    "Is the lobby still available at 5:15?": "pt-p-478-ex2",
    "I'm tired of bibimbap.": "pt-b-567-ex1",
    "I'm tired of spicy noodles.": "pt-b-567-ex2",
    "I'd like to extend my stay until Monday.": "pt-t-512-ex1",
    "I'd like to extend my stay until Tuesday.": "pt-t-512-ex2",
    "Sorry, I'm having trouble connecting to Room A.": "pt-p-479-ex1",
    "Sorry, I'm having trouble connecting to the big conference room.": "pt-p-479-ex2",
    "I'm excited about the meeting.": "pt-b-568-ex1",
    "I'm excited about the concert.": "pt-b-568-ex2",
    "Can I add six more nights?": "pt-t-513-ex1",
    "Can I add two more nights?": "pt-t-513-ex2",
    "Can you hear me well in the 3rd-floor meeting room?": "pt-p-480-ex1",
    "Can you hear me well in the online call?": "pt-p-480-ex2",
    "I'm nervous about the wedding.": "pt-b-569-ex1",
    "I'm nervous about the party.": "pt-b-569-ex2",
    "Should I leave the room key at the front desk?": "pt-t-514-ex1",
    "Should I leave the room key at the lobby?": "pt-t-514-ex2",
    "Let me share my screen showing the report.": "pt-p-481-ex1",
    "Let me share my screen showing the contract.": "pt-p-481-ex2",
    "Are you ready for the interview?": "pt-b-570-ex1",
    "Are you ready for the exam?": "pt-b-570-ex2",
    "Could you bring adapter to room 302?": "pt-t-515-ex1",
    "Could you bring bottle of water to room 302?": "pt-t-515-ex2",
    "Can everyone see the invoice on the screen?": "pt-p-482-ex1",
    "Can everyone see the agenda on the screen?": "pt-p-482-ex2",
    "How was the game?": "pt-b-571-ex1",
    "How was the trip?": "pt-b-571-ex2",
    "Does the room face the office?": "pt-t-516-ex1",
    "Does the room face the mall?": "pt-t-516-ex2",
    "Let's move to the next point on the budget sheet.": "pt-p-483-ex1",
    "Let's move to the next point on the presentation.": "pt-p-483-ex2",
    "How was grilled salmon?": "pt-b-572-ex1",
    "How was a veggie burger?": "pt-b-572-ex2",
    "Is there a deposit for an iron rental?": "pt-t-517-ex1",
    "Is there a deposit for air conditioning rental?": "pt-t-517-ex2",
    "Could we go back to the point about the new project?": "pt-p-484-ex1",
    "Could we go back to the point about the budget?": "pt-p-484-ex2",
    "How was your breakfast?": "pt-b-573-ex1",
    "How was your lunch?": "pt-b-573-ex2",
    "Could I borrow toilet paper from the concierge desk?": "pt-t-518-ex1",
    "Could I borrow towel from the front desk?": "pt-t-518-ex2",
    "Let's come back to the schedule at the end if we have time.": "pt-p-485-ex1",
    "Let's come back to the launch date at the end if we have time.": "pt-p-485-ex2",
    "What did you think of the presentation?": "pt-b-574-ex1",
    "What did you think of the workshop?": "pt-b-574-ex2",
    "Does the hotel have a hairdryer for guests?": "pt-t-519-ex1",
    "Does the hotel have a safe for guests?": "pt-t-519-ex2",
    "We're running a bit behind on the contract terms.": "pt-p-486-ex1",
    "We're running a bit behind on the hiring plan.": "pt-p-486-ex2",
    "What did you think of fried rice?": "pt-b-575-ex1",
    "What did you think of chicken soup?": "pt-b-575-ex2",
    "Could you keep my luggage after check-out until noon?": "pt-t-520-ex1",
    "Could you keep my luggage after check-out until 6 p.m.?": "pt-t-520-ex2",
    "Let's keep this part of the new project short.": "pt-p-487-ex1",
    "Let's keep this part of the budget short.": "pt-p-487-ex2",
    "Did you enjoy the meeting?": "pt-b-576-ex1",
    "Did you enjoy the concert?": "pt-b-576-ex2",
    "I'd like to check out of room 302 before 9:30.": "pt-t-521-ex1",
    "I'd like to check out of room 302 before midnight.": "pt-t-521-ex2",
    "Could I add a quick point about the schedule?": "pt-p-488-ex1",
    "Could I add a quick point about the launch date?": "pt-p-488-ex2",
    "Where did you buy a new laptop?": "pt-b-577-ex1",
    "Where did you buy an umbrella?": "pt-b-577-ex2",
    "Could I get a receipt sent to my email for thirty minutes?": "pt-t-522-ex1",
    "Could I get a receipt sent to my email for twenty minutes?": "pt-t-522-ex2",
    "Who would like to start on the contract terms?": "pt-p-489-ex1",
    "Who would like to start on the hiring plan?": "pt-p-489-ex2",
    "How much was a parking spot?": "pt-b-578-ex1",
    "How much was a charger?": "pt-b-578-ex2",
    "Could you explain the deposit for pillow?": "pt-t-523-ex1",
    "Could you explain the deposit for blanket?": "pt-t-523-ex2",
    "What are your thoughts on the new project, Leo?": "pt-p-490-ex1",
    "What are your thoughts on the budget, Yuna?": "pt-p-490-ex2",
    "I really love reading books.": "pt-b-579-ex1",
    "I really love listening to music.": "pt-b-579-ex2",
    "Could I get a table by the window?": "pt-t-524-ex1",
    "Could I get a table by the door?": "pt-t-524-ex2",
    "I'd like to hear more from the project manager about the hiring plan.": "pt-p-491-ex1",
    "I'd like to hear more from the designer about the new project.": "pt-p-491-ex2",
    "I love playing the guitar.": "pt-b-580-ex1",
    "I love getting up early.": "pt-b-580-ex2",
    "What's inside bibimbap?": "pt-t-525-ex1",
    "What's inside spicy noodles?": "pt-t-525-ex2",
    "Could we hear an update on the schedule from the supplier?": "pt-p-492-ex1",
    "Could we hear an update on the launch date from the sales team?": "pt-p-492-ex2",
    "I enjoy having breakfast.": "pt-b-581-ex1",
    "I enjoy taking a shower.": "pt-b-581-ex2",
    "Does grilled salmon contain sugar?": "pt-t-526-ex1",
    "Does a veggie burger contain onions?": "pt-t-526-ex2",
    "Let's give the client five minutes to walk us through the contract.": "pt-p-493-ex1",
    "Let's give the supplier five minutes to walk us through the invoice.": "pt-p-493-ex2",
    "I don't mind calling a taxi.": "pt-b-582-ex1",
    "I don't mind booking a table.": "pt-b-582-ex2",
    "Is fried rice very spicy?": "pt-t-527-ex1",
    "Is chicken soup very spicy?": "pt-t-527-ex2",
    "Maybe I missed it — could you repeat the part about the contract terms?": "pt-p-494-ex1",
    "Maybe I missed it — could you repeat the part about the hiring plan?": "pt-p-494-ex2",
    "I can't stand checking my email.": "pt-b-583-ex1",
    "I can't stand buying groceries.": "pt-b-583-ex2",
    "Could I get a cheese pizza without eggs?": "pt-t-528-ex1",
    "Could I get beef tacos without shellfish?": "pt-t-528-ex2",
    "So, if I understand correctly, the next step is the report.": "pt-p-495-ex1",
    "So, if I understand correctly, the next step is the contract.": "pt-p-495-ex2",
    "I hate taking a walk.": "pt-b-584-ex1",
    "I hate watching movies.": "pt-b-584-ex2",
    "Could I get pancakes with chili on the side?": "pt-t-529-ex1",
    "Could I get fresh salad with garlic on the side?": "pt-t-529-ex2",
    "To summarize, we agreed to approve the request before our next meeting.": "pt-p-496-ex1",
    "To summarize, we agreed to confirm the details before our next meeting.": "pt-p-496-ex2",
    "I kind of like cooking dinner.": "pt-b-585-ex1",
    "I kind of like doing the laundry.": "pt-b-585-ex2",
    "Could I get an extra side of dumplings?": "pt-t-530-ex1",
    "Could I get an extra side of ramen?": "pt-t-530-ex2",
    "Let's write down the action items for the new project.": "pt-p-497-ex1",
    "Let's write down the action items for the budget.": "pt-p-497-ex2",
    "I really don't like walking the dog.": "pt-b-586-ex1",
    "I really don't like studying English.": "pt-b-586-ex2",
    "What do you recommend for breakfast?": "pt-t-531-ex1",
    "What do you recommend for lunch?": "pt-t-531-ex2",
    "I'll take notes during the meeting about the schedule.": "pt-p-498-ex1",
    "I'll take notes during the meeting about the launch date.": "pt-p-498-ex2",
    "I'm good at meeting friends.": "pt-b-587-ex1",
    "I'm good at cleaning my room.": "pt-b-587-ex2",
    "Could I get bibimbap well done?": "pt-t-532-ex1",
    "Could I get spicy noodles well done?": "pt-t-532-ex2",
    "I'll send out the meeting notes on the contract terms after this call.": "pt-p-499-ex1",
    "I'll send out the meeting notes on the hiring plan after this call.": "pt-p-499-ex2",
    "I'm great at sending texts.": "pt-b-588-ex1",
    "I'm great at paying bills.": "pt-b-588-ex2",
    "Could I get grilled salmon with less salt?": "pt-t-533-ex1",
    "Could I get a veggie burger with less salt?": "pt-t-533-ex2",
    "Who is responsible for the invoice?": "pt-p-500-ex1",
    "Who is responsible for the agenda?": "pt-p-500-ex2",
    "I'm not great at reading books.": "pt-b-589-ex1",
    "I'm not great at listening to music.": "pt-b-589-ex2",
    "Is fried rice available today?": "pt-t-534-ex1",
    "Is chicken soup available today?": "pt-t-534-ex2",
    "I think the sales team is handling the agenda.": "pt-p-501-ex1",
    "I think the project manager is handling the budget sheet.": "pt-p-501-ex2",
    "I'm terrible at playing the guitar.": "pt-b-590-ex1",
    "I'm terrible at getting up early.": "pt-b-590-ex2",
    "Is a cheese pizza available in the morning?": "pt-t-535-ex1",
    "Is beef tacos available in the morning?": "pt-t-535-ex2",
    "Let's put a pin in the new project and come back next week.": "pt-p-502-ex1",
    "Let's put a pin in the budget and come back next week.": "pt-p-502-ex2",
    "I'm pretty good at having breakfast.": "pt-b-591-ex1",
    "I'm pretty good at taking a shower.": "pt-b-591-ex2",
    "Is pancakes available for lunch?": "pt-t-536-ex1",
    "Is fresh salad available for lunch?": "pt-t-536-ex2",
    "Can we close the meeting with a quick review of the budget sheet?": "pt-p-503-ex1",
    "Can we close the meeting with a quick review of the presentation?": "pt-p-503-ex2",
    "I'm okay at calling a taxi.": "pt-b-592-ex1",
    "I'm okay at booking a table.": "pt-b-592-ex2",
    "Is dumplings available after 6 p.m.?": "pt-t-537-ex1",
    "Is ramen available after 6 p.m.?": "pt-t-537-ex2",
    "Thanks everyone for joining the meeting about the schedule.": "pt-p-504-ex1",
    "Thanks everyone for joining the meeting about the launch date.": "pt-p-504-ex2",
    "I'm awesome at checking my email.": "pt-b-593-ex1",
    "I'm awesome at buying groceries.": "pt-b-593-ex2",
    "Is bibimbap available on the weekend?": "pt-t-538-ex1",
    "Is spicy noodles available on the weekend?": "pt-t-538-ex2",
    "Thank you for a very productive meeting on the contract terms.": "pt-p-505-ex1",
    "Thank you for a very productive meeting on the hiring plan.": "pt-p-505-ex2",
    "I'm good at soccer.": "pt-b-594-ex1",
    "I'm good at tennis.": "pt-b-594-ex2",
    "What kind of an iced americano do you have?": "pt-t-539-ex1",
    "What kind of a green tea do you have?": "pt-t-539-ex2",
    "That was a useful discussion about the new project.": "pt-p-506-ex1",
    "That was a useful discussion about the budget.": "pt-p-506-ex2",
    "I'm not bad at badminton.": "pt-b-595-ex1",
    "I'm not bad at swimming.": "pt-b-595-ex2",
    "Could I get a smoothie with a snack?": "pt-t-540-ex1",
    "Could I get a glass of water with brunch?": "pt-t-540-ex2",
    "Let's gather the feedback on the report by Sunday.": "pt-p-507-ex1",
    "Let's gather the feedback on the contract by Monday.": "pt-p-507-ex2",
    "I'm terrible at basketball.": "pt-b-596-ex1",
    "I'm terrible at running.": "pt-b-596-ex2",
    "Could I get a hot chocolate without ice?": "pt-t-541-ex1",
    "Could I get fresh orange juice without ice?": "pt-t-541-ex2",
    "Should we invite the designer to the next meeting about the hiring plan?": "pt-p-508-ex1",
    "Should we invite the client to the next meeting about the new project?": "pt-p-508-ex2",
    "I'm great at cycling.": "pt-b-597-ex1",
    "I'm great at baseball.": "pt-b-597-ex2",
    "Could I get a latte hot?": "pt-t-542-ex1",
    "Could I get a lemonade hot?": "pt-t-542-ex2",
    "I'd like to invite the supplier to join the discussion about the budget.": "pt-p-509-ex1",
    "I'd like to invite the sales team to join the discussion about the schedule.": "pt-p-509-ex2",
    "I'm interested in bouldering.": "pt-b-598-ex1",
    "I'm interested in photography.": "pt-b-598-ex2",
    "Could I get an iced americano iced?": "pt-t-543-ex1",
    "Could I get a green tea iced?": "pt-t-543-ex2",
    "Is it okay if the project manager joins the call about the launch date?": "pt-p-510-ex1",
    "Is it okay if the designer joins the call about the contract terms?": "pt-p-510-ex2",
    "I'm a big fan of baking.": "pt-b-599-ex1",
    "I'm a big fan of basketball.": "pt-b-599-ex2",
    "Is a smoothie refillable?": "pt-t-544-ex1",
    "Is a glass of water refillable?": "pt-t-544-ex2",
    "Could we keep the meeting on the schedule to thirty minutes?": "pt-p-511-ex1",
    "Could we keep the meeting on the launch date to thirty minutes?": "pt-p-511-ex2",
    "I prefer painting to hiking.": "pt-b-600-ex1",
    "I prefer hiking to video games.": "pt-b-600-ex2",
    "Could we move to another table near the garden?": "pt-t-545-ex1",
    "Could we move to another table near the street?": "pt-t-545-ex2",
    "Let's move our meeting about the contract terms to Tuesday.": "pt-p-512-ex1",
    "Let's move our meeting about the hiring plan to Wednesday.": "pt-p-512-ex2",
    "I prefer a cheese pizza to beef tacos.": "pt-b-601-ex1",
    "I prefer beef tacos to pancakes.": "pt-b-601-ex2",
    "Could we get three menus, please?": "pt-t-546-ex1",
    "Could we get four menus, please?": "pt-t-546-ex2",
    "I need to leave a little early for something related to the invoice.": "pt-p-513-ex1",
    "I need to leave a little early for something related to the agenda.": "pt-p-513-ex2",
    "I'd rather send a text than pay the bill today.": "pt-b-602-ex1",
    "I'd rather pay the bill than read a book today.": "pt-b-602-ex2",
    "Do you have a kids menu for dinner?": "pt-t-547-ex1",
    "Do you have a kids menu for a snack?": "pt-t-547-ex2",
    "Thanks for having me in the meeting about the new project.": "pt-p-514-ex1",
    "Thanks for having me in the meeting about the budget.": "pt-p-514-ex2",
    "I'm in the mood for pancakes.": "pt-b-603-ex1",
    "I'm in the mood for fresh salad.": "pt-b-603-ex2",
    "Could I order grilled salmon to share?": "pt-t-548-ex1",
    "Could I order a veggie burger to share?": "pt-t-548-ex2",
    "Could you send the deck for the schedule after the meeting?": "pt-p-515-ex1",
    "Could you send the deck for the launch date after the meeting?": "pt-p-515-ex2",
    "I don't really like dumplings.": "pt-b-604-ex1",
    "I don't really like ramen.": "pt-b-604-ex2",
    "Is the fried rice portion big enough to share?": "pt-t-549-ex1",
    "Is the chicken soup portion big enough to share?": "pt-t-549-ex2",
    "I'll share the recording of the meeting about the contract terms.": "pt-p-516-ex1",
    "I'll share the recording of the meeting about the hiring plan.": "pt-p-516-ex2",
    "I really want to try bibimbap.": "pt-b-605-ex1",
    "I really want to try spicy noodles.": "pt-b-605-ex2",
    "Could I have the sauce on the side with a cheese pizza?": "pt-t-550-ex1",
    "Could I have the sauce on the side with beef tacos?": "pt-t-550-ex2",
    "Is the meeting about the new project recorded?": "pt-p-517-ex1",
    "Is the meeting about the budget recorded?": "pt-p-517-ex2",
    "Do you like grilled salmon?": "pt-b-606-ex1",
    "Do you like a veggie burger?": "pt-b-606-ex2",
    "Could I get a takeaway box for pancakes?": "pt-t-551-ex1",
    "Could I get a takeaway box for fresh salad?": "pt-t-551-ex2",
    "Could we start with a quick round of introductions for the schedule?": "pt-p-518-ex1",
    "Could we start with a quick round of introductions for the launch date?": "pt-p-518-ex2",
    "Do you like an iced americano?": "pt-b-607-ex1",
    "Do you like a green tea?": "pt-b-607-ex2",
    "Could I get the bill split by five?": "pt-t-552-ex1",
    "Could I get the bill split by six?": "pt-t-552-ex2",
    "Let's make a decision on the contract terms by Sunday.": "pt-p-519-ex1",
    "Let's make a decision on the hiring plan by Monday.": "pt-p-519-ex2",
    "Do you like golf?": "pt-b-608-ex1",
    "Do you like taekwondo?": "pt-b-608-ex2",
    "Is service included in dumplings?": "pt-t-553-ex1",
    "Is service included in ramen?": "pt-t-553-ex2",
    "I think we need more information before deciding on the new project.": "pt-p-520-ex1",
    "I think we need more information before deciding on the budget.": "pt-p-520-ex2",
    "Do you like video games?": "pt-b-609-ex1",
    "Do you like gardening?": "pt-b-609-ex2",
    "Could I get a receipt for brunch?": "pt-t-554-ex1",
    "Could I get a receipt for breakfast?": "pt-t-554-ex2",
    "Could the client share the numbers for the hiring plan before we decide?": "pt-p-521-ex1",
    "Could the supplier share the numbers for the new project before we decide?": "pt-p-521-ex2",
    "Would you like a smoothie?": "pt-b-610-ex1",
    "Would you like a glass of water?": "pt-b-610-ex2",
    "Is bibimbap made to order?": "pt-t-555-ex1",
    "Is spicy noodles made to order?": "pt-t-555-ex2",
    "We'll need input from the sales team on the budget.": "pt-p-522-ex1",
    "We'll need input from the project manager on the schedule.": "pt-p-522-ex2",
    "Would you like fried rice?": "pt-b-611-ex1",
    "Would you like chicken soup?": "pt-b-611-ex2",
    "What's the soup of Wednesday?": "pt-t-556-ex1",
    "What's the soup of Thursday?": "pt-t-556-ex2",
    "Let's take this discussion about the schedule offline.": "pt-p-523-ex1",
    "Let's take this discussion about the launch date offline.": "pt-p-523-ex2",
    "Which do you prefer, a cheese pizza or beef tacos?": "pt-b-612-ex1",
    "Which do you prefer, beef tacos or pancakes?": "pt-b-612-ex2",
    "Do you have any specials for lunch?": "pt-t-557-ex1",
    "Do you have any specials for dinner?": "pt-t-557-ex2",
    "Could we do a quick follow-up call on the contract terms tomorrow?": "pt-p-524-ex1",
    "Could we do a quick follow-up call on the hiring plan tomorrow?": "pt-p-524-ex2",
    "Which do you prefer, a hot chocolate or fresh orange juice?": "pt-b-613-ex1",
    "Which do you prefer, fresh orange juice or a latte?": "pt-b-613-ex2",
    "Could I get a spoon for grilled salmon?": "pt-t-558-ex1",
    "Could I get a spoon for a veggie burger?": "pt-t-558-ex2",
    "I have a hard stop at 7 a.m. because of the contract.": "pt-p-525-ex1",
    "I have a hard stop at 8:30 because of the invoice.": "pt-p-525-ex2",
    "What's your favorite music?": "pt-b-614-ex1",
    "What's your favorite food?": "pt-b-614-ex2",
    "Is there a wait for two people?": "pt-t-559-ex1",
    "Is there a wait for three people?": "pt-t-559-ex2",
    "Are we still on for the meeting about the new project on Monday?": "pt-p-526-ex1",
    "Are we still on for the meeting about the budget on Tuesday?": "pt-p-526-ex2",
    "What kind of movie do you like?": "pt-b-615-ex1",
    "What kind of sport do you like?": "pt-b-615-ex2",
    "Could I change my order to fried rice?": "pt-t-560-ex1",
    "Could I change my order to chicken soup?": "pt-t-560-ex2",
    "Just confirming our meeting about the schedule on Wednesday.": "pt-p-527-ex1",
    "Just confirming our meeting about the launch date on Thursday.": "pt-p-527-ex2",
    "I watch skiing on TV.": "pt-b-616-ex1",
    "I watch yoga on TV.": "pt-b-616-ex2",
    "Sorry, I ordered a cheese pizza, not this.": "pt-t-561-ex1",
    "Sorry, I ordered beef tacos, not this.": "pt-t-561-ex2",
    "I'm looking forward to our meeting on the contract terms.": "pt-p-528-ex1",
    "I'm looking forward to our meeting on the hiring plan.": "pt-p-528-ex2",
    "I don't watch soccer.": "pt-b-617-ex1",
    "I don't watch tennis.": "pt-b-617-ex2",
    "Could I get pancakes a little less bland?": "pt-t-562-ex1",
    "Could I get fresh salad a little less greasy?": "pt-t-562-ex2",
    "Could you send the agenda for the new project ahead of time?": "pt-p-529-ex1",
    "Could you send the agenda for the budget ahead of time?": "pt-p-529-ex2",
    "I play badminton after class.": "pt-b-618-ex1",
    "I play swimming in the morning.": "pt-b-618-ex2",
    "Does dumplings taste very fresh?": "pt-t-563-ex1",
    "Does ramen taste very salty?": "pt-t-563-ex2",
    "I've added the schedule to the agenda.": "pt-p-530-ex1",
    "I've added the launch date to the agenda.": "pt-p-530-ex2",
    "I'm not good at basketball.": "pt-b-619-ex1",
    "I'm not good at running.": "pt-b-619-ex2",
    "Could I try a little of bibimbap first?": "pt-t-564-ex1",
    "Could I try a little of spicy noodles first?": "pt-t-564-ex2",
    "Is the contract terms on the agenda for Thursday?": "pt-p-531-ex1",
    "Is the hiring plan on the agenda for Friday?": "pt-p-531-ex2",
    "Are you good at cycling?": "pt-b-620-ex1",
    "Are you good at baseball?": "pt-b-620-ex2",
    "Is grilled salmon fresh today?": "pt-t-565-ex1",
    "Is a veggie burger fresh today?": "pt-t-565-ex2",
    "Could we schedule a call about the new project for 8:30?": "pt-p-532-ex1",
    "Could we schedule a call about the budget for noon?": "pt-p-532-ex2",
    "Let's talk about book.": "pt-b-621-ex1",
    "Let's talk about color.": "pt-b-621-ex2",
    "Could I get a recommendation for a hot chocolate?": "pt-t-566-ex1",
    "Could I get a recommendation for fresh orange juice?": "pt-t-566-ex2",
    "Would noon work for a quick call about the launch date?": "pt-p-533-ex1",
    "Would 6 p.m. work for a quick call about the contract terms?": "pt-p-533-ex2",
    "I'd like to try playing the piano.": "pt-b-622-ex1",
    "I'd like to try cooking Korean food.": "pt-b-622-ex2",
    "Do you have a latte without sugar?": "pt-t-567-ex1",
    "Do you have a lemonade without sugar?": "pt-t-567-ex2",
    "Does Friday at midnight work for everyone?": "pt-p-534-ex1",
    "Does Saturday at 5:15 work for everyone?": "pt-p-534-ex2",
    "I've never tried pancakes.": "pt-b-623-ex1",
    "I've never tried fresh salad.": "pt-b-623-ex2",
    "Could I get an iced americano with less sugar?": "pt-t-568-ex1",
    "Could I get a green tea with less sugar?": "pt-t-568-ex2",
    "Can we move our call about the schedule to Monday?": "pt-p-535-ex1",
    "Can we move our call about the launch date to Tuesday?": "pt-p-535-ex2",
    "I've never tried learning Japanese.": "pt-b-624-ex1",
    "I've never tried making videos.": "pt-b-624-ex2",
    "What time does the kitchen close for a snack?": "pt-t-569-ex1",
    "What time does the kitchen close for brunch?": "pt-t-569-ex2",
    "I need to reschedule our meeting about the contract terms to Wednesday.": "pt-p-536-ex1",
    "I need to reschedule our meeting about the hiring plan to Thursday.": "pt-p-536-ex2",
    "I can read a book very well.": "pt-b-625-ex1",
    "I can listen to music very well.": "pt-b-625-ex2",
    "Could we get the table cleaned before breakfast?": "pt-t-570-ex1",
    "Could we get the table cleaned before lunch?": "pt-t-570-ex2",
    "Could we push the deadline for the budget sheet to Thursday?": "pt-p-537-ex1",
    "Could we push the deadline for the presentation to Friday?": "pt-p-537-ex2",
    "I can't play the guitar very well.": "pt-b-626-ex1",
    "I can't go to bed early very well.": "pt-b-626-ex2",
    "Do you take reservations for four people?": "pt-t-571-ex1",
    "Do you take reservations for five people?": "pt-t-571-ex2",
    "Is it possible to move the deadline for the report by a week?": "pt-p-538-ex1",
    "Is it possible to move the deadline for the contract by a week?": "pt-p-538-ex2",
    "Can you get up early for me?": "pt-b-627-ex1",
    "Can you have breakfast for me?": "pt-b-627-ex2",
    "Could I book a table for six at 10 a.m.?": "pt-t-572-ex1",
    "Could I book a table for two at 7 a.m.?": "pt-t-572-ex2",
    "I'm afraid I have a conflict at 9:30 for the hiring plan.": "pt-p-539-ex1",
    "I'm afraid I have a conflict at midnight for the new project.": "pt-p-539-ex2",
    "Could you take a shower again?": "pt-b-628-ex1",
    "Could you catch the bus again?": "pt-b-628-ex2",
    "Is it okay to bring fried rice in?": "pt-t-573-ex1",
    "Is it okay to bring chicken soup in?": "pt-t-573-ex2",
    "Something urgent came up, so I need to move our meeting about the new project.": "pt-p-540-ex1",
    "Something urgent came up, so I need to move our meeting about the budget.": "pt-p-540-ex2",
    "Could I fix my bike here?": "pt-b-629-ex1",
    "Could I water the plants here?": "pt-b-629-ex2",
    "Could we sit outside if the weather is sunny?": "pt-t-574-ex1",
    "Could we sit outside if the weather is rainy?": "pt-t-574-ex2",
    "Can we find another time for the schedule this week?": "pt-p-541-ex1",
    "Can we find another time for the launch date this week?": "pt-p-541-ex2",
    "May I please call a taxi?": "pt-b-630-ex1",
    "May I please book a table?": "pt-b-630-ex2",
    "I'd like to book a sunset cruise for five people.": "pt-t-575-ex1",
    "I'd like to book a cooking class for six people.": "pt-t-575-ex2",
    "Are you available on Sunday for the budget?": "pt-p-542-ex1",
    "Are you available on Monday for the schedule?": "pt-p-542-ex2",
    "Do you mind if I check my email now?": "pt-b-631-ex1",
    "Do you mind if I buy groceries now?": "pt-b-631-ex2",
    "How much is a day trip for two people?": "pt-t-576-ex1",
    "How much is a museum tour for three people?": "pt-t-576-ex2",
    "Are you available in the afternoon of Tuesday?": "pt-p-543-ex1",
    "Are you available in the afternoon of Wednesday?": "pt-p-543-ex2",
    "Is it okay if I take a walk first?": "pt-b-632-ex1",
    "Is it okay if I watch a movie first?": "pt-b-632-ex2",
    "Does a food tour include dinner?": "pt-t-577-ex1",
    "Does a bike tour include a snack?": "pt-t-577-ex2",
    "I'm available any time after 5:15 on Monday.": "pt-p-544-ex1",
    "I'm available any time after 10 a.m. on Tuesday.": "pt-p-544-ex2",
    "Would you like to watch a movie?": "pt-b-633-ex1",
    "Would you like to cook dinner?": "pt-b-633-ex2",
    "What time does a city tour start?": "pt-t-578-ex1",
    "What time does a guided hike start?": "pt-t-578-ex2",
    "I'm out of the office on Thursday — could we meet on another day?": "pt-p-545-ex1",
    "I'm out of the office on Friday — could we meet on another day?": "pt-p-545-ex2",
    "Do you want to try that café with me?": "pt-b-634-ex1",
    "Do you want to go hiking with me?": "pt-b-634-ex2",
    "Where does a sunset cruise meet?": "pt-t-579-ex1",
    "Where does a cooking class meet?": "pt-t-579-ex2",
    "What time zone are you in for the call about the contract terms?": "pt-p-546-ex1",
    "What time zone are you in for the call about the hiring plan?": "pt-p-546-ex2",
    "Let's visit the museum this weekend.": "pt-b-635-ex1",
    "Let's play board games this weekend.": "pt-b-635-ex2",
    "Is a day trip available tomorrow?": "pt-t-580-ex1",
    "Is a museum tour available tomorrow?": "pt-t-580-ex2",
    "Just to make sure, our meeting about the new project is at midnight your time.": "pt-p-547-ex1",
    "Just to make sure, our meeting about the budget is at 5:15 your time.": "pt-p-547-ex2",
    "How about taking a walk on weekends?": "pt-b-636-ex1",
    "How about watching movies before bed?": "pt-b-636-ex2",
    "Is a food tour available this weekend?": "pt-t-581-ex1",
    "Is a bike tour available this weekend?": "pt-t-581-ex2",
    "I've blocked 7 a.m. on Wednesday for the contract terms.": "pt-p-548-ex1",
    "I've blocked 8:30 on Thursday for the hiring plan.": "pt-p-548-ex2",
    "Shall we take a day trip after class?": "pt-b-637-ex1",
    "Shall we bake cookies in the morning?": "pt-b-637-ex2",
    "Is a city tour available in the morning?": "pt-t-582-ex1",
    "Is a guided hike available in the morning?": "pt-t-582-ex2",
    "I've put our call about the schedule in my calendar.": "pt-p-549-ex1",
    "I've put our call about the launch date in my calendar.": "pt-p-549-ex2",
    "Why don't we go to the beach after lunch?": "pt-b-638-ex1",
    "Why don't we practice yoga before work?": "pt-b-638-ex2",
    "Is a sunset cruise available on Friday?": "pt-t-583-ex1",
    "Is a cooking class available on Friday?": "pt-t-583-ex2",
    "Could you send me a reminder for the contract terms a day before?": "pt-p-550-ex1",
    "Could you send me a reminder for the hiring plan a day before?": "pt-p-550-ex2",
    "Do you need help with a map?": "pt-b-639-ex1",
    "Do you need help with a receipt?": "pt-b-639-ex2",
    "I'd like to visit the tower today.": "pt-t-584-ex1",
    "I'd like to visit the palace today.": "pt-t-584-ex2",
    "I'll send a reminder the day before our meeting about the new project.": "pt-p-551-ex1",
    "I'll send a reminder the day before our meeting about the budget.": "pt-p-551-ex2",
    "Can I help you with a stamp?": "pt-b-640-ex1",
    "Can I help you with a pen?": "pt-b-640-ex2",
    "I'd like to visit the cathedral tomorrow.": "pt-t-585-ex1",
    "I'd like to visit the bridge tomorrow.": "pt-t-585-ex2",
    "Let's aim to wrap up the invoice before Monday.": "pt-p-552-ex1",
    "Let's aim to wrap up the agenda before Tuesday.": "pt-p-552-ex2",
    "I can help you with a bottle of water.": "pt-b-641-ex1",
    "I can help you with a phone case.": "pt-b-641-ex2",
    "I'd like to visit the statue this afternoon.": "pt-t-586-ex1",
    "I'd like to visit the fountain this afternoon.": "pt-t-586-ex2",
    "Can we get the budget sheet done before Wednesday?": "pt-p-553-ex1",
    "Can we get the presentation done before Thursday?": "pt-p-553-ex2",
    "Please cook dinner slowly.": "pt-b-642-ex1",
    "Please do the laundry slowly.": "pt-b-642-ex2",
    "I'd like to visit the gate before lunch.": "pt-t-587-ex1",
    "I'd like to visit the lighthouse before lunch.": "pt-t-587-ex2",
    "How much time do we need for the schedule?": "pt-p-554-ex1",
    "How much time do we need for the launch date?": "pt-p-554-ex2",
    "Please walk the dog one more time.": "pt-b-643-ex1",
    "Please study English one more time.": "pt-b-643-ex2",
    "I'd like to visit the tower on Sunday.": "pt-t-588-ex1",
    "I'd like to visit the palace on Sunday.": "pt-t-588-ex2",
    "I think we'll need about an hour for the contract terms.": "pt-p-555-ex1",
    "I think we'll need about an hour for the hiring plan.": "pt-p-555-ex2",
    "Could you say a birthday gift again?": "pt-b-644-ex1",
    "Could you say a coffee again?": "pt-b-644-ex2",
    "How much is the entrance fee for the cathedral?": "pt-t-589-ex1",
    "How much is the entrance fee for the bridge?": "pt-t-589-ex2",
    "Could we split the meeting about the new project into two shorter calls?": "pt-p-556-ex1",
    "Could we split the meeting about the budget into two shorter calls?": "pt-p-556-ex2",
    "How do you say a ticket in English?": "pt-b-645-ex1",
    "How do you say a bag in English?": "pt-b-645-ex2",
    "What time does the statue close?": "pt-t-590-ex1",
    "What time does the fountain close?": "pt-t-590-ex2",
    "Let's do a quick fifteen-minute check-in on the schedule on Thursday.": "pt-p-557-ex1",
    "Let's do a quick fifteen-minute check-in on the launch date on Friday.": "pt-p-557-ex2",
    "What's the English word for a towel?": "pt-b-646-ex1",
    "What's the English word for a hat?": "pt-b-646-ex2",
    "Is the gate open on Tuesday?": "pt-t-591-ex1",
    "Is the lighthouse open on Wednesday?": "pt-t-591-ex2",
    "Can you do a quick call about the contract terms at midnight?": "pt-p-558-ex1",
    "Can you do a quick call about the hiring plan at 5:15?": "pt-p-558-ex2",
    "I'm going to meet a friend after dinner.": "pt-b-647-ex1",
    "I'm going to clean my room at night.": "pt-b-647-ex2",
    "Do I need a ticket for the tower?": "pt-t-592-ex1",
    "Do I need a ticket for the palace?": "pt-t-592-ex2",
    "I'll call you about the new project at 10 a.m.": "pt-p-559-ex1",
    "I'll call you about the budget at 7 a.m.": "pt-p-559-ex2",
    "I'm not going to send a text on weekends.": "pt-b-648-ex1",
    "I'm not going to pay the bill before bed.": "pt-b-648-ex2",
    "Is there a guided tour of the cathedral?": "pt-t-593-ex1",
    "Is there a guided tour of the bridge?": "pt-t-593-ex2",
    "What's the best time to reach you about the schedule on Wednesday?": "pt-p-560-ex1",
    "What's the best time to reach you about the launch date on Thursday?": "pt-p-560-ex2",
    "I'm planning to read a book after class.": "pt-b-649-ex1",
    "I'm planning to listen to music in the morning.": "pt-b-649-ex2",
    "Could you take a picture of us in front of the statue?": "pt-t-594-ex1",
    "Could you take a picture of us in front of the fountain?": "pt-t-594-ex2",
    "I'm available most of Saturday for the budget.": "pt-p-561-ex1",
    "I'm available most of Sunday for the schedule.": "pt-p-561-ex2",
    "I want to play the guitar after lunch.": "pt-b-650-ex1",
    "I want to go to bed early before work.": "pt-b-650-ex2",
    "How long does it take to see the gate?": "pt-t-595-ex1",
    "How long does it take to see the lighthouse?": "pt-t-595-ex2",
    "My morning on Monday is full, but the afternoon is fine for the launch date.": "pt-p-562-ex1",
    "My morning on Tuesday is full, but the afternoon is fine for the contract terms.": "pt-p-562-ex2",
    "I need to get up early after dinner.": "pt-b-651-ex1",
    "I need to have breakfast at night.": "pt-b-651-ex2",
    "Is the tower worth visiting?": "pt-t-596-ex1",
    "Is the palace worth visiting?": "pt-t-596-ex2",
    "Could we meet earlier than noon to talk about the hiring plan?": "pt-p-563-ex1",
    "Could we meet earlier than 6 p.m. to talk about the new project?": "pt-p-563-ex2",
    "I have to take a shower on weekends.": "pt-b-652-ex1",
    "I have to catch the bus before bed.": "pt-b-652-ex2",
    "What's the best time to visit the cathedral?": "pt-t-597-ex1",
    "What's the best time to visit the bridge?": "pt-t-597-ex2",
    "Would a bit later on Wednesday be better for the hiring plan?": "pt-p-564-ex1",
    "Would a bit later on Thursday be better for the new project?": "pt-p-564-ex2",
    "I'm supposed to fix my bike after class.": "pt-b-653-ex1",
    "I'm supposed to water the plants in the morning.": "pt-b-653-ex2",
    "Is the statue within walking distance?": "pt-t-598-ex1",
    "Is the fountain within walking distance?": "pt-t-598-ex2",
    "Let's confirm the time for the contract terms by Friday.": "pt-p-565-ex1",
    "Let's confirm the time for the hiring plan by Saturday.": "pt-p-565-ex2",
    "I'm thinking about cooking dinner.": "pt-b-654-ex1",
    "I'm thinking about doing the laundry.": "pt-b-654-ex2",
    "Which taxi goes to the palace?": "pt-t-599-ex1",
    "Which train goes to the cathedral?": "pt-t-599-ex2",
    "Please send the invite for the new project when you have a moment.": "pt-p-566-ex1",
    "Please send the invite for the budget when you have a moment.": "pt-p-566-ex2",
    "I'm looking forward to walking the dog.": "pt-b-655-ex1",
    "I'm looking forward to studying English.": "pt-b-655-ex2",
    "You should visit the old town in the morning.": "pt-t-600-ex1",
    "You should visit the beach in the morning.": "pt-t-600-ex2",
    "I've accepted the invitation for the meeting about the schedule.": "pt-p-567-ex1",
    "I've accepted the invitation for the meeting about the launch date.": "pt-p-567-ex2",
    "What are you going to do in the morning?": "pt-b-656-ex1",
    "What are you going to do after lunch?": "pt-b-656-ex2",
    "You should visit the main market at sunset.": "pt-t-601-ex1",
    "You should visit the castle at sunset.": "pt-t-601-ex2",
    "I'm sorry, I can't make the meeting about the contract terms on Thursday.": "pt-p-568-ex1",
    "I'm sorry, I can't make the meeting about the hiring plan on Friday.": "pt-p-568-ex2",
    "Do you have time before work?": "pt-b-657-ex1",
    "Do you have time after dinner?": "pt-b-657-ex2",
    "You should visit the botanical garden on a weekday.": "pt-t-602-ex1",
    "You should visit the observation deck on a weekday.": "pt-t-602-ex2",
    "Unfortunately, I can't attend the meeting about the new project on Saturday.": "pt-p-569-ex1",
    "Unfortunately, I can't attend the meeting about the budget on Sunday.": "pt-p-569-ex2",
    "What time should we call a taxi?": "pt-b-658-ex1",
    "What time should we book a table?": "pt-b-658-ex2",
    "You should visit the night market before lunch.": "pt-t-603-ex1",
    "You should visit the art museum before lunch.": "pt-t-603-ex2",
    "I'd love to join, but I'm traveling on Friday for the contract.": "pt-p-570-ex1",
    "I'd love to join, but I'm traveling on Saturday for the invoice.": "pt-p-570-ex2",
    "Where should we watch a movie?": "pt-b-659-ex1",
    "Where should we cook dinner?": "pt-b-659-ex2",
    "You should visit the river during the festival.": "pt-t-604-ex1",
    "You should visit the harbor during the festival.": "pt-t-604-ex2",
    "Could the designer attend the meeting about the launch date in my place?": "pt-p-571-ex1",
    "Could the client attend the meeting about the contract terms in my place?": "pt-p-571-ex2",
    "I'll be there at 7 a.m.": "pt-b-660-ex1",
    "I'll be there at 8:30.": "pt-b-660-ex2",
    "I'd love to see the old town on Sunday.": "pt-t-605-ex1",
    "I'd love to see the beach on Sunday.": "pt-t-605-ex2",
    "I'll join the meeting about the schedule from the mall on Tuesday.": "pt-p-572-ex1",
    "I'll join the meeting about the launch date from downtown on Wednesday.": "pt-p-572-ex2",
    "I'll be back at night.": "pt-b-661-ex1",
    "I'll be back on weekends.": "pt-b-661-ex2",
    "I'd love to see the main market before we leave.": "pt-t-606-ex1",
    "I'd love to see the castle before we leave.": "pt-t-606-ex2",
    "Should we meet in the café downstairs or online for the hiring plan?": "pt-p-573-ex1",
    "Should we meet in the lobby or online for the new project?": "pt-p-573-ex2",
    "See you at 6 p.m.": "pt-b-662-ex1",
    "See you at 9:30.": "pt-b-662-ex2",
    "I'd love to see the botanical garden in the evening.": "pt-t-607-ex1",
    "I'd love to see the observation deck in the evening.": "pt-t-607-ex2",
    "In-person is better for the contract terms — could we meet in the lobby?": "pt-p-574-ex1",
    "In-person is better for the hiring plan — could we meet in Room A?": "pt-p-574-ex2",
    "See you Monday.": "pt-b-663-ex1",
    "See you Tuesday.": "pt-b-663-ex2",
    "I'd love to see the night market tomorrow.": "pt-t-608-ex1",
    "I'd love to see the art museum tomorrow.": "pt-t-608-ex2",
    "Online works better for me for the talk about the new project.": "pt-p-575-ex1",
    "Online works better for me for the talk about the budget.": "pt-p-575-ex2",
    "Let's meet at midnight.": "pt-b-664-ex1",
    "Let's meet at 5:15.": "pt-b-664-ex2",
    "Have you been to the river before?": "pt-t-609-ex1",
    "Have you been to the harbor before?": "pt-t-609-ex2",
    "Let's meet at 9:30 in the big conference room to go over the invoice.": "pt-p-576-ex1",
    "Let's meet at midnight in the 3rd-floor meeting room to go over the agenda.": "pt-p-576-ex2",
    "Let's meet in front of the station.": "pt-b-665-ex1",
    "Let's meet in front of the airport.": "pt-b-665-ex2",
    "Is the old town open to the public?": "pt-t-610-ex1",
    "Is the beach open to the public?": "pt-t-610-ex2",
    "Can we do Sunday morning for the launch date?": "pt-p-577-ex1",
    "Can we do Monday morning for the contract terms?": "pt-p-577-ex2",
    "I'm available before bed.": "pt-b-666-ex1",
    "I'm available after class.": "pt-b-666-ex2",
    "What's the main market famous for?": "pt-t-611-ex1",
    "What's the castle famous for?": "pt-t-611-ex2",
    "I appreciate you being flexible about the time for the schedule.": "pt-p-578-ex1",
    "I appreciate you being flexible about the time for the launch date.": "pt-p-578-ex2",
    "I'm busy in the morning.": "pt-b-667-ex1",
    "I'm busy after lunch.": "pt-b-667-ex2",
    "Is the botanical garden good for photography?": "pt-t-612-ex1",
    "Is the observation deck good for baking?": "pt-t-612-ex2",
    "Let me know which time is best for the contract terms.": "pt-p-579-ex1",
    "Let me know which time is best for the hiring plan.": "pt-p-579-ex2",
    "I might check my email after dinner.": "pt-b-668-ex1",
    "I might buy groceries at night.": "pt-b-668-ex2",
    "Could you take a photo of my sister and me?": "pt-t-613-ex1",
    "Could you take a photo of my brother and me?": "pt-t-613-ex2",
    "I'll work around your schedule for the new project.": "pt-p-580-ex1",
    "I'll work around your schedule for the budget.": "pt-p-580-ex2",
    "I'm going to try that café tomorrow.": "pt-b-669-ex1",
    "I'm going to go hiking tomorrow.": "pt-b-669-ex2",
    "Could you take our photo in front of the gate?": "pt-t-614-ex1",
    "Could you take our photo in front of the lighthouse?": "pt-t-614-ex2",
    "Could we keep 5:15 open as a backup for the launch date?": "pt-p-581-ex1",
    "Could we keep 10 a.m. open as a backup for the contract terms?": "pt-p-581-ex2",
    "I'm going to visit the museum next week.": "pt-b-670-ex1",
    "I'm going to play board games next week.": "pt-b-670-ex2",
    "Do you have a map of the night market?": "pt-t-615-ex1",
    "Do you have a map of the art museum?": "pt-t-615-ex2",
    "Could you please share the file by Friday?": "pt-p-582-ex1",
    "Could you please check the numbers by Friday?": "pt-p-582-ex2",
    "I'm going to take a day trip tonight.": "pt-b-671-ex1",
    "I'm going to bake cookies tonight.": "pt-b-671-ex2",
    "Is there an audio guide in English?": "pt-t-616-ex1",
    "Is there an audio guide in Japanese?": "pt-t-616-ex2",
    "Could you please sign the form before the meeting?": "pt-p-583-ex1",
    "Could you please update the schedule before the meeting?": "pt-p-583-ex2",
    "I'm going to go to the beach after dinner.": "pt-b-672-ex1",
    "I'm going to practice yoga after dinner.": "pt-b-672-ex2",
    "Does the ticket include the river?": "pt-t-617-ex1",
    "Does the ticket include the harbor?": "pt-t-617-ex2",
    "Could you please call the client by the end of the day?": "pt-p-584-ex1",
    "Could you please book the room by the end of the day?": "pt-p-584-ex2",
    "I'm going to watch a movie this Saturday.": "pt-b-673-ex1",
    "I'm going to cook dinner this Saturday.": "pt-b-673-ex2",
    "Can I take photos inside the tower?": "pt-t-618-ex1",
    "Can I take photos inside the palace?": "pt-t-618-ex2",
    "Could you please send the report today?": "pt-p-585-ex1",
    "Could you please review the draft today?": "pt-p-585-ex2",
    "I'm going to try that café next month.": "pt-b-674-ex1",
    "I'm going to go hiking next month.": "pt-b-674-ex2",
    "Is there a dress code for the cathedral?": "pt-t-619-ex1",
    "Is there a dress code for the bridge?": "pt-t-619-ex2",
    "Could you please approve the request as soon as possible?": "pt-p-586-ex1",
    "Could you please confirm the details as soon as possible?": "pt-p-586-ex2",
    "I'm going to visit the museum on Friday.": "pt-b-675-ex1",
    "I'm going to play board games on Friday.": "pt-b-675-ex2",
    "What's the top attraction in Busan?": "pt-t-620-ex1",
    "What's the top attraction in Seoul?": "pt-t-620-ex2",
    "Could you please share the file by tomorrow morning?": "pt-p-587-ex1",
    "Could you please check the numbers by tomorrow morning?": "pt-p-587-ex2",
    "I'm going to take a day trip after work.": "pt-b-676-ex1",
    "I'm going to bake cookies after work.": "pt-b-676-ex2",
    "Is Tokyo easy to get around without a car?": "pt-t-621-ex1",
    "Is London easy to get around without a car?": "pt-t-621-ex2",
    "I'd appreciate it if you could sign the form by Monday.": "pt-p-588-ex1",
    "I'd appreciate it if you could update the schedule by Monday.": "pt-p-588-ex2",
    "I'm going to go to the beach before bed.": "pt-b-677-ex1",
    "I'm going to practice yoga before bed.": "pt-b-677-ex2",
    "How many days do I need for Sydney?": "pt-t-622-ex1",
    "How many days do I need for New York?": "pt-t-622-ex2",
    "I'd appreciate it if you could call the client before noon.": "pt-p-589-ex1",
    "I'd appreciate it if you could book the room before noon.": "pt-p-589-ex2",
    "I'm going to watch a movie this afternoon.": "pt-b-678-ex1",
    "I'm going to cook dinner this afternoon.": "pt-b-678-ex2",
    "What local food should I try in Bangkok?": "pt-t-623-ex1",
    "What local food should I try in Paris?": "pt-t-623-ex2",
    "I'd appreciate it if you could send the report this week.": "pt-p-590-ex1",
    "I'd appreciate it if you could review the draft this week.": "pt-p-590-ex2",
    "I want to take a walk tomorrow.": "pt-b-679-ex1",
    "I want to watch a movie tomorrow.": "pt-b-679-ex2",
    "Is there a festival in Singapore in November?": "pt-t-624-ex1",
    "Is there a festival in Toronto in December?": "pt-t-624-ex2",
    "I'd appreciate it if you could approve the request as soon as possible.": "pt-p-591-ex1",
    "I'd appreciate it if you could confirm the details as soon as possible.": "pt-p-591-ex2",
    "I want to cook dinner next week.": "pt-b-680-ex1",
    "I want to do the laundry next week.": "pt-b-680-ex2",
    "Where can I watch the sunset in Busan?": "pt-t-625-ex1",
    "Where can I watch the sunset in Seoul?": "pt-t-625-ex2",
    "I'd appreciate it if you could share the file by the end of the month.": "pt-p-592-ex1",
    "I'd appreciate it if you could check the numbers by the end of the month.": "pt-p-592-ex2",
    "I want to walk the dog tonight.": "pt-b-681-ex1",
    "I want to study English tonight.": "pt-b-681-ex2",
    "Is the old town busy on Thursday?": "pt-t-626-ex1",
    "Is the beach busy on Friday?": "pt-t-626-ex2",
    "Would you mind sending the report by Friday?": "pt-p-593-ex1",
    "Would you mind reviewing the draft by Friday?": "pt-p-593-ex2",
    "I want to meet a friend after lunch.": "pt-b-682-ex1",
    "I want to clean my room after lunch.": "pt-b-682-ex2",
    "Should I book a day trip in advance?": "pt-t-627-ex1",
    "Should I book a museum tour in advance?": "pt-t-627-ex2",
    "Would you mind approving the request before the meeting?": "pt-p-594-ex1",
    "Would you mind confirming the details before the meeting?": "pt-p-594-ex2",
    "I want to send a text on Saturday.": "pt-b-683-ex1",
    "I want to pay the bill on Saturday.": "pt-b-683-ex2",
    "Can I cancel a food tour at short notice?": "pt-t-628-ex1",
    "Can I cancel a bike tour at short notice?": "pt-t-628-ex2",
    "Would you mind sharing the file today?": "pt-p-595-ex1",
    "Would you mind checking the numbers today?": "pt-p-595-ex2",
    "I want to read a book before bed.": "pt-b-684-ex1",
    "I want to listen to music before bed.": "pt-b-684-ex2",
    "What should I bring for a city tour?": "pt-t-629-ex1",
    "What should I bring for a guided hike?": "pt-t-629-ex2",
    "Would you mind updating the schedule as soon as possible?": "pt-p-596-ex1",
    "Would you mind calling the client as soon as possible?": "pt-p-596-ex2",
    "I want to play the guitar this weekend.": "pt-b-685-ex1",
    "I want to go to bed early this weekend.": "pt-b-685-ex2",
    "Is there a pickup from downtown for a bike tour?": "pt-t-630-ex1",
    "Is there a pickup from the bus stop for a city tour?": "pt-t-630-ex2",
    "I was hoping you could sign the form by Friday.": "pt-p-597-ex1",
    "I was hoping you could update the schedule by Friday.": "pt-p-597-ex2",
    "I want to get up early after work.": "pt-b-686-ex1",
    "I want to have breakfast after work.": "pt-b-686-ex2",
    "Do you have a smaller group for a sunset cruise?": "pt-t-631-ex1",
    "Do you have a smaller group for a cooking class?": "pt-t-631-ex2",
    "I was hoping you could call the client before the meeting.": "pt-p-598-ex1",
    "I was hoping you could book the room before the meeting.": "pt-p-598-ex2",
    "Do you want to try that café tomorrow?": "pt-b-687-ex1",
    "Do you want to go hiking tomorrow?": "pt-b-687-ex2",
    "Is a day trip suitable for my cousin?": "pt-t-632-ex1",
    "Is a museum tour suitable for my sister?": "pt-t-632-ex2",
    "I was hoping you could send the report this week.": "pt-p-599-ex1",
    "I was hoping you could review the draft this week.": "pt-p-599-ex2",
    "Do you want to visit the museum tonight?": "pt-b-688-ex1",
    "Do you want to play board games tonight?": "pt-b-688-ex2",
    "Do you sell local tea?": "pt-t-634-ex1",
    "Do you sell handmade soap?": "pt-t-634-ex2",
    "I was hoping you could approve the request as soon as possible.": "pt-p-600-ex1",
    "I was hoping you could confirm the details as soon as possible.": "pt-p-600-ex2",
    "Do you want to take a day trip after work?": "pt-b-689-ex1",
    "Do you want to bake cookies after work?": "pt-b-689-ex2",
    "How much is this local honey?": "pt-t-635-ex1",
    "How much is this postcards?": "pt-t-635-ex2",
    "Is it possible to share the file by Friday?": "pt-p-601-ex1",
    "Is it possible to check the numbers by Friday?": "pt-p-601-ex2",
    "Do you want to go to the beach on Saturday?": "pt-b-690-ex1",
    "Do you want to practice yoga on Saturday?": "pt-b-690-ex2",
    "Where can I buy mugs?": "pt-t-636-ex1",
    "Where can I buy scarves?": "pt-t-636-ex2",
    "Is it possible to sign the form before the meeting?": "pt-p-602-ex1",
    "Is it possible to update the schedule before the meeting?": "pt-p-602-ex2",
    "Do you want to watch a movie this weekend?": "pt-b-691-ex1",
    "Do you want to cook dinner this weekend?": "pt-b-691-ex2",
    "Can I get snack boxes gift-wrapped?": "pt-t-637-ex1",
    "Can I get small gifts gift-wrapped?": "pt-t-637-ex2",
    "Is it possible to call the client this week?": "pt-p-603-ex1",
    "Is it possible to book the room this week?": "pt-p-603-ex2",
    "Do you want to try that café next week?": "pt-b-692-ex1",
    "Do you want to go hiking next week?": "pt-b-692-ex2",
    "Do you ship to Korea?": "pt-t-638-ex1",
    "Do you ship to Japan?": "pt-t-638-ex2",
    "Is it possible to send the report by tomorrow?": "pt-p-604-ex1",
    "Is it possible to review the draft by tomorrow?": "pt-p-604-ex2",
    "Let's visit the museum tomorrow.": "pt-b-693-ex1",
    "Let's play board games tomorrow.": "pt-b-693-ex2",
    "How long does shipping to Canada take?": "pt-t-639-ex1",
    "How long does shipping to Australia take?": "pt-t-639-ex2",
    "Do you think you could approve the request by Friday?": "pt-p-605-ex1",
    "Do you think you could confirm the details by Friday?": "pt-p-605-ex2",
    "Let's take a day trip tonight.": "pt-b-694-ex1",
    "Let's bake cookies tonight.": "pt-b-694-ex2",
    "Is there something local you'd recommend for my dad?": "pt-t-640-ex1",
    "Is there something local you'd recommend for my coworker?": "pt-t-640-ex2",
    "Do you think you could share the file before lunch?": "pt-p-606-ex1",
    "Do you think you could check the numbers before lunch?": "pt-p-606-ex2",
    "Let's go to the beach after lunch.": "pt-b-695-ex1",
    "Let's practice yoga after lunch.": "pt-b-695-ex2",
    "Do you have a cheaper local tea?": "pt-t-641-ex1",
    "Do you have a cheaper handmade soap?": "pt-t-641-ex2",
    "Do you think you could sign the form today?": "pt-p-607-ex1",
    "Do you think you could update the schedule today?": "pt-p-607-ex2",
    "Let's watch a movie on Sunday.": "pt-b-696-ex1",
    "Let's cook dinner on Sunday.": "pt-b-696-ex2",
    "Can I taste a cheese pizza before I buy?": "pt-t-642-ex1",
    "Can I taste beef tacos before I buy?": "pt-t-642-ex2",
    "Do you think you could call the client by tomorrow morning?": "pt-p-608-ex1",
    "Do you think you could book the room by tomorrow morning?": "pt-p-608-ex2",
    "Let's try that café before dinner.": "pt-b-697-ex1",
    "Let's go hiking before dinner.": "pt-b-697-ex2",
    "Is this pancakes good to bring home?": "pt-t-643-ex1",
    "Is this fresh salad good to bring home?": "pt-t-643-ex2",
    "Could you make sure to send the report by Friday?": "pt-p-609-ex1",
    "Could you make sure to review the draft by Friday?": "pt-p-609-ex2",
    "Let's visit the museum next weekend.": "pt-b-698-ex1",
    "Let's play board games next weekend.": "pt-b-698-ex2",
    "How long does dumplings keep?": "pt-t-644-ex1",
    "How long does ramen keep?": "pt-t-644-ex2",
    "Could you make sure to approve the request before the meeting?": "pt-p-610-ex1",
    "Could you make sure to confirm the details before the meeting?": "pt-p-610-ex2",
    "I was just about to take a shower.": "pt-b-699-ex1",
    "I was just about to catch the bus.": "pt-b-699-ex2",
    "Could you pack bibimbap for a long trip?": "pt-t-645-ex1",
    "Could you pack spicy noodles for a long trip?": "pt-t-645-ex2",
    "Could you make sure to share the file today?": "pt-p-611-ex1",
    "Could you make sure to check the numbers today?": "pt-p-611-ex2",
    "I'm about to take a day trip.": "pt-b-700-ex1",
    "I'm about to bake cookies.": "pt-b-700-ex2",
    "Is there a tax refund for local honey?": "pt-t-646-ex1",
    "Is there a tax refund for postcards?": "pt-t-646-ex2",
    "Could you make sure to sign the form as soon as possible?": "pt-p-612-ex1",
    "Could you make sure to update the schedule as soon as possible?": "pt-p-612-ex2",
    "I can't wait to go to the beach.": "pt-b-701-ex1",
    "I can't wait to practice yoga.": "pt-b-701-ex2",
    "Do you have something for a headache?": "pt-t-647-ex1",
    "Do you have something for a sore throat?": "pt-t-647-ex2",
    "Please call the client by Friday.": "pt-p-613-ex1",
    "Please book the room by Friday.": "pt-p-613-ex2",
    "I really can't wait to fix my bike.": "pt-b-702-ex1",
    "I really can't wait to water the plants.": "pt-b-702-ex2",
    "I need something for a fever.": "pt-t-648-ex1",
    "I need something for a stomachache.": "pt-t-648-ex2",
    "Please send the report before the meeting.": "pt-p-614-ex1",
    "Please review the draft before the meeting.": "pt-p-614-ex2",
    "I'll call you before work.": "pt-b-703-ex1",
    "I'll call you after dinner.": "pt-b-703-ex2",
    "I've had a cough for thirty minutes.": "pt-t-649-ex1",
    "I've had a runny nose for twenty minutes.": "pt-t-649-ex2",
    "Please approve the request today.": "pt-p-615-ex1",
    "Please confirm the details today.": "pt-p-615-ex2",
    "I'll text you at night.": "pt-b-704-ex1",
    "I'll text you on weekends.": "pt-b-704-ex2",
    "Should I see a doctor for a backache?": "pt-t-650-ex1",
    "Should I see a doctor for a rash?": "pt-t-650-ex2",
    "Please share the file as soon as possible.": "pt-p-616-ex1",
    "Please check the numbers as soon as possible.": "pt-p-616-ex2",
    "Let me know before bed.": "pt-b-705-ex1",
    "Let me know after class.": "pt-b-705-ex2",
    "Can I take the painkiller with food?": "pt-t-652-ex1",
    "Can I take the cough syrup with food?": "pt-t-652-ex2",
    "Could you do me a favor and sign the form?": "pt-p-617-ex1",
    "Could you do me a favor and update the schedule?": "pt-p-617-ex2",
    "Let me know when you call a taxi.": "pt-b-706-ex1",
    "Let me know when you book a table.": "pt-b-706-ex2",
    "Do I need a prescription for the tablets?": "pt-t-653-ex1",
    "Do I need a prescription for this medicine?": "pt-t-653-ex2",
    "Would it be possible for you to call the client?": "pt-p-618-ex1",
    "Would it be possible for you to book the room?": "pt-p-618-ex2",
    "Tell me when you're tired.": "pt-b-707-ex1",
    "Tell me when you're hungry.": "pt-b-707-ex2",
    "How much is these pills?": "pt-t-654-ex1",
    "How much is the painkiller?": "pt-t-654-ex2",
    "Could I ask you to send the report for me?": "pt-p-619-ex1",
    "Could I ask you to review the draft for me?": "pt-p-619-ex2",
    "Are you coming in the morning?": "pt-b-708-ex1",
    "Are you coming after lunch?": "pt-b-708-ex2",
    "Is there the cough syrup without a prescription?": "pt-t-655-ex1",
    "Is there the tablets without a prescription?": "pt-t-655-ex2",
    "Any chance you could approve the request for us?": "pt-p-620-ex1",
    "Any chance you could confirm the details for us?": "pt-p-620-ex2",
    "I'm coming before work.": "pt-b-709-ex1",
    "I'm coming after dinner.": "pt-b-709-ex2",
    "Could you call doctor's office?": "pt-t-657-ex1",
    "Could you call hospital?": "pt-t-657-ex2",
    "I could really use your help with the report.": "pt-p-621-ex1",
    "I could really use your help with the contract.": "pt-p-621-ex2",
    "What are you doing at night?": "pt-b-710-ex1",
    "What are you doing on weekends?": "pt-b-710-ex2",
    "Does pharmacy take my insurance?": "pt-t-658-ex1",
    "Does clinic take my insurance?": "pt-t-658-ex2",
    "Would you be able to help me with the invoice?": "pt-p-622-ex1",
    "Would you be able to help me with the agenda?": "pt-p-622-ex2",
    "I'm doing nothing before bed.": "pt-b-711-ex1",
    "I'm doing nothing after class.": "pt-b-711-ex2",
    "Is dentist open now?": "pt-t-659-ex1",
    "Is emergency room open now?": "pt-t-659-ex2",
    "Could you point me to the right person for the schedule?": "pt-p-623-ex1",
    "Could you point me to the right person for the launch date?": "pt-p-623-ex2",
    "I'm meeting my dad on weekends.": "pt-b-712-ex1",
    "I'm meeting my coworker before bed.": "pt-b-712-ex2",
    "How do I get to doctor's office from here?": "pt-t-660-ex1",
    "How do I get to hospital from here?": "pt-t-660-ex2",
    "Who should I talk to about the contract terms?": "pt-p-624-ex1",
    "Who should I talk to about the hiring plan?": "pt-p-624-ex2",
    "I'm having dinner with my mom.": "pt-b-713-ex1",
    "I'm having a snack with my dad.": "pt-b-713-ex2",
    "Is this medicine safe with butter?": "pt-t-661-ex1",
    "Is these pills safe with peanuts?": "pt-t-661-ex2",
    "Could you introduce me to the supplier about the hiring plan?": "pt-p-625-ex1",
    "Could you introduce me to the sales team about the new project?": "pt-p-625-ex2",
    "We're going to watch a movie together.": "pt-b-714-ex1",
    "We're going to cook dinner together.": "pt-b-714-ex2",
    "Should I take the painkiller before a snack?": "pt-t-662-ex1",
    "Should I take the cough syrup before brunch?": "pt-t-662-ex2",
    "I'd be glad to help you with the budget sheet.": "pt-p-626-ex1",
    "I'd be glad to help you with the presentation.": "pt-p-626-ex2",
    "I went to the beach yesterday.": "pt-b-715-ex1",
    "I met a friend yesterday.": "pt-b-715-ex2",
    "Can I drink a smoothie with the tablets?": "pt-t-663-ex1",
    "Can I drink a glass of water with this medicine?": "pt-t-663-ex2",
    "Let me know if you'd like me to share the file.": "pt-p-627-ex1",
    "Let me know if you'd like me to check the numbers.": "pt-p-627-ex2",
    "I bought a new phone last night.": "pt-b-716-ex1",
    "I cooked pasta last night.": "pt-b-716-ex2",
    "Is there a side effect of these pills?": "pt-t-665-ex1",
    "Is there a side effect of the painkiller?": "pt-t-665-ex2",
    "I watched a movie last weekend.": "pt-b-717-ex1",
    "I studied all night last weekend.": "pt-b-717-ex2",
    "Could I get a sick note for three days?": "pt-t-666-ex1",
    "Could I get a sick note for four days?": "pt-t-666-ex2",
    "Happy to sign the form if you need it.": "pt-p-628-ex1",
    "Happy to update the schedule if you need it.": "pt-p-628-ex2",
    "I walked home on Sunday.": "pt-b-718-ex1",
    "I cleaned the kitchen on Sunday.": "pt-b-718-ex2",
    "Do you think it'll rain today?": "pt-t-667-ex1",
    "Do you think it'll snow today?": "pt-t-667-ex2",
    "I can take care of the report if you're busy.": "pt-p-629-ex1",
    "I can take care of the contract if you're busy.": "pt-p-629-ex2",
    "I called my mom this morning.": "pt-b-719-ex1",
    "I missed the bus this morning.": "pt-b-719-ex2",
    "Do you think it'll clear up tonight?": "pt-t-668-ex1",
    "Do you think it'll get windy tonight?": "pt-t-668-ex2",
    "Should I call the client or would you prefer to do it?": "pt-p-630-ex1",
    "Should I book the room or would you prefer to do it?": "pt-p-630-ex2",
    "I lost my keys two days ago.": "pt-b-720-ex1",
    "I finished my homework two days ago.": "pt-b-720-ex2",
    "Do you think it'll be hot tomorrow?": "pt-t-669-ex1",
    "Do you think it'll be cold tomorrow?": "pt-t-669-ex2",
    "Would you like me to send the report for you?": "pt-p-631-ex1",
    "Would you like me to review the draft for you?": "pt-p-631-ex2",
    "I played soccer last week.": "pt-b-721-ex1",
    "I visited my grandparents last week.": "pt-b-721-ex2",
    "Do you think it'll rain this weekend?": "pt-t-670-ex1",
    "Do you think it'll snow this weekend?": "pt-t-670-ex2",
    "I've gone ahead and prepared the invoice as a draft.": "pt-p-632-ex1",
    "I've gone ahead and prepared the agenda as a draft.": "pt-p-632-ex2",
    "I took a long nap an hour ago.": "pt-b-722-ex1",
    "I had a great time an hour ago.": "pt-b-722-ex2",
    "Do you think it'll clear up this afternoon?": "pt-t-671-ex1",
    "Do you think it'll get windy this afternoon?": "pt-t-671-ex2",
    "I went ahead and prepared the budget sheet — let me know if you'd like changes.": "pt-p-633-ex1",
    "I went ahead and prepared the presentation — let me know if you'd like changes.": "pt-p-633-ex2",
    "I went to the beach last month.": "pt-b-723-ex1",
    "I met a friend last month.": "pt-b-723-ex2",
    "Do you think it'll be hot later?": "pt-t-672-ex1",
    "Do you think it'll be cold later?": "pt-t-672-ex2",
    "Before I approve the request, could you confirm the hiring plan?": "pt-p-634-ex1",
    "Before I confirm the details, could you confirm the new project?": "pt-p-634-ex2",
    "I bought a new phone after lunch.": "pt-b-724-ex1",
    "I cooked pasta after lunch.": "pt-b-724-ex2",
    "It's supposed to rain today.": "pt-t-673-ex1",
    "It's supposed to snow today.": "pt-t-673-ex2",
    "Could I borrow a few minutes of your time about the new project?": "pt-p-635-ex1",
    "Could I borrow a few minutes of your time about the budget?": "pt-p-635-ex2",
    "I didn't check my email after dinner.": "pt-b-725-ex1",
    "I didn't buy groceries at night.": "pt-b-725-ex2",
    "It's supposed to clear up tonight.": "pt-t-674-ex1",
    "It's supposed to get windy tonight.": "pt-t-674-ex2",
    "Do you have a minute to talk about the schedule?": "pt-p-636-ex1",
    "Do you have a minute to talk about the launch date?": "pt-p-636-ex2",
    "Did you send texts after class?": "pt-b-726-ex1",
    "Did you pay bills in the morning?": "pt-b-726-ex2",
    "It's supposed to be hot tomorrow.": "pt-t-675-ex1",
    "It's supposed to be cold tomorrow.": "pt-t-675-ex2",
    "When you have a moment, could you look at the report?": "pt-p-637-ex1",
    "When you have a moment, could you look at the contract?": "pt-p-637-ex2",
    "Did you read books yesterday?": "pt-b-727-ex1",
    "Did you listen to music yesterday?": "pt-b-727-ex2",
    "It's supposed to rain this weekend.": "pt-t-676-ex1",
    "It's supposed to snow this weekend.": "pt-t-676-ex2",
    "No rush, but could you check the invoice when you get a chance?": "pt-p-638-ex1",
    "No rush, but could you check the agenda when you get a chance?": "pt-p-638-ex2",
    "Did you go to bed early last night?": "pt-b-728-ex1",
    "Did you get up early last night?": "pt-b-728-ex2",
    "It's supposed to clear up this afternoon.": "pt-t-677-ex1",
    "It's supposed to get windy this afternoon.": "pt-t-677-ex2",
    "Whenever you have time, could we discuss the contract terms?": "pt-p-639-ex1",
    "Whenever you have time, could we discuss the hiring plan?": "pt-p-639-ex2",
    "Did you have breakfast this morning?": "pt-b-729-ex1",
    "Did you take a shower this morning?": "pt-b-729-ex2",
    "It looks like it's going to be hot soon.": "pt-t-678-ex1",
    "It looks like it's going to be cold soon.": "pt-t-678-ex2",
    "It's not urgent, but it would help to share the file soon.": "pt-p-640-ex1",
    "It's not urgent, but it would help to check the numbers soon.": "pt-p-640-ex2",
    "Did you check email after work?": "pt-b-730-ex1",
    "Did you buy groceries after work?": "pt-b-730-ex2",
    "It looks like it's going to rain tonight.": "pt-t-679-ex1",
    "It looks like it's going to snow tonight.": "pt-t-679-ex2",
    "This is a bit urgent — could you sign the form today?": "pt-p-641-ex1",
    "This is a bit urgent — could you update the schedule today?": "pt-p-641-ex2",
    "Did you take a walk on Sunday?": "pt-b-731-ex1",
    "Did you watch a movie on Sunday?": "pt-b-731-ex2",
    "It looks like it's going to clear up before noon.": "pt-t-680-ex1",
    "It looks like it's going to get windy before noon.": "pt-t-680-ex2",
    "Sorry for the short notice, but could you call the client?": "pt-p-642-ex1",
    "Sorry for the short notice, but could you book the room?": "pt-p-642-ex2",
    "Did you cook dinner last weekend?": "pt-b-732-ex1",
    "Did you do the laundry last weekend?": "pt-b-732-ex2",
    "It looks like it's going to be hot this afternoon.": "pt-t-681-ex1",
    "It looks like it's going to be cold this afternoon.": "pt-t-681-ex2",
    "I know it's late notice, but could you help with the budget sheet?": "pt-p-643-ex1",
    "I know it's late notice, but could you help with the presentation?": "pt-p-643-ex2",
    "Did you walk the dog this week?": "pt-b-733-ex1",
    "Did you study English this week?": "pt-b-733-ex2",
    "It's a windy day, isn't it?": "pt-t-682-ex1",
    "It's a cloudy day, isn't it?": "pt-t-682-ex2",
    "Could you approve the report so we can move forward?": "pt-p-644-ex1",
    "Could you approve the contract so we can move forward?": "pt-p-644-ex2",
    "Did you meet friends before lunch?": "pt-b-734-ex1",
    "Did you clean the house before lunch?": "pt-b-734-ex2",
    "Do you have time for dinner tomorrow?": "pt-t-683-ex1",
    "Do you have time for a snack tomorrow?": "pt-t-683-ex2",
    "Please sign the invoice when you have a moment.": "pt-p-645-ex1",
    "Please sign the agenda when you have a moment.": "pt-p-645-ex2",
    "Where did you take a walk on weekends?": "pt-b-735-ex1",
    "Where did you watch a movie before bed?": "pt-b-735-ex2",
    "Do you have time for brunch on Friday?": "pt-t-684-ex1",
    "Do you have time for breakfast on Friday?": "pt-t-684-ex2",
    "Could you check the budget sheet for any mistakes before we send it?": "pt-p-646-ex1",
    "Could you check the presentation for any mistakes before we send it?": "pt-p-646-ex2",
    "What did you cook dinner after class?": "pt-b-736-ex1",
    "What did you do the laundry in the morning?": "pt-b-736-ex2",
    "Do you have time for lunch after work?": "pt-t-685-ex1",
    "Do you have time for dinner after work?": "pt-t-685-ex2",
    "Could you double-check the numbers in the report?": "pt-p-647-ex1",
    "Could you double-check the numbers in the contract?": "pt-p-647-ex2",
    "I was busy after class.": "pt-b-737-ex1",
    "I was nervous in the morning.": "pt-b-737-ex2",
    "Do you have time for a snack this weekend?": "pt-t-686-ex1",
    "Do you have time for brunch this weekend?": "pt-t-686-ex2",
    "Would you mind taking a look at the invoice from your side?": "pt-p-648-ex1",
    "Would you mind taking a look at the agenda from your side?": "pt-p-648-ex2",
    "You were excited after lunch.": "pt-b-738-ex1",
    "You were cold before work.": "pt-b-738-ex2",
    "Do you have time for breakfast today?": "pt-t-687-ex1",
    "Do you have time for lunch today?": "pt-t-687-ex2",
    "Could you get back to me about the new project by Tuesday?": "pt-p-649-ex1",
    "Could you get back to me about the budget by Wednesday?": "pt-p-649-ex2",
    "It was sleepy after dinner.": "pt-b-739-ex1",
    "It was stressed at night.": "pt-b-739-ex2",
    "Let's meet at the station at noon.": "pt-t-688-ex1",
    "Let's meet at the airport at noon.": "pt-t-688-ex2",
    "Please get back to me whenever you can about the schedule.": "pt-p-650-ex1",
    "Please get back to me whenever you can about the launch date.": "pt-p-650-ex2",
    "I just watched a movie.": "pt-b-740-ex1",
    "I just studied all night.": "pt-b-740-ex2",
    "Let's meet at the hotel at 6 p.m.": "pt-t-689-ex1",
    "Let's meet at the café at 6 p.m.": "pt-t-689-ex2",
    "Could you confirm you're okay with the contract terms?": "pt-p-651-ex1",
    "Could you confirm you're okay with the hiring plan?": "pt-p-651-ex2",
    "I already walked home.": "pt-b-741-ex1",
    "I already cleaned the kitchen.": "pt-b-741-ex2",
    "Let's meet at the park after lunch.": "pt-t-690-ex1",
    "Let's meet at the library after lunch.": "pt-t-690-ex2",
    "Please reply with a simple yes or no about the new project.": "pt-p-652-ex1",
    "Please reply with a simple yes or no about the budget.": "pt-p-652-ex2",
    "It took ten minutes to book a table.": "pt-b-742-ex1",
    "It took an hour to check my email.": "pt-b-742-ex2",
    "Let's meet at the supermarket before the tour.": "pt-t-691-ex1",
    "Let's meet at the pharmacy before the tour.": "pt-t-691-ex2",
    "Could you let the project manager know about the budget?": "pt-p-653-ex1",
    "Could you let the designer know about the schedule?": "pt-p-653-ex2",
    "It takes two hours to buy groceries.": "pt-b-743-ex1",
    "It takes half a day to take a walk.": "pt-b-743-ex2",
    "Let's meet at the bank on Friday.": "pt-t-692-ex1",
    "Let's meet at the museum on Friday.": "pt-t-692-ex2",
    "I'll leave the schedule in your hands.": "pt-p-654-ex1",
    "I'll leave the launch date in your hands.": "pt-p-654-ex2",
    "I've never seen that movie.": "pt-b-744-ex1",
    "I've never finished my project.": "pt-b-744-ex2",
    "We're going to watch a movie tomorrow.": "pt-t-693-ex1",
    "We're going to cook dinner tomorrow.": "pt-t-693-ex2",
    "I'll leave it to you to decide on the contract terms.": "pt-p-655-ex1",
    "I'll leave it to you to decide on the hiring plan.": "pt-p-655-ex2",
    "Have you ever met your brother?": "pt-b-745-ex1",
    "Have you ever lost my wallet?": "pt-b-745-ex2",
    "We're going to try that café this afternoon.": "pt-t-694-ex1",
    "We're going to go hiking this afternoon.": "pt-t-694-ex2",
    "Could you handle the budget sheet while I'm away?": "pt-p-656-ex1",
    "Could you handle the presentation while I'm away?": "pt-p-656-ex2",
    "I've already forgotten my password.": "pt-b-746-ex1",
    "I've already eaten there.": "pt-b-746-ex2",
    "We're going to visit the museum tonight.": "pt-t-695-ex1",
    "We're going to play board games tonight.": "pt-t-695-ex2",
    "Would you be okay to cover for me on the new project on Sunday?": "pt-p-657-ex1",
    "Would you be okay to cover for me on the budget on Monday?": "pt-p-657-ex2",
    "I haven't started a new job yet.": "pt-b-747-ex1",
    "I haven't moved to a new apartment yet.": "pt-b-747-ex2",
    "We're going to take a day trip next weekend.": "pt-t-696-ex1",
    "We're going to bake cookies next weekend.": "pt-t-696-ex2",
    "I'm sorry for the confusion about the schedule.": "pt-p-658-ex1",
    "I'm sorry for the confusion about the launch date.": "pt-p-658-ex2",
    "I've bought a car before.": "pt-b-748-ex1",
    "I've saved enough money before.": "pt-b-748-ex2",
    "We're going to go to the beach after lunch.": "pt-t-697-ex1",
    "We're going to practice yoga after lunch.": "pt-t-697-ex2",
    "My apologies for the mix-up with the report.": "pt-p-659-ex1",
    "My apologies for the mix-up with the contract.": "pt-p-659-ex2",
    "When did you walk the dog?": "pt-b-749-ex1",
    "When did you study English?": "pt-b-749-ex2",
    "We're going to watch a movie on Friday.": "pt-t-698-ex1",
    "We're going to cook dinner on Friday.": "pt-t-698-ex2",
    "I apologize for the delay with the invoice.": "pt-p-660-ex1",
    "I apologize for the delay with the agenda.": "pt-p-660-ex2",
    "Who did you meet a friend with?": "pt-b-750-ex1",
    "Who did you clean my room with?": "pt-b-750-ex2",
    "Would you like to try that café after lunch?": "pt-t-699-ex1",
    "Would you like to go hiking after lunch?": "pt-t-699-ex2",
    "Sorry it took me so long to get back to you about the contract terms.": "pt-p-661-ex1",
    "Sorry it took me so long to get back to you about the hiring plan.": "pt-p-661-ex2",
    "Why did you send a text?": "pt-b-751-ex1",
    "Why did you pay the bill?": "pt-b-751-ex2",
    "Would you like to visit the museum tomorrow?": "pt-t-700-ex1",
    "Would you like to play board games tomorrow?": "pt-t-700-ex2",
    "I'm sorry to hear about a billing error.": "pt-p-662-ex1",
    "I'm sorry to hear about a missing file.": "pt-p-662-ex2",
    "I forgot to read a book.": "pt-b-752-ex1",
    "I forgot to listen to music.": "pt-b-752-ex2",
    "Would you like to take a day trip this evening?": "pt-t-701-ex1",
    "Would you like to bake cookies this evening?": "pt-t-701-ex2",
    "I'm sorry for the trouble this caused with the budget sheet.": "pt-p-663-ex1",
    "I'm sorry for the trouble this caused with the presentation.": "pt-p-663-ex2",
    "I remembered to play the guitar.": "pt-b-753-ex1",
    "I remembered to go to bed early.": "pt-b-753-ex2",
    "Would you like to go to the beach on Sunday?": "pt-t-702-ex1",
    "Would you like to practice yoga on Sunday?": "pt-t-702-ex2",
    "Thank you for your understanding about a scheduling conflict.": "pt-p-664-ex1",
    "Thank you for your understanding about a budget gap.": "pt-p-664-ex2",
    "I tried to get up early but I couldn't.": "pt-b-754-ex1",
    "I tried to have breakfast but I couldn't.": "pt-b-754-ex2",
    "Would you like to watch a movie before dinner?": "pt-t-703-ex1",
    "Would you like to cook dinner before dinner?": "pt-t-703-ex2",
    "We're very sorry for the inconvenience regarding the report.": "pt-p-665-ex1",
    "We're very sorry for the inconvenience regarding the contract.": "pt-p-665-ex2",
    "How do you usually get to the hotel?": "pt-b-755-ex1",
    "How do you usually get to the café?": "pt-b-755-ex2",
    "How about calling a taxi after lunch?": "pt-t-704-ex1",
    "How about booking a table after lunch?": "pt-t-704-ex2",
    "I take full responsibility for a small delay.": "pt-p-666-ex1",
    "I take full responsibility for a misunderstanding.": "pt-p-666-ex2",
    "How long does it take to get to the park?": "pt-b-756-ex1",
    "How long does it take to get to the library?": "pt-b-756-ex2",
    "How about checking my email tonight?": "pt-t-705-ex1",
    "How about buying groceries tonight?": "pt-t-705-ex2",
    "I'll make sure this doesn't happen with the invoice again.": "pt-p-667-ex1",
    "I'll make sure this doesn't happen with the agenda again.": "pt-p-667-ex2",
    "How far away is the supermarket from here?": "pt-b-757-ex1",
    "How far away is the pharmacy from here?": "pt-b-757-ex2",
    "How about taking a walk on Saturday?": "pt-t-706-ex1",
    "How about watching movies on Saturday?": "pt-t-706-ex2",
    "Let me fix a billing error right away.": "pt-p-668-ex1",
    "Let me fix a missing file right away.": "pt-p-668-ex2",
    "How often do you take a shower on weekends?": "pt-b-758-ex1",
    "How often do you catch the bus before bed?": "pt-b-758-ex2",
    "How about cooking dinner this weekend?": "pt-t-707-ex1",
    "How about doing the laundry this weekend?": "pt-t-707-ex2",
    "I've already started working on a scheduling conflict.": "pt-p-669-ex1",
    "I've already started working on a budget gap.": "pt-p-669-ex2",
    "What time does the wedding start?": "pt-b-759-ex1",
    "What time does the party start?": "pt-b-759-ex2",
    "I'm planning to call a taxi tomorrow.": "pt-t-708-ex1",
    "I'm planning to book a table tomorrow.": "pt-t-708-ex2",
    "Here's how I plan to fix a small delay.": "pt-p-670-ex1",
    "Here's how I plan to fix a misunderstanding.": "pt-p-670-ex2",
    "What time does the interview finish?": "pt-b-760-ex1",
    "What time does the exam finish?": "pt-b-760-ex2",
    "I'm planning to check my email next week.": "pt-t-709-ex1",
    "I'm planning to buy groceries next week.": "pt-t-709-ex2",
    "Could we talk about a billing error so we can clear it up?": "pt-p-671-ex1",
    "Could we talk about a missing file so we can clear it up?": "pt-p-671-ex2",
    "When exactly is the game?": "pt-b-761-ex1",
    "When exactly is the trip?": "pt-b-761-ex2",
    "I'm planning to take a walk this weekend.": "pt-t-710-ex1",
    "I'm planning to watch a movie this weekend.": "pt-t-710-ex2",
    "I think there has been a scheduling conflict with the presentation.": "pt-p-672-ex1",
    "I think there has been a budget gap with the report.": "pt-p-672-ex2",
    "Where is the presentation?": "pt-b-762-ex1",
    "Where is the workshop?": "pt-b-762-ex2",
    "I'm planning to cook dinner after work.": "pt-t-711-ex1",
    "I'm planning to do the laundry after work.": "pt-t-711-ex2",
    "I'd like to flag a small delay regarding the contract.": "pt-p-673-ex1",
    "I'd like to flag a misunderstanding regarding the invoice.": "pt-p-673-ex2",
    "Are you going to the meeting?": "pt-b-763-ex1",
    "Are you going to the concert?": "pt-b-763-ex2",
    "I'm planning to walk the dog tonight.": "pt-t-712-ex1",
    "I'm planning to study English tonight.": "pt-t-712-ex2",
    "I'm a little concerned about the new project.": "pt-p-674-ex1",
    "I'm a little concerned about the budget.": "pt-p-674-ex2",
    "Do you want to go to the wedding?": "pt-b-764-ex1",
    "Do you want to go to the party?": "pt-b-764-ex2",
    "We're staying at the beach for half a day.": "pt-t-713-ex1",
    "We're staying at the gym for a whole week.": "pt-t-713-ex2",
    "Could you explain what happened with the budget sheet?": "pt-p-675-ex1",
    "Could you explain what happened with the presentation?": "pt-p-675-ex2",
    "I'm going to the interview after lunch.": "pt-b-765-ex1",
    "I'm going to the exam before work.": "pt-b-765-ex2",
    "We're here for three days on our first trip to Mexico.": "pt-t-714-ex1",
    "We're here for ten minutes on our first trip to Germany.": "pt-t-714-ex2",
    "I don't think the report includes the latest changes.": "pt-p-676-ex1",
    "I don't think the contract includes the latest changes.": "pt-p-676-ex2",
    "I'm not going to the game.": "pt-b-766-ex1",
    "I'm not going to the trip.": "pt-b-766-ex2",
    "I'm traveling with my neighbor for three days.": "pt-t-715-ex1",
    "I'm traveling with my roommate for ten minutes.": "pt-t-715-ex2",
    "I noticed a billing error on the agenda.": "pt-p-677-ex1",
    "I noticed a missing file on the budget sheet.": "pt-p-677-ex2",
    "Are you available for the presentation?": "pt-b-767-ex1",
    "Are you available for the workshop?": "pt-b-767-ex2",
    "This is my first time in Tokyo and I love the castle.": "pt-t-716-ex1",
    "This is my first time in London and I love the botanical garden.": "pt-t-716-ex2",
    "I'm not sure this is the right version of the invoice.": "pt-p-678-ex1",
    "I'm not sure this is the right version of the agenda.": "pt-p-678-ex2",
    "What's the easiest way to fix my bike?": "pt-b-768-ex1",
    "What's the easiest way to water the plants?": "pt-b-768-ex2",
    "What's the best grilled salmon in London?": "pt-t-717-ex1",
    "What's the best a veggie burger in Sydney?": "pt-t-717-ex2",
    "Something seems off with the budget sheet — could you check?": "pt-p-679-ex1",
    "Something seems off with the presentation — could you check?": "pt-p-679-ex2",
    "What should I call a taxi after lunch?": "pt-b-769-ex1",
    "What should I book a table before work?": "pt-b-769-ex2",
    "Where do locals go for dinner in London?": "pt-t-718-ex1",
    "Where do locals go for a snack in Sydney?": "pt-t-718-ex2",
    "Could you help me understand a scheduling conflict a bit better?": "pt-p-680-ex1",
    "Could you help me understand a budget gap a bit better?": "pt-p-680-ex2",
    "Do I need to check my email after dinner?": "pt-b-770-ex1",
    "Do I need to buy groceries at night?": "pt-b-770-ex2",
    "Is Sydney expensive for breakfast?": "pt-t-719-ex1",
    "Is New York expensive for lunch?": "pt-t-719-ex2",
    "That wasn't quite what we discussed about the schedule.": "pt-p-681-ex1",
    "That wasn't quite what we discussed about the launch date.": "pt-p-681-ex2",
    "Do I have to take a walk on weekends?": "pt-b-771-ex1",
    "Do I have to watch a movie before bed?": "pt-b-771-ex2",
    "How do people get around Bangkok at night?": "pt-t-720-ex1",
    "How do people get around Paris at night?": "pt-t-720-ex2",
    "I think there may be a mistake in the report.": "pt-p-682-ex1",
    "I think there may be a mistake in the contract.": "pt-p-682-ex2",
    "Do you know where I can cook dinner?": "pt-b-772-ex1",
    "Do you know where I can do the laundry?": "pt-b-772-ex2",
    "Is it safe to walk around the main market at night?": "pt-t-721-ex1",
    "Is it safe to walk around the castle at night?": "pt-t-721-ex2",
    "Let's sort out a small delay before we move on.": "pt-p-683-ex1",
    "Let's sort out a misunderstanding before we move on.": "pt-p-683-ex2",
    "Where can I buy snacks?": "pt-b-773-ex1",
    "Where can I buy stamps?": "pt-b-773-ex2",
    "What time do shops close in Singapore?": "pt-t-722-ex1",
    "What time do shops close in Toronto?": "pt-t-722-ex2",
    "I'd rather solve a billing error now than later.": "pt-p-684-ex1",
    "I'd rather solve a missing file now than later.": "pt-p-684-ex2",
    "Where can I find batteries?": "pt-b-774-ex1",
    "Where can I find sunscreen?": "pt-b-774-ex2",
    "Can I drink the tap water in Busan?": "pt-t-723-ex1",
    "Can I drink the tap water in Seoul?": "pt-t-723-ex2",
    "I understand it was a mistake — no hard feelings about a scheduling conflict.": "pt-p-685-ex1",
    "I understand it was a mistake — no hard feelings about a budget gap.": "pt-p-685-ex2",
    "Who can I ask about the report?": "pt-b-775-ex1",
    "Who can I ask about the slides?": "pt-b-775-ex2",
    "Do I need cash in Tokyo?": "pt-t-724-ex1",
    "Do I need cash in London?": "pt-t-724-ex2",
    "Thanks for owning a small delay so quickly.": "pt-p-686-ex1",
    "Thanks for owning a misunderstanding so quickly.": "pt-p-686-ex2",
    "What does my glasses mean?": "pt-b-776-ex1",
    "What does my backpack mean?": "pt-b-776-ex2",
    "Where can I find a bakery in Toronto?": "pt-t-725-ex1",
    "Where can I find a flower shop in Busan?": "pt-t-725-ex2",
    "I appreciate you fixing a billing error so fast.": "pt-p-687-ex1",
    "I appreciate you fixing a missing file so fast.": "pt-p-687-ex2",
    "How do you spell my headphones?": "pt-b-777-ex1",
    "How do you spell my notebook?": "pt-b-777-ex2",
    "What's a good day trip from Sydney?": "pt-t-726-ex1",
    "What's a good day trip from New York?": "pt-t-726-ex2",
    "It's all sorted out now — thanks for handling a scheduling conflict.": "pt-p-688-ex1",
    "It's all sorted out now — thanks for handling a budget gap.": "pt-p-688-ex2",
    "Can you write it down for me?": "pt-b-778-ex1",
    "Sure, here's a pen.": "pt-b-778-ex2",
    "Could you recommend a restaurant near the botanical garden?": "pt-t-727-ex1",
    "Could you recommend a restaurant near the observation deck?": "pt-t-727-ex2",
    "If a small delay happens again, please let me know right away.": "pt-p-689-ex1",
    "If a misunderstanding happens again, please let me know right away.": "pt-p-689-ex2",
    "Can you speak a little slower?": "pt-b-779-ex1",
    "Of course, no problem.": "pt-b-779-ex2",
    "Is the night market far from the art museum?": "pt-t-728-ex1",
    "Is the art museum far from the river?": "pt-t-728-ex2",
    "Please keep me updated if a billing error changes.": "pt-p-690-ex1",
    "Please keep me updated if a missing file changes.": "pt-p-690-ex2",
    "I think I didn't sleep well.": "pt-b-780-ex1",
    "I think I worked late.": "pt-b-780-ex2",
    "How far is Bangkok from Paris?": "pt-t-729-ex1",
    "How far is Paris from Singapore?": "pt-t-729-ex2",
    "I'm happy to help if you're still stuck with a scheduling conflict.": "pt-p-691-ex1",
    "I'm happy to help if you're still stuck with a budget gap.": "pt-p-691-ex2",
    "Maybe I skipped lunch.": "pt-b-781-ex1",
    "Maybe I have a big test.": "pt-b-781-ex2",
    "Is there a direct ferry from New York to Bangkok?": "pt-t-730-ex1",
    "Is there a direct tram from Bangkok to Paris?": "pt-t-730-ex2",
    "I'm sorry if I came across as harsh about the contract terms.": "pt-p-692-ex1",
    "I'm sorry if I came across as harsh about the hiring plan.": "pt-p-692-ex2",
    "I'm not sure, but I walked a lot.": "pt-b-782-ex1",
    "I'm not sure, but I drank too much coffee.": "pt-b-782-ex2",
    "How long does it take to get from Singapore to Toronto?": "pt-t-731-ex1",
    "How long does it take to get from Toronto to Busan?": "pt-t-731-ex2",
    "I didn't mean to sound impatient about the invoice.": "pt-p-693-ex1",
    "I didn't mean to sound impatient about the agenda.": "pt-p-693-ex2",
    "Actually, I'm meeting new people.": "pt-b-783-ex1",
    "Actually, I have good news.": "pt-b-783-ex2",
    "What's the cheapest way to get from Busan to Seoul?": "pt-t-732-ex1",
    "What's the cheapest way to get from Seoul to Tokyo?": "pt-t-732-ex2",
    "Let's set up a quick call to clear up a small delay.": "pt-p-694-ex1",
    "Let's set up a quick call to clear up a misunderstanding.": "pt-p-694-ex2",
    "I'm sorry, but I'm almost out of time.": "pt-b-784-ex1",
    "I'm sorry, but I missed my bus.": "pt-b-784-ex2",
    "I have an hour in Singapore — what should I see?": "pt-t-733-ex1",
    "I have two hours in Toronto — what should I see?": "pt-t-733-ex2",
    "I'd like to hear your side of a billing error.": "pt-p-695-ex1",
    "I'd like to hear your side of a missing file.": "pt-p-695-ex2",
    "Well, I didn't sleep well.": "pt-b-785-ex1",
    "Well, I worked late.": "pt-b-785-ex2",
    "Where is the check-in counter for the 9 a.m. flight?": "pt-t-734-ex1",
    "Where is the check-in counter for the afternoon flight?": "pt-t-734-ex2",
    "I think we both want the same thing for the new project.": "pt-p-696-ex1",
    "I think we both want the same thing for the budget.": "pt-p-696-ex2",
    "By the way, I skipped lunch.": "pt-b-786-ex1",
    "By the way, I have a big test.": "pt-b-786-ex2",
    "Is the early flight on time?": "pt-t-735-ex1",
    "Is the direct flight on time?": "pt-t-735-ex2",
    "No need to apologize — these things happen with the budget sheet.": "pt-p-697-ex1",
    "No need to apologize — these things happen with the presentation.": "pt-p-697-ex2",
    "I hope I walked a lot.": "pt-b-787-ex1",
    "I hope I drank too much coffee.": "pt-b-787-ex2",
    "Has the evening flight been delayed?": "pt-t-736-ex1",
    "Has the 9 a.m. flight been delayed?": "pt-t-736-ex2",
    "It's not a problem at all — thanks for letting me know about a scheduling conflict.": "pt-p-698-ex1",
    "It's not a problem at all — thanks for letting me know about a budget gap.": "pt-p-698-ex2",
    "I'm sure I'm meeting new people.": "pt-b-788-ex1",
    "I'm sure I have good news.": "pt-b-788-ex2",
    "Which gate does the afternoon flight leave from?": "pt-t-737-ex1",
    "Which gate does the early flight leave from?": "pt-t-737-ex2",
    "I'd appreciate it if we could avoid a small delay next time.": "pt-p-699-ex1",
    "I'd appreciate it if we could avoid a misunderstanding next time.": "pt-p-699-ex2",
    "I'm afraid I'm almost out of time.": "pt-b-789-ex1",
    "I'm afraid I missed my bus.": "pt-b-789-ex2",
    "Which gate is the direct flight boarding at?": "pt-t-738-ex1",
    "Which gate is the evening flight boarding at?": "pt-t-738-ex2",
    "What do you think about the schedule?": "pt-p-700-ex1",
    "What do you think about the launch date?": "pt-p-700-ex2",
    "Also, I didn't sleep well.": "pt-b-790-ex1",
    "Also, I worked late.": "pt-b-790-ex2",
    "How long is the layover in Tokyo?": "pt-t-739-ex1",
    "How long is the layover in London?": "pt-t-739-ex2",
    "I'd love to hear your opinion on the contract terms.": "pt-p-701-ex1",
    "I'd love to hear your opinion on the hiring plan.": "pt-p-701-ex2",
    "But I skipped lunch.": "pt-b-791-ex1",
    "But I have a big test.": "pt-b-791-ex2",
    "Where do I collect my bags from the 9 a.m. flight?": "pt-t-740-ex1",
    "Where do I collect my bags from the afternoon flight?": "pt-t-740-ex2",
    "In my opinion, the report needs a little more work.": "pt-p-702-ex1",
    "In my opinion, the contract needs a little more work.": "pt-p-702-ex2",
    "So I walked a lot.": "pt-b-792-ex1",
    "So I drank too much coffee.": "pt-b-792-ex2",
    "Is my carry-on bag allowed in the cabin?": "pt-t-741-ex1",
    "Is my backpack allowed in the cabin?": "pt-t-741-ex2",
    "From my point of view, the new project looks good.": "pt-p-703-ex1",
    "From my point of view, the budget looks good.": "pt-p-703-ex2",
    "And then I'm meeting new people.": "pt-b-793-ex1",
    "And then I have good news.": "pt-b-793-ex2",
    "Does the airline charge for laptop bag?": "pt-t-742-ex1",
    "Does the airline charge for camera bag?": "pt-t-742-ex2",
    "I think the invoice is a strong idea.": "pt-p-704-ex1",
    "I think the agenda is a strong idea.": "pt-p-704-ex2",
    "Here's your a camera.": "pt-b-794-ex1",
    "Here's your a dictionary.": "pt-b-794-ex2",
    "Can I bring my wallet through security?": "pt-t-743-ex1",
    "Can I bring my phone through security?": "pt-t-743-ex2",
    "I think we should focus on the schedule first.": "pt-p-705-ex1",
    "I think we should focus on the launch date first.": "pt-p-705-ex2",
    "Here's your a latte.": "pt-b-795-ex1",
    "Here's your a lemonade.": "pt-b-795-ex2",
    "Where is the security line for the early flight?": "pt-t-744-ex1",
    "Where is the security line for the direct flight?": "pt-t-744-ex2",
    "I think it might be better to send the report first.": "pt-p-706-ex1",
    "I think it might be better to review the draft first.": "pt-p-706-ex2",
    "Here's your dumplings.": "pt-b-796-ex1",
    "Here's your ramen.": "pt-b-796-ex2",
    "Is there a lounge in the office?": "pt-t-745-ex1",
    "Is there a lounge in the mall?": "pt-t-745-ex2",
    "I'm leaning toward the budget sheet for this.": "pt-p-707-ex1",
    "I'm leaning toward the presentation for this.": "pt-p-707-ex2",
    "I'd like an iced americano, please.": "pt-b-797-ex1",
    "I'd like a green tea, please.": "pt-b-797-ex2",
    "What's the baggage allowance for the evening flight?": "pt-t-746-ex1",
    "What's the baggage allowance for the 9 a.m. flight?": "pt-t-746-ex2",
    "I'm not entirely sure about the contract terms yet.": "pt-p-708-ex1",
    "I'm not entirely sure about the hiring plan yet.": "pt-p-708-ex2",
    "Can I get a smoothie?": "pt-b-798-ex1",
    "Can I get a glass of water?": "pt-b-798-ex2",
    "Can I check in online for the afternoon flight?": "pt-t-747-ex1",
    "Can I check in online for the early flight?": "pt-t-747-ex2",
    "I have a few thoughts about the report — may I share them?": "pt-p-709-ex1",
    "I have a few thoughts about the contract — may I share them?": "pt-p-709-ex2",
    "Can I get bibimbap, please?": "pt-b-799-ex1",
    "Can I get spicy noodles, please?": "pt-b-799-ex2",
    "How early should I arrive for the direct flight?": "pt-t-748-ex1",
    "How early should I arrive for the evening flight?": "pt-t-748-ex2",
    "May I offer some feedback on the invoice?": "pt-p-710-ex1",
    "May I offer some feedback on the agenda?": "pt-p-710-ex2",
    "I'll have grilled salmon.": "pt-b-800-ex1",
    "I'll have a veggie burger.": "pt-b-800-ex2",
    "Could I get an aisle seat on the 9 a.m. flight?": "pt-t-749-ex1",
    "Could I get an aisle seat on the afternoon flight?": "pt-t-749-ex2",
    "I really like what you did with the budget sheet.": "pt-p-711-ex1",
    "I really like what you did with the presentation.": "pt-p-711-ex2",
    "I'll have a hot chocolate.": "pt-b-801-ex1",
    "I'll have fresh orange juice.": "pt-b-801-ex2",
    "Is there an upgrade for the early flight?": "pt-t-750-ex1",
    "Is there an upgrade for the direct flight?": "pt-t-750-ex2",
    "Great work on the report — it's very clear.": "pt-p-712-ex1",
    "Great work on the contract — it's very clear.": "pt-p-712-ex2",
    "I don't eat dairy.": "pt-b-803-ex1",
    "I don't eat sugar.": "pt-b-803-ex2",
    "What time does the evening flight start boarding?": "pt-t-751-ex1",
    "What time does the 9 a.m. flight start boarding?": "pt-t-751-ex2",
    "You did a fantastic job with the new project.": "pt-p-713-ex1",
    "You did a fantastic job with the budget.": "pt-p-713-ex2",
    "Could I get it without onions?": "pt-b-804-ex1",
    "Could I get it without cilantro?": "pt-b-804-ex2",
    "Where can I get a new laptop for the trip?": "pt-t-752-ex1",
    "Where can I get an umbrella for the trip?": "pt-t-752-ex2",
    "One small suggestion about the invoice: could we make it shorter?": "pt-p-714-ex1",
    "One small suggestion about the agenda: could we make it shorter?": "pt-p-714-ex2",
    "Is there cheese in it?": "pt-b-805-ex1",
    "Is there eggs in it?": "pt-b-805-ex2",
    "Is downtown close to the gate?": "pt-t-753-ex1",
    "Is the bus stop close to the gate?": "pt-t-753-ex2",
    "Could we try a different approach to the schedule?": "pt-p-715-ex1",
    "Could we try a different approach to the launch date?": "pt-p-715-ex2",
    "What's in fried rice?": "pt-b-806-ex1",
    "What's in chicken soup?": "pt-b-806-ex2",
    "My carry-on bag didn't arrive.": "pt-t-754-ex1",
    "My suitcase didn't arrive.": "pt-t-754-ex2",
    "What if we approve the request instead for the launch date?": "pt-p-716-ex1",
    "What if we confirm the details instead for the contract terms?": "pt-p-716-ex2",
    "I'll take this umbrella.": "pt-b-807-ex1",
    "I'll take this notebook.": "pt-b-807-ex2",
    "I'm looking for the baggage claim for the afternoon flight.": "pt-t-755-ex1",
    "I'm looking for the baggage claim for the early flight.": "pt-t-755-ex2",
    "Here's another option for the contract terms — what do you think?": "pt-p-717-ex1",
    "Here's another option for the hiring plan — what do you think?": "pt-p-717-ex2",
    "I'll take a cheese pizza.": "pt-b-808-ex1",
    "I'll take beef tacos.": "pt-b-808-ex2",
    "Where is the transit desk for the direct flight?": "pt-t-756-ex1",
    "Where is the transit desk for the evening flight?": "pt-t-756-ex2",
    "I see it a bit differently, especially about the new project.": "pt-p-718-ex1",
    "I see it a bit differently, especially about the budget.": "pt-p-718-ex2",
    "That's all, thanks.": "pt-b-809-ex1",
    "Great, I'll get that started.": "pt-b-809-ex2",
    "Do I need to go through security again for the 9 a.m. flight?": "pt-t-757-ex1",
    "Do I need to go through security again for the afternoon flight?": "pt-t-757-ex2",
    "I understand your point about the schedule, but I have a different view.": "pt-p-719-ex1",
    "I understand your point about the launch date, but I have a different view.": "pt-p-719-ex2",
    "That's it, thanks.": "pt-b-810-ex1",
    "Okay, on its way.": "pt-b-810-ex2",
    "Is the station after security?": "pt-t-758-ex1",
    "Is the airport after security?": "pt-t-758-ex2",
    "That's a fair point about the budget sheet — thanks for raising it.": "pt-p-720-ex1",
    "That's a fair point about the presentation — thanks for raising it.": "pt-p-720-ex2",
    "I'll eat here, please.": "pt-b-811-ex1",
    "Sure, it's for here.": "pt-b-811-ex2",
    "How much is a parking spot at the airport?": "pt-t-759-ex1",
    "How much is a charger at the airport?": "pt-t-759-ex2",
    "You're right about a billing error — let me fix that.": "pt-p-721-ex1",
    "You're right about a missing file — let me fix that.": "pt-p-721-ex2",
    "I'll take it to go, please.": "pt-b-812-ex1",
    "No problem, I'll pack it up.": "pt-b-812-ex2",
    "Is there a pharmacy in the arrival hall?": "pt-t-760-ex1",
    "Is there a convenience store in the arrival hall?": "pt-t-760-ex2",
    "I completely agree with your take on the contract terms.": "pt-p-722-ex1",
    "I completely agree with your take on the hiring plan.": "pt-p-722-ex2",
    "Is this pancakes spicy?": "pt-b-813-ex1",
    "Is this fresh salad spicy?": "pt-b-813-ex2",
    "Where can I take a taxi to the hotel?": "pt-t-761-ex1",
    "Where can I take a taxi to the café?": "pt-t-761-ex2",
    "I couldn't agree more about the new project.": "pt-p-723-ex1",
    "I couldn't agree more about the budget.": "pt-p-723-ex2",
    "Is this dumplings vegetarian?": "pt-b-814-ex1",
    "Is this ramen vegetarian?": "pt-b-814-ex2",
    "What's the fastest way to the airport for 5:15?": "pt-t-762-ex1",
    "What's the fastest way to the airport for 10 a.m.?": "pt-t-762-ex2",
    "That makes a lot of sense for the report.": "pt-p-724-ex1",
    "That makes a lot of sense for the contract.": "pt-p-724-ex2",
    "Do you have a latte?": "pt-b-815-ex1",
    "Do you have a lemonade?": "pt-b-815-ex2",
    "Does the subway go to the airport?": "pt-t-763-ex1",
    "Does the bus go to the airport?": "pt-t-763-ex2",
    "Good catch on a scheduling conflict — I hadn't noticed that.": "pt-p-725-ex1",
    "Good catch on a budget gap — I hadn't noticed that.": "pt-p-725-ex2",
    "Do you have bibimbap?": "pt-b-816-ex1",
    "Do you have spicy noodles?": "pt-b-816-ex2",
    "How early should I leave for the early flight?": "pt-t-764-ex1",
    "How early should I leave for the direct flight?": "pt-t-764-ex2",
    "Thanks for pointing out a small delay in the contract.": "pt-p-726-ex1",
    "Thanks for pointing out a misunderstanding in the invoice.": "pt-p-726-ex2",
    "Do you have an umbrella?": "pt-b-817-ex1",
    "Do you have cold medicine?": "pt-b-817-ex2",
    "Is 12 B7?": "pt-t-765-ex1",
    "Is B7 24A?": "pt-t-765-ex2",
    "I hadn't thought about the schedule that way.": "pt-p-727-ex1",
    "I hadn't thought about the launch date that way.": "pt-p-727-ex2",
    "I'll pay by mobile pay.": "pt-b-818-ex1",
    "I'll pay by bank transfer.": "pt-b-818-ex2",
    "Is there an ATM near the park?": "pt-t-766-ex1",
    "Is there an ATM near the library?": "pt-t-766-ex2",
    "Let's do it your way for the contract terms.": "pt-p-728-ex1",
    "Let's do it your way for the hiring plan.": "pt-p-728-ex2",
    "Can I pay by mobile pay?": "pt-b-819-ex1",
    "Can I pay by bank transfer?": "pt-b-819-ex2",
    "Is there a fee for withdrawing ten dollars?": "pt-t-767-ex1",
    "Is there a fee for withdrawing fifteen dollars?": "pt-t-767-ex2",
    "I'm open to your suggestion about the new project.": "pt-p-729-ex1",
    "I'm open to your suggestion about the budget.": "pt-p-729-ex2",
    "Please keep the change.": "pt-b-820-ex1",
    "Thank you very much!": "pt-b-820-ex2",
    "Do you accept cash?": "pt-t-768-ex1",
    "Do you accept card?": "pt-t-768-ex2",
    "Could you explain your reasoning on the schedule a bit more?": "pt-p-730-ex1",
    "Could you explain your reasoning on the launch date a bit more?": "pt-p-730-ex2",
    "Here you go.": "pt-b-821-ex1",
    "Thanks so much.": "pt-b-821-ex2",
    "Where can I find a currency exchange near the supermarket?": "pt-t-769-ex1",
    "Where can I find a currency exchange near the pharmacy?": "pt-t-769-ex2",
    "What are the pros and cons of the invoice?": "pt-p-731-ex1",
    "What are the pros and cons of the agenda?": "pt-p-731-ex2",
    "There you go.": "pt-b-822-ex1",
    "Thanks, that's perfect.": "pt-b-822-ex2",
    "What's the exchange rate for US dollars?": "pt-t-770-ex1",
    "What's the exchange rate for euros?": "pt-t-770-ex2",
    "What's the main risk with the contract terms?": "pt-p-732-ex1",
    "What's the main risk with the hiring plan?": "pt-p-732-ex2",
    "No, thank you.": "pt-b-823-ex1",
    "Okay, no problem.": "pt-b-823-ex2",
    "Is there a bank near the river?": "pt-t-771-ex1",
    "Is there a bank near the harbor?": "pt-t-771-ex2",
    "What's the main benefit of the budget sheet?": "pt-p-733-ex1",
    "What's the main benefit of the presentation?": "pt-p-733-ex2",
    "Yes, please.": "pt-b-824-ex1",
    "Coming right up.": "pt-b-824-ex2",
    "Can I pay with Japanese yen?": "pt-t-772-ex1",
    "Can I pay with Thai baht?": "pt-t-772-ex2",
    "How would this change the new project?": "pt-p-734-ex1",
    "How would this change the budget?": "pt-p-734-ex2",
    "Sounds good!": "pt-b-825-ex1",
    "Great, see you then!": "pt-b-825-ex2",
    "Is there a commission for changing Vietnamese dong?": "pt-t-773-ex1",
    "Is there a commission for changing US dollars?": "pt-t-773-ex2",
    "Who else should weigh in on the schedule?": "pt-p-735-ex1",
    "Who else should weigh in on the launch date?": "pt-p-735-ex2",
    "Sounds great!": "pt-b-826-ex1",
    "Awesome, it's a plan.": "pt-b-826-ex2",
    "Could I get some small bills for twenty bucks?": "pt-t-774-ex1",
    "Could I get some small bills for half price?": "pt-t-774-ex2",
    "Let's take a vote on the contract terms.": "pt-p-736-ex1",
    "Let's take a vote on the hiring plan.": "pt-p-736-ex2",
    "That's a really good idea.": "pt-b-827-ex1",
    "Right? I'm glad you like it.": "pt-b-827-ex2",
    "Do you take euros at this a supermarket?": "pt-t-775-ex1",
    "Do you take Japanese yen at this a bakery?": "pt-t-775-ex2",
    "It sounds like most of us agree on the new project.": "pt-p-737-ex1",
    "It sounds like most of us agree on the budget.": "pt-p-737-ex2",
    "Good idea!": "pt-b-828-ex1",
    "Let's do it.": "pt-b-828-ex2",
    "Where can I buy a SIM card for Vietnam?": "pt-t-776-ex1",
    "Where can I buy a SIM card for Thailand?": "pt-t-776-ex2",
    "We seem to have two options for the schedule — let's compare them.": "pt-p-738-ex1",
    "We seem to have two options for the launch date — let's compare them.": "pt-p-738-ex2",
    "Me too, actually.": "pt-b-829-ex1",
    "Really? What a coincidence.": "pt-b-829-ex2",
    "How much is a SIM card for a week?": "pt-t-777-ex1",
    "How much is a SIM card for two weeks?": "pt-t-777-ex2",
    "I'd like to hear both sides before we decide on the contract terms.": "pt-p-739-ex1",
    "I'd like to hear both sides before we decide on the hiring plan.": "pt-p-739-ex2",
    "Me neither, honestly.": "pt-b-830-ex1",
    "Glad I'm not the only one.": "pt-b-830-ex2",
    "Is there Wi-Fi at the bank?": "pt-t-778-ex1",
    "Is there Wi-Fi at the museum?": "pt-t-778-ex2",
    "Let's write down the next steps for the new project.": "pt-p-740-ex1",
    "Let's write down the next steps for the budget.": "pt-p-740-ex2",
    "You're right.": "pt-b-831-ex1",
    "Thanks for hearing me out.": "pt-b-831-ex2",
    "What's the Wi-Fi password at the beach?": "pt-t-779-ex1",
    "What's the Wi-Fi password at the gym?": "pt-t-779-ex2",
    "Could you summarize what you just said about the schedule?": "pt-p-741-ex1",
    "Could you summarize what you just said about the launch date?": "pt-p-741-ex2",
    "I agree.": "pt-b-832-ex1",
    "Then it's settled.": "pt-b-832-ex2",
    "Does the Wi-Fi at the office work well?": "pt-t-780-ex1",
    "Does the Wi-Fi at the mall work well?": "pt-t-780-ex2",
    "Just to make sure I've got it right about the contract terms — you said yes?": "pt-p-742-ex1",
    "Just to make sure I've got it right about the hiring plan — you said yes?": "pt-p-742-ex2",
    "It's no problem at all.": "pt-b-833-ex1",
    "You're the best.": "pt-b-833-ex2",
    "Can I charge my phone at downtown?": "pt-t-782-ex1",
    "Can I charge my phone at the bus stop?": "pt-t-782-ex2",
    "I like the direction of the new project.": "pt-p-743-ex1",
    "I like the direction of the budget.": "pt-p-743-ex2",
    "Take your time.": "pt-b-834-ex1",
    "Thanks, I'll be quick.": "pt-b-834-ex2",
    "Is there a power outlet near the station?": "pt-t-783-ex1",
    "Is there a power outlet near the airport?": "pt-t-783-ex2",
    "I think we're on the right track with the report.": "pt-p-744-ex1",
    "I think we're on the right track with the contract.": "pt-p-744-ex2",
    "Hang on a second.": "pt-b-835-ex1",
    "Sure, no rush.": "pt-b-835-ex2",
    "Where can I buy a charger for my passport?": "pt-t-784-ex1",
    "Where can I buy a charger for my umbrella?": "pt-t-784-ex2",
    "Let's keep the momentum going on the schedule.": "pt-p-745-ex1",
    "Let's keep the momentum going on the launch date.": "pt-p-745-ex2",
    "Wait a minute.": "pt-b-836-ex1",
    "Okay, what's up?": "pt-b-836-ex2",
    "Does the hotel have a public phone?": "pt-t-785-ex1",
    "Does the café have a public phone?": "pt-t-785-ex2",
    "Nice progress on the invoice this week!": "pt-p-746-ex1",
    "Nice progress on the agenda this week!": "pt-p-746-ex2",
    "After you.": "pt-b-837-ex1",
    "Thanks, that's kind.": "pt-b-837-ex2",
    "Can I make an international call from the park?": "pt-t-786-ex1",
    "Can I make an international call from the library?": "pt-t-786-ex2",
    "Thanks for the clear explanation of the contract terms.": "pt-p-747-ex1",
    "Thanks for the clear explanation of the hiring plan.": "pt-p-747-ex2",
    "Go ahead.": "pt-b-838-ex1",
    "Thanks a lot.": "pt-b-838-ex2",
    "How much is international roaming for a month?": "pt-t-787-ex1",
    "How much is international roaming for one day?": "pt-t-787-ex2",
    "That's exactly what I was thinking about the new project.": "pt-p-748-ex1",
    "That's exactly what I was thinking about the budget.": "pt-p-748-ex2",
    "Welcome!": "pt-b-839-ex1",
    "Thank you. It's lovely here.": "pt-b-839-ex2",
    "Is there a translation app you recommend for Korean?": "pt-t-788-ex1",
    "Is there a translation app you recommend for Spanish?": "pt-t-788-ex2",
    "I wouldn't change a thing about the budget sheet.": "pt-p-749-ex1",
    "I wouldn't change a thing about the presentation.": "pt-p-749-ex2",
    "Come in, please.": "pt-b-840-ex1",
    "Thanks for having me.": "pt-b-840-ex2",
    "Could you type it into a map app?": "pt-t-789-ex1",
    "Could you type it into a banking app?": "pt-t-789-ex2",
    "Could you give me a quote for the report?": "pt-p-750-ex1",
    "Could you give me a quote for the contract?": "pt-p-750-ex2",
    "Make yourself at home.": "pt-b-841-ex1",
    "Thank you, I feel comfortable already.": "pt-b-841-ex2",
    "Does a ride-hailing app work here?": "pt-t-790-ex1",
    "Does a translation app work here?": "pt-t-790-ex2",
    "Could you send an estimate for the schedule?": "pt-p-751-ex1",
    "Could you send an estimate for the launch date?": "pt-p-751-ex2",
    "Have a seat.": "pt-b-842-ex1",
    "Thanks, this place is nice.": "pt-b-842-ex2",
    "Can I use a weather app to get to the library?": "pt-t-791-ex1",
    "Can I use a food delivery app to get to the supermarket?": "pt-t-791-ex2",
    "What's the total cost for the invoice?": "pt-p-752-ex1",
    "What's the total cost for the agenda?": "pt-p-752-ex2",
    "Have a nice trip.": "pt-b-843-ex1",
    "Thanks, see you when I'm back.": "pt-b-843-ex2",
    "Where can I do laundry near the supermarket?": "pt-t-792-ex1",
    "Where can I do laundry near the pharmacy?": "pt-t-792-ex2",
    "Is there any flexibility on the price for the budget sheet?": "pt-p-753-ex1",
    "Is there any flexibility on the price for the presentation?": "pt-p-753-ex2",
    "Have a good weekend.": "pt-b-844-ex1",
    "You too, see you Monday.": "pt-b-844-ex2",
    "How much is laundry at the bank?": "pt-t-793-ex1",
    "How much is laundry at the museum?": "pt-t-793-ex2",
    "Could you offer a better rate for the contract terms?": "pt-p-754-ex1",
    "Could you offer a better rate for the hiring plan?": "pt-p-754-ex2",
    "Have a great day.": "pt-b-845-ex1",
    "Thanks, you too!": "pt-b-845-ex2",
    "Is there a hair salon near the beach?": "pt-t-794-ex1",
    "Is there a hair salon near the gym?": "pt-t-794-ex2",
    "What's included in the price for the report?": "pt-p-755-ex1",
    "What's included in the price for the contract?": "pt-p-755-ex2",
    "Good luck!": "pt-b-846-ex1",
    "Thanks, I'll need it!": "pt-b-846-ex2",
    "Where can I get a haircut near the office?": "pt-t-795-ex1",
    "Where can I get a haircut near the mall?": "pt-t-795-ex2",
    "Are there any extra fees for the new project?": "pt-p-756-ex1",
    "Are there any extra fees for the budget?": "pt-p-756-ex2",
    "Get well soon.": "pt-b-847-ex1",
    "Thank you, I'm resting well.": "pt-b-847-ex2",
    "Is there a post office near downtown?": "pt-t-796-ex1",
    "Is there a post office near the bus stop?": "pt-t-796-ex2",
    "Could you break down the cost of the invoice for me?": "pt-p-757-ex1",
    "Could you break down the cost of the agenda for me?": "pt-p-757-ex2",
    "Happy birthday!": "pt-b-848-ex1",
    "Thank you so much!": "pt-b-848-ex2",
    "How much to send a map to Thailand?": "pt-t-797-ex1",
    "How much to send a receipt to Mexico?": "pt-t-797-ex2",
    "Is the price for the budget sheet fixed or negotiable?": "pt-p-758-ex1",
    "Is the price for the presentation fixed or negotiable?": "pt-p-758-ex2",
    "Congratulations!": "pt-b-849-ex1",
    "Thanks, I'm so happy.": "pt-b-849-ex2",
    "Where can I buy stamps for Mexico?": "pt-t-798-ex1",
    "Where can I buy stamps for Germany?": "pt-t-798-ex2",
    "If we order more, could you lower the price for the report?": "pt-p-759-ex1",
    "If we order more, could you lower the price for the contract?": "pt-p-759-ex2",
    "Well done!": "pt-b-850-ex1",
    "Thank you, it took a lot of work.": "pt-b-850-ex2",
    "Can I send a package to Spain from here?": "pt-t-799-ex1",
    "Can I send a package to Italy from here?": "pt-t-799-ex2",
    "Could we agree on a payment schedule for the invoice?": "pt-p-760-ex1",
    "Could we agree on a payment schedule for the agenda?": "pt-p-760-ex2",
    "Nice work!": "pt-b-851-ex1",
    "Thanks, I really appreciate it.": "pt-b-851-ex2",
    "Is there a gym near the station?": "pt-t-800-ex1",
    "Is there a gym near the airport?": "pt-t-800-ex2",
    "What are your payment terms for the budget sheet?": "pt-p-761-ex1",
    "What are your payment terms for the presentation?": "pt-p-761-ex2",
    "Long time no see.": "pt-b-852-ex1",
    "It's been ages! How are you?": "pt-b-852-ex2",
    "Where can I rent a towel for soccer?": "pt-t-801-ex1",
    "Where can I rent a towel for tennis?": "pt-t-801-ex2",
    "Could we pay for the report in two installments?": "pt-p-762-ex1",
    "Could we pay for the contract in two installments?": "pt-p-762-ex2",
    "What's new?": "pt-b-854-ex1",
    "Nothing much, just work. You?": "pt-b-854-ex2",
    "I've lost my charger in the library.": "pt-t-802-ex1",
    "I've lost my keys in the supermarket.": "pt-t-802-ex2",
    "Can you confirm the delivery date for the invoice?": "pt-p-763-ex1",
    "Can you confirm the delivery date for the agenda?": "pt-p-763-ex2",
    "Not much.": "pt-b-855-ex1",
    "Same here. Let's grab coffee.": "pt-b-855-ex2",
    "I left my glasses at the pharmacy.": "pt-t-803-ex1",
    "I left my backpack at the bank.": "pt-t-803-ex2",
    "What's the lead time for the budget sheet?": "pt-p-764-ex1",
    "What's the lead time for the presentation?": "pt-p-764-ex2",
    "Pretty good.": "pt-b-856-ex1",
    "That's great to hear.": "pt-b-856-ex2",
    "Has anyone found my headphones near the museum?": "pt-t-804-ex1",
    "Has anyone found my notebook near the beach?": "pt-t-804-ex2",
    "Could you deliver the report by Monday?": "pt-p-765-ex1",
    "Could you deliver the contract by Tuesday?": "pt-p-765-ex2",
    "I'm good, thanks.": "pt-b-857-ex1",
    "Good to hear. What have you been up to?": "pt-b-857-ex2",
    "My passport was stolen at the mall.": "pt-t-806-ex1",
    "My umbrella was stolen at downtown.": "pt-t-806-ex2",
    "I'd like to confirm our agreement on the schedule.": "pt-p-766-ex1",
    "I'd like to confirm our agreement on the launch date.": "pt-p-766-ex2",
    "Same here.": "pt-b-858-ex1",
    "Nice, we think alike.": "pt-b-858-ex2",
    "Where is the police station near the hotel?": "pt-t-807-ex1",
    "Where is the police station near the café?": "pt-t-807-ex2",
    "Let's put our agreement on the contract terms in writing.": "pt-p-767-ex1",
    "Let's put our agreement on the hiring plan in writing.": "pt-p-767-ex2",
    "Let me check that for you.": "pt-b-859-ex1",
    "Sure, no hurry.": "pt-b-859-ex2",
    "Can I make a police report for my charger?": "pt-t-808-ex1",
    "Can I make a police report for my keys?": "pt-t-808-ex2",
    "Could you draft a short contract for the new project?": "pt-p-768-ex1",
    "Could you draft a short contract for the budget?": "pt-p-768-ex2",
    "Let me ask.": "pt-b-860-ex1",
    "Thanks, I appreciate it.": "pt-b-860-ex2",
    "I need help with a lost passport.": "pt-t-809-ex1",
    "I need help with a stolen wallet.": "pt-t-809-ex2",
    "I've reviewed the contract for the invoice.": "pt-p-769-ex1",
    "I've reviewed the contract for the agenda.": "pt-p-769-ex2",
    "I'll check and tell you.": "pt-b-861-ex1",
    "Great, thanks.": "pt-b-861-ex2",
    "Could you help me with a lost key?": "pt-t-810-ex1",
    "Could you help me with a flat tire?": "pt-t-810-ex2",
    "Could we make a small change to the terms for the budget sheet?": "pt-p-770-ex1",
    "Could we make a small change to the terms for the presentation?": "pt-p-770-ex2",
    "I'll let you know soon.": "pt-b-862-ex1",
    "Perfect, thanks.": "pt-b-862-ex2",
    "Is there someone who speaks French at the library?": "pt-t-811-ex1",
    "Is there someone who speaks Vietnamese at the supermarket?": "pt-t-811-ex2",
    "I think we're close to a deal on the schedule.": "pt-p-771-ex1",
    "I think we're close to a deal on the launch date.": "pt-p-771-ex2",
    "Just in case.": "pt-b-863-ex1",
    "Good thinking.": "pt-b-863-ex2",
    "Could you call my boss for me?": "pt-t-812-ex1",
    "Could you call my cousin for me?": "pt-t-812-ex2",
    "Could we meet in the middle on the price for the report?": "pt-p-772-ex1",
    "Could we meet in the middle on the price for the contract?": "pt-p-772-ex2",
    "No worries whatsoever.": "pt-b-864-ex1",
    "Thanks for being so easygoing.": "pt-b-864-ex2",
    "I need to contact my sister urgently.": "pt-t-813-ex1",
    "I need to contact my brother urgently.": "pt-t-813-ex2",
    "That's a bit above our budget for the invoice.": "pt-p-773-ex1",
    "That's a bit above our budget for the agenda.": "pt-p-773-ex2",
    "It's up to you.": "pt-b-865-ex1",
    "Okay, then let's go with the first one.": "pt-b-865-ex2",
    "My phone isn't working.": "pt-t-814-ex1",
    "My bank card isn't working.": "pt-t-814-ex2",
    "Our budget for the budget sheet is around a little more than that.": "pt-p-774-ex1",
    "Our budget for the presentation is around ten dollars.": "pt-p-774-ex2",
    "Whatever you like.": "pt-b-866-ex1",
    "Then I'll pick the café.": "pt-b-866-ex2",
    "Where can I repair laptop near here?": "pt-t-815-ex1",
    "Where can I repair camera near here?": "pt-t-815-ex2",
    "What's the best you can do on the report?": "pt-p-775-ex1",
    "What's the best you can do on the contract?": "pt-p-775-ex2",
    "I don't mind.": "pt-b-867-ex1",
    "Great, then let's do that.": "pt-b-867-ex2",
    "Could you recommend a repair shop for charger?": "pt-t-816-ex1",
    "Could you recommend a repair shop for headphones?": "pt-t-816-ex2",
    "If we sign this week, could you include the invoice in the deal?": "pt-p-776-ex1",
    "If we sign this week, could you include the agenda in the deal?": "pt-p-776-ex2",
    "Either is fine.": "pt-b-868-ex1",
    "Okay, I'll pick for us.": "pt-b-868-ex2",
    "I locked myself out of my room.": "pt-t-817-ex1",
    "I locked myself out of the rental car.": "pt-t-817-ex2",
    "Could you hold the offer for the contract terms until Thursday?": "pt-p-777-ex1",
    "Could you hold the offer for the hiring plan until Friday?": "pt-p-777-ex2",
    "That works for me.": "pt-b-869-ex1",
    "Perfect, it's a plan.": "pt-b-869-ex2",
    "Could you call a locksmith to the park?": "pt-t-818-ex1",
    "Could you call a locksmith to the library?": "pt-t-818-ex2",
    "I need to check with the team before we agree on the launch date.": "pt-p-778-ex1",
    "I need to check with the design team before we agree on the contract terms.": "pt-p-778-ex2",
    "That doesn't work for me.": "pt-b-870-ex1",
    "No problem, what time is better?": "pt-b-870-ex2",
    "I missed my flight to Sydney.": "pt-t-819-ex1",
    "I missed my flight to New York.": "pt-t-819-ex2",
    "I'll need approval from the accounting team for the presentation.": "pt-p-779-ex1",
    "I'll need approval from my colleague for the report.": "pt-p-779-ex2",
    "I'm on my way to you now.": "pt-b-871-ex1",
    "Great, see you in ten.": "pt-b-871-ex2",
    "Excuse me, is this the supermarket?": "pt-t-820-ex1",
    "Excuse me, is this the pharmacy?": "pt-t-820-ex2",
    "Could you send the final version of the budget sheet for signing?": "pt-p-780-ex1",
    "Could you send the final version of the presentation for signing?": "pt-p-780-ex2",
    "I'm almost there.": "pt-b-872-ex1",
    "Okay, I'm at the door.": "pt-b-872-ex2",
    "Excuse me, do you work here at the bank?": "pt-t-821-ex1",
    "Excuse me, do you work here at the museum?": "pt-t-821-ex2",
    "I've signed the report and sent it back.": "pt-p-781-ex1",
    "I've signed the contract and sent it back.": "pt-p-781-ex2",
    "I'll be right back.": "pt-b-873-ex1",
    "Sure, I'll be here.": "pt-b-873-ex2",
    "Sorry to bother you, is there a coffee shop near here?": "pt-t-822-ex1",
    "Sorry to bother you, is there a bookstore near here?": "pt-t-822-ex2",
    "Could you confirm that you received the signed the invoice?": "pt-p-782-ex1",
    "Could you confirm that you received the signed the agenda?": "pt-p-782-ex2",
    "Hold on, please.": "pt-b-874-ex1",
    "Okay, I'll wait.": "pt-b-874-ex2",
    "Could I ask you something about Bangkok?": "pt-t-823-ex1",
    "Could I ask you something about Paris?": "pt-t-823-ex2",
    "We're happy to proceed with the new project.": "pt-p-783-ex1",
    "We're happy to proceed with the budget.": "pt-p-783-ex2",
    "Excuse me a moment.": "pt-b-875-ex1",
    "Of course, take your time.": "pt-b-875-ex2",
    "Could you keep an eye on my glasses for a minute?": "pt-t-824-ex1",
    "Could you keep an eye on my backpack for a minute?": "pt-t-824-ex2",
    "We've decided to go ahead with the budget sheet.": "pt-p-784-ex1",
    "We've decided to go ahead with the presentation.": "pt-p-784-ex2",
    "Sorry to bother you.": "pt-b-876-ex1",
    "No problem at all, what do you need?": "pt-b-876-ex2",
    "Could you tell me where to meet a friend?": "pt-t-825-ex1",
    "Could you tell me where to clean my room?": "pt-t-825-ex2",
    "I'm afraid we've decided not to proceed with the schedule.": "pt-p-785-ex1",
    "I'm afraid we've decided not to proceed with the launch date.": "pt-p-785-ex2",
    "Sorry I'm late.": "pt-b-877-ex1",
    "No worries, we just sat down.": "pt-b-877-ex2",
    "Do you know where I could send a text?": "pt-t-826-ex1",
    "Do you know where I could pay the bill?": "pt-t-826-ex2",
    "Thank you for the offer, but we'll pass on the contract terms for now.": "pt-p-786-ex1",
    "Thank you for the offer, but we'll pass on the hiring plan for now.": "pt-p-786-ex2",
    "It's my treat.": "pt-b-878-ex1",
    "Really? Thanks, I'll get it next time.": "pt-b-878-ex2",
    "Do you happen to know where the beach is?": "pt-t-827-ex1",
    "Do you happen to know where the gym is?": "pt-t-827-ex2",
    "We may revisit the new project next quarter.": "pt-p-787-ex1",
    "We may revisit the budget next quarter.": "pt-p-787-ex2",
    "Let's go Dutch.": "pt-b-879-ex1",
    "Sounds fair, let's split it.": "pt-b-879-ex2",
    "Could you help me read this menu?": "pt-t-828-ex1",
    "Could you help me read this sign?": "pt-t-828-ex2",
    "Could you keep us in mind for the schedule in the future?": "pt-p-788-ex1",
    "Could you keep us in mind for the launch date in the future?": "pt-p-788-ex2",
    "Let me get it.": "pt-b-880-ex1",
    "Are you sure? Thank you!": "pt-b-880-ex2",
    "Could you translate this note for me?": "pt-t-829-ex1",
    "Could you translate this map for me?": "pt-t-829-ex2",
    "It's a pleasure to meet you, Emma.": "pt-p-789-ex1",
    "It's a pleasure to meet you, Leo.": "pt-p-789-ex2",
    "Cash or card?": "pt-b-881-ex1",
    "Card, please.": "pt-b-881-ex2",
    "Could you write this label down for me?": "pt-t-830-ex1",
    "Could you write this form down for me?": "pt-t-830-ex2",
    "Thank you for making time to meet, Yuna.": "pt-p-790-ex1",
    "Thank you for making time to meet, Sam.": "pt-p-790-ex2",
    "How much in total?": "pt-b-882-ex1",
    "It's twenty-four dollars altogether.": "pt-b-882-ex2",
    "How do you pronounce this menu?": "pt-t-831-ex1",
    "How do you pronounce this sign?": "pt-t-831-ex2",
    "I've heard great things about your work on the contract terms.": "pt-p-791-ex1",
    "I've heard great things about your work on the hiring plan.": "pt-p-791-ex2",
    "Do you have a bag?": "pt-b-883-ex1",
    "Yes, here you are.": "pt-b-883-ex2",
    "Is this the line for the office?": "pt-t-832-ex1",
    "Is this the line for the mall?": "pt-t-832-ex2",
    "Could you tell me a bit about your role in the new project?": "pt-p-792-ex1",
    "Could you tell me a bit about your role in the budget?": "pt-p-792-ex2",
    "Keep this receipt, please.": "pt-b-885-ex1",
    "I will, thanks for the reminder.": "pt-b-885-ex2",
    "Are you in line for downtown?": "pt-t-833-ex1",
    "Are you in line for the bus stop?": "pt-t-833-ex2",
    "What does your team do on the schedule?": "pt-p-793-ex1",
    "What does your team do on the launch date?": "pt-p-793-ex2",
    "I'll think about it more.": "pt-b-886-ex1",
    "Okay, take your time.": "pt-b-886-ex2",
    "Is this seat taken at the station?": "pt-t-834-ex1",
    "Is this seat taken at the airport?": "pt-t-834-ex2",
    "I'll take it, thanks.": "pt-b-887-ex1",
    "Great, I'll wrap it up for you.": "pt-b-887-ex2",
    "Could you move your phone a little?": "pt-t-835-ex1",
    "Could you move your bag a little?": "pt-t-835-ex2",
    "I'm the new person working on the contract terms.": "pt-p-794-ex1",
    "I'm the new person working on the hiring plan.": "pt-p-794-ex2",
    "Just looking, thanks.": "pt-b-888-ex1",
    "No problem, call me if you need anything.": "pt-b-888-ex2",
    "Could I get past you to the hotel?": "pt-t-836-ex1",
    "Could I get past you to the café?": "pt-t-836-ex2",
    "I'll be working with the client on the launch date.": "pt-p-795-ex1",
    "I'll be working with the supplier on the contract terms.": "pt-p-795-ex2",
    "Do you have any recommendations?": "pt-b-889-ex1",
    "The grilled salmon is very popular.": "pt-b-889-ex2",
    "Is this your first time in Singapore?": "pt-t-837-ex1",
    "Is this your first time in Toronto?": "pt-t-837-ex2",
    "I report to the sales team on the hiring plan.": "pt-p-796-ex1",
    "I report to the project manager on the new project.": "pt-p-796-ex2",
    "What's popular here?": "pt-b-891-ex1",
    "The latte is a favorite.": "pt-b-891-ex2",
    "How do you like Busan so far?": "pt-t-838-ex1",
    "How do you like Seoul so far?": "pt-t-838-ex2",
    "You can reach the designer if I'm unavailable.": "pt-p-797-ex1",
    "You can reach the client if I'm unavailable.": "pt-p-797-ex2",
    "What's good today?": "pt-b-892-ex1",
    "The soup of the day is pumpkin.": "pt-b-892-ex2",
    "What do you love most about Tokyo?": "pt-t-839-ex1",
    "What do you love most about London?": "pt-t-839-ex2",
    "I'm helping my manager with the budget.": "pt-p-798-ex1",
    "I'm helping the client with the schedule.": "pt-p-798-ex2",
    "I'll have the same.": "pt-b-893-ex1",
    "Good choice — two of the same, then.": "pt-b-893-ex2",
    "How long have you lived in Sydney?": "pt-t-840-ex1",
    "How long have you lived in New York?": "pt-t-840-ex2",
    "How would you like me to address you in the report?": "pt-p-799-ex1",
    "How would you like me to address you in the contract?": "pt-p-799-ex2",
    "One more, please.": "pt-b-894-ex1",
    "Coming right up, one moment.": "pt-b-894-ex2",
    "Where do you recommend for brunch in New York?": "pt-t-841-ex1",
    "Where do you recommend for breakfast in Bangkok?": "pt-t-841-ex2",
    "Could you introduce yourself to the group before we start on the new project?": "pt-p-800-ex1",
    "Could you introduce yourself to the group before we start on the budget?": "pt-p-800-ex2",
    "No ice for me, please.": "pt-b-895-ex1",
    "No ice — got it.": "pt-b-895-ex2",
    "What's the weather like in Bangkok in May?": "pt-t-842-ex1",
    "What's the weather like in Paris in June?": "pt-t-842-ex2",
    "It was great talking with you about the schedule.": "pt-p-801-ex1",
    "It was great talking with you about the launch date.": "pt-p-801-ex2",
    "Less sugar, please.": "pt-b-896-ex1",
    "Less sugar, sure.": "pt-b-896-ex2",
    "Is January a good time to visit Seoul?": "pt-t-843-ex1",
    "Is March a good time to visit Tokyo?": "pt-t-843-ex2",
    "Let's stay in touch about the contract terms.": "pt-p-802-ex1",
    "Let's stay in touch about the hiring plan.": "pt-p-802-ex2",
    "Extra ice, please.": "pt-b-897-ex1",
    "Extra ice, no problem.": "pt-b-897-ex2",
    "What's the best thing to buy in Singapore?": "pt-t-844-ex1",
    "What's the best thing to buy in Toronto?": "pt-t-844-ex2",
    "Please feel welcome to reach out anytime about the new project.": "pt-p-803-ex1",
    "Please feel welcome to reach out anytime about the budget.": "pt-p-803-ex2",
    "Not too spicy, please.": "pt-b-898-ex1",
    "We'll make it mild.": "pt-b-898-ex2",
    "Is Busan walkable for my brother?": "pt-t-845-ex1",
    "Is Seoul walkable for my best friend?": "pt-t-845-ex2",
    "You're welcome to reach out anytime about the schedule.": "pt-p-804-ex1",
    "You're welcome to reach out anytime about the launch date.": "pt-p-804-ex2",
    "A little spicy is okay.": "pt-b-899-ex1",
    "One level of spice, then.": "pt-b-899-ex2",
    "What's your favorite place in Tokyo?": "pt-t-846-ex1",
    "What's your favorite place in London?": "pt-t-846-ex2",
    "Don't hesitate to contact me about the contract terms.": "pt-p-805-ex1",
    "Don't hesitate to contact me about the hiring plan.": "pt-p-805-ex2",
    "Is it ready?": "pt-b-900-ex1",
    "Just a moment, almost ready.": "pt-b-900-ex2",
    "I love the old town in Seoul.": "pt-t-847-ex1",
    "I love the beach in Tokyo.": "pt-t-847-ex2",
    "I'd be happy to connect you with the supplier about the launch date.": "pt-p-806-ex1",
    "I'd be happy to connect you with the sales team about the contract terms.": "pt-p-806-ex2",
    "I'm next.": "pt-b-902-ex1",
    "Yes, please come this way.": "pt-b-902-ex2",
    "That sounds nice — let's do it.": "pt-t-848-ex1",
    "That sounds great — let's do it.": "pt-t-848-ex2",
    "Could I get your card for the new project?": "pt-p-807-ex1",
    "Could I get your card for the budget?": "pt-p-807-ex2",
    "Who's next?": "pt-b-903-ex1",
    "Me, please!": "pt-b-903-ex2",
    "I'm not sure about the main market — is it good?": "pt-t-849-ex1",
    "I'm not sure about the castle — is it perfect?": "pt-t-849-ex2",
    "Here's my card — let's connect about the schedule.": "pt-p-808-ex1",
    "Here's my card — let's connect about the launch date.": "pt-p-808-ex2",
    "I'm wearing a white T-shirt today.": "pt-b-904-ex1",
    "I'm wearing a black hoodie today.": "pt-b-904-ex2",
    "I've heard the botanical garden is really interesting.": "pt-t-850-ex1",
    "I've heard the observation deck is really exciting.": "pt-t-850-ex2",
    "Are you on any professional network for the contract terms?": "pt-p-809-ex1",
    "Are you on any professional network for the hiring plan?": "pt-p-809-ex2",
    "I need a new laptop for the workshop.": "pt-b-905-ex1",
    "I need an umbrella for the meeting.": "pt-b-905-ex2",
    "You'll love Sydney if you like gardening.": "pt-t-851-ex1",
    "You'll love New York if you like playing the piano.": "pt-t-851-ex2",
    "Let's connect online so we can talk more about the new project.": "pt-p-810-ex1",
    "Let's connect online so we can talk more about the budget.": "pt-p-810-ex2",
    "I bought grilled salmon for brunch.": "pt-b-906-ex1",
    "I bought a veggie burger for breakfast.": "pt-b-906-ex2",
    "What's the most popular dish in Bangkok?": "pt-t-852-ex1",
    "What's the most popular dish in Paris?": "pt-t-852-ex2",
    "I'll add you to our list for the schedule.": "pt-p-811-ex1",
    "I'll add you to our list for the launch date.": "pt-p-811-ex2",
    "I'd like fried rice and a green tea.": "pt-b-907-ex1",
    "I'd like chicken soup and a smoothie.": "pt-b-907-ex2",
    "Do people speak Thai in Paris?": "pt-t-853-ex1",
    "Do people speak Portuguese in Singapore?": "pt-t-853-ex2",
    "Could I add you to the email group for the contract terms?": "pt-p-812-ex1",
    "Could I add you to the email group for the hiring plan?": "pt-p-812-ex2",
    "I'd like to order a cheese pizza.": "pt-b-908-ex1",
    "I'd like to order beef tacos.": "pt-b-908-ex2",
    "Is tipping common in Singapore?": "pt-t-854-ex1",
    "Is tipping common in Toronto?": "pt-t-854-ex2",
    "Thanks for the warm welcome to the new project.": "pt-p-813-ex1",
    "Thanks for the warm welcome to the budget.": "pt-p-813-ex2",
    "I'd like to order an iced americano.": "pt-b-909-ex1",
    "I'd like to order a green tea.": "pt-b-909-ex2",
    "How much should I tip for lunch in Paris?": "pt-t-855-ex1",
    "How much should I tip for dinner in Singapore?": "pt-t-855-ex2",
    "I'm glad to be part of the schedule.": "pt-p-814-ex1",
    "I'm glad to be part of the launch date.": "pt-p-814-ex2",
    "Let's order pancakes.": "pt-b-910-ex1",
    "Let's order fresh salad.": "pt-b-910-ex2",
    "Is bargaining okay at the night market?": "pt-t-856-ex1",
    "Is bargaining okay at the art museum?": "pt-t-856-ex2",
    "Congratulations on the great results with the contract terms.": "pt-p-815-ex1",
    "Congratulations on the great results with the hiring plan.": "pt-p-815-ex2",
    "Let's order a smoothie.": "pt-b-911-ex1",
    "Let's order a glass of water.": "pt-b-911-ex2",
    "What time do you open for a snack?": "pt-t-857-ex1",
    "What time do you open for brunch?": "pt-t-857-ex2",
    "Well done on the invoice — the team is impressed.": "pt-p-816-ex1",
    "Well done on the agenda — the team is impressed.": "pt-p-816-ex2",
    "We're here for brunch.": "pt-b-912-ex1",
    "We're here for breakfast.": "pt-b-912-ex2",
    "Are you open on Friday at midnight?": "pt-t-858-ex1",
    "Are you open on Saturday at 5:15?": "pt-t-858-ex2",
    "Please pass my thanks along to the team.": "pt-p-817-ex1",
    "Please pass my thanks along to the design team.": "pt-p-817-ex2",
    "I'm here for the meeting.": "pt-b-913-ex1",
    "I'm here for the concert.": "pt-b-913-ex2",
    "Is the park open at midnight on Saturday?": "pt-t-859-ex1",
    "Is the library open at 5:15 on Sunday?": "pt-t-859-ex2",
    "Please give my regards to the accounting team.": "pt-p-818-ex1",
    "Please give my regards to my colleague.": "pt-p-818-ex2",
    "I'm here with my neighbor.": "pt-b-914-ex1",
    "I'm here with my roommate.": "pt-b-914-ex2",
    "How much time do we have before the meeting?": "pt-t-860-ex1",
    "How much time do we have before the concert?": "pt-t-860-ex2",
    "Thank you for your hospitality during the new project.": "pt-p-819-ex1",
    "Thank you for your hospitality during the budget.": "pt-p-819-ex2",
    "I'm here for a whole week.": "pt-b-915-ex1",
    "I'm here for thirty minutes.": "pt-b-915-ex2",
    "What time do we need to leave for the wedding?": "pt-t-861-ex1",
    "What time do we need to leave for the party?": "pt-t-861-ex2",
    "It was a pleasure working with you on the schedule.": "pt-p-820-ex1",
    "It was a pleasure working with you on the launch date.": "pt-p-820-ex2",
    "I usually have dumplings for dinner.": "pt-b-916-ex1",
    "I usually have ramen for a snack.": "pt-b-916-ex2",
    "What time should we be at the supermarket?": "pt-t-862-ex1",
    "What time should we be at the pharmacy?": "pt-t-862-ex2",
    "I look forward to working with you on the contract terms.": "pt-p-821-ex1",
    "I look forward to working with you on the hiring plan.": "pt-p-821-ex2",
    "I had bibimbap for brunch.": "pt-b-917-ex1",
    "I had spicy noodles for breakfast.": "pt-b-917-ex2",
    "Is it too late to visit the river at 8:30?": "pt-t-863-ex1",
    "Is it too late to visit the harbor at noon?": "pt-t-863-ex2",
    "Could I ask for your advice on the new project?": "pt-p-822-ex1",
    "Could I ask for your advice on the budget?": "pt-p-822-ex2",
    "What do you usually have for lunch?": "pt-b-918-ex1",
    "What do you usually have for dinner?": "pt-b-918-ex2",
    "Is it too early to go to the bank at 8:30?": "pt-t-864-ex1",
    "Is it too early to go to the museum at noon?": "pt-t-864-ex2",
    "Your advice on the schedule would be very helpful.": "pt-p-823-ex1",
    "Your advice on the launch date would be very helpful.": "pt-p-823-ex2",
    "I usually drink a hot chocolate with lunch.": "pt-b-919-ex1",
    "I usually drink fresh orange juice with dinner.": "pt-b-919-ex2",
    "How much time does it take to get to the beach?": "pt-t-865-ex1",
    "How much time does it take to get to the gym?": "pt-t-865-ex2",
    "Would you mind sharing your thoughts on the contract terms?": "pt-p-824-ex1",
    "Would you mind sharing your thoughts on the hiring plan?": "pt-p-824-ex2",
    "I'd like grilled salmon with sugar.": "pt-b-920-ex1",
    "I'd like a veggie burger with onions.": "pt-b-920-ex2",
    "Do I have enough time to read a book before the exam?": "pt-t-866-ex1",
    "Do I have enough time to listen to music before the game?": "pt-t-866-ex2",
    "Thank you for taking the lead on the new project.": "pt-p-825-ex1",
    "Thank you for taking the lead on the budget.": "pt-p-825-ex2",
    "Can I have fried rice without cilantro?": "pt-b-921-ex1",
    "Can I have chicken soup without cheese?": "pt-b-921-ex2",
    "I don't think I have time to play the guitar before the trip.": "pt-t-867-ex1",
    "I don't think I have time to go to bed early before the presentation.": "pt-t-867-ex2",
    "I appreciate you making the introduction to the project manager.": "pt-p-826-ex1",
    "I appreciate you making the introduction to the designer.": "pt-p-826-ex2",
    "I don't want shellfish in my fresh salad.": "pt-b-922-ex1",
    "I don't want chili in my dumplings.": "pt-b-922-ex2",
    "Where can I catch a taxi to the café?": "pt-t-868-ex1",
    "Where can I catch the train to the park?": "pt-t-868-ex2",
    "We'd be honored to have the client join the budget.": "pt-p-827-ex1",
    "We'd be honored to have the supplier join the schedule.": "pt-p-827-ex2",
    "Is a cheese pizza good here?": "pt-b-923-ex1",
    "Is beef tacos good here?": "pt-b-923-ex2",
    "What's the fare for the office from here?": "pt-t-869-ex1",
    "What's the fare for the mall from here?": "pt-t-869-ex2",
    "I'm sorry I missed you at the station during the budget.": "pt-p-828-ex1",
    "I'm sorry I missed you at the airport during the schedule.": "pt-p-828-ex2",
    "How much is pancakes?": "pt-b-924-ex1",
    "How much is fresh salad?": "pt-b-924-ex2",
    "Is downtown the right stop for the observation deck?": "pt-t-870-ex1",
    "Is the bus stop the right stop for the night market?": "pt-t-870-ex2",
    "I hope we get to work together on the schedule.": "pt-p-829-ex1",
    "I hope we get to work together on the launch date.": "pt-p-829-ex2",
    "How much is a latte?": "pt-b-925-ex1",
    "How much is a lemonade?": "pt-b-925-ex2",
    "How do I use a one-day pass on the train?": "pt-t-871-ex1",
    "How do I use a round-trip ticket on the ferry?": "pt-t-871-ex2",
    "Could I speak to the sales team, please?": "pt-p-830-ex1",
    "Could I speak to the project manager, please?": "pt-p-830-ex2",
    "How can I get to the bank from here?": "pt-b-926-ex1",
    "How can I get to the museum from here?": "pt-b-926-ex2",
    "Do I need to validate a city pass?": "pt-t-872-ex1",
    "Do I need to validate a guided tour ticket?": "pt-t-872-ex2",
    "Is this the right number for the designer?": "pt-p-831-ex1",
    "Is this the right number for the client?": "pt-p-831-ex2",
    "Is the beach near here?": "pt-b-927-ex1",
    "Is the gym near here?": "pt-b-927-ex2",
    "Is taxi running after class?": "pt-t-873-ex1",
    "Is train running in the morning?": "pt-t-873-ex2",
    "This is Nora calling about the hiring plan.": "pt-p-832-ex1",
    "This is Kai calling about the new project.": "pt-p-832-ex2",
    "I go to the office on weekends.": "pt-b-928-ex1",
    "I go to the mall before bed.": "pt-b-928-ex2",
    "What time is the last ferry to the museum?": "pt-t-874-ex1",
    "What time is the last tram to the beach?": "pt-t-874-ex2",
    "I'm calling about the budget sheet — is now a good time?": "pt-p-833-ex1",
    "I'm calling about the presentation — is now a good time?": "pt-p-833-ex2",
    "I went to downtown after class.": "pt-b-929-ex1",
    "I went to the bus stop in the morning.": "pt-b-929-ex2",
    "What time is the first subway to the gym?": "pt-t-875-ex1",
    "What time is the first bus to the office?": "pt-t-875-ex2",
    "Is now a good time to talk about the contract terms?": "pt-p-834-ex1",
    "Is now a good time to talk about the hiring plan?": "pt-p-834-ex2",
    "I'll be at the station after lunch.": "pt-b-930-ex1",
    "I'll be at the airport before work.": "pt-b-930-ex2",
    "Is there a night taxi to the mall?": "pt-t-876-ex1",
    "Is there a night train to downtown?": "pt-t-876-ex2",
    "I'll call you back in a few minutes about the new project.": "pt-p-835-ex1",
    "I'll call you back in a few minutes about the budget.": "pt-p-835-ex2",
    "Let's go to the hotel after dinner.": "pt-b-931-ex1",
    "Let's go to the café at night.": "pt-b-931-ex2",
    "How many stops to the station on the train?": "pt-t-877-ex1",
    "How many stops to the airport on the ferry?": "pt-t-877-ex2",
    "Could you hold for a moment while I check the report?": "pt-p-836-ex1",
    "Could you hold for a moment while I check the contract?": "pt-p-836-ex2",
    "Do you want to go to the park?": "pt-b-932-ex1",
    "Do you want to go to the library?": "pt-b-932-ex2",
    "Does the ferry stop at the art museum?": "pt-t-878-ex1",
    "Does the tram stop at the river?": "pt-t-878-ex2",
    "Let me transfer you to the supplier about the budget.": "pt-p-837-ex1",
    "Let me transfer you to the sales team about the schedule.": "pt-p-837-ex2",
    "I want to go to the supermarket.": "pt-b-933-ex1",
    "I want to go to the pharmacy.": "pt-b-933-ex2",
    "Could you tell me when to transfer for the hotel?": "pt-t-879-ex1",
    "Could you tell me when to transfer for the café?": "pt-t-879-ex2",
    "I think we got cut off while talking about the schedule.": "pt-p-838-ex1",
    "I think we got cut off while talking about the launch date.": "pt-p-838-ex2",
    "I'm going to the bank after lunch.": "pt-b-934-ex1",
    "I'm going to the museum before work.": "pt-b-934-ex2",
    "Do you have fried rice to take away?": "pt-t-880-ex1",
    "Do you have chicken soup to take away?": "pt-t-880-ex2",
    "Sorry, could you repeat that part about the invoice?": "pt-p-839-ex1",
    "Sorry, could you repeat that part about the agenda?": "pt-p-839-ex2",
    "Are you going to the beach?": "pt-b-935-ex1",
    "Are you going to the gym?": "pt-b-935-ex2",
    "Is a cheese pizza sold by weight?": "pt-t-881-ex1",
    "Is beef tacos sold by weight?": "pt-t-881-ex2",
    "The line is a bit unclear — could you say the contract terms again?": "pt-p-840-ex1",
    "The line is a bit unclear — could you say the hiring plan again?": "pt-p-840-ex2",
    "Have you been to the office?": "pt-b-936-ex1",
    "Have you been to the mall?": "pt-b-936-ex2",
    "Could I get a sample of pancakes?": "pt-t-882-ex1",
    "Could I get a sample of fresh salad?": "pt-t-882-ex2",
    "Could you speak a little more slowly about the new project?": "pt-p-841-ex1",
    "Could you speak a little more slowly about the budget?": "pt-p-841-ex2",
    "I've been to downtown before.": "pt-b-937-ex1",
    "I've been to the bus stop before.": "pt-b-937-ex2",
    "Is dumplings locally made?": "pt-t-883-ex1",
    "Is ramen locally made?": "pt-t-883-ex2",
    "Sorry, I have another call coming in about the budget sheet.": "pt-p-842-ex1",
    "Sorry, I have another call coming in about the presentation.": "pt-p-842-ex2",
    "Is there a pharmacy near the airport?": "pt-b-938-ex1",
    "Is there a convenience store near the hotel?": "pt-b-938-ex2",
    "How much is bibimbap for five people?": "pt-t-884-ex1",
    "How much is spicy noodles for six people?": "pt-t-884-ex2",
    "Could you send me a message about the schedule after our call?": "pt-p-843-ex1",
    "Could you send me a message about the launch date after our call?": "pt-p-843-ex2",
    "Let's meet at the airport.": "pt-b-939-ex1",
    "Let's meet at the hotel.": "pt-b-939-ex2",
    "Could I get grilled salmon packed to go?": "pt-t-885-ex1",
    "Could I get a veggie burger packed to go?": "pt-t-885-ex2",
    "I'll send you a quick recap of our call about the contract terms.": "pt-p-844-ex1",
    "I'll send you a quick recap of our call about the hiring plan.": "pt-p-844-ex2",
    "What's the best way to get to the café?": "pt-b-940-ex1",
    "What's the best way to get to the park?": "pt-b-940-ex2",
    "Do you have a smaller portion of fried rice?": "pt-t-886-ex1",
    "Do you have a smaller portion of chicken soup?": "pt-t-886-ex2",
    "Could I call you at 7 a.m. to discuss the hiring plan?": "pt-p-845-ex1",
    "Could I call you at 8:30 to discuss the new project?": "pt-p-845-ex2",
    "How long does it take to walk to the library?": "pt-b-941-ex1",
    "How long does it take to walk to the supermarket?": "pt-b-941-ex2",
    "Is there a set menu for breakfast?": "pt-t-887-ex1",
    "Is there a set menu for lunch?": "pt-t-887-ex2",
    "I'll have the project manager join the call about the launch date.": "pt-p-846-ex1",
    "I'll have the designer join the call about the contract terms.": "pt-p-846-ex2",
    "Take the subway to the airport.": "pt-b-942-ex1",
    "Take a bus to the hotel.": "pt-b-942-ex2",
    "What's included in the set menu for dinner?": "pt-t-888-ex1",
    "What's included in the set menu for a snack?": "pt-t-888-ex2",
    "Is the client available for the call about the hiring plan?": "pt-p-847-ex1",
    "Is the supplier available for the call about the new project?": "pt-p-847-ex2",
    "I usually take a taxi to the café.": "pt-b-943-ex1",
    "I usually take the train to the park.": "pt-b-943-ex2",
    "Could we order a cheese pizza for the table?": "pt-t-889-ex1",
    "Could we order beef tacos for the table?": "pt-t-889-ex2",
    "I'm calling to follow up on the report.": "pt-p-848-ex1",
    "I'm calling to follow up on the contract.": "pt-p-848-ex2",
    "Which a ferry goes to the library?": "pt-b-944-ex1",
    "Which a bike goes to the supermarket?": "pt-b-944-ex2",
    "Do you have options without gluten for brunch?": "pt-t-890-ex1",
    "Do you have options without gluten for breakfast?": "pt-t-890-ex2",
    "I'm calling to confirm our appointment about the new project.": "pt-p-849-ex1",
    "I'm calling to confirm our appointment about the budget.": "pt-p-849-ex2",
    "Does a rental car stop near the pharmacy?": "pt-b-945-ex1",
    "Does the tram stop near the bank?": "pt-b-945-ex2",
    "Is pancakes okay for chili allergies?": "pt-t-891-ex1",
    "Is fresh salad okay for garlic allergies?": "pt-t-891-ex2",
    "Could I leave a message for the sales team about the budget?": "pt-p-850-ex1",
    "Could I leave a message for the project manager about the schedule?": "pt-p-850-ex2",
    "The wedding is at 8:30.": "pt-b-946-ex1",
    "The party is at noon.": "pt-b-946-ex2",
    "Could you check if dumplings has butter?": "pt-t-892-ex1",
    "Could you check if ramen has peanuts?": "pt-t-892-ex2",
    "Please tell the designer that I called about the agenda.": "pt-p-851-ex1",
    "Please tell the client that I called about the budget sheet.": "pt-p-851-ex2",
    "The interview is on Monday.": "pt-b-947-ex1",
    "The exam is on Tuesday.": "pt-b-947-ex2",
    "What's the most popular dish for lunch?": "pt-t-893-ex1",
    "What's the most popular dish for dinner?": "pt-t-893-ex2",
    "Could you give me a call back about the invoice when you can?": "pt-p-852-ex1",
    "Could you give me a call back about the agenda when you can?": "pt-p-852-ex2",
    "The game is in June.": "pt-b-948-ex1",
    "The trip is in July.": "pt-b-948-ex2",
    "Which a hot chocolate goes well with fresh salad?": "pt-t-894-ex1",
    "Which fresh orange juice goes well with dumplings?": "pt-t-894-ex2",
    "I tried calling about the schedule earlier — let's reschedule.": "pt-p-853-ex1",
    "I tried calling about the launch date earlier — let's reschedule.": "pt-p-853-ex2",
    "Is the presentation on Friday?": "pt-b-949-ex1",
    "Is the workshop on Saturday?": "pt-b-949-ex2",
    "Is the main market near here?": "pt-t-895-ex1",
    "Is the castle near here?": "pt-t-895-ex2",
    "Thanks for taking my call about the contract terms.": "pt-p-854-ex1",
    "Thanks for taking my call about the hiring plan.": "pt-p-854-ex2",
    "Is the meeting at 8:30?": "pt-b-950-ex1",
    "Is the concert at noon?": "pt-b-950-ex2",
    "Is the botanical garden open now?": "pt-t-896-ex1",
    "Is the observation deck open now?": "pt-t-896-ex2",
    "It was good to talk to you about the new project.": "pt-p-855-ex1",
    "It was good to talk to you about the budget.": "pt-p-855-ex2",
    "I have the wedding on Tuesday.": "pt-b-951-ex1",
    "I have the party on Wednesday.": "pt-b-951-ex2",
    "Is the night market good for kids?": "pt-t-897-ex1",
    "Is the art museum good for kids?": "pt-t-897-ex2",
    "I'll let you go — thanks for your time on the schedule.": "pt-p-856-ex1",
    "I'll let you go — thanks for your time on the launch date.": "pt-p-856-ex2",
    "I have the interview at midnight.": "pt-b-952-ex1",
    "I have the exam at 5:15.": "pt-b-952-ex2",
    "Is the river worth seeing?": "pt-t-898-ex1",
    "Is the harbor worth seeing?": "pt-t-898-ex2",
    "Could you say that again, a little slower, about a billing error?": "pt-p-857-ex1",
    "Could you say that again, a little slower, about a missing file?": "pt-p-857-ex2",
    "I have the game after class.": "pt-b-953-ex1",
    "I have the trip in the morning.": "pt-b-953-ex2",
    "Is the old town busy today?": "pt-t-899-ex1",
    "Is the beach busy today?": "pt-t-899-ex2",
    "How can I reach you best about the contract terms — phone or email?": "pt-p-858-ex1",
    "How can I reach you best about the hiring plan — phone or email?": "pt-p-858-ex2",
    "I'm going to the presentation on Monday.": "pt-b-954-ex1",
    "I'm going to the workshop on Tuesday.": "pt-b-954-ex2",
    "What time does the main market open?": "pt-t-900-ex1",
    "What time does the castle open?": "pt-t-900-ex2",
    "How was your weekend — anything nice?": "pt-p-859-ex1",
    "How was your weekend — anything great?": "pt-p-859-ex2",
    "I'm busy with the meeting after dinner.": "pt-b-955-ex1",
    "I'm busy with the concert at night.": "pt-b-955-ex2",
    "What time does the botanical garden close?": "pt-t-901-ex1",
    "What time does the observation deck close?": "pt-t-901-ex2",
    "Did you have a good breakfast?": "pt-p-860-ex1",
    "Did you have a good lunch?": "pt-p-860-ex2",
    "I'm available after the wedding.": "pt-b-956-ex1",
    "I'm available after the party.": "pt-b-956-ex2",
    "What time does the night market get crowded?": "pt-t-902-ex1",
    "What time does the art museum get crowded?": "pt-t-902-ex2",
    "Are you doing anything tonight after work?": "pt-p-861-ex1",
    "Are you doing anything tomorrow after work?": "pt-p-861-ex2",
    "I'm busy before the interview.": "pt-b-957-ex1",
    "I'm busy before the exam.": "pt-b-957-ex2",
    "What time does the river have a guided tour?": "pt-t-903-ex1",
    "What time does the harbor have a guided tour?": "pt-t-903-ex2",
    "How's the new project going on your side?": "pt-p-862-ex1",
    "How's the budget going on your side?": "pt-p-862-ex2",
    "I have twenty minutes before the trip.": "pt-b-958-ex1",
    "I have three days before the presentation.": "pt-b-958-ex2",
    "You can reach the old town by bus.": "pt-t-904-ex1",
    "You can reach the beach by bus.": "pt-t-904-ex2",
    "Busy day with the budget sheet?": "pt-p-863-ex1",
    "Busy day with the presentation?": "pt-p-863-ex2",
    "The game starts in an hour.": "pt-b-959-ex1",
    "The trip starts in two hours.": "pt-b-959-ex2",
    "You can reach the main market by subway.": "pt-t-905-ex1",
    "You can reach the castle by subway.": "pt-t-905-ex2",
    "Long day working on the schedule?": "pt-p-864-ex1",
    "Long day working on the launch date?": "pt-p-864-ex2",
    "Do you have a denim jacket in extra large?": "pt-b-960-ex1",
    "Do you have running shoes in a smaller size?": "pt-b-960-ex2",
    "You can reach the botanical garden on foot.": "pt-t-906-ex1",
    "You can reach the observation deck on foot.": "pt-t-906-ex2",
    "Take a quick break after finishing the report.": "pt-p-865-ex1",
    "Take a quick break after finishing the contract.": "pt-p-865-ex2",
    "Can I try on a navy suit?": "pt-b-961-ex1",
    "Can I try on a cotton shirt?": "pt-b-961-ex2",
    "You can reach the night market from the station.": "pt-t-907-ex1",
    "You can reach the art museum from the station.": "pt-t-907-ex2",
    "Let's grab a coffee after we finish the contract terms.": "pt-p-866-ex1",
    "Let's grab a coffee after we finish the hiring plan.": "pt-p-866-ex2",
    "I'm looking for a summer dress.": "pt-b-962-ex1",
    "I'm looking for a wool coat.": "pt-b-962-ex2",
    "It's fun to visit the castle with kids.": "pt-t-908-ex1",
    "It's good to visit the botanical garden with kids.": "pt-t-908-ex2",
    "We should celebrate after closing the invoice!": "pt-p-867-ex1",
    "We should celebrate after closing the agenda!": "pt-p-867-ex2",
    "This watch is dark gray.": "pt-b-963-ex1",
    "This scarf is cream.": "pt-b-963-ex2",
    "It's perfect to visit the observation deck in summer.": "pt-t-909-ex1",
    "It's interesting to visit the night market in summer.": "pt-t-909-ex2",
    "Congratulations again on the new project!": "pt-p-868-ex1",
    "Congratulations again on the budget!": "pt-p-868-ex2",
    "The wallet comes in bright red.": "pt-b-964-ex1",
    "The headphones comes in soft pink.": "pt-b-964-ex2",
    "It's exciting to visit the art museum on a weekday.": "pt-t-910-ex1",
    "It's cozy to visit the river on a weekday.": "pt-t-910-ex2",
    "Hope you're feeling better after a scheduling conflict.": "pt-p-869-ex1",
    "Hope you're feeling better after a budget gap.": "pt-p-869-ex2",
    "This phone is too soft.": "pt-b-965-ex1",
    "This bag is too big.": "pt-b-965-ex2",
    "It's nice to visit the harbor at night.": "pt-t-911-ex1",
    "It's great to visit the old town at night.": "pt-t-911-ex2",
    "How was your trip to Busan?": "pt-p-870-ex1",
    "How was your trip to Seoul?": "pt-p-870-ex2",
    "It's a bit too big.": "pt-b-966-ex1",
    "It's a bit too small.": "pt-b-966-ex2",
    "We're going to the river after lunch.": "pt-t-912-ex1",
    "We're going to the harbor after lunch.": "pt-t-912-ex2",
    "How was the weather in Tokyo?": "pt-p-871-ex1",
    "How was the weather in London?": "pt-p-871-ex2",
    "I need small size.": "pt-b-967-ex1",
    "I need medium size.": "pt-b-967-ex2",
    "We're going to the old town tomorrow morning.": "pt-t-913-ex1",
    "We're going to the beach tomorrow morning.": "pt-t-913-ex2",
    "Hope you had a great time in Sydney.": "pt-p-872-ex1",
    "Hope you had a great time in New York.": "pt-p-872-ex2",
    "That's a nice jacket.": "pt-b-968-ex1",
    "That's a nice camera.": "pt-b-968-ex2",
    "We're going to the main market by taxi.": "pt-t-914-ex1",
    "We're going to the castle by taxi.": "pt-t-914-ex2",
    "Welcome back from Bangkok!": "pt-p-873-ex1",
    "Welcome back from Paris!": "pt-p-873-ex2",
    "I drink an iced americano every morning.": "pt-b-969-ex1",
    "I drink a green tea every morning.": "pt-b-969-ex2",
    "We're going to the botanical garden with the kids.": "pt-t-915-ex1",
    "We're going to the observation deck with the kids.": "pt-t-915-ex2",
    "Did you get any rest after Singapore?": "pt-p-874-ex1",
    "Did you get any rest after Toronto?": "pt-p-874-ex2",
    "I drink a smoothie after lunch.": "pt-b-970-ex1",
    "I drink a glass of water after lunch.": "pt-b-970-ex2",
    "How far is the night market from here?": "pt-t-916-ex1",
    "How far is the art museum from here?": "pt-t-916-ex2",
    "How was the conference about the schedule?": "pt-p-875-ex1",
    "How was the conference about the launch date?": "pt-p-875-ex2",
    "I drink a hot chocolate at night.": "pt-b-971-ex1",
    "I drink fresh orange juice at night.": "pt-b-971-ex2",
    "How far is the river from the hotel?": "pt-t-917-ex1",
    "How far is the harbor from the hotel?": "pt-t-917-ex2",
    "Was the workshop about the contract terms useful?": "pt-p-876-ex1",
    "Was the workshop about the hiring plan useful?": "pt-p-876-ex2",
    "I drink a latte before bed.": "pt-b-972-ex1",
    "I drink a lemonade before bed.": "pt-b-972-ex2",
    "How far is the old town by bus?": "pt-t-918-ex1",
    "How far is the beach by bus?": "pt-t-918-ex2",
    "I heard you gave a talk about the new project — how did it go?": "pt-p-877-ex1",
    "I heard you gave a talk about the budget — how did it go?": "pt-p-877-ex2",
    "I drink an iced americano with breakfast.": "pt-b-973-ex1",
    "I drink a green tea with breakfast.": "pt-b-973-ex2",
    "How far is the main market on foot?": "pt-t-919-ex1",
    "How far is the castle on foot?": "pt-t-919-ex2",
    "That sounds like a lot of work about the schedule.": "pt-p-878-ex1",
    "That sounds like a lot of work about the launch date.": "pt-p-878-ex2",
    "I drink a smoothie on weekends.": "pt-b-974-ex1",
    "I drink a glass of water on weekends.": "pt-b-974-ex2",
    "How far is the botanical garden from the station?": "pt-t-920-ex1",
    "How far is the observation deck from the station?": "pt-t-920-ex2",
    "Don't forget to take a holiday after the contract terms.": "pt-p-879-ex1",
    "Don't forget to take a holiday after the hiring plan.": "pt-p-879-ex2",
    "I don't drink a hot chocolate at night.": "pt-b-975-ex1",
    "I don't drink fresh orange juice at night.": "pt-b-975-ex2",
    "What should we do today?": "pt-t-921-ex1",
    "What should we do tomorrow?": "pt-t-921-ex2",
    "How do you usually spend your lunch break on Tuesdays?": "pt-p-880-ex1",
    "How do you usually spend your lunch break on Wednesdays?": "pt-p-880-ex2",
    "I don't drink a latte after lunch.": "pt-b-976-ex1",
    "I don't drink a lemonade after lunch.": "pt-b-976-ex2",
    "Any plans tonight?": "pt-t-922-ex1",
    "Any plans tomorrow?": "pt-t-922-ex2",
    "Any good plans for Thursday?": "pt-p-881-ex1",
    "Any good plans for Friday?": "pt-p-881-ex2",
    "I don't drink an iced americano before bed.": "pt-b-977-ex1",
    "I don't drink a green tea before bed.": "pt-b-977-ex2",
    "What are you doing after work?": "pt-t-923-ex1",
    "What are you doing on Sunday?": "pt-t-923-ex2",
    "Do you have any plans for Saturday with your my roommate?": "pt-p-882-ex1",
    "Do you have any plans for Sunday with your my boss?": "pt-p-882-ex2",
    "I don't drink a smoothie on weekdays.": "pt-b-978-ex1",
    "I don't drink a glass of water on weekdays.": "pt-b-978-ex2",
    "Do you have plans tonight?": "pt-t-924-ex1",
    "Do you have plans tomorrow?": "pt-t-924-ex2",
    "I hope you have a relaxing Monday.": "pt-p-883-ex1",
    "I hope you have a relaxing Tuesday.": "pt-p-883-ex2",
    "We're going to the pharmacy tomorrow.": "pt-b-979-ex1",
    "We're going to the bank tomorrow.": "pt-b-979-ex2",
    "Are you doing anything this weekend?": "pt-t-925-ex1",
    "Are you doing anything after work?": "pt-t-925-ex2",
    "Thanks for bringing snacks for the new project.": "pt-p-884-ex1",
    "Thanks for bringing snacks for the budget.": "pt-p-884-ex2",
    "We're going to the museum next week.": "pt-b-980-ex1",
    "We're going to the beach next week.": "pt-b-980-ex2",
    "What's the plan on Sunday?": "pt-t-926-ex1",
    "What's the plan tonight?": "pt-t-926-ex2",
    "Let's do lunch again after we finish the budget sheet.": "pt-p-885-ex1",
    "Let's do lunch again after we finish the presentation.": "pt-p-885-ex2",
    "We're going to the gym this weekend.": "pt-b-981-ex1",
    "We're going to the office this weekend.": "pt-b-981-ex2",
    "Where should we go this afternoon?": "pt-t-927-ex1",
    "Where should we go if it rains?": "pt-t-927-ex2",
    "Could you recommend a good lunch spot near the hotel?": "pt-p-886-ex1",
    "Could you recommend a good lunch spot near the café?": "pt-p-886-ex2",
    "We're going to the mall after lunch.": "pt-b-982-ex1",
    "We're going to downtown after lunch.": "pt-b-982-ex2",
    "What do you want to do on Sunday?": "pt-t-928-ex1",
    "What do you want to do today?": "pt-t-928-ex2",
    "Is there a good coffee shop near the park?": "pt-p-887-ex1",
    "Is there a good coffee shop near the library?": "pt-p-887-ex2",
    "We're going to the bus stop on Saturday.": "pt-b-983-ex1",
    "We're going to the station on Saturday.": "pt-b-983-ex2",
    "Any ideas for tomorrow?": "pt-t-929-ex1",
    "Any ideas for this weekend?": "pt-t-929-ex2",
    "What's good for lunch around the supermarket?": "pt-p-888-ex1",
    "What's good for lunch around the pharmacy?": "pt-p-888-ex2",
    "We're not going to the airport tomorrow.": "pt-b-984-ex1",
    "We're not going to the hotel tomorrow.": "pt-b-984-ex2",
    "Could I get a map of Busan at the mall?": "pt-t-930-ex1",
    "Could I get a map of Seoul at downtown?": "pt-t-930-ex2",
    "How's your morning going so far with the report?": "pt-p-889-ex1",
    "How's your morning going so far with the contract?": "pt-p-889-ex2",
    "We're not going to the café today.": "pt-b-985-ex1",
    "We're not going to the park today.": "pt-b-985-ex2",
    "Is there a tourist information center near the park?": "pt-t-931-ex1",
    "Is there a tourist information center near the library?": "pt-t-931-ex2",
    "Almost done for the day with the schedule?": "pt-p-890-ex1",
    "Almost done for the day with the launch date?": "pt-p-890-ex2",
    "We're not going to the library this weekend.": "pt-b-986-ex1",
    "We're not going to the supermarket this weekend.": "pt-b-986-ex2",
    "What's the entrance fee for the night market?": "pt-t-932-ex1",
    "What's the entrance fee for the art museum?": "pt-t-932-ex2",
    "Have a good evening — thanks for your work on the contract terms.": "pt-p-891-ex1",
    "Have a good evening — thanks for your work on the hiring plan.": "pt-p-891-ex2",
    "We're not going to the pharmacy after work.": "pt-b-987-ex1",
    "We're not going to the bank after work.": "pt-b-987-ex2",
    "Does the river have a gift shop?": "pt-t-933-ex1",
    "Does the harbor have a gift shop?": "pt-t-933-ex2",
    "Enjoy your day off — you earned it after the new project.": "pt-p-892-ex1",
    "Enjoy your day off — you earned it after the budget.": "pt-p-892-ex2",
    "I'm at the museum right now.": "pt-b-988-ex1",
    "I'm at the beach right now.": "pt-b-988-ex2",
    "Is there a restroom near the old town?": "pt-t-934-ex1",
    "Is there a restroom near the beach?": "pt-t-934-ex2",
    "Good luck with the schedule tomorrow!": "pt-p-893-ex1",
    "Good luck with the launch date tomorrow!": "pt-p-893-ex2",
    "I'm at the gym this morning.": "pt-b-989-ex1",
    "I'm at the office this morning.": "pt-b-989-ex2",
    "Where is the nearest restroom to the supermarket?": "pt-t-935-ex1",
    "Where is the nearest restroom to the pharmacy?": "pt-t-935-ex2",
    "Let me know how the contract terms goes.": "pt-p-894-ex1",
    "Let me know how the hiring plan goes.": "pt-p-894-ex2",
    "I'm at the mall after work.": "pt-b-990-ex1",
    "I'm at downtown after work.": "pt-b-990-ex2",
    "Is there an elevator to the bank?": "pt-t-936-ex1",
    "Is there an elevator to the museum?": "pt-t-936-ex2",
    "I'll check in with you about the new project tomorrow.": "pt-p-895-ex1",
    "I'll check in with you about the budget tomorrow.": "pt-p-895-ex2",
    "I'm at the bus stop until noon.": "pt-b-991-ex1",
    "I'm at the station until noon.": "pt-b-991-ex2",
    "Could I leave my headphones at the front desk while I visit the harbor?": "pt-t-937-ex1",
    "Could I leave my notebook at the front desk while I visit the old town?": "pt-t-937-ex2",
    "It was nice meeting you at the bank.": "pt-p-896-ex1",
    "It was nice meeting you at the museum.": "pt-p-896-ex2",
    "I'm at the airport all day.": "pt-b-992-ex1",
    "I'm at the hotel all day.": "pt-b-992-ex2",
    "How much is a food tour with a guide who speaks French?": "pt-t-938-ex1",
    "How much is a bike tour with a guide who speaks Vietnamese?": "pt-t-938-ex2",
    "I really enjoyed our chat about the schedule.": "pt-p-897-ex1",
    "I really enjoyed our chat about the launch date.": "pt-p-897-ex2",
    "I'm not at the café right now.": "pt-b-993-ex1",
    "I'm not at the park right now.": "pt-b-993-ex2",
    "Is there a city tour in Thai?": "pt-t-939-ex1",
    "Is there a guided hike in Portuguese?": "pt-t-939-ex2",
    "Thanks for sharing your experience with the contract terms.": "pt-p-898-ex1",
    "Thanks for sharing your experience with the hiring plan.": "pt-p-898-ex2",
    "I'm not at the library this morning.": "pt-b-994-ex1",
    "I'm not at the supermarket this morning.": "pt-b-994-ex2",
    "Could you recommend a sunset cruise for my coworker?": "pt-t-940-ex1",
    "Could you recommend a cooking class for my neighbor?": "pt-t-940-ex2",
    "That's a great point about the new project — I'll think about it.": "pt-p-899-ex1",
    "That's a great point about the budget — I'll think about it.": "pt-p-899-ex2",
    "I'm not at the pharmacy today.": "pt-b-995-ex1",
    "I'm not at the bank today.": "pt-b-995-ex2",
    "What should I wear to the main market?": "pt-t-941-ex1",
    "What should I wear to the castle?": "pt-t-941-ex2",
    "I'll remember your tip about the schedule.": "pt-p-900-ex1",
    "I'll remember your tip about the launch date.": "pt-p-900-ex2",
    "I'm not at the museum after lunch.": "pt-b-996-ex1",
    "I'm not at the beach after lunch.": "pt-b-996-ex2",
    "Is it okay to wear a white T-shirt at the beach?": "pt-t-942-ex1",
    "Is it okay to wear a black hoodie at the main market?": "pt-t-942-ex2",
    "Could you send me the link about the contract terms we discussed?": "pt-p-901-ex1",
    "Could you send me the link about the hiring plan we discussed?": "pt-p-901-ex2",
    "I'm not sure how to walk the dog.": "pt-b-997-ex1",
    "I'm not sure how to study English.": "pt-b-997-ex2",
    "Do I need to book a day trip ahead for June?": "pt-t-943-ex1",
    "Do I need to book a museum tour ahead for July?": "pt-t-943-ex2",
    "I'll send you the link about the new project we talked about.": "pt-p-902-ex1",
    "I'll send you the link about the budget we talked about.": "pt-p-902-ex2",
    "Can you show me how to meet a friend?": "pt-b-998-ex1",
    "Can you show me how to clean my room?": "pt-b-998-ex2",
    "Is April busy for the castle?": "pt-t-944-ex1",
    "Is May busy for the botanical garden?": "pt-t-944-ex2",
    "Let's grab a bite after the meeting about the schedule.": "pt-p-903-ex1",
    "Let's grab a bite after the meeting about the launch date.": "pt-p-903-ex2",
    "I know how to send a text.": "pt-b-999-ex1",
    "I know how to pay the bill.": "pt-b-999-ex2",
    "How much does a food tour cost for my cousin?": "pt-t-945-ex1",
    "How much does a bike tour cost for my sister?": "pt-t-945-ex2",
    "How's the weather looking for Wednesday?": "pt-p-904-ex1",
    "How's the weather looking for Thursday?": "pt-p-904-ex2",
    "I learned how to read a book last year.": "pt-b-1000-ex1",
    "I learned how to listen to music last year.": "pt-b-1000-ex2",
    "Can I change my booking for a city tour to Sunday?": "pt-t-946-ex1",
    "Can I change my booking for a guided hike to Monday?": "pt-t-946-ex2",
    "Stay warm — it looks cold in the morning.": "pt-p-905-ex1",
    "Stay warm — it looks cold after lunch.": "pt-p-905-ex2",
    "I feel like staying home right now.": "pt-b-1001-ex1",
    "I feel like trying a new café right now.": "pt-b-1001-ex2",
    "What happens if a sunset cruise is cancelled?": "pt-t-947-ex1",
    "What happens if a cooking class is cancelled?": "pt-t-947-ex2",
    "Stay dry out there before work!": "pt-p-906-ex1",
    "Stay dry out there after dinner!": "pt-p-906-ex2",
    "I'm really in the mood for something spicy.": "pt-b-1002-ex1",
    "I'm really in the mood for noodles.": "pt-b-1002-ex2",
    "Is a day trip still running in March?": "pt-t-948-ex1",
    "Is a museum tour still running in April?": "pt-t-948-ex2",
    "Drive safely home after the contract terms.": "pt-p-907-ex1",
    "Drive safely home after the hiring plan.": "pt-p-907-ex2",
    "Are you in the mood for a walk?": "pt-b-1003-ex1",
    "Are you in the mood for a movie?": "pt-b-1003-ex2",
    "Could you pick me up at the beach for a cooking class?": "pt-t-949-ex1",
    "Could you pick me up at the gym for a day trip?": "pt-t-949-ex2",
    "Have a safe trip to Busan for the hiring plan.": "pt-p-908-ex1",
    "Have a safe trip to Seoul for the new project.": "pt-p-908-ex2",
    "I'm planning to clean my room on Saturday.": "pt-b-1004-ex1",
    "I'm planning to visit my parents on Saturday.": "pt-b-1004-ex2",
    "Does a food tour end at the bus stop?": "pt-t-950-ex1",
    "Does a bike tour end at the station?": "pt-t-950-ex2",
    "Let's catch up properly about the new project over coffee.": "pt-p-909-ex1",
    "Let's catch up properly about the budget over coffee.": "pt-p-909-ex2",
    "I'm going to buy groceries after work.": "pt-b-1005-ex1",
    "I'm going to call my sister after work.": "pt-b-1005-ex2",
    "How long is a city tour?": "pt-t-951-ex1",
    "How long is a guided hike?": "pt-t-951-ex2",
    "Could you send me the meeting notes for the invoice?": "pt-p-910-ex1",
    "Could you send me the meeting notes for the agenda?": "pt-p-910-ex2",
    "After breakfast, I drink coffee.": "pt-b-1006-ex1",
    "After dinner, I take a short walk.": "pt-b-1006-ex2",
    "Is a sunset cruise good for my brother?": "pt-t-952-ex1",
    "Is a cooking class good for my best friend?": "pt-t-952-ex2",
    "Could you share the notes from our talk about the schedule?": "pt-p-911-ex1",
    "Could you share the notes from our talk about the launch date?": "pt-p-911-ex2",
    "Every morning, I check my messages.": "pt-b-1007-ex1",
    "Every Sunday, I water the plants.": "pt-b-1007-ex2",
    "What's the meeting point for a day trip?": "pt-t-953-ex1",
    "What's the meeting point for a museum tour?": "pt-t-953-ex2",
    "I've attached the notes from the contract terms.": "pt-p-912-ex1",
    "I've attached the notes from the hiring plan.": "pt-p-912-ex2",
    "Before bed, I always read a little.": "pt-b-1008-ex1",
    "Before a long trip, I always pack carefully.": "pt-b-1008-ex2",
    "Could you call a food tour to confirm my booking?": "pt-t-954-ex1",
    "Could you call a bike tour to confirm my booking?": "pt-t-954-ex2",
    "Let me know if I missed anything from the new project.": "pt-p-913-ex1",
    "Let me know if I missed anything from the budget.": "pt-p-913-ex2",
    "What's your favorite season?": "pt-b-1009-ex1",
    "What's your favorite drink?": "pt-b-1009-ex2",
    "Is there a discount for a city tour today?": "pt-t-955-ex1",
    "Is there a discount for a guided hike today?": "pt-t-955-ex2",
    "Could you add that to the budget sheet?": "pt-p-914-ex1",
    "Could you add that to the presentation?": "pt-p-914-ex2",
    "How often do you usually cook at home?": "pt-b-1010-ex1",
    "How often do you usually go to the gym?": "pt-b-1010-ex2",
    "Do you offer a student price for a sunset cruise?": "pt-t-956-ex1",
    "Do you offer a student price for a cooking class?": "pt-t-956-ex2",
    "Please add the schedule to the agenda.": "pt-p-915-ex1",
    "Please add the launch date to the agenda.": "pt-p-915-ex2",
    "About how long does it take to get to the station?": "pt-b-1011-ex1",
    "About how long does it take to boil rice?": "pt-b-1011-ex2",
    "Can I pay for a day trip by mobile pay?": "pt-t-957-ex1",
    "Can I pay for a museum tour by bank transfer?": "pt-t-957-ex2",
    "Could we add a short item on the contract terms?": "pt-p-916-ex1",
    "Could we add a short item on the hiring plan?": "pt-p-916-ex2",
    "It takes about ten minutes to walk there.": "pt-b-1012-ex1",
    "It takes about an hour to finish the dishes.": "pt-b-1012-ex2",
    "What's the cancellation policy for a food tour?": "pt-t-958-ex1",
    "What's the cancellation policy for a bike tour?": "pt-t-958-ex2",
    "Could you book Room A for midnight?": "pt-p-917-ex1",
    "Could you book the big conference room for 5:15?": "pt-p-917-ex2",
    "This coffee is stronger than the one at home.": "pt-b-1013-ex1",
    "This soup is colder than yesterday's.": "pt-b-1013-ex2",
    "Is transportation included in a city tour?": "pt-t-959-ex1",
    "Is transportation included in a guided hike?": "pt-t-959-ex2",
    "I've booked the 3rd-floor meeting room for 10 a.m.": "pt-p-918-ex1",
    "I've booked the online call for 7 a.m.": "pt-p-918-ex2",
    "This pizza is the best I've had.": "pt-b-1014-ex1",
    "This tea is the sweetest I've had.": "pt-b-1014-ex2",
    "Is lunch included in a sunset cruise for four people?": "pt-t-960-ex1",
    "Is lunch included in a cooking class for five people?": "pt-t-960-ex2",
    "Is the café downstairs available on Thursday?": "pt-p-919-ex1",
    "Is the lobby available on Friday?": "pt-p-919-ex2",
    "I'd like to try this on today, please.": "pt-b-1015-ex1",
    "I'd like to see the menu today, please.": "pt-b-1015-ex2",
    "Could I get a day trip in Thai?": "pt-t-961-ex1",
    "Could I get a museum tour in Portuguese?": "pt-t-961-ex2",
    "Could you check if Room A is available at 6 p.m.?": "pt-p-920-ex1",
    "Could you check if the big conference room is available at 9:30?": "pt-p-920-ex2",
    "Could you please open the window for me?": "pt-b-1017-ex1",
    "Could you please check the time for me?": "pt-b-1017-ex2",
    "Where can I buy tickets for the botanical garden?": "pt-t-962-ex1",
    "Where can I buy tickets for the observation deck?": "pt-t-962-ex2",
    "Let's meet at noon to go over the contract.": "pt-p-921-ex1",
    "Let's meet at 6 p.m. to go over the invoice.": "pt-p-921-ex2",
    "Could you pass me the salt?": "pt-b-1018-ex1",
    "Could you pass me my phone?": "pt-b-1018-ex2",
    "Is there a queue for the night market at 6 p.m.?": "pt-t-963-ex1",
    "Is there a queue for the art museum at 9:30?": "pt-t-963-ex2",
    "Could you send me your availability for Friday?": "pt-p-922-ex1",
    "Could you send me your availability for Saturday?": "pt-p-922-ex2",
    "Can I sit for a minute here?": "pt-b-1019-ex1",
    "Can I park my car here for a minute?": "pt-b-1019-ex2",
    "How long is the wait for the river?": "pt-t-964-ex1",
    "How long is the wait for the harbor?": "pt-t-964-ex2",
    "I've freed up some time on Sunday for the hiring plan.": "pt-p-923-ex1",
    "I've freed up some time on Monday for the new project.": "pt-p-923-ex2",
    "Is it okay if I open the window now?": "pt-b-1020-ex1",
    "Is it okay if I bring my dog now?": "pt-b-1020-ex2",
    "Is there an online ticket for the old town?": "pt-t-965-ex1",
    "Is there an online ticket for the beach?": "pt-t-965-ex2",
    "Could we move our chat about the new project to 10 a.m.?": "pt-p-924-ex1",
    "Could we move our chat about the budget to 7 a.m.?": "pt-p-924-ex2",
    "Do you mind if I turn off the light for a minute?": "pt-b-1021-ex1",
    "Do you mind if I sit down for a minute?": "pt-b-1021-ex2",
    "Does the main market accept a gift card?": "pt-t-966-ex1",
    "Does the castle accept a bank transfer?": "pt-t-966-ex2",
    "Let's move the call about the schedule to Thursday.": "pt-p-925-ex1",
    "Let's move the call about the launch date to Friday.": "pt-p-925-ex2",
    "I don't mind waiting a little at all.": "pt-b-1022-ex1",
    "I don't mind walking at all.": "pt-b-1022-ex2",
    "Is there a combined ticket for the botanical garden and the bridge?": "pt-t-967-ex1",
    "Is there a combined ticket for the observation deck and the statue?": "pt-t-967-ex2",
    "Is Tuesday still good for the budget?": "pt-p-926-ex1",
    "Is Wednesday still good for the schedule?": "pt-p-926-ex2",
    "I'm not sure yet if he is coming.": "pt-b-1023-ex1",
    "I'm not sure yet what time it starts.": "pt-b-1023-ex2",
    "What's the best viewpoint in Tokyo?": "pt-t-968-ex1",
    "What's the best viewpoint in London?": "pt-t-968-ex2",
    "Could you confirm the time for our meeting about the contract terms?": "pt-p-927-ex1",
    "Could you confirm the time for our meeting about the hiring plan?": "pt-p-927-ex2",
    "Maybe it will rain later.": "pt-b-1024-ex1",
    "Maybe we can meet tomorrow.": "pt-b-1024-ex2",
    "Where can I see the whole city of Sydney?": "pt-t-969-ex1",
    "Where can I see the whole city of New York?": "pt-t-969-ex2",
    "Everything is on track for the new project.": "pt-p-928-ex1",
    "Everything is on track for the budget.": "pt-p-928-ex2",
    "I think maybe the shop is closed.": "pt-b-1025-ex1",
    "I think maybe we need more milk.": "pt-b-1025-ex2",
    "Is there a river cruise in Bangkok?": "pt-t-970-ex1",
    "Is there a river cruise in Paris?": "pt-t-970-ex2",
    "We're on track with the schedule.": "pt-p-929-ex1",
    "We're on track with the launch date.": "pt-p-929-ex2",
    "In my honest opinion, this one looks better.": "pt-b-1026-ex1",
    "In my honest opinion, we should wait.": "pt-b-1026-ex2",
    "What's Singapore known for?": "pt-t-971-ex1",
    "What's Toronto known for?": "pt-t-971-ex2",
    "We might be a little late with the report.": "pt-p-930-ex1",
    "We might be a little late with the contract.": "pt-p-930-ex2",
    "For me, weekends are too short.": "pt-b-1027-ex1",
    "For me, morning coffee is the best part.": "pt-b-1027-ex2",
    "Which neighborhood is best for bouldering in Seoul?": "pt-t-972-ex1",
    "Which neighborhood is best for photography in Tokyo?": "pt-t-972-ex2",
    "We're ahead of schedule on the contract terms.": "pt-p-931-ex1",
    "We're ahead of schedule on the hiring plan.": "pt-p-931-ex2",
    "I'm really into old movies.": "pt-b-1028-ex1",
    "I'm really into street food.": "pt-b-1028-ex2",
    "Is Busan good for a day trip with my brother?": "pt-t-973-ex1",
    "Is Seoul good for a day trip with my best friend?": "pt-t-973-ex2",
    "Could we get an update on the new project?": "pt-p-932-ex1",
    "Could we get an update on the budget?": "pt-p-932-ex2",
    "I'm not really into loud music.": "pt-b-1029-ex1",
    "I'm not really into spicy food.": "pt-b-1029-ex2",
    "Where should I stay in Tokyo for an hour?": "pt-t-974-ex1",
    "Where should I stay in London for two hours?": "pt-t-974-ex2",
    "I'll send an update on the schedule at the end of the week.": "pt-p-933-ex1",
    "I'll send an update on the launch date at the end of the week.": "pt-p-933-ex2",
    "I love sleeping in on weekends.": "pt-b-1030-ex1",
    "I love cooking on weekends.": "pt-b-1030-ex2",
    "Is the office a good area to stay for thirty minutes?": "pt-t-975-ex1",
    "Is the mall a good area to stay for twenty minutes?": "pt-t-975-ex2",
    "Here's a quick update on the contract terms.": "pt-p-934-ex1",
    "Here's a quick update on the hiring plan.": "pt-p-934-ex2",
    "It's really fun to learn with friends.": "pt-b-1031-ex1",
    "It's really hard to wake up early.": "pt-b-1031-ex2",
    "How much is a hotel room in Sydney in November?": "pt-t-976-ex1",
    "How much is a hotel room in New York in December?": "pt-t-976-ex2",
    "I wanted to give you a heads-up about a small delay.": "pt-p-935-ex1",
    "I wanted to give you a heads-up about a misunderstanding.": "pt-p-935-ex2",
    "It's a good idea to book early.": "pt-b-1032-ex1",
    "It's a good idea to bring a jacket.": "pt-b-1032-ex2",
    "When is the low season in Bangkok?": "pt-t-977-ex1",
    "When is the low season in Paris?": "pt-t-977-ex2",
    "Thanks for the heads-up about a billing error.": "pt-p-936-ex1",
    "Thanks for the heads-up about a missing file.": "pt-p-936-ex2",
    "You should definitely call first.": "pt-b-1033-ex1",
    "You should definitely get some rest.": "pt-b-1033-ex2",
    "Is June the rainy season in Thailand?": "pt-t-978-ex1",
    "Is July the rainy season in Mexico?": "pt-t-978-ex2",
    "Could you give me a heads-up before Thursday?": "pt-p-937-ex1",
    "Could you give me a heads-up before Friday?": "pt-p-937-ex2",
    "Don't forget to lock the door.": "pt-b-1034-ex1",
    "Don't forget to water the plants.": "pt-b-1034-ex2",
    "Do I need a visa to visit Korea for half a day?": "pt-t-979-ex1",
    "Do I need a visa to visit Japan for a whole week?": "pt-t-979-ex2",
    "Let me know if anything changes with the new project.": "pt-p-938-ex1",
    "Let me know if anything changes with the budget.": "pt-p-938-ex2",
    "Remember to bring your ID.": "pt-b-1035-ex1",
    "Remember to charge your phone.": "pt-b-1035-ex2",
    "What's the best way to travel around Canada?": "pt-t-980-ex1",
    "What's the best way to travel around Australia?": "pt-t-980-ex2",
    "I'll let you know if anything changes with the schedule.": "pt-p-939-ex1",
    "I'll let you know if anything changes with the launch date.": "pt-p-939-ex2",
    "Let's cook dinner together.": "pt-b-1036-ex1",
    "Let's clean the room together.": "pt-b-1036-ex2",
    "What language do people speak in Vietnam?": "pt-t-981-ex1",
    "What language do people speak in Thailand?": "pt-t-981-ex2",
    "Could you keep an eye on the invoice for me?": "pt-p-940-ex1",
    "Could you keep an eye on the agenda for me?": "pt-p-940-ex2",
    "Why don't we just take a break?": "pt-b-1037-ex1",
    "Why don't we just ask a local?": "pt-b-1037-ex2",
    "What currency do they use in Mexico?": "pt-t-982-ex1",
    "What currency do they use in Germany?": "pt-t-982-ex2",
    "I'll keep an eye on the budget sheet.": "pt-p-941-ex1",
    "I'll keep an eye on the presentation.": "pt-p-941-ex2",
    "How about watching a film?": "pt-b-1038-ex1",
    "How about ordering pizza?": "pt-b-1038-ex2",
    "Is tipping expected in Spain?": "pt-t-983-ex1",
    "Is tipping expected in Italy?": "pt-t-983-ex2",
    "Would you be able to cover the contract terms while I'm out?": "pt-p-942-ex1",
    "Would you be able to cover the hiring plan while I'm out?": "pt-p-942-ex2",
    "Shall we leave soon?": "pt-b-1039-ex1",
    "Shall we meet soon?": "pt-b-1039-ex2",
    "What's the local food like in Korea?": "pt-t-984-ex1",
    "What's the local food like in Japan?": "pt-t-984-ex2",
    "I'll cover the new project while you're away.": "pt-p-943-ex1",
    "I'll cover the budget while you're away.": "pt-p-943-ex2",
    "Sure, that sounds great.": "pt-b-1040-ex1",
    "Sure, that sounds good.": "pt-b-1040-ex2",
    "Is it easy to find bibimbap in New York?": "pt-t-985-ex1",
    "Is it easy to find spicy noodles in Bangkok?": "pt-t-985-ex2",
    "Could you approve my time off for Saturday?": "pt-p-944-ex1",
    "Could you approve my time off for Sunday?": "pt-p-944-ex2",
    "That sounds like fun to me.": "pt-b-1041-ex1",
    "That sounds like a good plan to me.": "pt-b-1041-ex2",
    "Is there a supermarket open in the morning in Seoul?": "pt-t-986-ex1",
    "Is there a supermarket open after lunch in Tokyo?": "pt-t-986-ex2",
    "I'd like to request time off on Monday for a personal matter.": "pt-p-945-ex1",
    "I'd like to request time off on Tuesday for a personal matter.": "pt-p-945-ex2",
    "I'm afraid I can't come tonight.": "pt-b-1042-ex1",
    "I'm afraid I can't help with that.": "pt-b-1042-ex2",
    "Where can I buy tickets in Seoul?": "pt-t-987-ex1",
    "Where can I buy snacks in Tokyo?": "pt-t-987-ex2",
    "I'd like to request a day off on Wednesday.": "pt-p-946-ex1",
    "I'd like to request a day off on Thursday.": "pt-p-946-ex2",
    "I'd love to, but I work late.": "pt-b-1043-ex1",
    "I'd love to, but I have a class.": "pt-b-1043-ex2",
    "Does a post office deliver to the museum?": "pt-t-988-ex1",
    "Does a bank deliver to the beach?": "pt-t-988-ex2",
    "I'll be taking a day off on Friday.": "pt-p-947-ex1",
    "I'll be taking a day off on Saturday.": "pt-p-947-ex2",
    "Thanks for your help today.": "pt-b-1044-ex1",
    "Thanks for coming today.": "pt-b-1044-ex2",
    "Can I get mugs delivered to Australia?": "pt-t-989-ex1",
    "Can I get scarves delivered to Vietnam?": "pt-t-989-ex2",
    "Could you assign the report to the project manager?": "pt-p-948-ex1",
    "Could you assign the contract to the designer?": "pt-p-948-ex2",
    "Sorry for being late.": "pt-b-1045-ex1",
    "Sorry for forgetting your name.": "pt-b-1045-ex2",
    "What time does the market close in Singapore?": "pt-t-990-ex1",
    "What time does the market close in Toronto?": "pt-t-990-ex2",
    "I've assigned the invoice to the client.": "pt-p-949-ex1",
    "I've assigned the agenda to the supplier.": "pt-p-949-ex2",
    "I'm very sorry to hear about your cold.": "pt-b-1046-ex1",
    "I'm very sorry to hear that you lost it.": "pt-b-1046-ex2",
    "Is the market open Sunday in Paris?": "pt-t-991-ex1",
    "Is the market open Monday in Singapore?": "pt-t-991-ex2",
    "Who should I assign the budget sheet to?": "pt-p-950-ex1",
    "Who should I assign the presentation to?": "pt-p-950-ex2",
    "What a nice view!": "pt-b-1047-ex1",
    "What a beautiful day!": "pt-b-1047-ex2",
    "Are there any street food stalls near the night market?": "pt-t-992-ex1",
    "Are there any street food stalls near the art museum?": "pt-t-992-ex2",
    "Could you take the lead on the schedule?": "pt-p-951-ex1",
    "Could you take the lead on the launch date?": "pt-p-951-ex2",
    "Good luck with your exam!": "pt-b-1048-ex1",
    "Good luck with the new job!": "pt-b-1048-ex2",
    "What street food should I try in Busan?": "pt-t-993-ex1",
    "What street food should I try in Seoul?": "pt-t-993-ex2",
    "I'd be happy to take the lead on the contract terms.": "pt-p-952-ex1",
    "I'd be happy to take the lead on the hiring plan.": "pt-p-952-ex2",
    "Huge congratulations on your new home!": "pt-b-1049-ex1",
    "Huge congratulations on the award!": "pt-b-1049-ex2",
    "Is it safe to eat street food in Tokyo?": "pt-t-994-ex1",
    "Is it safe to eat street food in London?": "pt-t-994-ex2",
    "Let's divide the work on the new project between us.": "pt-p-953-ex1",
    "Let's divide the work on the budget between us.": "pt-p-953-ex2",
    "Have a really great day!": "pt-b-1050-ex1",
    "Have a really nice weekend!": "pt-b-1050-ex2",
    "Is the tap water safe to drink in Canada?": "pt-t-995-ex1",
    "Is the tap water safe to drink in Australia?": "pt-t-995-ex2",
    "I can take the first part of the report.": "pt-p-954-ex1",
    "I can take the first part of the contract.": "pt-p-954-ex2",
    "See you again tomorrow!": "pt-b-1051-ex1",
    "See you again next week!": "pt-b-1051-ex2",
    "Where can I buy bottled water near the river?": "pt-t-996-ex1",
    "Where can I buy bottled water near the harbor?": "pt-t-996-ex2",
    "Could you handle the second part of the invoice?": "pt-p-955-ex1",
    "Could you handle the second part of the agenda?": "pt-p-955-ex2",
    "I'll call you later tonight.": "pt-b-1052-ex1",
    "I'll call you after lunch.": "pt-b-1052-ex2",
    "Is there a public restroom at the old town?": "pt-t-997-ex1",
    "Is there a public restroom at the beach?": "pt-t-997-ex2",
    "Let's split the budget sheet into two parts.": "pt-p-956-ex1",
    "Let's split the presentation into two parts.": "pt-p-956-ex2",
    "I'll text you when I arrive.": "pt-b-1053-ex1",
    "I'll text you the address.": "pt-b-1053-ex2",
    "Is the main market wheelchair accessible?": "pt-t-998-ex1",
    "Is the castle wheelchair accessible?": "pt-t-998-ex2",
    "I've finished my part of the report.": "pt-p-957-ex1",
    "I've finished my part of the contract.": "pt-p-957-ex2",
    "Give me a minute, please.": "pt-b-1054-ex1",
    "Give me an hour, please.": "pt-b-1054-ex2",
    "Is there a baby changing room at the botanical garden?": "pt-t-999-ex1",
    "Is there a baby changing room at the observation deck?": "pt-t-999-ex2",
    "I'm still working on my part of the invoice.": "pt-p-958-ex1",
    "I'm still working on my part of the agenda.": "pt-p-958-ex2",
    "Wait for me at the gate.": "pt-b-1055-ex1",
    "Wait for me a second.": "pt-b-1055-ex2",
    "Is there a restroom at downtown?": "pt-t-1000-ex1",
    "Is there a restroom at the bus stop?": "pt-t-1000-ex2",
    "I need a little more time for the budget sheet.": "pt-p-959-ex1",
    "I need a little more time for the presentation.": "pt-p-959-ex2",
    "Hold on a second, please.": "pt-b-1056-ex1",
    "Hold on a moment, please.": "pt-b-1056-ex2",
    "Excuse me, is this the gate for flight 402?": "pt-t-1001-ex1",
    "Excuse me, is this the gate for the Seoul plane?": "pt-t-1001-ex2",
    "Just a second, please.": "pt-b-1057-ex1",
    "Just a minute, please.": "pt-b-1057-ex2",
    "How long is the flight delayed?": "pt-t-1002-ex1",
    "How long is the train delayed?": "pt-t-1002-ex2",
    "Could I have an extra day for the report?": "pt-p-960-ex1",
    "Could I have an extra day for the contract?": "pt-p-960-ex2",
    "I need some water.": "pt-b-1058-ex1",
    "I need a charger.": "pt-b-1058-ex2",
    "Is there a train earlier?": "pt-t-1003-ex1",
    "Is there a flight earlier?": "pt-t-1003-ex2",
    "I've sent the invoice to the project manager for review.": "pt-p-961-ex1",
    "I've sent the agenda to the designer for review.": "pt-p-961-ex2",
    "I really need to use the restroom.": "pt-b-1059-ex1",
    "I really need to make a call.": "pt-b-1059-ex2",
    "Can I change to the morning flight?": "pt-t-1004-ex1",
    "Can I change to the evening flight?": "pt-t-1004-ex2",
    "Could you review the budget sheet before I send it to the client?": "pt-p-962-ex1",
    "Could you review the presentation before I send it to the supplier?": "pt-p-962-ex2",
    "I need help with my suitcase.": "pt-b-1060-ex1",
    "I need help with this form.": "pt-b-1060-ex2",
    "How much is the extra bag fee?": "pt-t-1005-ex1",
    "How much is the extra bag charge?": "pt-t-1005-ex2",
    "I've received feedback from the supplier on the presentation.": "pt-p-963-ex1",
    "I've received feedback from the sales team on the report.": "pt-p-963-ex2",
    "Can you help me carry this bag?": "pt-b-1061-ex1",
    "Can you help me read the map?": "pt-b-1061-ex2",
    "Is my bag included in the fare?": "pt-t-1006-ex1",
    "Is my meal included in the fare?": "pt-t-1006-ex2",
    "Could you share the feedback on the report with the team?": "pt-p-964-ex1",
    "Could you share the feedback on the contract with the team?": "pt-p-964-ex2",
    "Do you know where the bus stop is?": "pt-b-1062-ex1",
    "Do you know where a good café is?": "pt-b-1062-ex2",
    "Where do I check in for the London flight?": "pt-t-1007-ex1",
    "Where do I check in for flight 88?": "pt-t-1007-ex2",
    "I've incorporated the feedback on the invoice.": "pt-p-965-ex1",
    "I've incorporated the feedback on the agenda.": "pt-p-965-ex2",
    "Do you know how to use this machine?": "pt-b-1063-ex1",
    "Do you know how to get there?": "pt-b-1063-ex2",
    "Do I need to show my passport at the gate?": "pt-t-1008-ex1",
    "Do I need to show my ticket?": "pt-t-1008-ex2",
    "Thanks for the feedback on the budget sheet — very helpful.": "pt-p-966-ex1",
    "Thanks for the feedback on the presentation — very helpful.": "pt-p-966-ex2",
    "Which bus is faster?": "pt-b-1064-ex1",
    "Which way is closer?": "pt-b-1064-ex2",
    "May I see your passport?": "pt-t-1009-ex1",
    "May I see your boarding pass?": "pt-t-1009-ex2",
    "Could you give me some feedback on the report?": "pt-p-967-ex1",
    "Could you give me some feedback on the contract?": "pt-p-967-ex2",
    "Can you tell me where I can buy tickets?": "pt-b-1065-ex1",
    "Can you tell me where I can get a taxi?": "pt-b-1065-ex2",
    "What is the purpose of your visit?": "pt-t-1010-ex1",
    "What is the purpose of your trip?": "pt-t-1010-ex2",
    "Would you mind giving me some tips on the schedule?": "pt-p-968-ex1",
    "Would you mind giving me some tips on the launch date?": "pt-p-968-ex2",
    "When does the shop open?": "pt-b-1066-ex1",
    "When does the pool open?": "pt-b-1066-ex2",
    "I'm here as a tourist.": "pt-t-1011-ex1",
    "I'm here as a student.": "pt-t-1011-ex2",
    "Could you show me how you did the invoice?": "pt-p-969-ex1",
    "Could you show me how you did the agenda?": "pt-p-969-ex2",
    "What time do you usually get up?": "pt-b-1067-ex1",
    "What time do you usually start work?": "pt-b-1067-ex2",
    "How long are you staying in Japan?": "pt-t-1012-ex1",
    "How long are you staying here?": "pt-t-1012-ex2",
    "Could you walk me through the budget sheet step by step?": "pt-p-970-ex1",
    "Could you walk me through the presentation step by step?": "pt-p-970-ex2",
    "How much is this today?": "pt-b-1068-ex1",
    "How much is a ticket today?": "pt-b-1068-ex2",
    "Do you happen to have a return ticket?": "pt-t-1013-ex1",
    "Do you happen to have a hotel booking?": "pt-t-1013-ex2",
    "I'll walk you through the report step by step.": "pt-p-971-ex1",
    "I'll walk you through the contract step by step.": "pt-p-971-ex2",
    "How many brothers do you have?": "pt-b-1069-ex1",
    "How many meetings do you have?": "pt-b-1069-ex2",
    "Is it your first time visiting here?": "pt-t-1014-ex1",
    "Is it your first time traveling alone?": "pt-t-1014-ex2",
    "Let me know if you need me to walk you through the invoice.": "pt-p-972-ex1",
    "Let me know if you need me to walk you through the agenda.": "pt-p-972-ex2",
    "What kind of music do you enjoy?": "pt-b-1070-ex1",
    "What kind of food do you enjoy?": "pt-b-1070-ex2",
    "What brings you to this city?": "pt-t-1015-ex1",
    "What brings you to Korea?": "pt-t-1015-ex2",
    "Could you explain the process for the contract terms?": "pt-p-973-ex1",
    "Could you explain the process for the hiring plan?": "pt-p-973-ex2",
    "Where are you going right now?": "pt-b-1071-ex1",
    "Where are you staying right now?": "pt-b-1071-ex2",
    "Do you have a room for tonight?": "pt-t-1016-ex1",
    "Do you have a bed for tonight?": "pt-t-1016-ex2",
    "Where can I find the guide for the new project?": "pt-p-974-ex1",
    "Where can I find the guide for the budget?": "pt-p-974-ex2",
    "What are you doing these days?": "pt-b-1072-ex1",
    "What are you reading these days?": "pt-b-1072-ex2",
    "I have a booking under Park.": "pt-t-1017-ex1",
    "I have a booking under my company.": "pt-t-1017-ex2",
    "Is there a template for the budget sheet?": "pt-p-975-ex1",
    "Is there a template for the presentation?": "pt-p-975-ex2",
    "Is there a bank close to here?": "pt-b-1073-ex1",
    "Is there a pharmacy close to here?": "pt-b-1073-ex2",
    "Can I see your ID, please?": "pt-t-1018-ex1",
    "Can I see your confirmation number, please?": "pt-t-1018-ex2",
    "Could you share the template for the report?": "pt-p-976-ex1",
    "Could you share the template for the contract?": "pt-p-976-ex2",
    "There is no parking here.": "pt-b-1074-ex1",
    "There is no signal here.": "pt-b-1074-ex2",
    "What is the Wi-Fi password for the room?": "pt-t-1019-ex1",
    "What is the checkout time for the room?": "pt-t-1019-ex2",
    "I've shared the template for the invoice with you.": "pt-p-977-ex1",
    "I've shared the template for the agenda with you.": "pt-p-977-ex2",
    "I have no cash on me.": "pt-b-1075-ex1",
    "I have no idea.": "pt-b-1075-ex2",
    "Could we have two keys?": "pt-t-1020-ex1",
    "Could we have an extra towel?": "pt-t-1020-ex2",
    "Could you fill in the details for the budget sheet?": "pt-p-978-ex1",
    "Could you fill in the details for the presentation?": "pt-p-978-ex2",
    "Have you got a pen?": "pt-b-1076-ex1",
    "Have you got the time?": "pt-b-1076-ex2",
    "Something is not working in the bathroom.": "pt-t-1022-ex1",
    "Something is not working in my room.": "pt-t-1022-ex2",
    "I've filled in the details for the report.": "pt-p-979-ex1",
    "I've filled in the details for the contract.": "pt-p-979-ex2",
    "I've already eaten, thanks.": "pt-b-1077-ex1",
    "I've already finished the dishes.": "pt-b-1077-ex2",
    "Could you send someone to fix the shower?": "pt-t-1023-ex1",
    "Could you send someone to check the air conditioner?": "pt-t-1023-ex2",
    "Could you check that the invoice is complete?": "pt-p-980-ex1",
    "Could you check that the agenda is complete?": "pt-p-980-ex2",
    "I haven't had lunch yet.": "pt-b-1078-ex1",
    "I haven't called him yet.": "pt-b-1078-ex2",
    "The air conditioner in my room is not working.": "pt-t-1024-ex1",
    "The shower in my room is not working.": "pt-t-1024-ex2",
    "I think the budget sheet is ready for review.": "pt-p-981-ex1",
    "I think the presentation is ready for review.": "pt-p-981-ex2",
    "I used to walk to school when I was a kid.": "pt-b-1079-ex1",
    "I used to play the piano when I was a kid.": "pt-b-1079-ex2",
    "Can I leave my luggage here?": "pt-t-1025-ex1",
    "Can I leave my luggage until check-in?": "pt-t-1025-ex2",
    "Let me know when the report is ready.": "pt-p-982-ex1",
    "Let me know when the contract is ready.": "pt-p-982-ex2",
    "When I was young, I lived by the sea.": "pt-b-1080-ex1",
    "When I was young, I loved cartoons.": "pt-b-1080-ex2",
    "Could you call a taxi for seven?": "pt-t-1026-ex1",
    "Could you call a taxi in ten minutes?": "pt-t-1026-ex2",
    "I'll let you know when the invoice is ready.": "pt-p-983-ex1",
    "I'll let you know when the agenda is ready.": "pt-p-983-ex2",
    "I was going to call you, but I fell asleep.": "pt-b-1081-ex1",
    "I was going to go out, but it rained.": "pt-b-1081-ex2",
    "Do you have a high chair for kids?": "pt-t-1028-ex1",
    "Do you have a crib for kids?": "pt-t-1028-ex2",
    "Could you send the budget sheet to the supplier for me?": "pt-p-984-ex1",
    "Could you send the presentation to the sales team for me?": "pt-p-984-ex2",
    "Yesterday I met an old friend.": "pt-b-1082-ex1",
    "Yesterday I cleaned the kitchen.": "pt-b-1082-ex2",
    "Can we store our bags after checkout?": "pt-t-1029-ex1",
    "Can we store our bags until three?": "pt-t-1029-ex2",
    "I'll send the report to the project manager today.": "pt-p-985-ex1",
    "I'll send the contract to the designer today.": "pt-p-985-ex2",
    "Last week, I went hiking.": "pt-b-1083-ex1",
    "Last summer, I saw a play.": "pt-b-1083-ex2",
    "I'd like to extend my stay by one night.": "pt-t-1030-ex1",
    "I'd like to shorten my stay.": "pt-t-1030-ex2",
    "Did you get a chance to look at the invoice?": "pt-p-986-ex1",
    "Did you get a chance to look at the agenda?": "pt-p-986-ex2",
    "I'd rather walk than wait for the bus any day.": "pt-b-1084-ex1",
    "I'd rather stay in than go out any day.": "pt-b-1084-ex2",
    "Is late checkout possible tomorrow?": "pt-t-1031-ex1",
    "Is late checkout available?": "pt-t-1031-ex2",
    "Not yet — I'll look at the budget sheet this afternoon.": "pt-p-987-ex1",
    "Not yet — I'll look at the presentation this afternoon.": "pt-p-987-ex2",
    "I prefer hot tea to coffee.": "pt-b-1085-ex1",
    "I prefer trains to planes.": "pt-b-1085-ex2",
    "Could I get extra pillows for my room?": "pt-t-1032-ex1",
    "Could I get a new key for my room?": "pt-t-1032-ex2",
    "I've looked at the report and left a few comments.": "pt-p-988-ex1",
    "I've looked at the contract and left a few comments.": "pt-p-988-ex2",
    "Could you speak a little more slowly?": "pt-b-1086-ex1",
    "Could you speak a little louder?": "pt-b-1086-ex2",
    "Could we move to another room?": "pt-t-1034-ex1",
    "Could we move to a quieter floor?": "pt-t-1034-ex2",
    "Could you reply to the invoice by Wednesday?": "pt-p-989-ex1",
    "Could you reply to the agenda by Thursday?": "pt-p-989-ex2",
    "What does this word mean in English?": "pt-b-1087-ex1",
    "What does that sign mean in English?": "pt-b-1087-ex2",
    "Is there a laundry close by?": "pt-t-1035-ex1",
    "Is there a supermarket close by?": "pt-t-1035-ex2",
    "I've replied to the project manager about the budget.": "pt-p-990-ex1",
    "I've replied to the designer about the schedule.": "pt-p-990-ex2",
    "What is the English word for this?": "pt-b-1088-ex1",
    "What is the English word for that sign?": "pt-b-1088-ex2",
    "How do I use the safe?": "pt-t-1036-ex1",
    "How do I open the window?": "pt-t-1036-ex2",
    "Let's set up a quick review of the budget sheet on Friday.": "pt-p-991-ex1",
    "Let's set up a quick review of the presentation on Saturday.": "pt-p-991-ex2",
    "How do you spell your name?": "pt-b-1089-ex1",
    "How do you spell that?": "pt-b-1089-ex2",
    "I'd like a table for two, please.": "pt-t-1037-ex1",
    "I'd like a table for four.": "pt-t-1037-ex2",
    "Could we do a dry run of the report before the meeting?": "pt-p-992-ex1",
    "Could we do a dry run of the contract before the meeting?": "pt-p-992-ex2",
    "Could you say that again, please?": "pt-b-1091-ex1",
    "Could you say that again, more slowly?": "pt-b-1091-ex2",
    "Do you have a table by the window?": "pt-t-1038-ex1",
    "Do you have a table outside?": "pt-t-1038-ex2",
    "I'd like to practice my part of the invoice with you.": "pt-p-993-ex1",
    "I'd like to practice my part of the agenda with you.": "pt-p-993-ex2",
    "I still don't understand this word.": "pt-b-1092-ex1",
    "I still don't understand the question.": "pt-b-1092-ex2",
    "Excuse me, is this seat taken?": "pt-t-1039-ex1",
    "Is this seat open?": "pt-t-1039-ex2",
    "Could you proofread the budget sheet for me?": "pt-p-994-ex1",
    "Could you proofread the presentation for me?": "pt-p-994-ex2",
    "I didn't catch your name.": "pt-b-1093-ex1",
    "I didn't catch the last part.": "pt-b-1093-ex2",
    "Could we see the menu?": "pt-t-1040-ex1",
    "Could we see the wine list?": "pt-t-1040-ex2",
    "I've proofread the report and fixed a few typos.": "pt-p-995-ex1",
    "I've proofread the contract and fixed a few typos.": "pt-p-995-ex2",
    "Sorry, I'm still learning English.": "pt-b-1094-ex1",
    "Sorry, I'm still learning the grammar.": "pt-b-1094-ex2",
    "Could we have a few minutes?": "pt-t-1041-ex1",
    "Could we have five minutes?": "pt-t-1041-ex2",
    "Could you translate the invoice for the project manager?": "pt-p-996-ex1",
    "Could you translate the agenda for the designer?": "pt-p-996-ex2",
    "My English is not very good.": "pt-b-1095-ex1",
    "My English is not perfect.": "pt-b-1095-ex2",
    "What is the steak like?": "pt-t-1042-ex1",
    "What is this soup like?": "pt-t-1042-ex2",
    "I've translated the key points of the budget sheet into English.": "pt-p-997-ex1",
    "I've translated the key points of the presentation into English.": "pt-p-997-ex2",
    "What is this dish in your language?": "pt-b-1096-ex1",
    "What is this word in your language?": "pt-b-1096-ex2",
    "I'll have the pasta without cheese.": "pt-t-1043-ex1",
    "I'll have the salad without onions.": "pt-t-1043-ex2",
    "Could you summarize the report in three lines?": "pt-p-998-ex1",
    "Could you summarize the contract in three lines?": "pt-p-998-ex2",
    "I can't eat spicy food at all.": "pt-b-1099-ex1",
    "I can't eat nuts.": "pt-b-1099-ex2",
    "Could we have a plate of fries to share?": "pt-t-1044-ex1",
    "Could we have the salad to share?": "pt-t-1044-ex2",
    "I'll summarize the invoice in three lines for you.": "pt-p-999-ex1",
    "I'll summarize the agenda in three lines for you.": "pt-p-999-ex2",
    "I'm allergic to peanuts and milk.": "pt-b-1100-ex1",
    "I'm allergic to milk.": "pt-b-1100-ex2",
    "Could I have the sauce separate?": "pt-t-1045-ex1",
    "Could I have the dressing separate?": "pt-t-1045-ex2",
    "Could you check if the budget sheet has been approved?": "pt-p-1000-ex1",
    "Could you check if the presentation has been approved?": "pt-p-1000-ex2",
    "Could I get this without onions?": "pt-b-1101-ex1",
    "Could I get this without cheese?": "pt-b-1101-ex2",
    "Do you have fresh fish today?": "pt-t-1046-ex1",
    "Do you have a vegan option today?": "pt-t-1046-ex2",
    "I'm writing to ask about the invoice from last week.": "pt-p-1001-ex1",
    "I'm writing to follow up about the delivery.": "pt-p-1001-ex2",
    "What do you recommend here for dinner?": "pt-b-1102-ex1",
    "What do you recommend for a quick lunch?": "pt-b-1102-ex2",
    "Can we get another spoon?": "pt-t-1047-ex1",
    "Can we get another plate?": "pt-t-1047-ex2",
    "Thank you for sending the file so fast.": "pt-p-1002-ex1",
    "Thank you for answering my email so fast.": "pt-p-1002-ex2",
    "Is this fish fresh?": "pt-b-1104-ex1",
    "Is this juice fresh?": "pt-b-1104-ex2",
    "Excuse me, my soup is cold.": "pt-t-1048-ex1",
    "Excuse me, the rice is cold.": "pt-t-1048-ex2",
    "Please find the report attached to this email.": "pt-p-1003-ex1",
    "Please find the updated schedule attached to this email.": "pt-p-1003-ex2",
    "Could we get the bill, please?": "pt-b-1105-ex1",
    "Could we get the bill together?": "pt-b-1105-ex2",
    "Could I have this to go?": "pt-t-1049-ex1",
    "Could I have this warm?": "pt-t-1049-ex2",
    "Kindly let me know if you have any questions.": "pt-p-1004-ex1",
    "Kindly let me know if this works for you.": "pt-p-1004-ex2",
    "Can I pay by card at this counter?": "pt-b-1106-ex1",
    "Can I pay in cash at this counter?": "pt-b-1106-ex2",
    "Could we split the bill?": "pt-t-1052-ex1",
    "Could we split the cost?": "pt-t-1052-ex2",
    "We're looking forward to hearing from you.": "pt-p-1005-ex1",
    "We're looking forward to our next meeting.": "pt-p-1005-ex2",
    "Do you take cards here?": "pt-b-1107-ex1",
    "Do you take cash here?": "pt-b-1107-ex2",
    "You can keep the change.": "pt-t-1053-ex1",
    "You can keep the receipt.": "pt-t-1053-ex2",
    "Could you please confirm by Friday?": "pt-p-1006-ex1",
    "Could you please send the draft by noon?": "pt-p-1006-ex2",
    "Keep the change, please.": "pt-b-1108-ex1",
    "Keep the receipt, please.": "pt-b-1108-ex2",
    "Is the service charge included?": "pt-t-1055-ex1",
    "Is the tax included?": "pt-t-1055-ex2",
    "Would you be able to join the call for us?": "pt-p-1007-ex1",
    "Would you be able to review this today for us?": "pt-p-1007-ex2",
    "Is there a smaller one?": "pt-b-1109-ex1",
    "Is there a cheaper one?": "pt-b-1109-ex2",
    "Are you open on Sunday?": "pt-t-1056-ex1",
    "Are you open for lunch?": "pt-t-1056-ex2",
    "I would appreciate it if you could reply soon.": "pt-p-1008-ex1",
    "I would appreciate it if you could check the numbers.": "pt-p-1008-ex2",
    "Do you have it in a larger size?": "pt-b-1110-ex1",
    "Do you have it in blue?": "pt-b-1110-ex2",
    "Can we book a table for eight?": "pt-t-1057-ex1",
    "Can we book a table for tonight?": "pt-t-1057-ex2",
    "Would it be okay to move the meeting?": "pt-p-1009-ex1",
    "Would it be okay to start a little later?": "pt-p-1009-ex2",
    "Can I try this on, please?": "pt-b-1111-ex1",
    "Can I try the jacket on, please?": "pt-b-1111-ex2",
    "Do you take walk-ins?": "pt-t-1058-ex1",
    "Do you take reservations?": "pt-t-1058-ex2",
    "Is it possible to finish by tomorrow?": "pt-p-1010-ex1",
    "Is it possible to confirm by the tenth?": "pt-p-1010-ex2",
    "How does this jacket fit?": "pt-b-1112-ex1",
    "How does that dress fit?": "pt-b-1112-ex2",
    "I have an allergy to shellfish.": "pt-t-1059-ex1",
    "I have an allergy to eggs.": "pt-t-1059-ex2",
    "Could we schedule a short call for Tuesday?": "pt-p-1011-ex1",
    "Could we schedule a review for next week?": "pt-p-1011-ex2",
    "This is too big for me.": "pt-b-1113-ex1",
    "This is too expensive for me.": "pt-b-1113-ex2",
    "Does this dish have pork?": "pt-t-1060-ex1",
    "Does this dish have nuts?": "pt-t-1060-ex2",
    "Is three o'clock still okay for you?": "pt-p-1012-ex1",
    "Is Thursday morning still okay for you?": "pt-p-1012-ex2",
    "Where is the fitting room in here?": "pt-b-1115-ex1",
    "Where is the exit in here?": "pt-b-1115-ex2",
    "Is this dish served cold?": "pt-t-1061-ex1",
    "Is this dish served with rice?": "pt-t-1061-ex2",
    "Would Monday afternoon suit you?": "pt-p-1013-ex1",
    "Would ten a.m. suit you?": "pt-p-1013-ex2",
    "Is it very far from here?": "pt-b-1116-ex1",
    "Is it close from here?": "pt-b-1116-ex2",
    "How spicy is the curry?": "pt-t-1062-ex1",
    "How spicy is this soup?": "pt-t-1062-ex2",
    "Let me know what time works best for you.": "pt-p-1014-ex1",
    "Let me know what day works best for you.": "pt-p-1014-ex2",
    "Could you tell me how to get to the station?": "pt-b-1117-ex1",
    "Could you tell me how to get to the old town?": "pt-b-1117-ex2",
    "That was delicious.": "pt-t-1064-ex1",
    "That was a lovely meal.": "pt-t-1064-ex2",
    "I'm afraid I can't make the morning meeting.": "pt-p-1015-ex1",
    "I'm afraid I can't make Tuesday.": "pt-p-1015-ex2",
    "Is there a bus I can take?": "pt-b-1118-ex1",
    "Is there a train I can take?": "pt-b-1118-ex2",
    "Could you bring the bill when you can?": "pt-t-1065-ex1",
    "Could you bring the bill now?": "pt-t-1065-ex2",
    "Could we move it to later in the day?": "pt-p-1016-ex1",
    "Could we move it to Friday?": "pt-p-1016-ex2",
    "How long is the bus ride?": "pt-b-1119-ex1",
    "How long is the taxi ride?": "pt-b-1119-ex2",
    "How far to the old town on foot?": "pt-t-1066-ex1",
    "How far to the beach on foot?": "pt-t-1066-ex2",
    "I'll send you the details shortly.": "pt-p-1017-ex1",
    "I'll send you a calendar invite shortly.": "pt-p-1017-ex2",
    "Can you call me a taxi?": "pt-b-1120-ex1",
    "Can you call me a doctor?": "pt-b-1120-ex2",
    "Can you show me on the map?": "pt-t-1067-ex1",
    "Can you show me on your phone?": "pt-t-1067-ex2",
    "Please confirm that you received it.": "pt-p-1018-ex1",
    "Please confirm that you can attend.": "pt-p-1018-ex2",
    "Please stop here, please.": "pt-b-1121-ex1",
    "Please stop at the corner, please.": "pt-b-1121-ex2",
    "Is the station within walking distance?": "pt-t-1068-ex1",
    "Is the museum within walking distance?": "pt-t-1068-ex2",
    "Could you keep me posted?": "pt-p-1019-ex1",
    "Could you keep me in the loop?": "pt-p-1019-ex2",
    "Can you drop me off at the hotel?": "pt-b-1122-ex1",
    "Can you drop me off at the gate?": "pt-b-1122-ex2",
    "Which way is it to the river?": "pt-t-1069-ex1",
    "Which way is it to the market?": "pt-t-1069-ex2",
    "I'll keep you updated.": "pt-p-1020-ex1",
    "I'll keep you informed of any changes.": "pt-p-1020-ex2",
    "What's the quickest way to get to the airport?": "pt-b-1123-ex1",
    "What's the quickest way to see the city?": "pt-b-1123-ex2",
    "Turn left at the bank.": "pt-t-1070-ex1",
    "Turn right at the lights.": "pt-t-1070-ex2",
    "This is just a quick note to confirm the time.": "pt-p-1021-ex1",
    "This is just a quick note to say thank you.": "pt-p-1021-ex2",
    "How far is the beach by bus from town?": "pt-b-1124-ex1",
    "How far is the station by taxi?": "pt-b-1124-ex2",
    "Go straight for two blocks and turn right.": "pt-t-1071-ex1",
    "Go straight past the park.": "pt-t-1071-ex2",
    "I just wanted to check in.": "pt-p-1022-ex1",
    "I just wanted to follow up.": "pt-p-1022-ex2",
    "Is the museum open on Monday?": "pt-b-1125-ex1",
    "Is the market open on Sunday?": "pt-b-1125-ex2",
    "It's next to the bakery.": "pt-t-1072-ex1",
    "It's across from the station.": "pt-t-1072-ex2",
    "Following up on my last email.": "pt-p-1023-ex1",
    "Following up on our call.": "pt-p-1023-ex2",
    "How much for two tickets in total?": "pt-b-1127-ex1",
    "How much for a day pass in total?": "pt-b-1127-ex2",
    "Can I buy a ticket here?": "pt-t-1073-ex1",
    "Can I collect a ticket here?": "pt-t-1073-ex2",
    "As we discussed, the deadline is Friday.": "pt-p-1024-ex1",
    "As we discussed, we start on Monday.": "pt-p-1024-ex2",
    "Can we get a room for two?": "pt-b-1128-ex1",
    "Can we get a ticket for two?": "pt-b-1128-ex2",
    "I'd like a return ticket.": "pt-t-1074-ex1",
    "I'd like a one-way ticket.": "pt-t-1074-ex2",
    "Further to our meeting, please see the notes.": "pt-p-1025-ex1",
    "Further to your email, here is the plan.": "pt-p-1025-ex2",
    "What time is breakfast today?": "pt-b-1129-ex1",
    "What time is checkout today?": "pt-b-1129-ex2",
    "Which train goes to the airport?": "pt-t-1075-ex1",
    "Which bus goes to downtown?": "pt-t-1075-ex2",
    "I have attached the contract here.": "pt-p-1026-ex1",
    "I have attached the agenda here.": "pt-p-1026-ex2",
    "Excuse me, where can I charge my phone?": "pt-b-1130-ex1",
    "Where can I leave my bags?": "pt-b-1130-ex2",
    "Does it stop at the museum?": "pt-t-1076-ex1",
    "Does it stop at the harbor?": "pt-t-1076-ex2",
    "I've attached the budget for your review.": "pt-p-1027-ex1",
    "I've attached the draft for your review.": "pt-p-1027-ex2",
    "How do I use this shower?": "pt-b-1131-ex1",
    "How do I use the coffee machine?": "pt-b-1131-ex2",
    "How much is a day pass?": "pt-t-1077-ex1",
    "How much is a three-day pass?": "pt-t-1077-ex2",
    "Could you take a look at the draft when you have a moment?": "pt-p-1028-ex1",
    "Could you take a look at this sheet when you have a moment?": "pt-p-1028-ex2",
    "It doesn't work.": "pt-b-1132-ex1",
    "It doesn't open.": "pt-b-1132-ex2",
    "Where do I validate the ticket?": "pt-t-1078-ex1",
    "Where do I show the ticket?": "pt-t-1078-ex2",
    "I have a question about the invoice.": "pt-p-1029-ex1",
    "I have a question about the schedule.": "pt-p-1029-ex2",
    "Could you help me fix this?": "pt-b-1133-ex1",
    "Could you help me fix the lock?": "pt-b-1133-ex2",
    "Can I bring my suitcase on board?": "pt-t-1079-ex1",
    "Can I bring a bike on board?": "pt-t-1079-ex2",
    "Could you please clarify this point?": "pt-p-1030-ex1",
    "Could you please clarify the last line?": "pt-p-1030-ex2",
    "There is a problem with the key.": "pt-b-1134-ex1",
    "There is a problem with the hot water.": "pt-b-1134-ex2",
    "Is there a restroom on the train?": "pt-t-1080-ex1",
    "Is there a food cart on the train?": "pt-t-1080-ex2",
    "Just to double-check, the meeting is at three.": "pt-p-1031-ex1",
    "Just to double-check, we agreed on Friday.": "pt-p-1031-ex2",
    "Can I change this shirt?": "pt-b-1135-ex1",
    "Can I change my room?": "pt-b-1135-ex2",
    "What platform does the airport train leave from?": "pt-t-1081-ex1",
    "What platform does the city train leave from?": "pt-t-1081-ex2",
    "If I understood you correctly, we need two copies.": "pt-p-1032-ex1",
    "If I understood you correctly, the price includes tax.": "pt-p-1032-ex2",
    "Could I have another room instead?": "pt-b-1136-ex1",
    "Could I have a different size instead?": "pt-b-1136-ex2",
    "Is it cheaper to buy a round trip?": "pt-t-1083-ex1",
    "Is it cheaper to buy a group ticket?": "pt-t-1083-ex2",
    "Apologies for the delay in replying.": "pt-p-1033-ex1",
    "Apologies for the delay in getting back to you.": "pt-p-1033-ex2",
    "My wallet is missing.": "pt-b-1137-ex1",
    "My towel is missing.": "pt-b-1137-ex2",
    "Can I get a refund on this ticket?": "pt-t-1084-ex1",
    "Can I get a refund on the tour?": "pt-t-1084-ex2",
    "Apologies for the confusion.": "pt-p-1034-ex1",
    "Apologies for the late reply again.": "pt-p-1034-ex2",
    "I left my bag in the room.": "pt-b-1138-ex1",
    "I left my glasses in the room.": "pt-b-1138-ex2",
    "What time is the last bus back?": "pt-t-1085-ex1",
    "What time is the last train back?": "pt-t-1085-ex2",
    "Many thanks for your patience.": "pt-p-1035-ex1",
    "Many thanks for your understanding.": "pt-p-1035-ex2",
    "Has anyone found a blue bag?": "pt-b-1139-ex1",
    "Has anyone found a phone?": "pt-b-1139-ex2",
    "What is a good souvenir to buy here?": "pt-t-1087-ex1",
    "What is a good gift to buy here?": "pt-t-1087-ex2",
    "I truly appreciate your help.": "pt-p-1036-ex1",
    "I truly appreciate your quick reply.": "pt-p-1036-ex2",
    "Could you check the desk for me?": "pt-b-1140-ex1",
    "Could you check the car for me?": "pt-b-1140-ex2",
    "How much does this scarf cost?": "pt-t-1088-ex1",
    "How much does a ticket cost?": "pt-t-1088-ex2",
    "That's very kind of you.": "pt-p-1037-ex1",
    "That's very kind of your team.": "pt-p-1037-ex2",
    "Where do I check in?": "pt-b-1141-ex1",
    "Where do I wait?": "pt-b-1141-ex2",
    "Is this price fixed?": "pt-t-1089-ex1",
    "Is this price final?": "pt-t-1089-ex2",
    "Could I ask you to forward the email?": "pt-p-1038-ex1",
    "Could I ask you to add me to the list?": "pt-p-1038-ex2",
    "What do I need to show?": "pt-b-1142-ex1",
    "What do I need to bring?": "pt-b-1142-ex2",
    "Can you do a better price?": "pt-t-1090-ex1",
    "Can you do a better deal?": "pt-t-1090-ex2",
    "Would you mind sharing the file for me?": "pt-p-1039-ex1",
    "Would you mind checking again for me?": "pt-p-1039-ex2",
    "Do I need a reservation for that?": "pt-b-1143-ex1",
    "Do I need an ID for that?": "pt-b-1143-ex2",
    "I'll take two of these, please.": "pt-t-1091-ex1",
    "I'll take three.": "pt-t-1091-ex2",
    "Is there any chance you could send it today?": "pt-p-1040-ex1",
    "Is there any chance you could help with this?": "pt-p-1040-ex2",
    "Is breakfast included in the price for two?": "pt-b-1144-ex1",
    "Is the tour included in the price?": "pt-b-1144-ex2",
    "Do you have this size in stock?": "pt-t-1092-ex1",
    "Do you have the blue one in stock?": "pt-t-1092-ex2",
    "I was just wondering if you could help me with a small task.": "pt-p-1041-ex1",
    "I was just wondering if you could look this over.": "pt-p-1041-ex2",
    "What's the Wi-Fi code?": "pt-b-1145-ex1",
    "What's the door code?": "pt-b-1145-ex2",
    "Can you order it for tomorrow?": "pt-t-1093-ex1",
    "Can you order it for next week?": "pt-t-1093-ex2",
    "Let me check and get back to you shortly.": "pt-p-1042-ex1",
    "Let me check and confirm.": "pt-p-1042-ex2",
    "Can I leave my bag here?": "pt-b-1146-ex1",
    "Can I leave my car here?": "pt-b-1146-ex2",
    "Can you ship to Korea for me?": "pt-t-1095-ex1",
    "Can you ship abroad for me?": "pt-t-1095-ex2",
    "I will look into it myself.": "pt-p-1043-ex1",
    "I will look into the issue this morning.": "pt-p-1043-ex2",
    "I'll be back here in an hour.": "pt-b-1147-ex1",
    "I'll be back here tomorrow.": "pt-b-1147-ex2",
    "Is there any tax discount?": "pt-t-1096-ex1",
    "Is there any tourist discount?": "pt-t-1096-ex2",
    "I'll take care of it today.": "pt-p-1044-ex1",
    "I'll take care of the booking.": "pt-p-1044-ex2",
    "Is this the right platform?": "pt-b-1148-ex1",
    "Is this the right bus?": "pt-b-1148-ex2",
    "How long is the city tour?": "pt-t-1098-ex1",
    "How long is the museum tour?": "pt-t-1098-ex2",
    "Please go ahead and send it.": "pt-p-1045-ex1",
    "Please go ahead with the plan.": "pt-p-1045-ex2",
    "Does this bus go to the center?": "pt-b-1149-ex1",
    "Does this train go to the airport?": "pt-b-1149-ex2",
    "What time does the next tour start?": "pt-t-1099-ex1",
    "What time does the next boat trip start?": "pt-t-1099-ex2",
    "That sounds quite fine.": "pt-p-1046-ex1",
    "That sounds quite reasonable.": "pt-p-1046-ex2",
    "How many stops to the museum?": "pt-b-1150-ex1",
    "How many stops to your stop?": "pt-b-1150-ex2",
    "Does the tour include lunch?": "pt-t-1100-ex1",
    "Does the tour include tickets?": "pt-t-1100-ex2",
    "I fully agree with your point.": "pt-p-1047-ex1",
    "I fully agree with the new dates.": "pt-p-1047-ex2",
    "Could you please tell me when we get there?": "pt-b-1151-ex1",
    "Could you please tell me when my stop is next?": "pt-b-1151-ex2",
    "Is there a guide in English?": "pt-t-1101-ex1",
    "Is there an audio tour in English?": "pt-t-1101-ex2",
    "I understand your point, but the cost is high.": "pt-p-1048-ex1",
    "I understand your point, but we have little time.": "pt-p-1048-ex2",
    "I think I missed my stop.": "pt-b-1152-ex1",
    "I think I lost the ticket.": "pt-b-1152-ex2",
    "Should I book the tour online?": "pt-t-1103-ex1",
    "Should I book the tour in advance?": "pt-t-1103-ex2",
    "If possible, could we keep it short?": "pt-p-1049-ex1",
    "If possible, could we avoid Friday?": "pt-p-1049-ex2",
    "What should I do?": "pt-b-1153-ex1",
    "What should I wear?": "pt-b-1153-ex2",
    "Is the castle open to visitors?": "pt-t-1104-ex1",
    "Is the church open to visitors?": "pt-t-1104-ex2",
    "I would suggest waiting one more day.": "pt-p-1050-ex1",
    "I would suggest asking the client.": "pt-p-1050-ex2",
    "Is it better to walk?": "pt-b-1154-ex1",
    "Is it better to take a taxi?": "pt-b-1154-ex2",
    "How much is admission to the palace?": "pt-t-1105-ex1",
    "How much is admission to the gallery?": "pt-t-1105-ex2",
    "Perhaps we could try a different way.": "pt-p-1051-ex1",
    "Perhaps we could share the work.": "pt-p-1051-ex2",
    "Where is a good place to eat?": "pt-b-1155-ex1",
    "Where is a good place to take photos?": "pt-b-1155-ex2",
    "Is photography allowed inside?": "pt-t-1106-ex1",
    "Is photography allowed in the hall?": "pt-t-1106-ex2",
    "What do you think about this idea?": "pt-p-1052-ex1",
    "What do you think about the new price?": "pt-p-1052-ex2",
    "What do people usually eat here?": "pt-b-1156-ex1",
    "What do people usually do in winter?": "pt-b-1156-ex2",
    "Can I take a picture of this statue?": "pt-t-1107-ex1",
    "Can I take a picture of the view?": "pt-t-1107-ex2",
    "How does that sound to you?": "pt-p-1053-ex1",
    "How does that sound for your team?": "pt-p-1053-ex2",
    "Is it okay to take pictures here?": "pt-b-1157-ex1",
    "Is it okay to smoke here?": "pt-b-1157-ex2",
    "Would you mind taking our photo?": "pt-t-1108-ex1",
    "Would you mind taking a picture?": "pt-t-1108-ex2",
    "Does that give you enough time?": "pt-p-1054-ex1",
    "Does that give you what you need?": "pt-p-1054-ex2",
    "Are dogs allowed here?": "pt-b-1158-ex1",
    "Are bikes allowed here?": "pt-b-1158-ex2",
    "Where is the best viewpoint?": "pt-t-1109-ex1",
    "Where is the best place for photos?": "pt-t-1109-ex2",
    "I'm not sure about the date.": "pt-p-1055-ex1",
    "I'm not sure about that part.": "pt-p-1055-ex2",
    "I'd like to practice English with a local.": "pt-b-1159-ex1",
    "I'd like to practice English with a teacher.": "pt-b-1159-ex2",
    "How long does it take to walk around the lake?": "pt-t-1110-ex1",
    "How long does it take to walk up the hill?": "pt-t-1110-ex2",
    "Could you tell me a little more about the plan?": "pt-p-1056-ex1",
    "Could you tell me a little more about the timeline?": "pt-p-1056-ex2",
    "Can I stay for one more night?": "pt-b-1160-ex1",
    "Can I wait for ten minutes?": "pt-b-1160-ex2",
    "Is the path steep?": "pt-t-1111-ex1",
    "Is the path muddy?": "pt-t-1111-ex2",
    "Would you mind explaining this step?": "pt-p-1057-ex1",
    "Would you mind explaining the change?": "pt-p-1057-ex2",
    "Could you take a photo of us here?": "pt-b-1161-ex1",
    "Could you take a message?": "pt-b-1161-ex2",
    "Do I need hiking boots for the trail?": "pt-t-1112-ex1",
    "Do I need a raincoat for the trail?": "pt-t-1112-ex2",
    "Can I take a moment of your time?": "pt-p-1058-ex1",
    "Can I take a moment of everyone's time?": "pt-p-1058-ex2",
    "Let me know if you need help.": "pt-b-1163-ex1",
    "Let me know what time you come.": "pt-b-1163-ex2",
    "What is the weather like at the top?": "pt-t-1113-ex1",
    "What is the weather like tomorrow?": "pt-t-1113-ex2",
    "May I add one point?": "pt-p-1059-ex1",
    "May I add a quick note?": "pt-p-1059-ex2",
    "I'll let you know by tonight.": "pt-b-1164-ex1",
    "I'll let you know when I decide.": "pt-b-1164-ex2",
    "Is it supposed to rain later?": "pt-t-1114-ex1",
    "Is it supposed to get windy later?": "pt-t-1114-ex2",
    "A big thank you to all for joining.": "pt-p-1060-ex1",
    "A big thank you to all for your time today.": "pt-p-1060-ex2",
    "It's so cold today, isn't it?": "pt-b-1165-ex1",
    "It's so busy today, isn't it?": "pt-b-1165-ex2",
    "Should we go today?": "pt-t-1115-ex1",
    "Should we go tomorrow morning?": "pt-t-1115-ex2",
    "Let's start with the first item.": "pt-p-1061-ex1",
    "Let's start with a quick update.": "pt-p-1061-ex2",
    "I hope it stops raining.": "pt-b-1166-ex1",
    "I hope you feel better soon.": "pt-b-1166-ex2",
    "Can we hire a local guide?": "pt-t-1116-ex1",
    "Can we hire a car with driver?": "pt-t-1116-ex2",
    "Next on the agenda is the budget.": "pt-p-1062-ex1",
    "Next on the agenda is the launch plan.": "pt-p-1062-ex2",
    "I wish I could stay longer.": "pt-b-1167-ex1",
    "I wish I could speak French.": "pt-b-1167-ex2",
    "Where is a good place to rent a bike?": "pt-t-1117-ex1",
    "Where is a good place to rent a car?": "pt-t-1117-ex2",
    "Could we come back to that point later?": "pt-p-1063-ex1",
    "Could we come back to this question later?": "pt-p-1063-ex2",
    "I'm looking forward to the trip.": "pt-b-1168-ex1",
    "I'm looking forward to the weekend.": "pt-b-1168-ex2",
    "Do I need a license to rent it?": "pt-t-1119-ex1",
    "Do I need a deposit to rent it?": "pt-t-1119-ex2",
    "Let's agree on the next steps.": "pt-p-1064-ex1",
    "Let's agree on a date.": "pt-p-1064-ex2",
    "I'm tired of waiting for the bus.": "pt-b-1169-ex1",
    "I'm tired of the rain.": "pt-b-1169-ex2",
    "Where is the metro station?": "pt-t-1120-ex1",
    "Where is the bus station?": "pt-t-1120-ex2",
    "Who will take care of the slides?": "pt-p-1065-ex1",
    "Who will take care of the client email?": "pt-p-1065-ex2",
    "I'm good at cooking Korean food.": "pt-b-1170-ex1",
    "I'm good at taking photos.": "pt-b-1170-ex2",
    "Is there a shuttle from the hotel?": "pt-t-1121-ex1",
    "Is there a direct bus from the hotel?": "pt-t-1121-ex2",
    "I can handle that part.": "pt-p-1066-ex1",
    "I can handle the follow-up.": "pt-p-1066-ex2",
    "I'm bad at remembering names.": "pt-b-1171-ex1",
    "I'm bad at drawing.": "pt-b-1171-ex2",
    "How much is a taxi to the airport?": "pt-t-1122-ex1",
    "How much is a taxi to the port?": "pt-t-1122-ex2",
    "Do you need anything from me?": "pt-p-1067-ex1",
    "Do you need help with that?": "pt-p-1067-ex2",
    "I'm not very good with directions.": "pt-b-1172-ex1",
    "I'm not very good with computers.": "pt-b-1172-ex2",
    "Could you wait here?": "pt-t-1124-ex1",
    "Could you stop here?": "pt-t-1124-ex2",
    "I have sent you the file.": "pt-p-1068-ex1",
    "I have sent you the invitation.": "pt-p-1068-ex2",
    "I'm hungry for something sweet.": "pt-b-1173-ex1",
    "I'm hungry for pizza.": "pt-b-1173-ex2",
    "How long will the ride take?": "pt-t-1125-ex1",
    "How long will the trip take?": "pt-t-1125-ex2",
    "You should have received the email.": "pt-p-1069-ex1",
    "You should have received the link.": "pt-p-1069-ex2",
    "I'm full from lunch.": "pt-b-1174-ex1",
    "I'm full from all that rice.": "pt-b-1174-ex2",
    "Is there a rest stop on the way?": "pt-t-1126-ex1",
    "Is there a viewpoint on the way?": "pt-t-1126-ex2",
    "It seems that the file didn't open.": "pt-p-1070-ex1",
    "It seems that the dates changed.": "pt-p-1070-ex2",
    "My head hurts.": "pt-b-1175-ex1",
    "My back hurts.": "pt-b-1175-ex2",
    "Where can I exchange money?": "pt-t-1127-ex1",
    "Where can I exchange dollars?": "pt-t-1127-ex2",
    "I think there may be a small mistake.": "pt-p-1071-ex1",
    "I think there may be a mix-up.": "pt-p-1071-ex2",
    "I have a bad headache.": "pt-b-1176-ex1",
    "I have a bad cold.": "pt-b-1176-ex2",
    "What is the exchange rate?": "pt-t-1128-ex1",
    "What is today's rate?": "pt-t-1128-ex2",
    "Could you check the numbers again?": "pt-p-1072-ex1",
    "Could you check the attachment again?": "pt-p-1072-ex2",
    "I think I'm getting sick.": "pt-b-1177-ex1",
    "I think I'm too tired.": "pt-b-1177-ex2",
    "Is there a fee for using the card?": "pt-t-1129-ex1",
    "Is there an extra charge for using the card?": "pt-t-1129-ex2",
    "In case you missed it, the meeting is at two.": "pt-p-1073-ex1",
    "In case you missed it, the form is due today.": "pt-p-1073-ex2",
    "I must see a doctor today.": "pt-b-1178-ex1",
    "I must see a dentist today.": "pt-b-1178-ex2",
    "Can I withdraw cash from this machine?": "pt-t-1130-ex1",
    "Can I withdraw dollars from this machine?": "pt-t-1130-ex2",
    "As a reminder, the deadline is Friday.": "pt-p-1074-ex1",
    "As a reminder, please bring ID.": "pt-p-1074-ex2",
    "Should I take this medicine?": "pt-b-1179-ex1",
    "Should I take a rest?": "pt-b-1179-ex2",
    "Does this machine accept foreign cards?": "pt-t-1132-ex1",
    "Does this machine take foreign cards?": "pt-t-1132-ex2",
    "Kindly note that the office closes at five.": "pt-p-1075-ex1",
    "Kindly note that payment is due today.": "pt-p-1075-ex2",
    "It hurts when I walk far.": "pt-b-1180-ex1",
    "It hurts when I bend down.": "pt-b-1180-ex2",
    "I need to find a pharmacist quickly.": "pt-t-1133-ex1",
    "I need to find a doctor quickly.": "pt-t-1133-ex2",
    "Please be informed that the time has changed.": "pt-p-1076-ex1",
    "Please be informed that the system is down.": "pt-p-1076-ex2",
    "How long have you had this cough?": "pt-b-1181-ex1",
    "How long have you had the fever?": "pt-b-1181-ex2",
    "Is there a pharmacy open now on this street?": "pt-t-1134-ex1",
    "Is there a clinic open now?": "pt-t-1134-ex2",
    "We are sorry to inform you that we must cancel.": "pt-p-1077-ex1",
    "We are sorry to inform you that the item is delayed.": "pt-p-1077-ex2",
    "You should see a doctor.": "pt-b-1182-ex1",
    "You should see a dentist.": "pt-b-1182-ex2",
    "Do you have painkillers without a prescription?": "pt-t-1135-ex1",
    "Do you have cough syrup without a prescription?": "pt-t-1135-ex2",
    "Thank you for letting me know about the change.": "pt-p-1078-ex1",
    "Thank you for letting me know about the delay.": "pt-p-1078-ex2",
    "Get well soon, Grandma!": "pt-b-1183-ex1",
    "Get well quickly!": "pt-b-1183-ex2",
    "How many times a day do I take it?": "pt-t-1136-ex1",
    "How many times a day do I use it?": "pt-t-1136-ex2",
    "I hope that's okay with you.": "pt-p-1079-ex1",
    "I hope that's okay with everyone.": "pt-p-1079-ex2",
    "It's late already.": "pt-b-1184-ex1",
    "It's past ten already.": "pt-b-1184-ex2",
    "Should I take it before meals?": "pt-t-1137-ex1",
    "Should I take it at night?": "pt-t-1137-ex2",
    "That works perfectly for me.": "pt-p-1080-ex1",
    "That works for our team.": "pt-p-1080-ex2",
    "I'm running late again.": "pt-b-1185-ex1",
    "I'm running ten minutes behind.": "pt-b-1185-ex2",
    "I need help, please.": "pt-t-1138-ex1",
    "I need help, quickly.": "pt-t-1138-ex2",
    "I'm happy to help.": "pt-p-1081-ex1",
    "I'm happy to take a look.": "pt-p-1081-ex2",
    "It's time to go home.": "pt-b-1186-ex1",
    "It's time to eat.": "pt-b-1186-ex2",
    "Could you call an ambulance?": "pt-t-1139-ex1",
    "Could you call the police?": "pt-t-1139-ex2",
    "Please feel welcome to ask questions.": "pt-p-1082-ex1",
    "Please feel welcome to call me.": "pt-p-1082-ex2",
    "It's almost time for bed.": "pt-b-1187-ex1",
    "It's almost time for dinner.": "pt-b-1187-ex2",
    "I need to report a theft.": "pt-t-1142-ex1",
    "I need to report a lost passport.": "pt-t-1142-ex2",
    "Never hesitate to reach out.": "pt-p-1083-ex1",
    "Never hesitate to share it.": "pt-p-1083-ex2",
    "I have to go back soon.": "pt-b-1188-ex1",
    "I have to finish this soon.": "pt-b-1188-ex2",
    "Is there a number I can contact?": "pt-t-1143-ex1",
    "Is there an embassy I can contact?": "pt-t-1143-ex2",
    "Very much looking forward to working with you.": "pt-p-1084-ex1",
    "Very much looking forward to your reply.": "pt-p-1084-ex2",
    "I don't have time to cook tonight.": "pt-b-1189-ex1",
    "I don't have time to stop.": "pt-b-1189-ex2",
    "Can I leave a message for my family?": "pt-t-1144-ex1",
    "Can I leave a note for my family?": "pt-t-1144-ex2",
    "Best wishes for the new project.": "pt-p-1085-ex1",
    "Best wishes for the interview.": "pt-p-1085-ex2",
    "Let's meet right at the café.": "pt-b-1190-ex1",
    "Let's meet right at seven.": "pt-b-1190-ex2",
    "Do you have a charger I can use?": "pt-t-1145-ex1",
    "Do you have a phone I can use?": "pt-t-1145-ex2",
    "Please let us know your decision.": "pt-p-1086-ex1",
    "Please let us know your thoughts by Friday.": "pt-p-1086-ex2",
    "Can we meet a bit later?": "pt-b-1191-ex1",
    "Can we meet on Saturday?": "pt-b-1191-ex2",
    "Is there Wi-Fi here in the lobby?": "pt-t-1146-ex1",
    "Is there a charging spot here?": "pt-t-1146-ex2",
    "We would be grateful for your quick reply.": "pt-p-1087-ex1",
    "We would be grateful for any feedback.": "pt-p-1087-ex2",
    "Do you have time tonight?": "pt-b-1192-ex1",
    "Do you have time this afternoon?": "pt-b-1192-ex2",
    "Can I sit and rest here for a while?": "pt-t-1147-ex1",
    "Can I wait for my friend here for a while?": "pt-t-1147-ex2",
    "Thank you for your interest in our service.": "pt-p-1088-ex1",
    "Thank you for your interest in the position.": "pt-p-1088-ex2",
    "I'm available after six if you are.": "pt-b-1193-ex1",
    "I'm available tomorrow morning if you are.": "pt-b-1193-ex2",
    "Is the airport far from the hotel?": "pt-t-1148-ex1",
    "Is the port far from the hotel?": "pt-t-1148-ex2",
    "Could you send us a quote?": "pt-p-1089-ex1",
    "Could you send us the signed copy?": "pt-p-1089-ex2",
    "Sorry, I'm busy today.": "pt-b-1194-ex1",
    "Sorry, I'm busy until five.": "pt-b-1194-ex2",
    "What should I not do here?": "pt-t-1149-ex1",
    "What should I not wear here?": "pt-t-1149-ex2",
    "We are pleased to confirm your booking.": "pt-p-1090-ex1",
    "We are pleased to confirm the new date.": "pt-p-1090-ex2",
    "Maybe another day.": "pt-b-1195-ex1",
    "Maybe another week.": "pt-b-1195-ex2",
    "Is it polite to tip here?": "pt-t-1150-ex1",
    "Is it polite to take off my shoes here?": "pt-t-1150-ex2",
    "We would like to place an order.": "pt-p-1091-ex1",
    "We would like to request a meeting.": "pt-p-1091-ex2",
    "I'd say that sounds good.": "pt-b-1196-ex1",
    "I'd say that sounds great.": "pt-b-1196-ex2",
    "Do people usually tip here?": "pt-t-1151-ex1",
    "Do people usually bargain here?": "pt-t-1151-ex2",
    "Could you update us on the order?": "pt-p-1092-ex1",
    "Could you update us on the delivery date?": "pt-p-1092-ex2",
    "Got it, thanks for telling me.": "pt-b-1197-ex1",
    "Got it, thanks for the help.": "pt-b-1197-ex2",
    "How do locals greet each other?": "pt-t-1152-ex1",
    "How do locals order coffee?": "pt-t-1152-ex2",
    "Please advise us of any change.": "pt-p-1093-ex1",
    "Please advise us of the new price.": "pt-p-1093-ex2",
    "No problem at all, seriously.": "pt-b-1198-ex1",
    "No problem, mate.": "pt-b-1198-ex2",
    "Is this museum worth visiting?": "pt-t-1153-ex1",
    "Is this temple worth visiting?": "pt-t-1153-ex2",
    "We apologize for the inconvenience.": "pt-p-1094-ex1",
    "We apologize for the error.": "pt-p-1094-ex2",
    "You're welcome anytime.": "pt-b-1199-ex1",
    "You're welcome, really.": "pt-b-1199-ex2",
    "What is the best day to visit?": "pt-t-1154-ex1",
    "What is the best day to go to the market?": "pt-t-1154-ex2",
    "We will do our best to fix it.": "pt-p-1095-ex1",
    "We will do our best to speed up the delivery.": "pt-p-1095-ex2",
    "I forgot my umbrella.": "pt-b-1201-ex1",
    "I forgot the address.": "pt-b-1201-ex2",
    "Is there a festival this week?": "pt-t-1155-ex1",
    "Is there a festival in June?": "pt-t-1155-ex2",
    "Please quote the order number.": "pt-p-1096-ex1",
    "Please quote the reference.": "pt-p-1096-ex2",
    "I remember that place.": "pt-b-1202-ex1",
    "I remember his face.": "pt-b-1202-ex2",
    "Could you tell me where I can find a quiet café?": "pt-t-1156-ex1",
    "Could you tell me where I can find a cash machine?": "pt-t-1156-ex2",
    "As requested, we have sent the invoice.": "pt-p-1097-ex1",
    "As requested, I enclose the form.": "pt-p-1097-ex2",
    "I don't remember the name.": "pt-b-1203-ex1",
    "I don't remember the address.": "pt-b-1203-ex2",
    "Do you know a good local tour?": "pt-t-1157-ex1",
    "Do you know a good restaurant?": "pt-t-1157-ex2",
    "As agreed, we will deliver on Friday.": "pt-p-1098-ex1",
    "As agreed, the total is 200.": "pt-p-1098-ex2",
    "I lost my key.": "pt-b-1204-ex1",
    "I lost the ticket.": "pt-b-1204-ex2",
    "What time does the museum close?": "pt-t-1158-ex1",
    "What time does the market close?": "pt-t-1158-ex2",
    "In response to your query, here is the answer.": "pt-p-1099-ex1",
    "In response to your last message, please see below.": "pt-p-1099-ex2",
    "Did you find your wallet?": "pt-b-1205-ex1",
    "Did you find the shop?": "pt-b-1205-ex2",
    "Is it crowded today?": "pt-t-1159-ex1",
    "Is it worth the wait today?": "pt-t-1159-ex2",
    "With reference to your letter, we agree.": "pt-p-1100-ex1",
    "With reference to the contract, clause four applies.": "pt-p-1100-ex2",
    "I paid ten dollars for it.": "pt-b-1206-ex1",
    "I paid way too much for it.": "pt-b-1206-ex2",
    "How long is the queue usually?": "pt-t-1160-ex1",
    "How long is the wait usually?": "pt-t-1160-ex2",
    "Please also note that the price includes delivery.": "pt-p-1101-ex1",
    "Please also note that returns take seven days.": "pt-p-1101-ex2",
    "It costs five dollars.": "pt-b-1207-ex1",
    "It costs a bit more.": "pt-b-1207-ex2",
    "Is there a skip-the-line ticket?": "pt-t-1161-ex1",
    "Is there a combo ticket?": "pt-t-1161-ex2",
    "Could you let us know if the plan changes?": "pt-p-1102-ex1",
    "Could you let us know if you need more time?": "pt-p-1102-ex2",
    "That's cheap!": "pt-b-1208-ex1",
    "That's a good price.": "pt-b-1208-ex2",
    "Can I use my ticket tomorrow?": "pt-t-1162-ex1",
    "Can I upgrade my ticket?": "pt-t-1162-ex2",
    "We look forward to hearing from you soon.": "pt-p-1103-ex1",
    "We look forward to working together.": "pt-p-1103-ex2",
    "Can you make it cheaper?": "pt-b-1209-ex1",
    "Can you make it any smaller?": "pt-b-1209-ex2",
    "Could you advise me?": "pt-t-1163-ex1",
    "Could you help me?": "pt-t-1163-ex2",
    "If you have any questions, please contact us.": "pt-p-1104-ex1",
    "If you have any questions, please call our office.": "pt-p-1104-ex2",
    "I'll pay for it in cash.": "pt-b-1210-ex1",
    "I'll pay for it by phone.": "pt-b-1210-ex2",
    "What do you suggest for a rainy day?": "pt-t-1164-ex1",
    "What do you suggest for two hours?": "pt-t-1164-ex2",
    "Your order will be ready on Friday.": "pt-p-1105-ex1",
    "Your booking will be ready within an hour.": "pt-p-1105-ex2",
    "Here is your change, sir.": "pt-b-1211-ex1",
    "Here is my card.": "pt-b-1211-ex2",
    "I'm glad I came here.": "pt-t-1165-ex1",
    "I'm glad I booked this tour.": "pt-t-1165-ex2",
    "Please bring this email with you.": "pt-p-1106-ex1",
    "Please bring this email to the counter.": "pt-p-1106-ex2",
    "There you go, enjoy!": "pt-b-1212-ex1",
    "There you are, enjoy!": "pt-b-1212-ex2",
    "Is there a form I need to fill out?": "pt-t-1166-ex1",
    "Is there a customs card I need to fill out?": "pt-t-1166-ex2",
    "Kindly arrive ten minutes early.": "pt-p-1107-ex1",
    "Kindly arrive before three.": "pt-p-1107-ex2",
    "Look at that car!": "pt-b-1213-ex1",
    "Look at the view!": "pt-b-1213-ex2",
    "Where do I collect my baggage?": "pt-t-1167-ex1",
    "Where do I collect my luggage?": "pt-t-1167-ex2",
    "Please sign and return the form.": "pt-p-1108-ex1",
    "Please sign and return both copies.": "pt-p-1108-ex2",
    "What's that building over there?": "pt-b-1214-ex1",
    "What's that sound over there?": "pt-b-1214-ex2",
    "How long is the wait for security?": "pt-t-1168-ex1",
    "How long is the wait for passport control?": "pt-t-1168-ex2",
    "We require a deposit before we can proceed.": "pt-p-1109-ex1",
    "We require your confirmation before we can proceed.": "pt-p-1109-ex2",
    "It looks like a castle.": "pt-b-1215-ex1",
    "It looks like rain.": "pt-b-1215-ex2",
    "Am I allowed to bring this liquid through security?": "pt-t-1170-ex1",
    "Am I allowed to bring these batteries through security?": "pt-t-1170-ex2",
    "Could you confirm the amount for us?": "pt-p-1110-ex1",
    "Could you confirm the address for us?": "pt-p-1110-ex2",
    "It smells good.": "pt-b-1216-ex1",
    "It smells delicious.": "pt-b-1216-ex2",
    "Is this bag too big?": "pt-t-1171-ex1",
    "Is this bag okay as a carry-on?": "pt-t-1171-ex2",
    "I'm phoning about my reservation.": "pt-p-1111-ex1",
    "I'm phoning about an order I placed.": "pt-p-1111-ex2",
    "It tastes really sweet.": "pt-b-1217-ex1",
    "It tastes really salty.": "pt-b-1217-ex2",
    "Where is the gate for boarding?": "pt-t-1172-ex1",
    "Where is the gate for departures?": "pt-t-1172-ex2",
    "I'd like to speak to the manager.": "pt-p-1112-ex1",
    "I'd like to speak to someone about billing.": "pt-p-1112-ex2",
    "This is comfort food to me.": "pt-b-1218-ex1",
    "This is simple food.": "pt-b-1218-ex2",
    "How much time until boarding?": "pt-t-1173-ex1",
    "How much time until departure?": "pt-t-1173-ex2",
    "Could you put me through to sales?": "pt-p-1113-ex1",
    "Could you put me through to customer service?": "pt-p-1113-ex2",
    "I eat rice every morning.": "pt-b-1219-ex1",
    "I eat eggs every evening.": "pt-b-1219-ex2",
    "Can I have an aisle seat?": "pt-t-1174-ex1",
    "Can I have a window seat?": "pt-t-1174-ex2",
    "May I take a message for her?": "pt-p-1114-ex1",
    "May I take a message for the manager?": "pt-p-1114-ex2",
    "Do you eat breakfast?": "pt-b-1220-ex1",
    "Do you eat meat?": "pt-b-1220-ex2",
    "Is there a meal on this flight?": "pt-t-1175-ex1",
    "Is there Wi-Fi on this flight?": "pt-t-1175-ex2",
    "Could you ask him to call me back?": "pt-p-1115-ex1",
    "Could you ask your colleague to call me back?": "pt-p-1115-ex2",
    "I don't eat dairy at all.": "pt-b-1221-ex1",
    "I don't eat fish.": "pt-b-1221-ex2",
    "About how long is the flight to Busan?": "pt-t-1176-ex1",
    "About how long is the flight to Tokyo?": "pt-t-1176-ex2",
    "I'll hold until she is available.": "pt-p-1116-ex1",
    "I'll hold until the doctor is available.": "pt-p-1116-ex2",
    "I drink tea in the morning.": "pt-b-1222-ex1",
    "I drink coffee in the afternoon.": "pt-b-1222-ex2",
    "Do I have to change planes?": "pt-t-1177-ex1",
    "Do I have to change trains?": "pt-t-1177-ex2",
    "Sorry to keep you waiting so long.": "pt-p-1117-ex1",
    "Sorry to keep you on hold.": "pt-p-1117-ex2",
    "I'm learning to cook.": "pt-b-1223-ex1",
    "I'm learning English at night school.": "pt-b-1223-ex2",
    "Where is my connecting gate?": "pt-t-1178-ex1",
    "Where is my seat?": "pt-t-1178-ex2",
    "Thank you for waiting so long.": "pt-p-1118-ex1",
    "Thank you for waiting so patiently.": "pt-p-1118-ex2",
    "I'm practicing my speaking.": "pt-b-1224-ex1",
    "I'm practicing the piano.": "pt-b-1224-ex2",
    "Could you bring me a blanket?": "pt-t-1179-ex1",
    "Could you bring me some water?": "pt-t-1179-ex2",
    "Let me repeat that back to you.": "pt-p-1119-ex1",
    "Let me repeat that for clarity.": "pt-p-1119-ex2",
    "I want to speak English better.": "pt-b-1225-ex1",
    "I want to cook better.": "pt-b-1225-ex2",
    "What time do we land?": "pt-t-1180-ex1",
    "What time do we arrive?": "pt-t-1180-ex2",
    "Could you spell your surname for me?": "pt-p-1120-ex1",
    "Could you spell the code for me?": "pt-p-1120-ex2",
    "I can speak Japanese a little.": "pt-b-1226-ex1",
    "I can swim a little.": "pt-b-1226-ex2",
    "Is the flight delayed again?": "pt-t-1181-ex1",
    "Is the connection delayed again?": "pt-t-1181-ex2",
    "I think we have a connection problem.": "pt-p-1121-ex1",
    "I think we have a bad line.": "pt-p-1121-ex2",
    "I can't see well.": "pt-b-1227-ex1",
    "I can't hear well.": "pt-b-1227-ex2",
    "My suitcase didn't arrive with me.": "pt-t-1182-ex1",
    "My bag didn't arrive.": "pt-t-1182-ex2",
    "Could we switch to a video call?": "pt-p-1122-ex1",
    "Could we switch to email?": "pt-p-1122-ex2",
    "I can't read without my glasses.": "pt-b-1228-ex1",
    "I can't start without coffee.": "pt-b-1228-ex2",
    "Can you help me with a missing bag?": "pt-t-1183-ex1",
    "Can you help me with the form?": "pt-t-1183-ex2",
    "Thanks for your time today, everyone.": "pt-p-1123-ex1",
    "Thanks for the call.": "pt-p-1123-ex2",
    "I like bread with butter.": "pt-b-1229-ex1",
    "I like rice with soup.": "pt-b-1229-ex2",
    "Is there a hotel in the terminal?": "pt-t-1185-ex1",
    "Is there a shower in the terminal?": "pt-t-1185-ex2",
    "Let's go over the numbers.": "pt-p-1124-ex1",
    "Let's go over the plan once more.": "pt-p-1124-ex2",
    "I like my coffee very hot.": "pt-b-1230-ex1",
    "I like my tea strong.": "pt-b-1230-ex2",
    "How do I get to the city from the airport?": "pt-t-1186-ex1",
    "How do I get to my hotel from the airport?": "pt-t-1186-ex2",
    "Let's take this one step at a time.": "pt-p-1125-ex1",
    "Let's take this slowly.": "pt-p-1125-ex2",
    "Give me a minute to think.": "pt-b-1231-ex1",
    "Give me some time to think.": "pt-b-1231-ex2",
    "Is the train faster than a taxi?": "pt-t-1187-ex1",
    "Is the bus faster than a taxi?": "pt-t-1187-ex2"
  };
  function b2AudioFor(text) {
    var k = String(text == null ? '' : text).replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    return B2_AUDIO_MAP[k] ? B2_AUDIO_BASE + B2_AUDIO_DIR + B2_AUDIO_MAP[k] + '.mp3' : null;
  }
  function sampleAudioFile(text) {
    var s = String(text == null ? '' : text);
    if (SAMPLE_AUDIO_MAP[s]) return SAMPLE_AUDIO_MAP[s];
    var k = s.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    if (SAMPLE_AUDIO_MAP[k]) return SAMPLE_AUDIO_MAP[k];
    return b2AudioFor(s) || b2AudioFor(k);
  }
  function stopSampleAudio() {
    sampleAudio.token++;
    sampleAudio.playing = null;
    if (sampleAudio.el) {
      try { sampleAudio.el.onended = null; sampleAudio.el.onerror = null; sampleAudio.el.pause(); } catch (e) {}
      try { sampleAudio.el.currentTime = 0; } catch (e) {}
    }
  }
  function sampleAudioPlay(text, rate, onEnd, onFail, keepLoop) {
    var file = sampleAudioFile(text);
    if (!file) return false;
    rate = rate || 1;
    try {
      if (loop.active && !keepLoop) stopLoop(true);
      try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
      if (!sampleAudio.el) {
        var a = new window.Audio();
        a.preload = 'auto';
        sampleAudio.el = a;
      }
      var el = sampleAudio.el;
      var tok = ++sampleAudio.token;
      var done = false;
      el.onended = function () { if (done || tok !== sampleAudio.token) return; done = true; sampleAudio.playing = null; if (onEnd) onEnd('done'); };
      el.onerror = function () { if (done || tok !== sampleAudio.token) return; done = true; sampleAudio.playing = null; if (onFail) onFail('error'); };
      try { el.pause(); } catch (e) {}
      el.src = file;
      try {
        el.playbackRate = rate; el.defaultPlaybackRate = rate;
        el.preservesPitch = true; el.mozPreservesPitch = true; el.webkitPreservesPitch = true;
      } catch (e) {}
      el.onloadedmetadata = function () { try { el.playbackRate = rate; } catch (e) {} };
      sampleAudio.playing = { text: String(text), file: file, rate: rate };
      sampleAudio.last = { text: String(text), file: file, rate: rate, t: Date.now() };
      var p = el.play();
      if (p && typeof p.then === 'function') {
        p.catch(function () {
          if (done || tok !== sampleAudio.token) return;
          done = true; sampleAudio.playing = null;
          if (onFail) onFail('error');
        });
      }
      return true;
    } catch (e) { return false; }
  }
  function speakTTS(text, rate, lang) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast(t('ttsUnsupported'));
      return false;
    }
    try {
      if (loop.active) stopLoop(true);
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1;
      var v = voiceFor(lang);
      if (v) u.voice = v; else notifyNoVoice();
      u.onerror = function () {};
      window.speechSynthesis.speak(u);
      questStep('listen');
      return true;
    } catch (e) { return false; }
  }
  function speakOnce(text, rate, lang, onEnd) {
    if (sampleAudioFile(text)) {
      if (sampleAudioPlay(text, rate, onEnd, function () { speakRaw(text, rate, lang, onEnd); }, true)) return true;
    }
    speakRaw(text, rate, lang, onEnd);
    return false;
  }
  function speak(text, rate, lang) {
    rate = rate || 1;
    lang = lang || 'en-US';
    if (sampleAudioFile(text) && sampleAudioPlay(text, rate, null, function () { speakTTS(text, rate, lang); })) {
      questStep('listen');
      return true;
    }
    return speakTTS(text, rate, lang);
  }
  /* ── /Native sample MP3 ── */
  function pulse(btn) {
    if (!btn) return;
    btn.classList.add('is-playing');
    window.setTimeout(function () { btn.classList.remove('is-playing'); }, 650);
  }

  /* ═══════════════ 🔁 3x loop (1.0x → 0.8x → 1.0x) ═══════════════ */
  var loop = { active: false, btn: null, timers: [], token: 0, lang: 'en-US' };
  function loopSupported() {
    return ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance === 'function';
  }
  function clearLoopTimers() {
    for (var i = 0; i < loop.timers.length; i++) window.clearTimeout(loop.timers[i]);
    loop.timers = [];
  }
  function resetLoopBtn() {
    if (!loop.btn) return;
    loop.btn.classList.remove('is-looping');
    loop.btn.classList.remove('is-playing');
    loop.btn.setAttribute('aria-label', t('loop3Aria'));
    loop.btn = null;
  }
  function stopLoop(silent) {
    loop.token++;
    loop.active = false;
    clearLoopTimers();
    resetLoopBtn();
    stopSampleAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speakRaw(text, rate, lang, onEnd) {
    var u = new window.SpeechSynthesisUtterance(String(text));
    u.lang = lang || 'en-US'; u.rate = rate; u.pitch = 1;
    var v = voiceFor(u.lang);
    if (v) u.voice = v; else notifyNoVoice();
    var done = false;
    function fin() { if (done) return; done = true; if (onEnd) onEnd(); }
    u.onend = fin;
    u.onerror = fin;
    try { window.speechSynthesis.speak(u); } catch (e) { window.setTimeout(fin, 60); }
  }
  function speakLoop3(text, btn) {
    if (loop.active && loop.btn === btn) { stopLoop(); return; }
    stopLoop(true);
    if (!loopSupported() && !sampleAudioFile(text)) { showToast(t('ttsUnsupported')); return; }
    var my = ++loop.token;
    loop.active = true; loop.btn = btn;
    btn.classList.add('is-looping');
    btn.setAttribute('aria-label', t('loopStopAria'));
    questStep('listen');
    var rates = [1, 0.8, 1], i = 0;
    function step() {
      if (loop.token !== my) return;
      if (i >= rates.length) {
        loop.active = false;
        btn.classList.remove('is-looping');
        btn.classList.remove('is-playing');
        btn.setAttribute('aria-label', t('loop3Aria'));
        if (loop.btn === btn) loop.btn = null;
        return;
      }
      var rate = rates[i++];
      btn.classList.add('is-playing');
      var adv = false, fb = null;
      function next() {
        if (adv || loop.token !== my) return;
        adv = true;
        if (fb) window.clearTimeout(fb);
        btn.classList.remove('is-playing');
        var wait = window.setTimeout(function () { if (loop.token === my) step(); }, 280);
        loop.timers.push(wait);
      }
      speakOnce(text, rate, 'en-US', next);
      var est = Math.min(12000, 900 + String(text).length * 230 / rate);
      fb = window.setTimeout(next, est);
      loop.timers.push(fb);
    }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    step();
  }

  /* ═══════════════ dates ═══════════════ */
  function dayStr(d) {
    var y = d.getFullYear(), m = ('0' + (d.getMonth() + 1)).slice(-2), dd = ('0' + d.getDate()).slice(-2);
    return y + '-' + m + '-' + dd;
  }
  function todayStr() { return dayStr(new Date()); }

  /* ═══════════════ Streak ═══════════════ */
  function updateStreakBadge() {
    var q = questState || questLoad();
    var badge = $('#streakBadge');
    if (badge) badge.textContent = q.streak > 0 ? fmt('streakMany', { n: q.streak }) : t('streakOne');
  }
  function updateStreak() { updateStreakBadge(); }

  /* ═══════════════ Pro entitlement ═══════════════ */
  function isPro() {
    try { var p = JSON.parse(store.get(LS.pro) || 'null'); return !!(p && p.pro); } catch (e) { return false; }
  }
  function updateProPill() {
    var on = isPro();
    var pill = $('#proTopBtn');
    if (pill) { pill.classList.toggle('is-on', on); pill.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    var qa = $('#qaToggleBtn');
    if (qa) qa.textContent = on ? t('qaLock') : t('qaUnlock');
  }
  function setPro(on) {
    if (on) store.set(LS.pro, JSON.stringify({ pro: true, plan: 'qa', checkedAt: Date.now() }));
    else store.remove(LS.pro);
    updateProPill();
    renderPron();
    renderPatterns();
    renderSurv();
    renderRegional();
    renderTextbook();
    renderVocab();
    renderVibe();
    if (!$('#proModal').hidden) updateProView();
    refreshSrsButtons();
    updateMicUI();
  }

  /* ═══════════════ Static i18n ═══════════════ */
  function applyStaticI18n() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
  }
  function setLang(l) {
    if (LANGS.indexOf(l) === -1) l = 'ko';
    state.lang = l;
    store.set(LS.lang, l);
    document.documentElement.lang = l;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === l;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateStreakBadge();
    updateMicUI();
    if (hf.active) hfUpdateBar();
    if (state.quiz.view !== 'levels') { state.quiz.view = 'levels'; state.quiz.level = null; }
    renderTab(state.tab);
    renderQuiz();
    renderQuest();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if ($('#srsModal') && !$('#srsModal').hidden && srsSession) renderSrs();
    if ($('#vibeLabModal') && !$('#vibeLabModal').hidden && tqState) renderTq();
  }

  /* ═══════════════ Tabs ═══════════════ */
  var TAB_IDS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors', 'drama', 'quiz'];
  function renderTab(tab) {
    if (tab === 'pron') { if (!pronExtLoaded()) ensurePronExt(); renderPron(); }
    else if (tab === 'vocab') { if (!vocExtLoaded()) ensureVocabExt(); if (!vocExt2Loaded()) ensureVocabExt2(); if (!vocExt3Loaded()) ensureVocabExt3(); renderVocab(); }
    else if (tab === 'vibe') renderVibe();
    else if (tab === 'patterns') { ensureAll(['patx', 'pat2'], function () { if (state.tab === 'patterns') renderPatterns(); }); renderPatterns(); }
    else if (tab === 'survival') { ensureAll(['sv2', 'sv3', 'sv4a', 'sv4b', 'sv4c'], function () { if (state.tab === 'survival') renderSurv(); }); renderSurv(); }
    else if (tab === 'regional') renderRegional();
    else if (tab === 'textbook') renderTextbook();
    else if (tab === 'business') { ensureData('biz', function () { if (state.tab === 'business') renderBusiness(); }); renderBusiness(); }
    else if (tab === 'humor') { ensureData('hum', function () { if (state.tab === 'humor') renderHumor(); }); renderHumor(); }
    else if (tab === 'literal') { ensureData('lit', function () { if (state.tab === 'literal') renderLiteral(); }); renderLiteral(); }
    else if (tab === 'connectors') { ensureAll(['con', 'con2'], function () { if (state.tab === 'connectors') renderConnectors(); }); renderConnectors(); }
    else if (tab === 'drama') { ensureData('dr', function () { if (state.tab === 'drama') renderDrama(); }); renderDrama(); }
    else if (tab === 'quiz') renderQuiz();
  }
  function selectTab(tab) {
    if (TAB_IDS.indexOf(tab) === -1) tab = 'pron';
    state.tab = tab;
    $$('.mode-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    TAB_IDS.forEach(function (id) {
      var p = document.getElementById('panel-' + id);
      if (p) p.hidden = (id !== tab);
    });
    renderTab(tab);
  }

  /* ═══════════════ PRONUNCIATION CHEAT SHEET (45) ═══════════════ */
  function prFiltered() {
    var items = pronData().items;
    if (state.prFilter === 'all') return items;
    return items.filter(function (x) { return x.g === state.prFilter; });
  }
  function renderPron() {
    if (!$('#panel-pron')) return;
    var pills = $('#prPills');
    if (pills) {
      var items = pronData().items;
      var html = '<button class="pill' + (state.prFilter === 'all' ? ' is-active' : '') + '" type="button" data-pr-filter="all">' + esc(fmt('pronAll', { n: items.length })) + '</button>';
      pronData().groups.forEach(function (g) {
        var n = items.filter(function (x) { return x.g === g.id; }).length;
        if (!n) return;
        html += '<button class="pill pr-g-' + esc(g.id) + (state.prFilter === g.id ? ' is-active' : '') + '" type="button" data-pr-filter="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
      });
      pills.innerHTML = html;
    }
    var list = prFiltered();
    if (!list.some(function (x) { return x.id === state.prSel; })) state.prSel = list.length ? list[0].id : null;
    renderPrDetail();
    var grid = $('#prGrid');
    if (grid) {
      grid.innerHTML = list.map(function (it) {
        var on = state.prSel === it.id;
        var g = pronGroup(it.g);
        return '<button class="py-tile pr-tile' + (on ? ' is-sel' : '') + '" type="button" data-pr="' + esc(it.id) + '" aria-pressed="' + on + '">' +
          '<span class="pt-char pr-tile-head notranslate" lang="en" translate="no">' + esc(it.head.split(' · ')[0]) + '</span>' +
          '<span class="pt-rom notranslate" translate="no">' + esc(g ? g.icon : '') + ' ' + esc(it.say.split(' · ')[0]) + '</span></button>';
      }).join('');
    }
    var count = $('#prCount');
    if (count) count.textContent = list.length === 1 ? t('pronCountOne') : fmt('pronCount', { n: list.length });
  }
  function renderPrDetail() {
    var box = $('#prDetail');
    if (!box) return;
    var it = pronById(state.prSel);
    if (!it) { box.innerHTML = ''; return; }
    var g = pronGroup(it.g);
    var ex = it.ex || [];
    var meanTxt = pronMeanText(it), tipTxt = pronTipText(it);
    var meanEn = (meanTxt === it.mean), tipEn = (tipTxt === it.tip);
    box.innerHTML =
      '<div class="kd-main">' +
        '<div class="kd-char kd-pr-ico" aria-hidden="true">' + esc(g ? g.icon : '🔤') + '</div>' +
        '<div class="kd-info">' +
          '<span class="kd-script">' + esc(g ? pickL(g, 'name') : '') + '</span>' +
          '<div class="kd-rom notranslate" lang="en" translate="no">' + esc(it.head) + '</div>' +
          '<div class="kd-pr-ipa notranslate" translate="no"><span class="kd-word-lbl">' + esc(t('pronIpa')) + '</span> ' + esc(it.ipa) + '</div>' +
          '<div class="kd-word"><span class="kd-word-lbl">' + esc(t('pronSay')) + '</span> <b class="notranslate" translate="no">' + esc(it.say) + '</b></div>' +
          '<div class="kd-word pr-mean"><span class="kd-word-lbl">' + esc(t('pronMean')) + '</span> <b' + (meanEn ? ' class="notranslate" lang="en" translate="no"' : '') + '>' + esc(meanTxt) + '</b></div>' +
          '<div class="kd-acts">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-lang="en-US" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
            '<button class="act act-loop" type="button" data-loop3="' + esc(it.head.split(' · ')[0]) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('pronTip')) + '</span><p' + (tipEn ? ' class="notranslate" lang="en" translate="no"' : '') + '>' + esc(tipTxt) + '</p></div>' +
      '<div class="pr-ex-wrap"><div class="voc-ex-lbl">' + esc(t('pronEx')) + '</div>' +
        ex.map(function (s) {
          return '<div class="pr-ex-row">' +
            '<span class="pr-ex-t notranslate" lang="en" translate="no">' + esc(s) + '</span>' +
            '<button class="act act-primary pr-ex-act" type="button" data-speak="' + esc(s) + '" data-lang="en-US" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
            '<button class="act act-soft pr-ex-act" type="button" data-speak="' + esc(s) + '" data-lang="en-US" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
          '</div>';
        }).join('') +
      '</div>';
  }

  /* ═══════════════ Text normalization for search ═══════════════ */
  function norm(s) {
    s = String(s || '').toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (/[\s、。・，,.!?！？「」『』（）()\-—–~〜:：;；"'“”‘’…·]/.test(ch)) continue;
      out += ch;
    }
    return out;
  }

  /* ═══════════════ SURVIVAL (240) ═══════════════ */
  function loadSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.saved) || '[]') || []; } catch (e) {}
    state.saved = {};
    arr.forEach(function (id) { state.saved[id] = true; });
  }
  function saveSaved() {
    var arr = [];
    for (var k in state.saved) if (state.saved[k]) arr.push(k);
    store.set(LS.saved, JSON.stringify(arr));
  }
  function savedCount() { var n = 0; for (var k in state.saved) if (state.saved[k]) n++; return n; }

  function survFiltered() {
    var items = survival().items;
    var q = norm(state.survQuery);
    return items.filter(function (it) {
      if (state.survCat === 'saved') { if (!state.saved[it.id]) return false; }
      else if (state.survCat !== 'all' && it.cat !== state.survCat) return false;
      if (!q) return true;
      var c = survCat(it.cat);
      var hay = [it.en, it.tip, c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1 || norm(it.en).indexOf(q) !== -1;
    });
  }
  function renderSurvPills() {
    var box = $('#survPills');
    if (!box) return;
    var items = survival().items;
    var html = '<button class="pill' + (state.survCat === 'all' ? ' is-active' : '') + '" type="button" data-surv-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    survival().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.survCat === c.id ? ' is-active' : '') + '" type="button" data-surv-cat="' + esc(c.id) + '">' + esc(c.icon) + ' ' + esc(pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.survCat === 'saved' ? ' is-active' : '') + '" type="button" data-surv-cat="saved">' + esc(fmt('survSaved', { n: savedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderSurvBanner() {
    var el = $('#survBanner');
    if (!el) return;
    if (state.survCat === 'all' || state.survCat === 'saved') {
      var txt = state.survCat === 'all' ? t('catAllDesc') : t('catSavedDesc');
      el.hidden = false;
      el.innerHTML = '<span class="cat-ico tint-sky">' + (state.survCat === 'all' ? '🧳' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.survCat === 'all' ? t('survTitle') : fmt('survSaved', { n: savedCount() })) + '</b><small>' + esc(txt) + '</small></div>';
      el.className = 'cat-banner';
      return;
    }
    var c = survCat(state.survCat);
    if (!c) { el.hidden = true; return; }
    var rows = survival().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false;
    el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(catDesc(c)) + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function survCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = survCat(it.cat);
    var on = !!state.saved[it.id];
    return '<article class="card surv-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="en" translate="no">' + esc(it.en) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.en) + '" data-lang="en-US" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="en-US" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('s:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="survival">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderSurv() {
    if (!$('#survList')) return;
    renderSurvPills();
    renderSurvBanner();
    var list = survFiltered();
    var box = $('#survList');
    var empty = $('#survEmpty');
    var more = $('#survMore');
    var count = $('#survCount');
    var hint = $('#survHint');
    var all = survival().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var inp = $('#survSearch');
    if (inp && inp.value !== state.survQuery) inp.value = state.survQuery;
    var clr = $('#survSearchClear');
    if (clr) clr.hidden = !state.survQuery;
    var show = list.slice(0, state.survPage * PAGE);
    box.innerHTML = show.map(survCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.survCat === 'saved' && !state.survQuery.trim() ? t('survEmptySaved') : (state.survQuery.trim() ? t('survEmptySearch') : t('survEmptyCat'));
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ US vs UK & REGIONAL (100) ═══════════════ */
  function dialFiltered() {
    var items = regionalData().items;
    if (state.dialRegion === 'all') return items;
    return items.filter(function (it) { return it.region === state.dialRegion; });
  }
  function regionShort(id) {
    var r = regionalRegion(id);
    if (!r) return id;
    return pickL(r, 'name');
  }
  function renderDialPills() {
    var box = $('#dialPills');
    if (!box) return;
    var items = regionalData().items;
    var html = '<button class="pill' + (state.dialRegion === 'all' ? ' is-active' : '') + '" type="button" data-dial-region="all">' + esc(fmt('dialAll', { n: items.length })) + '</button>';
    regionalData().regions.forEach(function (r) {
      var n = items.filter(function (it) { return it.region === r.id; }).length;
      html += '<button class="pill reg r-' + esc(r.id) + (state.dialRegion === r.id ? ' is-active' : '') + '" type="button" data-dial-region="' + esc(r.id) + '">' + esc(r.flag) + ' ' + esc(regionShort(r.id)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderDialBanner() {
    var el = $('#dialBanner');
    if (!el) return;
    if (state.dialRegion === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🌍</span><div class="cat-txt"><b>' + esc(t('dialTitle')) + '</b><small>' + esc(t('dialSub')) + '</small></div>';
      return;
    }
    var r = regionalRegion(state.dialRegion);
    if (!r) { el.hidden = true; return; }
    var n = regionalData().items.filter(function (it) { return it.region === r.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(r.tint || 'coral') + '">' + esc(r.flag) + '</span><div class="cat-txt"><b>' + esc(pickL(r, 'name')) + '</b><small>' + esc(catDesc(r)) + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function dialCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var open = state.dialOpen === it.id;
    var reg = regionalRegion(it.region);
    var rname = reg ? regionShort(it.region) : it.region;
    var flag = reg ? reg.flag : '';
    var la = '🇺🇸 US';
    var lb = flag + ' ' + (reg ? pickL(reg, 'name') : rname);
    var num = it.id.split('-').pop();
    var lang = regionLang(it.region);
    return '<article class="cmp-card dl-' + esc(it.region) + (open ? ' is-open' : '') + (locked ? ' is-locked' : '') + '" data-dial="' + esc(it.id) + '">' +
      '<button class="cmp-head" type="button" data-dial-toggle="' + esc(it.id) + '" aria-expanded="' + open + '">' +
        '<span class="cmp-head-main">' +
          '<span class="cmp-tags"><span class="chip region-chip">' + esc(flag + ' ' + rname) + '</span><span class="cmp-num">#' + esc(num) + '</span>' +
          (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') + '</span>' +
          '<span class="cmp-title">' + esc(it.scene) + '</span>' +
          '<span class="cmp-preview notranslate" lang="en" translate="no">' + esc(it.other) + '</span>' +
        '</span>' +
        '<span class="cmp-chev" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="cmp-body"' + (open ? '' : ' hidden') + '>' +
        '<div class="cmp-row cmpr-a">' +
          '<span class="cmp-region">' + esc(la) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="en" translate="no">' + esc(it.us) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.us) + '" data-lang="en-US" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-row cmpr-dial">' +
          '<span class="cmp-region">' + esc(lb) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="en" translate="no">' + esc(it.other) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-meaning"><span class="cmp-mean-lbl">' + esc(t('dialMeaning')) + '</span> <span class="notranslate" lang="en" translate="no">' + esc(it.note) + '</span></div>' +
        '<div class="actions cmp-acts">' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.us) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 US 0.8x</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(flag) + ' 0.8x</button>' +
          srsBtnHTML('rg:' + it.id) +
        '</div>' +
        (locked ? '<button class="lock-row cmp-lock" type="button" data-pro="regional">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
      '</div>' +
    '</article>';
  }
  function renderRegional() {
    if (!$('#dialList')) return;
    renderDialPills();
    renderDialBanner();
    var list = dialFiltered();
    if (!state.dialOpen || !list.some(function (x) { return x.id === state.dialOpen; })) {
      state.dialOpen = list.length ? list[0].id : null;
    }
    $('#dialList').innerHTML = list.map(dialCard).join('');
    var empty = $('#dialEmpty');
    if (empty) empty.hidden = list.length > 0;
    var all = regionalData().items;
    var s = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#dialCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
    var hint = $('#dialHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: all.length - s });
  }

  /* ═══════════════ TEXTBOOK VS REAL (60) ═══════════════ */
  function tbCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    return '<article class="card tb-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip tb-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        '<span class="chip tb-scene">' + esc(it.scene) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="tb-row tb-textbook">' +
        '<span class="tb-tag">📖 ' + esc(t('textbookTextbook')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="en" translate="no">' + esc(it.textbook) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.textbook) + '" data-lang="en-US" data-rate="1" data-pulse="1" aria-label="Listen textbook line">🔊</button>' +
      '</div>' +
      '<div class="tb-row tb-real">' +
        '<span class="tb-tag">🧑 ' + esc(t('textbookReal')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="en" translate="no">' + esc(it.real) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.real) + '" data-lang="en-US" data-rate="1" data-pulse="1" aria-label="Listen real line">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('noteTag')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.real) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 0.8x</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.real) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('tb:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="textbook">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderTextbook() {
    if (!$('#textbookList')) return;
    var list = textbookData().items;
    $('#textbookList').innerHTML = list.map(tbCard).join('');
    var s = list.filter(function (x) { return x.tier === 'sample'; }).length;
    var hint = $('#textbookHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: list.length - s });
    var count = $('#textbookCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
  }

  /* ═══════════════ CORE PATTERNS (300) ═══════════════ */
  function formulaHtml(f) {
    return esc(f).replace(/\[([^\]]+)\]/g, '<span class="slot">[$1]</span>');
  }
  function patFiltered() {
    var items = patternsData().items;
    var q = norm(state.patQuery);
    return items.filter(function (it) {
      if (state.patLevel !== 'all' && it.level !== state.patLevel) return false;
      if (!q) return true;
      var lv = patLevel(it.level);
      var parts = [it.formula, it.slot, it.nuance, lv ? pickL(lv, 'name') : ''];
      (it.ex || []).forEach(function (e) { parts.push(e.h, e.n); });
      return norm(parts.join(' ')).indexOf(q) !== -1;
    });
  }
  function renderPatPills() {
    var box = $('#patPills');
    if (!box) return;
    var items = patternsData().items;
    var html = '<button class="pill' + (state.patLevel === 'all' ? ' is-active' : '') + '" type="button" data-pat-level="all">' + esc(fmt('patPillAll', { n: items.length })) + '</button>';
    patternsData().levels.forEach(function (lv) {
      var n = items.filter(function (it) { return it.level === lv.id; }).length;
      html += '<button class="pill' + (state.patLevel === lv.id ? ' is-active' : '') + '" type="button" data-pat-level="' + esc(lv.id) + '">' + esc(lv.icon) + ' ' + esc(pickL(lv, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderPatBanner() {
    var el = $('#patBanner');
    if (!el) return;
    if (state.patLevel === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🧩</span><div class="cat-txt"><b>' + esc(t('patTitle')) + '</b><small>' + esc(t('patAllDesc')) + '</small></div>';
      return;
    }
    var lv = patLevel(state.patLevel);
    if (!lv) { el.hidden = true; return; }
    var rows = patternsData().items.filter(function (it) { return it.level === lv.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(lv.tint || 'sand') + '">' + esc(lv.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(lv, 'name')) + '</b><small>' + esc(catDesc(lv)) + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function patExHtml(ex, idx, pid) {
    return '<div class="pat-ex">' +
      '<div class="pat-ex-h notranslate" lang="en" translate="no">' + esc(ex.h) + '</div>' +
      '<div class="pat-ex-t"><span class="notranslate" lang="en" translate="no">' + esc(ex.n) + '</span></div>' +
      '<div class="pat-ex-acts">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(ex.h) + '" data-lang="en-US" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(ex.h) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(ex.h) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('p:' + pid + ':' + idx) +
      '</div>' +
    '</div>';
  }
  function patCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var lv = patLevel(it.level);
    var num = it.id.split('-').pop();
    return '<article class="card pat-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="pat-top">' +
        '<span class="chip pat-lv">' + esc(lv ? lv.icon + ' ' + pickL(lv, 'name') : it.level) + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="pat-formula notranslate" lang="en" translate="no">' + formulaHtml(it.formula) + '</div>' +
      '<div class="pat-slot"><span class="pat-slot-lbl">' + esc(t('patSlotTag')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.slot) + '</p></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('patNuanceTag')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.nuance) + '</p></div>' +
      '<div class="pat-exs">' + (it.ex || []).map(function (e, i) { return patExHtml(e, i, it.id); }).join('') + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="patterns">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderPatterns() {
    if (!$('#patList')) return;
    renderPatPills();
    renderPatBanner();
    var list = patFiltered();
    var all = patternsData().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#patCount');
    if (count) count.textContent = list.length === 1 ? t('patCountOne') : fmt('patCount', { n: list.length });
    var hint = $('#patHint');
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    var inp = $('#patSearch');
    if (inp && inp.value !== state.patQuery) inp.value = state.patQuery;
    var clr = $('#patSearchClear');
    if (clr) clr.hidden = !state.patQuery;
    var show = list.slice(0, state.patPage * PAT_PAGE);
    $('#patList').innerHTML = show.map(patCard).join('');
    var pm = $('#patMore');
    if (pm) {
      var left = list.length - show.length;
      if (left > 0) { pm.hidden = false; pm.textContent = fmt('survMore', { n: left }); }
      else pm.hidden = true;
    }
    var empty = $('#patEmpty');
    if (empty) { empty.hidden = list.length > 0; empty.textContent = t('patEmptySearch'); }
  }

  /* ═══════════════ v2.0 — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal vs Natural 200 · 🔗 Glue Words 100 ═══════════════ */
  function packBadge(it) {
    return it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>';
  }
  function packMore(list, show, btn, page) {
    if (!btn) return;
    var left = list.length - show.length;
    if (left > 0) { btn.hidden = false; btn.textContent = fmt('survMore', { n: left }); }
    else btn.hidden = true;
  }
  /* ── 💼 Business English ── */
  function bizFiltered() {
    var items = businessData().items;
    if (state.bzCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.bzCat; });
  }
  function renderBizPills() {
    var box = $('#bizPills'); if (!box) return;
    var items = businessData().items;
    var html = '<button class="pill' + (state.bzCat === 'all' ? ' is-active' : '') + '" type="button" data-bz-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    businessData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.bzCat === c.id ? ' is-active' : '') + '" type="button" data-bz-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderBizBanner() {
    var el = $('#bizBanner'); if (!el) return;
    if (state.bzCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">💼</span><div class="cat-txt"><b>' + esc(t('bizTitle')) + '</b><small>' + esc(t('bizSub')) + '</small></div>';
      return;
    }
    var c = bizCat(state.bzCat);
    if (!c) { el.hidden = true; return; }
    var n = businessData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(catDesc(c)) + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function bizCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = bizCat(it.cat);
    return '<article class="card bz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip bz-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip bz-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="bz-en notranslate" lang="en" translate="no">' + esc(it.en) + '</div>' +
      (function () { var tt = bizTipText(it); var te = (tt === it.tip); return '<div class="tip-box"><span class="tip-tag">' + esc(t('bizTipTag')) + '</span><p' + (te ? ' class="notranslate" lang="en" translate="no"' : '') + '>' + esc(tt) + '</p></div>'; })() +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="en-US" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('bz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="business">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderBusiness() {
    if (!$('#bizList')) return;
    renderBizPills(); renderBizBanner();
    var list = bizFiltered(), all = businessData().items;
    var c = $('#bizCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#bizHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.bzPage * BZ_PAGE);
    $('#bizList').innerHTML = show.map(bizCard).join('');
    packMore(list, show, $('#bizMore'));
    var e = $('#bizEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 😂 Humor & Hidden Meaning ── */
  function humFiltered() {
    var items = humorData().items;
    if (state.hmCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.hmCat; });
  }
  function renderHumPills() {
    var box = $('#humPills'); if (!box) return;
    var items = humorData().items;
    var html = '<button class="pill' + (state.hmCat === 'all' ? ' is-active' : '') + '" type="button" data-hm-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    humorData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.hmCat === c.id ? ' is-active' : '') + '" type="button" data-hm-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderHumBanner() {
    var el = $('#humBanner'); if (!el) return;
    if (state.hmCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-violet">😂</span><div class="cat-txt"><b>' + esc(t('humTitle')) + '</b><small>' + esc(t('humSub')) + '</small></div>';
      return;
    }
    var c = humCat(state.hmCat);
    if (!c) { el.hidden = true; return; }
    var n = humorData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'violet') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(catDesc(c)) + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function humCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = humCat(it.cat);
    return '<article class="card hm-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip hm-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip hm-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="hm-said-row">' +
        '<div class="hm-said notranslate" lang="en" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="en-US" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="hm-rows">' +
        '<div class="hm-row hm-literal"><span class="hm-lbl">' + esc(t('humLiteral')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.literal) + '</p></div>' +
        '<div class="hm-row hm-real"><span class="hm-lbl">' + esc(t('humReal')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.real) + '</p></div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('humNunchi')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.nunchi) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="en-US" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('hm:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="humor">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderHumor() {
    if (!$('#humList')) return;
    renderHumPills(); renderHumBanner();
    var list = humFiltered(), all = humorData().items;
    var c = $('#humCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#humHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.hmPage * HM_PAGE);
    $('#humList').innerHTML = show.map(humCard).join('');
    packMore(list, show, $('#humMore'));
    var e = $('#humEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔄 Literal vs Natural ── */
  function litFiltered() {
    var items = literalData().items;
    if (state.ltCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.ltCat; });
  }
  function renderLitPills() {
    var box = $('#litPills'); if (!box) return;
    var items = literalData().items;
    var html = '<button class="pill' + (state.ltCat === 'all' ? ' is-active' : '') + '" type="button" data-lt-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    literalData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.ltCat === c.id ? ' is-active' : '') + '" type="button" data-lt-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderLitBanner() {
    var el = $('#litBanner'); if (!el) return;
    if (state.ltCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-sky">🔄</span><div class="cat-txt"><b>' + esc(t('litTitle')) + '</b><small>' + esc(t('litSub')) + '</small></div>';
      return;
    }
    var c = litCat(state.ltCat);
    if (!c) { el.hidden = true; return; }
    var n = literalData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(catDesc(c)) + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function litCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = litCat(it.cat);
    return '<article class="card lt-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip lt-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip lt-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="lt-row lt-wrong"><span class="lt-lbl">❌ ' + esc(t('litWrong')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.wrong) + '</p></div>' +
      '<div class="lt-row lt-right"><span class="lt-lbl">✅ ' + esc(t('litRight')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.right) + '</p>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.right) + '" data-lang="en-US" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('litWhy')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.why) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.right) + '" data-lang="en-US" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.right) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.right) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('lt:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="literal">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderLiteral() {
    if (!$('#litList')) return;
    renderLitPills(); renderLitBanner();
    var list = litFiltered(), all = literalData().items;
    var c = $('#litCount'); if (c) c.textContent = list.length === 1 ? t('litCountOne') : fmt('litCount', { n: list.length });
    var h = $('#litHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.ltPage * LT_PAGE);
    $('#litList').innerHTML = show.map(litCard).join('');
    packMore(list, show, $('#litMore'));
    var e = $('#litEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔗 Glue Words 100 ── */
  function connFiltered() {
    var items = connectorsData().items;
    if (state.gwCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.gwCat; });
  }
  function renderConnPills() {
    var box = $('#connPills'); if (!box) return;
    var items = connectorsData().items;
    var html = '<button class="pill' + (state.gwCat === 'all' ? ' is-active' : '') + '" type="button" data-gw-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    connectorsData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.gwCat === c.id ? ' is-active' : '') + '" type="button" data-gw-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderConnGuide() {
    var el = $('#connGuide'); if (!el) return;
    var cats = connectorsData().categories;
    if (!cats.length) { el.hidden = true; return; }
    el.hidden = false;
    var html = '<div class="conn-guide-head"><b>' + esc(t('connGuideTitle')) + '</b><small>' + esc(t('connGuideBody')) + '</small></div><ul class="conn-guide-list">';
    cats.forEach(function (c) {
      html += '<li><span class="conn-guide-ico">' + esc(c.icon) + '</span><span class="conn-guide-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="' + (state.lang === 'ko' ? 'ko' : 'en') + '" translate="no">' + esc(catDesc(c, 'guide_en')) + '</small></span></li>';
    });
    el.innerHTML = html + '</ul>';
  }
  function renderConnBanner() {
    var el = $('#connBanner'); if (!el) return;
    if (state.gwCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🔗</span><div class="cat-txt"><b>' + esc(t('connTitle')) + '</b><small>' + esc(t('connSub')) + '</small></div>';
      return;
    }
    var c = connCat(state.gwCat);
    if (!c) { el.hidden = true; return; }
    var n = connectorsData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="' + (state.lang === 'ko' ? 'ko' : 'en') + '" translate="no">' + esc(catDesc(c, 'guide_en')) + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function connCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = connCat(it.cat);
    var easyTxt = connEasyText(it);
    var easyEn = (easyTxt === it.easy);
    return '<article class="card gw-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip gw-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip gw-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="gw-word-row">' +
        '<div class="gw-word notranslate" lang="en" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="en-US" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="gw-easy"><span class="gw-lbl">' + esc(t('connEasy')) + '</span><p' + (easyEn ? ' class="notranslate" lang="en" translate="no"' : '') + '>' + esc(easyTxt) + '</p></div>' +
      '<div class="gw-ex"><span class="gw-lbl">' + esc(t('connExample')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.ex) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="en-US" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('gw:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="connectors">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderConnectors() {
    if (!$('#connList')) return;
    renderConnGuide(); renderConnPills(); renderConnBanner();
    var list = connFiltered(), all = connectorsData().items;
    var c = $('#connCount'); if (c) c.textContent = list.length === 1 ? t('gwCountOne') : fmt('gwCount', { n: list.length });
    var h = $('#connHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.gwPage * GW_PAGE);
    $('#connList').innerHTML = show.map(connCard).join('');
    packMore(list, show, $('#connMore'));
    var e = $('#connEmpty'); if (e) e.hidden = list.length > 0;
  }

  /* ── 🎬 US Drama & Sitcom 600 (lazy: data-drama-600.js) ── */
  function drFiltered() {
    var items = dramaData().items;
    if (state.drCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.drCat; });
  }
  function renderDrPills() {
    var box = $('#drPills'); if (!box) return;
    var items = dramaData().items;
    var html = '<button class="pill' + (state.drCat === 'all' ? ' is-active' : '') + '" type="button" data-dr-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    dramaData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.drCat === c.id ? ' is-active' : '') + '" type="button" data-dr-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderDrBanner() {
    var el = $('#drBanner'); if (!el) return;
    if (state.drCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🎬</span><div class="cat-txt"><b>' + esc(t('dramaTitle')) + '</b><small>' + esc(t('dramaSub')) + '</small></div>';
      return;
    }
    var c = drCat(state.drCat);
    if (!c) { el.hidden = true; return; }
    var n = dramaData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="' + (state.lang === 'ko' ? 'ko' : 'en') + '" translate="no">' + esc(catDesc(c)) + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function drCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = drCat(it.cat);
    var meanTxt = drMeaningText(it);
    var sitTxt = drSitText(it);
    var meanEn = (meanTxt === it.meaning);
    var sitEn = (sitTxt === it.sit);
    return '<article class="card dr-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip dr-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip dr-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="dr-line-row">' +
        '<div class="dr-en notranslate" lang="en" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="en-US" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="dr-say"><span class="dr-lbl">' + esc(t('dramaSay')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.say) + '</p></div>' +
      '<div class="dr-mean"><span class="dr-lbl">' + esc(t('dramaMeaning')) + '</span><p' + (meanEn ? ' class="notranslate" lang="en" translate="no"' : '') + '>' + esc(meanTxt) + '</p></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('dramaSit')) + '</span><p' + (sitEn ? ' class="notranslate" lang="en" translate="no"' : '') + '>' + esc(sitTxt) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="en-US" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('dr:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="drama">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderDrama() {
    if (!$('#drList')) return;
    renderDrPills(); renderDrBanner();
    var list = drFiltered(), all = dramaData().items;
    var c = $('#drCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#drHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.drPage * DR_PAGE);
    $('#drList').innerHTML = show.map(drCard).join('');
    packMore(list, show, $('#drMore'));
    var e = $('#drEmpty'); if (e) e.hidden = list.length > 0;
  }

  /* ═══════════════ VOCAB (500) ═══════════════ */
  function loadVocSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vocSaved) || '[]') || []; } catch (e) {}
    state.vocSaved = {};
    arr.forEach(function (id) { state.vocSaved[id] = true; });
  }
  function saveVocSaved() {
    var arr = [];
    for (var k in state.vocSaved) if (state.vocSaved[k]) arr.push(k);
    store.set(LS.vocSaved, JSON.stringify(arr));
  }
  function vocSavedCount() { var n = 0; for (var k in state.vocSaved) if (state.vocSaved[k]) n++; return n; }
  function loadVbSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vibeSaved) || '[]') || []; } catch (e) {}
    state.vbSaved = {};
    arr.forEach(function (id) { state.vbSaved[id] = true; });
  }
  function saveVbSaved() {
    var arr = [];
    for (var k in state.vbSaved) if (state.vbSaved[k]) arr.push(k);
    store.set(LS.vibeSaved, JSON.stringify(arr));
  }
  function vbSavedCount() { var n = 0; for (var k in state.vbSaved) if (state.vbSaved[k]) n++; return n; }

  function vocMeaning(it) { return pickL(it, 'm'); }
  function vocFiltered() {
    var items = vocabData().items, q = norm(state.vocQuery);
    return items.filter(function (it) {
      if (state.vocCat === 'saved') { if (!state.vocSaved[it.id]) return false; }
      else if (state.vocCat !== 'all' && it.cat !== state.vocCat) return false;
      if (!q) return true;
      var c = vocCat(it.cat);
      var hay = [it.w, it.say, it.tip, it.ex, vocMeaning(it), c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1;
    });
  }
  function renderVocPills() {
    var box = $('#vocPills');
    if (!box) return;
    var items = vocabData().items;
    var html = '<button class="pill' + (state.vocCat === 'all' ? ' is-active' : '') + '" type="button" data-voc-cat="all">' + esc(fmt('vocAll', { n: items.length })) + '</button>';
    vocabData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vocCat === c.id ? ' is-active' : '') + '" type="button" data-voc-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vocCat === 'saved' ? ' is-active' : '') + '" type="button" data-voc-cat="saved">' + esc(fmt('vocSaved', { n: vocSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVocBanner() {
    var el = $('#vocBanner');
    if (!el) return;
    if (state.vocCat === 'all' || state.vocCat === 'saved') {
      var txt = state.vocCat === 'all' ? t('vocSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vocCat === 'all' ? '📚' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vocCat === 'all' ? t('vocTitle') : t('vocSaved').replace('{n}', vocSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vocCat(state.vocCat);
    if (!c) { el.hidden = true; return; }
    var rows = vocabData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(catDesc(c)) + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vocCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vocCat(it.cat);
    var on = !!state.vocSaved[it.id];
    return '<article class="card voc-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-voc-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="en" translate="no">' + esc(it.w) + ' <span class="voc-pos">' + esc(it.pos) + '</span></div>' +
          '<div class="phonetic notranslate" translate="no">' + esc(it.say) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.w) + '" data-lang="en-US" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning notranslate" translate="no">' + esc(vocMeaning(it)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="voc-ex">' +
        '<div class="voc-ex-lbl">' + esc(t('vocExLabel')) + '</div>' +
        '<div class="pat-ex-h notranslate" lang="en" translate="no">' + esc(it.ex) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="en-US" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
          '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="actions">' + srsBtnHTML('v:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vocab">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderVocab() {
    if (!$('#vocList')) return;
    if (!vocabReady()) loadVocabChunks(function () { if (state.tab === 'vocab') renderVocab(); });
    if (!vocExtLoaded()) ensureVocabExt(function () { if (state.tab === 'vocab') renderVocab(); });
    if (!vocExt2Loaded()) ensureVocabExt2(function () { if (state.tab === 'vocab') renderVocab(); });
    if (!vocExt3Loaded()) ensureVocabExt3(function () { if (state.tab === 'vocab') renderVocab(); });
    renderVocPills();
    var isFlash = (vocMode === 'flash');
    $$('#vocModeRow .voc-mode').forEach(function (b) {
      var on = b.getAttribute('data-voc-mode') === vocMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (!vocabReady()) {
      var lbox = $('#vocList'), lcount = $('#vocCount'), lhint = $('#vocHint'), lmore = $('#vocMore'), lempty = $('#vocEmpty');
      var lfw = $('#vocFlashWrap'), lbanner = $('#vocBanner');
      if (lfw) lfw.hidden = true;
      if (lbanner) lbanner.hidden = true;
      if (lbox) { lbox.hidden = false; lbox.innerHTML = '<p class="empty voc-loading">' + esc(t('vocLoading')) + '</p>'; }
      if (lmore) lmore.hidden = true;
      if (lempty) lempty.hidden = true;
      if (lcount) lcount.textContent = t('vocLoading');
      if (lhint) lhint.textContent = '';
      return;
    }
    var list = vocFiltered();
    var box = $('#vocList'), empty = $('#vocEmpty'), more = $('#vocMore'), count = $('#vocCount'), hint = $('#vocHint');
    var all = vocabData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vocCountOne') : fmt('vocCount', { n: list.length });
    var clr = $('#vocSearchClear');
    if (state.vocQuery.trim()) {
      var inp = $('#vocSearch');
      if (inp && inp.value !== state.vocQuery) inp.value = state.vocQuery;
      if (clr) clr.hidden = false;
    } else if (clr && document.activeElement !== $('#vocSearch')) { clr.hidden = true; }
    var fw = $('#vocFlashWrap'), banner = $('#vocBanner');
    if (isFlash) {
      if (banner) banner.hidden = true;
      if (box) box.hidden = true;
      if (empty) empty.hidden = true;
      if (more) more.hidden = true;
      if (fw) fw.hidden = false;
      renderVocFlash(list);
      return;
    }
    if (fw) fw.hidden = true;
    if (box) box.hidden = false;
    renderVocBanner();
    var show = list.slice(0, state.vocPage * VOC_PAGE);
    box.innerHTML = show.map(vocCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.vocCat === 'saved' && !state.vocQuery.trim() ? t('vocEmptySaved') : state.vocQuery.trim() ? t('vocEmptySearch') : t('vocEmptyCat');
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ 🃏 Vocab 3D swipe flashcard (v2.3) — 3D flip · swipe ←/→ · shuffle · auto-play · N / M progress · category filter ═══════════════
     · 3D flip: .vcf-inner rotates rotateY(180deg) (CSS perspective + backface-visibility) on tap / Space.
     · Swipe: pointer drag — left = "Still confused" → auto-registers v:<id> in the 🔁 Review Notebook (SRS, due tomorrow),
       right = "Got it!" → next card. Keyboard ← / → do the same, Space flips.
     · Shuffle: seeded Fisher–Yates order over the active filter (category pill + search box).
     · Auto-play: en-US TTS 1.0x word → flips to the meaning → next card (🎧 Hands-Free opens the continuous player on the same filter).
     · Progress bar N / M over the filtered deck. */
  var VOC_SWIPE_THRESHOLD = 46;
  var VOC_FLASH_AUTO_GAP = 1500;
  var vocMode = 'list';
  var vocFlashIdx = 0;
  var vocFlipped = false;
  var vocFlashShuffle = false, vocFlashShuffleSeed = 0, vocFlashOrder = null;
  var vocFlashAuto = false, vocFlashAutoTimer = null, vocFlashAutoToken = 0;
  var vocSwipe = null, vocSwipeBusy = false;

  function vocShuffleOrder(n, seedExtra) {
    var a = new Array(n), i, j, tmp;
    for (i = 0; i < n; i++) a[i] = i;
    var seed = ((n * 7919) + (seedExtra || 0) * 104729 + 12345) >>> 0;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    for (i = n - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); tmp = a[i]; a[i] = a[j]; a[j] = tmp; }
    return a;
  }
  function vocFlashItems() {
    var base = vocFiltered();
    if (!vocFlashShuffle || base.length < 2) return base;
    if (!vocFlashOrder || vocFlashOrder.length !== base.length) vocFlashOrder = vocShuffleOrder(base.length, vocFlashShuffleSeed);
    var out = new Array(base.length);
    for (var i = 0; i < base.length; i++) out[i] = base[vocFlashOrder[i]];
    return out;
  }
  function paintVocFlashTools() {
    var sh = $('#vocFlashShuffle'), au = $('#vocFlashAuto');
    if (sh) { sh.classList.toggle('is-on', vocFlashShuffle); sh.setAttribute('aria-pressed', vocFlashShuffle ? 'true' : 'false'); }
    if (au) {
      au.classList.toggle('is-on', vocFlashAuto);
      au.setAttribute('aria-pressed', vocFlashAuto ? 'true' : 'false');
      var lbl = au.querySelector('.vcf-tool-lbl');
      if (lbl) lbl.textContent = vocFlashAuto ? t('vocFlashAutoStop') : t('vocFlashAuto');
    }
  }
  function stopVocFlashAuto() {
    if (vocFlashAutoTimer) { try { window.clearTimeout(vocFlashAutoTimer); } catch (e) {} vocFlashAutoTimer = null; }
    if (vocFlashAuto) { vocFlashAuto = false; vocFlashAutoToken++; }
    paintVocFlashTools();
  }
  function scheduleVocFlashAutoNext(token) {
    if (vocFlashAutoTimer) { try { window.clearTimeout(vocFlashAutoTimer); } catch (e) {} vocFlashAutoTimer = null; }
    vocFlashAutoTimer = window.setTimeout(function () {
      vocFlashAutoTimer = null;
      if (!vocFlashAuto || token !== vocFlashAutoToken) return;
      var items = vocFlashItems();
      if (!items.length) { stopVocFlashAuto(); return; }
      vocFlashIdx = (vocFlashIdx + 1) % items.length;
      vocFlashAutoToken++;
      renderVocFlash(items);
      vocFlashAutoRun(vocFlashAutoToken);
    }, VOC_FLASH_AUTO_GAP);
  }
  function vocFlashSpeakAuto(text, rate, cb) {
    /* v2.6: MP3-first for free-sample words — falls back to Web Speech */
    var flashDone = false;
    function fcb(res) { if (flashDone) return; flashDone = true; if (cb) cb(res || 'done'); }
    if (sampleAudioFile(text) && sampleAudioPlay(text, rate || 1, fcb, function () { vocFlashSpeakAutoTTS(text, rate, fcb); })) { questStep('listen'); return; }
    vocFlashSpeakAutoTTS(text, rate, fcb);
  }
  function vocFlashSpeakAutoTTS(text, rate, cb) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') { window.setTimeout(function () { cb('error'); }, 40); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = 'en-US'; u.rate = rate || 1; u.pitch = 1;
      var v = voiceFor('en-US');
      if (v) u.voice = v;
      var done = false, fb = null;
      function fin(res) { if (done) return; done = true; if (fb) { try { window.clearTimeout(fb); } catch (e) {} } if (cb) cb(res || 'done'); }
      u.onend = function () { fin('done'); };
      u.onerror = function () { fin('error'); };
      window.speechSynthesis.speak(u);
      var est = Math.min(15000, 900 + String(text).length * 240 / (rate || 1));
      fb = window.setTimeout(function () { fin('done'); }, est);
      questStep('listen');
    } catch (e) { window.setTimeout(function () { cb('error'); }, 50); }
  }
  function vocFlashAutoRun(token) {
    if (!vocFlashAuto || token !== vocFlashAutoToken) return;
    var items = vocFlashItems();
    if (!items.length) { stopVocFlashAuto(); return; }
    if (vocFlashIdx >= items.length) vocFlashIdx = 0;
    var it = items[vocFlashIdx];
    if (!it) { stopVocFlashAuto(); return; }
    vocFlashSpeakAuto(it.w, 1, function () {
      if (!vocFlashAuto || token !== vocFlashAutoToken) return;
      var el = $('#vocFlash');
      if (el && !vocFlipped) { vocFlipped = true; el.classList.add('is-flipped'); el.setAttribute('aria-pressed', 'true'); }
      scheduleVocFlashAutoNext(token);
    });
  }
  function toggleVocFlashAuto() {
    if (vocFlashAuto) { stopVocFlashAuto(); return; }
    if (vocMode !== 'flash') setVocabMode('flash');
    var items = vocFlashItems();
    if (!items.length) return;
    vocFlashAuto = true;
    vocFlashAutoToken++;
    paintVocFlashTools();
    vocFlashAutoRun(vocFlashAutoToken);
  }
  function toggleVocFlashShuffle() {
    var wasAuto = vocFlashAuto;
    if (vocFlashAuto) stopVocFlashAuto();
    vocFlashShuffle = !vocFlashShuffle;
    vocFlashShuffleSeed++;
    vocFlashOrder = null;
    vocFlashIdx = 0;
    renderVocFlash();
    paintVocFlashTools();
    if (wasAuto) toggleVocFlashAuto();
  }
  function clearVocFlashDrag() {
    var el = $('#vocFlash');
    if (!el) return;
    el.style.transform = '';
    el.classList.remove('is-dragging', 'swipe-left', 'swipe-right');
  }
  function setVocFlashDrag(dx) {
    var el = $('#vocFlash');
    if (!el) return;
    var rot = Math.max(-10, Math.min(10, dx / 14));
    el.style.transform = 'translateX(' + Math.round(dx) + 'px) rotate(' + rot.toFixed(2) + 'deg)';
    el.classList.add('is-dragging');
    el.classList.toggle('swipe-left', dx < -14);
    el.classList.toggle('swipe-right', dx > 14);
  }
  function vocFlashSwipe(dir) {
    if (vocSwipeBusy) return;
    var items = vocFlashItems();
    if (!items.length) return;
    if (vocFlashIdx >= items.length) vocFlashIdx = 0;
    var it = items[vocFlashIdx];
    if (!it) return;
    if (vocFlashAuto) stopVocFlashAuto();
    if (dir === 'left') {
      /* 👈 "Still confused" → auto-register in the 🔁 Review Notebook (SRS 1·3·7·14) */
      var snap = srsSnapshot('v:' + it.id);
      if (snap) srsAdd(snap, { wrong: true, toast: false });
      showToast(t('vocFlashAddedSrs'));
    } else {
      /* 👉 "Got it!" → next card */
      showToast(t('vocFlashGotItToast'));
    }
    var el = $('#vocFlash');
    vocSwipeBusy = true;
    if (el) {
      el.classList.remove('is-dragging', 'swipe-left', 'swipe-right');
      el.style.transform = '';
      el.classList.add(dir === 'left' ? 'is-out-left' : 'is-out-right');
    }
    window.setTimeout(function () {
      vocSwipeBusy = false;
      var list = vocFlashItems();
      if (!list.length) return;
      vocFlashIdx = (vocFlashIdx + 1) % list.length;
      renderVocFlash(list);
    }, 170);
  }
  function bindVocFlashGestures() {
    var scene = $('#vocFlashScene');
    if (!scene || scene.getAttribute('data-gestures-bound') === '1') return;
    scene.setAttribute('data-gestures-bound', '1');
    scene.addEventListener('pointerdown', function (ev) {
      if (vocMode !== 'flash') return;
      if (ev.target instanceof Element && ev.target.closest('button, [data-speak]')) return;
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      if (!$('#vocFlash')) return;
      vocSwipe = { id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, dx: 0, dy: 0, moved: false, captured: false };
    });
    scene.addEventListener('pointermove', function (ev) {
      if (!vocSwipe || vocSwipe.id !== ev.pointerId) return;
      var dx = ev.clientX - vocSwipe.x0, dy = ev.clientY - vocSwipe.y0;
      vocSwipe.dx = dx; vocSwipe.dy = dy;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) vocSwipe.moved = true;
      if (Math.abs(dx) > Math.abs(dy)) {
        if (ev.cancelable) ev.preventDefault();
        if (!vocSwipe.captured) { vocSwipe.captured = true; try { scene.setPointerCapture(ev.pointerId); } catch (e) {} }
        setVocFlashDrag(dx);
      }
    });
    function endSwipe(ev) {
      if (!vocSwipe || (ev && vocSwipe.id !== ev.pointerId)) return;
      var sw = vocSwipe; vocSwipe = null;
      if (sw.captured) { try { scene.releasePointerCapture(sw.id); } catch (e) {} }
      if (Math.abs(sw.dx) >= VOC_SWIPE_THRESHOLD && Math.abs(sw.dx) > Math.abs(sw.dy)) {
        vocFlashSwipe(sw.dx < 0 ? 'left' : 'right');
      } else {
        clearVocFlashDrag();
      }
    }
    scene.addEventListener('pointerup', endSwipe);
    scene.addEventListener('pointercancel', function () { vocSwipe = null; clearVocFlashDrag(); });
  }
  function vocFlashNums(it) { return String(it.id || '').split('-').pop(); }
  function renderVocFlash(items) {
    items = items || vocFlashItems();
    var scene = $('#vocFlashScene'), acts = $('#vocFlashActs'), cnt = $('#vocFlashCount');
    paintVocFlashTools();
    bindVocFlashGestures();
    if (!scene) return;
    if (!items.length) {
      if (cnt) cnt.textContent = '0 / 0';
      scene.innerHTML = '<div class="empty">' + esc(state.vocCat === 'saved' && !state.vocQuery.trim() ? t('vocEmptySaved') : state.vocQuery.trim() ? t('vocEmptySearch') : t('vocEmptyCat')) + '</div>';
      if (acts) acts.innerHTML = '';
      var pg0 = $('#vocFlashProg'), fl0 = $('#vocFlashProgFill');
      if (pg0) { pg0.setAttribute('aria-valuemax', 0); pg0.setAttribute('aria-valuenow', 0); }
      if (fl0) fl0.style.width = '0%';
      var pv0 = $('#vocFlashPrev'), nx0 = $('#vocFlashNext');
      if (pv0) pv0.disabled = true;
      if (nx0) nx0.disabled = true;
      return;
    }
    if (vocFlashIdx >= items.length) vocFlashIdx = 0;
    if (vocFlashIdx < 0) vocFlashIdx = items.length - 1;
    var it = items[vocFlashIdx];
    var c = vocCat(it.cat);
    var saved = !!state.vocSaved[it.id];
    var pro = it.tier === 'pro' && !isPro();
    vocFlipped = false;
    if (cnt) cnt.textContent = (vocFlashIdx + 1) + ' / ' + items.length;
    var prog = $('#vocFlashProg'), fill = $('#vocFlashProgFill');
    if (prog) { prog.setAttribute('aria-valuemax', items.length); prog.setAttribute('aria-valuenow', vocFlashIdx + 1); }
    if (fill) fill.style.width = (Math.round(((vocFlashIdx + 1) / items.length) * 10000) / 100) + '%';
    var pv = $('#vocFlashPrev'), nx = $('#vocFlashNext');
    if (pv) pv.disabled = false;
    if (nx) nx.disabled = false;
    var front = '<span class="vcf-tag">' + esc((c ? c.icon + ' ' + pickL(c, 'name') : '') + ' · #' + vocFlashNums(it)) + '</span>' +
      (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '<span class="vcf-word notranslate" translate="no" lang="en">' + esc(it.w) + '</span>' +
      '<span class="vcf-pos">' + esc(it.pos) + '</span>' +
      '<span class="vcf-say phonetic notranslate" translate="no">' + esc(it.say) + '</span>' +
      '<button class="vcf-tts" type="button" data-speak="' + esc(it.w) + '" data-lang="en-US" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen') + ': ' + it.w) + '">🔊</button>' +
      '<span class="vcf-hint">' + esc(t('vocFlashFlipHint')) + '</span>';
    var back = '<span class="vcf-back-word notranslate" translate="no" lang="en">' + esc(it.w) + ' <span class="vcf-pos">' + esc(it.pos) + '</span></span>' +
      '<span class="vcf-phon phonetic notranslate" translate="no">' + esc(it.say) + '</span>' +
      '<span class="vcf-mean notranslate" translate="no">' + esc(vocMeaning(it)) + '</span>' +
      '<span class="vcf-ex-lbl">' + esc(t('vocExLabel')) + '</span>' +
      '<span class="vcf-ex-en notranslate" translate="no" lang="en">' + esc(it.ex) + '</span>' +
      '<span class="vcf-tip"><span class="tip-tag">' + esc(t('tipTag')) + '</span> <span class="notranslate" translate="no" lang="en">' + esc(it.tip) + '</span></span>' +
      (pro ? '<button class="lock-row" type="button" data-pro="vocab">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '');
    scene.innerHTML = '<div class="vcf-card" id="vocFlash" data-voc-flip="' + esc(it.id) + '" role="button" tabindex="0" aria-pressed="false" aria-label="' + esc(t('vocFlashSwipeAria') + ': ' + it.w) + '">' +
      '<span class="vcf-swipe-tag vcf-swipe-tag-l" aria-hidden="true">← ' + esc(t('vocFlashConfused')) + '</span>' +
      '<span class="vcf-swipe-tag vcf-swipe-tag-r" aria-hidden="true">' + esc(t('vocFlashGotIt')) + ' →</span>' +
      '<div class="vcf-inner">' +
        '<div class="vcf-face vcf-front">' + front + '</div>' +
        '<div class="vcf-face vcf-back">' + back + '</div>' +
      '</div>' +
    '</div>';
    if (acts) {
      acts.innerHTML =
        '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="en-US" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria') + ': ' + it.ex) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('v:' + it.id, 'act act-srs') +
        '<button class="vcf-ico vcf-star' + (saved ? ' is-on' : '') + '" type="button" data-voc-star="' + esc(it.id) + '" aria-pressed="' + saved + '" aria-label="' + esc(saved ? t('starAriaOn') : t('starAria')) + '">' + (saved ? '★' : '☆') + '</button>';
    }
  }
  function setVocabMode(mode) {
    var next = (mode === 'flash') ? 'flash' : 'list';
    if (next !== 'flash' && vocFlashAuto) stopVocFlashAuto();
    vocMode = next;
    renderVocab();
  }
  function flipVocFlash() {
    var el = $('#vocFlash');
    if (!el) return;
    if (vocFlashAuto) stopVocFlashAuto();
    vocFlipped = !vocFlipped;
    el.classList.toggle('is-flipped', vocFlipped);
    el.setAttribute('aria-pressed', vocFlipped ? 'true' : 'false');
  }
  function stepVocFlash(delta) {
    if (vocFlashAuto) stopVocFlashAuto();
    var items = vocFlashItems();
    if (!items.length) return;
    vocFlashIdx = (vocFlashIdx + delta + items.length) % items.length;
    renderVocFlash(items);
  }

  /* ═══════════════ VIBE SLIDER (50) + RIZZ (30) ═══════════════ */
  function vbFiltered() {
    var items = vibeData().items;
    if (state.vibeCat === 'all') return items;
    if (state.vibeCat === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.cat === state.vibeCat; });
  }
  function renderVibe() {
    if (!$('#panel-vibe')) return;
    var isRizz = state.vibeMode === 'rizz';
    $$('#vibeSeg .seg-btn').forEach(function (b) {
      var on = b.getAttribute('data-vibe-mode') === state.vibeMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var titleEl = $('#vibeTitleEl'), subEl = $('#vibeSubEl');
    if (titleEl) titleEl.textContent = isRizz ? t('rizzTitle') : t('vibeTitle');
    if (subEl) subEl.textContent = isRizz ? t('rizzSub') : t('vibeSub');
    var sw = $('#vibeSliderWrap'), rw = $('#rizzWrap');
    if (sw) sw.hidden = isRizz;
    if (rw) rw.hidden = !isRizz;
    if (isRizz) renderRizz(); else renderVibeSlider();
  }
  function renderVibePills() {
    var box = $('#vibePills');
    if (!box) return;
    var items = vibeData().items;
    var html = '<button class="pill' + (state.vibeCat === 'all' ? ' is-active' : '') + '" type="button" data-vb-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    vibeData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vibeCat === c.id ? ' is-active' : '') + '" type="button" data-vb-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vibeCat === 'saved' ? ' is-active' : '') + '" type="button" data-vb-cat="saved">' + esc(fmt('survSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVibeBanner() {
    var el = $('#vibeBanner');
    if (!el) return;
    if (state.vibeCat === 'all' || state.vibeCat === 'saved') {
      var txt = state.vibeCat === 'all' ? t('vibeSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vibeCat === 'all' ? '🌡️' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vibeCat === 'all' ? t('vibeTitle') : t('survSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vibeCat(state.vibeCat);
    if (!c) { el.hidden = true; return; }
    var rows = vibeData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(t('vibeSub')) + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vbLvKey(lv) { return lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'; }
  function vbStage(it, lv) {
    var L = it.levels[lv] || it.levels[1];
    return '<div class="vb-lv-tag">' + esc(t(vbLvKey(lv))) + '</div>' +
      '<div class="vb-jp notranslate" lang="en" translate="no">' + esc(L.t) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('vibeTag')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(L.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(L.t) + '" data-lang="en-US" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(L.t) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(L.t) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
      '</div>';
  }
  function vibeCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vibeCat(it.cat);
    var lv = state.vibeSel[it.id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    var stops = [0, 1, 2].map(function (i) {
      var onLv = i === lv;
      return '<button class="vb-stop vb-s' + i + (onLv ? ' is-active' : '') + '" type="button" data-vb-set="' + esc(it.id) + '" data-vb-lv="' + i + '" aria-pressed="' + onLv + '">' +
        '<span class="vbs-name">' + esc(t(vbLvKey(i))) + '</span>' +
        '<span class="vbs-sub">' + esc(t(i === 0 ? 'vibeLvCasualSub' : i === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub')) + '</span></button>';
    }).join('');
    return '<article class="card vb-card vb-lv' + lv + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="vb-scene notranslate" lang="en" translate="no">' + esc(it.scene) + '</div>' +
      '<div class="vb-slider-row"><input class="vb-range" type="range" min="0" max="2" step="1" value="' + lv + '" data-vb-range="' + esc(it.id) + '" aria-label="' + esc(t('vibeSliderAria')) + '" aria-valuetext="' + esc(t(vbLvKey(lv))) + '"></div>' +
      '<div class="vb-stops">' + stops + '</div>' +
      '<div class="vb-stage">' + vbStage(it, lv) + '</div>' +
      '<div class="actions">' + srsBtnHTML('vb:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vibe">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function updateVibeCard(id) {
    var card = document.querySelector('.vb-card[data-id="' + id + '"]');
    if (!card) return;
    var it = vbById(id);
    if (!it) return;
    var lv = state.vibeSel[id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    card.classList.remove('vb-lv0', 'vb-lv1', 'vb-lv2');
    card.classList.add('vb-lv' + lv);
    $$('.vb-stop', card).forEach(function (b) {
      var on = parseInt(b.getAttribute('data-vb-lv'), 10) === lv;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var rng = $('.vb-range', card);
    if (rng) { rng.value = lv; rng.setAttribute('aria-valuetext', t(vbLvKey(lv))); }
    var stage = $('.vb-stage', card);
    if (stage) stage.innerHTML = vbStage(it, lv);
  }
  function renderVibeSlider() {
    if (!$('#vibeList')) return;
    renderVibePills();
    renderVibeBanner();
    var list = vbFiltered();
    var box = $('#vibeList'), empty = $('#vibeEmpty'), more = $('#vibeMore'), count = $('#vibeCount'), hint = $('#vibeHint');
    var all = vibeData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vibeCountOne') : fmt('vibeCount', { n: list.length });
    var show = list.slice(0, state.vibePage * VB_PAGE);
    box.innerHTML = show.map(vibeCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.vibeCat === 'saved' ? t('survEmptySaved') : t('vibeEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }
  function rizzFiltered() {
    var items = rizzData().items;
    if (state.rizzGroup === 'all') return items;
    if (state.rizzGroup === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.group === state.rizzGroup; });
  }
  function renderRizzPills() {
    var box = $('#rizzPills');
    if (!box) return;
    var items = rizzData().items;
    var html = '<button class="pill' + (state.rizzGroup === 'all' ? ' is-active' : '') + '" type="button" data-rizz-group="all">' + esc(fmt('rizzAll', { n: items.length })) + '</button>';
    rizzData().groups.forEach(function (g) {
      var n = items.filter(function (it) { return it.group === g.id; }).length;
      html += '<button class="pill' + (state.rizzGroup === g.id ? ' is-active' : '') + '" type="button" data-rizz-group="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.rizzGroup === 'saved' ? ' is-active' : '') + '" type="button" data-rizz-group="saved">' + esc(fmt('rizzSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderRizzBanner() {
    var el = $('#rizzBanner');
    if (!el) return;
    if (state.rizzGroup === 'all' || state.rizzGroup === 'saved') {
      var txt = state.rizzGroup === 'all' ? t('rizzSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-pink">' + (state.rizzGroup === 'all' ? '💘' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.rizzGroup === 'all' ? t('rizzTitle') : t('rizzSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var g = rizzGroup(state.rizzGroup);
    if (!g) { el.hidden = true; return; }
    var rows = rizzData().items.filter(function (it) { return it.group === g.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(g.tint || 'pink') + '">' + esc(g.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(g, 'name')) + '</b><small>' + esc(catDesc(g)) + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function rizzCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var g = rizzGroup(it.group);
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    return '<article class="card rz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip rz-group-chip">' + esc(g ? g.icon + ' ' + pickL(g, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big rz-jp notranslate" lang="en" translate="no">' + esc(it.line) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.line) + '" data-lang="en-US" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('rizzTip')) + '</span><p class="notranslate" lang="en" translate="no">' + esc(it.use) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.line) + '" data-lang="en-US" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.line) + '" data-lang="en-US" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.line) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('rz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="rizz">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderRizz() {
    if (!$('#rizzList')) return;
    renderRizzPills();
    renderRizzBanner();
    var list = rizzFiltered();
    var box = $('#rizzList'), empty = $('#rizzEmpty'), more = $('#rizzMore'), count = $('#rizzCount'), hint = $('#rizzHint');
    var all = rizzData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('rizzCountOne') : fmt('rizzCount', { n: list.length });
    var show = list.slice(0, state.rizzPage * RZ_PAGE);
    box.innerHTML = show.map(rizzCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.rizzGroup === 'saved' ? t('survEmptySaved') : t('rizzEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═════════════ 🔥 Daily 3-Min Quest + Flame Calendar · 🔁 Review Notebook (SRS 1·3·7·14) · 🌡️ Vibe Lab Quiz — 100% original MalPop UI ═════════════
     · Quest: localStorage malpop_en_quest_v2 {date, listen, save, quiz, done[], streak, best, calendar:{YYYY-MM-DD:1|2}, freezes, freezeWeek}
       Missions: listen 3× · bookmark/review 1 · finish 1 quiz. Missing ONE day is bridged automatically by the weekly
       "flame freeze" (1 per week, refilled every Monday); otherwise the streak simply starts again — no punishment, no energy.
     · Review Notebook: localStorage malpop_en_srs_v1 {items:{id:{box,due,wrong,right,seen,ko,rom,meaning,src}}, day:{date,count}}
       Spacing 1 → 3 → 7 → 14 days. Correct → next stage; wrong → back to 1 day. Free 10 reviews a day, unlimited with Pro.
     · Vibe Lab Quiz: 🌡️ active quiz built from the 50 Vibe sets (data-vibe.js).
       5 questions a day → 3 choices (temperature or sentence) → wrong answer explains why, 1.0x / 0.8x listen,
       3-temperature comparison, ⭐ save this set, and the missed sentence lands in the Review Notebook.
       Pro unlocks unlimited rounds across all 50 situations. */
  var LS_QUEST = LS.quest;
  var LS_SRS = LS.srs;
  var LS_TQ = LS.tq;
  var SRS_DAYS = [1, 3, 7, 14];
  var SRS_FREE_PER_DAY = 10;
  var TQ_DAILY = 5;
  var TONE_LEVELS = ['casual', 'polite', 'formal'];
  var TONE_ICONS = ['😎', '🙂', '🎩'];
  var TONE_KO = ['casual', 'polite', 'formal'];
  var questState = null;
  var srsState = null;
  var srsSession = null;
  var tqState = null;

  /* ── date helpers (local calendar days, YYYY-MM-DD) ── */
  function ymdShift(s, n) {
    var p = String(s).split('-');
    var d = new Date(+p[0], (+p[1]) - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dayStr(d);
  }
  function weekStartStr(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); /* Monday = 0 */
    return dayStr(x);
  }

  /* ───────── 🔥 Daily 3-Min Quest + Flame Calendar ───────── */
  function readQuest() {
    var q = null;
    try { q = JSON.parse(store.get(LS_QUEST) || 'null'); } catch (e) { q = null; }
    if (!q || typeof q !== 'object') q = {};
    q.date = typeof q.date === 'string' ? q.date : todayStr();
    q.listen = Math.max(0, Number(q.listen) || 0);
    q.save = Number(q.save) ? 1 : 0;
    q.quiz = Number(q.quiz) ? 1 : 0;
    q.calendar = (q.calendar && typeof q.calendar === 'object') ? q.calendar : {};
    q.freezes = (q.freezes === 0) ? 0 : 1;
    q.freezeWeek = typeof q.freezeWeek === 'string' ? q.freezeWeek : '';
    q.streak = Math.max(0, Number(q.streak) || 0);
    q.best = Math.max(0, Number(q.best) || 0);
    return q;
  }
  function questDoneList(q) {
    var a = [];
    if (q.listen >= 3) a.push('listen');
    if (q.save >= 1) a.push('save');
    if (q.quiz >= 1) a.push('quiz');
    return a;
  }
  function questCalcStreak(cal, today) {
    var count = 0, cur = today, guard = 0;
    if (cal[today] !== 1) cur = ymdShift(today, -1); /* today not finished yet → count the chain ending yesterday */
    while (guard++ < 400) {
      var v = cal[cur];
      if (v === 1) count += 1;
      else if (v === 2) { /* frozen day — bridges the chain without adding a day */ }
      else break;
      cur = ymdShift(cur, -1);
    }
    return count;
  }
  function questSettle(q) {
    var now = new Date(), today = todayStr(), wk = weekStartStr(now);
    if (q.freezeWeek !== wk) { q.freezes = 1; q.freezeWeek = wk; } /* weekly automatic refill (every Monday) */
    if (q.date !== today) { q.date = today; q.listen = 0; q.save = 0; q.quiz = 0; }
    /* one missed day (yesterday) is protected automatically when a freeze is available and a streak is alive */
    var yest = ymdShift(today, -1);
    if (q.calendar[today] !== 1 && q.calendar[yest] !== 1 && q.calendar[yest] !== 2) {
      var before = q.calendar[ymdShift(today, -2)];
      if ((before === 1 || before === 2) && q.freezes > 0) { q.calendar[yest] = 2; q.freezes = 0; }
    }
    q.streak = questCalcStreak(q.calendar, today);
    q.best = Math.max(q.best || 0, q.streak);
    return q;
  }
  function questLoad() { questState = questSettle(readQuest()); return questState; }
  function questPersist() { store.set(LS_QUEST, JSON.stringify(questState)); }
  function questStep(kind) {
    if (kind !== 'listen' && kind !== 'save' && kind !== 'quiz') return;
    var q = questLoad();
    var changed = false;
    if (kind === 'listen') { if (q.listen < 3) { q.listen += 1; changed = true; } }
    else if (kind === 'save') { if (q.save < 1) { q.save = 1; changed = true; } }
    else if (kind === 'quiz') { if (q.quiz < 1) { q.quiz = 1; changed = true; } }
    if (!changed) return;
    var today = todayStr();
    var justDone = false;
    if (questDoneList(q).length >= 3 && q.calendar[today] !== 1) {
      q.calendar[today] = 1;
      q.streak = questCalcStreak(q.calendar, today);
      q.best = Math.max(q.best || 0, q.streak);
      justDone = true;
    } else if (q.calendar[today] !== 1) {
      q.streak = questCalcStreak(q.calendar, today);
    }
    questState = q;
    questPersist();
    renderQuest();
    updateStreakBadge();
    if (justDone) { showToast(t('questDoneMsg')); launchConfetti(); }
  }
  function questStepHTML(ico, label, num, ok, goTab) {
    /* NBSP-bind the trailing "word + number" unit so it never splits mid-unit ("복습 1회" → never "복습 1" / "회") */
    var kept = String(label).replace(/ (\S+)$/, '\u00a0$1');
    return '<button class="quest-step' + (ok ? ' is-done' : '') + '" type="button" data-quest-go="' + esc(goTab) + '" aria-pressed="' + (ok ? 'true' : 'false') + '">' +
      '<span class="qs-ico" aria-hidden="true">' + (ok ? '✅' : ico) + '</span>' +
      '<span class="qs-txt">' + esc(kept) + '</span>' +
      '<span class="qs-num">' + esc(num) + '</span>' +
    '</button>';
  }
  function renderQuest() {
    var box = $('#questBar');
    if (!box) return;
    var q = questLoad();
    questPersist();
    box.setAttribute('aria-label', t('questAria'));
    var done = questDoneList(q).length;
    var complete = done >= 3;
    var pct = Math.round((done / 3) * 100);
    var today = todayStr();
    var streakTxt = q.streak > 0 ? fmt(t('questStreak'), { n: q.streak }) : t('questStreakZero');
    var dueN = srsDueList().length;
    var dueTxt = dueN > 0 ? fmt(t('questSrsDue'), { n: dueN }) : t('questNoDue');
    var week = t('questDays').split(',');
    var mon = weekStartStr(new Date());
    var daysHTML = '';
    for (var i = 0; i < 7; i++) {
      var ds = ymdShift(mon, i);
      var v = q.calendar[ds];
      var isToday = ds === today;
      var future = ds > today;
      var cls = 'quest-day' + (isToday ? ' is-today' : '') + (v === 1 ? ' is-done' : '') + (v === 2 ? ' is-frozen' : '') + (future ? ' is-future' : '');
      var ico = v === 1 ? '🔥' : v === 2 ? '🧊' : isToday ? '✨' : '·';
      daysHTML += '<div class="' + cls + '" data-date="' + ds + '">' +
        '<span class="qd-w">' + esc(week[i] || '') + '</span>' +
        '<span class="qd-n">' + esc(String(Number(ds.slice(8)))) + '</span>' +
        '<span class="qd-ico" aria-hidden="true">' + ico + '</span>' +
      '</div>';
    }
    box.classList.toggle('is-complete', complete);
    box.innerHTML =
      '<div class="quest-top">' +
        '<span class="quest-title">' + esc(t('questTitle')) + '</span>' +
        '<span class="quest-badges">' +
          '<span class="quest-streak" id="questStreak">' + esc(streakTxt) + '</span>' +
          '<span class="quest-freeze" id="questFreeze" title="' + esc(t('questFreezeTitle')) + '" aria-label="' + esc(t('questFreezeTitle')) + '">🧊 ' + q.freezes + '</span>' +
          '<span class="quest-prog' + (complete ? ' is-done' : '') + '" id="questProgress">' + esc(fmt(t('questProgress'), { n: done })) + '</span>' +
        '</span>' +
      '</div>' +
      '<div class="quest-bar" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + done + '" aria-label="' + esc(t('questTitle')) + '"><span style="width:' + pct + '%"></span></div>' +
      '<div class="quest-steps">' +
        questStepHTML('🔊', t('questListen'), Math.min(q.listen, 3) + '/3', q.listen >= 3, 'pron') +
        questStepHTML('🔖', t('questSave'), q.save >= 1 ? '1/1' : '0/1', q.save >= 1, 'vocab') +
        questStepHTML('🎮', t('questQuiz'), q.quiz >= 1 ? '1/1' : '0/1', q.quiz >= 1, 'quiz') +
      '</div>' +
      '<div class="quest-actions">' +
        '<button class="quest-act quest-act-tone" type="button" data-open-vibelab="1">' + esc(t('questToneBtn')) + '</button>' +
        '<button class="quest-act quest-act-srs" type="button" data-open-srs="1">' + esc(t('questSrsBtn')) +
          '<span class="quest-srs-badge' + (dueN ? ' is-on' : '') + '" id="questSrsBadge">' + esc(dueTxt) + '</span></button>' +
      '</div>' +
      '<div class="quest-week" id="questWeek" role="group" aria-label="' + esc(t('questWeekAria')) + '">' + daysHTML + '</div>' +
      (complete ? '<p class="quest-done" id="questDoneMsg">🎉 ' + esc(t('questDoneMsg').replace(/^🎉\s*/, '')) + '</p>' : '');
  }

  /* ───────── 🔁 Review Notebook — spaced repetition (1 · 3 · 7 · 14 days) ───────── */
  function readSrs() {
    var raw = null;
    try { raw = JSON.parse(store.get(LS_SRS) || 'null'); } catch (e) { raw = null; }
    var out = { items: {}, day: { date: todayStr(), count: 0 } };
    if (raw && raw.items && typeof raw.items === 'object') out.items = raw.items;
    if (raw && raw.day && raw.day.date === todayStr()) out.day = { date: raw.day.date, count: Math.max(0, Number(raw.day.count) || 0) };
    return out;
  }
  function srsLoad() { srsState = readSrs(); return srsState; }
  function srsPersist() { store.set(LS_SRS, JSON.stringify(srsState)); }
  function srsHas(id) {
    if (!srsState) srsLoad();
    return !!(srsState.items && srsState.items[id]);
  }
  function srsDueList() {
    if (!srsState) srsLoad();
    var today = todayStr();
    var out = [];
    Object.keys(srsState.items).forEach(function (id) {
      var it = srsState.items[id];
      if (it && it.due && it.due <= today) {
        var o = {};
        for (var k in it) o[k] = it[k];
        o.id = id;
        out.push(o);
      }
    });
    out.sort(function (a, b) {
      if (a.due !== b.due) return a.due < b.due ? -1 : 1;
      return (Number(a.added) || 0) - (Number(b.added) || 0);
    });
    return out;
  }
  function srsSrcLabel(src) {
    var map = { pron: 'srcPron', vocab: 'srcVocab', survival: 'srcSurvival', patterns: 'srcPatterns', vibe: 'srcVibe', rizz: 'srcRizz', regional: 'srcRegional', textbook: 'srcTextbook', quiz: 'srcQuiz', business: 'srcBusiness', humor: 'srcHumor', literal: 'srcLiteral', connectors: 'srcConnectors', drama: 'srcDrama' };
    return t(map[src] || 'srcQuiz');
  }
  /* resolve a card / example / vibe set into a Review Notebook snapshot ({id, ko: front, rom, meaning, src}) */
  function srsSnapshot(key) {
    var p = String(key || '').split(':');
    var kind = p[0];
    if (kind === 's') {
      var sit = null; survival().items.forEach(function (x) { if (x.id === p[1]) sit = x; });
      if (!sit) return null;
      return { id: key, ko: sit.en, rom: '', meaning: sit.tip, src: 'survival' };
    }
    if (kind === 'p') {
      var pit = patById(p[1]);
      var pex = pit && pit.ex ? (pit.ex[Number(p[2]) || 0] || pit.ex[0]) : null;
      if (!pex) return null;
      return { id: key, ko: pex.h, rom: '', meaning: pex.n, src: 'patterns' };
    }
    if (kind === 'v') {
      var vit = vocById(p[1]);
      if (!vit) return null;
      return { id: key, ko: vit.w, rom: vit.say, meaning: vocMeaning(vit), src: 'vocab' };
    }
    if (kind === 'vb') {
      var vbit = vbById(p[1]);
      if (!vbit) return null;
      var lv = vbit.levels[1] || vbit.levels[0];
      return { id: key, ko: lv.t, rom: '', meaning: lv.note, src: 'vibe' };
    }
    if (kind === 'rg') {
      var rit = null; regionalData().items.forEach(function (x) { if (x.id === p[1]) rit = x; });
      if (!rit) return null;
      return { id: key, ko: rit.other, rom: '', meaning: rit.us + ' — ' + rit.note, src: 'regional' };
    }
    if (kind === 'tb') {
      var tit = null; textbookData().items.forEach(function (x) { if (x.id === p[1]) tit = x; });
      if (!tit) return null;
      return { id: key, ko: tit.real, rom: '', meaning: tit.textbook + ' (textbook) — ' + tit.note, src: 'textbook' };
    }
    if (kind === 'rz') {
      var zit = rzById(p[1]);
      if (!zit) return null;
      return { id: key, ko: zit.line, rom: '', meaning: zit.use, src: 'rizz' };
    }
    if (kind === 'pr') {
      var prit = pronById(p[1]);
      if (!prit) return null;
      return { id: key, ko: prit.head, rom: prit.say, meaning: pronTipText(prit) + ' (' + prit.ipa + ')', src: 'pron' };
    }
    if (kind === 'bz') {
      var bit = null; businessData().items.forEach(function (x) { if (x.id === p[1]) bit = x; });
      if (!bit) return null;
      return { id: key, ko: bit.en, rom: '', meaning: bit.tip, src: 'business' };
    }
    if (kind === 'hm') {
      var hit = null; humorData().items.forEach(function (x) { if (x.id === p[1]) hit = x; });
      if (!hit) return null;
      return { id: key, ko: hit.en, rom: '', meaning: hit.real + ' (' + hit.literal + ')', src: 'humor' };
    }
    if (kind === 'lt') {
      var lit = null; literalData().items.forEach(function (x) { if (x.id === p[1]) lit = x; });
      if (!lit) return null;
      return { id: key, ko: lit.right, rom: '', meaning: '❌ ' + lit.wrong + ' — ' + lit.why, src: 'literal' };
    }
    if (kind === 'gw') {
      var gwen = null; connectorsData().items.forEach(function (x) { if (x.id === p[1]) gwen = x; });
      if (!gwen) return null;
      return { id: key, ko: gwen.ex, rom: '', meaning: gwen.en + ' — ' + connEasyText(gwen), src: 'connectors' };
    }
    if (kind === 'dr') {
      var drit = null; dramaData().items.forEach(function (x) { if (x.id === p[1]) drit = x; });
      if (!drit) return null;
      return { id: key, ko: drit.en, rom: drit.say, meaning: drMeaningText(drit) + ' — ' + drSitText(drit), src: 'drama' };
    }
    return null;
  }
  function srsDisplay(item) {
    if (!item) return item;
    var fresh = srsSnapshot(item.id);
    if (fresh && fresh.ko) return fresh;
    return item;
  }
  function refreshSrsButtons() {
    $$('[data-srs-add]').forEach(function (b) {
      var on = srsHas(b.getAttribute('data-srs-add'));
      b.classList.toggle('is-added', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? t('srsAdded') : t('srsAdd');
    });
  }
  function srsAdd(snap, opts) {
    opts = opts || {};
    if (!snap || !snap.id || !snap.ko) return false;
    var s = srsLoad();
    var today = todayStr();
    var cur = s.items[snap.id];
    if (cur) {
      if (opts.wrong) {
        cur.box = 0;
        cur.due = ymdShift(today, SRS_DAYS[0]);
        cur.wrong = (Number(cur.wrong) || 0) + 1;
        cur.ko = snap.ko; cur.rom = snap.rom || ''; cur.meaning = snap.meaning || ''; cur.src = snap.src || cur.src;
        srsPersist();
        refreshSrsButtons();
        renderQuest();
        if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
        questStep('save');
        return true;
      }
      if (opts.toast !== false) showToast(t('srsAlready'));
      return false;
    }
    s.items[snap.id] = {
      ko: snap.ko, rom: snap.rom || '', meaning: snap.meaning || '', src: snap.src || 'quiz',
      box: 0, due: ymdShift(today, SRS_DAYS[0]),
      wrong: opts.wrong ? 1 : 0, right: 0, seen: 0, added: Date.now()
    };
    srsPersist();
    refreshSrsButtons();
    renderQuest();
    if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
    questStep('save');
    return true;
  }
  function srsAddFromKey(key) {
    var snap = srsSnapshot(key);
    if (!snap) return;
    srsAdd(snap, {});
  }
  function openSrs() {
    if (!$('#proModal').hidden) closeModal('proModal');
    if (!$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    stopLoop(true);
    var s = srsLoad();
    var due = srsDueList();
    var pro = isPro();
    var left = pro ? due.length : Math.max(0, SRS_FREE_PER_DAY - (s.day.count || 0));
    srsSession = {
      queue: due.slice(0, left), idx: 0, revealed: false, rated: null, nextDays: 0,
      reviewed: 0, correct: 0, totalDue: due.length, limited: !pro && due.length > left,
      limitHit: due.length > 0 && left === 0, done: false
    };
    $('#srsModal').hidden = false;
    document.body.classList.add('modal-open');
    renderSrs();
    if (!vocabReady()) loadVocabChunks(function () { if (!$('#srsModal').hidden) renderSrs(); });
    var c = $('#srsModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function srsRate(ok) {
    if (!srsSession || srsSession.rated !== null) return;
    var cur = srsSession.queue[srsSession.idx];
    if (!cur) return;
    var s = srsLoad();
    var it = s.items[cur.id];
    if (!it) return;
    var today = todayStr();
    it.seen = (Number(it.seen) || 0) + 1;
    if (ok) {
      it.right = (Number(it.right) || 0) + 1;
      it.box = Math.min((Number(it.box) || 0) + 1, SRS_DAYS.length - 1);
      it.due = ymdShift(today, SRS_DAYS[it.box]);
    } else {
      it.wrong = (Number(it.wrong) || 0) + 1;
      it.box = 0;
      it.due = ymdShift(today, SRS_DAYS[0]);
    }
    s.day = { date: today, count: (s.day.count || 0) + 1 };
    srsPersist();
    srsSession.rated = ok ? 'good' : 'bad';
    srsSession.nextDays = SRS_DAYS[it.box];
    srsSession.reviewed += 1;
    if (ok) srsSession.correct += 1;
    renderSrs();
    refreshSrsButtons();
    renderQuest();
    questStep('save');
  }
  function srsNext() {
    if (!srsSession || srsSession.rated === null) return;
    if (srsSession.idx + 1 < srsSession.queue.length) {
      srsSession.idx += 1; srsSession.revealed = false; srsSession.rated = null;
      renderSrs();
      return;
    }
    srsSession.done = true;
    renderSrs();
  }
  function renderSrs() {
    var host = $('#srsStage');
    if (!host || !srsSession) return;
    var ss = srsSession;
    if (ss.queue.length === 0 && !ss.done) {
      if (ss.limitHit) {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🧊</div>' +
          '<h3>' + esc(fmt(t('srsDue'), { n: ss.totalDue })) + '</h3>' +
          '<p>' + esc(fmt(t('srsLimit'), { n: SRS_FREE_PER_DAY })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      } else {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🔁</div>' +
          '<h3>' + esc(t('srsEmptyTitle')) + '</h3>' +
          '<p>' + esc(t('srsEmptyBody')) + '</p>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      }
      return;
    }
    if (ss.done) {
      var extra = ss.totalDue > ss.queue.length && !isPro()
        ? '<p class="srs-limit-note">' + esc(fmt(t('srsLimit'), { n: ss.reviewed })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>'
        : '<button class="btn-secondary" type="button" data-srs-reopen="1">' + esc(t('srsMore')) + '</button>';
      host.innerHTML = '<div class="srs-done">' +
        '<div class="srs-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('srsDoneTitle')) + '</h3>' +
        '<p>' + esc(fmt(t('srsDoneBody'), { n: ss.reviewed })) + '</p>' +
        '<div class="srs-done-actions">' + extra + '</div>' +
        '<button class="btn-ink" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
      '</div>';
      return;
    }
    var cur = ss.queue[ss.idx];
    var d = srsDisplay(cur);
    var front = esc(d.ko || '');
    var totalNote = fmt(t('srsTotal'), { n: Object.keys(srsState.items).length });
    var top = '<div class="srs-top">' +
        '<span class="srs-prog" id="srsProgress">' + esc(fmt(t('srsProgress'), { i: ss.idx + 1, n: ss.queue.length })) + '</span>' +
        '<span class="srs-total">' + esc(totalNote) + '</span>' +
      '</div>' +
      '<div class="srs-card">' +
        '<div class="srs-card-top">' +
          '<span class="chip srs-src">' + esc(srsSrcLabel(d.src)) + '</span>' +
          '<span class="chip pat-num">' + esc(fmt(t('srsStep'), { b: Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length), d: SRS_DAYS[Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length - 1)] })) + '</span>' +
        '</div>' +
        '<h3 class="srs-ko notranslate" lang="en" translate="no">' + front + '</h3>' +
        '<div class="srs-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + front + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + front + '" data-rate="0.8">' + esc(t('slow')) + '</button>' +
        '</div>';
    if (!ss.revealed) {
      top += '<p class="srs-hint">' + esc(t('srsFront')) + '</p>' +
        '<button class="btn-primary big" type="button" data-srs-show="1">' + esc(t('srsShow')) + '</button>';
    } else {
      top += (d.rom ? '<p class="srs-rom phonetic notranslate" translate="no">' + esc(d.rom) + '</p>' : '') +
        '<p class="srs-mean notranslate" translate="no">' + esc(d.meaning || '') + '</p>';
      if (ss.rated === null) {
        top += '<div class="srs-rate">' +
          '<button class="btn-primary" type="button" data-srs-good="1">' + esc(t('srsGood')) + '</button>' +
          '<button class="btn-secondary" type="button" data-srs-bad="1">' + esc(t('srsForgot')) + '</button>' +
        '</div>';
      } else {
        top += '<p class="srs-fb ' + (ss.rated === 'good' ? 'is-good' : 'is-bad') + '" id="srsFb">' +
          esc(ss.rated === 'good' ? fmt(t('srsNext'), { n: ss.nextDays }) : t('srsWrongNote')) + '</p>' +
          '<button class="btn-primary big" type="button" data-srs-next="1">' + esc(t('tqNext')) + '</button>';
      }
    }
    top += '</div>';
    host.innerHTML = top;
  }

  /* ───────── 🌡️ Vibe Lab Quiz — active quiz on the 50 Vibe sets ───────── */
  function toneSets() { return vibeData().items; }
  function toneById(id) { return vbById(id); }
  function ensureTone(cb) { if (cb) cb(); }
  function toneLvName(lv) { return t(lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'); }
  function toneLvSub(lv) { return t(lv === 0 ? 'vibeLvCasualSub' : lv === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub'); }
  function toneCatLabel(cid) { var c = vibeCat(cid); return (c ? c.icon : '🌡️') + ' ' + (c ? pickL(c, 'name') : cid); }
  function tqHash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function tqRng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function tqShuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function readTqDay() {
    var d = null;
    try { d = JSON.parse(store.get(LS_TQ) || 'null'); } catch (e) { d = null; }
    if (d && d.date === todayStr()) {
      return { date: d.date, count: Math.max(0, Number(d.count) || 0), correct: Math.max(0, Number(d.correct) || 0), best: Math.max(0, Number(d.best) || 0) };
    }
    return { date: todayStr(), count: 0, correct: 0, best: 0 };
  }
  function writeTqDay(d) { store.set(LS_TQ, JSON.stringify(d)); }
  function tqBuildQueue(practice) {
    var sets = toneSets();
    if (!sets.length) return [];
    var seedStr = todayStr() + (practice ? ':p' + Date.now() + Math.floor(Math.random() * 1e6) : '');
    var rng = tqRng(tqHash(seedStr));
    var idxs = [];
    for (var i = 0; i < sets.length; i++) idxs.push(i);
    idxs = tqShuffle(idxs, rng);
    var out = [];
    for (var k = 0; k < TQ_DAILY; k++) {
      var set = sets[idxs[k % idxs.length]];
      var mode = (k % 2 === 0) ? 'temp' : 'say';
      var target = Math.floor(rng() * 3) % 3;
      var opts = mode === 'say' ? tqShuffle([0, 1, 2], rng) : [0, 1, 2];
      out.push({ set: set, mode: mode, target: target, opts: opts, key: set.id + ':' + target });
    }
    return out;
  }
  function tqOptionLevel(q, i) { return q.mode === 'say' ? q.opts[i] : i; }
  function tqIsCorrect(q, i) { return tqOptionLevel(q, i) === q.target; }
  function tqSnapshot(q) {
    var part = (q.set.levels || [])[q.target] || {};
    return { id: 'vb:' + q.set.id + ':' + TONE_LEVELS[q.target], ko: part.t || '', rom: '', meaning: part.note || '', src: 'vibe' };
  }
  function openVibeLab() {
    ensureTone(function () { tqStart(false); });
  }
  function tqStart(practice) {
    if (!$('#srsModal').hidden) closeModal('srsModal');
    if (!$('#proModal').hidden) closeModal('proModal');
    stopLoop(true);
    var day = readTqDay();
    var pro = isPro();
    if (!pro && !practice && day.count >= TQ_DAILY) {
      tqState = { gated: true, practice: false, day: day };
    } else {
      var isPractice = !!practice || (pro && day.count >= TQ_DAILY);
      var queue = tqBuildQueue(isPractice);
      var startIdx = (!isPractice && day.count < TQ_DAILY) ? Math.min(day.count, Math.max(0, queue.length - 1)) : 0;
      tqState = {
        gated: false, practice: isPractice, queue: queue, idx: startIdx, picked: -1, answered: false,
        correct: (!isPractice ? day.correct : 0), saved: {}, done: false, day: day
      };
    }
    $('#vibeLabModal').hidden = false;
    document.body.classList.add('modal-open');
    renderTq();
    var c = $('#vibeLabModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function tqPick(i) {
    if (!tqState || tqState.gated || tqState.done || tqState.answered) return;
    var q = tqState.queue[tqState.idx];
    if (!q || i < 0 || i > 2) return;
    var ok = tqIsCorrect(q, i);
    tqState.picked = i;
    tqState.answered = true;
    if (ok) tqState.correct += 1;
    if (!tqState.practice) {
      var day = readTqDay();
      day.count += 1;
      if (ok) day.correct += 1;
      writeTqDay(day);
      tqState.day = day;
    }
    if (!ok) srsAdd(tqSnapshot(q), { wrong: true, toast: t('tqWrongAdded') });
    renderTq();
  }
  function tqSaveSet() {
    if (!tqState || tqState.gated || tqState.done) return;
    var q = tqState.queue[tqState.idx];
    if (!q) return;
    srsAdd(tqSnapshot(q), { toast: t('tqSaveToast') });
    tqState.saved[q.key] = true;
    renderTq();
  }
  function tqNext() {
    if (!tqState || tqState.gated || tqState.done || !tqState.answered) return;
    if (tqState.idx + 1 < tqState.queue.length) {
      tqState.idx += 1; tqState.picked = -1; tqState.answered = false;
      renderTq();
      return;
    }
    tqState.done = true;
    if (!tqState.practice) {
      var day = readTqDay();
      day.best = Math.max(day.best, tqState.correct);
      writeTqDay(day);
      tqState.day = day;
    }
    if (tqState.correct >= tqState.queue.length) launchConfetti();
    questStep('quiz');
    renderTq();
  }
  function tqPracticeMore() {
    if (!isPro()) { openPro('tonequiz'); return; }
    tqStart(true);
  }
  function tqLevelBadge(lv) {
    return '<span class="tq-lv lv' + lv + '"><span aria-hidden="true">' + TONE_ICONS[lv] + '</span> ' + esc(toneLvName(lv)) +
      ' · <span class="notranslate" lang="en" translate="no">' + TONE_KO[lv] + '</span></span>';
  }
  function tqCompareRow(q, lv) {
    var cur = (q.set.levels || [])[lv] || {};
    var sent = esc(cur.t || '');
    var on = lv === q.target;
    return '<div class="tq-cmp-row lv' + lv + (on ? ' is-target' : '') + '">' +
      '<div class="tq-cmp-head">' + tqLevelBadge(lv) +
        '<span class="tq-mini-acts">' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="1" aria-label="' + esc(t('listen') + ': ' + sent) + '">▶ 1.0x</button>' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="0.8" aria-label="' + esc(t('slow') + ': ' + sent) + '">🐢 0.8x</button>' +
        '</span>' +
      '</div>' +
      '<p class="tq-cmp-ko notranslate" lang="en" translate="no">' + sent + '</p>' +
      '<p class="tq-cmp-en notranslate" lang="en" translate="no">' + esc(cur.note || '') + '</p>' +
    '</div>';
  }
  function renderTq() {
    var host = $('#tqStage');
    if (!host || !tqState) return;
    var st = tqState;
    if (st.gated) {
      host.innerHTML = '<div class="tq-gate">' +
        '<div class="tq-done-emoji" aria-hidden="true">🌡️</div>' +
        '<h3>' + esc(t('tqLimitTitle')) + '</h3>' +
        '<p>' + esc(t('tqLimitBody')) + '</p>' +
        '<button class="btn-primary" type="button" data-pro-open="tonequiz"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
        '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
      '</div>';
      return;
    }
    if (st.done) {
      var total = st.queue.length;
      var pracLabel = t('tqPractice').replace(/\s*[（(]Pro[)）]\s*/, '');
      host.innerHTML = '<div class="tq-done">' +
        '<div class="tq-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('tqDoneTitle')) + '</h3>' +
        '<p class="tq-score">' + esc(fmt(t('tqDoneScore'), { s: st.correct, n: total })) + '</p>' +
        '<p class="tq-best">' + esc(fmt(t('tqDoneBest'), { n: st.practice ? st.correct : (st.day.best || st.correct) })) + '</p>' +
        '<div class="tq-done-actions">' +
          '<button class="btn-primary" type="button" data-tq-practice="1">' + esc(pracLabel) + '</button>' +
          '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
        '</div>' +
      '</div>';
      return;
    }
    var q = st.queue[st.idx];
    if (!q) return;
    var set = q.set;
    var num = '#' + String(parseInt(String(set.id).split('-')[1], 10) || 0).padStart(3, '0');
    var sitEn = esc(set.scene || '');
    var html = '<div class="tq-top">' +
        '<span class="tq-prog" id="tqProgress">' + esc(fmt(t('tqProgress'), { i: st.idx + 1, n: st.queue.length })) + '</span>' +
        '<span class="tq-daily">' + esc(st.practice ? '👑 Pro' : fmt(t('tqDaily'), { n: st.day.count })) + '</span>' +
      '</div>' +
      '<div class="tq-sit">' +
        '<div class="tq-chips"><span class="chip pat-num">' + esc(num) + '</span><span class="chip sit-chip">' + esc(toneCatLabel(set.cat)) + '</span></div>' +
        '<p class="tq-sit-en tq-sit-main notranslate" lang="en" translate="no">' + sitEn + '</p>' +
      '</div>';
    var optsHTML = '';
    if (q.mode === 'temp') {
      var sent = (set.levels || [])[q.target] || {};
      var sentT = esc(sent.t || '');
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQTemp')) + '</p>' +
        '<p class="tq-q-ko notranslate" lang="en" translate="no">' + sentT + '</p>' +
        '<div class="tq-q-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + sentT + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + sentT + '" data-rate="0.8" aria-label="' + esc(t('slow')) + '">🐢 0.8x</button>' +
        '</div>' +
      '</div>';
      for (var i = 0; i < 3; i++) {
        var cls = 'tq-opt lv' + i;
        var mark = '';
        if (st.answered) {
          if (i === q.target) { cls += ' is-correct'; mark = '✓'; }
          else if (i === st.picked) { cls += ' is-wrong'; mark = '✕'; }
          else cls += ' is-dim';
        }
        optsHTML += '<button class="' + cls + '" type="button" data-tq-pick="' + i + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ico" aria-hidden="true">' + TONE_ICONS[i] + '</span>' +
          '<span class="tq-opt-txt"><b>' + esc(toneLvName(i)) + '</b><small>' + esc(toneLvSub(i)) + '</small></span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + mark + '</span>' +
        '</button>';
      }
    } else {
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQPick')) + '</p>' +
        '<p class="tq-q-target">' + tqLevelBadge(q.target) + '</p>' +
      '</div>';
      for (var j = 0; j < 3; j++) {
        var lv = q.opts[j];
        var part = (set.levels || [])[lv] || {};
        var ocls = 'tq-opt tq-opt-say lv' + lv;
        var omark = '';
        if (st.answered) {
          if (lv === q.target) { ocls += ' is-correct'; omark = '✓'; }
          else if (j === st.picked) { ocls += ' is-wrong'; omark = '✕'; }
          else ocls += ' is-dim';
        }
        optsHTML += '<button class="' + ocls + '" type="button" data-tq-pick="' + j + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ko notranslate" lang="en" translate="no">' + esc(part.t || '') + '</span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + omark + '</span>' +
        '</button>';
      }
    }
    html += '<div class="tq-opts" role="group" aria-label="' + esc(t('tqTitle')) + '">' + optsHTML + '</div>';
    if (st.answered) {
      var wasOk = st.picked >= 0 && tqIsCorrect(q, st.picked);
      var targetPart = (set.levels || [])[q.target] || {};
      var savedOn = !!st.saved[q.key] || srsHas(tqSnapshot(q).id);
      html += '<div class="tq-fb ' + (wasOk ? 'is-good' : 'is-bad') + '" id="tqFb" aria-live="polite">' +
        '<p class="tq-fb-head">' + esc(wasOk ? ('✅ ' + t('tqCorrect')) : ('💡 ' + t('tqWrong'))) + '</p>' +
        (wasOk ? '' : '<p class="tq-fb-answer"><b>' + esc(toneLvName(q.target)) + ' · ' + esc(TONE_KO[q.target]) + '</b> — <span class="notranslate" lang="en" translate="no">' + esc(targetPart.t || '') + '</span></p>') +
        '<div class="tq-why">' +
          '<span class="tq-why-tag">' + esc(t('tqWhy')) + '</span>' +
          '<p class="tq-why-line">' + esc(toneLvName(q.target)) + ' (' + esc(TONE_KO[q.target]) + ') — ' + esc(toneLvSub(q.target)) + '</p>' +
          '<p class="tq-why-note notranslate" lang="en" translate="no">' + esc(targetPart.note || '') + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="tq-cmp">' + [0, 1, 2].map(function (lv) { return tqCompareRow(q, lv); }).join('') + '</div>' +
      '<div class="tq-actions">' +
        '<button class="act act-srs tq-save' + (savedOn ? ' is-added' : '') + '" type="button" data-tq-save="1" aria-pressed="' + (savedOn ? 'true' : 'false') + '">' + esc(savedOn ? t('tqSavedSet') : t('tqSaveSet')) + '</button>' +
        '<button class="btn-primary tq-next" type="button" data-tq-next="1">' + esc(st.idx + 1 >= st.queue.length ? t('tqSeeResult') : t('tqNext')) + '</button>' +
      '</div>';
    }
    host.innerHTML = html;
  }

  /* ── "+ Review" button markup reused on cards ── */
  function srsBtnHTML(id, cls) {
    var on = srsHas(id);
    return '<button class="' + (cls || 'act act-srs') + ' srs-add' + (on ? ' is-added' : '') + '" type="button" data-srs-add="' + esc(id) + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(t('srsAddAria')) + '">' + esc(on ? t('srsAdded') : t('srsAdd')) + '</button>';
  }

  /* ═══════════════ QUIZ ═══════════════ */
  var LEVELS = [
    { id: 'lv1', n: 1, icon: '📚', tint: 'sky', nameKey: 'quizLv1Name', descKey: 'quizLv1Desc', kind: 'vocab' },
    { id: 'lv2', n: 2, icon: '☕', tint: 'coral', nameKey: 'quizLv2Name', descKey: 'quizLv2Desc', kind: 'cafe' },
    { id: 'lv3', n: 3, icon: '🧳', tint: 'sand', nameKey: 'quizLv3Name', descKey: 'quizLv3Desc', kind: 'travel' },
    { id: 'lv4', n: 4, icon: '🌍', tint: 'pink', nameKey: 'quizLv4Name', descKey: 'quizLv4Desc', kind: 'regional' },
    { id: 'lv5', n: 5, icon: '📖', tint: 'violet', nameKey: 'quizLv5Name', descKey: 'quizLv5Desc', kind: 'textbook' }
  ];
  var QN = 8;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function sample(arr, n) { return shuffle(arr).slice(0, n); }
  function loadQuizBest() {
    try { return JSON.parse(store.get(LS.quiz) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveQuizBest(id, score, total) {
    var b = loadQuizBest();
    if (!b[id] || score > b[id].s) b[id] = { s: score, n: total };
    store.set(LS.quiz, JSON.stringify(b));
  }

  function phraseQuiz(pool) {
    var qs = [];
    var picks = sample(pool, QN);
    picks.forEach(function (it) {
      var cat = survCat(it.cat);
      var others = sample(pool.filter(function (x) { return x.id !== it.id && x.en !== it.en; }), 3);
      var opts = shuffle([it.en].concat(others.map(function (x) { return x.en; })));
      qs.push({
        big: '', bigSub: '', bigLang: '',
        prompt: t('quizPromptPhrase'),
        promptSub: (cat ? cat.icon + ' ' + pickL(cat, 'name') : '') + ' · ' + it.tip,
        options: opts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
        correct: opts.indexOf(it.en),
        explain: it.en + ' — ' + it.tip,
        snap: { id: 's:' + it.id, ko: it.en, rom: '', meaning: it.tip, src: 'survival' }
      });
    });
    return qs;
  }

  function buildQuiz(level) {
    var kind = level.kind;
    var qs = [];
    if (kind === 'vocab') {
      var all = vocabData().items;
      var picks = sample(all, QN);
      picks.forEach(function (it, i) {
        if (i % 2 === 0) {
          var others = sample(all.filter(function (x) { return x.id !== it.id && vocMeaning(x) !== vocMeaning(it); }), 3);
          var mOpts = shuffle([vocMeaning(it)].concat(others.map(vocMeaning)));
          qs.push({
            big: it.w, bigSub: it.say, bigLang: 'en',
            prompt: t('quizPromptMeaning'), promptSub: it.tip,
            options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
            correct: mOpts.indexOf(vocMeaning(it)),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        } else {
          var wOthers = sample(all.filter(function (x) { return x.id !== it.id && x.w !== it.w; }), 3);
          var wOpts = shuffle([it.w].concat(wOthers.map(function (x) { return x.w; })));
          qs.push({
            big: '', bigSub: '', bigLang: '',
            prompt: fmt('quizPromptWord', { m: vocMeaning(it) }), promptSub: '',
            options: wOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
            correct: wOpts.indexOf(it.w),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        }
      });
      return qs;
    }
    if (kind === 'cafe' || kind === 'travel') {
      var catIds = kind === 'cafe' ? ['cafe', 'restaurant', 'shopping'] : ['airport', 'immigration', 'hotel', 'taxi', 'emergency'];
      var pool = survival().items.filter(function (x) { return catIds.indexOf(x.cat) !== -1; });
      return phraseQuiz(pool);
    }
    if (kind === 'regional') {
      var rItems = regionalData().items;
      var rPicks = sample(rItems, QN);
      rPicks.forEach(function (it) {
        var reg = regionalRegion(it.region);
        var same = rItems.filter(function (x) { return x.region === it.region && x.id !== it.id && x.other !== it.other; });
        var others = sample(same, 3);
        var rOpts = shuffle([it.other].concat(others.map(function (x) { return x.other; })));
        qs.push({
          big: it.us, bigSub: it.scene, bigLang: 'en',
          prompt: fmt('quizPromptRegional', { r: reg ? pickL(reg, 'name') : it.region }), promptSub: '',
          options: rOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: rOpts.indexOf(it.other),
          explain: it.other + ' — ' + it.note,
          snap: { id: 'rg:' + it.id, ko: it.other, rom: '', meaning: it.us + ' — ' + it.note, src: 'regional' }
        });
      });
      return qs;
    }
    if (kind === 'textbook') {
      var aItems = textbookData().items;
      var aPicks = sample(aItems, QN);
      aPicks.forEach(function (it) {
        var others = sample(aItems.filter(function (x) { return x.id !== it.id && x.real !== it.real; }), 3);
        var tOpts = shuffle([it.real].concat(others.map(function (x) { return x.real; })));
        qs.push({
          big: it.textbook, bigSub: it.scene, bigLang: 'en',
          prompt: t('quizPromptTextbook'), promptSub: '',
          options: tOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: tOpts.indexOf(it.real),
          explain: it.real + ' — ' + it.note,
          snap: { id: 'tb:' + it.id, ko: it.real, rom: '', meaning: it.textbook + ' (textbook) — ' + it.note, src: 'textbook' }
        });
      });
      return qs;
    }
    return qs;
  }

  function renderQuiz() {
    if (!$('#panel-quiz')) return;
    var view = state.quiz.view;
    var lvBox = $('#quizLevels'), playBox = $('#quizPlay'), resBox = $('#quizResult');
    if (lvBox) lvBox.hidden = view !== 'levels';
    if (playBox) playBox.hidden = view !== 'play';
    if (resBox) resBox.hidden = view !== 'result';
    if (view === 'levels') renderQuizLevels();
    else if (view === 'play') renderQuizQuestion();
    else renderQuizResult();
  }
  function renderQuizLevels() {
    var box = $('#quizLevels');
    if (!box) return;
    var best = loadQuizBest();
    var html = '<div class="panel-head"><h2>' + esc(t('quizTitle')) + '</h2><p>' + esc(t('quizSub')) + '</p></div><div class="quiz-levels">';
    LEVELS.forEach(function (lv) {
      var b = best[lv.id];
      html += '<button class="quiz-lv ql-' + lv.tint + '" type="button" data-quiz-start="' + lv.id + '">' +
        '<span class="ql-ico">' + lv.icon + '</span>' +
        '<span class="ql-main">' +
          '<span class="ql-top"><span class="ql-badge">' + esc(fmt('quizLvBadge', { n: lv.n })) + '</span>' +
          '<span class="ql-best' + (b ? ' is-done' : '') + '">' + (b ? esc(fmt('quizBest', { s: b.s, n: b.n })) : esc(t('quizNoBest'))) + '</span></span>' +
          '<b class="ql-name">' + esc(t(lv.nameKey)) + '</b>' +
          '<small class="ql-desc">' + esc(t(lv.descKey)) + '</small>' +
        '</span>' +
        '<span class="ql-go" aria-hidden="true">›</span>' +
      '</button>';
    });
    html += '</div>';
    box.innerHTML = html;
  }

  function startQuiz(levelId) {
    if (!vocabReady()) { loadVocabChunks(function () { startQuiz(levelId); }); return; }
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === levelId) lv = x; });
    if (!lv) return;
    state.quiz.view = 'play';
    state.quiz.level = lv.id;
    state.quiz.qs = buildQuiz(lv);
    state.quiz.idx = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;
    state.quiz.chosen = -1;
    renderQuiz();
  }

  function renderQuizQuestion() {
    var box = $('#quizPlay');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    var q = state.quiz.qs[state.quiz.idx];
    if (!lv || !q) { state.quiz.view = 'levels'; renderQuiz(); return; }
    var total = state.quiz.qs.length;
    var pct = Math.round((state.quiz.idx / total) * 100);
    var keys = ['A', 'B', 'C', 'D'];
    var html = '<div class="qz-top">' +
      '<button class="qz-back" type="button" data-quiz-back aria-label="Back">←</button>' +
      '<span class="qz-badge ql-' + lv.tint + '">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</span>' +
      '<span class="qz-score">' + esc(fmt('quizScore', { s: state.quiz.score })) + '</span>' +
    '</div>' +
    '<div class="qz-progress"><span style="width:' + pct + '%"></span></div>' +
    '<div class="qz-meta"><span>' + esc(fmt('quizQof', { i: state.quiz.idx + 1, n: total })) + '</span></div>' +
    '<section class="qz-card">' +
      (q.big ? '<div class="qz-big notranslate" lang="en" translate="no">' + esc(q.big) + '</div>' : '') +
      (q.bigSub ? (q.bigLang === 'en'
          ? '<div class="qz-bigsub notranslate" lang="en" translate="no">' + esc(q.bigSub) + '</div>'
          : '<div class="qz-bigsub" lang="' + esc(state.lang) + '">' + esc(q.bigSub) + '</div>') : '') +
      '<p class="qz-prompt">' + esc(q.prompt) + '</p>' +
      (q.promptSub ? '<p class="qz-promptsub">' + esc(q.promptSub) + '</p>' : '') +
      '<div class="qz-opts">' +
        q.options.map(function (o, i) {
          var cls = 'qz-opt';
          if (state.quiz.answered) {
            if (i === q.correct) cls += ' is-correct';
            else if (i === state.quiz.chosen) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          return '<button class="' + cls + '" type="button" data-qz-opt="' + i + '"' + (state.quiz.answered ? ' disabled' : '') + '>' +
            '<span class="qz-key">' + keys[i] + '</span>' +
            '<span class="qz-opt-main' + (o.lang ? ' notranslate" lang="en" translate="no' : '') + '">' + esc(o.main) + '</span>' +
            (o.sub ? '<span class="qz-opt-sub">' + esc(o.sub) + '</span>' : '') +
          '</button>';
        }).join('') +
      '</div>' +
    '</section>';
    if (state.quiz.answered) {
      var ok = state.quiz.chosen === q.correct;
      html += '<div class="qz-feedback ' + (ok ? 'is-ok' : 'is-no') + '">' +
        '<b>' + esc(ok ? t('quizCorrect') : t('quizWrong')) + '</b>' +
        '<p class="notranslate" lang="en" translate="no">' + esc(q.explain) + '</p>' +
        '<button class="btn-primary qz-next" type="button" data-quiz-next>' + esc(state.quiz.idx + 1 >= total ? t('quizSeeResult') : t('quizNext')) + '</button>' +
      '</div>';
    } else {
      html += '<div class="qz-feedback qz-feedback-empty" aria-hidden="true"></div>';
    }
    box.innerHTML = html;
  }

  function quizRank(ratio) {
    if (ratio >= 1) return { emoji: '🏆', text: t('quizRankPerfect') };
    if (ratio >= 0.75) return { emoji: '🌟', text: t('quizRankGreat') };
    if (ratio >= 0.5) return { emoji: '🧳', text: t('quizRankGood') };
    return { emoji: '🌱', text: t('quizRankLow') };
  }
  function quizMsg(ratio) {
    if (ratio >= 1) return t('quizResultPerfect');
    if (ratio >= 0.75) return t('quizResultGreat');
    if (ratio >= 0.5) return t('quizResultGood');
    return t('quizResultTry');
  }

  function renderQuizResult() {
    var box = $('#quizResult');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var idx = LEVELS.indexOf(lv);
    var next = idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
    var dots = '';
    for (var i = 0; i < total; i++) dots += '<span class="qz-dot' + (i < score ? ' is-on' : '') + '"></span>';
    box.innerHTML = '<div class="panel-head"><h2>' + esc(t('quizResultTitle')) + '</h2></div>' +
      '<section class="qz-rescard ql-' + lv.tint + '">' +
        '<div class="qz-res-emoji">' + rank.emoji + '</div>' +
        '<div class="qz-res-rank">' + esc(rank.text) + '</div>' +
        '<div class="qz-res-level">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</div>' +
        '<div class="qz-res-score">' + esc(fmt('quizResultScore', { s: score, n: total })) + '</div>' +
        '<div class="qz-dots">' + dots + '</div>' +
        '<p class="qz-res-msg">' + esc(quizMsg(ratio)) + '</p>' +
      '</section>' +
      '<div class="qz-res-acts">' +
        '<button class="btn-primary big" type="button" data-quiz-share>📤 ' + esc(t('quizShare')) + '</button>' +
        '<button class="btn-ghost big" type="button" data-quiz-start="' + lv.id + '">🔄 ' + esc(t('quizPlayAgain')) + '</button>' +
        (next ? '<button class="btn-ghost big" type="button" data-quiz-start="' + next.id + '">' + esc(t('quizNextLevel')) + '</button>' : '') +
        '<button class="btn-ghost big" type="button" data-quiz-back>' + esc(t('quizAllLevels')) + '</button>' +
      '</div>';
  }

  function shareResult() {
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var text = '🇺🇸 ' + t('quizShareTitle') + '\n' +
      fmt('quizShareLine', { lv: fmt('quizLvBadge', { n: lv.n }), name: t(lv.nameKey), s: score, n: total }) + '\n' +
      rank.emoji + ' ' + rank.text;
    function copied() { showToast(t('quizShareCopied')); }
    try {
      if (navigator.share) {
        navigator.share({ title: t('quizShareTitle'), text: text }).catch(function () {});
        return;
      }
    } catch (e) {}
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied, function () { fallbackCopy(text); });
        return;
      }
    } catch (e) {}
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(t('quizShareCopied'));
    } catch (e) {}
  }

  /* ═══════════════ 🔍 GLOBAL INSTANT SEARCH (all tabs at once) ═══════════════ */
  var GS_ORDER = ['pron', 'vocab', 'vibe', 'rizz', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors', 'drama'];
  var GS_BADGE = { pron: 'gsPron', vocab: 'gsVocab', vibe: 'gsVibe', rizz: 'gsRizz', patterns: 'gsPatterns', survival: 'gsSurvival', regional: 'gsRegional', textbook: 'gsTextbook', business: 'gsBusiness', humor: 'gsHumor', literal: 'gsLiteral', connectors: 'gsConnectors', drama: 'gsDrama' };
  var GS_TAB = { pron: 'pron', vocab: 'vocab', vibe: 'vibe', rizz: 'vibe', patterns: 'patterns', survival: 'survival', regional: 'regional', textbook: 'textbook', business: 'business', humor: 'humor', literal: 'literal', connectors: 'connectors', drama: 'drama' };
  var gsCache = null, gsFp = '';
  function gsFingerprint() {
    function n(fn) { try { var d = fn(); return d && d.items ? d.items.length : 0; } catch (e) { return 0; } }
    var V = window.MALPOP_EN_VOCAB || {};
    return [n(pronData), n(vocabData), (V.counts && V.counts.total) || 0, n(vibeData), n(rizzData), n(patternsData), n(survival), n(regionalData), n(textbookData), n(businessData), n(humorData), n(literalData), n(connectorsData), n(dramaData)].join('|');
  }
  function gsRefresh() { gsCache = null; gsFp = ''; return gsIndex(); }
  function gsL(obj, base) {
    if (!obj) return '';
    var out = [];
    for (var i = 0; i < LANGS.length; i++) { var v = obj[base + '_' + LANGS[i]]; if (v) out.push(v); }
    return out.join(' ');
  }
  function gsIndex() {
    var fp = gsFingerprint();
    if (gsCache && gsFp === fp) return gsCache;
    var idx = [];
    function add(key, id, main, py, meaning, speak, lang, extra) {
      idx.push({ key: key, id: id, main: main || '', pinyin: py || '', meaning: meaning || '', speak: speak || main || '', lang: lang || 'en-US',
                 hay: norm([main || '', py || '', meaning || '', extra || ''].join(' ')) });
    }
    pronData().items.forEach(function (it) {
      var g = pronGroup(it.g);
      add('pron', it.id, it.head, it.say, pronMeanText(it), it.head.split(' · ')[0], 'en-US',
          it.ipa + ' ' + (it.tip || '') + ' ' + (it.mean || '') + ' ' + gsL(it, 'tip') + ' ' + gsL(it, 'mean') + ' ' + it.ex.join(' ') + ' ' + (g ? gsL(g, 'name') : ''));
    });
    vocabData().items.forEach(function (it) {
      var c = vocCat(it.cat);
      add('vocab', it.id, it.w, it.say, vocMeaning(it), it.w, 'en-US',
          gsL(it, 'm') + ' ' + it.ex + ' ' + it.tip + ' ' + it.pos + ' ' + (c ? gsL(c, 'name') : ''));
    });
    vibeData().items.forEach(function (it) {
      var c = vibeCat(it.cat), L = it.levels[1] || it.levels[0];
      var extra = it.scene + ' ' + (c ? gsL(c, 'name') : '') + ' ' + it.levels.map(function (x) { return x.t + ' ' + x.note; }).join(' ');
      add('vibe', it.id, L.t, '', L.note, L.t, 'en-US', extra);
    });
    rizzData().items.forEach(function (it) {
      var g = rizzGroup(it.group);
      add('rizz', it.id, it.line, '', it.use, it.line, 'en-US', it.use + ' ' + (g ? gsL(g, 'name') : ''));
    });
    patternsData().items.forEach(function (it) {
      var lv = patLevel(it.level), e0 = (it.ex && it.ex[0]) || { h: it.formula, n: it.nuance };
      var extra = it.formula + ' ' + it.slot + ' ' + it.nuance + ' ' + (lv ? gsL(lv, 'name') : '') + ' ' +
        (it.ex || []).map(function (e) { return e.h + ' ' + e.n; }).join(' ');
      add('patterns', it.id, e0.h, '', e0.n, e0.h, 'en-US', extra);
    });
    survival().items.forEach(function (it) {
      var c = survCat(it.cat);
      add('survival', it.id, it.en, '', it.tip, it.en, 'en-US', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    regionalData().items.forEach(function (it) {
      var r = regionalRegion(it.region);
      add('regional', it.id, it.us, '', it.other, it.us, 'en-US',
          it.other + ' ' + it.scene + ' ' + it.note + ' ' + (r ? gsL(r, 'name') : ''));
    });
    textbookData().items.forEach(function (it) {
      add('textbook', it.id, it.real, '', it.textbook, it.real, 'en-US', it.textbook + ' ' + it.scene + ' ' + it.note);
    });
    businessData().items.forEach(function (it) {
      var c = bizCat(it.cat);
      add('business', it.id, it.en, '', bizTipText(it), it.en, 'en-US', gsL(it, 'tip') + ' ' + (c ? gsL(c, 'name') : ''));
    });
    humorData().items.forEach(function (it) {
      var c = humCat(it.cat);
      add('humor', it.id, it.en, '', it.real, it.en, 'en-US', it.literal + ' ' + it.real + ' ' + it.nunchi + ' ' + (c ? gsL(c, 'name') : ''));
    });
    literalData().items.forEach(function (it) {
      var c = litCat(it.cat);
      add('literal', it.id, it.right, '', it.wrong + ' → ' + it.why, it.right, 'en-US', it.wrong + ' ' + it.meaning + ' ' + it.why + ' ' + (c ? gsL(c, 'name') : ''));
    });
    connectorsData().items.forEach(function (it) {
      var c = connCat(it.cat);
      add('connectors', it.id, it.en, '', connEasyText(it), it.ex, 'en-US', it.ex + ' ' + it.easy + ' ' + gsL(it, 'easy') + ' ' + (it.ko || '') + ' ' + (c ? gsL(c, 'name') : ''));
    });
    dramaData().items.forEach(function (it) {
      var c = drCat(it.cat);
      add('drama', it.id, it.en, it.say, drMeaningText(it), it.en, 'en-US',
          it.en + ' ' + it.say + ' ' + it.meaning + ' ' + gsL(it, 'meaning') + ' ' + it.sit + ' ' + gsL(it, 'sit') + ' ' + (c ? gsL(c, 'name') : ''));
    });
    gsCache = idx; gsFp = fp;
    return idx;
  }
  function gsRender() {
    var box = $('#gsResults'), meta = $('#gsMeta');
    if (!box) return;
    var q = norm(state.gsQuery);
    if (!q) {
      box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchStart')) + '</p>';
      if (meta) meta.textContent = '';
      return;
    }
    var idx = gsIndex(), hits = [];
    for (var i = 0; i < idx.length; i++) if (idx[i].hay.indexOf(q) !== -1) hits.push(idx[i]);
    if (meta) meta.textContent = hits.length ? fmt('gsearchHint', { n: hits.length }) : '';
    if (!hits.length) { box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchEmpty')) + '</p>'; return; }
    box.innerHTML = GS_ORDER.map(function (key) {
      var items = hits.filter(function (h) { return h.key === key; });
      if (!items.length) return '';
      var show = items.slice(0, 10);
      return '<section class="gs-group" data-gs-group="' + esc(key) + '">' +
        '<div class="gs-ghead"><span class="gs-badge gs-' + esc(key) + '">' + esc(t(GS_BADGE[key])) + '</span><span class="gs-gcount">' + items.length + '</span></div>' +
        show.map(function (h) {
          return '<div class="gs-item" data-id="' + esc(h.id) + '" data-gs-key="' + esc(h.key) + '">' +
            '<div class="gs-main">' +
              '<div class="gs-zh notranslate" lang="en" translate="no">' + esc(h.main) + '</div>' +
              (h.pinyin ? '<div class="gs-py notranslate" translate="no">' + esc(h.pinyin) + '</div>' : '') +
              '<div class="gs-mean notranslate" translate="no">' + esc(h.meaning) + '</div>' +
            '</div>' +
            '<div class="gs-acts">' +
              '<button class="gs-act" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
              '<button class="gs-act gs-slow" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
              '<button class="gs-go" type="button" data-gsearch-go="' + esc(h.key) + '">' + esc(t('gsearchGo')) + ' ›</button>' +
            '</div>' +
          '</div>';
        }).join('') +
        (items.length > show.length ? '<p class="gs-more">+' + (items.length - show.length) + ' …</p>' : '') +
      '</section>';
    }).join('');
  }
  function openGSearch() {
    var m = $('#gSearchModal');
    if (!m) return;
    m.hidden = false;
    document.body.classList.add('modal-open');
    updateMicUI();
    gsRender();
    loadVocabChunks(function () { gsRender(); });
    ensureVocabExt();
    ensureVocabExt2();
    ensureVocabExt3();
    ensurePronExt();
    ['patx', 'pat2', 'biz', 'hum', 'lit', 'con', 'con2', 'sv2', 'sv3', 'sv4a', 'sv4b', 'sv4c', 'dr'].forEach(function (k) {
      ensureData(k, function () { if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); });
    });
    var inp = $('#gSearchInput');
    if (inp) { try { inp.focus(); } catch (e) {} }
  }
  function closeGSearch() {
    var m = $('#gSearchModal');
    if (!m || m.hidden) return;
    m.hidden = true;
    if ($('#proModal').hidden && ($('#srsModal') ? $('#srsModal').hidden : true) && ($('#vibeLabModal') ? $('#vibeLabModal').hidden : true)) document.body.classList.remove('modal-open');
  }
  function gsJump(key) {
    closeGSearch();
    if (key === 'rizz') state.vibeMode = 'rizz';
    if (key === 'vocab') { state.vocCat = 'all'; state.vocQuery = ''; state.vocPage = 1; if (vocMode === 'flash') { if (vocFlashAuto) stopVocFlashAuto(); vocMode = 'list'; } vocFlashIdx = 0; vocFlashOrder = null; }
    else if (key === 'survival') { state.survCat = 'all'; state.survQuery = ''; state.survPage = 1; }
    else if (key === 'patterns') { state.patLevel = 'all'; state.patQuery = ''; state.patPage = 1; }
    else if (key === 'regional') { state.dialRegion = 'all'; state.dialOpen = null; }
    else if (key === 'pron') { state.prFilter = 'all'; }
    else if (key === 'vibe' || key === 'rizz') { state.vibeCat = 'all'; state.vibePage = 1; state.rizzGroup = 'all'; state.rizzPage = 1; }
    else if (key === 'business') { state.bzCat = 'all'; state.bzPage = 1; }
    else if (key === 'humor') { state.hmCat = 'all'; state.hmPage = 1; }
    else if (key === 'literal') { state.ltCat = 'all'; state.ltPage = 1; }
    else if (key === 'connectors') { state.gwCat = 'all'; state.gwPage = 1; }
    else if (key === 'drama') { state.drCat = 'all'; state.drPage = 1; }
    selectTab(GS_TAB[key] || key);
    window.scrollTo(0, 0);
  }


  /* ═══════════════ v1.1 · 🎙️ Pro mic voice search + 🎧 Hands-free audio loop ═══════════════ */
  var MIC_LOCALES = { ko: 'ko-KR', ja: 'ja-JP', zh: 'zh-CN', es: 'es-ES', vi: 'vi-VN', th: 'th-TH', fr: 'fr-FR', de: 'de-DE', id: 'id-ID', pt: 'pt-BR' };
  var micState = { rec: null, active: false };
  function micLocale() { return MIC_LOCALES[state.lang] || 'en-US'; }
  function micSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  function updateMicUI() {
    var b = $('#micBtn');
    if (!b) return;
    var pro = isPro();
    b.classList.toggle('is-on', micState.active);
    b.classList.toggle('is-pro', pro);
    b.setAttribute('aria-pressed', micState.active ? 'true' : 'false');
    b.setAttribute('aria-label', micState.active ? t('micStopAria') : t('micAria'));
    var lock = $('#micLock');
    if (lock) lock.hidden = pro;
    var st = $('#micStatus');
    if (st) {
      st.textContent = micState.active ? t('micListening') : t('micHint');
      st.classList.toggle('is-live', micState.active);
    }
  }
  function stopMic() {
    try { if (micState.rec) micState.rec.stop(); } catch (e) {}
    micState.active = false; micState.rec = null; updateMicUI();
  }
  function toggleMic() {
    if (!isPro()) { openPro('mic'); return; }
    if (micState.active) { stopMic(); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { showToast(t('micUnsupported')); return; }
    var rec;
    try { rec = new SR(); } catch (e) { showToast(t('micUnsupported')); return; }
    rec.lang = micLocale();
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = function (ev) {
      var txt = '';
      try { txt = String(ev.results[0][0].transcript || '').trim(); } catch (e) {}
      if (!txt) { showToast(t('micNoSpeech')); return; }
      var inp = $('#gSearchInput');
      if (inp) inp.value = txt;
      state.gsQuery = txt;
      gsRender();
      showToast(fmt('micResultToast', { q: txt }));
    };
    rec.onerror = function (ev) {
      var err = ev && ev.error;
      if (err === 'not-allowed' || err === 'service-not-allowed') showToast(t('micDenied'));
      else if (err === 'no-speech') showToast(t('micNoSpeech'));
      else if (err === 'aborted') {}
      else showToast(t('micError'));
      micState.active = false; micState.rec = null; updateMicUI();
    };
    rec.onend = function () { micState.active = false; micState.rec = null; updateMicUI(); };
    micState.rec = rec; micState.active = true; updateMicUI();
    try { rec.start(); } catch (e) { showToast(t('micError')); micState.active = false; micState.rec = null; updateMicUI(); }
  }

  /* 🎧 Hands-free audio loop — EN 1.0x → 0.8s → meaning → 0.8s → EN 0.8x → next …
     Free: 3-item taste, then the Pro sheet opens. Pro: unlimited. Bottom mini player bar. */
  var HF_GAP = 800;
  var HF_TRIAL = 3;
  var hf = { active: false, token: 0, timer: 0, list: [], idx: 0, kind: '', trial: false };
  function hfList(kind) {
    if (kind === 'vocab') {
      return vocFiltered().map(function (it) { return { main: it.w, en: it.ex, mean: vocMeaning(it), meaningLang: micLocale() }; });
    }
    if (kind === 'survival') {
      return survFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'en-US' }; });
    }
    if (kind === 'patterns') {
      return patFiltered().map(function (it) {
        var e = (it.ex && it.ex[0]) ? it.ex[0].h : it.formula;
        return { main: e, en: e, mean: it.nuance, meaningLang: 'en-US' };
      });
    }
    if (kind === 'business') {
      return bizFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'en-US' }; });
    }
    if (kind === 'humor') {
      return humFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.literal + ' → ' + it.real, meaningLang: 'en-US' }; });
    }
    if (kind === 'literal') {
      return litFiltered().map(function (it) { return { main: it.right, en: it.right, mean: it.why, meaningLang: 'en-US' }; });
    }
    if (kind === 'connectors') {
      return connFiltered().map(function (it) { return { main: it.ex, en: it.ex, mean: it.en + '. ' + it.easy, meaningLang: 'en-US' }; });
    }
    if (kind === 'drama') {
      return drFiltered().map(function (it) { return { main: it.en, en: it.en, mean: drMeaningText(it) + '. ' + drSitText(it), meaningLang: micLocale() }; });
    }
    return [];
  }
  function hfUpdateBar() {
    var bar = $('#hfBar');
    if (!bar) return;
    if (!hf.active) { bar.hidden = true; return; }
    bar.hidden = false;
    var cur = hf.list[hf.idx];
    var now = $('#hfNow'), meta = $('#hfMeta');
    if (now) now.textContent = cur ? cur.en : '';
    if (meta) meta.textContent = fmt('handsfreeNow', { i: Math.min(hf.idx + 1, hf.list.length), n: hf.list.length }) + (hf.trial ? ' · ' + HF_TRIAL + ' ' + t('sample') : '');
    var nb = $('#hfNextBtn'), sb2 = $('#hfStopBtn');
    if (nb) nb.setAttribute('aria-label', t('handsfreeNextAria'));
    if (sb2) sb2.setAttribute('aria-label', t('handsfreeCloseAria'));
  }
  function stopHandsfree(silent) {
    hf.token++;
    hf.active = false;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hfUpdateBar();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
  }
  function hfSpeak(text, rate, lang, token) {
    if (hf.token !== token || !text) return;
    if (!loopSupported()) return;
    try {
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang || 'en-US'; u.rate = rate; u.pitch = 1;
      var v = voiceFor(u.lang); if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function hfStep(token) {
    if (hf.token !== token || !hf.active) return;
    var cur = hf.list[hf.idx];
    if (!cur) { hfFinish(); return; }
    hfUpdateBar();
    var wait = function (ms, fn) { hf.timer = window.setTimeout(function () { if (hf.token === token && hf.active) fn(); }, ms); };
    var dur = function (text, rate) { return Math.max(900, Math.min(9000, String(text).length * 55 / rate)); };
    hfSpeak(cur.en, 1, 'en-US', token);
    wait(dur(cur.en, 1) + HF_GAP, function () {
      hfSpeak(cur.mean, 1, cur.meaningLang || 'en-US', token);
      wait(dur(cur.mean, 1) + HF_GAP, function () {
        hfSpeak(cur.en, 0.8, 'en-US', token);
        wait(dur(cur.en, 0.8) + 250, function () {
          hf.idx++;
          hfNext(token);
        });
      });
    });
  }
  function hfNext(token) {
    if (hf.token !== token || !hf.active) return;
    if (hf.idx >= hf.list.length) { hfFinish(); return; }
    if (hf.trial && hf.idx >= HF_TRIAL) { hfTrialEnd(); return; }
    hfStep(token);
  }
  function hfFinish() {
    stopHandsfree(true);
    showToast(t('handsfreeDone'));
  }
  function hfTrialEnd() {
    stopHandsfree(true);
    showToast(t('handsfreeTrialToast'));
    openPro('handsfree');
  }
  function startHandsfree(kind) {
    if (hf.active && hf.kind === kind) { stopHandsfree(); return; }
    if (kind === 'vocab' && !vocabReady()) {
      loadVocabChunks(function () { startHandsfree(kind); });
      return;
    }
    var hfNeeds = { patterns: ['patx', 'pat2'], business: ['biz'], humor: ['hum'], literal: ['lit'], connectors: ['con', 'con2'], survival: ['sv2', 'sv3', 'sv4a', 'sv4b', 'sv4c'], drama: ['dr'] }[kind] || [];
    if (hfNeeds.some(function (k) { return !lazyReady(k); })) { ensureAll(hfNeeds, function () { startHandsfree(kind); }); return; }
    stopLoop(true);
    stopHandsfree(true);
    var list = hfList(kind);
    if (!list.length) { showToast(t('handsfreeEmpty')); return; }
    if (!loopSupported()) { showToast(t('ttsUnsupported')); return; }
    var token = ++hf.token;
    hf.active = true; hf.kind = kind; hf.list = list; hf.idx = 0; hf.trial = !isPro();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
    var btn = $('[data-handsfree="' + kind + '"]');
    if (btn) { btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true'); }
    questStep('listen');
    hfStep(token);
  }
  function hfSkip() {
    if (!hf.active) return;
    var token = hf.token;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hf.idx++;
    hfNext(token);
  }
  function handsfreeState() { return { active: hf.active, kind: hf.kind, idx: hf.idx, total: hf.list.length, trial: hf.trial }; }

  /* ═══════════════ Modals, Pro & toast ═══════════════ */
  var proReason = null;
  var REASON_KEY = { survival: 'proNoteSurvival', regional: 'proNoteRegional', textbook: 'proNoteTextbook', patterns: 'proNotePatterns', vocab: 'proNoteVocab', vibe: 'proNoteVibe', rizz: 'proNoteRizz', generic: 'proNoteGeneric', srs: 'proNoteSrs', tonequiz: 'proNoteToneQuiz', mic: 'proNoteMic', handsfree: 'proNoteHandsfree', business: 'proNoteBusiness', humor: 'proNoteHumor', literal: 'proNoteLiteral', connectors: 'proNoteConnectors', drama: 'proNoteDrama' };
  function syncModalOpen() {
    var any = false;
    ['#proModal', '#gSearchModal', '#srsModal', '#vibeLabModal'].forEach(function (sel) {
      var m = $(sel);
      if (m && !m.hidden) any = true;
    });
    document.body.classList.toggle('modal-open', any);
  }
  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m || m.hidden) return;
    m.hidden = true;
    syncModalOpen();
  }
  function updateProView() {
    var note = $('#proNote');
    if (note) note.textContent = t(REASON_KEY[proReason] || 'proNoteGeneric');
    updateProPill();
  }
  function openPro(reason) {
    proReason = reason || null;
    $('#proModal').hidden = false;
    document.body.classList.add('modal-open');
    updateProView();
    var c = $('#proModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function closePro() { closeModal('proModal'); }

  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('show'); }, 2400);
  }
  function launchConfetti() {
    try {
      var layer = document.createElement('div');
      layer.className = 'confetti-layer';
      layer.setAttribute('aria-hidden', 'true');
      var em = ['🎉', '✨', '🔥', '⭐', '🎊'];
      var h = '';
      for (var i = 0; i < 18; i++) {
        h += '<span style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-delay:' + (Math.random() * 0.35).toFixed(2) + 's">' + em[i % em.length] + '</span>';
      }
      layer.innerHTML = h;
      document.body.appendChild(layer);
      window.setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 1700);
    } catch (e) {}
  }

  /* ═══════════════ 🖼️ 9:16 TRAVEL EMERGENCY WALLPAPER (client-side canvas 1080×1920) ═══════════════ */
  var EW_PHRASES = {
    peanut: 'I have a severe peanut allergy.',
    pork: "I don't eat pork.",
    shellfish: 'I have a shellfish allergy.',
    mild: 'Please make it mild, not spicy.',
    veg: 'I am vegetarian.'
  };
  var EW_FONT = '"Pretendard", "Noto Sans CJK KR", "Noto Sans", "Helvetica Neue", Arial, sans-serif';
  var ewCanvasEl = null, ewLogoImg = null;
  function ewLoadLogo(cb) {
    if (ewLogoImg && ewLogoImg.complete && ewLogoImg.naturalWidth) { cb(); return; }
    var img = new Image();
    img.onload = function () { ewLogoImg = img; cb(); };
    img.onerror = function () { ewLogoImg = null; cb(); };
    img.src = 'assets/malpop-3d-handflag-english-256.webp';
  }
  function ewRR(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function ewFit(g, text, weight, size, maxW) {
    var s = size;
    while (s > 22) { g.font = weight + ' ' + s + 'px ' + EW_FONT; if (g.measureText(text).width <= maxW) break; s -= 2; }
    return s;
  }
  function ewDraw() {
    var c = ewCanvasEl || (ewCanvasEl = document.createElement('canvas'));
    c.width = 1080; c.height = 1920; c.style.display = 'none';
    if (!c.parentNode) document.body.appendChild(c);
    var g = c.getContext('2d');
    var W = 1080, H = 1920, PAD = 64, TOP = Math.round(H * 0.28); /* top 28% left empty for the lock-screen clock */
    g.fillStyle = '#FBF5EA'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,94,26,0.10)';
    g.beginPath(); g.arc(W - 20, 0, 230, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(10, H, 260, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#FF5E1A'; g.fillRect(0, TOP, 14, H - TOP);
    g.textBaseline = 'top'; g.textAlign = 'left';
    var y = TOP + 22;
    g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('TRAVEL EMERGENCY', PAD, y); y += 44;
    g.fillStyle = '#15243F'; g.font = '800 68px ' + EW_FONT; g.fillText('Emergency numbers', PAD, y); y += 86;
    var nums = [['911', 'US · Police · Fire · Ambulance'], ['999', 'UK · Emergency (Police · Fire · Ambulance)'], ['112', 'Europe & UK · Emergency']];
    nums.forEach(function (n) {
      ewRR(g, PAD, y, W - 2 * PAD, 104, 26); g.fillStyle = '#FFFFFF'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#EFE5D3'; g.stroke();
      g.fillStyle = '#FF5E1A'; g.font = '800 78px ' + EW_FONT; g.fillText(n[0], PAD + 26, y + 9);
      var lx = PAD + 272, maxW = W - PAD - 24 - lx;
      g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT;
      var words = n[1].split(' '), line1 = '', line2 = '';
      words.forEach(function (w) {
        var cand = line1 ? line1 + ' ' + w : w;
        if (g.measureText(cand).width <= maxW || !line1) line1 = cand; else line2 = line2 ? line2 + ' ' + w : w;
      });
      if (line2) { g.fillText(line1, lx, y + 12); g.fillText(line2, lx, y + 54); }
      else g.fillText(line1, lx, y + 32);
      y += 116;
    });
    /* selected food / allergy phrases — big English text the learner can simply show */
    var picks = [];
    $$('[data-ew]').forEach(function (b) { if (b.checked && EW_PHRASES[b.getAttribute('data-ew')]) picks.push(EW_PHRASES[b.getAttribute('data-ew')]); });
    if (picks.length) {
      y += 12;
      g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('I NEED HELP WITH FOOD', PAD, y); y += 46;
      picks.forEach(function (ph) {
        ewRR(g, PAD, y, W - 2 * PAD, 84, 22); g.fillStyle = '#FFFFFF'; g.fill();
        g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
        g.fillStyle = '#FF5E1A'; g.beginPath(); g.arc(PAD + 40, y + 42, 10, 0, Math.PI * 2); g.fill();
        var fs = ewFit(g, ph, '800', 44, W - 2 * PAD - 96);
        g.fillStyle = '#15243F'; g.font = '800 ' + fs + 'px ' + EW_FONT; g.fillText(ph, PAD + 70, y + (84 - fs) / 2 - 1);
        y += 96;
      });
    }
    var placeEl = document.getElementById('ewPlace');
    var place = placeEl ? String(placeEl.value || '').trim().slice(0, 60) : '';
    if (place) {
      y += 8;
      ewRR(g, PAD, y, W - 2 * PAD, 112, 24); g.fillStyle = '#FFE9DE'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
      g.fillStyle = '#A6380B'; g.font = '800 30px ' + EW_FONT; g.fillText('Please take me here:', PAD + 28, y + 14);
      var ps = ewFit(g, place, '800', 46, W - 2 * PAD - 56);
      g.fillStyle = '#15243F'; g.font = '800 ' + ps + 'px ' + EW_FONT; g.fillText(place, PAD + 28, y + 54);
      y += 122;
    }
    /* bottom watermark: 3D US-flag Malpopi + MalPop English + en.malpop.com + share line */
    var by = H - 206;
    if (ewLogoImg) {
      try {
        g.save(); ewRR(g, PAD, by, 136, 136, 30); g.clip();
        g.drawImage(ewLogoImg, PAD, by, 136, 136); g.restore();
      } catch (e) {}
    }
    var tx = PAD + 156;
    g.font = '800 44px ' + EW_FONT;
    var ww = g.measureText('Mal').width;
    g.fillStyle = '#15243F'; g.fillText('Mal', tx, by + 8);
    g.fillStyle = '#FF5E1A'; g.fillText('Pop', tx + ww, by + 8);
    g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT; g.fillText('en.malpop.com', tx, by + 64);
    g.fillStyle = '#5C6577'; g.font = '600 26px ' + EW_FONT; g.fillText('Share with your travel buddy · en.malpop.com', PAD, by + 152);
  }
  function ewShowPreview() {
    var c = ewCanvasEl;
    if (!c) return '';
    var url = c.toDataURL('image/png');
    var img = $('#ewImg'); if (img) img.src = url;
    var pv = $('#ewPreview'); if (pv) pv.hidden = false;
    var dl = $('#ewDownload'); if (dl) dl.href = url;
    return url;
  }
  function ewDownload(url) {
    try {
      var a = document.createElement('a');
      a.href = url; a.download = 'malpop-english-emergency-wallpaper.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) {}
  }
  function ewGenerate(autoDownload) {
    ewLoadLogo(function () {
      ewDraw();
      var url = ewShowPreview();
      if (autoDownload) { ewDownload(url); showToast(t('ewSavedToast')); }
    });
  }
  function ewShare() {
    ewLoadLogo(function () {
      ewDraw();
      var c = ewCanvasEl;
      function fallback() { var url = ewShowPreview(); ewDownload(url); showToast(t('ewSavedToast')); }
      try {
        if (c.toBlob) {
          c.toBlob(function (blob) {
            if (!blob) { fallback(); return; }
            try {
              var file = new File([blob], 'malpop-english-emergency-wallpaper.png', { type: 'image/png' });
              if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
                navigator.share({ files: [file], title: t('ewShareTitle'), text: 'MalPop English · ' + t('ewShareTitle') + ' · en.malpop.com' }).catch(function () {});
              } else fallback();
            } catch (e) { fallback(); }
          }, 'image/png');
        } else fallback();
      } catch (e) { fallback(); }
    });
  }

  /* ═══════════════ Events ═══════════════ */
  function prSelect(id) {
    state.prSel = id;
    renderPron();
    var it = pronById(id);
    if (it) speak(it.head.split(' · ')[0], 1, 'en-US');
  }

  function onDocClick(e) {
    var tgt = e.target;
    if (!tgt || !tgt.closest) return;

    // language switch
    var lb = tgt.closest('#langSwitch .lang-btn');
    if (lb) { setLang(lb.getAttribute('data-lang')); return; }

    // tabs
    var tb = tgt.closest('.mode-tab');
    if (tb) { selectTab(tb.getAttribute('data-tab')); return; }

    // global search button + sheet
    if (tgt.closest('#gSearchBtn')) { openGSearch(); return; }
    if (tgt.closest('#micBtn')) { toggleMic(); return; }
    var hfb = tgt.closest('[data-handsfree]');
    if (hfb) { startHandsfree(hfb.getAttribute('data-handsfree')); return; }
    if (tgt.closest('[data-hf-stop]')) { stopHandsfree(); return; }
    if (tgt.closest('[data-hf-next]')) { hfSkip(); return; }
    if (tgt.closest('#gSearchClose') || tgt.closest('#gSearchBackdrop')) { closeGSearch(); return; }
    var ggo = tgt.closest('[data-gsearch-go]');
    if (ggo) { gsJump(ggo.getAttribute('data-gsearch-go')); return; }

    // modal generic close ([data-close="id"])
    var dc = tgt.closest('[data-close]');
    if (dc) { closeModal(dc.getAttribute('data-close')); return; }

    // pro modal
    if (tgt.closest('#proTopBtn')) { openPro('generic'); return; }
    if (tgt.closest('#proCloseBtn') || tgt.closest('#proBackdrop')) { closePro(); return; }
    if (tgt.closest('#proCtaBtn')) { showToast(t('soonToast')); return; }
    if (tgt.closest('#qaToggleBtn')) {
      var on = !isPro();
      setPro(on);
      showToast(on ? t('proUnlockedToast') : t('proLockedToast'));
      return;
    }
    var po = tgt.closest('[data-pro-open]');
    if (po) { openPro(po.getAttribute('data-pro-open')); return; }

    // 🖼️ 9:16 emergency wallpaper
    if (tgt.closest('#ewGenerate')) { ewGenerate(true); return; }
    if (tgt.closest('#ewShare')) { ewShare(); return; }
    if (tgt.closest('#ewDownload')) { if (!ewCanvasEl || $('#ewDownload').getAttribute('href') === '#') { ewGenerate(false); return false; } return; }

    // 🔥 quest actions
    var qg = tgt.closest('[data-quest-go]');
    if (qg) { selectTab(qg.getAttribute('data-quest-go')); window.scrollTo(0, 0); return; }
    if (tgt.closest('[data-open-srs]')) { openSrs(); return; }
    if (tgt.closest('[data-open-vibelab]')) { openVibeLab(); return; }

    // 🔁 SRS controls
    if (tgt.closest('[data-srs-show]')) { if (srsSession) { srsSession.revealed = true; renderSrs(); } return; }
    if (tgt.closest('[data-srs-good]')) { srsRate(true); return; }
    if (tgt.closest('[data-srs-bad]')) { srsRate(false); return; }
    if (tgt.closest('[data-srs-next]')) { srsNext(); return; }
    if (tgt.closest('[data-srs-reopen]')) { openSrs(); return; }
    var srsb = tgt.closest('[data-srs-add]');
    if (srsb) { srsAddFromKey(srsb.getAttribute('data-srs-add')); return; }

    // 🌡️ Vibe Lab controls
    var tqp = tgt.closest('[data-tq-pick]');
    if (tqp) { tqPick(parseInt(tqp.getAttribute('data-tq-pick'), 10)); return; }
    if (tgt.closest('[data-tq-next]')) { tqNext(); return; }
    if (tgt.closest('[data-tq-save]')) { tqSaveSet(); return; }
    if (tgt.closest('[data-tq-practice]')) { tqPracticeMore(); return; }

    // 🔁 3x loop buttons
    var lb3 = tgt.closest('[data-loop3]');
    if (lb3) { speakLoop3(lb3.getAttribute('data-loop3'), lb3); return; }

    // static speak buttons (data-speak)
    var sb = tgt.closest('[data-speak]');
    if (sb) {
      var text = sb.getAttribute('data-speak');
      var rate = parseFloat(sb.getAttribute('data-rate') || '1');
      var slang = sb.getAttribute('data-lang') || 'en-US';
      speak(text, rate, slang);
      if (sb.getAttribute('data-pulse')) pulse(sb);
      return;
    }

    // Pron filter pills & tiles
    var pp = tgt.closest('[data-pr-filter]');
    if (pp) { state.prFilter = pp.getAttribute('data-pr-filter'); renderPron(); return; }
    var pt = tgt.closest('[data-pr]');
    if (pt) { prSelect(pt.getAttribute('data-pr')); pulse($('.pr-tile.is-sel')); return; }

    // Survival category pills
    var sp = tgt.closest('[data-surv-cat]');
    if (sp) { state.survCat = sp.getAttribute('data-surv-cat'); state.survPage = 1; renderSurv(); return; }
    if (tgt.closest('#survMore')) { state.survPage++; renderSurv(); return; }
    if (tgt.closest('#survSearchClear')) {
      state.survQuery = ''; state.survPage = 1;
      var inp = $('#survSearch'); if (inp) { inp.value = ''; inp.focus(); }
      renderSurv();
      return;
    }
    var star = tgt.closest('[data-star]');
    if (star) {
      var sid = star.getAttribute('data-star');
      if (state.saved[sid]) { delete state.saved[sid]; showToast(t('survSavedOff')); }
      else { state.saved[sid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveSaved();
      renderSurv();
      return;
    }
    var lcard = tgt.closest('.surv-card.is-locked');
    if (lcard && !tgt.closest('button')) { openPro('survival'); return; }

    // Vocab pills / mode switch / flashcard controls / search clear / show more / bookmark / locked card
    var vmodeBtn = tgt.closest('[data-voc-mode]');
    if (vmodeBtn) { setVocabMode(vmodeBtn.getAttribute('data-voc-mode')); return; }
    if (tgt.closest('#vocFlashPrev')) { stepVocFlash(-1); return; }
    if (tgt.closest('#vocFlashNext')) { stepVocFlash(1); return; }
    if (tgt.closest('#vocFlashShuffle')) { toggleVocFlashShuffle(); return; }
    if (tgt.closest('#vocFlashAuto')) { toggleVocFlashAuto(); return; }
    var vflip = tgt.closest('[data-voc-flip]');
    if (vflip && !tgt.closest('button')) { flipVocFlash(); return; }
    var vcp = tgt.closest('[data-voc-cat]');
    if (vcp) { if (vocFlashAuto) stopVocFlashAuto(); state.vocCat = vcp.getAttribute('data-voc-cat'); state.vocPage = 1; vocFlashIdx = 0; vocFlashOrder = null; renderVocab(); return; }
    if (tgt.closest('#vocMore')) { state.vocPage++; renderVocab(); return; }
    if (tgt.closest('#vocSearchClear')) {
      state.vocQuery = ''; state.vocPage = 1;
      if (vocFlashAuto) stopVocFlashAuto(); vocFlashIdx = 0; vocFlashOrder = null;
      var vinp = $('#vocSearch'); if (vinp) { vinp.value = ''; vinp.focus(); }
      renderVocab();
      var vclr = $('#vocSearchClear'); if (vclr) vclr.hidden = true;
      return;
    }
    var vsb = tgt.closest('[data-voc-star]');
    if (vsb) {
      var vsid = vsb.getAttribute('data-voc-star');
      if (state.vocSaved[vsid]) { delete state.vocSaved[vsid]; showToast(t('survSavedOff')); }
      else { state.vocSaved[vsid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVocSaved();
      renderVocab();
      return;
    }
    var vlock = tgt.closest('.voc-card.is-locked');
    if (vlock && !tgt.closest('button')) { openPro('vocab'); return; }

    // Vibe / Rizz mode switch and filters
    var vmode = tgt.closest('[data-vibe-mode]');
    if (vmode) { state.vibeMode = vmode.getAttribute('data-vibe-mode'); renderVibe(); return; }
    var vbc = tgt.closest('[data-vb-cat]');
    if (vbc) { state.vibeCat = vbc.getAttribute('data-vb-cat'); state.vibePage = 1; renderVibeSlider(); return; }
    if (tgt.closest('#vibeMore')) { state.vibePage++; renderVibeSlider(); return; }
    var rgr = tgt.closest('[data-rizz-group]');
    if (rgr) { state.rizzGroup = rgr.getAttribute('data-rizz-group'); state.rizzPage = 1; renderRizz(); return; }
    if (tgt.closest('#rizzMore')) { state.rizzPage++; renderRizz(); return; }
    var vset = tgt.closest('[data-vb-set]');
    if (vset) {
      var vsetId = vset.getAttribute('data-vb-set');
      var vsetLv = parseInt(vset.getAttribute('data-vb-lv'), 10);
      if (vsetLv === 0 || vsetLv === 1 || vsetLv === 2) { state.vibeSel[vsetId] = vsetLv; updateVibeCard(vsetId); }
      return;
    }
    var vbs = tgt.closest('[data-vb-star]');
    if (vbs) {
      var vbid = vbs.getAttribute('data-vb-star');
      if (state.vbSaved[vbid]) { delete state.vbSaved[vbid]; showToast(t('survSavedOff')); }
      else { state.vbSaved[vbid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVbSaved();
      renderVibe();
      return;
    }
    var vbl = tgt.closest('.vb-card.is-locked');
    if (vbl && !tgt.closest('button') && !tgt.closest('input')) { openPro('vibe'); return; }
    var rzl = tgt.closest('.rz-card.is-locked');
    if (rzl && !tgt.closest('button')) { openPro('rizz'); return; }

    // Patterns level pills
    var pl = tgt.closest('[data-pat-level]');
    if (pl) { state.patLevel = pl.getAttribute('data-pat-level'); state.patPage = 1; renderPatterns(); return; }
    if (tgt.closest('#patMore')) { state.patPage++; renderPatterns(); return; }
    if (tgt.closest('#patSearchClear')) {
      state.patQuery = '';
      var pinp = $('#patSearch'); if (pinp) { pinp.value = ''; pinp.focus(); }
      renderPatterns();
      return;
    }
    var lpcard = tgt.closest('.pat-card.is-locked');
    if (lpcard && !tgt.closest('button')) { openPro('patterns'); return; }

    // v2.0 packs — category pills, show more, locked cards
    var bzp = tgt.closest('[data-bz-cat]');
    if (bzp) { state.bzCat = bzp.getAttribute('data-bz-cat'); state.bzPage = 1; renderBusiness(); return; }
    if (tgt.closest('#bizMore')) { state.bzPage++; renderBusiness(); return; }
    var bzl = tgt.closest('.bz-card.is-locked');
    if (bzl && !tgt.closest('button')) { openPro('business'); return; }
    var hmp = tgt.closest('[data-hm-cat]');
    if (hmp) { state.hmCat = hmp.getAttribute('data-hm-cat'); state.hmPage = 1; renderHumor(); return; }
    if (tgt.closest('#humMore')) { state.hmPage++; renderHumor(); return; }
    var hml = tgt.closest('.hm-card.is-locked');
    if (hml && !tgt.closest('button')) { openPro('humor'); return; }
    var ltp = tgt.closest('[data-lt-cat]');
    if (ltp) { state.ltCat = ltp.getAttribute('data-lt-cat'); state.ltPage = 1; renderLiteral(); return; }
    if (tgt.closest('#litMore')) { state.ltPage++; renderLiteral(); return; }
    var ltl = tgt.closest('.lt-card.is-locked');
    if (ltl && !tgt.closest('button')) { openPro('literal'); return; }
    var gwp = tgt.closest('[data-gw-cat]');
    if (gwp) { state.gwCat = gwp.getAttribute('data-gw-cat'); state.gwPage = 1; renderConnectors(); return; }
    if (tgt.closest('#connMore')) { state.gwPage++; renderConnectors(); return; }
    var gwl = tgt.closest('.gw-card.is-locked');
    if (gwl && !tgt.closest('button')) { openPro('connectors'); return; }
    var drp = tgt.closest('[data-dr-cat]');
    if (drp) { state.drCat = drp.getAttribute('data-dr-cat'); state.drPage = 1; renderDrama(); return; }
    if (tgt.closest('#drMore')) { state.drPage++; renderDrama(); return; }
    var drl = tgt.closest('.dr-card.is-locked');
    if (drl && !tgt.closest('button')) { openPro('drama'); return; }

    // Pro lock rows
    var lr = tgt.closest('[data-pro]');
    if (lr) { openPro(lr.getAttribute('data-pro')); return; }

    // Regional pills & accordion
    var dp = tgt.closest('[data-dial-region]');
    if (dp) { state.dialRegion = dp.getAttribute('data-dial-region'); state.dialOpen = null; renderRegional(); return; }
    var dt = tgt.closest('[data-dial-toggle]');
    if (dt) {
      var did = dt.getAttribute('data-dial-toggle');
      state.dialOpen = (state.dialOpen === did) ? null : did;
      renderRegional();
      return;
    }

    // Quiz
    if (tgt.closest('[data-quiz-back]')) { state.quiz.view = 'levels'; state.quiz.level = null; renderQuiz(); return; }
    var qs = tgt.closest('[data-quiz-start]');
    if (qs) { startQuiz(qs.getAttribute('data-quiz-start')); return; }
    var qo = tgt.closest('[data-qz-opt]');
    if (qo) {
      if (state.quiz.answered) return;
      var i = parseInt(qo.getAttribute('data-qz-opt'), 10);
      state.quiz.chosen = i;
      state.quiz.answered = true;
      var curq = state.quiz.qs[state.quiz.idx];
      if (i === curq.correct) state.quiz.score++;
      else if (curq.snap) srsAdd(curq.snap, { wrong: true, toast: t('tqWrongAdded') });
      renderQuizQuestion();
      return;
    }
    if (tgt.closest('[data-quiz-next]')) {
      state.quiz.idx++;
      state.quiz.answered = false;
      state.quiz.chosen = -1;
      if (state.quiz.idx >= state.quiz.qs.length) {
        var lv = null;
        LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
        if (lv) saveQuizBest(lv.id, state.quiz.score, state.quiz.qs.length);
        state.quiz.view = 'result';
        questStep('quiz');
      }
      renderQuiz();
      return;
    }
    if (tgt.closest('[data-quiz-share]')) { shareResult(); return; }
  }

  function onDocInput(e) {
    var tgt = e.target;
    if (!tgt) return;
    if (tgt.id === 'survSearch') { state.survQuery = tgt.value || ''; state.survPage = 1; renderSurv(); }
    else if (tgt.id === 'patSearch') { state.patQuery = tgt.value || ''; state.patPage = 1; renderPatterns(); }
    else if (tgt.id === 'vocSearch') { state.vocQuery = tgt.value || ''; state.vocPage = 1; if (vocFlashAuto) stopVocFlashAuto(); vocFlashIdx = 0; vocFlashOrder = null; renderVocab(); }
    else if (tgt.id === 'gSearchInput') { state.gsQuery = tgt.value || ''; gsRender(); }
    if (tgt.getAttribute && tgt.getAttribute('data-vb-range')) {
      var rid = tgt.getAttribute('data-vb-range');
      var lv = parseInt(tgt.value, 10);
      if (lv === 0 || lv === 1 || lv === 2) { state.vibeSel[rid] = lv; updateVibeCard(rid); }
    }
  }
  function onDocKey(e) {
    /* 🃏 v2.3 — Vocab flashcard keyboard: ← Still confused · → Got it! · Space flips */
    if (state.tab === 'vocab' && vocMode === 'flash' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      var ae = document.activeElement;
      if (!(ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA'))) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); vocFlashSwipe('left'); return; }
        if (e.key === 'ArrowRight') { e.preventDefault(); vocFlashSwipe('right'); return; }
        if (e.key === ' ' || e.key === 'Spacebar' || e.code === 'Space') {
          if (ae && ae.tagName === 'BUTTON') return;
          e.preventDefault(); flipVocFlash(); return;
        }
      }
    }
    if (e.key === 'Escape') {
      if (loop.active) stopLoop();
      if (hf.active) stopHandsfree();
      if (micState.active) stopMic();
      closeGSearch(); closePro();
      if ($('#srsModal') && !$('#srsModal').hidden) closeModal('srsModal');
      if ($('#vibeLabModal') && !$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    }
  }
  function onPhon() {
    var cb = $('#phonToggle');
    state.phon = cb ? !!cb.checked : true;
    store.set(LS.phon, state.phon ? '1' : '0');
    document.body.classList.toggle('phon-off', !state.phon);
  }

  /* ═══════════════ Init ═══════════════ */
  function detectLang() {
    var saved = store.get(LS.lang);
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    try {
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      var code = nav.split('-')[0];
      if (code === 'zh') return 'zh';
      if (LANGS.indexOf(code) !== -1) return code;
    } catch (e) {}
    return 'ko';
  }
  function init() {
    state.lang = detectLang();
    var ph = store.get(LS.phon);
    state.phon = ph !== '0';
    var cb = $('#phonToggle');
    if (cb) { cb.checked = state.phon; }
    document.body.classList.toggle('phon-off', !state.phon);
    loadSaved();
    loadVocSaved();
    loadVbSaved();
    srsLoad();

    document.documentElement.lang = state.lang;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    questLoad();
    renderQuest();
    updateStreakBadge();
    updateProPill();
    updateMicUI();
    window.addEventListener('load', function () { if (!vocabReady()) loadVocabChunks(); });
    window.setTimeout(function () { try { if (!vocExtLoaded()) ensureVocabExt(); } catch (e) {} }, 900);
    window.setTimeout(function () { try { if (!vocExt2Loaded()) ensureVocabExt2(); } catch (e) {} }, 900);
    window.setTimeout(function () { try { if (!vocExt3Loaded()) ensureVocabExt3(); } catch (e) {} }, 900);
    window.setTimeout(function () { try { if (!pronExtLoaded()) ensurePronExt(); } catch (e) {} }, 900);

    document.addEventListener('click', onDocClick);
    document.addEventListener('input', onDocInput);
    document.addEventListener('keydown', onDocKey);
    if (cb) cb.addEventListener('change', onPhon);

    selectTab(state.tab);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* QA hook (used by the verification script) */
  window.MalPopEN = {
    state: state,
    setLang: setLang,
    selectTab: selectTab,
    isPro: isPro,
    _setPro: setPro,
    speak: speak,
    speakLoop3: speakLoop3,
    sampleAudioMap: SAMPLE_AUDIO_MAP,
    sampleAudioFile: sampleAudioFile,
    sampleAudioPlay: sampleAudioPlay,
    stopSampleAudio: stopSampleAudio,
    sampleAudioState: function () { return { last: sampleAudio.last, playing: sampleAudio.playing }; },
    b2AudioFor: b2AudioFor,
    b2AudioMap: B2_AUDIO_MAP,
    b2AudioBase: B2_AUDIO_BASE,
    b2AudioDir: B2_AUDIO_DIR,
    stopLoop: stopLoop,
    openPro: openPro,
    startQuiz: startQuiz,
    vocabData: vocabData,
    vibeData: vibeData,
    rizzData: rizzData,
    pronData: pronData,
    survival: survival,
    regionalData: regionalData,
    textbookData: textbookData,
    patternsData: patternsData,
    businessData: businessData,
    humorData: humorData,
    literalData: literalData,
    connectorsData: connectorsData,
    dramaData: dramaData,
    ensureData: ensureData,
    ensureAll: ensureAll,
    lazyReady: lazyReady,
    renderBusiness: renderBusiness,
    renderHumor: renderHumor,
    renderLiteral: renderLiteral,
    renderConnectors: renderConnectors,
    renderDrama: renderDrama,
    ensureVocabExt: ensureVocabExt,
    vocExtLoaded: vocExtLoaded,
    ensureVocabExt2: ensureVocabExt2,
    vocExt2Loaded: vocExt2Loaded,
    ensureVocabExt3: ensureVocabExt3,
    vocExt3Loaded: vocExt3Loaded,
    voiceFor: voiceFor,
    voiceScore: voiceScore,
    resetVoiceCache: function () { voiceCache = {}; },
    notifyNoVoice: notifyNoVoice,
    dataCounts: dataCounts,
    ensurePronExt: ensurePronExt,
    pronExtLoaded: pronExtLoaded,
    setVocabMode: setVocabMode,
    vocFlashItems: vocFlashItems,
    flipVocFlash: flipVocFlash,
    stepVocFlash: stepVocFlash,
    toggleVocFlashShuffle: toggleVocFlashShuffle,
    toggleVocFlashAuto: toggleVocFlashAuto,
    vocFlashSwipe: vocFlashSwipe,
    stopVocFlashAuto: stopVocFlashAuto,
    _vocFlash: function () { return { mode: vocMode, idx: vocFlashIdx, flipped: vocFlipped, shuffle: vocFlashShuffle, auto: vocFlashAuto, count: vocFlashItems().length }; },
    afterDataLoaded: afterDataLoaded,
    questStep: questStep,
    renderQuest: renderQuest,
    openGSearch: openGSearch,
    closeGSearch: closeGSearch,
    gsIndex: gsIndex,
    gsRefresh: gsRefresh,
    vocabReady: vocabReady,
    loadVocabChunks: loadVocabChunks,
    micLocales: MIC_LOCALES,
    micSupported: micSupported,
    toggleMic: toggleMic,
    stopMic: stopMic,
    micState: function () { return { active: micState.active }; },
    startHandsfree: startHandsfree,
    stopHandsfree: stopHandsfree,
    handsfreeSkip: hfSkip,
    handsfreeState: handsfreeState,
    openSrs: openSrs,
    openVibeLab: openVibeLab,
    srsDueList: srsDueList,
    srsAdd: srsAdd,
    srsLoad: srsLoad,
    tqState: function () { return tqState; },
    srsSession: function () { return srsSession; },
    questState: function () { return questState; },
    ewGenerate: ewGenerate,
    ewDraw: ewDraw,
    ewCanvas: function () { return ewCanvasEl; }
  };
})();
