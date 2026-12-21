$(function () {
  // State
  let quizDeck = [];
  let quizIndex = 0;
  let score = 0;
  let answered = false;

  let flashIndex = 0;
  let flashRevealed = false;

  // Helpers
  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
  const safe = (value) => $("<div>").text(value ?? "").html();

  function getWords() {
    return Array.isArray(window.koreanWords) ? window.koreanWords : [];
  }

  // Word List & Library Rendering
  function wordRow(word) {
    return `
      <article class="word-row">
        <div class="word-main">
          <span class="word-ko">${safe(word.korean)}</span>
          <span class="word-mm">${safe(word.burmese)}</span>
        </div>
        <span class="word-cat">${safe(word.category || "Word")}</span>
      </article>
    `;
  }

  function renderWords() {
    const words = getWords();
    $("#totalWords").text(words.length);
    $("#nounCount").text(words.length);

    $("#homeWords").html(
      words.slice(0, 4).map(wordRow).join("") ||
        '<div class="empty-state">words.js ထဲမှာ စကားလုံးထည့်ပါ။</div>'
    );

    renderLibrary($("#searchInput").val() || "");
  }

  function renderLibrary(query) {
    const words = getWords();
    const q = query.toLowerCase().trim();
    const list = words.filter((w) =>
      `${w.korean} ${w.burmese} ${w.category || ""}`.toLowerCase().includes(q)
    );

    $("#wordCountLabel").text(`${list.length} words`);
    $("#allWords").html(
      list.map(wordRow).join("") || '<div class="empty-state">ရှာမတွေ့ပါ။</div>'
    );
  }

  // Navigation Tabs
  function showTab(tab) {
    $(".panel").removeClass("active");
    $(`#panel-${tab}`).addClass("active");

    $(".nav-item").removeClass("selected");
    $(`.nav-item[data-tab="${tab}"]`).addClass("selected");

    if (tab === "quiz" && !quizDeck.length) startQuiz();
    if (tab === "flash") renderFlash();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  $("[data-tab]").on("click", function () {
    showTab($(this).data("tab"));
  });

  // Quiz Logic
  function startQuiz() {
    quizDeck = shuffle(getWords());
    quizIndex = 0;
    score = 0;
    renderQuestion();
  }

  function renderQuestion() {
    answered = false;

    if (!quizDeck.length) {
      $("#questionWord").text("စာလုံးမရှိသေးပါ");
      $("#answerList").html('<div class="empty-state">js/words.js ထဲမှာ စကားလုံးထည့်ပါ။</div>');
      $("#nextQuestion").prop("disabled", true).text("နောက်မေးခွန်း →");
      return;
    }

    if (quizIndex >= quizDeck.length) {
      $("#quizProgress").text("COMPLETED");
      $("#quizScore").text(`SCORE ${score} / ${quizDeck.length}`);
      $("#questionWord").text("잘했어요!");
      $("#answerList").html(
        `<div class="empty-state">ရလဒ် — ${quizDeck.length} ခုမှာ ${score} ခု မှန်ပါတယ်။</div>`
      );
      $("#quizFeedback").text("လေ့ကျင့်မှု ပြီးဆုံးပါပြီ။");
      $("#nextQuestion").prop("disabled", false).text("Quiz ပြန်စရန်");
      return;
    }

    const current = quizDeck[quizIndex];
    const wrong = shuffle(quizDeck.filter((w) => w.id !== current.id)).slice(
      0,
      Math.min(3, quizDeck.length - 1)
    );
    const options = shuffle([current, ...wrong]);

    $("#quizProgress").text(`QUESTION ${quizIndex + 1} / ${quizDeck.length}`);
    $("#quizScore").text(`SCORE ${score}`);
    $("#quizProgressBar").css("width", `${(quizIndex / quizDeck.length) * 100}%`);
    $("#questionWord").text(current.korean);
    $("#quizFeedback").text("");

    $("#answerList").html(
      options
        .map(
          (w, i) =>
            `<button type="button" class="answer-option" data-id="${w.id}">${i + 1}. ${safe(w.burmese)}</button>`
        )
        .join("")
    );

    $("#nextQuestion").prop("disabled", true).text("နောက်မေးခွန်း →");
  }

  $("#answerList").on("click", ".answer-option", function () {
    if (answered) return;
    answered = true;

    const current = quizDeck[quizIndex];
    const selected = Number($(this).data("id"));

    if (selected === current.id) {
      score++;
      $(this).addClass("correct");
      $("#quizFeedback").text("မှန်ပါတယ်! 잘했어요.");
    } else {
      $(this).addClass("wrong");
      $(`.answer-option[data-id="${current.id}"]`).addClass("correct");
      $("#quizFeedback").html(`အဖြေမှန်က <strong>${safe(current.burmese)}</strong> ပါ။`);
    }

    $("#quizScore").text(`SCORE ${score}`);
    $("#answerList .answer-option").prop("disabled", true);
    $("#nextQuestion").prop("disabled", false);
  });

  $("#nextQuestion").on("click", function () {
    if (quizIndex >= quizDeck.length) {
      startQuiz();
      return;
    }
    quizIndex++;
    renderQuestion();
  });

  $("#restartQuiz").on("click", startQuiz);

  // Flashcard Logic
  function renderFlash() {
    const words = getWords();
    if (!words.length) return;

    const index = ((flashIndex % words.length) + words.length) % words.length;
    const word = words[index];

    $("#flashIndex").text(
      `${String(index + 1).padStart(2, "0")} / ${String(words.length).padStart(2, "0")}`
    );
    $("#flashFront").text(flashRevealed ? word.burmese : word.korean);
    $("#flashTag").text(flashRevealed ? "MYANMAR MEANING" : "KOREAN WORD");
    $("#flashHint").text(
      flashRevealed
        ? word.example || "နောက်တစ်ခါလှန်ရန် နှိပ်ပါ ↻"
        : "အဓိပ္ပာယ်ကြည့်ရန် နှိပ်ပါ ↻"
    );
    $("#flashcard").css(
      "background",
      flashRevealed
        ? "linear-gradient(145deg,#30443b,#24372f)"
        : "linear-gradient(145deg,#293e34,#1d2e28)"
    );
  }

  $("#flashcard").on("click", function () {
    flashRevealed = !flashRevealed;
    renderFlash();
  });

  $("#flashNext").on("click", function () {
    const words = getWords();
    if (!words.length) return;
    flashIndex = (flashIndex + 1) % words.length;
    flashRevealed = false;
    renderFlash();
  });

  $("#flashPrev").on("click", function () {
    const words = getWords();
    if (!words.length) return;
    flashIndex = (flashIndex - 1 + words.length) % words.length;
    flashRevealed = false;
    renderFlash();
  });

  // Search
  $("#searchInput").on("input", function () {
    renderLibrary($(this).val());
  });

  // Init
  renderWords();
  startQuiz();
});