/* ============================================================
   E-Kids Learning — Main App Controller, Router & Confetti FX
   Connects registration, characters, dashboard, welcome stage,
   10 quests, GK quiz, arcade games, and progress trophy room.
   ============================================================ */

(function () {
  let selectedCharPreview = "rina";
  let currentSquadFilter = "all";
  let mathDiff = "easy";
  let gkDiff = "easy";
  let gkCat = "All";
  let buddyHideTimer = null;

  /* ---- Confetti Celebration Engine ---- */
  const confettiCanvas = document.getElementById("confetti-canvas");
  const ctx = confettiCanvas.getContext("2d");
  let particles = [];
  let confettiRAF = null;

  function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function launchConfetti(count = 75) {
    const colors = ["#FF4D94", "#FFB703", "#1CC89A", "#3B8DF2", "#9775FA", "#FF85B8"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.18 + Math.random() * 60,
        vx: (Math.random() - 0.5) * 10,
        vy: -Math.random() * 9 - 3,
        size: 6 + Math.random() * 7,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 14,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 85 + Math.random() * 45
      });
    }
    if (!confettiRAF) tickConfetti();
  }

  function tickConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles = particles.filter((p) => p.life > 0);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.rot += p.vrot;
      p.life -= 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.globalAlpha = Math.min(1, p.life / 30);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    });
    if (particles.length > 0) {
      confettiRAF = requestAnimationFrame(tickConfetti);
    } else {
      confettiRAF = null;
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  /* ---- Toast Notifications ---- */
  function showToast(icon, text) {
    const box = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span style="font-size:1.35rem">${icon}</span><span>${text}</span>`;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateX(20px)";
      el.style.transition = "all 0.28s";
      setTimeout(() => el.remove(), 300);
    }, 3200);
  }

  function announceBadges(unlocked) {
    if (!unlocked || !unlocked.length) return;
    EKids.Audio.badge();
    launchConfetti(80);
    unlocked.forEach((b) => showToast(b.icon, `Trophy Unlocked: ${b.name}! (+15 XP)`));
  }

  /* ---- Character Theme Tinting & Cheers ---- */
  function applyCharacterTheme(charObj) {
    if (!charObj) return;
    const root = document.documentElement.style;
    root.setProperty("--accent", charObj.accent);
    root.setProperty("--accent-dark", charObj.accentDark);
    root.setProperty("--accent-soft", charObj.softBg);
    root.setProperty("--accent-ring", charObj.ring);
  }

  function pulseAnimation(el, cls) {
    if (!el) return;
    el.classList.remove("anim-jump", "anim-oops");
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 1150);
  }

  function buddySpeak(msg, animCls = "anim-jump") {
    const bubble = document.getElementById("buddy-say");
    const img = document.getElementById("buddy-img");
    if (!bubble) return;
    bubble.textContent = msg;
    bubble.classList.remove("hidden");
    pulseAnimation(img, animCls);
    if (buddyHideTimer) clearTimeout(buddyHideTimer);
    buddyHideTimer = setTimeout(() => bubble.classList.add("hidden"), 4200);
  }

  function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /* ---- Persistent HUD Sync ---- */
  function syncHUD() {
    const s = EKids.State.get();
    const header = document.getElementById("app-header");
    const buddy = document.getElementById("floating-buddy");

    if (!s.student) {
      header.classList.add("hidden");
      buddy.classList.add("hidden");
      return;
    }

    const c = EKids.State.getCharacter();
    applyCharacterTheme(c);

    header.classList.remove("hidden");
    buddy.classList.remove("hidden");

    document.getElementById("hud-name").textContent = s.student.name;
    document.getElementById("hud-class").textContent = `Class ${s.student.classNum}`;
    document.getElementById("hud-id").textContent = s.student.id;
    document.getElementById("hud-avatar").src = c.image;
    document.getElementById("buddy-img").src = c.image;

    document.getElementById("hud-level").textContent = EKids.State.getLevel();
    document.getElementById("hud-xp").textContent = s.xp;
    document.getElementById("hud-stars").textContent = s.stars;
    document.getElementById("hud-streak").textContent = s.streak;
  }

  /* ---- Screen Router ---- */
  function showScreen(name) {
    EKids.Games.cleanup();
    EKids.Activities.cleanup();

    document.querySelectorAll(".screen").forEach((sec) => sec.classList.remove("active"));
    const target = document.getElementById(`screen-${name}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const match = btn.dataset.screen === name || (name === "problem-detail" && btn.dataset.screen === "problems");
      btn.classList.toggle("active", match);
    });

    syncHUD();

    if (name === "character") renderCharacters();
    if (name === "dashboard") renderDashboard();
    if (name === "welcome") renderWelcome();
    if (name === "problems") renderProblems();
    if (name === "gk") renderGKLobby();
    if (name === "games") renderArcadeMenu();
    if (name === "progress") renderProgress();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---- SCREEN 1: REGISTRATION ---- */
  function initRegister() {
    const trackSelect = document.getElementById("input-track");
    trackSelect.innerHTML = EKids.TRACKS.map((t) => `<option value="${t}">${t}</option>`).join("");

    const existing = EKids.State.get().student;
    if (existing) {
      document.getElementById("resume-box").classList.remove("hidden");
      document.getElementById("resume-name").textContent = `${existing.name} (Class ${existing.classNum})`;
    }

    document.getElementById("btn-resume").addEventListener("click", () => {
      EKids.Audio.select();
      const s = EKids.State.get();
      showScreen(s.characterId ? "dashboard" : "character");
    });

    document.getElementById("register-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("input-name").value.trim();
      const classNum = document.getElementById("input-class").value;
      const track = document.getElementById("input-track").value;
      const err = document.getElementById("reg-error");

      if (name.length < 2) {
        err.textContent = "Please enter your name (at least 2 letters)!";
        err.classList.remove("hidden");
        EKids.Audio.wrong();
        return;
      }
      if (!classNum) {
        err.textContent = "Please choose your class!";
        err.classList.remove("hidden");
        EKids.Audio.wrong();
        return;
      }
      err.classList.add("hidden");

      const { student, unlocked } = EKids.State.createStudent(name, classNum, track);
      document.getElementById("ticket-id-val").textContent = student.id;
      document.getElementById("ticket-name-val").textContent = student.name;
      document.getElementById("ticket-class-val").textContent = `Class ${student.classNum}`;
      document.getElementById("ticket-track-val").textContent = student.track;

      document.getElementById("reg-form-view").classList.add("hidden");
      document.getElementById("id-ticket-view").classList.remove("hidden");

      EKids.Audio.fanfare();
      launchConfetti(90);
      announceBadges(unlocked);
    });

    document.getElementById("btn-go-character").addEventListener("click", () => {
      EKids.Audio.select();
      showScreen("character");
    });
  }

  /* ---- SCREEN 2: CHARACTER SELECTION ---- */
  function renderCharacters() {
    const grid = document.getElementById("character-grid");
    const savedChar = EKids.State.get().characterId;
    if (savedChar) selectedCharPreview = savedChar;

    const list = currentSquadFilter === "all"
      ? EKids.CHARACTERS
      : EKids.CHARACTERS.filter((c) => c.squad === currentSquadFilter);

    grid.innerHTML = list.map((c) => `
      <div class="char-card ${c.id === selectedCharPreview ? "selected" : ""}"
           data-cid="${c.id}"
           style="--c-accent:${c.accent}; --c-dark:${c.accentDark}; --c-soft:${c.softBg};">
        ${c.id === selectedCharPreview ? `<span class="char-selected-tag">SELECTED ✓</span>` : ""}
        <span class="char-squad-tag">${c.squad === "pinkpop" ? "💗 Pink Pop Squad" : "💜 Star Beat Squad"}</span>
        <div class="char-stage-circle">
          <img src="${c.image}" alt="${c.name}" class="char-card-img" />
        </div>
        <h3>${c.emoji} ${c.name}</h3>
        <div class="char-role">${c.title}</div>
        <span class="char-power">${c.superpower}</span>
      </div>
    `).join("");

    grid.querySelectorAll(".char-card").forEach((card) => {
      card.addEventListener("click", () => {
        selectedCharPreview = card.dataset.cid;
        const c = EKids.CHARACTERS.find((x) => x.id === selectedCharPreview);
        EKids.Audio.select();
        applyCharacterTheme(c);
        updateCharPreview(c);
        renderCharacters();
      });
    });

    const cur = EKids.CHARACTERS.find((x) => x.id === selectedCharPreview) || EKids.CHARACTERS[0];
    updateCharPreview(cur);
  }

  function updateCharPreview(c) {
    const student = EKids.State.get().student;
    const nm = student ? student.name : "superstar";
    document.getElementById("preview-char-img").src = c.image;
    document.getElementById("preview-bubble").textContent = `Hi ${nm}! I'm ${c.name} ${c.emoji} — ${c.greeting}`;
    pulseAnimation(document.getElementById("preview-char-img"), "anim-jump");
  }

  /* ---- SCREEN 3: DASHBOARD ---- */
  function renderDashboard() {
    const s = EKids.State.get();
    const c = EKids.State.getCharacter();
    document.getElementById("dash-char-img").src = c.image;
    document.getElementById("dash-name").textContent = s.student ? s.student.name : "Superstar";
    document.getElementById("dash-id-pill").textContent = `ID: ${s.student ? s.student.id : "EKD-0000"}`;
    document.getElementById("dash-class-pill").textContent = `Class ${s.student ? s.student.classNum : "1"}`;
    document.getElementById("dash-track-pill").textContent = s.student ? s.student.track : EKids.TRACKS[0];
    document.getElementById("dash-buddy-line").textContent = `${c.name} ${c.emoji} (${c.squadLabel}): "${c.greeting}"`;

    document.getElementById("dash-level").textContent = EKids.State.getLevel();
    const xpCur = EKids.State.getLevelProgress();
    document.getElementById("dash-xp-cur").textContent = xpCur;
    document.getElementById("dash-xp-bar").style.width = `${xpCur}%`;

    ["add", "sub", "mul", "div"].forEach((op) => {
      const done = s.mathOpsPlayed.includes(op);
      const el = document.getElementById(`status-${op}`);
      if (el) el.textContent = done ? "Played ✅ Replay →" : "Play Now →";
    });

    document.getElementById("hub-quests-done").textContent = s.completedProblems.length;
    document.getElementById("hub-badges-done").textContent = s.badges.length;
  }

  /* ---- SCREEN 4: WELCOME PAGE ---- */
  function renderWelcome() {
    const s = EKids.State.get();
    const c = EKids.State.getCharacter();
    document.getElementById("welcome-char-img").src = c.image;
    document.getElementById("welcome-bubble").textContent = `${c.name} says: You're going to rock today! ${c.emoji}`;
    const name = s.student ? s.student.name : "Superstar";
    const id = s.student ? s.student.id : "EKD-0000";
    const cls = s.student ? s.student.classNum : "1";
    document.getElementById("welcome-greeting").textContent = `Hey ${name}! • ID: ${id} • Class ${cls}`;
    document.getElementById("welcome-message").textContent =
      `Welcome aboard, ${name}! Whether you're in Class ${cls} or curious about the future, ${c.name} is right here to cheer you on. Solve playful math rounds, unlock all 10 student learning quests, beat the GK Quiz clock, and earn sparkling trophies — because learning should always feel like fun! 🚀💖`;
  }

  /* ---- SCREEN 5 & 6: 10 STUDENT PROBLEMS ---- */
  function renderProblems() {
    const done = EKids.State.get().completedProblems;
    document.getElementById("problems-done-count").textContent = done.length;
    const grid = document.getElementById("problems-grid");

    grid.innerHTML = EKids.PROBLEMS.map((p) => {
      const isDone = done.includes(p.id);
      return `
        <button class="problem-card ${isDone ? "completed" : ""}" data-pid="${p.id}" style="--p-color:${p.color}; --p-bg:${p.bg};">
          <div class="p-icon-box">${p.icon}</div>
          <div class="p-body">
            <div class="p-meta">
              <span class="p-num">Option ${p.id}</span>
              <span class="p-xp">+${p.xp} XP</span>
              ${isDone ? `<span class="p-done-tag">Solved ✅</span>` : ""}
            </div>
            <h4>${p.shortTitle}</h4>
            <p>${p.problem}</p>
          </div>
          <span style="font-size:1.25rem;color:${p.color};font-weight:800">→</span>
        </button>
      `;
    }).join("");

    grid.querySelectorAll(".problem-card").forEach((card) => {
      card.addEventListener("click", () => {
        EKids.Audio.pop();
        openProblemDetail(Number(card.dataset.pid));
      });
    });
  }

  function openProblemDetail(pid) {
    const problem = EKids.PROBLEMS.find((p) => p.id === pid);
    if (!problem) return;
    const c = EKids.State.getCharacter();
    const wrap = document.getElementById("problem-detail-content");

    wrap.innerHTML = `
      <div class="detail-head">
        <div class="p-icon-box" style="--p-bg:${problem.bg}; width:72px; height:72px; font-size:2.3rem;">${problem.icon}</div>
        <div>
          <div class="p-meta">
            <span class="pill accent-pill">Quest Option ${problem.id} of 10</span>
            <span class="p-xp">Reward: +${problem.xp} XP &amp; ${problem.skillBadge}</span>
          </div>
          <h2 style="margin-top:4px">${problem.title}</h2>
        </div>
      </div>

      <div class="detail-two-col">
        <div class="info-box problem-box">
          <h4>😕 Why Students Face This</h4>
          <p style="font-weight:700">${problem.problem}</p>
        </div>
        <div class="info-box solution-box">
          <h4>✨ How E-Kids Learning Helps</h4>
          <ul>
            ${problem.solutions.map((sol) => `<li>${sol}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="activity-shell">
        <h3>${c.emoji} Interactive Activity: ${problem.activityTitle}</h3>
        <div id="quest-activity-mount"></div>
      </div>
    `;

    showScreen("problem-detail");

    EKids.Activities.render(
      problem,
      document.getElementById("quest-activity-mount"),
      (res, prob) => {
        syncHUD();
        if (!res.already) {
          launchConfetti(85);
          showToast(prob.icon, `Quest #${prob.id} Solved! +${prob.xp} XP!`);
          buddySpeak(`Woohoo! Quest #${prob.id} complete! You earned ${prob.skillBadge}! 🌟`);
        }
        announceBadges(res.unlocked);
      }
    );
  }

  /* ---- SCREEN 7: GK QUIZ LOBBY ---- */
  function renderGKLobby() {
    const c = EKids.State.getCharacter();
    document.getElementById("gk-char-img").src = c.image;
    document.getElementById("gk-lobby").classList.remove("hidden");
    document.getElementById("gk-stage-wrap").classList.add("hidden");
  }

  /* ---- SCREEN 8: ARCADE MENU ---- */
  function renderArcadeMenu() {
    const hs = EKids.State.get().highScores;
    document.getElementById("best-speed").textContent = hs.speedBlitz || 0;
    document.getElementById("best-memory").textContent = hs.memoryBestMoves ? hs.memoryBestMoves : "—";
    document.getElementById("best-scramble").textContent = hs.wordScramble || 0;
    document.getElementById("best-pattern").textContent = hs.patternRush || 0;
    document.getElementById("arcade-menu").classList.remove("hidden");
    document.getElementById("arcade-arena-wrap").classList.add("hidden");
  }

  /* ---- SCREEN 9: PROGRESS & TROPHY ROOM ---- */
  function renderProgress() {
    const s = EKids.State.get();
    const overall = EKids.State.getOverallProgress();
    const level = EKids.State.getLevel();

    document.getElementById("prog-level-pill").textContent = `Level ${level} Star • ${s.xp} XP`;
    document.getElementById("overall-pct").textContent = `${overall}%`;
    const circumference = 314.16;
    document.getElementById("overall-ring").style.strokeDashoffset = circumference - (overall / 100) * circumference;

    document.getElementById("stat-quizzes").textContent = s.quizzesAttempted;
    document.getElementById("stat-correct").textContent = s.totalCorrect;
    document.getElementById("stat-wrong").textContent = s.totalWrong;
    document.getElementById("stat-xp").textContent = s.xp;
    document.getElementById("stat-quests").textContent = `${s.completedProblems.length}/10`;
    document.getElementById("stat-streak").textContent = s.bestStreak;

    const totalAns = s.totalCorrect + s.totalWrong;
    const acc = totalAns ? Math.round((s.totalCorrect / totalAns) * 100) : 0;
    document.getElementById("acc-bar-ok").style.width = `${acc}%`;
    document.getElementById("acc-pct-ok").textContent = `${acc}%`;

    const mathPct = Math.round((s.mathOpsPlayed.length / 4) * 100);
    document.getElementById("acc-bar-math").style.width = `${mathPct}%`;
    document.getElementById("acc-pct-math").textContent = `${s.mathOpsPlayed.length}/4`;

    const questPct = Math.round((s.completedProblems.length / 10) * 100);
    document.getElementById("acc-bar-quest").style.width = `${questPct}%`;
    document.getElementById("acc-pct-quest").textContent = `${s.completedProblems.length}/10`;

    const skillsEl = document.getElementById("skills-list");
    skillsEl.innerHTML = s.skillsLearned.length
      ? s.skillsLearned.map((sk) => `<span class="mini-tag">⭐ ${sk}</span>`).join("")
      : `<span class="muted" style="font-size:0.88rem">Complete quests &amp; quizzes to unlock skill tags!</span>`;

    const goalBanner = document.getElementById("goal-banner");
    if (s.savedGoal) {
      goalBanner.classList.remove("hidden");
      document.getElementById("goal-banner-text").textContent = s.savedGoal;
    } else {
      goalBanner.classList.add("hidden");
    }

    const logEl = document.getElementById("activity-log");
    logEl.innerHTML = s.log.length
      ? s.log.map((item) => `
          <li>
            <div><span>${item.text}</span><br/><span class="log-time">${item.time}</span></div>
            ${item.xp ? `<span class="log-xp">+${item.xp} XP</span>` : ""}
          </li>
        `).join("")
      : `<li><span>Your learning journey starts right here! 🚀</span></li>`;

    document.getElementById("badge-count-txt").textContent = s.badges.length;
    document.getElementById("badges-grid").innerHTML = EKids.BADGES.map((b) => {
      const ok = s.badges.includes(b.id);
      return `
        <div class="badge-tile ${ok ? "unlocked" : ""}">
          <div class="badge-ico">${ok ? b.icon : "🔒"}</div>
          <strong>${b.name}</strong>
          <small>${b.desc}</small>
        </div>
      `;
    }).join("");
  }

  /* ---- Global Event Wiring ---- */
  function wireEvents() {
    // Navigation buttons
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        EKids.Audio.click();
        showScreen(btn.dataset.screen);
      });
    });

    // Any element with data-goto
    document.body.addEventListener("click", (e) => {
      const go = e.target.closest("[data-goto]");
      if (go) {
        EKids.Audio.click();
        const dest = go.dataset.goto;
        if (dest === "register") {
          document.getElementById("reg-form-view").classList.remove("hidden");
          document.getElementById("id-ticket-view").classList.add("hidden");
        }
        showScreen(dest);
      }
    });

    // Header actions
    document.getElementById("brand-home").addEventListener("click", () => { EKids.Audio.click(); showScreen("welcome"); });
    document.getElementById("hud-player-pill").addEventListener("click", () => { EKids.Audio.click(); showScreen("dashboard"); });
    document.getElementById("btn-switch-char").addEventListener("click", () => { EKids.Audio.click(); showScreen("character"); });

    document.getElementById("btn-sound").addEventListener("click", (e) => {
      const muted = EKids.Audio.toggleMute();
      e.currentTarget.textContent = muted ? "🔇" : "🔊";
      showToast(muted ? "🔇" : "🔊", muted ? "Sound muted" : "Sound effects ON!");
    });

    document.getElementById("btn-new-player").addEventListener("click", () => {
      if (confirm("Start fresh with a new student profile? This resets current stars and badges.")) {
        EKids.State.reset();
        document.getElementById("reg-form-view").classList.remove("hidden");
        document.getElementById("id-ticket-view").classList.add("hidden");
        document.getElementById("resume-box").classList.add("hidden");
        document.getElementById("register-form").reset();
        showScreen("register");
      }
    });

    // Squad filter tabs
    document.querySelectorAll(".squad-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        EKids.Audio.click();
        currentSquadFilter = tab.dataset.squad;
        document.querySelectorAll(".squad-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderCharacters();
      });
    });

    // Confirm character
    document.getElementById("btn-confirm-char").addEventListener("click", () => {
      const unlocked = EKids.State.selectCharacter(selectedCharPreview);
      const c = EKids.State.getCharacter();
      EKids.Audio.fanfare();
      launchConfetti(85);
      showScreen("dashboard");
      buddySpeak(`Yay! I'm ${c.name}, your learning buddy! Let's play! ${c.emoji}`);
      announceBadges(unlocked);
    });

    // Dashboard cheer
    const cheerAction = () => {
      const c = EKids.State.getCharacter();
      EKids.Audio.pop();
      pulseAnimation(document.getElementById("dash-char-img"), "anim-jump");
      buddySpeak(randomItem(c.cheers));
    };
    document.getElementById("btn-dash-cheer").addEventListener("click", cheerAction);
    document.getElementById("dash-char-img").addEventListener("click", cheerAction);

    // Floating buddy click
    document.getElementById("buddy-btn").addEventListener("click", () => {
      const c = EKids.State.getCharacter();
      EKids.Audio.pop();
      buddySpeak(randomItem(c.cheers));
    });

    // Math difficulty switcher
    document.querySelectorAll("#math-diff-switch .diff-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        EKids.Audio.click();
        mathDiff = btn.dataset.diff;
        document.querySelectorAll("#math-diff-switch .diff-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    // Math operation cards
    document.querySelectorAll(".math-card").forEach((card) => {
      card.addEventListener("click", () => {
        EKids.Audio.select();
        const op = card.dataset.op;
        const wrap = document.getElementById("math-arena-wrap");
        wrap.classList.remove("hidden");
        wrap.scrollIntoView({ behavior: "smooth", block: "center" });

        EKids.Games.startMathRound(op, mathDiff, document.getElementById("math-arena"), {
          onCheer(ok, unlocked) {
            const c = EKids.State.getCharacter();
            syncHUD();
            buddySpeak(randomItem(ok ? c.cheers : c.oops), ok ? "anim-jump" : "anim-oops");
            announceBadges(unlocked);
          },
          onFinish({ unlocked, xpEarned }) {
            syncHUD();
            renderDashboard();
            launchConfetti(80);
            EKids.Audio.fanfare();
            showToast("🧮", `Math Round Complete! +${xpEarned} XP!`);
            announceBadges(unlocked);
          },
          onClose() {
            wrap.classList.add("hidden");
          }
        });
      });
    });

    // GK Quiz Lobby selectors
    document.querySelectorAll("#gk-diff-row .choice-pill").forEach((b) => {
      b.addEventListener("click", () => {
        EKids.Audio.click();
        gkDiff = b.dataset.diff;
        document.querySelectorAll("#gk-diff-row .choice-pill").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
      });
    });
    document.querySelectorAll("#gk-cat-row .choice-pill").forEach((b) => {
      b.addEventListener("click", () => {
        EKids.Audio.click();
        gkCat = b.dataset.cat;
        document.querySelectorAll("#gk-cat-row .choice-pill").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
      });
    });

    document.getElementById("btn-start-gk").addEventListener("click", () => {
      EKids.Audio.select();
      document.getElementById("gk-lobby").classList.add("hidden");
      document.getElementById("gk-stage-wrap").classList.remove("hidden");
      EKids.Games.startGKQuiz(gkDiff, gkCat, document.getElementById("gk-arena"), {
        onCheer(ok, unlocked) {
          const c = EKids.State.getCharacter();
          syncHUD();
          buddySpeak(randomItem(ok ? c.cheers : c.oops), ok ? "anim-jump" : "anim-oops");
          announceBadges(unlocked);
        },
        onFinish({ unlocked, score }) {
          syncHUD();
          launchConfetti(95);
          EKids.Audio.fanfare();
          showToast("🧠", `Quiz Finished! +${score} XP!`);
          announceBadges(unlocked);
        },
        onBack: renderGKLobby
      });
    });

    // Arcade Game Cards
    document.querySelectorAll(".arcade-card").forEach((card) => {
      card.addEventListener("click", () => {
        EKids.Audio.select();
        const game = card.dataset.game;
        document.getElementById("arcade-menu").classList.add("hidden");
        document.getElementById("arcade-arena-wrap").classList.remove("hidden");
        const mount = document.getElementById("arcade-arena");
        const cb = {
          onFinish(unlocked) {
            syncHUD();
            launchConfetti(80);
            EKids.Audio.fanfare();
            announceBadges(unlocked);
          },
          onBack: renderArcadeMenu
        };
        if (game === "speed") EKids.Games.startSpeedBlitz(mount, cb);
        if (game === "memory") EKids.Games.startMemoryMatch(mount, cb);
        if (game === "scramble") EKids.Games.startWordScramble(mount, cb);
        if (game === "pattern") EKids.Games.startPatternRush(mount, cb);
      });
    });
  }

  /* ---- Boot App ---- */
  initRegister();
  wireEvents();
  const state = EKids.State.get();
  if (state.student && state.characterId) {
    syncHUD();
    showScreen("dashboard");
  } else {
    showScreen("register");
  }
})();
