const screens = {
  title: document.getElementById("title-screen"),
  hero: document.getElementById("hero-screen"),
  story: document.getElementById("story-screen"),
  room: document.getElementById("room-screen"),
  boss: document.getElementById("boss-screen"),
  result: document.getElementById("result-screen")
};

const rooms = [
  {
    title: "たし算とひき算の間",
    label: "第1の部屋",
    monsters: ["1", "2", "3"],
    questions: [
      {
        question: "18 + 7 = ?",
        choices: ["24", "25", "26", "27"],
        answer: "25",
        category: "たし算",
        levelLabel: "算数の基礎",
        hint: "18にまず2を足すと20。残りの5を足すホー。",
        explanation: "18 + 7は、18 + 2 + 5と分けると25になるよ。",
        mistakeType: "くり上がりで迷いやすい",
        praise: "十のまとまりを作ろうとしたのは、とてもいいホー！"
      },
      {
        question: "43 - 16 = ?",
        choices: ["27", "29", "31", "33"],
        answer: "27",
        category: "ひき算",
        levelLabel: "算数の基礎",
        hint: "43から10を引いて33。そこから6を引くホー。",
        explanation: "43 - 16は、43 - 10 = 33、33 - 6 = 27だよ。",
        mistakeType: "二けたのひき算で迷いやすい",
        praise: "大きい数から順に見ようとしたのがいいホー！"
      },
      {
        question: "6 × 4 = ?",
        choices: ["20", "22", "24", "26"],
        answer: "24",
        category: "かけ算",
        levelLabel: "算数の基礎",
        hint: "6が4つ分あると考えるホー。",
        explanation: "6 + 6 + 6 + 6 = 24。だから6×4は24だよ。",
        mistakeType: "九九の確認が必要",
        praise: "かけ算をまとまりで見られているホー！"
      }
    ]
  },
  {
    title: "順番を見ぬく間",
    label: "第2の部屋",
    monsters: ["1", "2", "3"],
    questions: [
      {
        question: "36 ÷ 6 = ?",
        choices: ["5", "6", "7", "8"],
        answer: "6",
        category: "わり算",
        levelLabel: "算数の基礎",
        hint: "6を何回足すと36になるか考えるホー。",
        explanation: "6×6=36だから、36÷6=6だよ。",
        mistakeType: "かけ算とのつながりで迷いやすい",
        praise: "わり算をかけ算に戻して考えようとしたのがいいホー！"
      },
      {
        question: "12 + 8 × 2 = ?",
        choices: ["28", "40", "32", "20"],
        answer: "28",
        category: "計算順序",
        levelLabel: "算数検定6〜5級相当の目安",
        hint: "かけ算を先に計算するホー。",
        explanation: "8×2を先に計算して16。そこに12を足すから28だよ。",
        mistakeType: "たし算を先にしてしまう",
        praise: "かけ算に注目できたのはすごいホー！"
      },
      {
        question: "りんごが3こずつ入った袋が4袋あります。全部で何こ？",
        choices: ["7こ", "10こ", "12こ", "14こ"],
        answer: "12こ",
        category: "文章題",
        levelLabel: "算数の基礎",
        hint: "3こが4つ分、と見るホー。",
        explanation: "3こずつの袋が4袋なので、3×4=12こだよ。",
        mistakeType: "問題文の数量関係で迷いやすい",
        praise: "袋の数に気づけているのは大切な一歩だホー！"
      }
    ]
  },
  {
    title: "ひらめきの間",
    label: "第3の部屋",
    monsters: ["1", "2", "3"],
    questions: [
      {
        question: "1/2 + 1/4 = ?",
        choices: ["2/6", "3/4", "1/6", "2/4"],
        answer: "3/4",
        category: "分数",
        levelLabel: "算数検定5級相当の目安",
        hint: "1/2を2/4にして、分母をそろえるホー。",
        explanation: "1/2は2/4。2/4 + 1/4 = 3/4だよ。",
        mistakeType: "分母をそろえるところで迷いやすい",
        praise: "分数を同じ形にしようとしたのが、とてもいいホー！"
      },
      {
        question: "三角形の内角の和は何度？",
        choices: ["90度", "120度", "180度", "360度"],
        answer: "180度",
        category: "図形",
        levelLabel: "図形の基礎",
        hint: "三角形の3つの角を合わせた数を思い出すホー。",
        explanation: "三角形の内角の和はいつも180度だよ。",
        mistakeType: "角度の基本で迷いやすい",
        praise: "図形の性質を思い出そうとしたのがいいホー！"
      },
      {
        question: "(9 + 3) ÷ 4 = ?",
        choices: ["2", "3", "4", "6"],
        answer: "3",
        category: "計算順序",
        levelLabel: "算数検定6〜5級相当の目安",
        hint: "カッコの中を先に計算するホー。",
        explanation: "9+3=12。12÷4=3だから答えは3だよ。",
        mistakeType: "カッコの計算順序で迷いやすい",
        praise: "カッコに目を向けられたのは、すばらしいホー！"
      }
    ]
  }
];

