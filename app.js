(function () {
  const DATA = window.STUDY_DATA;
  const UYG = window.DEVRE_UYGULAMALAR || { weeks: [], items: [], renderSvg: () => "" };
  const STORAGE_KEY = "final_calisma_portali_v1";
  const THEME_VERSION = "rose-gray-v1";

  const DEFAULT_NOTES = [
    {
      id: "seed-1",
      course: "algoritma",
      title: "Python Sınav Tuzakları (Yaprak 04)",
      body: "• input() her zaman string döndürür ('2' != 2).\n• append(), sort(), reverse(), remove() yerinde değişiklik yapar ve None döndürür (listeye geri atama!).\n• Boş küme set() ile açılır, {} boş sözlüktür.\n• '-42'.isdigit() ve '12.5'.isdigit() -> False döner!",
      pinned: true,
      date: "Hazır Ders Notu"
    },
    {
      id: "seed-2",
      course: "ag",
      title: "Ağ Sistemleri Sayısal Ezber Tablosu",
      body: "• Kablolar: 10BASE2 = 185m (BNC), 10BASE5 = 500m, 10BASE-T (UTP/RJ45, 8 tel) = 100m.\n• Bit uzunlukları: Port = 16 bit, IPv4 = 32 bit, MAC = 48 bit, IPv6 = 128 bit, ATM = 53 bayt.\n• Portlar: FTP=21, Telnet=23, SMTP=25, HTTP=80.\n• DHCP Sırası: Discover -> Offer -> Request -> ACK (DORA).",
      pinned: true,
      date: "Hazır Ders Notu"
    },
    {
      id: "seed-3",
      course: "devre",
      title: "Devreler ve Lojik Kapılar Formül Özeti",
      body: "• Paralel Devre: Gerilim eşit (V=V1=V2), Akım toplanır (I_T=I1+I2), R_eş = (R1·R2)/(R1+R2), özdeşse R/n.\n• Paralel direnç eklendikçe R_eş AZALIR, toplam akım ARTAR.\n• AND (A·B): Tümü 1 ise 1 | OR (A+B): En az biri 1 ise 1 | NOT (A'): Tersini alır.\n• 'Bakımda değilken / engel yokken' -> NOT kapısından geçirip AND'le!",
      pinned: true,
      date: "Hazır Ders Notu"
    }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return {
          theme: "light",
          themeVersion: THEME_VERSION,
          answered: {}, // qid -> { correct: bool, lastChoice: 'A' }
          favorites: [],
          notes: DEFAULT_NOTES,
          completedUygulama: [],
          uygulamaNotes: {}
        };
      }
      const parsed = JSON.parse(raw);
      const isNewTheme = parsed.themeVersion !== THEME_VERSION;
      return {
        theme: isNewTheme ? "light" : (parsed.theme || "light"),
        themeVersion: THEME_VERSION,
        answered: parsed.answered || {},
        favorites: parsed.favorites || [],
        notes: Array.isArray(parsed.notes) ? parsed.notes : DEFAULT_NOTES,
        completedUygulama: Array.isArray(parsed.completedUygulama) ? parsed.completedUygulama : [],
        uygulamaNotes: parsed.uygulamaNotes && typeof parsed.uygulamaNotes === "object" ? parsed.uygulamaNotes : {}
      };
    } catch (e) {
      return {
        theme: "light",
        themeVersion: THEME_VERSION,
        answered: {},
        favorites: [],
        notes: DEFAULT_NOTES,
        completedUygulama: [],
        uygulamaNotes: {}
      };
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function formatRichText(str) {
    let s = escapeHtml(str);
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    return s;
  }

  function courseTitle(cid) {
    const c = DATA.courses.find((x) => x.id === cid);
    return c ? c.title : "Genel";
  }

  function courseColor(cid) {
    const c = DATA.courses.find((x) => x.id === cid);
    return c ? c.color : "#b5657d";
  }

  // Theme
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#1c1a1d" : "#f2f2f4");
  }

  // Navigation
  let currentView = "home";
  window.switchView = function (view) {
    currentView = view;
    document.querySelectorAll(".view-section").forEach((s) => {
      s.classList.toggle("active", s.id === "view-" + view);
    });
    document.querySelectorAll("[data-nav]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-nav") === view);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (view === "home") renderDashboard();
    if (view === "summaries") renderSummaries();
    if (view === "uygulama") renderUygulamalar();
    if (view === "notes") renderNotesAndCards();
  };

  // Dashboard
  function renderDashboard() {
    const totalQs = DATA.questions.length;
    const answeredIds = Object.keys(state.answered);
    const solvedCount = answeredIds.length;
    const correctCount = answeredIds.filter((id) => state.answered[id]?.correct).length;
    const wrongCount = answeredIds.filter((id) => state.answered[id] && !state.answered[id].correct).length;
    const acc = solvedCount > 0 ? Math.round((correctCount / solvedCount) * 100) : 0;

    document.getElementById("statTotalSolved").textContent = `${solvedCount} / ${totalQs}`;
    document.getElementById("statAccuracy").textContent = `%${acc}`;
    document.getElementById("statWrongCount").textContent = wrongCount;
    document.getElementById("statFavCount").textContent = state.favorites.length;

    const grid = document.getElementById("coursesGrid");
    grid.innerHTML = DATA.courses
      .map((c) => {
        const cQs = DATA.questions.filter((q) => q.course === c.id);
        const cSolved = cQs.filter((q) => state.answered[q.id]).length;
        const cCorrect = cQs.filter((q) => state.answered[q.id]?.correct).length;
        const pct = cQs.length ? Math.round((cSolved / cQs.length) * 100) : 0;
        return `
        <div class="course-card" style="--course-color: ${c.color}">
          <div>
            <span class="badge">${escapeHtml(c.badge)}</span>
            <h2>${escapeHtml(c.title)}</h2>
            <p class="course-sub">${escapeHtml(c.subtitle)}</p>
            <div class="progress-wrap">
              <div class="progress-meta">
                <span>İlerleme: ${cSolved} / ${cQs.length} soru</span>
                <span>Doğru: ${cCorrect} (%${pct})</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: ${pct}%"></div>
              </div>
            </div>
          </div>
          <div class="btn-row">
            <button class="btn btn-primary" onclick="quickStartQuiz('${c.id}', 20)">⚡ 20 Soru Çöz</button>
            <button class="btn" onclick="quickStartQuiz('${c.id}', 999)">📋 Tüm Sorular (${cQs.length})</button>
            <button class="btn" onclick="openCourseSummary('${c.id}')">📖 Konu Özeti</button>
            ${
              c.id === "devre" && UYG.items.length
                ? `<button class="btn btn-devre" onclick="switchView('uygulama')">🛠️ Uygulama Soruları (${UYG.items.length})</button>`
                : ""
            }
          </div>
        </div>`;
      })
      .join("");
  }

  window.openCourseSummary = function (cid) {
    summaryCourseFilter = cid;
    switchView("summaries");
  };

  window.quickStartQuiz = function (pool, count) {
    switchView("quiz");
    const courseSel = document.getElementById("quizCourseSelect");
    const countSel = document.getElementById("quizCountSelect");
    courseSel.value = pool;
    populateTopicSelect();
    countSel.value = String(count);
    startQuizFromSetup();
  };

  // Summaries
  let summaryCourseFilter = "all";
  function renderSummaries() {
    const pills = document.getElementById("summaryCoursePills");
    const opts = [
      { id: "all", label: "Tüm Dersler" },
      ...DATA.courses.map((c) => ({ id: c.id, label: c.title }))
    ];
    pills.innerHTML = opts
      .map(
        (o) =>
          `<button class="pill ${summaryCourseFilter === o.id ? "active" : ""}" onclick="setSummaryFilter('${o.id}')">${escapeHtml(o.label)}</button>`
      )
      .join("");

    const query = (document.getElementById("summarySearch").value || "").trim().toLowerCase();
    const listEl = document.getElementById("summariesContainer");
    let html = "";

    DATA.courses.forEach((c) => {
      if (summaryCourseFilter !== "all" && summaryCourseFilter !== c.id) return;
      const items = DATA.summaries[c.id] || [];
      items.forEach((sec) => {
        const hay = (sec.title + " " + sec.points.join(" ") + " " + (sec.code || "") + " " + sec.tags.join(" ")).toLowerCase();
        if (query && !hay.includes(query)) return;

        html += `
        <article class="summary-card">
          <div class="summary-header">
            <div>
              <span class="badge" style="margin-bottom:6px">${escapeHtml(c.title)}</span>
              <h3>${escapeHtml(sec.title)}</h3>
              <div class="tag-list">
                ${sec.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
            <button class="btn btn-sm" onclick="prefillNoteFromSummary('${c.id}', '${escapeHtml(sec.title).replace(/'/g, "\\'")}')">📝 Not Al</button>
          </div>
          <ul class="summary-list">
            ${sec.points.map((p) => `<li>${formatRichText(p)}</li>`).join("")}
          </ul>
          ${
            sec.code
              ? `<div class="code-block-wrap">
                  <div class="code-block-head">
                    <span>Python Örnek Kod</span>
                    <button class="btn btn-sm" onclick="copyCodeBlock(this)">Kopyala</button>
                  </div>
                  <pre class="code-block">${escapeHtml(sec.code)}</pre>
                </div>`
              : ""
          }
        </article>`;
      });
    });

    listEl.innerHTML = html || `<div class="summary-card"><p>Aramanızla eşleşen özet başlığı bulunamadı.</p></div>`;
  }

  window.setSummaryFilter = function (cid) {
    summaryCourseFilter = cid;
    renderSummaries();
  };

  window.copyCodeBlock = function (btn) {
    const pre = btn.closest(".code-block-wrap").querySelector("pre");
    if (!pre) return;
    navigator.clipboard?.writeText(pre.textContent);
    showToast("Kod panoya kopyalandı!");
  };

  window.prefillNoteFromSummary = function (cid, title) {
    switchView("notes");
    document.getElementById("noteCourse").value = cid;
    document.getElementById("noteTitle").value = title;
    document.getElementById("noteBody").focus();
  };

  // Quiz Engine
  let activeQuiz = null; // { questions, index, mode: 'learn'|'exam', choices: {}, finished: false, startTime, timerId }

  function populateTopicSelect() {
    const pool = document.getElementById("quizCourseSelect").value;
    const topicSel = document.getElementById("quizTopicSelect");
    if (!["algoritma", "ag", "devre"].includes(pool)) {
      topicSel.innerHTML = `<option value="all">Tüm Alt Konular</option>`;
      topicSel.disabled = true;
      return;
    }
    topicSel.disabled = false;
    const topics = Array.from(new Set(DATA.questions.filter((q) => q.course === pool).map((q) => q.topic)));
    topicSel.innerHTML =
      `<option value="all">Tüm Alt Konular (${DATA.questions.filter((q) => q.course === pool).length} soru)</option>` +
      topics
        .map((t) => {
          const cnt = DATA.questions.filter((q) => q.course === pool && q.topic === t).length;
          return `<option value="${escapeHtml(t)}">${escapeHtml(t)} (${cnt})</option>`;
        })
        .join("");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  window.startQuizFromSetup = function () {
    const pool = document.getElementById("quizCourseSelect").value;
    const topic = document.getElementById("quizTopicSelect").value;
    const count = parseInt(document.getElementById("quizCountSelect").value, 10);
    const mode = document.getElementById("quizModeSelect").value;
    const order = document.getElementById("quizOrderSelect").value;

    let candidate = [];
    if (pool === "all") {
      candidate = DATA.questions.slice();
    } else if (pool === "wrong") {
      candidate = DATA.questions.filter((q) => state.answered[q.id] && !state.answered[q.id].correct);
    } else if (pool === "fav") {
      candidate = DATA.questions.filter((q) => state.favorites.includes(q.id));
    } else if (pool === "unsolved") {
      candidate = DATA.questions.filter((q) => !state.answered[q.id]);
    } else {
      candidate = DATA.questions.filter((q) => q.course === pool);
      if (topic !== "all") {
        candidate = candidate.filter((q) => q.topic === topic);
      }
    }

    if (candidate.length === 0) {
      showToast("Seçilen filtrede henüz soru bulunmuyor!");
      return;
    }

    if (order === "random") {
      candidate = shuffle(candidate);
    }
    if (count < candidate.length) {
      candidate = candidate.slice(0, count);
    }

    if (activeQuiz?.timerId) clearInterval(activeQuiz.timerId);
    activeQuiz = {
      questions: candidate,
      index: 0,
      mode: mode, // 'learn' or 'exam'
      choices: {},
      finished: false,
      seconds: 0,
      timerId: null
    };

    activeQuiz.timerId = setInterval(() => {
      if (!activeQuiz || activeQuiz.finished) return;
      activeQuiz.seconds++;
      const el = document.getElementById("quizTimer");
      if (el) {
        const m = String(Math.floor(activeQuiz.seconds / 60)).padStart(2, "0");
        const s = String(activeQuiz.seconds % 60).padStart(2, "0");
        el.textContent = `⏱️ ${m}:${s}`;
      }
    }, 1000);

    document.getElementById("quizSetupBox").style.display = "none";
    document.getElementById("quizRunnerBox").style.display = "block";
    document.getElementById("quizResultBox").style.display = "none";
    renderActiveQuestion();
  };

  window.backToQuizSetup = function () {
    if (activeQuiz?.timerId) clearInterval(activeQuiz.timerId);
    activeQuiz = null;
    document.getElementById("quizSetupBox").style.display = "block";
    document.getElementById("quizRunnerBox").style.display = "none";
    document.getElementById("quizResultBox").style.display = "none";
  };

  function renderActiveQuestion() {
    if (!activeQuiz) return;
    const q = activeQuiz.questions[activeQuiz.index];
    const userChoice = activeQuiz.choices[q.id];
    const isFav = state.favorites.includes(q.id);
    const reveal = activeQuiz.finished || (activeQuiz.mode === "learn" && Boolean(userChoice));

    document.getElementById("quizProgressLabel").textContent = `Soru ${activeQuiz.index + 1} / ${activeQuiz.questions.length}`;
    document.getElementById("quizTopicBadge").textContent = `${courseTitle(q.course)} · ${q.topic}`;
    document.getElementById("quizFavBtn").textContent = isFav ? "⭐ Favoride" : "☆ Favori";

    document.getElementById("quizQuestionText").textContent = `${q.num}. ${q.question}`;

    const codeBox = document.getElementById("quizCodeBox");
    if (codeBox) {
      if (q.code) {
        codeBox.style.display = "block";
        codeBox.innerHTML = `
          <div class="code-block-wrap" style="margin-top:0; margin-bottom:16px">
            <div class="code-block-head">
              <span>Python Kodu</span>
              <button class="btn btn-sm" onclick="copyCodeBlock(this)">Kopyala</button>
            </div>
            <pre class="code-block">${escapeHtml(q.code)}</pre>
          </div>`;
      } else {
        codeBox.style.display = "none";
        codeBox.innerHTML = "";
      }
    }

    const optsHtml = ["A", "B", "C", "D", "E"]
      .filter((k) => q.options[k] !== undefined)
      .map((letter) => {
        let cls = "opt-btn";
        if (reveal) {
          if (letter === q.answer) cls += " correct";
          else if (letter === userChoice && userChoice !== q.answer) cls += " wrong";
        } else if (letter === userChoice) {
          cls += " selected";
        }
        const disabled = activeQuiz.finished || (activeQuiz.mode === "learn" && Boolean(userChoice)) ? "disabled" : "";
        return `
          <button class="${cls}" ${disabled} onclick="selectOption('${letter}')">
            <span class="opt-letter">${letter}</span>
            <span>${escapeHtml(q.options[letter])}</span>
          </button>`;
      })
      .join("");
    document.getElementById("quizOptionsList").innerHTML = optsHtml;

    const expBox = document.getElementById("quizExplanationBox");
    if (reveal) {
      const ok = userChoice === q.answer;
      expBox.style.display = "block";
      expBox.innerHTML = `
        <div style="font-weight:700; margin-bottom:4px; color:${ok ? "var(--success)" : "var(--danger)"}">
          ${ok ? "✅ Doğru Cevap!" : `❌ Yanlış! Doğru Cevap: ${q.answer}) ${escapeHtml(q.options[q.answer])}`}
        </div>
        <div>${escapeHtml(q.explanation)}</div>`;
    } else {
      expBox.style.display = "none";
    }

    document.getElementById("prevQBtn").disabled = activeQuiz.index === 0;
    document.getElementById("nextQBtn").textContent =
      activeQuiz.index === activeQuiz.questions.length - 1 ? "Testi Bitir 🏁" : "Sonraki Soru →";

    // Palette
    const pal = document.getElementById("quizPalette");
    pal.innerHTML = activeQuiz.questions
      .map((item, idx) => {
        const ch = activeQuiz.choices[item.id];
        let cls = "pal-dot";
        if (idx === activeQuiz.index) cls += " current";
        if (ch) {
          if (activeQuiz.finished || activeQuiz.mode === "learn") {
            cls += ch === item.answer ? " ok" : " bad";
          } else {
            cls += " answered";
          }
        }
        return `<button class="${cls}" onclick="jumpQuestion(${idx})">${idx + 1}</button>`;
      })
      .join("");
  }

  window.selectOption = function (letter) {
    if (!activeQuiz || activeQuiz.finished) return;
    const q = activeQuiz.questions[activeQuiz.index];
    if (q.options[letter] === undefined) return;
    if (activeQuiz.mode === "learn" && activeQuiz.choices[q.id]) return;

    activeQuiz.choices[q.id] = letter;
    if (activeQuiz.mode === "learn") {
      state.answered[q.id] = { correct: letter === q.answer, lastChoice: letter };
      saveState();
    }
    renderActiveQuestion();
  };

  window.jumpQuestion = function (idx) {
    if (!activeQuiz) return;
    activeQuiz.index = idx;
    renderActiveQuestion();
  };

  window.prevQuestion = function () {
    if (!activeQuiz || activeQuiz.index === 0) return;
    activeQuiz.index--;
    renderActiveQuestion();
  };

  window.nextOrFinishQuestion = function () {
    if (!activeQuiz) return;
    if (activeQuiz.index < activeQuiz.questions.length - 1) {
      activeQuiz.index++;
      renderActiveQuestion();
    } else {
      finishActiveQuiz();
    }
  };

  window.finishActiveQuiz = function () {
    if (!activeQuiz) return;
    activeQuiz.finished = true;
    if (activeQuiz.timerId) clearInterval(activeQuiz.timerId);

    let correct = 0;
    let wrong = 0;
    let empty = 0;
    activeQuiz.questions.forEach((q) => {
      const ch = activeQuiz.choices[q.id];
      if (!ch) {
        empty++;
      } else if (ch === q.answer) {
        correct++;
        state.answered[q.id] = { correct: true, lastChoice: ch };
      } else {
        wrong++;
        state.answered[q.id] = { correct: false, lastChoice: ch };
      }
    });
    saveState();

    const score = Math.round((correct / activeQuiz.questions.length) * 100);
    const resBox = document.getElementById("quizResultBox");
    resBox.style.display = "block";
    resBox.innerHTML = `
      <div class="quiz-setup-card" style="margin-bottom:16px; border-color:var(--primary)">
        <h2>🎯 Test Tamamlandı! Başarı Puanı: %${score}</h2>
        <p style="color:var(--text-muted); margin:6px 0 14px">
          Doğru: <strong style="color:var(--success)">${correct}</strong> ·
          Yanlış: <strong style="color:var(--danger)">${wrong}</strong> ·
          Boş: <strong>${empty}</strong>
        </p>
        <div class="btn-row">
          <button class="btn btn-primary" onclick="backToQuizSetup()">Yeni Test Başlat</button>
          ${wrong > 0 ? `<button class="btn btn-danger" onclick="quickStartQuiz('wrong', 50)">Yanlışlarımı Tekrar Çöz</button>` : ""}
        </div>
      </div>`;
    renderActiveQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.toggleCurrentFavorite = function () {
    if (!activeQuiz) return;
    const q = activeQuiz.questions[activeQuiz.index];
    const idx = state.favorites.indexOf(q.id);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast("Favorilerden çıkarıldı");
    } else {
      state.favorites.push(q.id);
      showToast("Favori sorulara eklendi ⭐");
    }
    saveState();
    renderActiveQuestion();
  };

  window.saveQuestionToNotes = function () {
    if (!activeQuiz) return;
    const q = activeQuiz.questions[activeQuiz.index];
    const codePart = q.code ? `\nKod:\n${q.code}\n` : "";
    state.notes.unshift({
      id: "note-" + Date.now(),
      course: q.course,
      title: `Soru Notu (${q.topic})`,
      body: `Soru: ${q.question}${codePart}\nDoğru Cevap: ${q.answer}) ${q.options[q.answer]}\nAçıklama: ${q.explanation}`,
      pinned: false,
      date: new Date().toLocaleDateString("tr-TR")
    });
    saveState();
    showToast("Soru ve çözümü Notlarıma kaydedildi 📝");
  };

  // Flashcards & Notes
  let notesFilter = "all";
  function renderNotesAndCards() {
    const pills = document.getElementById("notesCoursePills");
    const opts = [
      { id: "all", label: "Tümü" },
      ...DATA.courses.map((c) => ({ id: c.id, label: c.title }))
    ];
    pills.innerHTML = opts
      .map(
        (o) =>
          `<button class="pill ${notesFilter === o.id ? "active" : ""}" onclick="setNotesFilter('${o.id}')">${escapeHtml(o.label)}</button>`
      )
      .join("");

    const fcGrid = document.getElementById("flashcardsGrid");
    const cards = DATA.flashcards.filter((f) => notesFilter === "all" || f.course === notesFilter);
    fcGrid.innerHTML = cards
      .map(
        (f, i) => `
      <div class="flashcard" onclick="this.classList.toggle('flipped'); this.querySelector('.fc-text').textContent = this.classList.contains('flipped') ? this.dataset.back : this.dataset.front;"
           data-front="${escapeHtml(f.front)}" data-back="${escapeHtml(f.back)}">
        <div>
          <span class="badge" style="margin-bottom:8px">${escapeHtml(courseTitle(f.course))}</span>
          <div class="fc-text" style="font-weight:700; font-size:0.96rem">${escapeHtml(f.front)}</div>
        </div>
        <div class="fc-hint">👆 Cevabı görmek için karta dokun / tıkla</div>
      </div>`
      )
      .join("");

    const nList = document.getElementById("personalNotesList");
    const filteredNotes = state.notes
      .filter((n) => notesFilter === "all" || n.course === notesFilter)
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

    nList.innerHTML =
      filteredNotes
        .map(
          (n) => `
      <div class="note-item ${n.pinned ? "pinned" : ""}">
        <div style="display:flex; justify-content:space-between; gap:8px; align-items:flex-start">
          <div>
            <span class="badge">${escapeHtml(courseTitle(n.course))}</span>
            <span style="font-size:0.74rem; color:var(--text-muted); margin-left:6px">${escapeHtml(n.date || "")}</span>
            <h4 style="margin-top:6px; font-size:1rem">${n.pinned ? "📌 " : ""}${escapeHtml(n.title)}</h4>
          </div>
          <div class="btn-row">
            <button class="btn btn-sm" onclick="togglePinNote('${n.id}')">${n.pinned ? "Sabiti Kaldır" : "📌 Sabitle"}</button>
            <button class="btn btn-sm btn-danger" onclick="deleteNote('${n.id}')">Sil</button>
          </div>
        </div>
        <div class="note-body">${escapeHtml(n.body)}</div>
      </div>`
        )
        .join("") || `<div class="note-item"><p style="color:var(--text-muted)">Bu derse ait kişisel not bulunmuyor.</p></div>`;
  }

  window.setNotesFilter = function (cid) {
    notesFilter = cid;
    renderNotesAndCards();
  };

  window.addPersonalNote = function (e) {
    e.preventDefault();
    const course = document.getElementById("noteCourse").value;
    const title = document.getElementById("noteTitle").value.trim();
    const body = document.getElementById("noteBody").value.trim();
    if (!title || !body) {
      showToast("Lütfen başlık ve not içeriği yazın");
      return;
    }
    state.notes.unshift({
      id: "note-" + Date.now(),
      course,
      title,
      body,
      pinned: false,
      date: new Date().toLocaleDateString("tr-TR")
    });
    saveState();
    document.getElementById("noteTitle").value = "";
    document.getElementById("noteBody").value = "";
    renderNotesAndCards();
    showToast("Not kaydedildi!");
  };

  window.togglePinNote = function (id) {
    const n = state.notes.find((x) => x.id === id);
    if (n) {
      n.pinned = !n.pinned;
      saveState();
      renderNotesAndCards();
    }
  };

  window.deleteNote = function (id) {
    state.notes = state.notes.filter((x) => x.id !== id);
    saveState();
    renderNotesAndCards();
    showToast("Not silindi");
  };

  window.exportUserData = function () {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "final_calisma_yedek.json";
    a.click();
    showToast("Notlar ve ilerleme indirildi!");
  };

  window.importUserData = function (input) {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed && typeof parsed === "object") {
          state = {
            theme: parsed.theme || state.theme,
            themeVersion: parsed.themeVersion || state.themeVersion,
            answered: parsed.answered || {},
            favorites: parsed.favorites || [],
            notes: Array.isArray(parsed.notes) ? parsed.notes : state.notes,
            completedUygulama: Array.isArray(parsed.completedUygulama) ? parsed.completedUygulama : state.completedUygulama,
            uygulamaNotes: parsed.uygulamaNotes && typeof parsed.uygulamaNotes === "object" ? parsed.uygulamaNotes : state.uygulamaNotes
          };
          saveState();
          applyTheme();
          renderDashboard();
          renderNotesAndCards();
          showToast("Yedek başarıyla yüklendi!");
        }
      } catch (err) {
        showToast("Geçersiz yedek dosyası!");
      }
    };
    reader.readAsText(file);
  };

  window.resetProgress = function () {
    if (!confirm("Çözülen soru istatistiklerini sıfırlamak istediğinize emin misiniz? (Notlarınız silinmez)")) return;
    state.answered = {};
    saveState();
    renderDashboard();
    showToast("Test istatistikleri sıfırlandı");
  };

  // Interactive Lab (Logic Gates + Circuit Calculator)
  let bits = { A: 1, B: 0, C: 1 };
  window.toggleBit = function (name) {
    bits[name] = bits[name] ? 0 : 1;
    updateLogicLab();
  };

  function updateLogicLab() {
    ["A", "B", "C"].forEach((k) => {
      const btn = document.getElementById("bit" + k);
      if (!btn) return;
      btn.textContent = `${k} = ${bits[k]}`;
      btn.classList.toggle("on", bits[k] === 1);
    });

    const A = bits.A, B = bits.B, C = bits.C;
    const gates = [
      { label: "AND (A · B)", val: A & B },
      { label: "OR (A + B)", val: A | B },
      { label: "NOT A (A')", val: A ? 0 : 1 },
      { label: "NAND (A · B)'", val: (A & B) ? 0 : 1 },
      { label: "NOR (A + B)'", val: (A | B) ? 0 : 1 },
      { label: "(A · B) + C", val: (A & B) | C },
      { label: "(A + B) · C'", val: (A | B) & (C ? 0 : 1) },
      { label: "A' · B · C'", val: (A ? 0 : 1) & B & (C ? 0 : 1) }
    ];

    const out = document.getElementById("gateOutputs");
    if (out) {
      out.innerHTML = gates
        .map(
          (g) => `
        <div class="gate-box">
          <span><strong>${g.label}</strong></span>
          <span class="led ${g.val ? "high" : ""}">${g.val}</span>
        </div>`
        )
        .join("");
    }
  }

  window.calcCircuit = function () {
    const mode = document.getElementById("circMode").value;
    const V = parseFloat(document.getElementById("circV").value) || 0;
    const rawR = [
      parseFloat(document.getElementById("circR1").value),
      parseFloat(document.getElementById("circR2").value),
      parseFloat(document.getElementById("circR3").value)
    ].filter((x) => !isNaN(x) && x > 0);

    const box = document.getElementById("circResult");
    if (rawR.length === 0) {
      box.innerHTML = "Lütfen en az bir pozitif direnç değeri girin.";
      return;
    }

    if (mode === "parallel") {
      const invSum = rawR.reduce((acc, r) => acc + 1 / r, 0);
      const req = 1 / invSum;
      const itot = V / req;
      const branches = rawR.map((r, i) => `I${i + 1} = ${V}/${r} = ${(V / r).toFixed(2)} A`).join(" · ");
      box.innerHTML = `
        <div><strong>Eşdeğer Direnç (R_eş):</strong> ${req.toFixed(3)} Ω</div>
        <div><strong>Ana Kol Toplam Akımı (I_T):</strong> ${itot.toFixed(3)} A</div>
        <div style="margin-top:6px; color:var(--text-muted)"><strong>Kol Akımları:</strong> ${branches}</div>`;
    } else {
      const req = rawR.reduce((acc, r) => acc + r, 0);
      const itot = V / req;
      const drops = rawR.map((r, i) => `V${i + 1} = ${(itot * r).toFixed(2)} V`).join(" · ");
      box.innerHTML = `
        <div><strong>Eşdeğer Direnç (R_eş):</strong> ${req.toFixed(3)} Ω</div>
        <div><strong>Devre Akımı (I):</strong> ${itot.toFixed(3)} A</div>
        <div style="margin-top:6px; color:var(--text-muted)"><strong>Gerilim Düşümleri:</strong> ${drops}</div>`;
    }
  };

  // Devre Uygulamaları (Çözümsüz Açık Uçlu Çalışma Soruları)
  let uygWeekFilter = "all";
  let uygOnlyPending = false;
  let openScratchpads = {};

  function getWeekLabel(weekId) {
    const w = UYG.weeks.find((x) => x.id === weekId);
    return w ? w.label : weekId;
  }

  function renderUygulamalar() {
    const total = UYG.items.length;
    const doneCount = UYG.items.filter((it) => state.completedUygulama.includes(it.id)).length;
    const progBadge = document.getElementById("uygProgressBadge");
    if (progBadge) {
      progBadge.textContent = `${doneCount} / ${total} tamamlandı`;
    }

    const pendingBtn = document.getElementById("uygOnlyPendingBtn");
    if (pendingBtn) {
      pendingBtn.classList.toggle("active", uygOnlyPending);
    }

    const bossCount = UYG.items.filter((it) => it.boss).length;
    const pills = document.getElementById("uygWeekPills");
    if (pills) {
      const opts = [
        { id: "all", label: `Tümü (${total})` },
        ...UYG.weeks.map((w) => ({ id: w.id, label: `${w.short} (${w.count})` })),
        { id: "boss", label: `👾 Bölüm Sonu (${bossCount})` }
      ];
      pills.innerHTML = opts
        .map(
          (o) =>
            `<button class="pill ${uygWeekFilter === o.id ? "active" : ""}" onclick="setUygWeekFilter('${o.id}')">${escapeHtml(o.label)}</button>`
        )
        .join("");
    }

    const searchInput = document.getElementById("uygSearch");
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();

    const filtered = UYG.items.filter((it) => {
      if (uygWeekFilter === "boss" && !it.boss) return false;
      if (uygWeekFilter !== "all" && uygWeekFilter !== "boss" && it.week !== uygWeekFilter) return false;
      if (uygOnlyPending && state.completedUygulama.includes(it.id)) return false;
      if (query) {
        const hay = [
          it.label,
          it.title,
          it.prompt || "",
          it.formulaHtml ? it.formulaHtml.replace(/<[^>]+>/g, "") : "",
          (it.inputs || []).join(" "),
          (it.tasks || []).join(" "),
          getWeekLabel(it.week)
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const container = document.getElementById("uygulamaContainer");
    if (!container) return;

    if (filtered.length === 0) {
      container.innerHTML = `<div class="summary-card"><p style="color:var(--text-muted)">Bu filtrede görüntülenecek uygulama sorusu bulunamadı.</p></div>`;
      return;
    }

    container.innerHTML = filtered
      .map((it) => {
        const isDone = state.completedUygulama.includes(it.id);
        const isPadOpen = Boolean(openScratchpads[it.id]);
        const myNote = state.uygulamaNotes[it.id] || "";
        const cardCls = `uyg-card${isDone ? " completed" : ""}${it.boss ? " boss" : ""}`;

        const promptHtml = it.prompt ? `<div class="uyg-prompt">${formatRichText(it.prompt)}</div>` : "";
        const formulaHtml = it.formulaHtml ? `<div class="formula-box">${it.formulaHtml}</div>` : "";
        const inputsHtml =
          it.inputs && it.inputs.length
            ? `<div class="input-chips">${it.inputs.map((inp) => `<span class="input-chip">${escapeHtml(inp)}</span>`).join("")}</div>`
            : "";
        const svgHtml = it.svgKey ? `<div class="circuit-svg-box">${UYG.renderSvg(it.svgKey)}</div>` : "";

        const varTableHtml =
          it.varTable && it.varTable.length
            ? `<div class="uyg-table-wrap">
                <table class="uyg-table">
                  <thead>
                    <tr>
                      <th>Değişken</th>
                      <th>Açıklama</th>
                      <th>1 Durumu</th>
                      <th>0 Durumu</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${it.varTable
                      .map(
                        (row) =>
                          `<tr><td><strong>${escapeHtml(row[0])}</strong></td><td>${escapeHtml(row[1])}</td><td>${escapeHtml(row[2])}</td><td>${escapeHtml(row[3])}</td></tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>`
            : "";

        const truthTableHtml = it.truthTable
          ? `<div class="uyg-table-wrap">
              <table class="uyg-table truth-table">
                <thead>
                  <tr>${it.truthTable.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${it.truthTable.rows
                    .map(
                      (row) =>
                        `<tr>${row
                          .map((cell) =>
                            cell === "" ? `<td class="blank-cell">……</td>` : `<td>${escapeHtml(cell)}</td>`
                          )
                          .join("")}</tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>`
          : "";

        const tasksHtml =
          it.tasks && it.tasks.length
            ? `<div class="uyg-tasks">
                <div class="uyg-tasks-title">İstenenler</div>
                <ul>${it.tasks.map((t) => `<li>${formatRichText(t)}</li>`).join("")}</ul>
              </div>`
            : "";

        return `
        <article class="${cardCls}" id="${escapeHtml(it.id)}">
          <div class="uyg-head">
            <div>
              <div class="uyg-badges">
                <span class="badge badge-devre">${escapeHtml(getWeekLabel(it.week))}</span>
                <span class="badge">${escapeHtml(it.label)}</span>
                ${it.boss ? `<span class="badge badge-boss">👾 Bölüm Sonu Canavarı</span>` : ""}
                ${isDone ? `<span class="badge badge-done">✅ Tamamlandı</span>` : ""}
              </div>
              <h3>${escapeHtml(it.title)}</h3>
            </div>
            <button class="btn btn-sm ${isDone ? "" : "btn-devre"}" onclick="toggleUygComplete('${escapeHtml(it.id)}')">
              ${isDone ? "↩ Geri Al" : "✓ Çözdüm / Tamamlandı"}
            </button>
          </div>

          ${promptHtml}
          ${formulaHtml}
          ${inputsHtml}
          ${svgHtml}
          ${varTableHtml}
          ${truthTableHtml}
          ${tasksHtml}

          <div class="uyg-actions">
            <div class="btn-row">
              <button class="btn btn-sm" onclick="toggleUygScratchpad('${escapeHtml(it.id)}')">
                ${isPadOpen ? "🙈 Çalışma Alanını Gizle" : myNote ? "✏️ Çalışma Notumu Aç (Dolu)" : "✏️ Çözüm Çalışma Alanı"}
              </button>
              <button class="btn btn-sm" onclick="switchView('lab')">⚡ Devre Lab'da Dene</button>
            </div>
            <span style="font-size:0.76rem; color:var(--text-muted)">Çözümsüz açık uçlu uygulama</span>
          </div>

          <div class="uyg-scratchpad ${isPadOpen ? "open" : ""}" id="pad-${escapeHtml(it.id)}">
            <label class="field-label" for="ta-${escapeHtml(it.id)}">Kendi Çözüm / Taslak Notun (otomatik tarayıcıya kaydedilir)</label>
            <textarea id="ta-${escapeHtml(it.id)}" class="textarea-input" placeholder="Adım adım kendi çözümünü veya bulduğun sonucu buraya yaz..." oninput="saveUygScratchNote('${escapeHtml(it.id)}', this.value)">${escapeHtml(myNote)}</textarea>
            <div class="btn-row">
              <button class="btn btn-sm btn-primary" onclick="copyUygToPersonalNotes('${escapeHtml(it.id)}')">📝 Notlarıma Kopyala</button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  window.setUygWeekFilter = function (weekId) {
    uygWeekFilter = weekId;
    renderUygulamalar();
  };

  window.toggleUygOnlyPending = function () {
    uygOnlyPending = !uygOnlyPending;
    renderUygulamalar();
  };

  window.toggleUygComplete = function (id) {
    const idx = state.completedUygulama.indexOf(id);
    if (idx >= 0) {
      state.completedUygulama.splice(idx, 1);
      showToast("Tamamlandı işareti kaldırıldı");
    } else {
      state.completedUygulama.push(id);
      showToast("Tebrikler! Uygulama tamamlandı ✓");
    }
    saveState();
    renderUygulamalar();
  };

  window.toggleUygScratchpad = function (id) {
    openScratchpads[id] = !openScratchpads[id];
    const pad = document.getElementById("pad-" + id);
    if (pad) {
      pad.classList.toggle("open", openScratchpads[id]);
      if (openScratchpads[id]) {
        const ta = document.getElementById("ta-" + id);
        if (ta) ta.focus();
      }
    } else {
      renderUygulamalar();
    }
  };

  window.saveUygScratchNote = function (id, value) {
    if (!state.uygulamaNotes || typeof state.uygulamaNotes !== "object") {
      state.uygulamaNotes = {};
    }
    if (value && value.trim()) {
      state.uygulamaNotes[id] = value;
    } else {
      delete state.uygulamaNotes[id];
    }
    saveState();
  };

  function formulaHtmlToPlainText(html) {
    if (!html) return "";
    // Convert <span class="ov...">inner</span> from innermost to outermost into (inner)'
    let s = html;
    let prev;
    const re = /<span\s+class="ov[^"]*">((?:(?!<span\s).)*?)<\/span>/g;
    do {
      prev = s;
      s = s.replace(re, (_, inner) => {
        const trimmed = inner.trim();
        return /^[\[(].*[\])]$/.test(trimmed) || /^[A-Z]$/.test(trimmed)
          ? `${trimmed}'`
          : `(${trimmed})'`;
      });
    } while (s !== prev);
    return s.replace(/<[^>]+>/g, "");
  }

  window.copyUygToPersonalNotes = function (id) {
    const it = UYG.items.find((x) => x.id === id);
    if (!it) return;
    const myNote = (state.uygulamaNotes && state.uygulamaNotes[id]) || "";
    const parts = [];
    if (it.prompt) parts.push(`Soru: ${it.prompt}`);
    if (it.formulaHtml) parts.push(`İfade: ${formulaHtmlToPlainText(it.formulaHtml)}`);
    if (it.inputs && it.inputs.length) parts.push(`Girişler: ${it.inputs.join(", ")}`);
    if (it.tasks && it.tasks.length) parts.push(`İstenenler:\n- ${it.tasks.join("\n- ")}`);
    if (myNote.trim()) {
      parts.push(`\nKendi Çözüm Notum:\n${myNote.trim()}`);
    } else {
      parts.push("\nKendi Çözüm Notum: (Henüz eklenmedi)");
    }
    state.notes.unshift({
      id: "note-" + Date.now(),
      course: "devre",
      title: `${getWeekLabel(it.week)} · ${it.label} (${it.title})`,
      body: parts.join("\n"),
      pinned: false,
      date: new Date().toLocaleDateString("tr-TR")
    });
    saveState();
    showToast("Soru ve taslak notun Notlarıma kopyalandı 📝");
  };

  window.resetUygProgress = function () {
    if (!confirm("Uygulama sorularındaki 'tamamlandı' işaretlerini sıfırlamak istediğinize emin misiniz? (Yazdığınız taslak notlar silinmez)")) return;
    state.completedUygulama = [];
    saveState();
    renderUygulamalar();
    showToast("Tamamlandı işaretleri sıfırlandı");
  };

  // Keyboard support in Quiz
  document.addEventListener("keydown", (e) => {
    if (currentView !== "quiz" || !activeQuiz) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    const key = e.key.toUpperCase();
    if (["A", "B", "C", "D", "E"].includes(key)) selectOption(key);
    if (["1", "2", "3", "4", "5"].includes(key)) selectOption(["A", "B", "C", "D", "E"][parseInt(key, 10) - 1]);
    if (e.key === "ArrowRight") nextOrFinishQuestion();
    if (e.key === "ArrowLeft") prevQuestion();
  });

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });
    document.getElementById("summarySearch").addEventListener("input", renderSummaries);
    const uygSearchEl = document.getElementById("uygSearch");
    if (uygSearchEl) uygSearchEl.addEventListener("input", renderUygulamalar);
    document.getElementById("quizCourseSelect").addEventListener("change", populateTopicSelect);

    populateTopicSelect();
    renderDashboard();
    updateLogicLab();
    calcCircuit();
  });
})();
