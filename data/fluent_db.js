// ============================================================================
// FLUENT STUDIO - 에빙하우스 망각곡선 & 발성포인트 교정·섀도잉 데이터베이스 (v2.0)
// ----------------------------------------------------------------------------
// [Track A] 시트콤 유니버스: 모던패밀리(Modern Family) · 프렌즈(Friends) · 빅뱅이론(Big Bang Theory)
// [Track B] 브이로그 & 비즈니스 유니버스: 더 오피스(The Office) · 셀럽 인터뷰(Interview) · 브이로그(Vlog)
// ----------------------------------------------------------------------------
// [어휘 2대 축]
// 1. 필수 구동사·이디엄: 단어는 쉬운데 합쳐지면 한국인이 뜻을 유추하기 어려운 표현
// 2. 원어민 중상급 단일 어휘: 인터뷰·미드에서 매일 쓰이지만 한국인이 낯설어하는 고급 단어
// ============================================================================

window.FLUENT_DB = {
  meta: {
    version: "2.0.0",
    brandName: "EBBINGHAUS FLUENT STUDIO",
    subTitle: "에빙하우스 망각곡선 · 1초 문장 인출 · 발성포인트 교정 & 섀도잉 시스템",
    seriesList: [
      { id: "all", track: "all", label: "전체 보기 (All)" },
      { id: "modern_family", track: "track_a", label: "🏠 모던 패밀리 (Modern Family)" },
      { id: "friends", track: "track_a", label: "☕ 프렌즈 (Friends)" },
      { id: "big_bang", track: "track_a", label: "🧪 빅뱅 이론 (Big Bang Theory)" },
      { id: "the_office", track: "track_b", label: "📎 더 오피스 (The Office)" },
      { id: "interview_pro", track: "track_b", label: "🎙️ 셀럽 인터뷰 & 토크쇼 고급어휘" },
      { id: "vlog_work", track: "track_b", label: "💼 일상 브이로그 & 비즈니스 실전" }
    ]
  },

  // --------------------------------------------------------------------------
  // 1. 에빙하우스 망각곡선 & 1초 문장 인출 카드 DB (숙어/구동사 + 중상급 어휘)
  // --------------------------------------------------------------------------
  cards: [
    // ================= [Track A: 모던 패밀리 (Modern Family)] =================
    {
      id: "a_mf_01",
      track: "track_a",
      series: "modern_family",
      seriesLabel: "🏠 모던 패밀리 빈출",
      vocabType: "구동사·이디엄",
      expression: "take a rain check",
      ipa: "/teɪk ə ˈreɪn tʃek/",
      korPrompt: "오늘 저녁 약속은 아쉽지만 다음 기회로 미뤄야 할 것 같아.",
      clozeSentence: "I'm afraid I'll have to _____ ___ _____ _____ on dinner tonight.",
      fullSentence: "I'm afraid I'll have to take a rain check on dinner tonight.",
      literalTrap: "❌ 직역 함정: '비 오는지 확인하다'가 아닙니다! 야구 경기 우천 취소 시 주던 '다음 경기 입장권(Rain check)'에서 유래했습니다.",
      nuanceTip: "💡 모던패밀리 포인트: 필(Phil)이나 클레어(Claire)가 이웃·친구의 초대를 기분 나쁘지 않게 거절하며 '다음에 꼭 함께하자'고 미룰 때 가장 많이 쓰는 표현입니다.",
      synonymContrast: "단순히 'I can't go'보다 훨씬 다정하고 교양 있는 거절 표현입니다.",
      tags: ["모던패밀리", "약속미루기", "필수이디엄"]
    },
    {
      id: "a_mf_02",
      track: "track_a",
      series: "modern_family",
      seriesLabel: "🏠 모던 패밀리 빈출",
      vocabType: "중상급 핵심단어",
      expression: "condescending",
      ipa: "/ˌkɑːndɪˈsendɪŋ/",
      korPrompt: "그 사람은 자기가 더 잘난 줄 알고 은근히 남을 깔보며 가르치려 드는 말투로 말해.",
      clozeSentence: "I really hate the way he talks to me in such a _____ tone.",
      fullSentence: "I really hate the way he talks to me in such a condescending tone.",
      literalTrap: "💎 원어민 고급 형용사: 한국인은 '무례한(rude)'이나 '거만한(arrogant)'만 떠올리지만, 원어민들은 이 단어를 정확히 씁니다.",
      nuanceTip: "💡 모던패밀리 포인트: 미첼(Mitchell)이나 알렉스(Alex)가 가족들에게 아는 척하며 한 수 아래로 보고 가르치려 들 때 'Stop being so condescending!(그만 좀 깔보듯 가르치려 들어!)'이라고 매일 나옵니다.",
      synonymContrast: "'arrogant'가 단순히 잘난 체하는 것이라면, 'condescending'은 상대방을 아랫사람 대하듯 시혜적으로 내려다보는 태도를 콕 집어 말합니다.",
      tags: ["모던패밀리", "고급형용사", "성격/태도"]
    },
    {
      id: "a_mf_03",
      track: "track_a",
      series: "modern_family",
      seriesLabel: "🏠 모던 패밀리 빈출",
      vocabType: "구동사·이디엄",
      expression: "cut someone some slack",
      ipa: "/kʌt ˈsʌmwʌn sʌm slæk/",
      korPrompt: "걔 오늘 첫 출근이잖아. 너무 몰아세우지 말고 조금만 너그럽게 봐주자.",
      clozeSentence: "It's her first day on the job. Let's _____ her some _____.",
      fullSentence: "It's her first day on the job. Let's cut her some slack.",
      literalTrap: "❌ 직역 함정: '느슨한 밧줄(slack)을 잘라주다' → 팽팽하게 당겨진 줄을 조금 풀어 숨 쉴 여유를 준다는 뜻입니다.",
      nuanceTip: "💡 모던패밀리 포인트: 클레어가 아이들이나 필을 다그칠 때 'Come on, cut me some slack!(아 좀 봐줘요! 나도 나름 사정이 있었다고요!)'로 매 시즌 등장합니다.",
      synonymContrast: "'give someone a break'와 함께 가족 시트콤에서 가장 많이 쓰이는 용서·양해 구문입니다.",
      tags: ["모던패밀리", "가족대화", "핵심구어"]
    },
    {
      id: "a_mf_04",
      track: "track_a",
      series: "modern_family",
      seriesLabel: "🏠 모던 패밀리 빈출",
      vocabType: "중상급 핵심단어",
      expression: "overwhelmed",
      ipa: "/ˌoʊvərˈwelmd/",
      korPrompt: "갑자기 집안일이랑 근무 일정이 한꺼번에 몰려서 감당이 안 될 만큼 벅차고 정신이 없어.",
      clozeSentence: "I'm feeling completely _____ with all the housework and my new schedule.",
      fullSentence: "I'm feeling completely overwhelmed with all the housework and my new schedule.",
      literalTrap: "💎 원어민 필수 감정어: 한국어 '스트레스 받는다(stressed)'를 원어민들은 80% 이상 이 단어로 표현합니다.",
      nuanceTip: "💡 모던패밀리 & 인터뷰 포인트: 할 일이나 감정이 파도처럼 덮쳐서 '내 용량을 초과해 버거운 상태'를 뜻합니다. 벅찬 감동을 받았을 때도 씁니다.",
      synonymContrast: "단순히 바쁜(busy) 것을 넘어 심리적으로 과부하가 걸렸을 때 쓰는 가장 정확한 단어입니다.",
      tags: ["모던패밀리", "감정표현", "인터뷰필수"]
    },
    {
      id: "a_mf_05",
      track: "track_a",
      series: "modern_family",
      seriesLabel: "🏠 모던 패밀리 빈출",
      vocabType: "중상급 핵심단어",
      expression: "vent",
      ipa: "/vent/",
      korPrompt: "해결책을 바라는 게 아니라 그냥 오늘 있었던 답답한 일을 너한테 속 시원히 하소연하고 싶었어.",
      clozeSentence: "I don't need advice right now; I just need to _____ for a minute.",
      fullSentence: "I don't need advice right now; I just need to vent for a minute.",
      literalTrap: "💎 원어민 일상 동사: 명사로 '환기구(통풍구)'라는 뜻이지만, 동사로 쓰이면 '가슴속에 쌓인 화나 답답함을 환기하듯 털어놓다/하소연하다'가 됩니다.",
      nuanceTip: "💡 모던패밀리 포인트: 부부나 커플 대화에서 한쪽이 해결책을 제시하려 할 때 'I'm just venting!(그냥 하소연하는 거니까 들어만 줘!)'이라고 정말 자주 씁니다.",
      synonymContrast: "'complain(불평하다)'은 부정적인 어감이지만, 'vent'는 정신 건강을 위해 감정을 배출한다는 자연스러운 어감입니다.",
      tags: ["모던패밀리", "부부대화", "핵심동사"]
    },

    // ================= [Track A: 프렌즈 (Friends)] =================
    {
      id: "a_fr_01",
      track: "track_a",
      series: "friends",
      seriesLabel: "☕ 프렌즈 빈출",
      vocabType: "구동사·이디엄",
      expression: "give ~ the cold shoulder",
      ipa: "/ɡɪv ðə koʊld ˈʃoʊldər/",
      korPrompt: "레이첼이 어제 카페에서 내내 나를 쌀쌀맞게 투명인간 취급하더라.",
      clozeSentence: "Rachel _____ me the _____ _____ at the coffee house all morning.",
      fullSentence: "Rachel gave me the cold shoulder at the coffee house all morning.",
      literalTrap: "❌ 직역 함정: '차가운 어깨를 주다' → 반갑지 않은 손님에게 차갑게 식은 고기 어깨 부위를 내주던 데서 유래했습니다.",
      nuanceTip: "💡 프렌즈 포인트: 로스(Ross)와 레이첼(Rachel)이 삐졌을 때 대놓고 싸우지 않고 은근히 눈을 피하며 단답형으로 냉담하게 대할 때 쓰는 표현입니다.",
      synonymContrast: "'ignore'보다 '감정이 상해서 일부러 차갑게 굴다'라는 뉘앙스가 훨씬 생생합니다.",
      tags: ["프렌즈", "연애/감정", "필수숙어"]
    },
    {
      id: "a_fr_02",
      track: "track_a",
      series: "friends",
      seriesLabel: "☕ 프렌즈 빈출",
      vocabType: "구동사·이디엄",
      expression: "get cold feet",
      ipa: "/ɡet koʊld fiːt/",
      korPrompt: "챈들러는 결혼식 바로 전날 밤에 갑자기 겁이 나서 도망치듯 주저하기 시작했다.",
      clozeSentence: "Chandler suddenly _____ _____ _____ the night before the wedding.",
      fullSentence: "Chandler suddenly got cold feet the night before the wedding.",
      literalTrap: "❌ 직역 함정: '발이 시리다'가 아닙니다! 중요한 결정을 앞두고 발이 얼어붙어 내딛지 못하는 심리 상태입니다.",
      nuanceTip: "💡 프렌즈 포인트: 프렌즈 시즌 7에서 챈들러가 모니카와의 결혼식을 앞두고 막판에 중압감을 느껴 숨어버린 에피소드의 핵심 표현입니다.",
      synonymContrast: "결혼, 계약, 창업 등 이미 하기로 한 큰일 직전에 겁을 먹고 발을 빼려 할 때 1순위로 씁니다.",
      tags: ["프렌즈", "결심/심리", "시트콤명대사"]
    },
    {
      id: "a_fr_03",
      track: "track_a",
      series: "friends",
      seriesLabel: "☕ 프렌즈 빈출",
      vocabType: "중상급 핵심단어",
      expression: "spontaneous",
      ipa: "/spɑːnˈteɪniəs/",
      korPrompt: "나는 계획표대로만 움직이는 것보다 가끔은 즉흥적으로 떠나는 여행이 좋더라.",
      clozeSentence: "Instead of planning everything, I love taking _____ weekend trips.",
      fullSentence: "Instead of planning everything, I love taking spontaneous weekend trips.",
      literalTrap: "💎 원어민 최애 형용사: 한국인은 '즉흥적인'을 영어로 말할 때 막히기 쉽지만, 미국 시트콤과 데이팅 프로그램에서는 매회 등장합니다.",
      nuanceTip: "💡 프렌즈 포인트: 피비(Phoebe)나 조이(Joey)처럼 미리 계획하지 않고 그 순간의 기분과 영감에 따라 신나게 행동하는 긍정적인 즉흥성을 말할 때 씁니다.",
      synonymContrast: "'impulsive(충동적인)'는 뒷생각 없이 저지르는 부정적 어감이 강한 반면, 'spontaneous'는 활기차고 자유분방한 매력을 뜻합니다.",
      tags: ["프렌즈", "성격/여행", "고급형용사"]
    },
    {
      id: "a_fr_04",
      track: "track_a",
      series: "friends",
      seriesLabel: "☕ 프렌즈 빈출",
      vocabType: "구동사·이디엄",
      expression: "spill the beans",
      ipa: "/spɪl ðə biːnz/",
      korPrompt: "누가 모니카와 챈들러의 비밀 연애를 미리 다 불어버린 거야?",
      clozeSentence: "Who _____ the _____ about Monica and Chandler's secret relationship?",
      fullSentence: "Who spilled the beans about Monica and Chandler's secret relationship?",
      literalTrap: "❌ 직역 함정: '콩을 쏟다' → 고대 투표 항아리에서 콩을 쏟아 결과를 들켜버린 데서 유래했습니다.",
      nuanceTip: "💡 프렌즈 포인트: 조이가 친구들 사이에서 비밀을 지키려고 애쓰다가 결국 입이 근질거려 실수로 다 털어놓을 때 단골로 나오는 표현입니다.",
      synonymContrast: "'let the cat out of the bag'과 함께 시트콤 비밀 폭로 장면의 양대 산맥입니다.",
      tags: ["프렌즈", "비밀/가십", "생생한구어"]
    },

    // ================= [Track A: 빅뱅 이론 (Big Bang Theory)] =================
    {
      id: "a_bb_01",
      track: "track_a",
      series: "big_bang",
      seriesLabel: "🧪 빅뱅 이론 빈출",
      vocabType: "중상급 핵심단어",
      expression: "skeptical",
      ipa: "/ˈskeptɪkl/",
      korPrompt: "솔직히 처음에는 그 새로운 공부법이 효과가 있을지 반신반의하며 회의적이었어.",
      clozeSentence: "Honestly, I was a bit _____ at first about whether this method would work.",
      fullSentence: "Honestly, I was a bit skeptical at first about whether this method would work.",
      literalTrap: "💎 인터뷰 & 빅뱅이론 필수어: '의심하다(doubt)' 대신 지적인 대화에서 '섣불리 믿지 않고 회의적인 태도를 보이다'로 매일 쓰입니다.",
      nuanceTip: "💡 빅뱅이론 포인트: 셸든(Sheldon)과 레너드(Leonard)가 검증되지 않은 주장이나 페니의 말에 대해 'I'm highly skeptical(난 매우 회의적이야/안 믿겨)'라고 할 때 입에 달고 사는 단어입니다.",
      synonymContrast: "유튜브에서 공부 후기나 제품 리뷰를 말할 때 'At first I was skeptical, but~(처음엔 반신반의했는데~)'로 시작하면 완전 원어민 문장이 됩니다!",
      tags: ["빅뱅이론", "후기/리뷰필수", "지적인형용사"]
    },
    {
      id: "a_bb_02",
      track: "track_a",
      series: "big_bang",
      seriesLabel: "🧪 빅뱅 이론 빈출",
      vocabType: "구동사·이디엄",
      expression: "pet peeve",
      ipa: "/ˌpet ˈpiːv/",
      korPrompt: "남이 내 소파 지정석에 앉는 건 내가 유독 못 참는 제일 거슬리는 일(극혐 포인트)이야.",
      clozeSentence: "People sitting in my spot on the couch is my biggest _____ _____.",
      fullSentence: "People sitting in my spot on the couch is my biggest pet peeve.",
      literalTrap: "❌ 직역 함정: '애완동물(pet)의 짜증(peeve)' → 애완동물처럼 늘 내 곁에 붙어 다니는 고질적인 짜증 유발 포인트라는 뜻입니다.",
      nuanceTip: "💡 빅뱅이론 & 토크쇼 포인트: 셸든처럼 남들은 별것 아니라고 넘기는데 '나한테는 유독 신경 거슬리고 참기 힘든 남들의 습관'을 말할 때 미국인들이 100% 쓰는 명사입니다.",
      synonymContrast: "스몰토크나 인터뷰에서 'What's your biggest pet peeve?(제일 못 참는 거슬리는 게 뭐예요?)'는 단골 질문입니다.",
      tags: ["빅뱅이론", "스몰토크단골", "원어민명사"]
    },
    {
      id: "a_bb_03",
      track: "track_a",
      series: "big_bang",
      seriesLabel: "🧪 빅뱅 이론 빈출",
      vocabType: "구동사·이디엄",
      expression: "beat around the bush",
      ipa: "/biːt əˈraʊnd ðə bʊʃ/",
      korPrompt: "자꾸 핵심을 피해서 돌려 말하지 말고 본론만 정확하게 말해봐.",
      clozeSentence: "Stop _____ _____ the _____ and just state your point clearly.",
      fullSentence: "Stop beating around the bush and just state your point clearly.",
      literalTrap: "❌ 직역 함정: '수풀 주변만 두드리다' → 본론에 들어가지 못하고 변죽만 울리는 모습을 묘사합니다.",
      nuanceTip: "💡 빅뱅이론 포인트: 직설적인 셸든이나 에이미가 돌려 말하는 친구들에게 답답해하며 쓰는 핵심 구문입니다.",
      synonymContrast: "반대 표현인 'cut to the chase(본론으로 바로 들어가다)'와 세트로 외워두세요.",
      tags: ["빅뱅이론", "대화스킬", "구어체코어"]
    },

    // ================= [Track B: 더 오피스 (The Office)] =================
    {
      id: "b_of_01",
      track: "track_b",
      series: "the_office",
      seriesLabel: "📎 더 오피스 빈출",
      vocabType: "구동사·이디엄",
      expression: "on the same page",
      ipa: "/ɑːn ðə seɪm peɪdʒ/",
      korPrompt: "업무를 시작하기 전에 우리 서로 이해한 방향이 일치하는지 확인하고 싶어요.",
      clozeSentence: "I just want to make sure we're _____ the _____ _____ before we start.",
      fullSentence: "I just want to make sure we're on the same page before we start.",
      literalTrap: "❌ 직역 함정: '같은 책 페이지 위에 있다' → 회의 참석자들이 모두 같은 방향과 목표를 공유하고 있다는 뜻입니다.",
      nuanceTip: "💡 더 오피스 포인트: 마이클 스캇(Michael Scott)이나 짐(Jim)이 회의실 컨퍼런스 룸에서 매 에피소드마다 쓰는 미국 직장인 최빈출 1위 표현입니다.",
      synonymContrast: "'Do you understand?'보다 훨씬 수평적이고 프로페셔널하게 합의를 이끌어냅니다.",
      tags: ["더오피스", "비즈니스1위", "회의/협업"]
    },
    {
      id: "b_of_02",
      track: "track_b",
      series: "the_office",
      seriesLabel: "📎 더 오피스 빈출",
      vocabType: "구동사·이디엄",
      expression: "bring ~ up to speed",
      ipa: "/brɪŋ ʌp tə spiːd/",
      korPrompt: "제가 새로 근무를 나오게 됐는데, 그동안 업무가 어떻게 진행됐는지 최신 상황을 공유해 주실래요?",
      clozeSentence: "Since I'm starting my shift today, could you _____ me _____ to _____?",
      fullSentence: "Since I'm starting my shift today, could you bring me up to speed?",
      literalTrap: "❌ 직역 함정: '속도를 높여 데려오다' → 이미 돌아가고 있는 팀의 속도에 맞춰 최신 정보를 업데이트해 준다는 뜻입니다.",
      nuanceTip: "💡 더 오피스 & 근무 실전 포인트: 12/21부터 새로 근무 나가실 때나 인수인계를 받을 때 가장 빛을 발하는 세련된 오피스 표현입니다.",
      synonymContrast: "내가 스스로 파악을 끝냈을 때는 'I'm fully up to speed now(이제 상황 파악 다 끝났어요)'라고 씁니다.",
      tags: ["더오피스", "업무인수인계", "근무실전"]
    },
    {
      id: "b_of_03",
      track: "track_b",
      series: "the_office",
      seriesLabel: "📎 더 오피스 빈출",
      vocabType: "구동사·이디엄",
      expression: "micromanage",
      ipa: "/ˈmaɪkroʊmænɪdʒ/",
      korPrompt: "우리 상사는 사소한 것 하나하나까지 일일이 간섭하고 통제하려고 해서 숨이 막혀.",
      clozeSentence: "It's exhausting when a boss tries to _____ every tiny detail of your work.",
      fullSentence: "It's exhausting when a boss tries to micromanage every tiny detail of your work.",
      literalTrap: "💎 오피스 필수 동사: 'micro(미세하게) + manage(관리하다)'가 합쳐져 직원에게 자율성을 주지 않고 사사건건 감시·간섭한다는 뜻입니다.",
      nuanceTip: "💡 더 오피스 포인트: 마이클이나 드와이트(Dwight)가 직원들 옆에 붙어서 일일이 간섭할 때 직원들이 인터뷰 카메라를 보고 투덜거리는 핵심 단어입니다.",
      synonymContrast: "반대로 믿고 맡기는 것은 'delegate(위임하다)'라고 합니다.",
      tags: ["더오피스", "직장생활", "고급동사"]
    },
    {
      id: "b_of_04",
      track: "track_b",
      series: "the_office",
      seriesLabel: "📎 더 오피스 빈출",
      vocabType: "구동사·이디엄",
      expression: "touch base",
      ipa: "/tʌtʃ beɪs/",
      korPrompt: "이번 주 후반에 잠깐 연락해서 진행 상황을 서로 가볍게 체크해 보죠.",
      clozeSentence: "Let's _____ _____ later this week to see how everything is going.",
      fullSentence: "Let's touch base later this week to see how everything is going.",
      literalTrap: "❌ 직역 함정: '야구 베이스를 밟다' → 주자가 베이스를 발로 찍으며 안전을 확인하듯 가볍게 연락해 현황을 공유한다는 뜻입니다.",
      nuanceTip: "💡 더 오피스 포인트: 무거운 정식 미팅이 아니라 슬랙, 이메일, 커피 타임으로 5~10분간 짧게 소통할 때 미국 직장인들이 하루에도 수십 번 씁니다.",
      synonymContrast: "'contact'보다 훨씬 친근하고 세련된 비즈니스 동료의 어감을 줍니다.",
      tags: ["더오피스", "이메일/메신저", "미국오피스"]
    },

    // ================= [Track B: 셀럽 인터뷰 & 토크쇼 고급어휘 (Interview & Talk Show)] =================
    {
      id: "b_in_01",
      track: "track_b",
      series: "interview_pro",
      seriesLabel: "🎙️ 셀럽 인터뷰 고급어휘",
      vocabType: "중상급 핵심단어",
      expression: "articulate",
      ipa: "/ɑːrˈtɪkjuleɪt/",
      korPrompt: "내 머릿속에 있는 복잡한 생각을 영어로 조리 있고 명확하게 표현하고 싶어.",
      clozeSentence: "I want to be able to _____ my thoughts clearly and confidently in English.",
      fullSentence: "I want to be able to articulate my thoughts clearly and confidently in English.",
      literalTrap: "💎 인터뷰 1순위 고급어: 동사로 발음할 때는 끝을 '/-leɪt/'로 읽고(조리 있게 표현하다), 형용사로 쓸 때는 '/-lət/'(말을 참 조리 있게 잘하는)로 읽습니다.",
      nuanceTip: "💡 셀럽 인터뷰 포인트: 미국 토크쇼나 팟캐스트에서 진행자가 게스트를 칭찬할 때 'You are so articulate!(말씀을 정말 명확하고 조리 있게 잘하시네요!)'라고 극찬할 때 씁니다.",
      synonymContrast: "단순히 'say'나 'express'를 넘어 논리 정연하고 세련되게 생각을 언어화한다는 뜻입니다.",
      tags: ["셀럽인터뷰", "고급동사/형용사", "스피킹목표"]
    },
    {
      id: "b_in_02",
      track: "track_b",
      series: "interview_pro",
      seriesLabel: "🎙️ 셀럽 인터뷰 고급어휘",
      vocabType: "중상급 핵심단어",
      expression: "resonate (with ~)",
      ipa: "/ˈrezəneɪt/",
      korPrompt: "그 영상에서 말한 과학적인 영어 공부법이 내 마음속에 정말 깊은 공감을 불러일으켰어.",
      clozeSentence: "The scientific study method in that video really _____ with me.",
      fullSentence: "The scientific study method in that video really resonated with me.",
      literalTrap: "💎 인터뷰 최빈출 동사: 원래 물리학에서 소리가 '공명하다/울리다'라는 뜻인데, 일상·인터뷰에서는 '내 마음/경험과 깊이 맞닿아 공감이 되다'로 쓰입니다.",
      nuanceTip: "💡 셀럽 인터뷰 & 유튜브 포인트: 한국인은 'I agree'나 'I felt sympathy'를 쓰려 하지만, 원어민은 책·영상·누군가의 이야기에 깊이 공감했을 때 100% 'It really resonated with me'라고 말합니다.",
      synonymContrast: "나중에 유튜브에서 내 영어 공부 스토리를 풀어낼 때 이 단어 하나만 써도 교포 수준의 지적인 인상을 줍니다.",
      tags: ["셀럽인터뷰", "공감표현1위", "고급동사"]
    },
    {
      id: "b_in_03",
      track: "track_b",
      series: "interview_pro",
      seriesLabel: "🎙️ 셀럽 인터뷰 고급어휘",
      vocabType: "중상급 핵심단어",
      expression: "meticulous",
      ipa: "/məˈtɪkjələs/",
      korPrompt: "그녀는 자동화 시스템을 세팅할 때 작은 디테일 하나까지 빈틈없이 꼼꼼하게 챙긴다.",
      clozeSentence: "She is extremely _____ when it comes to setting up her automation system.",
      fullSentence: "She is extremely meticulous when it comes to setting up her automation system.",
      literalTrap: "💎 인터뷰 고급 형용사: 한국어 '꼼꼼한/세심한'을 영어로 할 때 'careful'이나 'detailed' 대신 원어민들이 쓰는 품격 있는 단어입니다.",
      nuanceTip: "💡 셀럽 인터뷰 포인트: 장인 정신을 가진 감독, 배우, 전문가들이 자신의 작업 방식을 설명할 때 'I'm very meticulous about details'라고 자주 표현합니다.",
      synonymContrast: "자기소개나 업무 강점을 어필할 때 완벽주의적인 꼼꼼함을 가장 긍정적으로 드러내는 단어입니다.",
      tags: ["셀럽인터뷰", "업무강점", "고급형용사"]
    },
    {
      id: "b_in_04",
      track: "track_b",
      series: "interview_pro",
      seriesLabel: "🎙️ 셀럽 인터뷰 고급어휘",
      vocabType: "중상급 핵심단어",
      expression: "savvy",
      ipa: "/ˈsævi/",
      korPrompt: "요즘은 기술과 AI 도구를 똑똑하게 잘 다루고 요령이 빠삭한 사람들이 훨씬 앞서 나간다.",
      clozeSentence: "People who are tech-_____ can save hours of work every single day.",
      fullSentence: "People who are tech-savvy can save hours of work every single day.",
      literalTrap: "💎 실전 고급 어휘: '지식이 풍부하고 실전 감각·요령이 빠삭한'이라는 뜻으로, 주로 명사 뒤에 붙어 'tech-savvy(IT에 빠삭한)', 'business-savvy(사업 수완이 좋은)'로 쓰입니다.",
      nuanceTip: "💡 인터뷰 & 브이로그 포인트: 단순히 책으로만 아는(smart) 게 아니라, 실전 감각과 눈치가 빨라 도구를 기가 막히게 잘 활용하는 사람을 칭찬할 때 씁니다.",
      synonymContrast: "'good at computers'는 초등학생 영어처럼 들리지만, 'tech-savvy'는 즉시 원어민 비즈니스 영어가 됩니다.",
      tags: ["셀럽인터뷰", "비즈니스감각", "핵심형용사"]
    },

    // ================= [Track B: 일상 브이로그 & 비즈니스 실전 (Vlog & Work)] =================
    {
      id: "b_vw_01",
      track: "track_b",
      series: "vlog_work",
      seriesLabel: "💼 브이로그 & 비즈니스",
      vocabType: "구동사·이디엄",
      expression: "have a lot on one's plate",
      ipa: "/hæv ə lɑːt ɑːn wʌnz pleɪt/",
      korPrompt: "12월 중순부터는 남편도 혼자 근무하고 나도 근무를 나가야 해서 처리할 일과 일정이 산더미야.",
      clozeSentence: "I _____ a _____ on my _____ this month with my new work schedule.",
      fullSentence: "I have a lot on my plate this month with my new work schedule.",
      literalTrap: "❌ 직역 함정: '접시 위에 음식이 많다' → 지금 맡고 있는 일과 책임이 접시에 가득 차 있다는 뜻입니다.",
      nuanceTip: "💡 브이로그 포인트: 맨날 쓰는 'I'm very busy' 대신 브이로그 오프닝이나 직장 동료와의 대화에서 근황을 전할 때 가장 자연스러운 원어민 표현입니다.",
      synonymContrast: "'My plate is full right now'라고 하면 정중하게 추가 업무를 거절하는 표현이 됩니다.",
      tags: ["브이로그근황", "근무일정", "Busy탈출"]
    },
    {
      id: "b_vw_02",
      track: "track_b",
      series: "vlog_work",
      seriesLabel: "💼 브이로그 & 비즈니스",
      vocabType: "구동사·이디엄",
      expression: "get the hang of ~",
      ipa: "/ɡet ðə hæŋ əv/",
      korPrompt: "처음엔 이 공부 루틴이 낯설었는데, 며칠 직접 해보니까 이제 완전히 요령과 감을 잡았어!",
      clozeSentence: "It felt unfamiliar at first, but I'm finally _____ the _____ of this routine.",
      fullSentence: "It felt unfamiliar at first, but I'm finally getting the hang of this routine.",
      literalTrap: "❌ 직역 함정: '걸려 있는 모양새를 얻다' → 도구나 시스템이 손에 익어 능숙하게 다루는 감을 잡았다는 뜻입니다.",
      nuanceTip: "💡 브이로그 성장 포인트: 새로운 근무지 업무나 하루 2시간 영어 루틴에 적응해 가는 과정을 말할 때 필수적으로 쓰이는 구문입니다.",
      synonymContrast: "머리로만 배우는 'learn'과 달리 몸과 감각으로 완전히 체득했을 때 씁니다.",
      tags: ["브이로그성장", "근무적응", "필수숙어"]
    },
    {
      id: "b_vw_03",
      track: "track_b",
      series: "vlog_work",
      seriesLabel: "💼 브이로그 & 비즈니스",
      vocabType: "구동사·이디엄",
      expression: "call it a day",
      ipa: "/kɔːl ɪt ə deɪ/",
      korPrompt: "오늘 목표한 2시간 공부 분량을 다 끝냈으니, 오늘 일과는 여기서 기분 좋게 마무리하자!",
      clozeSentence: "We've finished our two-hour session, so let's _____ it a _____.",
      fullSentence: "We've finished our two-hour session, so let's call it a day.",
      literalTrap: "❌ 직역 함정: '그것을 하루라고 부르다' → '오늘 하루 치 몫은 충분히 다 했으니 여기서 퇴근/마무리하자'라는 뜻입니다.",
      nuanceTip: "💡 브이로그 엔딩 포인트: 스터디 브이로그나 퇴근 브이로그 마지막 멘트로 'Let's call it a day!'를 쓰면 원어민 감성이 100% 살아납니다.",
      synonymContrast: "밤늦게 끝날 때는 'Let's call it a night!'으로 바꿔 쓸 수 있습니다.",
      tags: ["브이로그엔딩", "퇴근/마무리", "필수구어"]
    },
    {
      id: "b_vw_04",
      track: "track_b",
      series: "vlog_work",
      seriesLabel: "💼 브이로그 & 비즈니스",
      vocabType: "구동사·이디엄",
      expression: "play it by ear",
      ipa: "/pleɪ ɪt baɪ ɪr/",
      korPrompt: "3주 동안 근무 일정이 어떻게 돌아갈지 봐야 하니까, 미리 못 박지 말고 그때 상황 봐서 유동적으로 정하자.",
      clozeSentence: "Let's not lock in the plans yet; we can just _____ it by _____.",
      fullSentence: "Let's not lock in the plans yet; we can just play it by ear.",
      literalTrap: "❌ 직역 함정: '귀로 연주하다' → 악보 없이 현장 음악 흐름을 귀로 들으며 즉흥적으로 맞춰 연주하던 데서 유래했습니다.",
      nuanceTip: "💡 일상 & 오피스 포인트: 한국인이 영작할 때 가장 막히는 '상황 봐가면서 유동적으로 하자'를 단 4단어로 해결해 주는 마법의 표현입니다.",
      synonymContrast: "'up in the air(아직 미정인)'와 한 문장으로 묶어 쓰면 원어민 그 자체가 됩니다.",
      tags: ["일정조율", "일상&비즈니스", "원어민최애"]
    }
  ],

  // --------------------------------------------------------------------------
  // 2. [3단계 자막 디톡스 (2-2-2 기법)] & 섀도잉(Shadowing) 실전 대본
  // --------------------------------------------------------------------------
  scenes: [
    {
      id: "scene_a1",
      track: "track_a",
      series: "modern_family",
      title: "EP 01. [모던패밀리 & 프렌즈 스타일] 저녁 약속 취소와 솔직한 속마음 토크",
      situation: "퇴근 후 저녁을 먹기로 한 친구가 업무 과부하(overwhelmed)로 약속을 미루려 하자(take a rain check), 서로 하소연(vent)하며 따뜻하게 격려하는 시트콤 대화",
      lines: [
        {
          speaker: "Claire",
          eng: "Hey! Are we still on for dinner at seven? You look a bit overwhelmed today.",
          kor: "있잖아! 우리 7시에 저녁 먹는 거 그대로 유효하지? 오늘 너 할 일에 치여서 좀 벅차 보이네.",
          phoneticTip: "still on for(/stɪl ɑːn fər/)를 한 호흡으로 묶고, overwhelmed(/ˌoʊvərˈwelmd/)의 /w/와 /l/ 발성 포인트를 정확히 짚어주세요.",
          highlight: "overwhelmed"
        },
        {
          speaker: "Phil",
          eng: "Honestly, I'm afraid I'll have to take a rain check tonight. I have so much on my plate.",
          kor: "솔직히 오늘 저녁은 아쉽지만 다음 기회로 미뤄야 할 것 같아. 지금 처리해야 할 일이 산더미거든.",
          phoneticTip: "have to(/hæftə/) + take a(/teɪkə/)가 연음되어 '해프터 테이커 레인첵'으로 부드럽게 이어집니다.",
          highlight: "take a rain check"
        },
        {
          speaker: "Claire",
          eng: "Stop beating around the bush. Did your boss talk to you in that condescending tone again?",
          kor: "돌려 말하지 말고 솔직히 말해봐. 혹시 상사가 또 그 은근히 남 깔보듯 가르치려 드는 말투로 뭐라 했어?",
          phoneticTip: "beating around(/biːɾɪŋ əˈraʊnd/)의 플랩 T와 condescending(/ˌkɑːndɪˈsendɪŋ/)의 세 번째 음절(-scend-) 강세가 핵심입니다.",
          highlight: "condescending"
        },
        {
          speaker: "Phil",
          eng: "Yeah, I just needed to vent for a minute. People micromanaging me is my biggest pet peeve.",
          kor: "응, 그냥 잠깐 속 시원히 하소연하고 싶었어. 남이 사사건건 일일이 간섭하는 건 내가 제일 못 참는 거슬리는 일이거든.",
          phoneticTip: "vent for a(/vent fər ə/)에서 for a는 힘 빠진 슈와(/fərə/)로 스치듯 지나가고 pet peeve에 강세를 줍니다.",
          highlight: "vent / pet peeve"
        },
        {
          speaker: "Claire",
          eng: "Cut yourself some slack! Let's grab a spontaneous coffee for ten minutes and call it a day.",
          kor: "스스로를 너무 몰아세우지 마! 우리 즉흥적으로 10분만 커피 한잔 마시고 오늘 일과는 기분 좋게 마무리하자.",
          phoneticTip: "spontaneous(/spɑːnˈteɪniəs/)의 '-teɪ-' 강세와 call it a day(/kɔːl ɪɾ ə deɪ/ '컬리러 데이') 연음을 똑같이 카피해 보세요.",
          highlight: "spontaneous / call it a day"
        }
      ]
    },
    {
      id: "scene_b1",
      track: "track_b",
      series: "the_office",
      title: "EP 02. [더 오피스 & 셀럽 인터뷰 스타일] 새 근무 스케줄 적응 & 프로페셔널 대화",
      situation: "3주간의 새 근무 기간을 시작하며 동료와 업무 현황을 맞추고(up to speed), 새로운 영어 자동화 시스템에 공감(resonate)하며 감을 잡아가는(get the hang of) 대화",
      lines: [
        {
          speaker: "Sarah",
          eng: "Morning! Before my shift starts, could you bring me up to speed on the new workflow?",
          kor: "좋은 아침이에요! 제 근무가 시작되기 전에, 새로 바뀐 업무 흐름에 대해 최신 상황을 공유해 주실 수 있을까요?",
          phoneticTip: "bring me up to speed(/brɪŋ mi ʌp tə spiːd/)에서 to는 /tə/로 힘을 빼고 speed의 장모음 /iː/를 명확히 잡아줍니다.",
          highlight: "bring me up to speed"
        },
        {
          speaker: "Alex",
          eng: "Of course! Let's touch base for ten minutes so we're completely on the same page.",
          kor: "그럼요! 우리 방향이 완벽히 일치하도록 10분 정도만 간단히 상황을 맞춰보죠.",
          phoneticTip: "touch base와 on the same page는 끊어 읽지 말고 하나의 덩어리(Chunk) 리듬으로 발음하세요.",
          highlight: "on the same page"
        },
        {
          speaker: "Sarah",
          eng: "At first I was skeptical about this automation tool, but it really resonated with me.",
          kor: "처음엔 이 자동화 도구에 대해 반신반의하며 회의적이었는데, 써보니 제 필요와 딱 맞아떨어져 깊이 공감됐어요.",
          phoneticTip: "skeptical(/ˈskeptɪkl/)과 resonated with me(/ˈrezəneɪɾɪd wɪð mi/)를 발음할 때 강세 음절에서 호흡을 실어주세요.",
          highlight: "skeptical / resonated"
        },
        {
          speaker: "Alex",
          eng: "You're so tech-savvy and meticulous! You always articulate your ideas so clearly.",
          kor: "기술 활용 감각도 빠삭하시고 정말 꼼꼼하시네요! 항상 생각을 정말 조리 있고 명확하게 표현하시는 것 같아요.",
          phoneticTip: "meticulous(/məˈtɪkjələs/)와 동사 articulate(/ɑːrˈtɪkjuleɪt/)는 원어민 인터뷰에서 지적인 인상을 주는 최고의 발성 연습 단어입니다.",
          highlight: "meticulous / articulate"
        },
        {
          speaker: "Sarah",
          eng: "Thanks! I'm finally getting the hang of it. For next week's schedule, let's just play it by ear.",
          kor: "고마워요! 이제 드디어 완전히 감을 잡았어요. 다음 주 스케줄은 그때 상황 봐서 유동적으로 정하기로 해요.",
          phoneticTip: "getting the hang of it('게링 더 행어빗')과 play it by ear('플레이 잇 바이 이어')를 원어민 속도와 100% 똑같이 섀도잉하세요.",
          highlight: "getting the hang of it / play it by ear"
        }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 3. [발성포인트 교정 & 섀도잉] 44개 발음기호 중 한국인 필수 교정 포인트
  // --------------------------------------------------------------------------
  phonetics: [
    {
      id: "ipa_01",
      symbol: "/ɾ/ (Flap T 연음)",
      category: "미국식 연음 · 발성포인트 01",
      title: "모음 사이 T가 부드럽게 굴러가는 '플랩 T (Flap T)'",
      muscleGuide: "혀끝을 윗잇몸에 세게 붙였다가 터뜨리지 말고, 한국어 'ㄹ'처럼 윗잇몸을 0.05초 만에 가볍게 튕기며 소리를 연결합니다.",
      targetWords: ["call it a day (/kɔːl ɪɾ ə deɪ/)", "get the hang of it (/ɡeɾ ðə hæŋ əv ɪt/)", "beating around (/biːɾɪŋ əˈraʊnd/)"],
      practiceSentence: "I'm finally getting the hang of it, so let's call it a day.",
      practiceKor: "이제 드디어 감을 잡았으니 오늘 일과는 여기서 마무리하자."
    },
    {
      id: "ipa_02",
      symbol: "/ə/ (Schwa 약화모음)",
      category: "원어민 리듬 · 발성포인트 02",
      title: "교포 억양의 핵심! 강세 없는 모음 힘 빼기 (Schwa)",
      muscleGuide: "모든 단어를 또박또박 읽지 마세요. 전치사(to, of, for, on)와 강세 없는 모음은 턱과 혀에 힘을 완전히 빼고 짧은 '어(/ə/)'로 스쳐 지나가야 핵심 어휘가 살아납니다.",
      targetWords: ["meticulous (/məˈtɪkjələs/)", "spontaneous (/spɑːnˈteɪniəs/)", "up to speed (/ʌp tə spiːd/)"],
      practiceSentence: "Could you bring me up to speed so we're on the same page?",
      practiceKor: "우리 방향이 일치하도록 최신 진행 상황을 공유해 주실래요?"
    },
    {
      id: "ipa_03",
      symbol: "/ɪ/ vs /iː/ (이완 vs 긴장)",
      category: "모음 구분 · 발성포인트 03",
      title: "한국어 '이'로 통일하면 어색해지는 이완모음 /ɪ/와 장모음 /iː/",
      muscleGuide: "/iː/(beans, peeve)는 입꼬리를 살짝 당기며 선명하게 소리 내고, /ɪ/(spill, hit, bit)는 입에 힘을 풀고 '이'와 '에' 중간 소리로 툭 떨어뜨립니다.",
      targetWords: ["spill the beans (/spɪl ðə biːnz/)", "pet peeve (/pet piːv/)", "skeptical (/ˈskeptɪkl/)"],
      practiceSentence: "Don't spill the beans about my biggest pet peeve.",
      practiceKor: "내가 제일 못 참는 거슬리는 버릇에 대해 비밀을 불지 마."
    },
    {
      id: "ipa_04",
      symbol: "/v/ & /f/ (순치 마찰음)",
      category: "자음 발성 · 발성포인트 04",
      title: "vent, overwhelmed, savvy의 품격을 결정하는 윗니-아랫입술 마찰",
      muscleGuide: "윗니 끝을 아랫입술 안쪽 경계에 살짝 얹고 성대를 강하게 울려주면 /v/(vent, savvy, overwhelmed), 바람만 빼면 /f/(feet, off)가 됩니다.",
      targetWords: ["vent (/vent/)", "savvy (/ˈsævi/)", "overwhelmed (/ˌoʊvərˈwelmd/)", "cold feet (/koʊld fiːt/)"],
      practiceSentence: "I felt overwhelmed at work, so I just needed to vent.",
      practiceKor: "업무가 너무 벅차서 그냥 속 시원히 하소연이 필요했어."
    },
    {
      id: "ipa_05",
      symbol: "/r/ vs /l/ (혀 위치 고정)",
      category: "유음 교정 · 발성포인트 05",
      title: "resonate, articulate, rain check의 선명한 R/L 분리",
      muscleGuide: "/r/을 발음할 때는 혀끝이 입천장 어디에도 닿지 않게 뒤로 당기고 입술을 살짝 앞으로 모으세요. /l/은 혀끝을 윗니 바로 뒤 잇몸에 확실히 붙여줍니다.",
      targetWords: ["resonate (/ˈrezəneɪt/)", "articulate (/ɑːrˈtɪkjuleɪt/)", "rain check (/ˈreɪn tʃek/)"],
      practiceSentence: "The way she articulated her story really resonated with me.",
      practiceKor: "그녀가 자신의 이야기를 조리 있게 표현하는 방식이 내게 깊은 공감을 주었어."
    },
    {
      id: "ipa_06",
      symbol: "/θ/ & /ð/ (혀끝 치간음)",
      category: "자음 발성 · 발성포인트 06",
      title: "under the weather를 자연스럽게 잇는 혀끝 마찰음",
      muscleGuide: "윗니와 아랫니 사이에 혀끝을 1~2mm만 가볍게 대고 공기를 흘려보내면서 목울림을 주면 자연스러운 /ð/가 연결됩니다.",
      targetWords: ["under the weather (/ˈʌndər ðə ˈweðər/)", "thoughts (/θɔːts/)", "with me (/wɪð mi/)"],
      practiceSentence: "I've been feeling a bit under the weather since yesterday.",
      practiceKor: "어제부터 몸이 좀 으슬으슬하고 컨디션이 안 좋네."
    }
  ]
};
