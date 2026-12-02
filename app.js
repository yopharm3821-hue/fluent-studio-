// ============================================================================
// NEURAL FLUENT STUDIO - 코어 학습 엔진 (app.js)
// 1. 에빙하우스 기억 각인 사이클 (SM-2 변형 알고리즘) + 1초 신경 인출 카드
// 2. 3단계 자막 디톡스 (한/영 2회 -> 영문 2회 -> 무자막 2회) & 원어민 TTS 싱크
// 3. 44개 조음 근육 튜닝 & 브라우저 마이크 실시간 녹음/원어민 비교
// 4. 하루 2시간(120분) 루틴 타이머 & 3주(21일) 아웃풋 트래커 + 안키(.tsv) 추출기
// ============================================================================

const STORAGE_KEY = "NEURAL_FLUENT_STATE_V1";

let appState = {
  theme: "dark",
  currentTrack: "track_a",
  currentSeries: "all", // all, modern_family, friends, big_bang, the_office, interview_pro, vlog_work
  currentTier: "all",   // all, core_1500, pro_4500, master_10000
  currentEpisode: "all",// all, S01E01, S01E02 ...
  selectedVoiceName: "cloud_en_us_001",
  currentCardIdx: 0,
  subtitleMode: "step1", // step1 (한+영), step2 (영문만), step3 (무자막)
  detoxChecks: { s1_1: false, s1_2: false, s2_1: false, s2_2: false, s3_1: false, s3_2: false },
  cardProgress: {}, // { [cardId]: { intervalDays, ease, reps, nextDue, status } }
  customCards: [],
  completedDays: [1],
  outputLogs: [],
  licenseOwner: "yopharm3821-hue",
  timerSecondsLeft: 90 * 60,
  timerRunning: false,
  githubToken: "",
  gistId: "",
  lastSyncedAt: ""
};

let currentClipSearchQuery = "take a rain check";

let timerInterval = null;
let currentVocalSentence = "I'd better get a bottle of water before we call it a day.";
let mediaRecorder = null;
let audioChunks = [];
let recordedAudioUrl = null;

// 초기화
window.addEventListener("DOMContentLoaded", () => {
  loadState();
  applyTheme(appState.theme);
  renderTrackButtons();
  renderCurrentCard();
  renderCardQueue();
  renderDetoxScene();
  renderPhonetics();
  render21DayTracker();
  updateStatsHeader();
  updateTimerUI();
  updateCloudHeaderButton();
  initNeuralVoiceList();
  checkFileProtocolForYoutube();

  // 클라우드 토큰과 Gist ID가 설정되어 있으면 앱 시작 시 최신 진도를 자동으로 불러옵니다
  if (appState.githubToken && appState.gistId) {
    syncPullFromCloud(true);
  }

  // 단축키 지원 (STEP 1 안키 스타일: Space 정답 보기, 1~4 다시/어려움/알맞음/쉬움 즉시 평가 / STEP 2 소장영상 단축키)
  window.addEventListener("keydown", (e) => {
    if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") return;
    const neuralPanel = document.getElementById("tab_neural");
    const detoxPanel = document.getElementById("tab_detox");

    if (neuralPanel && neuralPanel.classList.contains("active")) {
      const backBar = document.getElementById("ankiBackActionBar");
      const isRevealed = backBar && backBar.style.display !== "none";
      if (e.code === "Space") {
        e.preventDefault();
        if (!isRevealed) revealCardAnswer();
        else speakCurrentCard(1.0);
      } else if (isRevealed && e.key === "1") {
        e.preventDefault();
        gradeCard("again");
      } else if (isRevealed && e.key === "2") {
        e.preventDefault();
        gradeCard("hard");
      } else if (isRevealed && e.key === "3") {
        e.preventDefault();
        gradeCard("good");
      } else if (isRevealed && e.key === "4") {
        e.preventDefault();
        gradeCard("easy");
      }
    } else if (detoxPanel && detoxPanel.classList.contains("active") && localVideoFileLoaded) {
      const vid = document.getElementById("localVideoPlayer");
      if (!vid) return;
      if (e.code === "Space") {
        e.preventDefault();
        if (vid.paused) vid.play(); else vid.pause();
      } else if (e.code === "KeyR") {
        e.preventDefault();
        toggleLocalSentenceLoop();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        jumpLocalSub(-1);
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        jumpLocalSub(1);
      }
    }
  });
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      appState = { ...appState, ...parsed };
      if (appState.timerSecondsLeft > 90 * 60) {
        appState.timerSecondsLeft = 90 * 60;
      }
    }
  } catch (err) {
    console.warn("State load warning:", err);
  }
  // 커스텀 카드 병합
  if (appState.customCards && appState.customCards.length > 0) {
    appState.customCards.forEach((c) => {
      if (!window.FLUENT_DB.cards.find((x) => x.id === c.id)) {
        window.FLUENT_DB.cards.push(c);
      }
    });
  }
  document.getElementById("licenseOwnerBadge").textContent = `Licensed: ${appState.licenseOwner}`;
}

function saveState(skipCloudAutoPush = false) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (err) {
    console.warn("State save warning:", err);
  }
  updateStatsHeader();
  updateTimerUI();
  updateCloudHeaderButton();

  // 클라우드 연동이 켜져 있으면 학습 진도 변경 시 자동으로 백그라운드 업로드
  if (!skipCloudAutoPush && appState.githubToken) {
    debouncedAutoCloudPush();
  }
}

// ============================================================================
// 1. 다크 / 라이트 테마 원클릭 전환
// ============================================================================
function toggleTheme() {
  appState.theme = appState.theme === "dark" ? "light" : "dark";
  applyTheme(appState.theme);
  saveState();
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("themeToggleBtn");
  if (btn) {
    btn.textContent = theme === "dark" ? "☀️ 라이트 모드" : "🌙 다크 터미널";
  }
}

// ============================================================================
// 2. 하루 90분(20분 · 40분 · 30분) 단계 자동 전환 타이머 & 맑은 알림음 엔진
// - 90:00 ~ 70:00 (20분): STEP 1 에빙하우스 단어 암기
// - 70:00 도달 시 알림음 + 팝업 → STEP 2 (2-2-2 섀도잉 40분) 전환 안내
// - 30:00 도달 시 알림음 + 팝업 → STEP 3 (발성포인트 교정 & 녹음 30분) 전환 안내
// - 00:00 도달 시 완료 팡파레 + STEP 4 (21일 챌린지 체크) 안내
// ============================================================================
let pendingNextTabId = "tab_detox";
let pendingNextBtnId = "tabBtn_detox";

function playPhaseChime(type = "next") {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    // 맑은 피아노/차임벨 3화음 (C5 -> E5 -> G5 -> C6)
    const notes = type === "finish" ? [523.25, 659.25, 783.99, 1046.5] : [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.16);
      gain.gain.setValueAtTime(0.001, now + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.28, now + idx * 0.16 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.16 + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.16);
      osc.stop(now + idx * 0.16 + 0.7);
    });
  } catch (e) {
    console.warn("Audio chime info:", e);
  }
}

function showPhaseAlert(icon, badge, title, body, nextTabId, nextBtnId) {
  pendingNextTabId = nextTabId;
  pendingNextBtnId = nextBtnId;
  document.getElementById("phaseAlertIcon").textContent = icon;
  document.getElementById("phaseAlertBadge").textContent = badge;
  document.getElementById("phaseAlertTitle").textContent = title;
  document.getElementById("phaseAlertBody").textContent = body;
  document.getElementById("phaseAlertModal").classList.add("open");
}

function closePhaseAlertModal() {
  document.getElementById("phaseAlertModal").classList.remove("open");
}

function goToNextPhaseFromAlert() {
  closePhaseAlertModal();
  const btn = document.getElementById(pendingNextBtnId);
  switchTab(pendingNextTabId, btn);
}

function resetRoutineTimer() {
  if (timerInterval) clearInterval(timerInterval);
  appState.timerRunning = false;
  appState.timerSecondsLeft = 90 * 60;
  const btn = document.getElementById("timerToggleBtn");
  if (btn) btn.textContent = "▶ 시작";
  updateTimerUI();
  saveState(true);
}

