/* ============================================================
   E-Kids Learning — 10 Dedicated Interactive Quest Activities
   Every single one of the 10 Student Problems gets a real,
   fun, hands-on interactive experience!
   ============================================================ */

window.EKids = window.EKids || {};

EKids.Activities = (function () {
  let activeCleanup = null;

  function cleanup() {
    if (typeof activeCleanup === "function") {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function finishQuest(problem, onComplete) {
    EKids.Audio.fanfare();
    const res = EKids.State.completeProblem(problem.id, problem.skillBadge, problem.xp);
    if (typeof onComplete === "function") onComplete(res, problem);
  }

  function render(problem, container, onComplete) {
    cleanup();
    const type = problem.activityType;

    if (type === "interest-finder") return renderInterestFinder(problem, container, onComplete);
    if (type === "star-tap") return renderStarTap(problem, container, onComplete);
    if (type === "project-builder") return renderProjectBuilder(problem, container, onComplete);
    if (type === "career-explorer") return renderCareerExplorer(problem, container, onComplete);
    if (type === "doubt-buster") return renderDoubtBuster(problem, container, onComplete);
    if (type === "time-planner") return renderTimePlanner(problem, container, onComplete);
    if (type === "team-relay") return renderTeamRelay(problem, container, onComplete);
    if (type === "free-resources") return renderFreeResources(problem, container, onComplete);
    if (type === "digital-lab") return renderDigitalLab(problem, container, onComplete);
    if (type === "progress-snap") return renderProgressSnap(problem, container, onComplete);
  }

  /* ---- 1. Interest Finder ---- */
  function renderInterestFinder(problem, container, onComplete) {
    const keys = Object.keys(EKids.INTEREST_SUGGESTIONS);
    const chosen = new Set(EKids.State.get().selectedInterests || []);

    container.innerHTML = `
      <p class="act-intro">Tap <strong>2 or more</strong> things you love to discover your personalised skill map!</p>
      <div class="chip-grid">
        ${keys.map((k) => {
          const item = EKids.INTEREST_SUGGESTIONS[k];
          return `<button class="fun-chip ${chosen.has(k) ? "selected" : ""}" data-key="${k}">
            <span class="chip-emoji">${item.emoji}</span>
            <span>${item.label}</span>
          </button>`;
        }).join("")}
      </div>
      <div class="act-actions">
        <button class="btn btn-primary" id="btn-gen-path">Reveal My Learning Path ✨</button>
      </div>
      <div id="interest-result" class="act-result"></div>
    `;

    container.querySelectorAll(".fun-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        EKids.Audio.pop();
        const k = btn.dataset.key;
        if (chosen.has(k)) chosen.delete(k);
        else chosen.add(k);
        btn.classList.toggle("selected");
      });
    });

    container.querySelector("#btn-gen-path").addEventListener("click", () => {
      const resultEl = container.querySelector("#interest-result");
      if (chosen.size < 2) {
        EKids.Audio.wrong();
        resultEl.innerHTML = `<div class="soft-alert warn">Pick at least 2 favourite things first! 🌟</div>`;
        return;
      }
      const list = Array.from(chosen);
      EKids.State.get().selectedInterests = list;
      const subjects = [];
      const skills = [];
      list.forEach((k) => {
        subjects.push(...EKids.INTEREST_SUGGESTIONS[k].subjects.slice(0, 2));
        skills.push(...EKids.INTEREST_SUGGESTIONS[k].skills.slice(0, 2));
      });
      skills.slice(0, 2).forEach((s) => EKids.State.addSkill(s));
      resultEl.innerHTML = `
        <div class="soft-alert success">
          <h4>🌈 Your Personalised E-Kids Path</h4>
          <p><strong>Recommended Subjects:</strong> ${[...new Set(subjects)].join(" • ")}</p>
          <p><strong>Super Skills to Try:</strong> ${[...new Set(skills)].join(" • ")}</p>
        </div>
      `;
      finishQuest(problem, onComplete);
    });
  }

  /* ---- 2. Star-Tap Speed Challenge ---- */
  function renderStarTap(problem, container, onComplete) {
    let score = 0;
    let timeLeft = 15;
    let timer = null;
    let running = false;

    container.innerHTML = `
      <p class="act-intro">Learning shouldn't be boring! Pop as many glowing <strong>⭐ Stars</strong> as you can in <strong>15 seconds</strong> (avoid the sleepy clouds 💤)!</p>
      <div class="tap-hud">
        <span class="pill">Score: <strong id="tap-score">0</strong></span>
        <span class="pill">Time: <strong id="tap-time">15</strong>s</span>
      </div>
      <div class="tap-arena" id="tap-arena">
        <button class="btn btn-primary" id="btn-tap-start">Start Star-Tap! 🚀</button>
      </div>
      <div id="tap-result" class="act-result"></div>
    `;

    const arena = container.querySelector("#tap-arena");
    const scoreEl = container.querySelector("#tap-score");
    const timeEl = container.querySelector("#tap-time");
    const resultEl = container.querySelector("#tap-result");

    function spawnGrid() {
      if (!running) return;
      const starIdx = Math.floor(Math.random() * 9);
      const bonusIdx = Math.floor(Math.random() * 9);
      let html = `<div class="tap-grid">`;
      for (let i = 0; i < 9; i++) {
        let icon = "💤";
        let kind = "bad";
        if (i === starIdx) { icon = "⭐"; kind = "star"; }
        else if (i === bonusIdx) { icon = "💖"; kind = "heart"; }
        html += `<button class="tap-cell ${kind}" data-kind="${kind}">${icon}</button>`;
      }
      html += `</div>`;
      arena.innerHTML = html;
      arena.querySelectorAll(".tap-cell").forEach((cell) => {
        cell.addEventListener("click", () => {
          if (!running) return;
          const k = cell.dataset.kind;
          if (k === "star") { score += 10; EKids.Audio.pop(); }
          else if (k === "heart") { score += 15; EKids.Audio.correct(); }
          else { score = Math.max(0, score - 5); EKids.Audio.wrong(); }
          scoreEl.textContent = score;
          spawnGrid();
        });
      });
    }

    container.querySelector("#btn-tap-start").addEventListener("click", () => {
      score = 0;
      timeLeft = 15;
      running = true;
      scoreEl.textContent = score;
      timeEl.textContent = timeLeft;
      resultEl.innerHTML = "";
      spawnGrid();
      timer = setInterval(() => {
        timeLeft -= 1;
        timeEl.textContent = timeLeft;
        if (timeLeft <= 0) {
          clearInterval(timer);
          running = false;
          arena.innerHTML = `<button class="btn btn-secondary" id="btn-tap-again">Play Again 🔁</button>`;
          arena.querySelector("#btn-tap-again").addEventListener("click", () => renderStarTap(problem, container, onComplete));
          resultEl.innerHTML = `<div class="soft-alert success"><strong>Woohoo! You scored ${score} Star Points!</strong> See how fun learning games feel? 🎉</div>`;
          finishQuest(problem, onComplete);
        }
      }, 1000);
    });

    activeCleanup = () => { if (timer) clearInterval(timer); };
  }

  /* ---- 3. Mini Real-World Project Builder ---- */
  function renderProjectBuilder(problem, container, onComplete) {
    let selected = EKids.PROJECTS[0];
    let checks = new Set();

    function draw() {
      container.innerHTML = `
        <p class="act-intro">Choose a real-life mini project and tick off each step to unlock your <strong>Young Maker</strong> badge!</p>
        <div class="tab-pills">
          ${EKids.PROJECTS.map((p) => `<button class="tab-pill ${p.id === selected.id ? "active" : ""}" data-pid="${p.id}">${p.icon} ${p.title}</button>`).join("")}
        </div>
        <div class="project-card">
          <div class="proj-head">
            <span class="proj-icon">${selected.icon}</span>
            <div>
              <h4>${selected.title}</h4>
              <span class="mini-tag">${selected.tag}</span>
            </div>
          </div>
          <div class="check-list">
            ${selected.steps.map((s, idx) => `
              <label class="check-row ${checks.has(idx) ? "done" : ""}">
                <input type="checkbox" data-idx="${idx}" ${checks.has(idx) ? "checked" : ""}/>
                <span>${s}</span>
              </label>
            `).join("")}
          </div>
          <div class="act-actions">
            <button class="btn btn-primary" id="btn-finish-proj">Complete My Project Plan! 🛠️</button>
          </div>
          <div id="proj-result" class="act-result"></div>
        </div>
      `;

      container.querySelectorAll(".tab-pill").forEach((b) => {
        b.addEventListener("click", () => {
          EKids.Audio.click();
          selected = EKids.PROJECTS.find((p) => p.id === b.dataset.pid);
          checks = new Set();
          draw();
        });
      });

      container.querySelectorAll("input[type='checkbox']").forEach((cb) => {
        cb.addEventListener("change", () => {
          EKids.Audio.pop();
          const idx = Number(cb.dataset.idx);
          if (cb.checked) checks.add(idx);
          else checks.delete(idx);
          cb.closest(".check-row").classList.toggle("done", cb.checked);
        });
      });

      container.querySelector("#btn-finish-proj").addEventListener("click", () => {
        const res = container.querySelector("#proj-result");
        if (checks.size < selected.steps.length) {
          EKids.Audio.wrong();
          res.innerHTML = `<div class="soft-alert warn">Tick all ${selected.steps.length} steps to complete your project blueprint! ✅</div>`;
          return;
        }
        res.innerHTML = `<div class="soft-alert success">Awesome! Your <strong>${selected.title}</strong> plan is ready to try at home or school! 🌟</div>`;
        finishQuest(problem, onComplete);
      });
    }
    draw();
  }

  /* ---- 4. Dream Career Explorer ---- */
  function renderCareerExplorer(problem, container, onComplete) {
    const explored = new Set();

    container.innerHTML = `
      <p class="act-intro">Tap at least <strong>3 dream careers</strong> to flip them open and discover the cool skills you can start building right now!</p>
      <div class="career-grid">
        ${EKids.CAREERS.map((c, idx) => `
          <div class="flip-career" data-idx="${idx}">
            <div class="career-front">
              <div class="career-emoji">${c.icon}</div>
              <h4>${c.title}</h4>
              <span class="tap-hint">Tap to explore ✨</span>
            </div>
            <div class="career-back">
              <p>${c.blurb}</p>
              <div class="mini-tags">${c.skills.map((s) => `<span class="mini-tag">${s}</span>`).join("")}</div>
              <p class="starter"><strong>Starter Mission:</strong> ${c.starter}</p>
            </div>
          </div>
        `).join("")}
      </div>
      <div class="act-actions">
        <span class="pill">Explored: <strong id="career-count">0</strong> / 3</span>
      </div>
      <div id="career-result" class="act-result"></div>
    `;

    let finished = false;
    container.querySelectorAll(".flip-career").forEach((card) => {
      card.addEventListener("click", () => {
        EKids.Audio.pop();
        card.classList.toggle("open");
        explored.add(card.dataset.idx);
        container.querySelector("#career-count").textContent = Math.min(3, explored.size);
        if (explored.size >= 3 && !finished) {
          finished = true;
          container.querySelector("#career-result").innerHTML = `<div class="soft-alert success">Future Dreamer unlocked! Keep exploring what excites you most! 🚀</div>`;
          finishQuest(problem, onComplete);
        }
      });
    });
  }

  /* ---- 5. Instant Doubt Buster ---- */
  function renderDoubtBuster(problem, container, onComplete) {
    let idx = 0;
    const solved = new Set();

    function draw() {
      const d = EKids.DOUBTS[idx];
      container.innerHTML = `
        <p class="act-intro">Pick a tricky topic, read the super-simple explanation, then pass the quick check!</p>
        <div class="tab-pills">
          ${EKids.DOUBTS.map((item, i) => `
            <button class="tab-pill ${i === idx ? "active" : ""}" data-i="${i}">
              ${item.icon} ${item.topic} ${solved.has(i) ? "✅" : ""}
            </button>
          `).join("")}
        </div>
        <div class="doubt-card">
          <h4>${d.icon} ${d.q}</h4>
          <p class="doubt-simple">${d.simple}</p>
          <div class="trick-box">💡 <strong>Easy Trick:</strong> ${d.trick}</div>
          <div class="quick-check">
            <p><strong>Quick Check:</strong> ${d.checkQ}</p>
            <div class="quiz-mini-opts">
              ${d.options.map((opt, oi) => `<button class="btn btn-opt" data-oi="${oi}">${opt}</button>`).join("")}
            </div>
          </div>
          <div id="doubt-feedback" class="act-result"></div>
        </div>
      `;

      container.querySelectorAll(".tab-pill").forEach((b) => {
        b.addEventListener("click", () => {
          EKids.Audio.click();
          idx = Number(b.dataset.i);
          draw();
        });
      });

      container.querySelectorAll(".btn-opt").forEach((b) => {
        b.addEventListener("click", () => {
          const oi = Number(b.dataset.oi);
          const fb = container.querySelector("#doubt-feedback");
          if (oi === d.answer) {
            EKids.Audio.correct();
            solved.add(idx);
            b.classList.add("correct");
            fb.innerHTML = `<div class="soft-alert success">Nailed it! Doubt busted! (${solved.size}/2 needed to complete Quest) ✨</div>`;
            if (solved.size >= 2) {
              finishQuest(problem, onComplete);
            }
          } else {
            EKids.Audio.wrong();
            b.classList.add("wrong");
            fb.innerHTML = `<div class="soft-alert warn">Not quite — peek at the Easy Trick above and try again! 💪</div>`;
          }
        });
      });
    }
    draw();
  }

  /* ---- 6. Daily Study Planner & Focus Timer ---- */
  function renderTimePlanner(problem, container, onComplete) {
    const tasks = [
      "Read / revise 1 school topic (15 mins)",
      "Play 1 Math Operation round (5 mins)",
      "Drink water & stretch break (5 mins)",
      "Try 1 GK Quiz or Mini-Game (10 mins)",
      "Creative hobby / outdoor playtime (30 mins)"
    ];
    const done = new Set(EKids.State.get().plannerDone || []);
    let seconds = 20;
    let timer = null;

    container.innerHTML = `
      <p class="act-intro">Check off your balanced study plan and test our mini <strong>20-second Focus Sprint Timer</strong>!</p>
      <div class="planner-grid">
        <div class="planner-box">
          <h4>🗓️ My Star Schedule</h4>
          <div class="check-list">
            ${tasks.map((t, i) => `
              <label class="check-row ${done.has(i) ? "done" : ""}">
                <input type="checkbox" data-i="${i}" ${done.has(i) ? "checked" : ""}/>
                <span>${t}</span>
              </label>
            `).join("")}
          </div>
        </div>
        <div class="timer-box">
          <h4>⏱️ Mini Focus Sprint</h4>
          <div class="big-timer" id="sprint-display">00:20</div>
          <p class="muted">Focus quietly on one cool goal until the bell rings!</p>
          <div class="timer-btns">
            <button class="btn btn-primary" id="btn-sprint-start">Start Sprint</button>
            <button class="btn btn-secondary" id="btn-sprint-reset">Reset</button>
          </div>
        </div>
      </div>
      <div id="planner-result" class="act-result"></div>
    `;

    const display = container.querySelector("#sprint-display");
    const resultEl = container.querySelector("#planner-result");

    container.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        EKids.Audio.pop();
        const i = Number(cb.dataset.i);
        if (cb.checked) done.add(i); else done.delete(i);
        EKids.State.get().plannerDone = Array.from(done);
        EKids.State.save();
        cb.closest(".check-row").classList.toggle("done", cb.checked);
        if (done.size >= 3) {
          resultEl.innerHTML = `<div class="soft-alert success">Balanced schedule set! You're a Time Ninja! ⏰✨</div>`;
          finishQuest(problem, onComplete);
        }
      });
    });

    function fmt(s) {
      return `00:${String(s).padStart(2, "0")}`;
    }

    container.querySelector("#btn-sprint-start").addEventListener("click", () => {
      if (timer) return;
      EKids.Audio.click();
      timer = setInterval(() => {
        seconds -= 1;
        display.textContent = fmt(Math.max(0, seconds));
        if (seconds <= 3 && seconds > 0) EKids.Audio.tick();
        if (seconds <= 0) {
          clearInterval(timer);
          timer = null;
          resultEl.innerHTML = `<div class="soft-alert success">Focus Sprint complete! Amazing self-control! 🌟</div>`;
          finishQuest(problem, onComplete);
        }
      }, 1000);
    });

    container.querySelector("#btn-sprint-reset").addEventListener("click", () => {
      if (timer) { clearInterval(timer); timer = null; }
      seconds = 20;
      display.textContent = fmt(seconds);
    });

    activeCleanup = () => { if (timer) clearInterval(timer); };
  }

  /* ---- 7. Squad Trivia Relay ---- */
  function renderTeamRelay(problem, container, onComplete) {
    const buddy = EKids.State.getCharacter();
    let step = 0;
    let score = 0;

    function draw() {
      if (step >= EKids.TEAM_RIDDLES.length) {
        container.innerHTML = `
          <div class="soft-alert success">
            <h4>🤝 High-Five Team Victory!</h4>
            <p>You & <strong>${buddy.name}</strong> scored <strong>${score}/${EKids.TEAM_RIDDLES.length}</strong> teamwork points together!</p>
          </div>
          <div class="act-actions"><button class="btn btn-secondary" id="btn-relay-again">Play Again 🔁</button></div>
        `;
        container.querySelector("#btn-relay-again").addEventListener("click", () => { step = 0; score = 0; draw(); });
        finishQuest(problem, onComplete);
        return;
      }

      const r = EKids.TEAM_RIDDLES[step];
      container.innerHTML = `
        <p class="act-intro">Team up with <strong>${buddy.name} ${buddy.emoji}</strong>! Solve ${EKids.TEAM_RIDDLES.length} teamwork missions together.</p>
        <div class="doubt-card">
          <div class="pill">Mission ${step + 1} / ${EKids.TEAM_RIDDLES.length}</div>
          <h4 style="margin-top:10px">${r.q}</h4>
          <div class="quiz-mini-opts stack">
            ${r.options.map((o, oi) => `<button class="btn btn-opt" data-oi="${oi}">${o}</button>`).join("")}
          </div>
          <div id="relay-fb" class="act-result"></div>
        </div>
      `;
      container.querySelectorAll(".btn-opt").forEach((b) => {
        b.addEventListener("click", () => {
          const oi = Number(b.dataset.oi);
          const fb = container.querySelector("#relay-fb");
          if (oi === r.answer) {
            score += 1;
            EKids.Audio.correct();
            b.classList.add("correct");
            fb.innerHTML = `<div class="soft-alert success">${r.note}</div>`;
          } else {
            EKids.Audio.wrong();
            b.classList.add("wrong");
            fb.innerHTML = `<div class="soft-alert warn">${r.note}</div>`;
          }
          setTimeout(() => { step += 1; draw(); }, 1100);
        });
      });
    }
    draw();
  }

  /* ---- 8. Free Learning Resource Treasure Chest ---- */
  function renderFreeResources(problem, container, onComplete) {
    const cats = ["All", ...new Set(EKids.FREE_RESOURCES.map((r) => r.category))];
    let activeCat = "All";
    const saved = new Set();

    function draw() {
      const list = activeCat === "All" ? EKids.FREE_RESOURCES : EKids.FREE_RESOURCES.filter((r) => r.category === activeCat);
      container.innerHTML = `
        <p class="act-intro">Awesome learning can be <strong>100% free</strong>! Bookmark at least <strong>2 free home activities</strong> to unlock your badge.</p>
        <div class="tab-pills">
          ${cats.map((c) => `<button class="tab-pill ${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`).join("")}
        </div>
        <div class="resource-grid">
          ${list.map((r) => `
            <div class="resource-card ${saved.has(r.title) ? "saved" : ""}">
              <div class="res-top"><span class="res-icon">${r.icon}</span><span class="mini-tag">${r.category}</span></div>
              <h4>${r.title}</h4>
              <p>${r.desc}</p>
              <button class="btn btn-sm ${saved.has(r.title) ? "btn-mint" : "btn-secondary"}" data-title="${r.title}">
                ${saved.has(r.title) ? "Bookmarked ⭐" : "Save Free Activity"}
              </button>
            </div>
          `).join("")}
        </div>
        <div id="res-result" class="act-result"></div>
      `;

      container.querySelectorAll(".tab-pill").forEach((b) => {
        b.addEventListener("click", () => { EKids.Audio.click(); activeCat = b.dataset.cat; draw(); });
      });
      container.querySelectorAll("[data-title]").forEach((b) => {
        b.addEventListener("click", () => {
          EKids.Audio.pop();
          const t = b.dataset.title;
          if (saved.has(t)) saved.delete(t); else saved.add(t);
          draw();
          if (saved.size >= 2) {
            container.querySelector("#res-result").innerHTML = `<div class="soft-alert success">Treasure chest filled! ${saved.size} free learning activities saved! 🎁</div>`;
            finishQuest(problem, onComplete);
          }
        });
      });
    }
    draw();
  }

  /* ---- 9. Digital Superpowers Lab ---- */
  function renderDigitalLab(problem, container, onComplete) {
    let i = 0;
    let right = 0;

    function draw() {
      if (i >= EKids.DIGITAL_QUESTIONS.length) {
        container.innerHTML = `
          <div class="soft-alert success">
            <h4>💻 Digital Superpowers Unlocked!</h4>
            <p>You scored <strong>${right}/${EKids.DIGITAL_QUESTIONS.length}</strong> in Cyber Safety, Coding & AI Basics!</p>
          </div>
          <div class="act-actions"><button class="btn btn-secondary" id="btn-dig-again">Retry Lab 🔁</button></div>
        `;
        container.querySelector("#btn-dig-again").addEventListener("click", () => { i = 0; right = 0; draw(); });
        finishQuest(problem, onComplete);
        return;
      }
      const q = EKids.DIGITAL_QUESTIONS[i];
      container.innerHTML = `
        <p class="act-intro">Become a smart digital explorer! Answer ${EKids.DIGITAL_QUESTIONS.length} quick tech, safety & AI questions.</p>
        <div class="doubt-card">
          <span class="pill">Tech Card ${i + 1} / ${EKids.DIGITAL_QUESTIONS.length}</span>
          <h4 style="margin-top:10px">${q.q}</h4>
          <div class="quiz-mini-opts stack">
            ${q.options.map((o, oi) => `<button class="btn btn-opt" data-oi="${oi}">${o}</button>`).join("")}
          </div>
          <div id="dig-fb" class="act-result"></div>
        </div>
      `;
      container.querySelectorAll(".btn-opt").forEach((b) => {
        b.addEventListener("click", () => {
          const oi = Number(b.dataset.oi);
          const fb = container.querySelector("#dig-fb");
          if (oi === q.answer) {
            right += 1;
            EKids.Audio.correct();
            b.classList.add("correct");
            fb.innerHTML = `<div class="soft-alert success">Smart click! 💡 ${q.tip}</div>`;
          } else {
            EKids.Audio.wrong();
            b.classList.add("wrong");
            fb.innerHTML = `<div class="soft-alert warn">Tip: ${q.tip}</div>`;
          }
          setTimeout(() => { i += 1; draw(); }, 1300);
        });
      });
    }
    draw();
  }

  /* ---- 10. Live Progress Snapshot & Goal Setter ---- */
  function renderProgressSnap(problem, container, onComplete) {
    const s = EKids.State.get();
    const overall = EKids.State.getOverallProgress();
    container.innerHTML = `
      <p class="act-intro">Look how awesome you're doing already! Write one fun learning goal to unlock your <strong>Growth Star</strong> badge.</p>
      <div class="snap-stats">
        <div class="mini-stat"><span>${s.xp}</span><label>Total XP</label></div>
        <div class="mini-stat"><span>${s.completedProblems.length}/10</span><label>Quests Done</label></div>
        <div class="mini-stat"><span>${s.quizzesAttempted}</span><label>GK Quizzes</label></div>
        <div class="mini-stat"><span>${overall}%</span><label>Overall</label></div>
      </div>
      <div class="goal-form">
        <label for="goal-input"><strong>My Next Learning Super Goal:</strong></label>
        <input id="goal-input" type="text" maxlength="90" value="${(s.savedGoal || "").replace(/"/g, "&quot;")}" placeholder="e.g., Master multiplication tables & finish 5 GK quizzes!"/>
        <button class="btn btn-primary" id="btn-save-goal">Lock In My Goal! 📈</button>
      </div>
      <div id="goal-result" class="act-result"></div>
    `;

    container.querySelector("#btn-save-goal").addEventListener("click", () => {
      const val = container.querySelector("#goal-input").value.trim();
      const res = container.querySelector("#goal-result");
      if (!val) {
        EKids.Audio.wrong();
        res.innerHTML = `<div class="soft-alert warn">Type a short goal first — dream big! ✨</div>`;
        return;
      }
      s.savedGoal = val;
      EKids.State.save();
      res.innerHTML = `<div class="soft-alert success">Goal saved: <strong>"${val.replace(/</g, "&lt;")}"</strong> — you've got this! 🏆</div>`;
      finishQuest(problem, onComplete);
    });
  }

  return { render, cleanup };
})();
