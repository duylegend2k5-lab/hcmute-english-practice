const examDuration = 35 * 60 * 1000;
const examSections = [
  { name: "Grammar", instruction: "Chọn đáp án hoàn thành câu đúng ngữ pháp." },
  { name: "Vocabulary", instruction: "Chọn từ hoặc cụm từ phù hợp nhất với ngữ cảnh." },
  { name: "Reading", instruction: "Đọc đoạn văn và chọn đáp án đúng nhất." },
  { name: "Writing", instruction: "Chọn câu diễn đạt lại đúng nghĩa của câu gốc." },
];
const sampleSections = [
  ...examSections.slice(0, 2),
  { name: "Reading 1", detail: "Điền từ từ ngân hàng", kind: "bank", instruction: "Đọc đoạn văn rồi chọn hoặc kéo thả một từ vào chỗ trống đang được tô sáng." },
  { name: "Reading 2", detail: "Đúng hoặc sai", instruction: "Đọc đoạn văn và chọn True hoặc False." },
  { name: "Writing 1", detail: "Tự điền một từ", kind: "word", instruction: "Nhập đúng một từ tiếng Anh vào chỗ trống." },
  { name: "Writing 2", detail: "Sắp xếp thành câu", kind: "order", instruction: "Chọn từng mảnh theo thứ tự để tạo thành câu. Bấm vào mảnh đã chọn để lấy mảnh đó ra." },
];

function sectionsFor(set) {
  return set.format === "cfl" ? sampleSections : examSections;
}

function choicesFor(set, section, question) {
  const entry = set.sections[section][question];
  return entry.options ?? entry.tokens ?? set.passages?.[section]?.words ?? [];
}

function passageFor(set, section) {
  return set.passages?.[section] ?? (section === 2 ? set.passage : undefined);
}

function normalizeAnswer(answer) {
  return answer.normalize("NFC").toLowerCase().trim().replace(/’/g, "'")
    .replace(/\s+/g, " ").replace(/\s+([,.!?])/g, "$1").replace(/[.!?]$/, "");
}

function acceptedAnswers(set, section, question) {
  const { options, tokens, answers, answer } = set.sections[section][question];
  if (tokens) return [tokens.join(" "), ...(answers ?? [])];
  return answers ?? [answer ?? options[0]];
}

function givenAnswer(set, section, question, answer) {
  if (answer === null) return "";
  if (typeof answer === "string") return answer;
  const choices = choicesFor(set, section, question);
  return Array.isArray(answer) ? answer.map((index) => choices[index]).join(" ") : choices[answer];
}

function isCorrect(attempt, index) {
  const set = practiceSets[attempt.setIndex];
  const { section, question } = attempt.order[index];
  const choice = attempt.answers[index];
  if (set.sections[section][question].options) return choice === 0;
  const answer = givenAnswer(set, section, question, choice);
  return Boolean(answer) && acceptedAnswers(set, section, question)
    .some((correct) => normalizeAnswer(correct) === normalizeAnswer(answer));
}