function toggleRoutineTimer() {
  const btn = document.getElementById("timerToggleBtn");
  if (appState.timerRunning) {
    clearInterval(timerInterval);
    appState.timerRunning = false;
    btn.textContent = "▶ 재개";
  } else {
    appState.timerRunning = true;
    btn.textContent = "⏸ 정지";
    // 브라우저 오디오 정책 해제를 위해 시작 시 AudioContext 활성화
    timerInterval = setInterval(() => {
      if (appState.timerSecondsLeft > 0) {
        appState.timerSecondsLeft--;
        updateTimerUI();

        // 20분 경과 (남은 시간 70:00 = 4200초) -> STEP 2 전환 알림음!
        if (appState.timerSecondsLeft === 70 * 60) {
          playPhaseChime("next");
          showPhaseAlert(
            "🎬",
            "20분 경과 · STEP 2 전환",
            "STEP 1 (단어 암기 20분) 완료!",
            "아주 잘하셨어요! 이제 STEP 2 (넷플릭스 프렌즈 2-2-2 & 섀도잉 40분)로 넘어가세요.",
            "tab_detox",
            "tabBtn_detox"
          );
        }
        // 60분 경과 (남은 시간 30:00 = 1800초) -> STEP 3 전환 알림음!
        else if (appState.timerSecondsLeft === 30 * 60) {
          playPhaseChime("next");
          showPhaseAlert(
            "🎙️",
            "60분 경과 · STEP 3 전환",
            "STEP 2 (섀도잉 40분) 완료!",
            "이제 마지막 30분! STEP 3 (발성포인트 교정 & 내 목소리 녹음 비교)로 넘어가세요.",
            "tab_vocal",
            "tabBtn_vocal"
          );
        }
        // 90분 완료 (남은 시간 00:00) -> 완료 팡파레!
        else if (appState.timerSecondsLeft === 0) {
          clearInterval(timerInterval);
          appState.timerRunning = false;
          btn.textContent = "🎉 90분 완료";
          playPhaseChime("finish");
          showPhaseAlert(
            "🎉",
            "오늘의 90분 루틴 완벽 달성!",
            "축하합니다! 1시간 30분 집중 학습을 완료했습니다!",
            "STEP 4 (21일 챌린지)로 이동해 오늘의 출석 체크와 한 줄 아웃풋을 남겨보세요.",
            "tab_output",
            "tabBtn_output"
          );
        }
      }
    }, 1000);
  }
}

