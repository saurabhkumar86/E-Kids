/* ============================================================
   E-Kids Learning — Math Playground, GK Quiz Stage & Arcade
   Clean, juicy, timed game loops with full timer cleanup!
   ============================================================ */

window.EKids = window.EKids || {};

EKids.Games = (function () {
  let activeCleanup = null;

  function cleanup() {
    if (typeof activeCleanup === "function") {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function generateMathQuestion(op, diff = "easy") {
    const maxMap = { easy: 10, medium: 20, hard: 50 };
    const max = maxMap[diff] || 10;
    let a, b, answer, symbol, hint = "";

    if (op === "add") {
      a = rand(1, max);
      b = rand(1, max);
      answer = a + b;
      symbol = "+";
      if (a <= 6 && b <= 6) hint = `${"🍓".repeat(a)} + ${"🍓".repeat(b)}`;
    } else if (op === "sub") {
      a = rand(2, max + 4);
      b = rand(1, a - 1);
      answer = a - b;
      symbol = "−";
      if (a <= 10) hint = `Start with ${a} balloons, pop ${b}!`;
    } else if (op === "mul") {
      const m = diff === "easy" ? 6 : diff === "medium" ? 10 : 12;
      a = rand(2, m);
      b = rand(2, diff === "easy" ? 6 : 10);
      answer = a * b;
      symbol = "×";
      hint = `${a} groups of ${b} stars!`;
    } else {
      const m = diff === "easy" ? 6 : diff === "medium" ? 10 : 12;
      b = rand(2, m);
      answer = rand(1, diff === "easy" ? 6 : 10);
      a = b * answer;
      symbol = "÷";
      hint = `Share ${a} candies equally between ${b} friends!`;
    }

    const opts = new Set([answer]);
    while (opts.size < 4) {
      const delta = rand(-5, 5);
      const cand = answer + (delta === 0 ? 1 : delta);
      if (cand >= 0) opts.add(cand);
    }

    return {
      text: `${a} ${symbol} ${b} = ?`,
      a, b, symbol, answer, hint,
      options: shuffle(Array.from(opts))
    };
  }

  /* ------------------------------------------------------------
     1. MATH PLAYGROUND (+, −, ×, ÷)
     ------------------------------------------------------------ */
  function startMathRound(op, diff, container, callbacks) {
    cleanup();
    const totalQ = 5;
    const names = { add: "Addition", sub: "Subtraction", mul: "Multiplication", div: "Division" };
    const icons = { add: "➕", sub: "➖", mul: "✖️", div: "➗" };
    let idx = 0;
    let score = 0;
    let locked = false;

    function drawQ() {
      if (idx >= totalQ) {
        const xpEarned = score * 12 + 10;
        const unlocked = EKids.State.recordMathOp(op, score, xpEarned);
        if (callbacks.onFinish) callbacks.onFinish({ score, totalQ, xpEarned, unlocked });
        container.innerHTML = `
          <div class="result-stage">
            <div class="result-stars">${"⭐".repeat(score >= 5 ? 3 : score >= 3 ? 2 : 1)}${"☆".repeat(score >= 5 ? 0 : score >= 3 ? 1 : 2)}</div>
            <h3>${icons[op]} ${names[op]} Round Complete!</h3>
            <p>You got <strong>${score} out of ${totalQ}</strong> right and earned <strong>+${xpEarned} XP</strong>!</p>
            <div class="act-actions">
              <button class="btn btn-primary" id="math-again">Play Again 🔁</button>
              <button class="btn btn-secondary" id="math-close">Back to Operations</button>
            </div>
          </div>
        `;
        container.querySelector("#math-again").addEventListener("click", () => startMathRound(op, diff, container, callbacks));
        container.querySelector("#math-close").addEventListener("click", () => callbacks.onClose && callbacks.onClose());
        return;
      }

      locked = false;
      const q = generateMathQuestion(op, diff);
      container.innerHTML = `
        <div class="arena-top">
          <span class="pill">${icons[op]} ${names[op]} • ${diff.toUpperCase()}</span>
          <span class="pill">Question <strong>${idx + 1}/${totalQ}</strong></span>
          <span class="pill">Score: <strong>${score}</strong></span>
        </div>
        <div class="math-progress"><div class="math-progress-fill" style="width:${(idx / totalQ) * 100}%"></div></div>
        <div class="question-big">${q.text}</div>
        ${q.hint ? `<div class="hint-strip">💡 Hint: ${q.hint}</div>` : ""}
        <div class="opt-grid">
          ${q.options.map((o) => `<button class="btn btn-answer" data-val="${o}">${o}</button>`).join("")}
        </div>
        <div id="math-fb" class="act-result"></div>
      `;

      container.querySelectorAll(".btn-answer").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          const val = Number(btn.dataset.val);
          const fb = container.querySelector("#math-fb");
          const ok = val === q.answer;
          if (ok) {
            score += 1;
            btn.classList.add("correct");
            EKids.Audio.correct();
            const un = EKids.State.recordAnswer(true, 8);
            if (callbacks.onCheer) callbacks.onCheer(true, un);
            fb.innerHTML = `<div class="soft-alert success">Yay! ${q.a} ${q.symbol} ${q.b} = <strong>${q.answer}</strong>! 🎉</div>`;
          } else {
            btn.classList.add("wrong");
            container.querySelectorAll(".btn-answer").forEach((x) => {
              if (Number(x.dataset.val) === q.answer) x.classList.add("correct");
            });
            EKids.Audio.wrong();
            EKids.State.recordAnswer(false);
            if (callbacks.onCheer) callbacks.onCheer(false, []);
            fb.innerHTML = `<div class="soft-alert warn">Close! The answer is <strong>${q.answer}</strong>. Keep going! 💪</div>`;
          }
          setTimeout(() => { idx += 1; drawQ(); }, 1050);
        });
      });
    }

    drawQ();
  }

  /* ------------------------------------------------------------
     2. GENERAL KNOWLEDGE QUIZ STAGE (Timed Game Show!)
     ------------------------------------------------------------ */
  function startGKQuiz(diff, cat, container, callbacks) {
    cleanup();
    let pool = EKids.GK_QUESTIONS.filter((q) => (diff === "all" || q.diff === diff) && (cat === "All" || q.cat === cat));
    if (pool.length < 5) {
      pool = EKids.GK_QUESTIONS.filter((q) => diff === "all" || q.diff === diff);
    }
    const questions = shuffle(pool).slice(0, 6);
    const secsPerQ = diff === "hard" ? 12 : diff === "medium" ? 15 : 20;
    const ptsMap = { easy: 15, medium: 25, hard: 35 };

    let idx = 0;
    let score = 0;
    let correctCount = 0;
    let timer = null;
    let timeLeft = secsPerQ;
    let review = [];
    let locked = false;

    function stopTimer() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    function drawQ() {
      stopTimer();
      if (idx >= questions.length) {
        const unlocked = EKids.State.finishQuiz(score, correctCount, questions.length);
        const pct = Math.round((correctCount / questions.length) * 100);
        const stars = pct >= 80 ? 3 : pct >= 50 ? 2 : 1;
        if (callbacks.onFinish) callbacks.onFinish({ score, correctCount, total: questions.length, unlocked });

        container.innerHTML = `
          <div class="result-stage">
            <div class="result-stars">${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}</div>
            <h3>Quiz Stage Complete!</h3>
            <div class="snap-stats">
              <div class="mini-stat"><span>${correctCount}/${questions.length}</span><label>Correct</label></div>
              <div class="mini-stat"><span>${pct}%</span><label>Accuracy</label></div>
              <div class="mini-stat"><span>+${score}</span><label>Points (XP)</label></div>
            </div>
            <div class="review-list">
              ${review.map((r) => `
                <div class="review-item ${r.ok ? "ok" : "miss"}">
                  <span>${r.ok ? "✅" : "💡"}</span>
                  <div><strong>${r.q}</strong><br/><small>Answer: ${r.ans} — ${r.fact}</small></div>
                </div>
              `).join("")}
            </div>
            <div class="act-actions">
              <button class="btn btn-primary" id="gk-again">Play Again 🔁</button>
              <button class="btn btn-secondary" id="gk-back">Change Difficulty</button>
            </div>
          </div>
        `;
        container.querySelector("#gk-again").addEventListener("click", () => startGKQuiz(diff, cat, container, callbacks));
        container.querySelector("#gk-back").addEventListener("click", () => callbacks.onBack && callbacks.onBack());
        return;
      }

      locked = false;
      timeLeft = secsPerQ;
      const q = questions[idx];
      const basePts = ptsMap[q.diff] || 15;

      container.innerHTML = `
        <div class="arena-top">
          <span class="pill">🏷️ ${q.cat}</span>
          <span class="pill">Q <strong>${idx + 1}/${questions.length}</strong></span>
          <span class="pill">Points: <strong>${score}</strong></span>
          <span class="timer-pill" id="gk-timer">⏳ ${timeLeft}s</span>
        </div>
        <div class="timer-bar"><div class="timer-bar-fill" id="gk-bar" style="width:100%"></div></div>
        <div class="gk-question">${q.q}</div>
        <div class="opt-grid two-col">
          ${q.options.map((opt, oi) => `<button class="btn btn-answer gk-opt" data-oi="${oi}"><span class="opt-letter">${"ABCD"[oi]}</span> ${opt}</button>`).join("")}
        </div>
        <div id="gk-fb" class="act-result"></div>
      `;

      const timerEl = container.querySelector("#gk-timer");
      const barEl = container.querySelector("#gk-bar");

      const handleAnswer = (oi, timedOut = false) => {
        if (locked) return;
        locked = true;
        stopTimer();
        const fb = container.querySelector("#gk-fb");
        const ok = !timedOut && oi === q.answer;
        review.push({ q: q.q, ans: q.options[q.answer], fact: q.fact, ok });

        container.querySelectorAll(".gk-opt").forEach((b) => {
          const boi = Number(b.dataset.oi);
          if (boi === q.answer) b.classList.add("correct");
          else if (boi === oi) b.classList.add("wrong");
        });

        if (ok) {
          correctCount += 1;
          const speedBonus = Math.round(timeLeft * 0.5);
          const gained = basePts + speedBonus;
          score += gained;
          EKids.Audio.correct();
          const un = EKids.State.recordAnswer(true, 0);
          if (callbacks.onCheer) callbacks.onCheer(true, un);
          fb.innerHTML = `<div class="soft-alert success"><strong>+${gained} pts!</strong> ${q.fact}</div>`;
        } else {
          EKids.Audio.wrong();
          EKids.State.recordAnswer(false);
          if (callbacks.onCheer) callbacks.onCheer(false, []);
          fb.innerHTML = `<div class="soft-alert warn">${timedOut ? "Time's up! ⏰ " : ""}${q.fact}</div>`;
        }
        setTimeout(() => { idx += 1; drawQ(); }, 1850);
      };

      container.querySelectorAll(".gk-opt").forEach((b) => {
        b.addEventListener("click", () => handleAnswer(Number(b.dataset.oi), false));
      });

      timer = setInterval(() => {
        timeLeft -= 1;
        timerEl.textContent = `⏳ ${timeLeft}s`;
        barEl.style.width = `${Math.max(0, (timeLeft / secsPerQ) * 100)}%`;
        if (timeLeft <= 5 && timeLeft > 0) {
          timerEl.classList.add("urgent");
          EKids.Audio.tick();
        }
        if (timeLeft <= 0) handleAnswer(-1, true);
      }, 1000);
    }

    activeCleanup = stopTimer;
    drawQ();
  }

  /* ------------------------------------------------------------
     3. ARCADE GAME A: MATH SPEED BLITZ (45s quick answers!)
     ------------------------------------------------------------ */
  function startSpeedBlitz(container, callbacks) {
    cleanup();
    let timeLeft = 40;
    let score = 0;
    let combo = 0;
    let timer = null;
    let running = true;
    const ops = ["add", "sub", "mul", "div"];

    function nextQ() {
      if (!running) return;
      const op = ops[rand(0, ops.length - 1)];
      const q = generateMathQuestion(op, "easy");
      container.querySelector("#blitz-q").textContent = q.text;
      const grid = container.querySelector("#blitz-opts");
      grid.innerHTML = q.options.map((o) => `<button class="btn btn-answer" data-val="${o}">${o}</button>`).join("");
      grid.querySelectorAll(".btn-answer").forEach((b) => {
        b.addEventListener("click", () => {
          if (!running) return;
          if (Number(b.dataset.val) === q.answer) {
            combo += 1;
            const addPts = 10 + (combo >= 3 ? 5 : 0);
            score += addPts;
            EKids.Audio.correct();
            EKids.State.recordAnswer(true, 0);
          } else {
            combo = 0;
            EKids.Audio.wrong();
            EKids.State.recordAnswer(false);
          }
          container.querySelector("#blitz-score").textContent = score;
          container.querySelector("#blitz-combo").textContent = combo >= 3 ? `🔥 x${combo}` : `${combo}`;
          nextQ();
        });
      });
    }

    container.innerHTML = `
      <div class="arena-top">
        <span class="pill">⚡ Speed Blitz</span>
        <span class="pill">Score: <strong id="blitz-score">0</strong></span>
        <span class="pill">Streak: <strong id="blitz-combo">0</strong></span>
        <span class="timer-pill" id="blitz-time">⏳ 40s</span>
      </div>
      <div class="question-big" id="blitz-q">Ready?</div>
      <div class="opt-grid" id="blitz-opts"></div>
      <div class="act-actions"><button class="btn btn-secondary btn-sm" id="blitz-exit">Stop Game</button></div>
    `;
    container.querySelector("#blitz-exit").addEventListener("click", () => {
      running = false; clearInterval(timer); callbacks.onBack && callbacks.onBack();
    });

    nextQ();
    timer = setInterval(() => {
      timeLeft -= 1;
      const tEl = container.querySelector("#blitz-time");
      if (tEl) {
        tEl.textContent = `⏳ ${timeLeft}s`;
        if (timeLeft <= 5 && timeLeft > 0) { tEl.classList.add("urgent"); EKids.Audio.tick(); }
      }
      if (timeLeft <= 0) {
        running = false;
        clearInterval(timer);
        const xp = Math.max(15, Math.round(score / 2));
        const un = EKids.State.finishGame("speedBlitz", score, xp, `Speed Blitz Score: ${score}`);
        if (callbacks.onFinish) callbacks.onFinish(un);
        container.innerHTML = `
          <div class="result-stage">
            <div class="result-stars">⚡🏆⚡</div>
            <h3>Time's Up! Blitz Score: ${score}</h3>
            <p>Best Ever: <strong>${EKids.State.get().highScores.speedBlitz}</strong> • Earned <strong>+${xp} XP</strong>!</p>
            <div class="act-actions">
              <button class="btn btn-primary" id="b-again">Play Again 🔁</button>
              <button class="btn btn-secondary" id="b-back">All Games</button>
            </div>
          </div>
        `;
        container.querySelector("#b-again").addEventListener("click", () => startSpeedBlitz(container, callbacks));
        container.querySelector("#b-back").addEventListener("click", () => callbacks.onBack && callbacks.onBack());
      }
    }, 1000);

    activeCleanup = () => { running = false; if (timer) clearInterval(timer); };
  }

  /* ------------------------------------------------------------
     4. ARCADE GAME B: MEMORY MATCH QUEST
     ------------------------------------------------------------ */
  function startMemoryMatch(container, callbacks) {
    cleanup();
    const deck = [];
    EKids.MEMORY_PAIRS.slice(0, 6).forEach((p) => {
      deck.push({ id: p.pairId, text: p.a });
      deck.push({ id: p.pairId, text: p.b });
    });
    const cards = shuffle(deck);
    let flipped = [];
    let matched = 0;
    let moves = 0;
    let lock = false;

    container.innerHTML = `
      <div class="arena-top">
        <span class="pill">🃏 Memory Match</span>
        <span class="pill">Moves: <strong id="mem-moves">0</strong></span>
        <span class="pill">Matched: <strong id="mem-matched">0</strong> / 6</span>
      </div>
      <div class="memory-grid">
        ${cards.map((c, idx) => `
          <button class="mem-card" data-idx="${idx}" data-pair="${c.id}">
            <span class="mem-front">★</span>
            <span class="mem-back">${c.text}</span>
          </button>
        `).join("")}
      </div>
      <div class="act-actions"><button class="btn btn-secondary btn-sm" id="mem-exit">Back to Arcade</button></div>
    `;
    container.querySelector("#mem-exit").addEventListener("click", () => callbacks.onBack && callbacks.onBack());

    container.querySelectorAll(".mem-card").forEach((card) => {
      card.addEventListener("click", () => {
        if (lock || card.classList.contains("flipped") || card.classList.contains("matched")) return;
        EKids.Audio.pop();
        card.classList.add("flipped");
        flipped.push(card);
        if (flipped.length === 2) {
          moves += 1;
          container.querySelector("#mem-moves").textContent = moves;
          const [c1, c2] = flipped;
          if (c1.dataset.pair === c2.dataset.pair) {
            c1.classList.add("matched");
            c2.classList.add("matched");
            matched += 1;
            container.querySelector("#mem-matched").textContent = matched;
            EKids.Audio.correct();
            flipped = [];
            if (matched === 6) {
              const xp = Math.max(20, 60 - moves * 2);
              const un = EKids.State.finishGame("memoryBestMoves", moves, xp, `Memory Match in ${moves} moves`);
              if (callbacks.onFinish) callbacks.onFinish(un);
              setTimeout(() => {
                container.innerHTML = `
                  <div class="result-stage">
                    <div class="result-stars">⭐⭐⭐</div>
                    <h3>You Matched All Pairs!</h3>
                    <p>Finished in <strong>${moves} moves</strong>! Best: <strong>${EKids.State.get().highScores.memoryBestMoves}</strong> • Earned <strong>+${xp} XP</strong>!</p>
                    <div class="act-actions">
                      <button class="btn btn-primary" id="m-again">Play Again 🔁</button>
                      <button class="btn btn-secondary" id="m-back">All Games</button>
                    </div>
                  </div>
                `;
                container.querySelector("#m-again").addEventListener("click", () => startMemoryMatch(container, callbacks));
                container.querySelector("#m-back").addEventListener("click", () => callbacks.onBack && callbacks.onBack());
              }, 450);
            }
          } else {
            lock = true;
            EKids.Audio.wrong();
            setTimeout(() => {
              c1.classList.remove("flipped");
              c2.classList.remove("flipped");
              flipped = [];
              lock = false;
            }, 680);
          }
        }
      });
    });
  }

  /* ------------------------------------------------------------
     5. ARCADE GAME C: WORD SCRAMBLE POP
     ------------------------------------------------------------ */
  function startWordScramble(container, callbacks) {
    cleanup();
    const list = shuffle(EKids.WORD_SCRAMBLE).slice(0, 5);
    let idx = 0;
    let score = 0;

    function scrambleWord(w) {
      let s = w;
      let tries = 0;
      while (s === w && tries < 10) {
        s = shuffle(w.split("")).join("");
        tries++;
      }
      return s;
    }

    function draw() {
      if (idx >= list.length) {
        const xp = score * 12 + 15;
        const un = EKids.State.finishGame("wordScramble", score, xp, `Word Scramble (${score}/${list.length})`);
        if (callbacks.onFinish) callbacks.onFinish(un);
        container.innerHTML = `
          <div class="result-stage">
            <div class="result-stars">${score >= 4 ? "⭐⭐⭐" : "⭐⭐"}</div>
            <h3>Word Scramble Complete!</h3>
            <p>Unscrambled <strong>${score}/${list.length}</strong> words • Earned <strong>+${xp} XP</strong>!</p>
            <div class="act-actions">
              <button class="btn btn-primary" id="w-again">Play Again 🔁</button>
              <button class="btn btn-secondary" id="w-back">All Games</button>
            </div>
          </div>
        `;
        container.querySelector("#w-again").addEventListener("click", () => startWordScramble(container, callbacks));
        container.querySelector("#w-back").addEventListener("click", () => callbacks.onBack && callbacks.onBack());
        return;
      }

      const item = list[idx];
      const scrambled = scrambleWord(item.word);
      container.innerHTML = `
        <div class="arena-top">
          <span class="pill">🔤 Word Scramble</span>
          <span class="pill">Word <strong>${idx + 1}/${list.length}</strong></span>
          <span class="pill">Solved: <strong>${score}</strong></span>
        </div>
        <div class="scrambled-tiles">
          ${scrambled.split("").map((ch) => `<span class="letter-tile">${ch}</span>`).join("")}
        </div>
        <div class="hint-strip">💡 Clue: ${item.hint}</div>
        <div class="scramble-form">
          <input id="scr-input" type="text" maxlength="16" placeholder="Type the word..." autocomplete="off"/>
          <button class="btn btn-primary" id="scr-check">Check ✨</button>
        </div>
        <div id="scr-fb" class="act-result"></div>
        <div class="act-actions"><button class="btn btn-secondary btn-sm" id="scr-skip">Skip Word</button><button class="btn btn-secondary btn-sm" id="scr-exit">Back to Arcade</button></div>
      `;
      const input = container.querySelector("#scr-input");
      const fb = container.querySelector("#scr-fb");
      input.focus();

      const submit = () => {
        const guess = input.value.trim().toUpperCase();
        if (!guess) return;
        if (guess === item.word) {
          score += 1;
          EKids.Audio.correct();
          EKids.State.recordAnswer(true, 0);
          fb.innerHTML = `<div class="soft-alert success">Spot on! It's <strong>${item.word}</strong>! 🎉</div>`;
          setTimeout(() => { idx += 1; draw(); }, 950);
        } else {
          EKids.Audio.wrong();
          fb.innerHTML = `<div class="soft-alert warn">Try again! Hint: starts with <strong>${item.word[0]}</strong>!</div>`;
        }
      };

      container.querySelector("#scr-check").addEventListener("click", submit);
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
      container.querySelector("#scr-skip").addEventListener("click", () => {
        fb.innerHTML = `<div class="soft-alert warn">It was <strong>${item.word}</strong>! Next one!</div>`;
        setTimeout(() => { idx += 1; draw(); }, 900);
      });
      container.querySelector("#scr-exit").addEventListener("click", () => callbacks.onBack && callbacks.onBack());
    }
    draw();
  }

  /* ------------------------------------------------------------
     6. ARCADE GAME D: PATTERN & LOGIC RUSH
     ------------------------------------------------------------ */
  function startPatternRush(container, callbacks) {
    cleanup();
    const patterns = [
      { seq: "2, 4, 6, 8, ?", opts: ["9", "10", "12", "11"], ans: "10", rule: "Add +2 each step!" },
      { seq: "⭐, 💖, ⭐, 💖, ?", opts: ["⭐", "🌈", "🎈", "🎵"], ans: "⭐", rule: "Alternating AB pattern!" },
      { seq: "5, 10, 15, 20, ?", opts: ["22", "24", "25", "30"], ans: "25", rule: "Count by 5s!" },
      { seq: "1, 3, 6, 10, ?", opts: ["12", "14", "15", "16"], ans: "15", rule: "Add +2, +3, +4, then +5!" },
      { seq: "10, 8, 6, 4, ?", opts: ["3", "2", "1", "0"], ans: "2", rule: "Subtract 2 each time!" },
      { seq: "🐱, 🐱, 🐰, 🐱, 🐱, ?", opts: ["🐱", "🐰", "🐶", "⭐"], ans: "🐰", rule: "Every 3rd buddy is a bunny!" }
    ];
    const list = shuffle(patterns).slice(0, 5);
    let idx = 0;
    let score = 0;

    function draw() {
      if (idx >= list.length) {
        const xp = score * 12 + 10;
        const un = EKids.State.finishGame("patternRush", score, xp, `Pattern Rush (${score}/${list.length})`);
        if (callbacks.onFinish) callbacks.onFinish(un);
        container.innerHTML = `
          <div class="result-stage">
            <div class="result-stars">${score >= 4 ? "⭐⭐⭐" : "⭐⭐"}</div>
            <h3>Pattern Master!</h3>
            <p>Solved <strong>${score}/${list.length}</strong> brain patterns • Earned <strong>+${xp} XP</strong>!</p>
            <div class="act-actions">
              <button class="btn btn-primary" id="p-again">Play Again 🔁</button>
              <button class="btn btn-secondary" id="p-back">All Games</button>
            </div>
          </div>
        `;
        container.querySelector("#p-again").addEventListener("click", () => startPatternRush(container, callbacks));
        container.querySelector("#p-back").addEventListener("click", () => callbacks.onBack && callbacks.onBack());
        return;
      }

      const p = list[idx];
      container.innerHTML = `
        <div class="arena-top">
          <span class="pill">🧩 Pattern Rush</span>
          <span class="pill">Puzzle <strong>${idx + 1}/${list.length}</strong></span>
          <span class="pill">Score: <strong>${score}</strong></span>
        </div>
        <div class="question-big pattern-seq">${p.seq}</div>
        <div class="opt-grid">
          ${p.opts.map((o) => `<button class="btn btn-answer" data-val="${o}">${o}</button>`).join("")}
        </div>
        <div id="pat-fb" class="act-result"></div>
        <div class="act-actions"><button class="btn btn-secondary btn-sm" id="pat-exit">Back to Arcade</button></div>
      `;
      container.querySelector("#pat-exit").addEventListener("click", () => callbacks.onBack && callbacks.onBack());
      let locked = false;
      container.querySelectorAll(".btn-answer").forEach((b) => {
        b.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          const fb = container.querySelector("#pat-fb");
          if (b.dataset.val === p.ans) {
            score += 1;
            b.classList.add("correct");
            EKids.Audio.correct();
            EKids.State.recordAnswer(true, 0);
            fb.innerHTML = `<div class="soft-alert success">Brilliant! ${p.rule}</div>`;
          } else {
            b.classList.add("wrong");
            EKids.Audio.wrong();
            fb.innerHTML = `<div class="soft-alert warn">Answer: <strong>${p.ans}</strong> — ${p.rule}</div>`;
          }
          setTimeout(() => { idx += 1; draw(); }, 1150);
        });
      });
    }
    draw();
  }

  return {
    cleanup,
    startMathRound,
    startGKQuiz,
    startSpeedBlitz,
    startMemoryMatch,
    startWordScramble,
    startPatternRush
  };
})();