const state = {
  hero: "",
  partner: "",
  roomIndex: 0,
  questionIndex: 0,
  correctCount: 0,
  totalAttempts: 0,
  categoryStats: {}
};

const roomLabel = document.getElementById("room-label");
const roomTitle = document.getElementById("room-title");
const progressPill = document.getElementById("progress-pill");
const monsterRow = document.getElementById("monster-row");
const roomStage = document.getElementById("room-stage");
const orbButton = document.getElementById("orb-button");
const questionPanel = document.getElementById("question-panel");
const categoryLabel = document.getElementById("category-label");
const levelLabel = document.getElementById("level-label");
const questionText = document.getElementById("question-text");
const choices = document.getElementById("choices");
const guideText = document.getElementById("guide-text");
const nextButton = document.getElementById("next-button");
const storyText = document.getElementById("story-text");
const resultSummary = document.getElementById("result-summary");
const resultAdvice = document.getElementById("result-advice");

document.addEventListener("click", (event) => {
  const action = event.target.dataset.action;
  if (!action) return;

  if (action === "start") showScreen("hero");
  if (action === "enter-room") startRoom();
  if (action === "show-result") showResult();
  if (action === "restart") restartGame();
});

nextButton.addEventListener("click", advanceAfterCorrect);

document.querySelectorAll("[data-hero]").forEach((button) => {
  button.addEventListener("click", () => {
    state.hero = button.dataset.hero;
    state.partner = button.dataset.partner;
    storyText.textContent = `${state.hero}は${state.partner}と数丸といっしょに、億（はかる）が待つ数の迷宮へ進みます。怖い場所ではありません。ここは、わかる楽しさを集める不思議な屋敷です。`;
    showScreen("story");
  });
});

orbButton.addEventListener("click", () => {
  roomStage.classList.add("spark", "open");
  guideText.textContent = "宝珠がきらきら光ったホー！扉が開いて、ひらめきの鍵に一歩近づいたよ。";
  orbButton.classList.add("hidden");
  questionPanel.classList.add("hidden");

  window.setTimeout(() => {
    roomStage.classList.remove("spark");
    state.roomIndex += 1;
    state.questionIndex = 0;
    if (state.roomIndex >= rooms.length) {
      showScreen("boss");
    } else {
      startRoom();
    }
  }, 1200);
});

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("screen-active"));
  screens[name].classList.add("screen-active");
}

function startRoom() {
  showScreen("room");
  roomStage.classList.remove("open", "spark");
  questionPanel.classList.remove("hidden");
  orbButton.classList.add("hidden");
  renderRoom();
  renderQuestion();
}

function renderRoom() {
  const room = rooms[state.roomIndex];
  roomLabel.textContent = room.label;
  roomTitle.textContent = room.title;
  monsterRow.innerHTML = "";

  room.monsters.forEach((number, index) => {
    const monster = document.createElement("div");
    monster.className = "monster";
    if (index < state.questionIndex) monster.classList.add("monster-cleared");
    if (index === state.questionIndex) monster.classList.add("monster-active");
    monster.innerHTML = `<span>${number}</span><small>妖怪</small>`;
    monsterRow.appendChild(monster);
  });

  progressPill.textContent = `${state.questionIndex} / ${room.questions.length}`;
}

function renderQuestion() {
  const question = getCurrentQuestion();
  if (!question) {
    showOrb();
    return;
  }

  categoryLabel.textContent = question.category;
  levelLabel.textContent = question.levelLabel;
  questionText.textContent = question.question;
  choices.innerHTML = "";
  nextButton.classList.add("hidden");
  guideText.textContent = "まずは落ち着いて見てみよう。数丸はそばにいるホー。";

  question.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => answerQuestion(choice, button));
    choices.appendChild(button);
  });
}

function getCurrentQuestion() {
  return rooms[state.roomIndex].questions[state.questionIndex];
}

function ensureCategory(category) {
  if (!state.categoryStats[category]) {
    state.categoryStats[category] = {
      attempts: 0,
      correct: 0,
      wrong: 0
    };
  }
  return state.categoryStats[category];
}

function answerQuestion(choice, button) {
  const question = getCurrentQuestion();
  const stats = ensureCategory(question.category);
  state.totalAttempts += 1;
  stats.attempts += 1;

  if (choice === question.answer) {
    state.correctCount += 1;
    stats.correct += 1;
    button.classList.add("choice-correct");
    setChoicesDisabled(true);
    guideText.textContent = buildCorrectMessage(question);
    nextButton.textContent = isLastQuestionInRoom() ? "宝珠を出す" : "次へ進む";
    nextButton.classList.remove("hidden");
  } else {
    stats.wrong += 1;
    button.classList.add("choice-wrong");
    guideText.textContent = buildWrongMessage(question);
  }
}

