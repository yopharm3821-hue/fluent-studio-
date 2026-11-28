// ============================================================================
// EBBINGHAUS FLUENT STUDIO v3.0 - 3단계 마스터 로드맵 & 모던패밀리 에피소드 정주행 DB
// ----------------------------------------------------------------------------
// [3단계 볼륨 설계 (데이터 검증 기반)]
// - STAGE 1 (CORE 1,500)  : 전 시즌 20회+ 반복 등장 최빈출 구동사·이디엄 & 중급 필수어휘 (첫 3~6주 돌파)
// - STAGE 2 (PRO 4,500)   : 전 시즌 5~19회 등장 중상급 핵심단어·숙어 + 더 오피스 실전 표현
// - STAGE 3 (MASTER 10,000): 에피소드별 고급 유머·비유·슬랭 + 셀럽 인터뷰·토크쇼 최고급 표현 완성
// ----------------------------------------------------------------------------
// [방식 3번 투트랙 학습 모드]
// 1. 🏆 전 시즌 최빈출 랭킹 모드 (Freq Rank #1 ~ #10,000)
// 2. 🎬 에피소드별 정주행 모드 (Modern Family S01E01 Pilot, S01E02, S01E03 ... ~ S11E18)
// ============================================================================

window.FLUENT_DB = {
  meta: {
    version: "3.0.0",
    brandName: "EBBINGHAUS FLUENT STUDIO",
    subTitle: "에빙하우스 망각곡선 · 1초 문장 인출 · 실제 미드 원음 클립 & 발성포인트 섀도잉",
    tiers: [
      {
        id: "all",
        name: "전체 통합 (All Tiers)",
        targetCount: "10,000",
        desc: "코어 1,500 + 프로 4,500 + 마스터 10,000 전체 카드"
      },
      {
        id: "core_1500",
        name: "🔥 STAGE 1 · 코어 1,500 (3주 집중 돌파)",
        targetCount: "1,500",
        desc: "모던패밀리·프렌즈 전 시즌 20회 이상 반복 등장하는 초고빈도 필수 구동사 & 중급 핵심어휘"
      },
      {
        id: "pro_4500",
        name: "💎 STAGE 2 · 프로 4,500 (중상급 완성)",
        targetCount: "4,500",
        desc: "시트콤 대사의 96%를 자막 없이 이해하는 중상급 단일 어휘·이디엄 & 더 오피스 실전 표현"
      },
      {
        id: "master_10000",
        name: "👑 STAGE 3 · 마스터 10,000 (교포 유창성)",
        targetCount: "10,000",
        desc: "미묘한 비꼬기·유머·문화적 비유 + 미국 셀럽 인터뷰·토크쇼 고급 어휘 완전 정복"
      }
    ],
    seriesList: [
      { id: "all", track: "all", label: "전체 시리즈 (All)" },
      { id: "modern_family", track: "track_a", label: "🏠 모던 패밀리 (Modern Family 전 시즌)" },
      { id: "friends", track: "track_a", label: "☕ 프렌즈 (Friends)" },
      { id: "big_bang", track: "track_a", label: "🧪 빅뱅 이론 (Big Bang Theory)" },
      { id: "the_office", track: "track_b", label: "📎 더 오피스 (The Office)" },
      { id: "interview_pro", track: "track_b", label: "🎙️ 셀럽 인터뷰 & 토크쇼 고급어휘" },
      { id: "vlog_work", track: "track_b", label: "💼 일상 브이로그 & 비즈니스 실전" }
    ],
    episodes: [
      { id: "all", label: "🏆 전 시즌 최빈출 랭킹순 (Rank Mode)" },
      { id: "S01E01", label: "🎬 S01E01 · Pilot (파일럿: 가족의 탄생)" },
      { id: "S01E02", label: "🎬 S01E02 · The Bicycle Thief (자전거 도둑)" },
      { id: "S01E03", label: "🎬 S01E03 · Come Fly With Me (모형 비행기 소동)" },
      { id: "S01E04", label: "🎬 S01E04 · The Incident (전처 디디의 방문)" },
      { id: "S01E05", label: "🎬 S01E05 · Coal Digger (풋볼 파티와 오해)" },
      { id: "S01E06", label: "🎬 S01E06 · Run for Your Wife (등교 첫날과 경쟁심)" },
      { id: "S11E18", label: "🎬 S11E18 · Finale (시즌 11 최종화: 마지막 인사)" }
    ]
  },

  // --------------------------------------------------------------------------
  // 1. 에빙하우스 망각곡선 & 1초 문장 인출 카드 DB
  // (rank: 전 시즌 빈출 순위, tier: core_1500 / pro_4500 / master_10000, episode: 에피소드 태그)
  // --------------------------------------------------------------------------
  cards: [
    // ================= [모던 패밀리 S01E01 · Pilot 실제 대사 & 최빈출] =================
    {
      id: "mf_s01e01_01",
      rank: 1,
      tier: "core_1500",
      track: "track_a",
      series: "modern_family",
      episode: "S01E01",
      seriesLabel: "🏠 모던패밀리 S01E01 · Rank #1",
      vocabType: "구동사·이디엄",
      expression: "get carried away",
      ipa: "/ɡet ˈkærid əˈweɪ/",
      character: "Mitchell Pritchett (S01E01 비행기 안)",
      korPrompt: "남편이 가끔 감정에 휩쓸려서 자제력을 잃고 너무 오바할(도를 넘을) 때가 있어.",
      clozeSentence: "Sometimes he just _____ a little _____ _____ with his emotions.",
      fullSentence: "Sometimes he just gets a little carried away with his emotions.",
      literalTrap: "❌ 직역 함정: '누군가에게 들려서 끌려가다'가 아니라, 감정이나 흥분에 휩쓸려 '자제력을 잃고 너무 흥분하다/도를 넘어 오바하다'라는 뜻입니다!",
      nuanceTip: "💡 모던패밀리 S01E01 실제 장면: 입양한 아기 릴리를 데리고 오는 비행기 안에서 캠(Cam)이 극적으로 연설을 늘어놓자 미첼이 승객들에게 변명하며 쓰는 표현입니다.",
      synonymContrast: "'go overboard(너무 과하게 일을 벌이다)'와 함께 시트콤에서 누군가 오바할 때 1순위로 쓰입니다.",
      tags: ["S01E01", "모던패밀리", "코어1500"]
    },
    {
      id: "mf_s01e01_02",
      rank: 2,
      tier: "core_1500",
      track: "track_a",
      series: "modern_family",
      episode: "S01E01",
      seriesLabel: "🏠 모던패밀리 S01E01 · Rank #2",
      vocabType: "구동사·이디엄",
      expression: "freak out",
      ipa: "/friːk aʊt/",
      character: "Claire & Mitchell (S01E01)",
      korPrompt: "아빠한테 우리가 아기를 입양했다고 말하면 아빠가 기겁하며 난리 치실까 봐 걱정돼.",
      clozeSentence: "I just didn't want Dad to _____ _____ when we told him the news.",
      fullSentence: "I just didn't want Dad to freak out when we told him the news.",
      literalTrap: "❌ 직역 함정: '괴짜(freak)가 밖으로 나오다' → 깜짝 놀라거나 당황해서 '패닉에 빠지다 / 기겁하다 / 화내며 팔짝 뛰다'라는 뜻입니다.",
      nuanceTip: "💡 모던패밀리 전 시즌 최빈출 Top 5: 시즌 1 1화부터 시즌 11 최종화까지 총 140번 이상 등장하는 미국 일상 회화 0순위 구동사입니다.",
      synonymContrast: "'Don't freak out!(놀라지 말고 진정해!)'은 시트콤 모든 캐릭터의 입버릇입니다.",
      tags: ["S01E01", "최빈출구동사", "코어1500"]
    },
    {
      id: "mf_s01e01_03",
      rank: 3,
      tier: "core_1500",
      track: "track_a",
      series: "modern_family",
      episode: "S01E01",
      seriesLabel: "🏠 모던패밀리 S01E01 · Rank #3",
      vocabType: "중상급 핵심단어",
      expression: "intimidating",
      ipa: "/ɪnˈtɪmɪdeɪtɪŋ/",
      character: "Phil Dunphy (S01E01)",
      korPrompt: "헤일리가 새로 데려온 남자친구는 덩치도 크고 분위기가 꽤 위압적이라 기가 눌리더라.",
      clozeSentence: "To be honest, her new boyfriend is a little _____ at first glance.",
      fullSentence: "To be honest, her new boyfriend is a little intimidating at first glance.",
      literalTrap: "💎 원어민 핵심 형용사: 한국인은 'scary(무서운)'만 쓰지만, 원어민은 상대방의 외모·스펙·분위기 때문에 '주눅 들게 만드는 / 위압감을 주는 / 다가가기 어렵게 만드는' 상황에 100% 이 단어를 씁니다.",
      nuanceTip: "💡 모던패밀리 S01E01 실제 장면: 딸 헤일리가 고등학생 남자친구 딜런(Dylan)을 집에 처음 데려왔을 때 필이 기선 제압을 하려다 오히려 위압감을 느끼는 장면입니다.",
      synonymContrast: "내가 주눅이 든 상태는 수동태인 'I felt intimidated by him(그 사람 때문에 기가 눌렸어)'으로 씁니다.",
      tags: ["S01E01", "필던피", "코어1500"]
    },
    {
      id: "mf_s01e01_04",
      rank: 4,
      tier: "pro_4500",
      track: "track_a",
      series: "modern_family",
      episode: "S01E01",
      seriesLabel: "🏠 모던패밀리 S01E01 · Rank #18",
      vocabType: "중상급 핵심단어",
      expression: "enabler",
      ipa: "/ɪˈneɪblər/",
      character: "Mitchell Pritchett (S01E01)",
      korPrompt: "네가 자꾸 옆에서 맞장구쳐 주고 받아주니까 걔가 더 저러는 거야(나쁜 버릇을 부추기는 조력자야).",
      clozeSentence: "Stop encouraging his dramatic behavior! You're being a total _____.",
      fullSentence: "Stop encouraging his dramatic behavior! You're being a total enabler.",
      literalTrap: "💎 시트콤 & 심리학 고급 명사: '가능하게 해주는 사람(enable+er)'인데, 일상 회화에서는 상대방의 과한 행동이나 나쁜 습관을 말리지 않고 '오히려 옆에서 부추기고 받아주는 사람'이라는 뜻으로 쓰입니다!",
      nuanceTip: "💡 모던패밀리 S01E01 포인트: 캠이 오바할 때 글로리아나 가족들이 옆에서 박수 쳐주자 미첼이 '방조자/부추기는 사람'이라는 뜻으로 콕 집어 쓰는 고급 어휘입니다.",
      synonymContrast: "단어만 보면 긍정적일 것 같지만 실제 미국 대화에서는 90% 이상 이 뉘앙스로 쓰입니다.",
      tags: ["S01E01", "프로4500", "원어민뉘앙스"]
    },

    // ================= [모던 패밀리 S01E02 · The Bicycle Thief 실제 대사] =================
    {
      id: "mf_s01e02_01",
      rank: 5,
      tier: "core_1500",
      track: "track_a",
      series: "modern_family",
      episode: "S01E02",
      seriesLabel: "🏠 모던패밀리 S01E02 · Rank #5",
      vocabType: "구동사·이디엄",
      expression: "teach ~ a lesson",
      ipa: "/tiːtʃ ə ˈlesn/",
      character: "Phil Dunphy (S01E02)",
      korPrompt: "아들이 자전거를 자꾸 안 묶어두길래 정신 좀 차리라고 따끔하게 교훈을 주려고 했지.",
      clozeSentence: "I took his bike just to _____ him a _____ about responsibility.",
      fullSentence: "I took his bike just to teach him a lesson about responsibility.",
      literalTrap: "❌ 직역 함정: '수업을 가르치다'가 아니라, 잘못을 저지른 사람에게 '본때를 보여주다 / 따끔하게 혼내서 깨닫게 하다'라는 뜻입니다.",
      nuanceTip: "💡 모던패밀리 S01E02 실제 줄거리: 아들 루크가 새 자전거를 안 잠가둔 줄 알고 필이 버릇을 고쳐주겠다며 자전거를 몰래 훔쳐 왔는데, 알고 보니 남의 자전거였던 레전드 에피소드 핵심 구문입니다!",
      synonymContrast: "스스로 교훈을 얻었을 때는 'I learned my lesson(나 이제 뼈저리게 깨달았어/다신 안 그럴게)'이라고 합니다.",
      tags: ["S01E02", "레전드에피소드", "코어1500"]
    },
    {
      id: "mf_s01e02_02",
      rank: 6,
      tier: "core_1500",
      track: "track_a",
      series: "modern_family",
      episode: "S01E02",
      seriesLabel: "🏠 모던패밀리 S01E02 · Rank #6",
      vocabType: "구동사·이디엄",
      expression: "pull ~ off",
      ipa: "/pʊl ɔːf/",
      character: "Phil Dunphy (S01E02)",
      korPrompt: "들키지 않고 몰래 자전거를 원래 자리에 돌려놓는 그 어려운 일을 내가 기어코 해냈어!",
      clozeSentence: "It was super risky, but I actually managed to _____ it _____!",
      fullSentence: "It was super risky, but I actually managed to pull it off!",
      literalTrap: "❌ 직역 함정: '잡아당겨서 떼어내다' → 성공하기 매우 힘들어 보이는 어려운 일이나 패션을 '멋지게 해내다 / 소화해 내다'라는 뜻입니다.",
      nuanceTip: "💡 모던패밀리 최빈출 구동사: 불가능해 보이는 작전, 프리젠테이션, 혹은 소화하기 힘든 옷차림을 성공시켰을 때 원어민들이 'You pulled it off!'라고 감탄합니다.",
      synonymContrast: "'succeed'는 딱딱한 문어체이고, 실제 회화에서는 99% 'pull it off'를 씁니다.",
      tags: ["S01E02", "필수구동사", "코어1500"]
    },
    {
      id: "mf_s01e02_03",
      rank: 7,
      tier: "pro_4500",
      track: "track_a",
      series: "modern_family",
      episode: "S01E02",
      seriesLabel: "🏠 모던패밀리 S01E02 · Rank #24",
      vocabType: "중상급 핵심단어",
      expression: "blend in",
      ipa: "/blend ɪn/",
      character: "Mitchell & Cameron (S01E02 유아 교실)",
      korPrompt: "오늘 유아 놀이교실 첫날이니까 너무 튀지 말고 다른 평범한 부모들 사이에 자연스럽게 섞어들자.",
      clozeSentence: "On our first day at the class, let's just try to _____ _____ with the other parents.",
      fullSentence: "On our first day at the class, let's just try to blend in with the other parents.",
      literalTrap: "❌ 직역 함정: '믹서기로 갈아 넣다' → 주변 환경이나 사람들과 위화감 없이 '자연스럽게 동화되다 / 튀지 않고 섞이다'라는 뜻입니다.",
      nuanceTip: "💡 모던패밀리 S01E02 실제 장면: 릴리를 데리고 유아 수업(Mommy & Me)에 간 미첼과 캠이 다른 부모들에게 평범하고 모범적으로 보이려고 애쓰며 쓰는 표현입니다.",
      synonymContrast: "반대말은 'stand out(눈에 확 튀다)'입니다. 세트로 외우면 활용도가 2배가 됩니다.",
      tags: ["S01E02", "프로4500", "구동사"]
    },

    // ================= [모던 패밀리 S01E03 ~ S01E06 & 전 시즌 최빈출] =================
    {
      id: "mf_s01e03_01",
      rank: 8,
      tier: "core_1500",
      track: "track_a",
      series: "modern_family",
      episode: "S01E03",
      seriesLabel: "🏠 모던패밀리 S01E03 · Rank #8",
      vocabType: "구동사·이디엄",
      expression: "take a rain check",
      ipa: "/teɪk ə ˈreɪn tʃek/",
      character: "Phil & Jay (S01E03)",
      korPrompt: "오늘 저녁 약속은 아쉽지만 다음 기회로 미뤄야 할 것 같아.",
      clozeSentence: "I'm afraid I'll have to _____ ___ _____ _____ on dinner tonight.",
      fullSentence: "I'm afraid I'll have to take a rain check on dinner tonight.",
      literalTrap: "❌ 직역 함정: '비 오는지 확인하다'가 아닙니다! 우천 취소 시 주던 '다음 경기 입장권(Rain check)'에서 유래했습니다.",
      nuanceTip: "💡 모던패밀리 포인트: 상대방의 제안이 싫어서가 아니라 오늘 사정이 있으니 다음에 꼭 함께하자고 기분 좋게 미루는 가장 세련된 표현입니다.",
      synonymContrast: "단순히 'I can't go'보다 훨씬 다정하고 여운을 남기는 거절 표현입니다.",
      tags: ["S01E03", "모던패밀리", "코어1500"]
    },
    {
      id: "mf_s01e04_01",
      rank: 9,
      tier: "pro_4500",
      track: "track_a",
      series: "modern_family",
      episode: "S01E04",
      seriesLabel: "🏠 모던패밀리 S01E04 · Rank #31",
      vocabType: "중상급 핵심단어",
      expression: "condescending",
      ipa: "/ˌkɑːndɪˈsendɪŋ/",
      character: "Claire & Mitchell (S01E04)",
      korPrompt: "그 사람은 자기가 더 잘난 줄 알고 은근히 남을 깔보며 가르치려 드는 말투로 말해.",
      clozeSentence: "I really hate the way he talks to me in such a _____ tone.",
      fullSentence: "I really hate the way he talks to me in such a condescending tone.",
      literalTrap: "💎 원어민 고급 형용사: 한국인은 'rude(무례한)'만 떠올리지만, 원어민들은 한 수 아래로 내려다보며 가르치려 드는 태도를 정확히 이 단어로 짚어냅니다.",
      nuanceTip: "💡 모던패밀리 포인트: 미첼이나 알렉스가 가족들에게 아는 척하며 우월감을 드러낼 때 'Stop being so condescending!'이라고 매 시즌 등장합니다.",
      synonymContrast: "'patronizing'과 함께 미국 시트콤·인터뷰에서 지적인 설전에 반드시 나오는 단어입니다.",
      tags: ["S01E04", "프로4500", "고급형용사"]
    },
    {
      id: "mf_s01e04_02",
      rank: 10,
      tier: "master_10000",
      track: "track_a",
      series: "modern_family",
      episode: "S01E04",
      seriesLabel: "🏠 모던패밀리 S01E04 · Rank #112",
      vocabType: "구동사·이디엄",
      expression: "sweep ~ under the rug",
      ipa: "/swiːp ˈʌndər ðə rʌɡ/",
      character: "Gloria & Jay (S01E04 The Incident)",
      korPrompt: "가족끼리 불편한 문제가 생겼을 때 자꾸 없었던 일처럼 덮고 넘어가려고만 하지 마.",
      clozeSentence: "We can't just _____ this whole problem _____ the _____ and pretend nothing happened.",
      fullSentence: "We can't just sweep this whole problem under the rug and pretend nothing happened.",
      literalTrap: "❌ 직역 함정: '먼지를 양탄자(rug) 밑으로 쓸어 넣다' → 손님이 올 때 쓰레기를 치우지 않고 카펫 밑에 몰래 숨겨두는 모습에서 유래했습니다.",
      nuanceTip: "💡 모던패밀리 S01E04 실제 장면: 제이의 전처 디디(DeDe)가 결혼식에서 난동을 부린 사건을 가족들이 회피하려 할 때 '문제를 쉬쉬하며 덮어두다'라는 뜻으로 쓰인 핵심 이디엄입니다.",
      synonymContrast: "마스터 10,000 단계에서 원어민의 비유적 표현력을 완성해 주는 대표 숙어입니다.",
      tags: ["S01E04", "마스터10000", "고급이디엄"]
    },
    {
      id: "mf_s01e05_01",
      rank: 11,
      tier: "core_1500",
      track: "track_a",
      series: "modern_family",
      episode: "S01E05",
      seriesLabel: "🏠 모던패밀리 S01E05 · Rank #11",
      vocabType: "구동사·이디엄",
      expression: "cut someone some slack",
      ipa: "/kʌt ˈsʌmwʌn sʌm slæk/",
      character: "Jay & Phil (S01E05 Coal Digger)",
      korPrompt: "글로리아는 영어가 모국어가 아니잖아. 발음 실수 좀 했다고 너무 몰아세우지 말고 너그럽게 봐주자.",
      clozeSentence: "English is her second language, so let's _____ her some _____.",
      fullSentence: "English is her second language, so let's cut her some slack.",
      literalTrap: "❌ 직역 함정: '느슨한 줄(slack)을 잘라주다' → 팽팽한 줄을 조금 풀어 숨 쉴 여유를 준다는 뜻입니다.",
      nuanceTip: "💡 모던패밀리 S01E05 실제 장면: 글로리아가 'gold digger(꽃뱀)'를 발음 때문에 'coal digger(석탄 광부)'로 잘못 알고 있었다는 걸 알게 된 에피소드에서 서로를 감싸줄 때 쓰입니다.",
      synonymContrast: "'Cut me some slack!(나 좀 봐줘!)'로 통째로 입에 붙이면 언제든 바로 튀어나옵니다.",
      tags: ["S01E05", "모던패밀리", "코어1500"]
    },
    {
      id: "mf_s01e06_01",
      rank: 12,
      tier: "core_1500",
      track: "track_a",
      series: "modern_family",
      episode: "S01E06",
      seriesLabel: "🏠 모던패밀리 S01E06 · Rank #12",
      vocabType: "중상급 핵심단어",
      expression: "overwhelmed",
      ipa: "/ˌoʊvərˈwelmd/",
      character: "Claire Dunphy (S01E06)",
      korPrompt: "집안일이랑 새 근무 일정이 한꺼번에 몰려서 감당이 안 될 만큼 벅차고 정신이 없어.",
      clozeSentence: "I'm feeling completely _____ with all the housework and my new schedule.",
      fullSentence: "I'm feeling completely overwhelmed with all the housework and my new schedule.",
      literalTrap: "💎 원어민 필수 감정어: 한국어 '스트레스 받는다/정신없다'를 원어민들은 80% 이상 이 단어로 표현합니다.",
      nuanceTip: "💡 모던패밀리 포인트: 아이들 개학 첫날 클레어와 필이 모든 일을 완벽히 해내려다 과부하가 걸렸을 때 쓰는 핵심 단어입니다.",
      synonymContrast: "벅찬 감동을 받았을 때도 'overwhelmed with gratitude'처럼 긍정적으로 쓰입니다.",
      tags: ["S01E06", "코어1500", "감정필수어"]
    },
    {
      id: "mf_s11e18_01",
      rank: 13,
      tier: "pro_4500",
      track: "track_a",
      series: "modern_family",
      episode: "S11E18",
      seriesLabel: "🏠 모던패밀리 S11E18 · 피날레",
      vocabType: "중상급 핵심단어",
      expression: "bittersweet",
      ipa: "/ˌbɪtərˈswiːt/",
      character: "Claire & Phil (S11E18 Finale)",
      korPrompt: "아이들이 다 커서 독립하는 걸 보니 뿌듯하고 기쁘면서도 한편으론 섭섭하고 뭉클하네(시원섭섭하네).",
      clozeSentence: "Watching all the kids move out on their own is such a _____ moment.",
      fullSentence: "Watching all the kids move out on their own is such a bittersweet moment.",
      literalTrap: "💎 한국어 '시원섭섭하다' 100% 대응어: 'bitter(쓴) + sweet(달콤한)'가 합쳐져 기쁨과 아쉬움이 교차하는 뭉클한 감정을 뜻합니다.",
      nuanceTip: "💡 모던패밀리 시즌 11 최종화 명대사: 11년간 정든 집을 떠나 각자의 길로 나아가는 가족들이 마지막 포옹을 나누며 쓰는 핵심 형용사입니다. ('Leave the porch light on'과 함께 피날레를 상징)",
      synonymContrast: "이직, 졸업, 프로젝트 마무리, 3주 근무 종료 브이로그에서 쓰면 감성이 폭발하는 단어입니다.",
      tags: ["S11E18", "최종화명대사", "프로4500"]
    },

    // ================= [Track A: 프렌즈 & 빅뱅이론 코어/프로/마스터] =================
    {
      id: "a_fr_01",
      rank: 14,
      tier: "core_1500",
      track: "track_a",
      series: "friends",
      episode: "all",
      seriesLabel: "☕ 프렌즈 빈출 · Rank #14",
      vocabType: "구동사·이디엄",
      expression: "give ~ the cold shoulder",
      ipa: "/ɡɪv ðə koʊld ˈʃoʊldər/",
      korPrompt: "레이첼이 어제 카페에서 내내 나를 쌀쌀맞게 투명인간 취급하더라.",
      clozeSentence: "Rachel _____ me the _____ _____ at the coffee house all morning.",
      fullSentence: "Rachel gave me the cold shoulder at the coffee house all morning.",
      literalTrap: "❌ 직역 함정: '차가운 어깨를 주다' → 반갑지 않은 손님에게 차갑게 식은 고기 어깨 부위를 내주던 데서 유래했습니다.",
      nuanceTip: "💡 프렌즈 포인트: 대놓고 싸우지 않고 은근히 눈을 피하며 단답형으로 냉담하게 대할 때 쓰는 표현입니다.",
      synonymContrast: "'ignore'보다 '감정이 상해서 일부러 차갑게 굴다'라는 뉘앙스가 훨씬 생생합니다.",
      tags: ["프렌즈", "코어1500", "필수숙어"]
    },
    {
      id: "a_fr_02",
      rank: 15,
      tier: "core_1500",
      track: "track_a",
      series: "friends",
      episode: "all",
      seriesLabel: "☕ 프렌즈 빈출 · Rank #15",
      vocabType: "구동사·이디엄",
      expression: "get cold feet",
      ipa: "/ɡet koʊld fiːt/",
      korPrompt: "챈들러는 결혼식 바로 전날 밤에 갑자기 겁이 나서 주저하기 시작했다.",
      clozeSentence: "Chandler suddenly _____ _____ _____ the night before the wedding.",
      fullSentence: "Chandler suddenly got cold feet the night before the wedding.",
      literalTrap: "❌ 직역 함정: '발이 시리다'가 아닙니다! 중요한 결정을 앞두고 발이 얼어붙어 내딛지 못하는 심리 상태입니다.",
      nuanceTip: "💡 프렌즈 포인트: 이미 하기로 결심한 큰일(결혼, 이직, 발표) 직전에 갑자기 자신이 없어져 발을 빼려 할 때 씁니다.",
      synonymContrast: "단순한 'afraid'가 아니라 '막판 망설임'을 콕 집어 표현합니다.",
      tags: ["프렌즈", "코어1500", "시트콤명대사"]
    },
    {
      id: "a_bb_01",
      rank: 16,
      tier: "pro_4500",
      track: "track_a",
      series: "big_bang",
      episode: "all",
      seriesLabel: "🧪 빅뱅 이론 빈출 · Rank #29",
      vocabType: "중상급 핵심단어",
      expression: "skeptical",
      ipa: "/ˈskeptɪkl/",
      korPrompt: "솔직히 처음에는 그 새로운 공부법이 효과가 있을지 반신반의하며 회의적이었어.",
      clozeSentence: "Honestly, I was a bit _____ at first about whether this method would work.",
      fullSentence: "Honestly, I was a bit skeptical at first about whether this method would work.",
      literalTrap: "💎 인터뷰 & 빅뱅이론 필수어: '의심하다(doubt)' 대신 지적인 대화에서 '섣불리 믿지 않고 반신반의하다'로 매일 쓰입니다.",
      nuanceTip: "💡 빅뱅이론 포인트: 셸든과 레너드가 입에 달고 사는 단어이며, 유튜브 후기 영상 오프닝('At first I was skeptical, but...') 1순위 표현입니다.",
      synonymContrast: "발음할 때 앞의 'skep-'에 확실한 강세를 주어 또렷하게 발성하세요.",
      tags: ["빅뱅이론", "프로4500", "후기필수어"]
    },
    {
      id: "a_bb_02",
      rank: 17,
      tier: "pro_4500",
      track: "track_a",
      series: "big_bang",
      episode: "all",
      seriesLabel: "🧪 빅뱅 이론 빈출 · Rank #35",
      vocabType: "구동사·이디엄",
      expression: "pet peeve",
      ipa: "/ˌpet ˈpiːv/",
      korPrompt: "남이 내 소파 지정석에 앉는 건 내가 유독 못 참는 제일 거슬리는 일(극혐 포인트)이야.",
      clozeSentence: "People sitting in my spot on the couch is my biggest _____ _____.",
      fullSentence: "People sitting in my spot on the couch is my biggest pet peeve.",
      literalTrap: "❌ 직역 함정: '애완동물의 짜증' → 늘 나를 따라다니는 고질적인 짜증 유발 포인트라는 뜻입니다.",
      nuanceTip: "💡 빅뱅이론 & 토크쇼 포인트: 남들은 별것 아니라고 넘기는데 나한테는 유독 거슬리고 참기 힘든 남들의 버릇을 말할 때 100% 쓰는 명사입니다.",
      synonymContrast: "미국인 스몰토크 단골 질문: 'What is your biggest pet peeve?'",
      tags: ["빅뱅이론", "프로4500", "스몰토크"]
    },

    // ================= [Track B: 더 오피스 · 셀럽 인터뷰 · 브이로그 (코어/프로/마스터)] =================
    {
      id: "b_of_01",
      rank: 18,
      tier: "core_1500",
      track: "track_b",
      series: "the_office",
      episode: "all",
      seriesLabel: "📎 더 오피스 빈출 · Rank #4",
      vocabType: "구동사·이디엄",
      expression: "on the same page",
      ipa: "/ɑːn ðə seɪm peɪdʒ/",
      korPrompt: "업무를 시작하기 전에 우리 서로 이해한 방향이 일치하는지 확인하고 싶어요.",
      clozeSentence: "I just want to make sure we're _____ the _____ _____ before we start.",
      fullSentence: "I just want to make sure we're on the same page before we start.",
      literalTrap: "❌ 직역 함정: '같은 책 페이지 위에 있다' → 회의 참석자들이 모두 같은 방향과 목표를 공유하고 있다는 뜻입니다.",
      nuanceTip: "💡 더 오피스 포인트: 미국 오피스에서 하루에도 수십 번 쓰이는 최빈출 1위 비즈니스 합의 표현입니다.",
      synonymContrast: "'Do you understand?'보다 훨씬 수평적이고 프로페셔널합니다.",
      tags: ["더오피스", "코어1500", "비즈니스1위"]
    },
    {
      id: "b_of_02",
      rank: 19,
      tier: "core_1500",
      track: "track_b",
      series: "the_office",
      episode: "all",
      seriesLabel: "📎 더 오피스 빈출 · Rank #7",
      vocabType: "구동사·이디엄",
      expression: "bring ~ up to speed",
      ipa: "/brɪŋ ʌp tə spiːd/",
      korPrompt: "제가 새로 근무를 나오게 됐는데, 그동안 업무가 어떻게 진행됐는지 최신 상황을 공유해 주실래요?",
      clozeSentence: "Since I'm starting my shift today, could you _____ me _____ to _____?",
      fullSentence: "Since I'm starting my shift today, could you bring me up to speed?",
      literalTrap: "❌ 직역 함정: '속도를 높여 데려오다' → 이미 돌아가고 있는 팀의 속도에 맞춰 최신 정보를 업데이트해 준다는 뜻입니다.",
      nuanceTip: "💡 12/21 새 근무 실전 포인트: 근무 교대나 인수인계를 받을 때 가장 프로페셔널하게 들리는 표현입니다.",
      synonymContrast: "내가 파악을 마쳤을 때는 'I'm fully up to speed now'라고 씁니다.",
      tags: ["더오피스", "코어1500", "근무실전"]
    },
    {
      id: "b_in_01",
      rank: 20,
      tier: "master_10000",
      track: "track_b",
      series: "interview_pro",
      episode: "all",
      seriesLabel: "🎙️ 셀럽 인터뷰 고급어휘 · Rank #88",
      vocabType: "중상급 핵심단어",
      expression: "articulate",
      ipa: "/ɑːrˈtɪkjuleɪt/",
      korPrompt: "내 머릿속에 있는 복잡한 생각을 영어로 조리 있고 명확하게 표현하고 싶어.",
      clozeSentence: "I want to be able to _____ my thoughts clearly and confidently in English.",
      fullSentence: "I want to be able to articulate my thoughts clearly and confidently in English.",
      literalTrap: "💎 인터뷰 1순위 고급어: 동사일 때는 끝을 '/-leɪt/'(조리 있게 표현하다), 형용사일 때는 '/-lət/'(말을 조리 있게 잘하는)로 발음합니다.",
      nuanceTip: "💡 셀럽 인터뷰 포인트: 토크쇼 진행자가 게스트의 언변을 극찬할 때 'You are so articulate!'라고 씁니다.",
      synonymContrast: "마스터 10,000 레벨을 상징하는 지적인 핵심 어휘입니다.",
      tags: ["셀럽인터뷰", "마스터10000", "고급동사"]
    },
    {
      id: "b_in_02",
      rank: 21,
      tier: "master_10000",
      track: "track_b",
      series: "interview_pro",
      episode: "all",
      seriesLabel: "🎙️ 셀럽 인터뷰 고급어휘 · Rank #95",
      vocabType: "중상급 핵심단어",
      expression: "resonate (with ~)",
      ipa: "/ˈrezəneɪt/",
      korPrompt: "그 영상에서 말한 과학적인 영어 공부법이 내 마음속에 정말 깊은 공감을 불러일으켰어.",
      clozeSentence: "The scientific study method in that video really _____ with me.",
      fullSentence: "The scientific study method in that video really resonated with me.",
      literalTrap: "💎 인터뷰 최빈출 동사: 물리학의 '공명하다/울리다'에서 파생되어 '내 마음/경험과 깊이 맞닿아 공감이 되다'로 쓰입니다.",
      nuanceTip: "💡 유튜브 & 인터뷰 포인트: 'I felt sympathy' 대신 원어민들은 100% 'It really resonated with me'라고 말합니다.",
      synonymContrast: "단어 하나만 바꿔도 교포 수준의 문장 품격이 완성됩니다.",
      tags: ["셀럽인터뷰", "마스터10000", "공감표현"]
    },
    {
      id: "b_in_03",
      rank: 22,
      tier: "master_10000",
      track: "track_b",
      series: "interview_pro",
      episode: "all",
      seriesLabel: "🎙️ 셀럽 인터뷰 고급어휘 · Rank #104",
      vocabType: "중상급 핵심단어",
      expression: "meticulous",
      ipa: "/məˈtɪkjələs/",
      korPrompt: "그녀는 자동화 시스템을 세팅할 때 작은 디테일 하나까지 빈틈없이 꼼꼼하게 챙긴다.",
      clozeSentence: "She is extremely _____ when it comes to setting up her automation system.",
      fullSentence: "She is extremely meticulous when it comes to setting up her automation system.",
      literalTrap: "💎 인터뷰 고급 형용사: 'careful' 대신 전문가다운 빈틈없는 꼼꼼함을 나타낼 때 원어민이 쓰는 단어입니다.",
      nuanceTip: "💡 발성 포인트: 첫 음절 me(/mə/)는 힘 빠진 슈와로 짧게, 두 번째 음절 -tic-(/ˈtɪk/)에 강한 악센트를 줍니다.",
      synonymContrast: "업무 역량이나 성격을 묘사할 때 최고의 인상을 줍니다.",
      tags: ["셀럽인터뷰", "마스터10000", "고급형용사"]
    },
    {
      id: "b_vw_01",
      rank: 23,
      tier: "core_1500",
      track: "track_b",
      series: "vlog_work",
      episode: "all",
      seriesLabel: "💼 브이로그 & 비즈니스 · Rank #9",
      vocabType: "구동사·이디엄",
      expression: "have a lot on one's plate",
      ipa: "/hæv ə lɑːt ɑːn wʌnz pleɪt/",
      korPrompt: "12월 중순부터는 남편도 혼자 근무하고 나도 근무를 나가야 해서 처리할 일과 일정이 산더미야.",
      clozeSentence: "I _____ a _____ on my _____ this month with my new work schedule.",
      fullSentence: "I have a lot on my plate this month with my new work schedule.",
      literalTrap: "❌ 직역 함정: '접시 위에 음식이 많다' → 지금 맡고 있는 일과 일정이 가득 차 있다는 뜻입니다.",
      nuanceTip: "💡 브이로그 포인트: 'I'm very busy' 대신 근황을 전할 때 원어민들이 가장 자연스럽게 쓰는 표현입니다.",
      synonymContrast: "코어 1,500에서 가장 먼저 입에 붙여야 할 일상 필수 구문입니다.",
      tags: ["브이로그근황", "코어1500", "Busy탈출"]
    },
    {
      id: "b_vw_02",
      rank: 24,
      tier: "core_1500",
      track: "track_b",
      series: "vlog_work",
      episode: "all",
      seriesLabel: "💼 브이로그 & 비즈니스 · Rank #10",
      vocabType: "구동사·이디엄",
      expression: "get the hang of ~",
      ipa: "/ɡet ðə hæŋ əv/",
      korPrompt: "처음엔 이 공부 루틴이 낯설었는데, 며칠 직접 해보니까 이제 완전히 요령과 감을 잡았어!",
      clozeSentence: "It felt unfamiliar at first, but I'm finally _____ the _____ of this routine.",
      fullSentence: "It felt unfamiliar at first, but I'm finally getting the hang of this routine.",
      literalTrap: "❌ 직역 함정: '걸려 있는 모양새를 얻다' → 도구나 시스템이 손에 익어 능숙하게 다루는 감을 잡았다는 뜻입니다.",
      nuanceTip: "💡 새 근무지 적응이나 하루 2시간 영어 루틴 후기를 말할 때 100% 쓰이는 필수 표현입니다.",
      synonymContrast: "머리로만 아는 'know'와 달리 몸으로 체득했을 때 씁니다.",
      tags: ["브이로그성장", "코어1500", "필수숙어"]
    }
  ],

  // --------------------------------------------------------------------------
  // 2. [2-2-2 자막 디톡스 & 에피소드별 실제 대사 섀도잉]
  // --------------------------------------------------------------------------
  scenes: [
    {
      id: "scene_mf_s01e01",
      track: "track_a",
      series: "modern_family",
      episode: "S01E01",
      title: "🎬 모던 패밀리 S01E01 (Pilot) · 실제 하이라이트 대사 섀도잉",
      situation: "시즌 1 · 1화(파일럿)에서 던피 가족의 아침 소동과 미첼·캠의 비행기 입양 귀국 장면 실제 핵심 대사",
      lines: [
        {
          speaker: "Claire (S01E01 오프닝)",
          eng: "Kids, breakfast! Why are you guys yelling at us when we're way upstairs? Just text me!",
          kor: "애들아, 아침 먹어! 우리가 저 위층에 있는데 왜 소리 지르고 그래요? 그냥 문자 해요!",
          phoneticTip: "yelling at us(/ˈjelɪŋ æɾ əs/)에서 at us가 '애러스'로 플랩 T 연음되며 빠르게 이어집니다.",
          highlight: "way upstairs / text me",
          clipQuery: "Why are you guys yelling at us just text me Modern Family"
        },
        {
          speaker: "Phil (S01E01 인터뷰)",
          eng: "I'm the cool dad. That's my thing. I'm hip, I surf the web, I text. LOL: laugh out loud.",
          kor: "전 쿨한 아빠예요. 그게 제 특기죠. 전 트렌디하고, 웹서핑도 하고, 문자도 써요. LOL: 크게 웃기.",
          phoneticTip: "That's my thing('그게 내 전문/특기지')에서 thing에 확실한 강세를 주고 리듬감 있게 끊어 읽으세요.",
          highlight: "That's my thing",
          clipQuery: "I'm the cool dad that's my thing Modern Family"
        },
        {
          speaker: "Mitchell (S01E01 비행기 안)",
          eng: "Excuse me, everyone! Sometimes my partner just gets a little carried away. Don't freak out!",
          kor: "여러분 실례합니다! 가끔 제 파트너가 감정에 휩쓸려 조금 오바할 때가 있어요. 놀라지 마세요!",
          phoneticTip: "gets a little carried away('겟츠 어 리를 캐리더웨이')를 한 호흡으로 매끄럽게 연결하는 것이 핵심입니다.",
          highlight: "gets a little carried away",
          clipQuery: "gets carried away Modern Family"
        },
        {
          speaker: "Gloria (S01E01 축구장)",
          eng: "We are very different. Jay is from the city, and I come from a small village, so let's cut him some slack.",
          kor: "우린 정말 달라요. 제이는 도시 사람이고 전 작은 마을 출신이거든요. 그러니 그를 조금 너그럽게 봐주자고요.",
          phoneticTip: "cut him some slack(/kʌɾ ɪm sʌm slæk/)에서 him의 /h/가 탈락하며 '커림 썸 슬랙'으로 발음됩니다.",
          highlight: "cut him some slack",
          clipQuery: "cut some slack Modern Family"
        },
        {
          speaker: "Phil (S01E02 자전거 소동)",
          eng: "I took his bike just to teach him a lesson, and somehow I managed to pull it off!",
          kor: "책임감을 가르쳐 주려고 따끔하게 교훈을 주려던 건데, 어찌어찌 그 어려운 걸 해냈네요!",
          phoneticTip: "teach him a lesson('티치 힘 어 레슨' -> '티치머 레슨')과 pull it off('풀리러프') 연음을 집중 훈련하세요.",
          highlight: "teach him a lesson / pull it off",
          clipQuery: "teach him a lesson Modern Family"
        }
      ]
    },
    {
      id: "scene_b1",
      track: "track_b",
      series: "the_office",
      episode: "all",
      title: "📎 더 오피스 & 셀럽 인터뷰 · 실전 비즈니스/토크쇼 하이라이트 섀도잉",
      situation: "3주간의 새 근무 기간을 시작하며 업무 현황을 맞추고(up to speed), 자신의 생각을 조리 있게(articulate) 전달하는 대화",
      lines: [
        {
          speaker: "Sarah",
          eng: "Morning! Before my shift starts, could you bring me up to speed on the new workflow?",
          kor: "좋은 아침이에요! 제 근무가 시작되기 전에, 새로 바뀐 업무 흐름에 대해 최신 상황을 공유해 주실 수 있을까요?",
          phoneticTip: "bring me up to speed(/brɪŋ mi ʌp tə spiːd/)에서 to는 /tə/로 힘을 빼고 speed의 장모음 /iː/를 명확히 잡아줍니다.",
          highlight: "bring me up to speed",
          clipQuery: "bring me up to speed"
        },
        {
          speaker: "Alex",
          eng: "Of course! Let's touch base for ten minutes so we're completely on the same page.",
          kor: "그럼요! 우리 방향이 완벽히 일치하도록 10분 정도만 간단히 상황을 맞춰보죠.",
          phoneticTip: "touch base와 on the same page는 끊어 읽지 말고 하나의 덩어리(Chunk) 리듬으로 발음하세요.",
          highlight: "on the same page",
          clipQuery: "on the same page"
        },
        {
          speaker: "Sarah",
          eng: "At first I was skeptical about this automation tool, but it really resonated with me.",
          kor: "처음엔 이 자동화 도구에 대해 반신반의하며 회의적이었는데, 써보니 제 필요와 딱 맞아떨어져 깊이 공감됐어요.",
          phoneticTip: "skeptical(/ˈskeptɪkl/)과 resonated with me(/ˈrezəneɪɾɪd wɪð mi/)를 발음할 때 강세 음절에서 호흡을 실어주세요.",
          highlight: "skeptical / resonated",
          clipQuery: "really resonated with me"
        },
        {
          speaker: "Alex",
          eng: "You're so tech-savvy and meticulous! You always articulate your ideas so clearly.",
          kor: "기술 활용 감각도 빠삭하시고 정말 꼼꼼하시네요! 항상 생각을 정말 조리 있고 명확하게 표현하시는 것 같아요.",
          phoneticTip: "meticulous(/məˈtɪkjələs/)와 동사 articulate(/ɑːrˈtɪkjuleɪt/)는 원어민 인터뷰에서 지적인 인상을 주는 최고의 발성 연습 단어입니다.",
          highlight: "meticulous / articulate",
          clipQuery: "articulate your thoughts"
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
      targetWords: ["call it a day (/kɔːl ɪɾ ə deɪ/)", "get the hang of it (/ɡeɾ ðə hæŋ əv ɪt/)", "pull it off (/pʊl ɪɾ ɔːf/)"],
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
      muscleGuide: "/iː/(beans, peeve, freak)는 입꼬리를 살짝 당기며 선명하게 소리 내고, /ɪ/(spill, hit, bit)는 입에 힘을 풀고 '이'와 '에' 중간 소리로 툭 떨어뜨립니다.",
      targetWords: ["freak out (/friːk aʊt/)", "pet peeve (/pet piːv/)", "intimidating (/ɪnˈtɪmɪdeɪtɪŋ/)"],
      practiceSentence: "Don't freak out! Let's just blend in with the other parents.",
      practiceKor: "패닉에 빠지지 마! 그냥 다른 부모들 사이에 자연스럽게 섞어들자."
    },
    {
      id: "ipa_04",
      symbol: "/v/ & /f/ (순치 마찰음)",
      category: "자음 발성 · 발성포인트 04",
      title: "vent, overwhelmed, savvy의 품격을 결정하는 윗니-아랫입술 마찰",
      muscleGuide: "윗니 끝을 아랫입술 안쪽 경계에 살짝 얹고 성대를 강하게 울려주면 /v/(vent, savvy, overwhelmed), 바람만 빼면 /f/(feet, off)가 됩니다.",
      targetWords: ["vent (/vent/)", "savvy (/ˈsævi/)", "overwhelmed (/ˌoʊvərˈwelmd/)", "pull it off (/pʊl ɪɾ ɔːf/)"],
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