function shuffled(values) {
  const copy = [...values];
  for (let index = copy.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

function makeAttempt(setIndex, now = Date.now()) {
  const set = practiceSets[setIndex];
  const order = set.sections.flatMap((questions, section) => {
    const indexes = questions.map((_, index) => index);
    const inPassage = passageFor(set, section);
    const bankOrder = inPassage?.words ? shuffled(inPassage.words.map((_, index) => index)) : undefined;
    return (inPassage && set.format === "cfl" ? indexes : shuffled(indexes)).map((question) => {
      const choices = choicesFor(set, section, question);
      const options = choices.map((_, index) => index);
      if (set.format === "cfl" && section === 3) {
        options.sort((left, right) => choices[right].localeCompare(choices[left]));
        return { section, question, options };
      }
      return { section, question, options: bankOrder ?? shuffled(options) };
    });
  });
  return {
    setIndex, order, deadline: now + examDuration, current: 0,
    answers: order.map(() => null), flags: order.map(() => false),
  };
}

function grade(attempt) {
  const sections = sectionsFor(practiceSets[attempt.setIndex]).map(() => ({ correct: 0, total: 0 }));
  let answered = 0;
  let correct = 0;
  attempt.order.forEach(({ section }, index) => {
    sections[section].total++;
    if (attempt.answers[index] !== null) answered++;
    if (isCorrect(attempt, index)) {
      correct++;
      sections[section].correct++;
    }
  });
  return { answered, correct, score: correct * 10 / attempt.order.length, sections };
}

function validAnswer(kind, answer, choices) {
  if (answer === null) return true;
  if (kind === "word") return typeof answer === "string" && answer.length > 0 && answer.length <= 80;
  if (kind === "order") {
    return Array.isArray(answer) && answer.length > 0 && new Set(answer).size === answer.length
      && answer.every((index) => choices.includes(index));
  }
  return choices.includes(answer);
}

function validAttempt(attempt) {
  const set = Number.isInteger(attempt?.setIndex) && practiceSets[attempt.setIndex];
  if (!set || !Number.isFinite(attempt.deadline)) return false;
  const total = set.sections.reduce((sum, questions) => sum + questions.length, 0);
  if (![attempt.order, attempt.answers, attempt.flags].every(
    (array) => Array.isArray(array) && array.length === total,
  ) || !Number.isInteger(attempt.current) || attempt.current < 0 || attempt.current >= total) {
    return false;
  }
  return attempt.order.every((entry, index) => {
    const question = set.sections[entry?.section]?.[entry.question];
    if (!question || !Array.isArray(entry.options)) return false;
    const { kind } = sectionsFor(set)[entry.section];
    const count = choicesFor(set, entry.section, entry.question).length;
    return entry.options.length === count
      && new Set(entry.options).size === entry.options.length
      && entry.options.every((option) => Number.isInteger(option) && option >= 0 && option < count)
      && validAnswer(kind, attempt.answers[index], entry.options)
      && typeof attempt.flags[index] === "boolean";
  }) && new Set(attempt.order.map(({ section, question }) => `${section}:${question}`)).size === total;
}

function mountExam() {
  const byId = (id) => document.getElementById(id);
  const storageKey = "hcmute-english-practice-v1";
  const formatScore = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]
  ));
  const setPicker = byId("set-picker");
  const examTimer = byId("exam-timer");
  const options = byId("options");
  const reading = byId("reading-passage");
  const navigator = byId("question-nav");
  const submitDialog = byId("submit-dialog");
  const incorrectOnly = byId("incorrect-only");
  const reviewList = byId("review-list");
  let draft = null;
  let latest = null;
  let storageAvailable = true;

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (validAttempt(saved?.draft)) draft = saved.draft;
    if (validAttempt(saved?.latest?.attempt)) latest = saved.latest;
  } catch (error) {
    storageAvailable = error instanceof SyntaxError;
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ draft, latest }));
    } catch {
      storageAvailable = false;
    }
    const note = byId("exam-note");
    if (note) {
      note.hidden = storageAvailable;
      note.textContent = storageAvailable ? "" : "Trình duyệt không cho lưu bài. Hãy giữ trang này mở trong khi làm.";
    }
  }

  function showView(name) {
    for (const page of ["home", "exam", "result"]) {
      byId(`${page}-view`).hidden = page !== name;
    }
    const heading = byId(`${name}-view`).querySelector("h1");
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function updateHome() {
    byId("resume-panel").hidden = !draft;
    byId("recent-panel").hidden = !latest;
    if (draft) byId("resume-exam").textContent = `Tiếp tục ${practiceSets[draft.setIndex].title.toLowerCase()}`;
    if (latest) {
      const { attempt } = latest;
      byId("recent-summary").textContent =
        `${practiceSets[attempt.setIndex].title} · ${formatScore.format(grade(attempt).score)}/10`;
    }
  }

  function showStructure() {
    const set = practiceSets[Number(setPicker.querySelector(":checked").value)];
    const sections = sectionsFor(set);
    const total = set.sections.reduce((count, questions) => count + questions.length, 0);
    byId("hero-question-count").textContent = total;
    byId("hero-section-count").textContent = sections.length;
    byId("practice-threshold").textContent = `${total / 2}/${total}`;
    byId("structure-list").innerHTML = sections.map(({ name, detail }, index) => {
      const group = name.split(" ")[0].toLowerCase();
      const icon = { grammar: "Aa", vocabulary: "Ab", reading: "☰", writing: "✎" }[group];
      const label = detail ?? ["Ngữ pháp", "Từ vựng", "Đọc hiểu", "Chọn câu viết lại"][index];
      return `<li><span class="part-icon ${group}" aria-hidden="true">${icon}</span>
        <div><strong>${name}</strong><small>${label}</small></div>
        <span class="question-total">${set.sections[index].length} mục</span></li>`;
    }).join("");
  }

  function goHome() {
    if (submitDialog.open) submitDialog.close();
    updateHome();
    showView("home");
  }

  function passageMarkup(set, section, activeBlank) {
    const { title, paragraphs } = passageFor(set, section);
    return `<h2>${escapeHtml(title)}</h2>${paragraphs.map((part) => {
      const text = escapeHtml(part).replace(/\((\d+)\)\s*___/g, (blank, number) => {
        if (activeBlank === undefined) return blank;
        const question = Number(number) - 1;
        const index = draft.order.findIndex((entry) => entry.section === section && entry.question === question);
        const answer = index < 0 ? "" : givenAnswer(set, section, question, draft.answers[index]);
        if (Number(number) !== activeBlank) return answer ? `(${number}) <strong>${escapeHtml(answer)}</strong>` : blank;
        return `<mark class="active-blank" data-active-blank>(${number}) ${escapeHtml(answer || "___")}</mark>`;
      });
      return `<p>${text}</p>`;
    }).join("")}`;
  }

  function renderProgress() {
    const answered = draft.answers.filter((answer) => answer !== null).length;
    const total = draft.order.length;
    const progress = byId("exam-progress");
    progress.max = total;
    progress.value = answered;
    byId("progress-label").textContent = `Đã trả lời ${answered}/${total} câu`;

    navigator.querySelectorAll("button[data-question]").forEach((button) => {
      const index = Number(button.dataset.question);
      const active = index === draft.current;
      const done = draft.answers[index] !== null;
      const flagged = draft.flags[index];
      button.classList.toggle("is-answered", done);
      button.classList.toggle("is-flagged", flagged);
      if (active) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
      button.setAttribute("aria-label", `Câu ${index + 1}, ${done ? "đã trả lời" : "chưa trả lời"}${flagged ? ", đã đánh dấu" : ""}`);
    });
  }

  function renderFlag() {
    const flag = byId("flag-question");
    flag.setAttribute("aria-pressed", String(draft.flags[draft.current]));
    flag.textContent = draft.flags[draft.current] ? "Bỏ đánh dấu" : "Đánh dấu";
  }

  function renderOptions(kind, choices, order, answer) {
    if (kind === "word") {
      return `<input id="word-answer" class="word-answer" aria-label="Từ cần điền" lang="en" type="text"
        value="${escapeHtml(answer ?? "")}" maxlength="80" autocomplete="off" spellcheck="false">`;
    }
    if (kind === "order") {
      const picked = answer ?? [];
      const tiles = (indexes, action) => indexes.map((index) => (
        `<button type="button" class="answer-tile" data-${action}="${index}" lang="en">${escapeHtml(choices[index])}</button>`
      )).join("");
      return `<div class="token-bank" aria-label="Mảnh từ có sẵn">${tiles(order.filter((index) => !picked.includes(index)), "add-token")}</div>
        <p class="token-label">Câu của bạn</p><div class="token-picked" aria-label="Mảnh từ đã chọn">${tiles(picked, "remove-token") || "<span class=muted>Chọn mảnh từ để bắt đầu.</span>"}</div>`;
    }
    if (kind === "bank") {
      return `<div class="token-bank" aria-label="Ngân hàng từ">${order.map((index) => (
        `<button type="button" class="answer-tile" data-bank="${index}" aria-pressed="${index === answer}" draggable="true" lang="en">${escapeHtml(choices[index])}</button>`
      )).join("")}</div><button class="text-button clear-answer" data-clear-bank type="button" ${answer === null ? "disabled" : ""}>Xóa từ đã chọn</button>`;
    }
    return order.map((index, position) => {
      const selected = answer === index;
      return `<label class="answer-option${selected ? " is-selected" : ""}">
        <input type="radio" name="answer" value="${index}"${selected ? " checked" : ""}>
        <span class="answer-letter" aria-hidden="true">${"ABCD"[position]}</span>
        <span class="answer-text" lang="en">${escapeHtml(choices[index])}</span>
      </label>`;
    }).join("");
  }

  function renderQuestion(focus = false) {
    const { current, answers, order } = draft;
    const { section, question, options: answerOrder } = order[current];
    const set = practiceSets[draft.setIndex];
    const entry = set.sections[section][question];
    const { name, instruction, kind } = sectionsFor(set)[section];
    const questionText = byId("question-text");
    byId("section-name").textContent = name;
    byId("section-instructions").textContent = instruction;
    byId("question-count").textContent = `Câu ${current + 1} / ${order.length}`;
    questionText.textContent = entry.prompt ?? (kind === "bank" ? `Chỗ trống (${question + 1})` : "Xếp thành câu hoàn chỉnh");
    questionText.lang = entry.prompt ? "en" : "vi";
    reading.hidden = !passageFor(set, section);
    reading.innerHTML = reading.hidden ? "" : passageMarkup(set, section, kind === "bank" ? question + 1 : undefined);
    options.innerHTML = renderOptions(kind, choicesFor(set, section, question), answerOrder, answers[current]);
    byId("prev-question").disabled = current === 0;
    byId("next-question").disabled = current === order.length - 1;
    renderFlag();
    renderProgress();
    if (focus) questionText.focus();
  }

  function renderExam() {
    const set = practiceSets[draft.setIndex];
    byId("exam-title").textContent = set.title;
    navigator.innerHTML = sectionsFor(set).map(({ name }, section) => `
      <div class="nav-group">
        <p class="nav-group-title">${name}</p>
        <div class="nav-grid">${draft.order.map((entry, index) => entry.section === section
          ? `<button type="button" class="question-number" data-question="${index}">${index + 1}</button>`
          : "").join("")}</div>
      </div>`).join("");
    renderQuestion();
    tick();
    if (draft) showView("exam");
  }

  function start(setIndex) {
    if (draft?.setIndex === setIndex) {
      renderExam();
      return;
    }
    if (draft && !window.confirm("Bắt đầu đề mới sẽ thay bài đang làm. Bạn muốn tiếp tục?")) return;
    draft = makeAttempt(setIndex);
    save();
    renderExam();
  }

  function goToQuestion(index) {
    if (tick() || !draft || !draft.order[index]) return;
    draft.current = index;
    save();
    renderQuestion(true);
  }

  function renderReview() {
    const { attempt } = latest;
    const set = practiceSets[attempt.setIndex];
    const sections = sectionsFor(set);
    const seenPassages = new Set();
    reviewList.innerHTML = attempt.order.map(({ section, question, options: order }, index) => {
      const entry = set.sections[section][question];
      const choice = attempt.answers[index];
      const correct = isCorrect(attempt, index);
      const answer = givenAnswer(set, section, question, choice);
      if (incorrectOnly.checked && correct) return "";
      const { kind, name } = sections[section];
      const passage = passageFor(set, section) && !seenPassages.has(section)
        ? `<details class="review-passage"><summary>Xem đoạn đọc ${name}</summary><div lang="en">${passageMarkup(set, section)}</div></details>`
        : "";
      if (passage) seenPassages.add(section);
      const status = correct ? "Đúng" : choice === null ? "Bỏ trống" : "Sai";
      const prompt = entry.prompt ?? (kind === "bank" ? `Chỗ trống (${question + 1})` : order.map((position) => entry.tokens[position]).join(" / "));
      return `${passage}<article class="review-card ${correct ? "is-correct" : "is-incorrect"}">
        <span>Câu ${index + 1} · ${name}</span>
        <span class="review-status">${status}</span>
        <h3 class="review-question" lang="${kind === "bank" ? "vi" : "en"}">${escapeHtml(prompt)}</h3>
        <p class="review-answer"><strong>Bạn trả lời</strong> ${answer ? `<span lang="en">${escapeHtml(answer)}</span>` : "—"}</p>
        <p class="review-answer"><strong>Đáp án</strong> <span lang="en">${acceptedAnswers(set, section, question).map(escapeHtml).join(" / ")}</span></p>
        <p class="review-explanation">${escapeHtml(entry.explanation)}</p>
      </article>`;
    }).join("") || "<p>Bạn đã trả lời đúng tất cả câu hỏi.</p>";
  }

  function showResult() {
    const { attempt, reason } = latest;
    const { answered, correct, score, sections } = grade(attempt);
    const labels = sectionsFor(practiceSets[attempt.setIndex]);
    const total = attempt.order.length;
    const status = byId("result-status");
    byId("result-title").textContent = `Kết quả ${practiceSets[attempt.setIndex].title.toLowerCase()}`;
    byId("score-value").textContent = formatScore.format(score);
    byId("result-summary").textContent = `Đúng ${correct}/${total} câu · ${answered - correct} sai · ${total - answered} bỏ trống`;
    status.textContent = `${reason === "expired" ? "Đã tự nộp khi hết giờ. " : ""}${score >= 5
      ? "Đạt mốc luyện tập 5/10"
      : "Chưa đạt mốc luyện tập 5/10"}`;
    status.classList.toggle("is-passing", score >= 5);
    status.classList.toggle("is-below-target", score < 5);
    byId("section-scores").innerHTML = sections.map(({ correct: hits, total: count }, index) => `
      <div class="section-score">
        <span>${labels[index].name}</span>
        <strong>${hits}/${count}</strong>
        <progress aria-label="${labels[index].name}" value="${hits}" max="${count}"></progress>
      </div>`).join("");
    incorrectOnly.checked = false;
    renderReview();
    showView("result");
  }

  function submit(reason) {
    if (!draft) return;
    if (submitDialog.open) submitDialog.close();
    latest = { attempt: draft, reason };
    draft = null;
    save();
    updateHome();
    showResult();
  }

  function tick() {
    if (!draft) return false;
    const remaining = Math.max(0, Math.ceil((draft.deadline - Date.now()) / 1000));
    const display = [Math.floor(remaining / 60), remaining % 60]
      .map((part) => String(part).padStart(2, "0")).join(":");
    examTimer.textContent = display;
    examTimer.dateTime = `PT${remaining}S`;
    examTimer.classList.toggle("is-urgent", remaining <= 5 * 60);
    if (remaining > 0) return false;
    submit("expired");
    return true;
  }

  const selectedSet = draft?.setIndex ?? latest?.attempt.setIndex ?? practiceSets.findIndex((set) => set.format === "cfl");
  setPicker.innerHTML = practiceSets.map(({ title, description, format }, index) => `
    <div class="set-choice">
      <label>
        <input type="radio" name="practice-set" value="${index}"${index === Math.max(0, selectedSet) ? " checked" : ""}>
        <span><span class="set-name">${escapeHtml(title)} <small>${format === "cfl" ? "Theo PDF" : "32 câu"}</small></span>
        <span class="set-description">${escapeHtml(description)}</span></span>
      </label>
    </div>`).join("");
  const startButton = byId("start-exam");
  startButton.disabled = false;
  startButton.addEventListener("click", () => start(Number(setPicker.querySelector(":checked").value)));
  setPicker.addEventListener("change", showStructure);
  byId("resume-exam").addEventListener("click", renderExam);
  byId("recent-result").addEventListener("click", showResult);
  byId("home-link").addEventListener("click", goHome);
  byId("exam-back").addEventListener("click", goHome);
  byId("result-home").addEventListener("click", goHome);
  byId("retry-exam").addEventListener("click", () => start(latest.attempt.setIndex));
  byId("prev-question").addEventListener("click", () => goToQuestion(draft.current - 1));
  byId("next-question").addEventListener("click", () => goToQuestion(draft.current + 1));
  navigator.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-question]");
    if (button) goToQuestion(Number(button.dataset.question));
  });
  function recordAnswer(answer) {
    if (tick() || !draft) return false;
    draft.answers[draft.current] = answer;
    save();
    renderProgress();
    return true;
  }

  function chooseBank(index) {
    if (!recordAnswer(index)) return;
    renderQuestion();
    options.querySelector(index === null ? "[data-bank]" : `[data-bank="${index}"]`)?.focus({ preventScroll: true });
  }

  options.addEventListener("change", (event) => {
    if (event.target.name !== "answer" || !recordAnswer(Number(event.target.value))) return;
    options.querySelectorAll("label").forEach((label) => {
      label.classList.toggle("is-selected", label.querySelector("input").checked);
    });
  });
  options.addEventListener("input", (event) => {
    if (event.target.id === "word-answer") recordAnswer(event.target.value.trim() || null);
  });
  options.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || !draft) return;
    if (button.hasAttribute("data-clear-bank")) return chooseBank(null);
    if (button.dataset.bank !== undefined) return chooseBank(Number(button.dataset.bank));
    const selected = draft.answers[draft.current] ?? [];
    const adding = button.dataset.addToken !== undefined;
    const index = Number(adding ? button.dataset.addToken : button.dataset.removeToken);
    const next = adding ? [...selected, index] : selected.filter((token) => token !== index);
    if (!recordAnswer(next.length ? next : null)) return;
    renderQuestion();
    const target = adding ? "[data-add-token], [data-remove-token]" : `[data-add-token="${index}"]`;
    options.querySelector(target)?.focus({ preventScroll: true });
  });
  options.addEventListener("dragstart", (event) => {
    const button = event.target.closest("[data-bank]");
    if (button) event.dataTransfer.setData("text/plain", button.dataset.bank);
  });
  reading.addEventListener("dragover", (event) => {
    if (event.target.closest("[data-active-blank]")) event.preventDefault();
  });
  reading.addEventListener("drop", (event) => {
    if (!event.target.closest("[data-active-blank]") || !draft) return;
    event.preventDefault();
    const value = event.dataTransfer.getData("text/plain");
    const index = Number(value);
    if (value.trim() && draft.order[draft.current].options.includes(index)) chooseBank(index);
  });
  byId("flag-question").addEventListener("click", () => {
    if (tick() || !draft) return;
    draft.flags[draft.current] = !draft.flags[draft.current];
    save();
    renderFlag();
    renderProgress();
  });
  byId("open-submit").addEventListener("click", () => {
    if (tick() || !draft) return;
    const remaining = draft.answers.filter((answer) => answer === null).length;
    byId("submit-summary").textContent = remaining
      ? `Bạn còn ${remaining} câu chưa trả lời. Bạn muốn nộp bài ngay?`
      : "Bạn đã trả lời tất cả câu hỏi. Bạn muốn nộp bài ngay?";
    submitDialog.showModal();
  });
  byId("cancel-submit").addEventListener("click", () => submitDialog.close());
  byId("confirm-submit").addEventListener("click", () => { if (!tick()) submit("manual"); });
  incorrectOnly.addEventListener("change", renderReview);
  document.addEventListener("visibilitychange", tick);
  window.addEventListener("pageshow", tick);
  window.setInterval(tick, 1000);
  showStructure();
  updateHome();
  tick();
}

if (typeof document !== "undefined") mountExam();