function setChoicesDisabled(disabled) {
  document.querySelectorAll(".choice-button").forEach((button) => {
    button.disabled = disabled;
  });
}

function buildCorrectMessage(question) {
  const streak = state.correctCount > 0 && state.correctCount % 3 === 0
    ? ` ${state.correctCount}問正解まで来たホー。ひらめきが光っているよ！`
    : "";
  return `そうだホー！大正解だホー！ ${question.explanation} ${question.praise} ちゃんと答えの理由まで見えてきているよ。数学のひらめきが育っているホー！${streak}`;
}

function buildWrongMessage(question) {
  return `惜しいホー！ ${question.praise} 今回は「${question.mistakeType}」ところで少し迷ったみたいだね。${question.hint} ${question.explanation} 大丈夫、何度でも挑戦していいホー。`;
}

function showOrb() {
  progressPill.textContent = "3 / 3";
  questionPanel.classList.add("hidden");
  nextButton.classList.add("hidden");
  orbButton.classList.remove("hidden");
  guideText.textContent = "部屋の問題を全部ひらめいたホー！中央の宝珠をタップして、扉を開こう。";
}

function isLastQuestionInRoom() {
  const room = rooms[state.roomIndex];
  return state.questionIndex === room.questions.length - 1;
}

function advanceAfterCorrect() {
  nextButton.classList.add("hidden");
  state.questionIndex += 1;
  renderRoom();
  renderQuestion();
}

function showResult() {
  const levelMessage = getLevelMessage(state.correctCount);
  const categoryEntries = Object.entries(state.categoryStats);
  const mostTried = categoryEntries
    .sort((a, b) => b[1].wrong - a[1].wrong || b[1].attempts - a[1].attempts)[0];

  resultSummary.innerHTML = `
    <p><strong>正答数:</strong> ${state.correctCount} / 9</p>
    <p><strong>挑戦回数:</strong> ${state.totalAttempts}回</p>
    <p><strong>ゲーム内目安:</strong> ${levelMessage.title}</p>
  `;

  const growth = mostTried
    ? `特に「${mostTried[0]}」でたくさん考えていたね。迷ったところがあるのは、次のひらめきの入口だホー。`
    : "どの問題にも落ち着いて向き合えていたホー。";

  const persistence = state.totalAttempts > 9
    ? "何度も挑戦して最後まで考え抜いたのが、とてもすばらしいホー。数学の力は、わかるまで考え続けることで育つんだホー。"
    : "一問ずつ落ち着いて進められていたホー。その調子で、次の数の扉も開けていこう。";

  resultAdvice.innerHTML = `
    <p>${levelMessage.body}</p>
    <p>${growth}</p>
    <p>${persistence}</p>
    <p>億（はかる）も、数学で遊んでくれてありがとうって笑っているよ。</p>
  `;

  showScreen("result");
}

function getLevelMessage(score) {
  if (score <= 2) {
    return {
      title: "算数のたまごレベル",
      body: "ここから始めれば大丈夫だホー。まずは数に慣れるところから、一緒に進もう。"
    };
  }
  if (score <= 4) {
    return {
      title: "算数検定11〜10級相当の目安",
      body: "数の基本が少しずつ見えてきているホー。たし算・ひき算を練習すれば、もっと自信がつくよ。"
    };
  }
  if (score <= 6) {
    return {
      title: "算数検定9〜8級相当の目安",
      body: "よくがんばったホー！計算の力が育ってきているよ。次は文章題にも挑戦してみよう。"
    };
  }
  if (score === 7) {
    return {
      title: "算数検定7〜6級相当の目安",
      body: "かなり良いひらめきだホー！算数の土台がしっかりしてきているよ。"
    };
  }
  if (score === 8) {
    return {
      title: "数学検定5級相当に挑戦できる目安",
      body: "すごいホー！中学数学への入口に立てているよ。落ち着いて式を見れば、さらに上を目指せるホー。"
    };
  }
  return {
    title: "数学検定4〜3級相当に挑戦できる目安",
    body: "見事だホー！数式妖怪たちもびっくりの力だよ。あなたなら、資格取得も十分に狙えるでしょう。"
  };
}

function restartGame() {
  state.hero = "";
  state.partner = "";
  state.roomIndex = 0;
  state.questionIndex = 0;
  state.correctCount = 0;
  state.totalAttempts = 0;
  state.categoryStats = {};
  showScreen("title");
}
