/* ============================================================
   E-Kids Learning — Player State, Persistence & Achievements
   Stores everything cleanly in localStorage so progress stays!
   ============================================================ */

window.EKids = window.EKids || {};

EKids.State = (function () {
  const STORAGE_KEY = "ekids_learning_save_v1";

  function defaultState() {
    return {
      student: null,          // { id, name, classNum, track, createdAt }
      characterId: null,      // "rina" | "lia" | "rosie" | "hana" | "kai" | "tae"
      xp: 0,
      stars: 0,
      streak: 0,
      bestStreak: 0,
      quizzesAttempted: 0,
      totalCorrect: 0,
      totalWrong: 0,
      mathOpsPlayed: [],      // ["add", "sub", "mul", "div"]
      mathSolved: 0,
      completedProblems: [],  // [1..10]
      gamesPlayed: 0,
      highScores: {
        speedBlitz: 0,
        memoryBestMoves: 0,
        wordScramble: 0,
        patternRush: 0
      },
      skillsLearned: [],      // string[]
      badges: [],             // string[]
      savedGoal: "",
      selectedInterests: [],
      plannerDone: [],
      log: []                 // [{ text, xp, time }]
    };
  }

  let data = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        highScores: Object.assign(defaultState().highScores, parsed.highScores || {})
      });
    } catch (e) {
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) { /* storage disabled fallback */ }
  }

  function generateStudentId(name, classNum) {
    const clean = (name || "KID").replace(/[^a-zA-Z]/g, "").toUpperCase().slice(0, 2).padEnd(2, "K");
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `EKD-${classNum}${clean}-${rand}`;
  }

  function addLog(text, xp = 0) {
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    data.log.unshift({ text, xp, time });
    if (data.log.length > 18) data.log.length = 18;
  }

  function getLevel() {
    // 100 XP per level for snappy, joyful kid progression
    return Math.floor(data.xp / 100) + 1;
  }

  function getLevelProgress() {
    return data.xp % 100;
  }

  function getOverallProgress() {
    // Weighted completion score out of 100%
    let score = 0;
    if (data.student) score += 10;
    if (data.characterId) score += 10;
    score += Math.min(4, data.mathOpsPlayed.length) * 5;          // up to 20%
    score += Math.min(10, data.completedProblems.length) * 4;     // up to 40%
    if (data.quizzesAttempted > 0) score += 10;                   // 10%
    if (data.gamesPlayed > 0) score += 10;                        // 10%
    return Math.min(100, Math.round(score));
  }

  function checkBadges() {
    const newlyUnlocked = [];
    const unlock = (id) => {
      if (!data.badges.includes(id)) {
        data.badges.push(id);
        const badgeObj = EKids.BADGES.find((b) => b.id === id);
        if (badgeObj) {
          newlyUnlocked.push(badgeObj);
          addLog(`Unlocked Trophy: ${badgeObj.name}!`, 15);
          data.xp += 15;
          data.stars += 1;
        }
      }
    };

    if (data.student) unlock("id_created");
    if (data.characterId) unlock("char_picked");
    if (data.mathSolved >= 1) unlock("math_first");
    if (["add", "sub", "mul", "div"].every((op) => data.mathOpsPlayed.includes(op))) unlock("math_all4");
    if (data.completedProblems.length >= 1) unlock("quest_first");
    if (data.completedProblems.length >= 5) unlock("quest_5");
    if (data.completedProblems.length >= 10) unlock("quest_10");
    if (data.quizzesAttempted >= 1) unlock("gk_star");
    if (data.gamesPlayed >= 1) unlock("game_fan");
    if (data.bestStreak >= 5) unlock("streak_5");
    if (data.xp >= 300) unlock("xp_300");

    if (newlyUnlocked.length > 0) save();
    return newlyUnlocked;
  }

  return {
    get() { return data; },
    save,
    reset() {
      data = defaultState();
      save();
    },
    getCharacter() {
      return EKids.CHARACTERS.find((c) => c.id === data.characterId) || EKids.CHARACTERS[0];
    },
    createStudent(name, classNum, track) {
      const id = generateStudentId(name, classNum);
      data.student = {
        id,
        name: name.trim(),
        classNum: String(classNum),
        track: track || EKids.TRACKS[0],
        createdAt: new Date().toISOString()
      };
      addLog(`Created Player ID ${id}`, 20);
      data.xp += 20;
      data.stars += 1;
      const unlocked = checkBadges();
      save();
      return { student: data.student, unlocked };
    },
    selectCharacter(charId) {
      data.characterId = charId;
      const c = this.getCharacter();
      addLog(`Teamed up with ${c.name} (${c.squadLabel})!`, 20);
      data.xp += 20;
      const unlocked = checkBadges();
      save();
      return unlocked;
    },
    recordAnswer(isCorrect, xpGain = 10, label = null) {
      if (isCorrect) {
        data.totalCorrect += 1;
        data.streak += 1;
        if (data.streak > data.bestStreak) data.bestStreak = data.streak;
        data.xp += xpGain;
        if (data.streak % 3 === 0) data.stars += 1;
        if (label) addLog(label, xpGain);
      } else {
        data.totalWrong += 1;
        data.streak = 0;
      }
      const unlocked = checkBadges();
      save();
      return unlocked;
    },
    recordMathOp(op, correctCount, xpGain) {
      if (!data.mathOpsPlayed.includes(op)) data.mathOpsPlayed.push(op);
      data.mathSolved += correctCount;
      data.xp += xpGain;
      if (correctCount > 0) data.stars += 1;
      const names = { add: "Addition", sub: "Subtraction", mul: "Multiplication", div: "Division" };
      addLog(`Completed ${names[op] || op} round (${correctCount} right)`, xpGain);
      const unlocked = checkBadges();
      save();
      return unlocked;
    },
    completeProblem(problemId, skillBadge, xpGain = 35) {
      const already = data.completedProblems.includes(problemId);
      if (!already) {
        data.completedProblems.push(problemId);
        data.xp += xpGain;
        data.stars += 1;
        if (skillBadge && !data.skillsLearned.includes(skillBadge)) {
          data.skillsLearned.push(skillBadge);
        }
        const p = EKids.PROBLEMS.find((x) => x.id === problemId);
        addLog(`Quest #${problemId}: ${p ? p.shortTitle : "Done"}`, xpGain);
      }
      const unlocked = checkBadges();
      save();
      return { already, unlocked };
    },
    finishQuiz(scoreXp, correct, total) {
      data.quizzesAttempted += 1;
      data.xp += scoreXp;
      if (correct >= Math.ceil(total * 0.6)) data.stars += 2;
      addLog(`GK Quiz Finished (${correct}/${total})`, scoreXp);
      if (!data.skillsLearned.includes("General Knowledge")) {
        data.skillsLearned.push("General Knowledge");
      }
      const unlocked = checkBadges();
      save();
      return unlocked;
    },
    finishGame(gameKey, score, xpGain, label) {
      data.gamesPlayed += 1;
      data.xp += xpGain;
      data.stars += 1;
      if (gameKey === "memoryBestMoves") {
        if (data.highScores.memoryBestMoves === 0 || score < data.highScores.memoryBestMoves) {
          data.highScores.memoryBestMoves = score;
        }
      } else if (score > (data.highScores[gameKey] || 0)) {
        data.highScores[gameKey] = score;
      }
      addLog(label, xpGain);
      if (!data.skillsLearned.includes("Brain Agility")) {
        data.skillsLearned.push("Brain Agility");
      }
      const unlocked = checkBadges();
      save();
      return unlocked;
    },
    addSkill(skill) {
      if (skill && !data.skillsLearned.includes(skill)) {
        data.skillsLearned.push(skill);
        save();
      }
    },
    getLevel,
    getLevelProgress,
    getOverallProgress
  };
})();