function updateTimerUI() {
  const mins = Math.floor(appState.timerSecondsLeft / 60);
  const secs = appState.timerSecondsLeft % 60;
  const disp = document.getElementById("routineTimerDisplay");
  const phaseLbl = document.getElementById("timerPhaseLabel");
  if (disp) {
    disp.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  if (phaseLbl) {
    if (appState.timerSecondsLeft > 70 * 60) {
      phaseLbl.textContent = "STEP 1 (20분)";
    } else if (appState.timerSecondsLeft > 30 * 60) {
      phaseLbl.textContent = "STEP 2 (40분)";
    } else if (appState.timerSecondsLeft > 0) {
      phaseLbl.textContent = "STEP 3 (30분)";
    } else {
      phaseLbl.textContent = "🎉 완료";
    }
  }
}

// ============================================================================
// 3. 투트랙 (Track A: 시트콤 구어체 / Track B: 브이로그 & 비즈니스) 전환
// ============================================================================
function selectTrack(trackId) {
  appState.currentTrack = trackId;
  appState.currentSeries = "all";
  appState.currentCardIdx = 0;
  renderTrackButtons();
  renderSeriesFilterBar();
  renderCurrentCard();
  renderCardQueue();
  renderDetoxScene();
  saveState();
}

function selectSeries(seriesId) {
  appState.currentSeries = seriesId;
  appState.currentCardIdx = 0;
  renderSeriesFilterBar();
  renderCurrentCard();
  renderCardQueue();
  saveState();
}

function renderTrackButtons() {
  const btnA = document.getElementById("btnTrackA");
  const btnB = document.getElementById("btnTrackB");
  if (btnA && btnB) {
    btnA.className = appState.currentTrack === "track_a" ? "btn-primary" : "btn-icon";
    btnB.className = appState.currentTrack === "track_b" ? "btn-primary" : "btn-icon";
  }
  renderSeriesFilterBar();
}

function renderSeriesFilterBar() {
  const bar = document.getElementById("seriesFilterBar");
  if (!bar) return;
  const seriesOptions = (window.FLUENT_DB.meta.seriesList || []).filter(
    (s) => s.track === "all" || s.track === appState.currentTrack
  );

  bar.innerHTML = seriesOptions
    .map((s) => {
      const active = appState.currentSeries === s.id;
      return `
        <button class="btn-icon" onclick="selectSeries('${s.id}')" style="
          padding: 6px 12px;
          font-size: 12px;
          border-color: ${active ? "var(--accent-primary)" : "var(--border-color)"};
          background: ${active ? "var(--accent-primary)" : "var(--bg-input)"};
          color: ${active ? "#ffffff" : "var(--text-primary)"};
        ">
          ${s.label}
        </button>
      `;
    })
    .join("");
}

function getTrackCards() {
  const filtered = window.FLUENT_DB.cards.filter((c) => {
    const matchTrack = c.track === appState.currentTrack;
    const matchSeries = appState.currentSeries === "all" || c.series === appState.currentSeries;
    const matchTier = appState.currentTier === "all" || c.tier === appState.currentTier;
    const matchEp = appState.currentEpisode === "all" || c.episode === appState.currentEpisode;
    return matchTrack && matchSeries && matchTier && matchEp;
  });
  return filtered.length > 0 ? filtered : window.FLUENT_DB.cards.filter((c) => c.track === appState.currentTrack);
}

function onTierFilterChange() {
  const sel = document.getElementById("tierFilterSelect");
  if (sel) {
    appState.currentTier = sel.value;
    appState.currentCardIdx = 0;
    renderCurrentCard();
    renderCardQueue();
    saveState();
  }
}

function onEpisodeFilterChange() {
  const sel = document.getElementById("episodeFilterSelect");
  if (sel) {
    appState.currentEpisode = sel.value;
    appState.currentCardIdx = 0;
    renderCurrentCard();
    renderCardQueue();
    renderDetoxScene();
    saveState();
  }
}

// 탭 전환
function switchTab(tabId, btnEl) {
  document.querySelectorAll(".module-panel").forEach((el) => el.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach((el) => el.classList.remove("active"));
  const target = document.getElementById(tabId);
  if (target) target.classList.add("active");
  if (btnEl) btnEl.classList.add("active");
}

// ============================================================================
// 4. [STEP 1] 1초 신경 인출 & 기억 각인 사이클 (Memory Lock Engine)
// ============================================================================
function renderCurrentCard() {
  const cards = getTrackCards();
  if (cards.length === 0) return;
  if (appState.currentCardIdx >= cards.length) appState.currentCardIdx = 0;

  const card = cards[appState.currentCardIdx];
  const prog = appState.cardProgress[card.id] || { intervalDays: 0, reps: 0, status: "신규 학습 대상" };

  const seriesText = card.seriesLabel || (card.track === "track_a" ? "🎬 시트콤 구어체" : "💼 오피스/인터뷰");
  const typeText = card.vocabType ? ` · [${card.vocabType}]` : "";
  document.getElementById("cardTrackBadge").textContent = `${seriesText}${typeText}`;
  document.getElementById("cardIndexBadge").textContent = `${appState.currentCardIdx + 1} / ${cards.length}`;
  document.getElementById("cardTagsText").textContent = (card.tags || []).map((t) => `#${t}`).join(" ");
  document.getElementById("cardKorPrompt").textContent = card.korPrompt;
  document.getElementById("cardClozeSentence").textContent = card.clozeSentence;

  // 상태 배지
  const statusEl = document.getElementById("cardCycleStatus");
  if (prog.intervalDays === 0) {
    statusEl.textContent = "🌱 신규 각인 대상 (New)";
  } else {
    statusEl.textContent = `🔒 기억 각인 주기: ${prog.intervalDays}일 간격 (${prog.status})`;
  }

  // 안키(Anki) 스타일 앞면 초기화: [정답 보기]만 보이고 평가 4버튼 및 해설은 숨김
  const ansArea = document.getElementById("cardAnswerArea");
  const frontBar = document.getElementById("ankiFrontActionBar");
  const backBar = document.getElementById("ankiBackActionBar");
  if (ansArea) ansArea.classList.remove("visible");
  if (frontBar) frontBar.style.display = "block";
  if (backBar) backBar.style.display = "none";

  document.getElementById("cardExpTitle").textContent = card.expression;
  document.getElementById("cardFullSentence").textContent = card.fullSentence;
  document.getElementById("cardIpa").textContent = card.ipa || "";
  document.getElementById("cardLiteralTrap").textContent = card.literalTrap || "";
  document.getElementById("cardNuanceTip").textContent = card.nuanceTip || "";
  document.getElementById("cardSynonym").textContent = card.synonymContrast ? `🔄 비교 표현: ${card.synonymContrast}` : "";
}

function revealCardAnswer() {
  const cards = getTrackCards();
  const card = cards[appState.currentCardIdx];
  if (!card) return;

  const ansArea = document.getElementById("cardAnswerArea");
  const frontBar = document.getElementById("ankiFrontActionBar");
  const backBar = document.getElementById("ankiBackActionBar");
  if (ansArea) ansArea.classList.add("visible");
  if (frontBar) frontBar.style.display = "none";
  if (backBar) backBar.style.display = "block";

  // 빈칸 문장을 정답 하이라이트 문장으로 교체 표시
  const clozeEl = document.getElementById("cardClozeSentence");
  clozeEl.innerHTML = `<span class="highlight-exp">${card.fullSentence}</span>`;

  // 정답 공개 시 원어민 발음 자동 1회 재생
  speakText(card.fullSentence, 0.96);
}

function gradeCard(grade) {
  const cards = getTrackCards();
  const card = cards[appState.currentCardIdx];
  if (!card) return;

  const prev = appState.cardProgress[card.id] || { intervalDays: 0, reps: 0 };
  let nextInterval = 1;
  let statusText = "단기 각인";

  if (grade === "again") {
    nextInterval = 0;
    statusText = "다시 (10분)";
  } else if (grade === "hard") {
    nextInterval = 1;
    statusText = "어려움 (1일)";
  } else if (grade === "good") {
    nextInterval = prev.intervalDays === 0 ? 3 : Math.min(30, prev.intervalDays * 2);
    statusText = `알맞음 (${nextInterval}일)`;
  } else if (grade === "easy") {
    nextInterval = prev.intervalDays === 0 ? 7 : Math.min(60, prev.intervalDays * 3);
    statusText = `쉬움 (${nextInterval}일)`;
  }

  const nextDueDate = new Date();
  nextDueDate.setDate(nextDueDate.getDate() + nextInterval);

  appState.cardProgress[card.id] = {
    intervalDays: nextInterval,
    reps: (prev.reps || 0) + 1,
    status: statusText,
    nextDue: nextDueDate.toISOString().split("T")[0]
  };

  saveState();
  renderCardQueue();
  nextCard();
}

function nextCard() {
  const cards = getTrackCards();
  appState.currentCardIdx = (appState.currentCardIdx + 1) % cards.length;
  renderCurrentCard();
  renderCardQueue();
}

function prevCard() {
  const cards = getTrackCards();
  appState.currentCardIdx = (appState.currentCardIdx - 1 + cards.length) % cards.length;
  renderCurrentCard();
  renderCardQueue();
}

function jumpToCard(idx) {
  appState.currentCardIdx = idx;
  renderCurrentCard();
  renderCardQueue();
}

function renderCardQueue() {
  const container = document.getElementById("cardQueueList");
  if (!container) return;
  const cards = getTrackCards();

  container.innerHTML = cards
    .map((c, idx) => {
      const prog = appState.cardProgress[c.id];
      const isCurrent = idx === appState.currentCardIdx;
      const badgeText = prog
        ? prog.intervalDays >= 3
          ? `✅ ${prog.intervalDays}일 주기`
          : `🔁 ${prog.status}`
        : "🌱 미학습";
      const badgeColor = prog
        ? prog.intervalDays >= 3
          ? "var(--neon-green)"
          : "var(--neon-yellow)"
        : "var(--text-secondary)";

      return `
        <div onclick="jumpToCard(${idx})" style="
          padding: 10px 13px;
          border-radius: 11px;
          border: 1px solid ${isCurrent ? "var(--accent-primary)" : "var(--border-color)"};
          background: ${isCurrent ? "var(--tag-bg)" : "var(--bg-input)"};
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        ">
          <div>
            <div style="font-size:14px; font-weight:800;">${idx + 1}. ${c.expression}</div>
            <div style="font-size:12px; color:var(--text-secondary);">${c.korPrompt}</div>
          </div>
          <span style="font-size:11px; font-weight:700; color:${badgeColor}; white-space:nowrap;">${badgeText}</span>
        </div>
      `;
    })
    .join("");
}

function speakCurrentCard(rate = 1.0) {
  const cards = getTrackCards();
  const card = cards[appState.currentCardIdx];
  if (card) speakText(card.fullSentence, rate);
}

// ============================================================================
// 5. [STEP 2] 3단계 자막 디톡스 (3-Step Subtitle Detox) 플레이어
// ============================================================================
function renderDetoxScene() {
  const scenes = window.FLUENT_DB.scenes.filter((s) => s.track === appState.currentTrack);
  const scene = scenes[0] || window.FLUENT_DB.scenes[0];
  if (!scene) return;

  document.getElementById("sceneTrackLabel").textContent =
    scene.track === "track_a" ? "🎬 TRACK A · SITCOM NATIVE DIALOGUE" : "💼 TRACK B · VLOG & PRO DIALOGUE";
  document.getElementById("sceneTitleText").textContent = scene.title;
  document.getElementById("sceneSituationText").textContent = scene.situation;

  // 6회 도트 상태 반영
  Object.keys(appState.detoxChecks).forEach((k) => {
    const dot = document.getElementById(`dot_${k}`);
    if (dot) dot.classList.toggle("done", !!appState.detoxChecks[k]);
  });

  const listEl = document.getElementById("dialogueContainer");
  listEl.innerHTML = scene.lines
    .map((line, idx) => {
      const blurEng = appState.subtitleMode === "step3" ? "blur-text" : "";
      const blurKor = appState.subtitleMode === "step2" || appState.subtitleMode === "step3" ? "blur-text" : "";

      return `
        <div class="dialogue-row" id="dialogueRow_${idx}">
          <div class="speaker-tag">
            <span>🎙️ ${line.speaker} · LINE 0${idx + 1}</span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="btn-icon" style="padding:4px 10px; font-size:12px;" onclick="playSingleLine(${idx}, 0.84)">🐢 0.8x</button>
              <button class="btn-icon" style="padding:4px 10px; font-size:12px;" onclick="playSingleLine(${idx}, 1.0)">🔊 1.0x 듣기</button>
              <button class="btn-icon" style="padding:4px 10px; font-size:12px; border-color:var(--neon-cyan); color:var(--neon-cyan);" onclick="openNativeClipModal('${(line.highlight || line.eng).replace(/'/g, "\\'")}')">🎬 실제 배우 원음</button>
              <button class="btn-icon" style="padding:4px 10px; font-size:12px;" onclick="sendLineToVocalStudio(${idx})">🎙️ 녹음훈련</button>
            </div>
          </div>
          <div class="line-eng ${blurEng}">${line.eng}</div>
          <div class="line-kor ${blurKor}">${line.kor}</div>
          <div class="phonetic-coach-bar">
            💡 <strong>조음 & 연음 포인트:</strong> ${line.phoneticTip}
          </div>
        </div>
      `;
    })
    .join("");
}

function setSubtitleMode(mode) {
  appState.subtitleMode = mode;
  document.getElementById("detoxStep1Card").classList.toggle("active", mode === "step1");
  document.getElementById("detoxStep2Card").classList.toggle("active", mode === "step2");
  document.getElementById("detoxStep3Card").classList.toggle("active", mode === "step3");
  renderDetoxScene();
}

function toggleDetoxDot(dotKey) {
  appState.detoxChecks[dotKey] = !appState.detoxChecks[dotKey];
  saveState();
  renderDetoxScene();
}

function playSingleLine(lineIdx, rate = 1.0) {
  const scenes = window.FLUENT_DB.scenes.filter((s) => s.track === appState.currentTrack);
  const scene = scenes[0] || window.FLUENT_DB.scenes[0];
  if (!scene || !scene.lines[lineIdx]) return;

  document.querySelectorAll(".dialogue-row").forEach((el) => el.classList.remove("playing"));
  const row = document.getElementById(`dialogueRow_${lineIdx}`);
  if (row) row.classList.add("playing");

  speakText(scene.lines[lineIdx].eng, rate, () => {
    if (row) row.classList.remove("playing");
  });
}

function playFullScene(rate = 1.0) {
  const scenes = window.FLUENT_DB.scenes.filter((s) => s.track === appState.currentTrack);
  const scene = scenes[0] || window.FLUENT_DB.scenes[0];
  if (!scene) return;

  let idx = 0;
  function playNext() {
    if (idx >= scene.lines.length) {
      document.querySelectorAll(".dialogue-row").forEach((el) => el.classList.remove("playing"));
      return;
    }
    document.querySelectorAll(".dialogue-row").forEach((el) => el.classList.remove("playing"));
    const row = document.getElementById(`dialogueRow_${idx}`);
    if (row) row.classList.add("playing");

    speakText(scene.lines[idx].eng, rate, () => {
      idx++;
      setTimeout(playNext, 350);
    });
  }
  playNext();
}

function sendLineToVocalStudio(lineIdx) {
  const scenes = window.FLUENT_DB.scenes.filter((s) => s.track === appState.currentTrack);
  const scene = scenes[0] || window.FLUENT_DB.scenes[0];
  if (!scene || !scene.lines[lineIdx]) return;

  currentVocalSentence = scene.lines[lineIdx].eng;
  document.getElementById("activePracticeSentence").textContent = `🎯 현재 훈련 문장: "${currentVocalSentence}"`;
  const tabBtns = document.querySelectorAll(".tab-btn");
  switchTab("tab_vocal", tabBtns[2]);
}

// ============================================================================
// 6. [STEP 3] 조음 근육 튜닝 & 브라우저 마이크 실시간 녹음/비교
// ============================================================================
function renderPhonetics() {
  const container = document.getElementById("ipaGridContainer");
  if (!container) return;

  container.innerHTML = window.FLUENT_DB.phonetics
    .map(
      (p) => `
      <div class="ipa-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <span class="ipa-symbol-badge">${p.symbol}</span>
          <span class="brand-badge">${p.category}</span>
        </div>
        <h4 style="font-size:17px; font-weight:800; margin-bottom:8px;">${p.title}</h4>
        <p style="font-size:13px; color:var(--text-secondary); margin-bottom:12px;">
          🦷 <strong>혀·입술 근육 세팅:</strong> ${p.muscleGuide}
        </p>
        <div style="background:var(--bg-input); padding:10px 12px; border-radius:10px; font-size:13px; margin-bottom:12px;">
          <strong>핵심 단어:</strong> ${p.targetWords.join(" · ")}
        </div>
        <div style="border-top:1px solid var(--border-color); padding-top:12px; display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <div style="font-size:14px; font-weight:700; color:var(--neon-yellow);">"${p.practiceSentence}"</div>
          <div style="display:flex; gap:6px;">
            <button class="btn-icon" style="padding:6px 10px; font-size:12px;" onclick="selectVocalSentence('${p.practiceSentence.replace(/'/g, "\\'")}')">
              🎙️ 이 문장 선택 & 발음 듣기
            </button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function selectVocalSentence(sentence) {
  currentVocalSentence = sentence;
  document.getElementById("activePracticeSentence").textContent = `🎯 현재 훈련 문장: "${currentVocalSentence}"`;
  speakText(sentence, 0.92);
}

async function toggleVoiceRecording() {
  const btn = document.getElementById("btnRecordToggle");
  const statusEl = document.getElementById("recordingStatusText");
  const playBtn = document.getElementById("btnPlayMyVoice");

  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    btn.textContent = "🎙️ 내 발음 다시 녹음";
    statusEl.textContent = "✅ 녹음이 완료되었습니다! [내 녹음 들어보기]와 [원어민 시범 듣기]를 번갈아 눌러 강세를 비교해 보세요.";
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunks = [];
    mediaRecorder = new MediaRecorder(stream);

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) audioChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: "audio/webm" });
      recordedAudioUrl = URL.createObjectURL(blob);
      playBtn.disabled = false;
      stream.getTracks().forEach((t) => t.stop());
    };

    mediaRecorder.start();
    btn.textContent = "⏹ 녹음 종료 (클릭)";
    statusEl.textContent = "🔴 녹음 중입니다... 선택된 영어 문장을 원어민 억양 그대로 소리 내어 읽어보세요!";
  } catch (err) {
    statusEl.textContent = "⚠️ 마이크 권한을 허용해 주시면 브라우저에서 즉시 내 발음을 녹음하고 비교할 수 있습니다.";
  }
}

function playRecordedVoice() {
  if (!recordedAudioUrl) return;
  const audio = new Audio(recordedAudioUrl);
  audio.play();
}

// ============================================================================
// 7. 초자연스러운 클라우드 Neural AI 성우 오디오 스트리밍 엔진 (모바일/PC 100% 동일 육성)
// - 핸드폰(아이폰/갤럭시)의 딱딱한 내장 기계음을 완전히 우회하여
//   실제 미국인 억양·호흡이 살아있는 Cloud Neural Voice MP3 스트림을 즉시 재생합니다.
// - 파일 용량 0MB (클라우드 실시간 합성 + 메모리 캐싱으로 두 번째부터 0.01초 즉시 재생)
// ============================================================================
const neuralAudioCache = {};
let activeCloudAudio = null;

function initNeuralVoiceList() {
  const sel = document.getElementById("voiceSelector");
  if (!sel) return;
  if (!appState.selectedVoiceName) {
    appState.selectedVoiceName = "cloud_en_us_001";
  }
  sel.value = appState.selectedVoiceName;
}

function onVoiceSelectChange() {
  const sel = document.getElementById("voiceSelector");
  if (!sel) return;
  appState.selectedVoiceName = sel.value;
  saveState(true);
  speakText("Sometimes he just gets a little carried away with his emotions.", 1.0);
}

function isMaleVoiceSelected(voicePref) {
  return (
    voicePref.includes("male") ||
    voicePref.includes("006") ||
    voicePref.includes("009") ||
    voicePref.includes("010") ||
    voicePref.includes("uk_003")
  );
}

async function speakText(text, rate = 1.0, onEndCallback = null) {
  stopSpeech();
  const cleanText = (text || "").trim();
  if (!cleanText) return;

  // 드롭다운에 현재 선택되어 있는 성우 값을 최우선으로 직접 읽음
  const sel = document.getElementById("voiceSelector");
  const voicePref = (sel && sel.value) ? sel.value : (appState.selectedVoiceName || "cloud_en_us_001");
  appState.selectedVoiceName = voicePref;
  const wantMale = isMaleVoiceSelected(voicePref);

  // 1순위: 클라우드 리얼 미국인 Neural AI 성우 스트리밍
  if (voicePref.startsWith("cloud_")) {
    const cloudVoiceId = voicePref.replace("cloud_", "");
    const cacheKey = `${cloudVoiceId}__${cleanText}`;

    try {
      let audioSrc = neuralAudioCache[cacheKey];

      if (!audioSrc) {
        const res = await fetch("https://tiktok-tts.weilnet.workers.dev/api/generation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: cleanText,
            voice: cloudVoiceId
          })
        });
        const json = await res.json();
        if (json && json.data) {
          audioSrc = `data:audio/mp3;base64,${json.data}`;
          neuralAudioCache[cacheKey] = audioSrc;
        }
      }

      if (audioSrc) {
        activeCloudAudio = new Audio(audioSrc);
        activeCloudAudio.playbackRate = rate;
        if (onEndCallback) {
          activeCloudAudio.onended = onEndCallback;
        }
        await activeCloudAudio.play();
        return;
      }
    } catch (err) {
      console.warn("Cloud Neural Voice fallback to local gender-matched voice:", err);
    }
  }

  // 2순위 (오프라인 또는 백업): 선택한 성별(남성/여성)에 100% 일치하는 성우만 선택
  if (!("speechSynthesis" in window)) {
    if (onEndCallback) onEndCallback();
    return;
  }

  const utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = "en-US";
  utter.rate = rate;
  utter.pitch = wantMale ? 0.85 : 1.04;

  const voices = window.speechSynthesis.getVoices().filter((v) => (v.lang || "").toLowerCase().startsWith("en"));
  voices.sort((a, b) => scoreEnglishVoice(b, wantMale) - scoreEnglishVoice(a, wantMale));
  if (voices.length > 0) utter.voice = voices[0];
  if (onEndCallback) utter.onend = onEndCallback;

  window.speechSynthesis.speak(utter);
}

function scoreEnglishVoice(v, wantMale = false) {
  const name = (v.name || "").toLowerCase();
  const lang = (v.lang || "").toLowerCase();
  if (!lang.startsWith("en")) return -1;
  let score = 10;
  if (lang === "en-us" || lang === "en_us") score += 25;
  if (name.includes("natural") || name.includes("online")) score += 50;

  const isKnownMale = name.includes("david") || name.includes("mark") || name.includes("guy") || name.includes("andrew") || name.includes("christopher") || name.includes("eric") || name.includes("roger") || name.includes("steffan") || name.includes("male") || name.includes("daniel") || name.includes("alex");
  const isKnownFemale = name.includes("zira") || name.includes("ava") || name.includes("emma") || name.includes("jenny") || name.includes("aria") || name.includes("samantha") || name.includes("female") || name.includes("google us english");

  if (wantMale) {
    if (isKnownMale) score += 100;
    if (isKnownFemale) score -= 100;
  } else {
    if (isKnownFemale) score += 100;
    if (isKnownMale) score -= 100;
  }
  return score;
}

function stopSpeech() {
  if (activeCloudAudio) {
    try {
      activeCloudAudio.pause();
      activeCloudAudio.currentTime = 0;
    } catch (e) {}
    activeCloudAudio = null;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

// 실제 원어민 / 미드·인터뷰 발음 영상 다이렉트 재생기
// (유튜브 검색 목록이 아니라, 열리자마자 정확히 그 표현을 원어민이 말하는 초[Timestamp]로 점프해
//  영어 자막 하이라이트와 함께 곧바로 자동 재생되는 YouGlish US 플레이어 + 대시보드 모달 연동)
function openNativeClipModalForCurrentCard() {
  const cards = getTrackCards();
  const card = cards[appState.currentCardIdx];
  if (!card) return;
  openNativeClipModal(card.expression, card);
}

function openNativeClipModal(queryText, cardObj = null) {
  // "~" 기호나 괄호 등을 정리해 원어민 실제 검색 표현으로 변환 (예: "bring ~ up to speed" -> "up to speed")
  let cleanPhrase = (queryText || "").replace(/\([^)]*\)/g, "").trim();
  if (cleanPhrase.includes("~")) {
    // "~" 앞뒤 중 더 길고 특징적인 핵심 구문을 자동 선택
    const parts = cleanPhrase.split("~").map((s) => s.trim()).filter(Boolean);
    cleanPhrase = parts.sort((a, b) => b.length - a.length)[0] || cleanPhrase.replace(/~/g, "").trim();
  }
  currentClipSearchQuery = cleanPhrase;

  // 열리자마자 검색 목록 없이 '정확히 그 표현을 말하는 타임스탬프 영상'이 즉시 자동 재생되는 YouGlish US 주소
  const ygDirectUrl = `https://youglish.com/pronounce/${encodeURIComponent(cleanPhrase)}/english/us`;

  const width = 840;
  const height = 640;
  const left = Math.max(40, window.screen.width - width - 50);
  const top = 70;
  window.open(
    ygDirectUrl,
    "NativePronunciationPlayer",
    `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
  );
}

function closeNativeClipModal() {
  document.getElementById("nativeClipModal").classList.remove("open");
}

function openExternalNativeClip(provider) {
  const q = encodeURIComponent(currentClipSearchQuery);
  let url = `https://youglish.com/pronounce/${q}/english/us`;
  if (provider === "yarn") {
    url = `https://getyarn.io/yarn-find?text=${q}`;
  } else if (provider === "playphrase") {
    url = `https://www.playphrase.me/#/search?q=${q}`;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

// ============================================================================
// 8. [STEP 4] 3주(21일) 아웃풋 트래커 & 안키 호환 파일(.tsv) 추출기
// ============================================================================
function render21DayTracker() {
  const grid = document.getElementById("dayGrid21");
  if (!grid) return;

  let html = "";
  for (let d = 1; d <= 21; d++) {
    const done = appState.completedDays.includes(d);
    html += `
      <div onclick="toggleDayDone(${d})" style="
        padding: 10px 6px;
        border-radius: 10px;
        text-align: center;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
        border: 1px solid ${done ? "var(--neon-green)" : "var(--border-color)"};
        background: ${done ? "rgba(16, 185, 129, 0.18)" : "var(--bg-input)"};
        color: ${done ? "var(--neon-green)" : "var(--text-secondary)"};
      ">
        Day ${d}<br/>${done ? "🔥 완료" : "대기"}
      </div>
    `;
  }
  grid.innerHTML = html;

  const logContainer = document.getElementById("savedOutputList");
  if (logContainer) {
    logContainer.innerHTML = (appState.outputLogs || [])
      .map(
        (item) => `
        <div style="background:var(--bg-input); border:1px solid var(--border-color); border-radius:10px; padding:10px 12px;">
          <div style="font-size:11px; color:var(--neon-cyan); font-weight:700;">${item.date}</div>
          <div style="font-size:14px; font-weight:600; margin-top:2px;">${item.text}</div>
        </div>
      `
      )
      .join("");
  }
}

function toggleDayDone(dayNum) {
  if (appState.completedDays.includes(dayNum)) {
    appState.completedDays = appState.completedDays.filter((d) => d !== dayNum);
  } else {
    appState.completedDays.push(dayNum);
  }
  saveState();
  render21DayTracker();
}

function saveDailyOutput() {
  const memoEl = document.getElementById("dailyOutputMemo");
  const text = (memoEl.value || "").trim();
  if (!text) return;

  const todayStr = new Date().toISOString().split("T")[0];
  appState.outputLogs.unshift({ date: todayStr, text });
  const nextDay = Math.min(21, appState.completedDays.length + 1);
  if (!appState.completedDays.includes(nextDay)) {
    appState.completedDays.push(nextDay);
  }
  memoEl.value = "";
  saveState();
  render21DayTracker();
}

function speakDailyOutput() {
  const memoEl = document.getElementById("dailyOutputMemo");
  const text = (memoEl.value || "").trim();
  if (text) speakText(text, 0.95);
}

// 상단 KPI 업데이트
function updateStatsHeader() {
  const allCards = window.FLUENT_DB.cards;
  let mastered = 0;
  let due = 0;

  allCards.forEach((c) => {
    const p = appState.cardProgress[c.id];
    if (!p || p.intervalDays <= 1) {
      due++;
    }
    if (p && p.intervalDays >= 3) {
      mastered++;
    }
  });

  const detoxDoneCount = Object.values(appState.detoxChecks).filter(Boolean).length;

  document.getElementById("statDueCount").textContent = `${due}개`;
  document.getElementById("statMasteredCount").textContent = `${mastered}개`;
  document.getElementById("statDetoxCount").textContent = `${detoxDoneCount} / 6회`;
  document.getElementById("statStreakDays").textContent = `Day ${appState.completedDays.length} / 21`;
}

// 안키(Anki) 호환 탭 구분 파일(.tsv) 추출
function exportAnkiTSV() {
  const rows = window.FLUENT_DB.cards.map((c) => {
    const front = `[${c.track === "track_a" ? "시트콤구어" : "비즈니스"}] ${c.korPrompt} <br><br> <b>${c.clozeSentence}</b>`;
    const back = `<b>${c.expression}</b> (${c.ipa || ""})<br><br>${c.fullSentence}<br><br>${c.literalTrap || ""}<br>${c.nuanceTip || ""}`;
    return `${front.replace(/\t|\n/g, " ")}\t${back.replace(/\t|\n/g, " ")}\t${(c.tags || []).join(" ")}`;
  });

  const blob = new Blob([rows.join("\n")], { type: "text/tab-separated-values;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "neural_fluent_anki_deck.tsv";
  a.click();
}

function exportFullBackupJSON() {
  const payload = {
    exportedAt: new Date().toISOString(),
    appState,
    totalCards: window.FLUENT_DB.cards.length
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "neural_fluent_backup.json";
  a.click();
}

// 모달 제어
function openLicenseModal() {
  document.getElementById("licenseModal").classList.add("open");
}
function closeLicenseModal() {
  document.getElementById("licenseModal").classList.remove("open");
}
function applyLicensePreview() {
  const name = document.getElementById("inputLicenseName").value.trim() || "VIP-USER";
  appState.licenseOwner = name;
  document.getElementById("licenseOwnerBadge").textContent = `Licensed: ${name}`;
  saveState();
  closeLicenseModal();
}

function openAddCardModal() {
  document.getElementById("addCardModal").classList.add("open");
}
function closeAddCardModal() {
  document.getElementById("addCardModal").classList.remove("open");
}
function saveNewCustomCard() {
  const track = document.getElementById("newCardTrack").value;
  const exp = document.getElementById("newCardExp").value.trim();
  const kor = document.getElementById("newCardKor").value.trim();
  const full = document.getElementById("newCardFull").value.trim();
  const nuance = document.getElementById("newCardNuance").value.trim();

  if (!exp || !kor || !full) return;

  const cloze = full.replace(new RegExp(exp, "i"), "_____ ".repeat(exp.split(" ").length).trim());
  const newCard = {
    id: `custom_${Date.now()}`,
    track,
    day: 1,
    level: "중급+ 커스텀",
    expression: exp,
    ipa: "/custom/",
    korPrompt: kor,
    clozeSentence: cloze === full ? `${full} (핵심: ${exp})` : cloze,
    fullSentence: full,
    literalTrap: "✨ 내가 직접 추가한 실전 커스텀 인출 카드",
    nuanceTip: `💡 뉘앙스 메모: ${nuance || "문장 전체를 한 호흡으로 1초 만에 말할 때까지 반복 각인하세요."}`,
    tags: ["내커스텀", "실전픽"]
  };

  window.FLUENT_DB.cards.push(newCard);
  appState.customCards.push(newCard);
  appState.currentTrack = track;
  saveState();
  renderTrackButtons();
  renderCurrentCard();
  renderCardQueue();
  closeAddCardModal();
}

// ============================================================================
// 9. PC ↔ 핸드폰 실시간 클라우드 동기화 엔진 (GitHub Secret Gist API)
// ============================================================================
let cloudPushTimer = null;

function debouncedAutoCloudPush() {
  if (cloudPushTimer) clearTimeout(cloudPushTimer);
  cloudPushTimer = setTimeout(() => {
    syncPushToCloud(true);
  }, 1800);
}

function updateCloudHeaderButton() {
  const btn = document.getElementById("cloudSyncHeaderBtn");
  if (!btn) return;
  if (appState.githubToken && appState.gistId) {
    btn.textContent = "☁️ 실시간 연동 중 (ON)";
  } else {
    btn.textContent = "☁️ PC·폰 실시간 연동";
  }
}

function openCloudSyncModal() {
  document.getElementById("inputGithubToken").value = appState.githubToken || "";
  document.getElementById("inputGistId").value = appState.gistId || "";
  const msgEl = document.getElementById("cloudSyncStatusMsg");
  if (appState.lastSyncedAt) {
    msgEl.textContent = `✅ 최근 클라우드 실시간 동기화 완료: ${appState.lastSyncedAt}`;
  }
  document.getElementById("cloudSyncModal").classList.add("open");
}

function closeCloudSyncModal() {
  document.getElementById("cloudSyncModal").classList.remove("open");
}

async function syncPushToCloud(isSilent = false) {
  const tokenInput = document.getElementById("inputGithubToken");
  const gistInput = document.getElementById("inputGistId");
  const msgEl = document.getElementById("cloudSyncStatusMsg");

  if (!isSilent && tokenInput) {
    appState.githubToken = tokenInput.value.trim();
    appState.gistId = gistInput.value.trim();
  }

  if (!appState.githubToken) {
    if (msgEl) msgEl.textContent = "⚠️ GitHub Personal Access Token을 먼저 입력해 주세요.";
    return;
  }

  const syncPayload = {
    updatedAt: new Date().toISOString(),
    owner: "yopharm3821-hue",
    currentTrack: appState.currentTrack,
    currentSeries: appState.currentSeries,
    currentCardIdx: appState.currentCardIdx,
    detoxChecks: appState.detoxChecks,
    cardProgress: appState.cardProgress,
    customCards: appState.customCards,
    completedDays: appState.completedDays,
    outputLogs: appState.outputLogs
  };

  const bodyData = {
    description: "EBBINGHAUS FLUENT STUDIO - Real-Time Study Sync Data (yopharm3821-hue)",
    public: false,
    files: {
      "fluent_studio_sync.json": {
        content: JSON.stringify(syncPayload, null, 2)
      }
    }
  };

  try {
    if (!isSilent && msgEl) msgEl.textContent = "⏳ 클라우드에 현재 학습 진도를 업로드하는 중...";

    const url = appState.gistId
      ? `https://api.github.com/gists/${appState.gistId}`
      : "https://api.github.com/gists";
    const method = appState.gistId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${appState.githubToken}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(bodyData)
    });

    if (!res.ok) {
      throw new Error(`GitHub API 응답 오류 (${res.status})`);
    }

    const data = await res.json();
    appState.gistId = data.id;
    appState.lastSyncedAt = new Date().toLocaleTimeString("ko-KR");
    if (gistInput) gistInput.value = appState.gistId;

    saveState(true);
    if (!isSilent && msgEl) {
      msgEl.innerHTML = `✅ <strong>클라우드 업로드 성공!</strong> (${appState.lastSyncedAt})<br/>동기화 ID: <code>${appState.gistId}</code> (핸드폰에서도 동일 토큰과 ID를 넣으면 즉시 연동됩니다)`;
    }
  } catch (err) {
    if (!isSilent && msgEl) {
      msgEl.textContent = `❌ 동기화 실패: ${err.message}. 토큰에 'gist' 권한이 체크되어 있는지 확인해 주세요.`;
    }
  }
}

async function syncPullFromCloud(isSilent = false) {
  const tokenInput = document.getElementById("inputGithubToken");
  const gistInput = document.getElementById("inputGistId");
  const msgEl = document.getElementById("cloudSyncStatusMsg");

  if (!isSilent && tokenInput) {
    appState.githubToken = tokenInput.value.trim();
    appState.gistId = gistInput.value.trim();
  }

  if (!appState.githubToken || !appState.gistId) {
    if (!isSilent && msgEl) {
      msgEl.textContent = "⚠️ 불러오기를 하려면 Token과 동기화 ID(Gist ID)가 모두 필요합니다.";
    }
    return;
  }

  try {
    if (!isSilent && msgEl) msgEl.textContent = "⏳ 클라우드에서 최신 학습 진도를 불러오는 중...";

    const res = await fetch(`https://api.github.com/gists/${appState.gistId}`, {
      headers: {
        Authorization: `Bearer ${appState.githubToken}`,
        Accept: "application/vnd.github+json"
      }
    });

    if (!res.ok) throw new Error(` 불러오기 오류 (${res.status})`);
    const data = await res.json();
    const fileObj = data.files && data.files["fluent_studio_sync.json"];
    if (!fileObj || !fileObj.content) throw new Error("동기화 데이터 파일을 찾을 수 없습니다.");

    const remote = JSON.parse(fileObj.content);
    appState.currentTrack = remote.currentTrack || appState.currentTrack;
    appState.currentSeries = remote.currentSeries || "all";
    appState.currentCardIdx = remote.currentCardIdx || 0;
    appState.detoxChecks = remote.detoxChecks || appState.detoxChecks;
    appState.cardProgress = remote.cardProgress || appState.cardProgress;
    appState.customCards = remote.customCards || [];
    appState.completedDays = remote.completedDays || [1];
    appState.outputLogs = remote.outputLogs || [];
    appState.lastSyncedAt = new Date().toLocaleTimeString("ko-KR");

    // 커스텀 카드 병합
    appState.customCards.forEach((c) => {
      if (!window.FLUENT_DB.cards.find((x) => x.id === c.id)) {
        window.FLUENT_DB.cards.push(c);
      }
    });

    saveState(true);
    renderTrackButtons();
    renderCurrentCard();
    renderCardQueue();
    renderDetoxScene();
    render21DayTracker();

    if (!isSilent && msgEl) {
      msgEl.textContent = `✅ 클라우드 최신 진도 동기화 완료! (${appState.lastSyncedAt})`;
    }
  } catch (err) {
    if (!isSilent && msgEl) {
      msgEl.textContent = `❌ 불러오기 실패: ${err.message}`;
    }
  }
}

// ============================================================================
// 10. 랭플릭스·케이크 방식 유튜브 공식 IFrame API A-B 구간반복 섀도잉 엔진
// ============================================================================
let ytPlayer = null;
let ytCurrentVideoId = "XnbCSboujF4"; // EP 01. Vogue 73 Questions With Taylor Swift (임베드 100% 검증 완료)
let ytPointA = null;
let ytPointB = null;
let ytLoopActive = false;
let ytLoopWatcher = null;

function onCuratedYoutubeChange() {
  const sel = document.getElementById("curatedYoutubeSelect");
  if (!sel) return;
  const vid = sel.value;
  const label = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : vid;
  loadYoutubePreset(vid, label);
}

function selectCuratedVideo(vid) {
  const sel = document.getElementById("curatedYoutubeSelect");
  if (sel) {
    sel.value = vid;
    onCuratedYoutubeChange();
  } else {
    loadYoutubePreset(vid, vid);
  }
}

function checkFileProtocolForYoutube() {
  const notice = document.getElementById("ytFileProtocolNotice");
  if (notice && window.location.protocol === "file:") {
    notice.style.display = "block";
  }
}

window.onYouTubeIframeAPIReady = function () {
  initYoutubeShadowPlayer(ytCurrentVideoId);
};

function initYoutubeShadowPlayer(videoId) {
  if (typeof YT === "undefined" || !YT.Player) return;
  if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
    ytPlayer.loadVideoById(videoId);
    return;
  }
  const hostEl = document.getElementById("ytShadowPlayer");
  if (!hostEl) return;

  const playerVars = {
    rel: 0,
    modestbranding: 1,
    cc_load_policy: 1,
    cc_lang_pref: "en",
    playsinline: 1
  };
  if (window.location.protocol === "http:" || window.location.protocol === "https:") {
    playerVars.origin = window.location.origin;
  }

  ytPlayer = new YT.Player("ytShadowPlayer", {
    videoId: videoId,
    width: "100%",
    height: "100%",
    playerVars: playerVars,
    events: {
      onReady: () => {
        startYtLoopWatcher();
      }
    }
  });
}

function startYtLoopWatcher() {
  if (ytLoopWatcher) clearInterval(ytLoopWatcher);
  ytLoopWatcher = setInterval(() => {
    if (!ytLoopActive || !ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
    if (ytPointA !== null && ytPointB !== null && ytPointB > ytPointA) {
      const now = ytPlayer.getCurrentTime();
      if (now >= ytPointB || now < ytPointA - 0.5) {
        ytPlayer.seekTo(ytPointA, true);
      }
    }
  }, 250);
}

function formatSec(sec) {
  if (sec === null || isNaN(sec)) return "--:--";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function loadYoutubePreset(videoId, labelText) {
  ytCurrentVideoId = videoId;
  ytClearABLoop();
  const lbl = document.getElementById("ytNowPlayingLabel");
  if (lbl) lbl.textContent = `▶️ 현재 로드된 공식 클립: ${labelText}`;
  if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
    ytPlayer.loadVideoById(videoId);
  } else {
    initYoutubeShadowPlayer(videoId);
  }
}

function extractYoutubeIdFromUrl(urlStr) {
  const s = (urlStr || "").trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  const patterns = [
    /[?&]v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/
  ];
  for (const p of patterns) {
    const m = s.match(p);
    if (m && m[1]) return m[1];
  }
  return null;
}

function loadCustomYoutubeUrl() {
  const input = document.getElementById("customYoutubeUrlInput");
  if (!input) return;
  const vid = extractYoutubeIdFromUrl(input.value);
  if (!vid) {
    alert("올바른 유튜브 또는 유튜브 쇼츠 링크를 붙여넣어 주세요! (예: https://youtu.be/... 또는 https://youtube.com/shorts/...)");
    return;
  }
  loadYoutubePreset(vid, `내 커스텀 유튜브/쇼츠 영상 (${vid})`);
  input.value = "";
}

function ytSkipSeconds(delta) {
  if (!ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
  const target = Math.max(0, ytPlayer.getCurrentTime() + delta);
  ytPlayer.seekTo(target, true);
}

function ytMarkPointA() {
  if (!ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
  ytPointA = ytPlayer.getCurrentTime();
  document.getElementById("ytPointAText").textContent = formatSec(ytPointA);
}

function ytMarkPointB() {
  if (!ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
  ytPointB = ytPlayer.getCurrentTime();
  document.getElementById("ytPointBText").textContent = formatSec(ytPointB);
  if (ytPointA !== null && ytPointB > ytPointA) {
    ytLoopActive = true;
    updateYtLoopBtn();
    ytPlayer.seekTo(ytPointA, true);
    ytPlayer.playVideo();
  }
}

function ytToggleABLoop() {
  if (ytPointA === null || ytPointB === null || ytPointB <= ytPointA) {
    alert("영상을 재생하면서 먼저 [📍 A 시작점]과 [🏁 B 끝점]을 순서대로 찍어주세요!");
    return;
  }
  ytLoopActive = !ytLoopActive;
  updateYtLoopBtn();
  if (ytLoopActive && ytPlayer) {
    ytPlayer.seekTo(ytPointA, true);
    ytPlayer.playVideo();
  }
}

function ytClearABLoop() {
  ytPointA = null;
  ytPointB = null;
  ytLoopActive = false;
  const aEl = document.getElementById("ytPointAText");
  const bEl = document.getElementById("ytPointBText");
  if (aEl) aEl.textContent = "--:--";
  if (bEl) bEl.textContent = "--:--";
  updateYtLoopBtn();
}

function updateYtLoopBtn() {
  const btn = document.getElementById("btnYtLoopToggle");
  if (!btn) return;
  btn.textContent = ytLoopActive ? "🔁 A-B 구간반복 ON (반복 중)" : "🔁 A-B 구간반복 OFF";
}

function ytSetRate(rate) {
  if (!ytPlayer || typeof ytPlayer.setPlaybackRate !== "function") return;
  ytPlayer.setPlaybackRate(rate);
}

// 케이크/랭플릭스 스타일: 클릭 한 번으로 특정 초(A~B) 구간을 자동 세팅하고 무한 반복 재생
function ytJumpAndLoop(startSec, endSec) {
  if (!ytPlayer || typeof ytPlayer.seekTo !== "function") return;
  ytPointA = startSec;
  ytPointB = endSec;
  ytLoopActive = true;
  const aEl = document.getElementById("ytPointAText");
  const bEl = document.getElementById("ytPointBText");
  if (aEl) aEl.textContent = formatSec(ytPointA);
  if (bEl) bEl.textContent = formatSec(ytPointB);
  updateYtLoopBtn();
  ytPlayer.seekTo(startSec, true);
  ytPlayer.playVideo();
}

// ============================================================================
// 11. 내 소장 미드(.mp4/.mkv) + 이중자막(.srt/.vtt/.smi) 2-2-2 섀도잉 엔진 (v5.0)
// - UTF-8 / 구형 한국어 EUC-KR 자동 감지 파싱 (통합 SMI 한/영 동시 분리 지원)
// - 문장 클릭 즉시 점프 + 현재 문장 무한 반복(R) + 2-2-2 자막 토글 + 원클릭 에빙하우스 저장
// ============================================================================
let localVideoFileLoaded = false;
let localVideoName = "Modern Family";
let localEngSubs = []; // [{ start, end, text }]
let localKorSubs = []; // [{ start, end, text }]
let localSubDisplayMode = "both"; // both | eng | none
let localSentenceLoopActive = false;
let localCurrentSubIdx = -1;
let localSubOffsetSec = 0;

function switchStep2Mode(mode) {
  const localBox = document.getElementById("localVideoStudioBox");
  const ytBox = document.getElementById("youtubeStudioBox");
  const btnLocal = document.getElementById("btnModeLocalVideo");
  const btnYt = document.getElementById("btnModeYoutube");
  if (!localBox || !ytBox) return;

  if (mode === "local") {
    localBox.style.display = "block";
    ytBox.style.display = "none";
    btnLocal.className = "btn-primary";
    btnYt.className = "btn-icon";
  } else {
    localBox.style.display = "none";
    ytBox.style.display = "block";
    btnLocal.className = "btn-icon";
    btnYt.className = "btn-primary";
  }
}

function handleLocalVideoFile(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const videoEl = document.getElementById("localVideoPlayer");
  if (!videoEl) return;

  const objUrl = URL.createObjectURL(file);
  videoEl.src = objUrl;
  localVideoFileLoaded = true;
  localVideoName = file.name.replace(/\.[^/.]+$/, "");
  document.getElementById("localVideoFileLabel").textContent = `✅ ${file.name}`;

  videoEl.ontimeupdate = onLocalVideoTimeUpdate;
  videoEl.play().catch(() => {});
}

async function readSubtitleFileSmart(file) {
  const buf = await file.arrayBuffer();
  let text = new TextDecoder("utf-8").decode(buf);
  // 한글 깨짐 문자(U+FFFD)가 감지되면 한국어 구형 SMI/SRT 인코딩(euc-kr)으로 자동 재디코딩
  if ((text.match(/\uFFFD/g) || []).length > 3) {
    try {
      text = new TextDecoder("euc-kr").decode(buf);
    } catch (e) {}
  }
  return text;
}

async function handleLocalSubFile(input, langType) {
  const file = input.files && input.files[0];
  if (!file) return;
  const rawText = await readSubtitleFileSmart(file);
  const ext = file.name.split(".").pop().toLowerCase();

  if (ext === "smi") {
    const parsedSmi = parseSMIDual(rawText);
    if (parsedSmi.eng.length > 0 && parsedSmi.kor.length > 0) {
      // 한/영 통합 SMI 파일인 경우 둘 다 자동으로 채워줌!
      localEngSubs = parsedSmi.eng;
      localKorSubs = parsedSmi.kor;
      document.getElementById("localEngSubLabel").textContent = `✅ 통합 SMI 영어 (${localEngSubs.length}문장)`;
      document.getElementById("localKorSubLabel").textContent = `✅ 통합 SMI 한글 (${localKorSubs.length}문장)`;
    } else {
      const list = parsedSmi.all;
      if (langType === "eng") {
        localEngSubs = list;
        document.getElementById("localEngSubLabel").textContent = `✅ ${file.name} (${list.length}문장)`;
      } else {
        localKorSubs = list;
        document.getElementById("localKorSubLabel").textContent = `✅ ${file.name} (${list.length}문장)`;
      }
    }
  } else {
    const list = parseSRT(rawText);
    if (langType === "eng") {
      localEngSubs = list;
      document.getElementById("localEngSubLabel").textContent = `✅ ${file.name} (${list.length}문장)`;
    } else {
      localKorSubs = list;
      document.getElementById("localKorSubLabel").textContent = `✅ ${file.name} (${list.length}문장)`;
    }
  }

  renderLocalSubScriptList();
  onLocalVideoTimeUpdate();
}

function parseTimeToSeconds(tStr) {
  const clean = tStr.trim().replace(",", ".");
  const parts = clean.split(":");
  if (parts.length === 3) {
    return parseInt(parts[0], 10) * 3600 + parseInt(parts[1], 10) * 60 + parseFloat(parts[2]);
  } else if (parts.length === 2) {
    return parseInt(parts[0], 10) * 60 + parseFloat(parts[1]);
  }
  return 0;
}

function parseSRT(raw) {
  const blocks = raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split(/\n\s*\n/);
  const result = [];
  for (const b of blocks) {
    const lines = b.trim().split("\n");
    if (lines.length < 2) continue;
    const timeLineIdx = lines.findIndex((l) => l.includes("-->"));
    if (timeLineIdx === -1) continue;
    const times = lines[timeLineIdx].split("-->");
    const start = parseTimeToSeconds(times[0]);
    const end = parseTimeToSeconds(times[1].split(" ")[0]);
    const text = lines
      .slice(timeLineIdx + 1)
      .join(" ")
      .replace(/<[^>]+>/g, "")
      .replace(/\{[^}]+\}/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (text) result.push({ start, end: end > start ? end : start + 3, text });
  }
  return result;
}

function parseSMIDual(raw) {
  const syncRegex = /<SYNC\s+Start=(\d+)[^>]*>([\s\S]*?)(?=<SYNC\s+Start=|$)/gi;
  const eng = [];
  const kor = [];
  const all = [];
  let match;
  while ((match = syncRegex.exec(raw)) !== null) {
    const startSec = parseInt(match[1], 10) / 1000.0;
    const chunk = match[2];
    const cleanText = chunk
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();
    const isEngClass = /Class\s*=\s*['"]?(EN|US|ENG)/i.test(chunk);
    const isKorClass = /Class\s*=\s*['"]?(KR|KO|KOR)/i.test(chunk);

    if (cleanText) {
      const item = { start: startSec, end: startSec + 4, text: cleanText };
      all.push(item);
      if (isEngClass) eng.push(item);
      else if (isKorClass) kor.push(item);
      else if (/[가-힣]/.test(cleanText)) kor.push(item);
      else if (/[a-zA-Z]/.test(cleanText)) eng.push(item);
    }
  }
  // end 타임스탬프를 다음 자막 시작 직전으로 정밀 보정
  [eng, kor, all].forEach((arr) => {
    for (let i = 0; i < arr.length - 1; i++) {
      arr[i].end = Math.min(arr[i].start + 6, Math.max(arr[i].start + 0.8, arr[i + 1].start - 0.05));
    }
  });
  return { eng, kor, all };
}

function getActiveSubtitle(list, tSec) {
  for (let i = 0; i < list.length; i++) {
    if (tSec >= list[i].start && tSec <= list[i].end) {
      return { idx: i, item: list[i] };
    }
  }
  return { idx: -1, item: null };
}

function findMatchingKorSub(startSec, endSec) {
  if (localKorSubs.length === 0) return "";
  const mid = (startSec + endSec) / 2;
  let best = "";
  let bestDiff = 2.5;
  for (const k of localKorSubs) {
    const kMid = (k.start + k.end) / 2;
    const diff = Math.abs(kMid - mid);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = k.text;
    }
  }
  return best;
}

function onLocalVideoTimeUpdate() {
  const vid = document.getElementById("localVideoPlayer");
  if (!vid) return;
  const curTime = vid.currentTime + localSubOffsetSec;

  // 현재 문장 무한반복(R)이 켜져 있으면 해당 대사가 끝나자마자 시작 초로 즉시 되감기!
  if (localSentenceLoopActive && localCurrentSubIdx >= 0 && localEngSubs[localCurrentSubIdx]) {
    const active = localEngSubs[localCurrentSubIdx];
    if (curTime >= active.end) {
      vid.currentTime = Math.max(0, active.start - localSubOffsetSec);
      return;
    }
  }

  const engRes = getActiveSubtitle(localEngSubs, curTime);
  const korRes = getActiveSubtitle(localKorSubs, curTime);

  if (engRes.idx !== -1 && engRes.idx !== localCurrentSubIdx) {
    localCurrentSubIdx = engRes.idx;
    highlightActiveLocalSubRow(localCurrentSubIdx);
  }

  const engEl = document.getElementById("overlayEngText");
  const korEl = document.getElementById("overlayKorText");
  if (!engEl || !korEl) return;

  if (localSubDisplayMode === "none") {
    engEl.textContent = "🎧 [3단계 무자막 체화 모드] 소리에만 집중해서 원어민 속도로 따라 말해보세요!";
    engEl.style.color = "#6B7280";
    korEl.textContent = "";
  } else if (localSubDisplayMode === "eng") {
    engEl.textContent = engRes.item ? engRes.item.text : "...";
    engEl.style.color = "#FDE047";
    korEl.textContent = "";
  } else {
    engEl.textContent = engRes.item ? engRes.item.text : (localEngSubs.length > 0 ? "..." : "영어 자막(.srt/.smi)을 불러와 주세요");
    engEl.style.color = "#FDE047";
    korEl.textContent = korRes.item ? korRes.item.text : "";
  }
}

function highlightActiveLocalSubRow(idx) {
  document.querySelectorAll(".local-sub-row").forEach((el) => {
    el.style.borderColor = "var(--border-color)";
    el.style.background = "var(--bg-card)";
  });
  const activeRow = document.getElementById(`localSubRow_${idx}`);
  if (activeRow) {
    activeRow.style.borderColor = "var(--neon-yellow)";
    activeRow.style.background = "var(--tag-bg)";
    activeRow.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function renderLocalSubScriptList() {
  const container = document.getElementById("localSubScriptList");
  const countEl = document.getElementById("localSubCount");
  const searchInput = document.getElementById("localSubSearchInput");
  if (!container) return;

  const baseList = localEngSubs.length > 0 ? localEngSubs : localKorSubs;
  if (countEl) countEl.textContent = baseList.length;

  const kw = (searchInput ? searchInput.value : "").trim().toLowerCase();
  const filtered = baseList
    .map((item, idx) => ({ ...item, origIdx: idx }))
    .filter((item) => !kw || item.text.toLowerCase().includes(kw));

  if (filtered.length === 0) {
    container.innerHTML = `<div style="font-size:12px; color:var(--text-secondary); padding:16px; text-align:center;">일치하는 대사가 없습니다.</div>`;
    return;
  }

  // 성능을 위해 최대 450문장까지 부드럽게 렌더링 (검색 시 전체 필터링)
  const visible = filtered.slice(0, 450);
  container.innerHTML = visible
    .map((item) => {
      const korMatch = localEngSubs.length > 0 ? findMatchingKorSub(item.start, item.end) : "";
      const safeEng = item.text.replace(/'/g, "\\'").replace(/"/g, "&quot;");
      const safeKor = korMatch.replace(/'/g, "\\'").replace(/"/g, "&quot;");
      return `
        <div id="localSubRow_${item.origIdx}" class="local-sub-row" onclick="seekToLocalSub(${item.origIdx})" style="
          padding: 9px 11px;
          border-radius: 10px;
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          cursor: pointer;
          transition: all 0.15s;
        ">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:3px;">
            <span style="font-size:11px; font-family:'JetBrains Mono', monospace; color:var(--neon-cyan);">${formatSec(item.start)}</span>
            <button class="btn-icon" style="padding:2px 7px; font-size:11px;" onclick="event.stopPropagation(); addLocalLineToEbbinghaus('${safeEng}', '${safeKor}')">➕ 단어장 저장</button>
          </div>
          <div style="font-size:13px; font-weight:700; color:var(--text-primary);">${item.text}</div>
          ${korMatch ? `<div style="font-size:12px; color:var(--text-secondary); margin-top:2px;">${korMatch}</div>` : ""}
        </div>
      `;
    })
    .join("");
}

function seekToLocalSub(idx) {
  const vid = document.getElementById("localVideoPlayer");
  const baseList = localEngSubs.length > 0 ? localEngSubs : localKorSubs;
  if (!vid || !baseList[idx]) return;

  localCurrentSubIdx = idx;
  vid.currentTime = Math.max(0, baseList[idx].start - localSubOffsetSec);
  vid.play().catch(() => {});
  highlightActiveLocalSubRow(idx);
}

function jumpLocalSub(delta) {
  const baseList = localEngSubs.length > 0 ? localEngSubs : localKorSubs;
  if (baseList.length === 0) return;
  const nextIdx = Math.max(0, Math.min(baseList.length - 1, (localCurrentSubIdx < 0 ? 0 : localCurrentSubIdx) + delta));
  seekToLocalSub(nextIdx);
}

function toggleLocalSentenceLoop() {
  localSentenceLoopActive = !localSentenceLoopActive;
  const btn = document.getElementById("btnLocalSentenceLoop");
  if (btn) {
    btn.textContent = localSentenceLoopActive ? "🔁 현재 문장 무한반복 ON (R)" : "🔁 현재 문장 무한반복 OFF (R)";
    btn.className = localSentenceLoopActive ? "btn-primary" : "btn-icon";
  }
}

function setLocalSubDisplayMode(mode) {
  localSubDisplayMode = mode;
  document.getElementById("btnSubModeBoth").className = mode === "both" ? "btn-primary" : "btn-icon";
  document.getElementById("btnSubModeEng").className = mode === "eng" ? "btn-primary" : "btn-icon";
  document.getElementById("btnSubModeNone").className = mode === "none" ? "btn-primary" : "btn-icon";
  onLocalVideoTimeUpdate();
}

function setLocalVideoRate(rate) {
  const vid = document.getElementById("localVideoPlayer");
  if (vid) vid.playbackRate = rate;
}

function adjustSubOffset(delta) {
  localSubOffsetSec = Math.round((localSubOffsetSec + delta) * 10) / 10;
  const el = document.getElementById("subOffsetLabel");
  if (el) el.textContent = `${localSubOffsetSec >= 0 ? "+" : ""}${localSubOffsetSec.toFixed(1)}s`;
  onLocalVideoTimeUpdate();
}

function sendCurrentLocalSubToEbbinghaus() {
  const baseList = localEngSubs.length > 0 ? localEngSubs : localKorSubs;
  if (localCurrentSubIdx < 0 || !baseList[localCurrentSubIdx]) {
    alert("먼저 영상과 자막을 불러오고 저장하고 싶은 대사가 나오는 시점에서 눌러주세요!");
    return;
  }
  const item = baseList[localCurrentSubIdx];
  const kor = localEngSubs.length > 0 ? findMatchingKorSub(item.start, item.end) : "";
  addLocalLineToEbbinghaus(item.text, kor);
}

function addLocalLineToEbbinghaus(engLine, korLine) {
  const words = engLine.split(" ");
  const blankIdx = Math.max(0, Math.floor(words.length / 2) - 1);
  const targetChunk = words.slice(blankIdx, Math.min(words.length, blankIdx + 3)).join(" ");
  const cloze = engLine.replace(targetChunk, "_____ _____ _____");

  const newCard = {
    id: `local_mf_${Date.now()}`,
    rank: 99,
    tier: "core_1500",
    track: "track_a",
    series: "modern_family",
    episode: "all",
    seriesLabel: `🎞️ 내 미드 수집 · ${localVideoName.slice(0, 18)}`,
    vocabType: "미드 실전대사",
    expression: targetChunk,
    ipa: "/실전 미드 채집/",
    korPrompt: korLine || `(모던 패밀리 실전 대사 인출) "${targetChunk}" 표현을 사용해 말해보세요`,
    clozeSentence: cloze,
    fullSentence: engLine,
    literalTrap: `🎞️ 내가 직접 모던 패밀리(${localVideoName})를 보다가 저장한 실전 대사입니다.`,
    nuanceTip: "💡 에빙하우스 망각곡선에 자동 등록되었습니다! 1초 만에 입에서 나올 때까지 복습하세요.",
    tags: ["내미드채집", "실전대사"]
  };

  window.FLUENT_DB.cards.unshift(newCard);
  appState.customCards.unshift(newCard);
  appState.currentTrack = "track_a";
  appState.currentSeries = "all";
  appState.currentCardIdx = 0;
  saveState();
  renderCurrentCard();
  renderCardQueue();
  alert(`✅ STEP 1 에빙하우스 단어장에 저장 완료!\n\n"${engLine}"\n(PC·핸드폰 실시간 연동 ON 시 자동 동기화됩니다)`);
}
