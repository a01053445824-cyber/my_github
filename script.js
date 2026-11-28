(() => {
  "use strict";

  const STORAGE_KEYS = {
    advent: "winterGlow.advent.v1",
    tree: "winterGlow.tree.v1",
    lightMode: "winterGlow.lightMode.v1",
    wishes: "winterGlow.wishes.v1"
  };

  /* -------------------- Mobile Navigation -------------------- */
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const expanded = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(expanded));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* -------------------- Scroll Reveal -------------------- */
  const revealTargets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("visible"));
  }

  /* -------------------- Snowfall Canvas -------------------- */
  const snowCanvas = document.getElementById("snow-canvas");
  const toggleSnowBtn = document.getElementById("toggle-snow");
  const ctx = snowCanvas ? snowCanvas.getContext("2d") : null;
  let snowEnabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let snowflakes = [];
  let snowFrameId = null;

  function resizeSnowCanvas() {
    if (!snowCanvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    snowCanvas.width = window.innerWidth * dpr;
    snowCanvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createFlakes(count = 85) {
    snowflakes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.1 + Math.random() * 2.8,
      speedY: 0.45 + Math.random() * 1.15,
      speedX: (Math.random() - 0.5) * 0.45,
      alpha: 0.35 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function renderSnow() {
    if (!snowEnabled || !ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (const flake of snowflakes) {
      flake.phase += 0.014;
      flake.y += flake.speedY;
      flake.x += flake.speedX + Math.sin(flake.phase) * 0.32;

      if (flake.y > window.innerHeight + 8) {
        flake.y = -8;
        flake.x = Math.random() * window.innerWidth;
      }
      if (flake.x > window.innerWidth + 8) flake.x = -8;
      if (flake.x < -8) flake.x = window.innerWidth + 8;

      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(250, 246, 236, ${flake.alpha})`;
      ctx.fill();
    }

    snowFrameId = requestAnimationFrame(renderSnow);
  }

  function syncSnowUI() {
    if (!toggleSnowBtn) return;
    toggleSnowBtn.classList.toggle("active", snowEnabled);
    toggleSnowBtn.setAttribute("aria-pressed", String(snowEnabled));
    if (!snowEnabled && ctx) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  if (snowCanvas && ctx) {
    resizeSnowCanvas();
    createFlakes();
    syncSnowUI();
    if (snowEnabled) renderSnow();

    window.addEventListener("resize", () => {
      resizeSnowCanvas();
      createFlakes();
    });

    if (toggleSnowBtn) {
      toggleSnowBtn.addEventListener("click", () => {
        snowEnabled = !snowEnabled;
        syncSnowUI();
        if (snowEnabled) {
          renderSnow();
        } else if (snowFrameId) {
          cancelAnimationFrame(snowFrameId);
          snowFrameId = null;
        }
      });
    }
  }

  /* -------------------- Christmas Countdown -------------------- */
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");
  const countdownSub = document.getElementById("countdown-subtitle");
  const seasonPercentEl = document.getElementById("season-percent");
  const seasonFillEl = document.getElementById("season-fill");

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function updateCountdown() {
    const now = new Date();
    const year = now.getFullYear();
    const isChristmasDay = now.getMonth() === 11 && now.getDate() === 25;

    let targetYear = year;
    if (now.getMonth() === 11 && now.getDate() > 25) {
      targetYear = year + 1;
    }
    const target = new Date(targetYear, 11, 25, 0, 0, 0);

    if (isChristmasDay) {
      if (daysEl) daysEl.textContent = "00";
      if (hoursEl) hoursEl.textContent = "00";
      if (minutesEl) minutesEl.textContent = "00";
      if (secondsEl) secondsEl.textContent = "00";
      if (countdownSub) {
        countdownSub.textContent = "메리 크리스마스! 오늘은 기다리던 크리스마스입니다.";
      }
      if (seasonPercentEl) seasonPercentEl.textContent = "100%";
      if (seasonFillEl) seasonFillEl.style.width = "100%";
      return;
    }

    const diff = Math.max(0, target.getTime() - now.getTime());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = pad2(days);
    if (hoursEl) hoursEl.textContent = pad2(hours);
    if (minutesEl) minutesEl.textContent = pad2(minutes);
    if (secondsEl) secondsEl.textContent = pad2(seconds);
    if (countdownSub) {
      countdownSub.textContent = `${targetYear}년 12월 25일 자정까지 남은 시간입니다.`;
    }

    const seasonStart = new Date(targetYear, 10, 1, 0, 0, 0).getTime();
    const seasonEnd = target.getTime();
    const rawPct = ((now.getTime() - seasonStart) / (seasonEnd - seasonStart)) * 100;
    const pct = Math.max(0, Math.min(100, Math.round(rawPct)));
    if (seasonPercentEl) seasonPercentEl.textContent = `${pct}%`;
    if (seasonFillEl) seasonFillEl.style.width = `${pct}%`;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* -------------------- Advent Calendar -------------------- */
  const ADVENT_CARDS = [
    {
      day: 1,
      icon: "☕",
      title: "첫눈과 핫초코",
      text: "찬 바람이 불어오는 겨울의 문턱, 시나몬 스틱을 살짝 띄운 따뜻한 코코아 한 잔으로 마음을 데워보세요.",
      tip: "오늘의 미션: 좋아하는 머그컵에 따뜻한 음료를 담아 10분 쉬어가기"
    },
    {
      day: 2,
      icon: "🕯️",
      title: "작은 촛불의 온기",
      text: "조명을 조금 낮추고 은은한 조명이나 캔들 하나만 켜두어도 방 안 공기가 금세 포근해집니다.",
      tip: "오늘의 미션: 잠들기 전 20분, 디지털 기기 잠시 내려놓기"
    },
    {
      day: 3,
      icon: "🎶",
      title: "겨울 플레이리스트",
      text: "오래된 재즈 캐롤이나 오르골 소리는 익숙한 하루를 특별한 영화의 한 장면처럼 바꿔줍니다.",
      tip: "오늘의 미션: 아래 오르골 섹션에서 가장 좋아하는 캐롤 틀어보기"
    },
    {
      day: 4,
      icon: "✉️",
      title: "안부 한 줄",
      text: "한 해 동안 고마웠지만 연락이 뜸했던 사람에게 짧은 인사 한 줄을 보내기 가장 좋은 계절입니다.",
      tip: "오늘의 미션: 고마운 친구에게 '잘 지내지? 연말 따뜻하게 보내!' 보내기"
    },
    {
      day: 5,
      icon: "🍊",
      title: "이불 속 귤 한 바구니",
      text: "차가운 겨울밤을 가장 사랑하게 만드는 소소한 행복은 달콤한 귤과 포근한 담요입니다.",
      tip: "오늘의 미션: 겨울 과일과 함께 좋아하는 영화 한 편 정해두기"
    },
    {
      day: 6,
      icon: "🌲",
      title: "솔잎의 기억",
      text: "초록빛 전나무 가지는 한겨울에도 변치 않는 희망과 생기를 상징합니다.",
      tip: "오늘의 미션: 트리 스튜디오에서 나만의 오너먼트 5개 이상 달아보기"
    },
    {
      day: 7,
      icon: "🍪",
      title: "버터 쿠키의 향기",
      text: "달콤한 계피와 버터 향이 퍼지는 부엌은 언제나 크리스마스의 중심이 됩니다.",
      tip: "오늘의 미션: 달콤한 디저트 하나로 오늘 하루 수고한 나에게 선물하기"
    },
    {
      day: 8,
      icon: "🧣",
      title: "목도리 단단히",
      text: "체온이 1도 올라가면 마음의 여유도 함께 자랍니다. 외출할 땐 목과 발목을 따뜻하게 감싸주세요.",
      tip: "오늘의 미션: 저녁 산책하며 동네 불빛 구경하기"
    },
    {
      day: 9,
      icon: "📖",
      title: "겨울의 문장",
      text: "크리스마스는 특정한 날짜가 아니라, 서로를 다정하게 바라보는 마음의 상태라고 합니다.",
      tip: "오늘의 미션: 올해 읽고 싶었던 책이나 시 한 편 꺼내 읽기"
    },
    {
      day: 10,
      icon: "🌟",
      title: "트리 꼭대기의 별",
      text: "어두운 밤일수록 작은 별빛 하나가 더 멀리까지 반짝입니다. 당신의 올 한 해도 충분히 빛났어요.",
      tip: "오늘의 미션: 올해 내가 잘 해낸 일 세 가지 떠올려보기"
    },
    {
      day: 11,
      icon: "🎁",
      title: "마음을 싸는 리본",
      text: "선물의 크기는 중요하지 않아요. 상대를 떠올리며 고른 마음 자체가 이미 가장 큰 선물입니다.",
      tip: "오늘의 미션: 내일을 위한 작은 기대 한 가지 적어두기"
    },
    {
      day: 12,
      icon: "🎄",
      title: "메리 크리스마스!",
      text: "기다림의 시간마저 축제가 되었던 12일. 오늘 밤 당신의 소원이 모두 별빛처럼 빛나길 바랍니다.",
      tip: "오늘의 미션: 소원 방명록에 나만의 새해 바람 남기기"
    }
  ];

  const adventGrid = document.getElementById("advent-grid");
  const adventStatus = document.getElementById("advent-status");
  const resetAdventBtn = document.getElementById("reset-advent");
  const heroAdventCount = document.getElementById("hero-advent-count");

  const modal = document.getElementById("advent-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-day-title");
  const modalText = document.getElementById("modal-day-text");
  const modalTip = document.getElementById("modal-day-tip");

  let openedDays = loadJson(STORAGE_KEYS.advent, []);
  if (!Array.isArray(openedDays)) openedDays = [];

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function openAdventModal(card) {
    if (!modal) return;
    if (modalBadge) modalBadge.textContent = `DAY ${pad2(card.day)}`;
    if (modalTitle) modalTitle.textContent = `${card.icon} ${card.title}`;
    if (modalText) modalText.textContent = card.text;
    if (modalTip) modalTip.textContent = card.tip;
    modal.hidden = false;
    if (modalClose) modalClose.focus();
  }

  function closeAdventModal() {
    if (modal) modal.hidden = true;
  }

  function renderAdvent() {
    if (!adventGrid) return;
    adventGrid.innerHTML = "";

    ADVENT_CARDS.forEach((card) => {
      const isOpened = openedDays.includes(card.day);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `advent-card${isOpened ? " opened" : ""}`;
      btn.setAttribute("aria-label", `어드벤트 ${card.day}일차: ${card.title}`);

      const num = document.createElement("span");
      num.className = "advent-num";
      num.textContent = pad2(card.day);

      const icon = document.createElement("span");
      icon.className = "advent-icon";
      icon.textContent = isOpened ? card.icon : "🎀";

      const title = document.createElement("span");
      title.className = "advent-title";
      title.textContent = isOpened ? card.title : "선물 상자 열기";

      const hint = document.createElement("span");
      hint.className = "advent-hint";
      hint.textContent = isOpened ? "다시 읽기 →" : "클릭해서 확인";

      btn.append(num, icon, title, hint);
      btn.addEventListener("click", () => {
        if (!openedDays.includes(card.day)) {
          openedDays.push(card.day);
          saveJson(STORAGE_KEYS.advent, openedDays);
          renderAdvent();
        }
        openAdventModal(card);
      });

      adventGrid.appendChild(btn);
    });

    const countText = `${openedDays.length} / ${ADVENT_CARDS.length}`;
    if (adventStatus) adventStatus.textContent = `열어본 카드: ${countText}`;
    if (heroAdventCount) heroAdventCount.textContent = countText;
  }

  if (resetAdventBtn) {
    resetAdventBtn.addEventListener("click", () => {
      openedDays = [];
      saveJson(STORAGE_KEYS.advent, openedDays);
      renderAdvent();
    });
  }

  if (modalClose) modalClose.addEventListener("click", closeAdventModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeAdventModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeAdventModal();
    }
  });

  renderAdvent();

  /* -------------------- Interactive Tree Studio -------------------- */
  const SVG_NS = "http://www.w3.org/2000/svg";
  const treeSvg = document.getElementById("christmas-tree");
  const treeCanopy = document.getElementById("tree-canopy");
  const placedOrnamentsGroup = document.getElementById("placed-ornaments");
  const treeLightsGroup = document.getElementById("tree-lights");
  const ornamentPicker = document.getElementById("ornament-picker");
  const lightModesEl = document.getElementById("light-modes");
  const autoDecorateBtn = document.getElementById("auto-decorate");
  const clearTreeBtn = document.getElementById("clear-tree");
  const heroOrnamentCount = document.getElementById("hero-ornament-count");

  let selectedOrnament = "red-ball";
  let placedOrnaments = loadJson(STORAGE_KEYS.tree, [
    { id: "init-1", type: "red-ball", x: 175, y: 155 },
    { id: "init-2", type: "gold-star", x: 224, y: 205 },
    { id: "init-3", type: "bell", x: 150, y: 268 },
    { id: "init-4", type: "snow-flake", x: 245, y: 296 },
    { id: "init-5", type: "candy", x: 196, y: 342 }
  ]);
  if (!Array.isArray(placedOrnaments)) placedOrnaments = [];

  let lightMode = loadJson(STORAGE_KEYS.lightMode, "warm");
  if (!["warm", "party", "calm"].includes(lightMode)) lightMode = "warm";

  function createSvgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  function buildOrnamentNode(item) {
    const g = createSvgEl("g", {
      class: "placed-ornament",
      transform: `translate(${item.x}, ${item.y})`,
      "data-id": item.id
    });

    // Hanging cap
    g.appendChild(createSvgEl("line", { x1: 0, y1: -15, x2: 0, y2: -9, stroke: "#f1d693", "stroke-width": 1.6 }));

    if (item.type === "red-ball") {
      g.appendChild(createSvgEl("circle", { cx: 0, cy: 0, r: 10, fill: "#cf2b39", stroke: "#ff99a2", "stroke-width": 1.2 }));
      g.appendChild(createSvgEl("circle", { cx: -3, cy: -3, r: 2.5, fill: "rgba(255,255,255,0.45)" }));
    } else if (item.type === "gold-star") {
      g.appendChild(
        createSvgEl("polygon", {
          points: "0,-11 3,-3 11,-3 5,2 7,10 0,5 -7,10 -5,2 -11,-3 -3,-3",
          fill: "#f4d57b",
          stroke: "#fff4cc",
          "stroke-width": 1
        })
      );
    } else if (item.type === "snow-flake") {
      g.appendChild(createSvgEl("circle", { cx: 0, cy: 0, r: 10, fill: "rgba(180,230,255,0.22)", stroke: "#cceeff", "stroke-width": 1.2 }));
      const txt = createSvgEl("text", {
        x: 0,
        y: 4.5,
        "text-anchor": "middle",
        fill: "#e9f8ff",
        "font-size": 13
      });
      txt.textContent = "❄";
      g.appendChild(txt);
    } else if (item.type === "bell") {
      g.appendChild(
        createSvgEl("path", {
          d: "M-8,6 C-8,-6 8,-6 8,6 L10,9 L-10,9 Z",
          fill: "#e6b85c",
          stroke: "#fff0bf",
          "stroke-width": 1
        })
      );
      g.appendChild(createSvgEl("circle", { cx: 0, cy: 10, r: 2.3, fill: "#c72c3a" }));
    } else {
      // candy cane style badge
      g.appendChild(createSvgEl("circle", { cx: 0, cy: 0, r: 9.5, fill: "#ffffff", stroke: "#c72c3a", "stroke-width": 3 }));
      g.appendChild(createSvgEl("line", { x1: -6, y1: -6, x2: 6, y2: 6, stroke: "#c72c3a", "stroke-width": 2.4 }));
    }

    g.addEventListener("click", (e) => {
      e.stopPropagation();
      placedOrnaments = placedOrnaments.filter((o) => o.id !== item.id);
      saveJson(STORAGE_KEYS.tree, placedOrnaments);
      renderOrnaments();
    });

    return g;
  }

  function renderOrnaments() {
    if (!placedOrnamentsGroup) return;
    placedOrnamentsGroup.innerHTML = "";
    placedOrnaments.forEach((item) => {
      placedOrnamentsGroup.appendChild(buildOrnamentNode(item));
    });
    if (heroOrnamentCount) {
      heroOrnamentCount.textContent = String(placedOrnaments.length);
    }
  }

  function applyLightMode(mode) {
    lightMode = mode;
    saveJson(STORAGE_KEYS.lightMode, mode);
    if (treeLightsGroup) {
      treeLightsGroup.classList.remove("mode-warm", "mode-party", "mode-calm");
      treeLightsGroup.classList.add(`mode-${mode}`);
    }
    if (lightModesEl) {
      lightModesEl.querySelectorAll(".mode-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.mode === mode);
      });
    }
  }

  if (ornamentPicker) {
    ornamentPicker.querySelectorAll(".ornament-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedOrnament = btn.dataset.type || "red-ball";
        ornamentPicker.querySelectorAll(".ornament-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  }

  if (lightModesEl) {
    lightModesEl.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLightMode(btn.dataset.mode || "warm");
      });
    });
  }

  if (treeCanopy && treeSvg) {
    treeCanopy.addEventListener("click", (e) => {
      const rect = treeSvg.getBoundingClientRect();
      const x = Math.round(((e.clientX - rect.left) / rect.width) * 400);
      const y = Math.round(((e.clientY - rect.top) / rect.height) * 480);

      placedOrnaments.push({
        id: `orn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type: selectedOrnament,
        x,
        y
      });
      saveJson(STORAGE_KEYS.tree, placedOrnaments);
      renderOrnaments();
    });
  }

  if (autoDecorateBtn) {
    autoDecorateBtn.addEventListener("click", () => {
      const types = ["red-ball", "gold-star", "snow-flake", "bell", "candy"];
      const spots = [
        [200, 115], [176, 152], [224, 158],
        [152, 206], [200, 214], [248, 204],
        [124, 272], [174, 286], [228, 278], [274, 288],
        [108, 344], [158, 356], [212, 348], [262, 358], [296, 350]
      ];
      placedOrnaments = spots.map(([x, y], i) => ({
        id: `auto-${Date.now()}-${i}`,
        type: types[i % types.length],
        x: x + Math.round((Math.random() - 0.5) * 10),
        y: y + Math.round((Math.random() - 0.5) * 8)
      }));
      saveJson(STORAGE_KEYS.tree, placedOrnaments);
      renderOrnaments();
    });
  }

  if (clearTreeBtn) {
    clearTreeBtn.addEventListener("click", () => {
      placedOrnaments = [];
      saveJson(STORAGE_KEYS.tree, placedOrnaments);
      renderOrnaments();
    });
  }

  applyLightMode(lightMode);
  renderOrnaments();

  /* -------------------- Web Audio Carol Music Box -------------------- */
  const NOTES = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0
  };

  const TRACKS = {
    jingle: {
      title: "Jingle Bells",
      tempoMs: 250,
      notes: [
        ["E5", 1], ["E5", 1], ["E5", 2],
        ["E5", 1], ["E5", 1], ["E5", 2],
        ["E5", 1], ["G5", 1], ["C5", 1.5], ["D5", 0.5], ["E5", 4],
        ["F5", 1], ["F5", 1], ["F5", 1.5], ["F5", 0.5],
        ["F5", 1], ["E5", 1], ["E5", 1], ["E5", 0.5], ["E5", 0.5],
        ["E5", 1], ["D5", 1], ["D5", 1], ["E5", 1], ["D5", 2], ["G5", 2]
      ]
    },
    silent: {
      title: "Silent Night (고요한 밤)",
      tempoMs: 360,
      notes: [
        ["G4", 1.5], ["A4", 0.5], ["G4", 1], ["E4", 3],
        ["G4", 1.5], ["A4", 0.5], ["G4", 1], ["E4", 3],
        ["D5", 2], ["D5", 1], ["B4", 3],
        ["C5", 2], ["C5", 1], ["G4", 3],
        ["A4", 2], ["A4", 1], ["C5", 1.5], ["B4", 0.5], ["A4", 1],
        ["G4", 1.5], ["A4", 0.5], ["G4", 1], ["E4", 3]
      ]
    },
    wish: {
      title: "We Wish You a Merry Christmas",
      tempoMs: 270,
      notes: [
        ["D4", 1], ["G4", 1], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 0.5], ["E4", 1], ["E4", 1],
        ["E4", 1], ["A4", 1], ["A4", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 1], ["D4", 1],
        ["D4", 1], ["B4", 1], ["B4", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 1], ["E4", 1],
        ["D4", 0.5], ["D4", 0.5], ["E4", 1], ["A4", 1], ["F4", 1], ["G4", 3]
      ]
    }
  };

  let audioCtx = null;
  let currentTrackKey = "jingle";
  let isPlaying = false;
  let stepIndex = 0;
  let noteTimer = null;

  const trackButtons = document.querySelectorAll("#track-list .track-btn");
  const playBtn = document.getElementById("music-play-btn");
  const quickMusicBtn = document.getElementById("toggle-music-quick");
  const vinylDisc = document.getElementById("vinyl-disc");
  const nowPlayingTitle = document.getElementById("now-playing-title");
  const nowPlayingStatus = document.getElementById("now-playing-status");

  function playBellTone(freq, durationSec) {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = audioCtx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + durationSec * 0.65);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec);
    overtone.stop(now + durationSec);
  }

  function scheduleNextNote() {
    if (!isPlaying) return;
    const track = TRACKS[currentTrackKey];
    const [noteName, beats] = track.notes[stepIndex % track.notes.length];
    const freq = NOTES[noteName];
    const durationMs = beats * track.tempoMs;

    if (freq) {
      playBellTone(freq, Math.max(0.45, durationMs / 1000 + 0.25));
    }

    stepIndex = (stepIndex + 1) % track.notes.length;
    noteTimer = setTimeout(scheduleNextNote, durationMs);
  }

  function syncMusicUI() {
    const track = TRACKS[currentTrackKey];
    if (nowPlayingTitle) nowPlayingTitle.textContent = track.title;
    if (nowPlayingStatus) {
      nowPlayingStatus.textContent = isPlaying ? "따뜻한 오르골 연주 중..." : "재생 준비 완료";
    }
    if (playBtn) {
      playBtn.textContent = isPlaying ? "⏸ 오르골 멈추기" : "▶ 오르골 켜기";
    }
    if (quickMusicBtn) {
      quickMusicBtn.classList.toggle("active", isPlaying);
      quickMusicBtn.setAttribute("aria-pressed", String(isPlaying));
    }
    if (vinylDisc) {
      vinylDisc.classList.toggle("playing", isPlaying);
    }
  }

  function toggleMusic() {
    isPlaying = !isPlaying;
    if (noteTimer) {
      clearTimeout(noteTimer);
      noteTimer = null;
    }
    if (isPlaying) {
      stepIndex = 0;
      scheduleNextNote();
    }
    syncMusicUI();
  }

  trackButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.track;
      if (!key || !TRACKS[key]) return;
      currentTrackKey = key;
      stepIndex = 0;
      trackButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (isPlaying) {
        if (noteTimer) clearTimeout(noteTimer);
        scheduleNextNote();
      }
      syncMusicUI();
    });
  });

  if (playBtn) playBtn.addEventListener("click", toggleMusic);
  if (quickMusicBtn) quickMusicBtn.addEventListener("click", toggleMusic);
  syncMusicUI();

  /* -------------------- Christmas Wish Guestbook -------------------- */
  const DEFAULT_WISHES = [
    {
      id: "wish-1",
      author: "눈사람의 친구",
      message: "올겨울 모두 감기 조심하고, 사랑하는 사람들과 따뜻한 저녁 식사 나누길 바라요!",
      theme: "crimson",
      date: "12월 소원"
    },
    {
      id: "wish-2",
      author: "솔방울",
      message: "2026년 마무리 잘하고 다가오는 새해에는 웃는 날이 훨씬 더 많아졌으면 좋겠어요.",
      theme: "pine",
      date: "12월 소원"
    },
    {
      id: "wish-3",
      author: "루돌프 코",
      message: "크리스마스 이브에 예쁜 함박눈이 펑펑 내렸으면! 모두 메리 크리스마스 ✦",
      theme: "gold",
      date: "12월 소원"
    }
  ];

  const wishForm = document.getElementById("wish-form");
  const wishAuthorInput = document.getElementById("wish-author");
  const wishMessageInput = document.getElementById("wish-message");
  const wishBoard = document.getElementById("wish-board");
  const wishThemePills = document.getElementById("wish-theme-pills");
  const heroWishCount = document.getElementById("hero-wish-count");

  let selectedWishTheme = "crimson";
  let wishes = loadJson(STORAGE_KEYS.wishes, DEFAULT_WISHES);
  if (!Array.isArray(wishes)) wishes = [...DEFAULT_WISHES];

  if (wishThemePills) {
    wishThemePills.querySelectorAll(".theme-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        selectedWishTheme = pill.dataset.theme || "crimson";
        wishThemePills.querySelectorAll(".theme-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
      });
    });
  }

  function renderWishes() {
    if (!wishBoard) return;
    wishBoard.innerHTML = "";

    wishes.forEach((wish) => {
      const card = document.createElement("article");
      card.className = `wish-card theme-${wish.theme || "crimson"}`;

      const text = document.createElement("p");
      text.className = "wish-text";
      text.textContent = wish.message;

      const meta = document.createElement("div");
      meta.className = "wish-meta";

      const author = document.createElement("span");
      author.textContent = `✦ ${wish.author} · ${wish.date || "겨울 소원"}`;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "wish-delete";
      delBtn.setAttribute("aria-label", `${wish.author}의 소원 삭제`);
      delBtn.textContent = "삭제";
      delBtn.addEventListener("click", () => {
        wishes = wishes.filter((item) => item.id !== wish.id);
        saveJson(STORAGE_KEYS.wishes, wishes);
        renderWishes();
      });

      meta.append(author, delBtn);
      card.append(text, meta);
      wishBoard.appendChild(card);
    });

    if (heroWishCount) {
      heroWishCount.textContent = String(wishes.length);
    }
  }

  if (wishForm) {
    wishForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const author = wishAuthorInput ? wishAuthorInput.value.trim() : "";
      const message = wishMessageInput ? wishMessageInput.value.trim() : "";
      if (!author || !message) return;

      const now = new Date();
      const dateStr = `${now.getMonth() + 1}월 ${now.getDate()}일`;
      wishes.unshift({
        id: `wish-${Date.now()}`,
        author,
        message,
        theme: selectedWishTheme,
        date: dateStr
      });

      saveJson(STORAGE_KEYS.wishes, wishes);
      renderWishes();
      wishForm.reset();
    });
  }

  renderWishes();

  /* -------------------- Santa Claus -------------------- */
  const santa = document.getElementById("santa");
  const santaBubble = document.getElementById("santa-bubble");
  const santaGreetings = [
    "호호호! 메리 크리스마스!",
    "올해 착한 일 많이 했니?",
    "선물 꾸러미 준비 완료!",
    "소원 카드도 꼭 남겨주렴!",
    "트리 정말 예쁘구나!",
    "따뜻한 겨울 보내렴~"
  ];
  let santaIndex = 0;

  if (santa && santaBubble) {
    santa.addEventListener("click", () => {
      santaIndex = (santaIndex + 1) % santaGreetings.length;
      santaBubble.textContent = santaGreetings[santaIndex];

      // Restart pop & jump animations
      santaBubble.style.animation = "none";
      void santaBubble.offsetWidth;
      santaBubble.style.animation = "";

      santa.classList.remove("jump");
      void santa.offsetWidth;
      santa.classList.add("jump");
    });

    santa.addEventListener("animationend", (e) => {
      if (e.animationName === "santa-jump") santa.classList.remove("jump");
    });
  }
})();
