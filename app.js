(function () {
  const STORAGE_KEY = "phil_bible_academy_v1";

  const state = Object.assign(
    {
      lang: "hu",
      theme: "dark",
      view: "home",
      chapterId: "ch1",
      completedChapters: [],
      solvedTheses: [],
      readBooks: [],
      quizAnswers: {},
      beginnerHighlight: true,
      labsPartFilter: "all"
    },
    (() => {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; }
    })()
  );

  let activeCleanups = [];

  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }
  function t(key) { return (window.PHIL.i18n[state.lang] && window.PHIL.i18n[state.lang][key]) || key; }
  function L(obj) { if (!obj) return ""; if (typeof obj === "string") return obj; return obj[state.lang] || obj.en || obj.hu || ""; }
  function cleanupSims() { activeCleanups.forEach((fn) => { try { if (typeof fn === "function") fn(); } catch {} }); activeCleanups = []; }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀" : "☾";
  }

  function applyBeginnerHighlight() {
    document.body.classList.toggle("hide-beginner-highlight", !state.beginnerHighlight);
    const cb = document.getElementById("beginnerHighlightToggle");
    if (cb) cb.checked = state.beginnerHighlight;
  }

  function updateProgressPill() {
    const total = window.PHIL.chapters.length;
    const done = state.completedChapters.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const el = document.getElementById("progressText");
    if (el) el.textContent = `${pct}% (${done}/${total})`;
  }

  function updateChromeText() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    const search = document.getElementById("globalSearch");
    if (search) search.placeholder = t("searchPlaceholder");
    document.querySelectorAll(".lang-btn").forEach((b) => { b.classList.toggle("active", b.dataset.lang === state.lang); });
    updateProgressPill();
  }

  function closeMobileSidebar() { const sb = document.getElementById("sidebar"); if (sb) sb.classList.remove("open"); }

  function jumpToChapter(chId, secId) {
    state.view = "chapter"; state.chapterId = chId; saveState(); closeMobileSidebar(); renderAll();
    if (secId) {
      setTimeout(() => { const el = document.getElementById(secId); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function renderSidebar() {
    document.querySelectorAll(".sidebar .nav-item[data-view]").forEach((b) => { b.classList.toggle("active", state.view === b.dataset.view); });
    const nav = document.getElementById("chapterNav");
    nav.innerHTML = "";
    let lastPart = null;
    window.PHIL.chapters.forEach((ch) => {
      if (ch.part && ch.part !== lastPart) {
        lastPart = ch.part;
        const pObj = (window.PHIL.parts || []).find((p) => p.id === ch.part);
        const div = document.createElement("div");
        div.className = "part-divider";
        div.textContent = pObj ? L(pObj.short) : ch.part;
        nav.appendChild(div);
      }
      const isDone = state.completedChapters.includes(ch.id);
      const isActive = state.view === "chapter" && state.chapterId === ch.id;
      const btn = document.createElement("button");
      btn.className = `nav-item ${isActive ? "active" : ""} ${isDone ? "completed" : ""}`;
      btn.innerHTML = `<span class="nav-icon">${ch.num}</span><span class="nav-label">${L(ch.shortTitle)}</span><span class="nav-badge">${isDone ? "✓" : ch.sections.length}</span>`;
      btn.addEventListener("click", () => jumpToChapter(ch.id));
      nav.appendChild(btn);

      if (isActive) {
        const sub = document.createElement("div");
        sub.className = "sub-nav";
        ch.sections.forEach((sec) => {
          const sb = document.createElement("button");
          sb.className = "sub-nav-btn";
          const title = L(sec.title);
          sb.textContent = `${sec.num} ${title.slice(0, 32)}${title.length > 32 ? "…" : ""}`;
          sb.addEventListener("click", () => {
            closeMobileSidebar();
            const target = document.getElementById(sec.id);
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          sub.appendChild(sb);
        });
        nav.appendChild(sub);
      }
    });
  }

  function renderHome(main) {
    const simCount = Object.keys(window.PHIL.simulators || {}).length;
    const bCount = (window.PHIL.books || []).length;
    const tCount = (window.PHIL.theses || []).length;
    const aCount = (window.PHIL.conceptAtlas || []).length;

    main.innerHTML = `
      <section class="hero">
        <div class="hero-eyebrow">${t("heroEyebrow")}</div>
        <h1>${t("heroTitle")}</h1>
        <p>${t("heroLead")}</p>
        <div class="hero-stats">
          <div class="stat-chip"><strong>${window.PHIL.chapters.length}</strong><span>${t("statChapters")}</span></div>
          <div class="stat-chip"><strong>${bCount}</strong><span>${t("statBooks")}</span></div>
          <div class="stat-chip"><strong>${simCount}</strong><span>${t("statLabs")}</span></div>
          <div class="stat-chip"><strong>${tCount}</strong><span>${t("statTheses")}</span></div>
          <div class="stat-chip"><strong>${aCount}+</strong><span>${t("statConcepts")}</span></div>
          <div class="stat-chip"><strong>HU / EN / 中文</strong><span>${t("statLangs")}</span></div>
        </div>
        <div class="btn-row">
          <button class="primary-btn" id="heroStart">${t("startCourse")}</button>
          <button class="secondary-btn" id="heroBooks">${t("openBooks")}</button>
          <button class="secondary-btn" id="heroLabs">${t("openLabs")}</button>
          <button class="secondary-btn" id="heroTheses">${t("openTheses")}</button>
          <button class="ghost-btn" id="heroAtlas">${t("openAtlas")}</button>
        </div>
      </section>
      <h2 style="margin:0 0 10px;font-family:var(--font-serif);font-size:21px;">${t("roadmapTitle")}</h2>
      <div id="homeRoadmap"></div>
    `;

    main.querySelector("#heroStart").addEventListener("click", () => jumpToChapter("ch1"));
    main.querySelector("#heroBooks").addEventListener("click", () => { state.view = "books"; saveState(); renderAll(); window.scrollTo(0, 0); });
    main.querySelector("#heroLabs").addEventListener("click", () => { state.view = "labs"; saveState(); renderAll(); window.scrollTo(0, 0); });
    main.querySelector("#heroTheses").addEventListener("click", () => { state.view = "theses"; saveState(); renderAll(); window.scrollTo(0, 0); });
    main.querySelector("#heroAtlas").addEventListener("click", () => { state.view = "atlas"; saveState(); renderAll(); window.scrollTo(0, 0); });

    const container = main.querySelector("#homeRoadmap");
    (window.PHIL.parts || []).forEach((part) => {
      const partCh = window.PHIL.chapters.filter((c) => c.part === part.id);
      if (!partCh.length) return;
      const h = document.createElement("div");
      h.className = "part-section-title";
      h.textContent = L(part.title);
      container.appendChild(h);

      const grid = document.createElement("div");
      grid.className = "card-grid";
      partCh.forEach((ch) => {
        const done = state.completedChapters.includes(ch.id);
        const card = document.createElement("div");
        card.className = "card clickable";
        card.innerHTML = `<span class="card-tag ${ch.tagColor || ""}">${t("chapterLabel")} ${ch.num} ${done ? "• ✓" : ""}</span><h3>${L(ch.title)}</h3><p>${L(ch.lead)}</p>`;
        card.addEventListener("click", () => jumpToChapter(ch.id));
        grid.appendChild(card);
      });
      container.appendChild(grid);
    });
  }

  function createSimBox(simId) {
    const sim = window.PHIL.simulators[simId];
    if (!sim) return document.createElement("div");
    const box = document.createElement("div");
    box.className = "sim-box";
    box.innerHTML = `
      <div class="sim-header">
        <div class="sim-title-group">
          <span class="sim-pill">${t("interactiveLabTag")}</span>
          <h3 class="sim-title">${L(sim.title)}</h3>
        </div>
      </div>
      <p class="sim-desc">${L(sim.desc)}</p>
      <div class="sim-body"></div>
    `;
    const body = box.querySelector(".sim-body");
    try {
      const cleanup = sim.mount(body, state.lang, { jumpToChapter });
      if (typeof cleanup === "function") activeCleanups.push(cleanup);
    } catch (err) {
      body.innerHTML = `<div class="callout warning"><div class="callout-title">Simulator Error</div><div>${String(err)}</div></div>`;
    }
    return box;
  }

  function renderBookCards(booksList, container) {
    container.innerHTML = "";
    booksList.forEach((bk) => {
      const isRead = state.readBooks.includes(bk.id);
      const card = document.createElement("div");
      card.className = `book-card ${isRead ? "read" : ""}`;
      card.innerHTML = `
        <div class="q-meta">
          <span class="pill topic">${bk.era}</span>
          <span class="pill firm">${bk.year}</span>
          <span class="pill diff">${bk.field}</span>
          ${isRead ? `<span class="pill solved">${t("bookKnown")} ✓</span>` : ""}
        </div>
        <div class="book-author">${bk.author}</div>
        <h3 class="book-title">${L(bk.title)}</h3>
        <div class="book-orig">${bk.origTitle}</div>
        <p class="book-thesis">${L(bk.thesis)}</p>
        <div class="book-exam"><strong>${t("examRelevance")}:</strong> ${L(bk.examTip)}</div>
        <div class="book-footer">
          <button class="ghost-btn small read-toggle">${isRead ? t("bookKnown") + " ✓" : t("markBookKnown")}</button>
          <button class="ghost-btn small ch-jump">${bk.chapter.toUpperCase()} →</button>
        </div>
      `;
      card.querySelector(".read-toggle").addEventListener("click", () => {
        const idx = state.readBooks.indexOf(bk.id);
        if (idx === -1) state.readBooks.push(bk.id); else state.readBooks.splice(idx, 1);
        saveState();
        renderBookCards(booksList, container);
        const pill = document.getElementById("booksReadPill");
        if (pill) pill.textContent = `${t("bookKnown")}: ${state.readBooks.length} / ${(window.PHIL.books || []).length}`;
      });
      card.querySelector(".ch-jump").addEventListener("click", () => jumpToChapter(bk.chapter));
      container.appendChild(card);
    });
  }

  function renderBooksView(main) {
    const items = window.PHIL.books || [];
    const allTag = t("allTopics");
    const eras = [allTag, ...Array.from(new Set(items.map((b) => b.era)))];
    let selectedEra = eras[0], queryText = "";

    main.innerHTML = `
      <div class="chapter-header">
        <div>
          <span class="card-tag">${t("booksTag")}</span>
          <h1>${t("booksViewTitle")}</h1>
          <p class="chapter-lead">${t("booksViewLead")}</p>
        </div>
        <div class="progress-pill" id="booksReadPill">${t("bookKnown")}: ${state.readBooks.length} / ${items.length}</div>
      </div>
      <div class="sim-controls" style="margin-bottom:10px;">
        <div class="ctrl" style="flex:1;min-width:220px;"><input type="search" id="bookSearch" placeholder="${t("searchBooks")}" /></div>
      </div>
      <div class="q-filters" id="bookFilters"></div>
      <div class="card-grid" id="bookGrid"></div>
    `;

    const filtersEl = main.querySelector("#bookFilters");
    const gridEl = main.querySelector("#bookGrid");
    const searchEl = main.querySelector("#bookSearch");

    function renderFilters() {
      filtersEl.innerHTML = eras.map((e) => `<button class="sim-tab ${e === selectedEra ? "active" : ""}" data-e="${e}">${e}</button>`).join("");
      filtersEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { selectedEra = b.dataset.e; renderFilters(); renderGrid(); }));
    }
    function renderGrid() {
      const q = queryText.trim().toLowerCase();
      const filtered = items.filter((b) => {
        if (selectedEra !== allTag && b.era !== selectedEra) return false;
        if (!q) return true;
        return b.author.toLowerCase().includes(q) || b.origTitle.toLowerCase().includes(q) || b.field.toLowerCase().includes(q) || L(b.title).toLowerCase().includes(q) || L(b.thesis).toLowerCase().includes(q) || L(b.examTip).toLowerCase().includes(q);
      });
      renderBookCards(filtered, gridEl);
    }
    searchEl.addEventListener("input", (e) => { queryText = e.target.value; renderGrid(); });
    renderFilters(); renderGrid();
  }

  function renderLabsHub(main) {
    const simIds = Object.keys(window.PHIL.simulators || {});
    const cats = [
      { id: "all", label: { hu: `Összes (${simIds.length})`, en: `All (${simIds.length})`, zh: `全部 (${simIds.length})` } },
      { id: "ancient", label: { hu: "I. Ókor, Kelet & Középkor", en: "I. Ancient, World & Medieval", zh: "I. 古代、东方与中世纪" } },
      { id: "modern", label: { hu: "II. Újkor, Kant & 19. Század", en: "II. Early Modern, Kant & 19th C.", zh: "II. 近代、康德与19世纪" } },
      { id: "contemporary", label: { hu: "III. Logika, Tudomány & Kontinentális", en: "III. Logic, Science & Continental", zh: "III. 逻辑、科学与欧陆哲学" } },
      { id: "systematic", label: { hu: "IV. Etika, Igazságosság, Elme & Szigorlat", en: "IV. Ethics, Justice, Mind & Exam", zh: "IV. 伦理、正义、心灵与综合考" } }
    ];

    main.innerHTML = `
      <div class="chapter-header">
        <div>
          <span class="card-tag emerald">${t("interactiveLabTag")}</span>
          <h1>${t("labsHubTitle")}</h1>
          <p class="chapter-lead">${t("labsHubLead")}</p>
        </div>
      </div>
      <div class="sim-tabs" id="labsCatTabs"></div>
      <div id="labsContainer"></div>
    `;
    const tabsEl = main.querySelector("#labsCatTabs");
    const wrap = main.querySelector("#labsContainer");

    function renderList() {
      cleanupSims();
      tabsEl.innerHTML = cats.map((c) => `<button class="sim-tab ${state.labsPartFilter === c.id ? "active" : ""}" data-cat="${c.id}">${L(c.label)}</button>`).join("");
      tabsEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { state.labsPartFilter = b.dataset.cat; saveState(); renderList(); }));
      wrap.innerHTML = "";
      simIds.forEach((simId) => {
        const sim = window.PHIL.simulators[simId];
        if (state.labsPartFilter !== "all" && sim.category !== state.labsPartFilter) return;
        const box = createSimBox(simId);
        if (sim.chapter && sim.chapter !== "all") {
          const jumpBtn = document.createElement("button");
          jumpBtn.className = "ghost-btn small";
          jumpBtn.textContent = `${t("openInChapter")} (${sim.chapter.toUpperCase()})`;
          jumpBtn.addEventListener("click", () => jumpToChapter(sim.chapter));
          box.querySelector(".sim-header").appendChild(jumpBtn);
        }
        wrap.appendChild(box);
      });
    }
    renderList();
  }

  function createThesisBankBlock() {
    const wrap = document.createElement("div");
    const items = window.PHIL.theses || [];
    const allTag = t("allTopics");
    const groups = [allTag, ...Array.from(new Set(items.map((q) => q.group)))];
    let selectedGroup = groups[0], queryText = "";

    wrap.innerHTML = `
      <div class="sim-controls" style="margin-bottom:10px;">
        <div class="ctrl" style="flex:1;min-width:220px;"><input type="search" id="thesisSearch" placeholder="${t("searchTheses")}" /></div>
        <div class="progress-pill" id="thesisSolvedPill">0 / ${items.length}</div>
      </div>
      <div class="q-filters" id="qFilters"></div>
      <div id="qList"></div>
    `;
    const filtersEl = wrap.querySelector("#qFilters"), listEl = wrap.querySelector("#qList"), searchEl = wrap.querySelector("#thesisSearch"), solvedPill = wrap.querySelector("#thesisSolvedPill");

    function renderFilters() {
      filtersEl.innerHTML = groups.map((g) => `<button class="sim-tab ${g === selectedGroup ? "active" : ""}" data-g="${g}">${g}</button>`).join("");
      filtersEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { selectedGroup = b.dataset.g; renderFilters(); renderList(); }));
    }

    function renderList() {
      solvedPill.textContent = `${t("markSolved")}: ${state.solvedTheses.length} / ${items.length}`;
      const qL = queryText.trim().toLowerCase();
      const filtered = items.filter((item) => {
        if (selectedGroup !== allTag && item.group !== selectedGroup) return false;
        if (!qL) return true;
        return item.code.toLowerCase().includes(qL) || item.topic.toLowerCase().includes(qL) || item.books.toLowerCase().includes(qL) || L(item.prompt).toLowerCase().includes(qL) || L(item.solution).toLowerCase().includes(qL);
      });
      listEl.innerHTML = "";
      filtered.forEach((item) => {
        const isSolved = state.solvedTheses.includes(item.id);
        const card = document.createElement("div");
        card.className = "q-item";
        card.innerHTML = `
          <button class="q-summary" type="button">
            <div>
              <div class="q-meta">
                <span class="pill firm">${item.code}</span>
                <span class="pill topic">${item.topic}</span>
                <span class="pill diff">${item.books}</span>
                ${isSolved ? `<span class="pill solved">${t("markSolved")} ✓</span>` : ""}
              </div>
              <div class="q-prompt">${L(item.prompt)}</div>
            </div>
            <span style="font-size:18px;color:var(--text-muted);">▾</span>
          </button>
          <div class="q-body hidden">
            <div class="btn-row" style="margin-top:12px;">
              <button class="secondary-btn small hint-toggle">${t("showHint")}</button>
              <button class="primary-btn small sol-toggle">${t("showSolution")}</button>
              <button class="ghost-btn small solve-toggle">${isSolved ? t("completed") : t("markSolved")}</button>
              <button class="ghost-btn small ch-jump">${item.chapter.toUpperCase()} →</button>
            </div>
            <div class="q-hint hidden">${L(item.hint)}</div>
            <div class="q-solution hidden">${L(item.solution)}</div>
          </div>
        `;
        const body = card.querySelector(".q-body");
        card.querySelector(".q-summary").addEventListener("click", () => body.classList.toggle("hidden"));
        card.querySelector(".hint-toggle").addEventListener("click", () => card.querySelector(".q-hint").classList.toggle("hidden"));
        card.querySelector(".sol-toggle").addEventListener("click", () => card.querySelector(".q-solution").classList.toggle("hidden"));
        card.querySelector(".solve-toggle").addEventListener("click", () => {
          const idx = state.solvedTheses.indexOf(item.id);
          if (idx === -1) state.solvedTheses.push(item.id); else state.solvedTheses.splice(idx, 1);
          saveState(); renderList();
        });
        card.querySelector(".ch-jump").addEventListener("click", () => jumpToChapter(item.chapter));
        listEl.appendChild(card);
      });
    }
    searchEl.addEventListener("input", (e) => { queryText = e.target.value; renderList(); });
    renderFilters(); renderList();
    return wrap;
  }

  function createConceptAtlasBlock() {
    const wrap = document.createElement("div");
    const items = window.PHIL.conceptAtlas || [];
    const allLbl = t("allCategories");
    const cats = [allLbl, ...Array.from(new Set(items.map((x) => x.cat)))];
    let selectedCat = cats[0];

    wrap.innerHTML = `
      <div class="sim-controls" style="margin-bottom:10px;">
        <div class="ctrl" style="flex:1;min-width:220px;"><input type="search" id="atlasSearch" placeholder="${t("searchAtlas")}" /></div>
      </div>
      <div class="q-filters" id="atlasFilters" style="margin-bottom:12px;"></div>
      <div class="table-wrap">
        <table class="qtable">
          <thead><tr><th>${t("colConcept")}</th><th>${t("colCategory")}</th><th>${t("colThinker")}</th><th>${t("colMeaning")}</th><th>${t("colChapter")}</th></tr></thead>
          <tbody id="atlasBody"></tbody>
        </table>
      </div>
    `;
    const filtersEl = wrap.querySelector("#atlasFilters"), bodyEl = wrap.querySelector("#atlasBody"), searchEl = wrap.querySelector("#atlasSearch");

    function renderFilters() {
      filtersEl.innerHTML = cats.map((c) => `<button class="sim-tab ${c === selectedCat ? "active" : ""}" data-c="${c}">${c}</button>`).join("");
      filtersEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { selectedCat = b.dataset.c; renderFilters(); renderRows(); }));
    }
    function renderRows() {
      const q = (searchEl.value || "").trim().toLowerCase();
      const filtered = items.filter((it) => {
        if (selectedCat !== allLbl && it.cat !== selectedCat) return false;
        if (!q) return true;
        return it.cat.toLowerCase().includes(q) || L(it.name).toLowerCase().includes(q) || it.thinker.toLowerCase().includes(q) || it.orig.toLowerCase().includes(q) || L(it.meaning).toLowerCase().includes(q);
      });
      bodyEl.innerHTML = filtered.map((it) => `
        <tr>
          <td><b>${L(it.name)}</b><div style="font-size:12px;color:var(--text-muted);font-style:italic;margin-top:2px;">${it.orig}</div></td>
          <td><span class="pill topic">${it.cat}</span></td>
          <td><span class="math-inline">${it.thinker}</span></td>
          <td style="font-size:12.8px;">${L(it.meaning)}</td>
          <td><button class="ghost-btn small atlas-jump" data-ch="${it.ch}">${it.ch.toUpperCase()} →</button></td>
        </tr>
      `).join("");
      bodyEl.querySelectorAll(".atlas-jump").forEach((btn) => btn.addEventListener("click", () => jumpToChapter(btn.dataset.ch)));
    }
    searchEl.addEventListener("input", renderRows);
    renderFilters(); renderRows();
    return wrap;
  }

  function renderThesesView(main) {
    main.innerHTML = `<div class="chapter-header"><div><span class="card-tag amber">${t("thesesTag")}</span><h1>${t("thesesViewTitle")}</h1><p class="chapter-lead">${t("thesesViewLead")}</p></div></div>`;
    if (window.PHIL.simulators.examSimulatorLab) main.appendChild(createSimBox("examSimulatorLab"));
    main.appendChild(createThesisBankBlock());
  }

  function renderAtlasView(main) {
    main.innerHTML = `<div class="chapter-header"><div><span class="card-tag violet">${t("atlasTag")}</span><h1>${t("atlasViewTitle")}</h1><p class="chapter-lead">${t("atlasViewLead")}</p></div></div>`;
    if (window.PHIL.simulators.timelineNetworkLab) main.appendChild(createSimBox("timelineNetworkLab"));
    const sec = document.createElement("section");
    sec.className = "lesson-section";
    sec.innerHTML = `<h2><span class="sec-num">Φ</span> ${t("atlasTableHeading")}</h2>`;
    sec.appendChild(createConceptAtlasBlock());
    main.appendChild(sec);
  }

  function renderChapter(main) {
    const chIdx = window.PHIL.chapters.findIndex((c) => c.id === state.chapterId);
    const ch = window.PHIL.chapters[chIdx >= 0 ? chIdx : 0];
    const isDone = state.completedChapters.includes(ch.id);

    const header = document.createElement("div");
    header.className = "chapter-header";
    header.innerHTML = `
      <div>
        <span class="card-tag ${ch.tagColor || ""}">${t("chapterLabel")} ${ch.num} • ${ch.sourceBadge ? L(ch.sourceBadge) : ""}</span>
        <h1>${L(ch.title)}</h1>
        <p class="chapter-lead">${L(ch.lead)}</p>
      </div>
      <button class="${isDone ? "secondary-btn" : "primary-btn"}" id="toggleCompleteBtn">${isDone ? t("completed") : t("markComplete")}</button>
    `;
    main.appendChild(header);
    header.querySelector("#toggleCompleteBtn").addEventListener("click", () => {
      const idx = state.completedChapters.indexOf(ch.id);
      if (idx === -1) state.completedChapters.push(ch.id); else state.completedChapters.splice(idx, 1);
      saveState(); renderAll();
    });

    ch.sections.forEach((sec) => {
      const secEl = document.createElement("section");
      secEl.className = "lesson-section"; secEl.id = sec.id;
      secEl.innerHTML = `<h2><span class="sec-num">${sec.num}</span> ${L(sec.title)}</h2>`;

      sec.blocks.forEach((blk) => {
        if (blk.type === "html") {
          const div = document.createElement("div"); div.innerHTML = L(blk.content); secEl.appendChild(div);
        } else if (blk.type === "quote") {
          const q = document.createElement("blockquote");
          q.className = "quote-block";
          q.innerHTML = `“${L(blk.text)}”<span class="quote-author">— ${L(blk.author)}</span>`;
          secEl.appendChild(q);
        } else if (blk.type === "callout") {
          const box = document.createElement("div");
          const v = blk.variant || "beginner";
          box.className = `callout ${v}`;
          const map = { beginner: ["💡", "beginnerBox"], argument: ["⊢", "argumentBox"], theorem: ["∎", "argumentBox"], primary: ["▤", "primaryBox"], exam: ["★", "examBox"], warning: ["!", "warningBox"] };
          const [icon, key] = map[v] || ["💡", "beginnerBox"];
          box.innerHTML = `<div class="callout-title"><span>${icon}</span> ${blk.customTitle ? L(blk.customTitle) : t(key)}</div><div>${L(blk.content)}</div>`;
          secEl.appendChild(box);
        } else if (blk.type === "table") {
          const wrap = document.createElement("div"); wrap.className = "table-wrap";
          const headers = L(blk.headers), rows = L(blk.rows);
          wrap.innerHTML = `<table class="qtable"><thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
          secEl.appendChild(wrap);
        } else if (blk.type === "simulator") {
          secEl.appendChild(createSimBox(blk.simId));
        }
      });
      main.appendChild(secEl);
    });

    // Auto-append canonical books linked to this chapter
    const chBooks = (window.PHIL.books || []).filter((b) => b.chapter === ch.id);
    if (chBooks.length) {
      const bSec = document.createElement("section");
      bSec.className = "lesson-section";
      bSec.innerHTML = `<h2><span class="sec-num">▤</span> ${t("chapterBooksHeading")} (${chBooks.length})</h2><div class="card-grid" id="chBooksGrid"></div>`;
      renderBookCards(chBooks, bSec.querySelector("#chBooksGrid"));
      main.appendChild(bSec);
    }

    const footer = document.createElement("div");
    footer.className = "chapter-footer-nav";
    const prev = window.PHIL.chapters[chIdx - 1], next = window.PHIL.chapters[chIdx + 1];
    footer.innerHTML = `<div>${prev ? `<button class="secondary-btn" id="prevChBtn">${t("prevChapter")}: ${L(prev.shortTitle)}</button>` : ""}</div><div>${next ? `<button class="primary-btn" id="nextChBtn">${t("nextChapter")}: ${L(next.shortTitle)}</button>` : ""}</div>`;
    if (prev) footer.querySelector("#prevChBtn").addEventListener("click", () => jumpToChapter(prev.id));
    if (next) footer.querySelector("#nextChBtn").addEventListener("click", () => jumpToChapter(next.id));
    main.appendChild(footer);
  }

  function renderQuiz(main) {
    const qs = window.PHIL.quizzes || [];
    let correctCnt = 0;
    qs.forEach((q) => { if (state.quizAnswers[q.id] === q.correct) correctCnt++; });

    main.innerHTML = `
      <div class="chapter-header">
        <div><span class="card-tag violet">${t("quizTag")}</span><h1>${t("quizTitle")}</h1><p class="chapter-lead">${t("quizLead")}</p></div>
        <div class="btn-row"><div class="progress-pill">${t("quizScore")}: ${correctCnt} / ${qs.length}</div><button class="ghost-btn small" id="quizResetBtn">${t("quizReset")}</button></div>
      </div>
      <div id="quizList"></div>
    `;
    main.querySelector("#quizResetBtn").addEventListener("click", () => { state.quizAnswers = {}; saveState(); renderAll(); });

    const list = main.querySelector("#quizList");
    qs.forEach((q, idx) => {
      const picked = state.quizAnswers[q.id];
      const card = document.createElement("div");
      card.className = "quiz-card";
      const opts = L(q.options);
      card.innerHTML = `
        <div class="pill topic" style="margin-bottom:8px;">Q${idx + 1} • ${q.chapter.toUpperCase()}</div>
        <h3 style="margin:0 0 12px;font-family:var(--font-serif);font-size:17px;">${L(q.q)}</h3>
        <div class="quiz-options">${opts.map((o, oi) => {
          let cls = "quiz-opt";
          if (picked !== undefined) { if (oi === q.correct) cls += " correct"; else if (oi === picked) cls += " wrong"; }
          return `<button class="${cls}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${o}</button>`;
        }).join("")}</div>
        ${picked !== undefined ? `<div class="callout ${picked === q.correct ? "beginner" : "warning"}" style="margin-top:10px;"><div>${L(q.exp)}</div></div>` : ""}
      `;
      card.querySelectorAll(".quiz-opt").forEach((btn) => btn.addEventListener("click", () => { state.quizAnswers[q.id] = +btn.dataset.oi; saveState(); renderAll(); }));
      list.appendChild(card);
    });
  }

  function setupSearch() {
    const input = document.getElementById("globalSearch"), drop = document.getElementById("searchResults");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) { drop.classList.add("hidden"); return; }
      const hits = [];
      window.PHIL.chapters.forEach((ch) => {
        ch.sections.forEach((sec) => {
          const title = L(sec.title);
          if (title.toLowerCase().includes(q) || L(ch.title).toLowerCase().includes(q)) {
            hits.push({ title: `${sec.num} ${title}`, meta: L(ch.shortTitle), action: () => jumpToChapter(ch.id, sec.id) });
          }
        });
      });
      (window.PHIL.books || []).forEach((b) => {
        if (b.author.toLowerCase().includes(q) || b.origTitle.toLowerCase().includes(q) || L(b.title).toLowerCase().includes(q)) {
          hits.push({ title: `[BOOK] ${b.author}: ${L(b.title)}`, meta: `${b.era} • ${b.year}`, action: () => jumpToChapter(b.chapter) });
        }
      });
      Object.entries(window.PHIL.simulators || {}).forEach(([id, sim]) => {
        if (L(sim.title).toLowerCase().includes(q) || L(sim.desc).toLowerCase().includes(q)) {
          hits.push({ title: `[LAB] ${L(sim.title)}`, meta: (sim.chapter || "ALL").toUpperCase(), action: () => { if (sim.chapter && sim.chapter !== "all") jumpToChapter(sim.chapter); else { state.view = "labs"; saveState(); renderAll(); } } });
        }
      });
      (window.PHIL.conceptAtlas || []).forEach((a) => {
        if (L(a.name).toLowerCase().includes(q) || a.orig.toLowerCase().includes(q) || a.thinker.toLowerCase().includes(q)) {
          hits.push({ title: `[Φ] ${L(a.name)} (${a.thinker})`, meta: a.cat, action: () => jumpToChapter(a.ch) });
        }
      });
      (window.PHIL.theses || []).forEach((p) => {
        if (p.code.toLowerCase().includes(q) || p.topic.toLowerCase().includes(q) || L(p.prompt).toLowerCase().includes(q)) {
          hits.push({ title: `[${p.code}] ${L(p.prompt).slice(0, 72)}…`, meta: p.topic, action: () => { state.view = "theses"; saveState(); renderAll(); window.scrollTo(0, 0); } });
        }
      });

      if (!hits.length) drop.innerHTML = `<div style="padding:10px 12px;font-size:13px;color:var(--text-muted);">${t("noSearchResults")}</div>`;
      else {
        drop.innerHTML = "";
        hits.slice(0, 14).forEach((h) => {
          const btn = document.createElement("button");
          btn.className = "search-item";
          btn.innerHTML = `<span class="search-item-title">${h.title}</span><span class="search-item-meta">${h.meta}</span>`;
          btn.addEventListener("click", () => { drop.classList.add("hidden"); input.value = ""; h.action(); });
          drop.appendChild(btn);
        });
      }
      drop.classList.remove("hidden");
    });
    document.addEventListener("click", (e) => { if (!e.target.closest(".search-wrap")) drop.classList.add("hidden"); });
  }

  function renderAll() {
    cleanupSims(); applyTheme(); applyBeginnerHighlight(); updateChromeText(); renderSidebar();
    const main = document.getElementById("mainContent");
    main.innerHTML = "";
    if (state.view === "home") renderHome(main);
    else if (state.view === "books") renderBooksView(main);
    else if (state.view === "labs") renderLabsHub(main);
    else if (state.view === "theses") renderThesesView(main);
    else if (state.view === "atlas") renderAtlasView(main);
    else if (state.view === "quiz") renderQuiz(main);
    else renderChapter(main);
  }

  function init() {
    document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => { state.lang = b.dataset.lang; saveState(); renderAll(); }));
    document.getElementById("themeToggle").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; saveState(); renderAll(); });
    document.getElementById("brandHome").addEventListener("click", () => { state.view = "home"; saveState(); renderAll(); window.scrollTo(0, 0); });
    document.querySelectorAll(".sidebar .nav-item[data-view]").forEach((b) => b.addEventListener("click", () => { state.view = b.dataset.view; saveState(); closeMobileSidebar(); renderAll(); window.scrollTo(0, 0); }));
    document.getElementById("sidebarToggle").addEventListener("click", () => { document.getElementById("sidebar").classList.toggle("open"); });
    document.getElementById("beginnerHighlightToggle").addEventListener("change", (e) => { state.beginnerHighlight = e.target.checked; saveState(); applyBeginnerHighlight(); });
    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (confirm(t("confirmReset"))) { state.completedChapters = []; state.solvedTheses = []; state.readBooks = []; state.quizAnswers = {}; saveState(); renderAll(); }
    });
    setupSearch(); renderAll();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
