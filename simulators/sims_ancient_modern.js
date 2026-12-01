window.PHIL = window.PHIL || { chapters: [], simulators: {}, books: [], theses: [], conceptAtlas: [], quizzes: [], parts: [] };

(function () {
  function L(obj, lang) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.en || obj.hu || "";
  }

  function setupCanvas(canvas, w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.aspectRatio = `${w} / ${h}`;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function bgColor() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "#f8f5ee" : "#0b0e17";
  }
  function inkColor() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "#1f1b16" : "#f5f2eb";
  }
  function mutedColor() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "#6d6254" : "#98938a";
  }
  function gridColor() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "rgba(120,86,30,0.14)" : "rgba(212,162,76,0.16)";
  }

  window.PHIL._canvasUtils = { L, setupCanvas, bgColor, inkColor, mutedColor, gridColor };

  // 1. Plato's Cave, Divided Line & Aristotle 4 Causes
  window.PHIL.simulators.caveDialecticLab = {
    category: "ancient",
    chapter: "ch2",
    title: { hu: "Platón Barlangja, Osztott Vonala & Arisztotelész 4 Oka", en: "Plato's Cave, Divided Line & Aristotle's Four Causes", zh: "柏拉图洞穴、线段比喻与亚里士多德四因说" },
    desc: { hu: "Mozgasd a megismerési csúszkát az árnyékoktól (eikasia) a Jó Ideájáig (noesis), vagy válts Arisztotelész négy okára!", en: "Slide up Plato's Divided Line from shadows (eikasia) to the Form of the Good (noesis), or inspect Aristotle's Four Causes.", zh: "拖动认知滑块从洞穴阴影（想象）攀升至善的理念（纯粹理性），或切换检验亚里士多德四因说。" },
    mount(el, lang) {
      let stage = 0;
      let mode = "plato";
      const stages = [
        { name: "1. Eikasia (Árnyékok / Imagination)", realm: { hu: "Látható világ (Doxa)", en: "Visible Realm (Doxa)", zh: "可见世界（意见）" }, obj: { hu: "Árnyékok a barlang falán, tükröződések, médiaképek", en: "Shadows on the cave wall, reflections, unexamined hearsay", zh: "洞壁上的阴影、倒影与未经检验的传闻" }, desc: { hu: "A megkötözött fogoly az árnyékokat hiszi az egyetlen valóságnak.", en: "Chained prisoners mistake flickering shadows for reality itself.", zh: "被缚囚徒误将洞壁投影当作全部真实。" }, col: "#64748b" },
        { name: "2. Pistis (Érzéki tárgyak / Belief)", realm: { hu: "Látható világ (Doxa)", en: "Visible Realm (Doxa)", zh: "可见世界（意见）" }, obj: { hu: "A tűz előtt hordozott szobrok, fizikai fák, élőlények", en: "Physical artifacts carried before the fire, sensible objects", zh: "火光前被搬运的实物、具体感官对象" }, desc: { hu: "A fogoly kiszabadul és megfordul: látja, hogy az árnyékok csak tárgyak képmásai, de ezek még mindig mulandók.", en: "Unchained and turning around: sees physical objects casting shadows, yet still bound to change.", zh: "挣脱锁链回头看到实体，但实体仍处于生灭流变之中。" }, col: "#f59e0b" },
        { name: "3. Dianoia (Matematika / Discursive Thought)", realm: { hu: "Érthető világ (Episztémé)", en: "Intelligible Realm (Episteme)", zh: "可知世界（知识）" }, obj: { hu: "Geometriai tételek, háromszög fogalma, hipotézisek", en: "Mathematical entities, geometric proofs from hypotheses", zh: "几何图形、数学公理与演绎推论" }, desc: { hu: "Kilépve a barlangból a fájó szem előbb a tárgyak tiszta tükörképeit és a matematikai arányokat bírja nézni.", en: "Stepping outside, eyes adjust via mathematical reasoning that still relies on unexamined hypotheses.", zh: "走出洞穴初见日光，先借数学推理过渡到不变的抽象真理。" }, col: "#818cf8" },
        { name: "4. Noesis (Ideák & A Jó / Dialectic)", realm: { hu: "Érthető világ (Episztémé)", en: "Intelligible Realm (Episteme)", zh: "可知世界（知识）" }, obj: { hu: "Örök Ideák és a Nap = A Jó Ideája (feltétlen alap)", en: "Eternal Forms illuminated by the Sun = Form of the Good", zh: "永恒理念与太阳=善的理念（无条件终极根基）" }, desc: { hu: "A filozófus megpillantja a Napot (a Jó Ideáját), majd erkölcsi kötelessége visszatérni a barlangba a közösségért!", en: "Philosopher beholds the Sun (Form of the Good) and must descend back into the cave to guide the polis.", zh: "哲学家直视太阳（善的理念），并负有重返洞穴启迪城邦的责任。" }, col: "#d4a24c" }
      ];
      const objects4 = [
        { id: "statue", label: { hu: "Bronzszobor (Arisztotelész példája)", en: "Bronze Statue (Aristotle's classic)", zh: "青铜雕像（经典范例）" }, m: { hu: "Bronz (anyag)", en: "Bronze (matter)", zh: "青铜（质料）" }, f: { hu: "Athéné alakja / arányai", en: "Shape & structure of Athena", zh: "雅典娜的形态与结构" }, e: { hu: "A szobrász művészete & vésője", en: "The sculptor & chiseling craft", zh: "雕塑家及其雕刻技艺" }, t: { hu: "A polisz tisztelete / szépség", en: "Honoring the polis / civic beauty", zh: "纪念城邦与审美目的" } },
        { id: "acorn", label: { hu: "Makk → Tölgyfa (Biológia)", en: "Acorn → Oak Tree (Biology)", zh: "橡子 → 橡树（生命目的论）" }, m: { hu: "Szerves sejtek, DNS, tápanyag", en: "Organic tissue, nutrients", zh: "有机质料与营养" }, f: { hu: "A tölgy belső fejlődési kódja", en: "Internal oak essence/blueprint", zh: "橡树的内在形态蓝图" }, e: { hu: "Anyafa, napfény, csírázás", en: "Parent oak, sunlight, germination", zh: "母树、阳光与发芽机制" }, t: { hu: "Kifejlett, termő tölgyfává válni", en: "Flourishing into a mature oak", zh: "长成枝繁叶茂的成年橡树" } },
        { id: "human", label: { hu: "Ember (Nikomakhoszi etika)", en: "Human Being (Ethics)", zh: "人（尼各马可伦理学）" }, m: { hu: "Hús, csont, idegrendszer", en: "Flesh, bone, nervous system", zh: "血肉与神经身体" }, f: { hu: "Értelmes lélek (pszükhé)", en: "Rational soul (psyche)", zh: "理性灵魂" }, e: { hu: "Szülők & nevelés (paideia)", en: "Parents & civic education", zh: "父母生育与教育" }, t: { hu: "Eudaimonia (erényes, virágzó élet)", en: "Eudaimonia (virtuous flourishing)", zh: "幸福（合乎德性的实现活动）" } }
      ];
      let objIdx = 0;

      el.innerHTML = `
        <div class="sim-tabs">
          <button class="sim-tab active" data-m="plato">${L({ hu: "Platón: Barlang & Osztott vonal", en: "Plato: Cave & Divided Line", zh: "柏拉图：洞穴与线段" }, lang)}</button>
          <button class="sim-tab" data-m="aristotle">${L({ hu: "Arisztotelész: Négy Ok", en: "Aristotle: Four Causes", zh: "亚里士多德：四因说" }, lang)}</button>
        </div>
        <div class="sim-controls" id="caveCtrls"></div>
        <div class="sim-canvas-wrap"><canvas id="caveCanvas"></canvas></div>
        <div class="sim-log" id="caveLog"></div>
      `;
      const ctrls = el.querySelector("#caveCtrls"), canvas = el.querySelector("#caveCanvas"), log = el.querySelector("#caveLog");

      function renderControls() {
        if (mode === "plato") {
          ctrls.innerHTML = `<div class="ctrl" style="flex:1;"><label>${L({ hu: "Felemelkedés szintje", en: "Epistemic Ascent Stage", zh: "认知攀升阶段" }, lang)} <span>${stage + 1} / 4</span></label><input type="range" id="stageSlider" min="0" max="3" step="1" value="${stage}" style="width:240px;" /></div>`;
          ctrls.querySelector("#stageSlider").addEventListener("input", (e) => { stage = +e.target.value; renderControls(); draw(); });
        } else {
          ctrls.innerHTML = `<div class="ctrl"><label>${L({ hu: "Vizsgált szubsztancia", en: "Select Substance", zh: "选择实体" }, lang)}</label><select id="objSel">${objects4.map((o, i) => `<option value="${i}" ${i === objIdx ? "selected" : ""}>${L(o.label, lang)}</option>`).join("")}</select></div>`;
          ctrls.querySelector("#objSel").addEventListener("change", (e) => { objIdx = +e.target.value; draw(); });
        }
      }

      function draw() {
        const ctx = setupCanvas(canvas, 760, 270);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 760, 270);
        if (mode === "plato") {
          // Draw Cave to Sun progression
          const grad = ctx.createLinearGradient(0, 0, 760, 0);
          grad.addColorStop(0, "rgba(30,41,59,0.85)");
          grad.addColorStop(0.5, "rgba(180,83,9,0.25)");
          grad.addColorStop(1, "rgba(212,162,76,0.32)");
          ctx.fillStyle = grad; ctx.fillRect(16, 20, 728, 228);

          // 4 segments of the Divided Line
          const xs = [36, 210, 390, 565, 724];
          const labels = ["1. EIKASIA", "2. PISTIS", "3. DIANOIA", "4. NOESIS"];
          for (let i = 0; i < 4; i++) {
            const active = i === stage;
            const passed = i <= stage;
            ctx.fillStyle = active ? stages[i].col : (passed ? "rgba(212,162,76,0.28)" : "rgba(148,163,184,0.12)");
            ctx.strokeStyle = active ? "#ffffff" : gridColor();
            ctx.lineWidth = active ? 2.5 : 1;
            ctx.beginPath(); ctx.roundRect(xs[i], 46, xs[i + 1] - xs[i] - 12, 148, 10); ctx.fill(); ctx.stroke();

            ctx.fillStyle = active ? "#090b12" : inkColor();
            ctx.font = "bold 12px sans-serif";
            ctx.fillText(labels[i], xs[i] + 10, 72);

            // Icons per stage
            const cx = (xs[i] + xs[i + 1] - 12) / 2, cy = 132;
            ctx.strokeStyle = active ? "#090b12" : stages[i].col; ctx.lineWidth = 2;
            if (i === 0) { ctx.fillStyle = active ? "#1e293b" : "#475569"; ctx.beginPath(); ctx.ellipse(cx, cy, 26, 16, 0, 0, Math.PI * 2); ctx.fill(); }
            else if (i === 1) { ctx.beginPath(); ctx.rect(cx - 18, cy - 18, 36, 36); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.stroke(); }
            else if (i === 2) { ctx.beginPath(); ctx.moveTo(cx, cy - 22); ctx.lineTo(cx - 24, cy + 18); ctx.lineTo(cx + 24, cy + 18); ctx.closePath(); ctx.stroke(); }
            else { ctx.fillStyle = active ? "#090b12" : "#f0c46c"; ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill(); for (let r = 0; r < 8; r++) { const a = (r * Math.PI) / 4; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 22, cy + Math.sin(a) * 22); ctx.lineTo(cx + Math.cos(a) * 30, cy + Math.sin(a) * 30); ctx.stroke(); } }
          }
          // Divider between Doxa and Episteme
          ctx.strokeStyle = "#fb7185"; ctx.setLineDash([5, 4]); ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(384, 24); ctx.lineTo(384, 236); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = "#fb7185"; ctx.font = "bold 11px monospace";
          ctx.fillText("◀ DOXA (OPINION)", 230, 224);
          ctx.fillText("EPISTEME (KNOWLEDGE) ▶", 398, 224);

          const st = stages[stage];
          log.innerHTML = `<strong>${st.name}</strong> — <em>${L(st.realm, lang)}</em><br/>• <strong>${L({ hu: "Tárgyak", en: "Objects", zh: "对象" }, lang)}:</strong> ${L(st.obj, lang)}<br/>• ${L(st.desc, lang)}`;
        } else {
          const o = objects4[objIdx];
          const boxes = [
            { t: "1. MATERIAL (Hülé)", v: L(o.m, lang), c: "#34d399", x: 30, y: 36 },
            { t: "2. FORMAL (Morphé)", v: L(o.f, lang), c: "#818cf8", x: 400, y: 36 },
            { t: "3. EFFICIENT (Kinoun)", v: L(o.e, lang), c: "#f59e0b", x: 30, y: 152 },
            { t: "4. FINAL (Telos ★)", v: L(o.t, lang), c: "#d4a24c", x: 400, y: 152 }
          ];
          boxes.forEach((b) => {
            ctx.fillStyle = "rgba(212,162,76,0.09)"; ctx.strokeStyle = b.c; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.roundRect(b.x, b.y, 330, 88, 12); ctx.fill(); ctx.stroke();
            ctx.fillStyle = b.c; ctx.font = "bold 12px monospace"; ctx.fillText(b.t, b.x + 14, b.y + 26);
            ctx.fillStyle = inkColor(); ctx.font = "13.5px sans-serif"; ctx.fillText(b.v.slice(0, 42), b.x + 14, b.y + 56);
          });
          log.innerHTML = `<strong>${L(o.label, lang)}</strong> — ${L({ hu: "Arisztotelész szerint csak a négy ok együttes megadása ad teljes tudományos (episztemikus) magyarázatot; a modern fizika később elhagyta a célokot (telosz), de a biológiában és etikában ma is meghatározó!", en: "Aristotle holds full explanation requires all four causes; modern physics dropped final causes, yet teleology remains central in ethics and biology.", zh: "亚里士多德认为四因齐备才构成完整科学解释；近代物理学剥离了目的因，但目的论在伦理学中依然核心。" }, lang)}`;
        }
      }

      el.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => {
        mode = b.dataset.m;
        el.querySelectorAll(".sim-tab").forEach((x) => x.classList.toggle("active", x.dataset.m === mode));
        renderControls(); draw();
      }));
      renderControls(); draw();
    }
  };

  // 2. Hellenistic & World Philosophy Compass
  window.PHIL.simulators.easternCompassLab = {
    category: "ancient",
    chapter: "ch3",
    title: { hu: "Hellenista & Keleti Bölcseleti Iránytű", en: "Hellenistic & World Philosophy Compass", zh: "希腊化与东方哲学智慧罗盘" },
    desc: { hu: "Hasonlítsd össze 6 klasszikus hagyomány válaszát ugyanarra az élethelyzeti dilemmára, és vizsgáld meg 5 dimenziós profiljukat!", en: "Compare how 6 ancient global traditions respond to the same life crisis and inspect their 5-axis philosophical profile.", zh: "对比六大古代中西传统对同一人生困境的回应，并观察其五维哲学雷达图。" },
    mount(el, lang) {
      const schools = [
        { id: "stoic", name: { hu: "Sztoicizmus", en: "Stoicism", zh: "斯多葛派" }, col: "#d4a24c", scores: [9, 8, 9, 4, 8], ans: { hu: "Válaszd el, ami hatalmadban áll (a reakciód és jellemed) attól, ami nem (a veszteség). Fogadd el a kozmikus rendet (amor fati) és tégy kötelességed szerint.", en: "Separate what is up to you (your judgment and virtue) from external events. Accept cosmic Logos and act dutifully.", zh: "区分可控与不可控：接纳外在变故，专注自身德性与理性判断。" } },
        { id: "epicurus", name: { hu: "Epikureizmus", en: "Epicureanism", zh: "伊壁鸠鲁派" }, col: "#34d399", scores: [5, 3, 7, 9, 6], ans: { hu: "Vizsgáld meg, valóban szükségszerű-e a vágyad; kerüld a hiú státuszhajszát, élj visszavonultan igaz barátokkal (lathe biósasz) a lelki nyugalomért (ataraxia).", en: "Drop unnatural desires for status; live quietly among trusted friends to preserve pain-free tranquility (ataraxia).", zh: "舍弃虚荣欲望，与挚友隐居共度简朴宁静的生活。" } },
        { id: "confucius", name: { hu: "Konfucianizmus", en: "Confucianism", zh: "儒家" }, col: "#f59e0b", scores: [9, 10, 8, 6, 7], ans: { hu: "Fordulj a családi és közösségi felelősségedhez: a rituális tisztelet (li) és az emberség (ren) gyakorlása által formáld magad nemes emberré (junzi).", en: "Fulfill relational obligations with sincerity: cultivate humaneness (ren) through ritual harmony (li) and social care.", zh: "回归伦理关系与社会责任，通过克己复礼涵养“仁”德，修己以安人。" } },
        { id: "daoism", name: { hu: "Daoizmus", en: "Daoism", zh: "道家" }, col: "#2dd4bf", scores: [4, 2, 6, 8, 10], ans: { hu: "Ne erőlködj görcsösen a világ irányításán! Mint a víz, alkalmazkodj lágyan a változáshoz (wu-wei), és válts perspektívát (Csuang-ce).", en: "Release rigid control; move like water in effortless alignment with nature (wu-wei) and shift perspectives.", zh: "放下执念与强求，如水般柔顺无为（wu-wei），以庄子式的齐物视角化解焦虑。" } },
        { id: "buddhism", name: { hu: "Buddhizmus / Nágárdzsuna", en: "Buddhism / Nāgārjuna", zh: "佛教 / 龙树" }, col: "#c084fc", scores: [7, 6, 10, 5, 10], ans: { hu: "A szenvedés (dukkha) gyökere a mulandó dolgokhoz és a szilárd „énhez” való ragaszkodás. Lásd be a függő keletkezést és az ürességet (śūnyatā), gyakorolj együttérzést!", en: "Suffering arises from clinging to impermanent things and an illusory fixed self. See dependent origination and cultivate compassion.", zh: "痛苦源于对无常之物与虚幻自我的执着；体悟缘起性空，生起慈悲与解脱。" } },
        { id: "vedanta", name: { hu: "Upanisadok / Gítá", en: "Upanishads / Gita", zh: "奥义书 / 薄伽梵歌" }, col: "#fb7185", scores: [8, 7, 9, 5, 9], ans: { hu: "Tedd meg a kötelességedet (dharma) tökéletes odaadással, de engedd el a gyümölcsökhöz való ragaszkodást (karma-jóga); ismerd fel az Átman és Brahman egységét.", en: "Perform your duty wholeheartedly while detaching from personal fruits (karma-yoga); realize Atman = Brahman.", zh: "尽心履行职责而不执着果报（业瑜伽），体证梵我一如。" } }
      ];
      const axes = {
        hu: ["Önfegyelem", "Közösségi szerep", "Belső nyugalom", "Földi öröm", "Kozmikus egység"],
        en: ["Self-Mastery", "Social Duty", "Inner Peace", "Earthly Joy", "Cosmic Unity"],
        zh: ["自律克己", "社会责任", "内心宁静", "现世欢愉", "天人合一"]
      };
      let sel = 0;

      el.innerHTML = `
        <div class="sim-tabs" id="eastTabs"></div>
        <div class="sim-canvas-wrap"><canvas id="eastCanvas"></canvas></div>
        <div class="sim-log" id="eastLog"></div>
      `;
      const tabs = el.querySelector("#eastTabs"), canvas = el.querySelector("#eastCanvas"), log = el.querySelector("#eastLog");

      function draw() {
        tabs.innerHTML = schools.map((s, i) => `<button class="sim-tab ${i === sel ? "active" : ""}" data-i="${i}">${L(s.name, lang)}</button>`).join("");
        tabs.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { sel = +b.dataset.i; draw(); }));

        const ctx = setupCanvas(canvas, 720, 260);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 720, 260);
        const cx = 195, cy = 132, R = 88;
        const ax = axes[lang] || axes.en;
        for (let ring = 2; ring <= 10; ring += 2) {
          ctx.strokeStyle = gridColor(); ctx.lineWidth = 1; ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
            const x = cx + Math.cos(a) * (R * ring / 10), y = cy + Math.sin(a) * (R * ring / 10);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.closePath(); ctx.stroke();
        }
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          ctx.strokeStyle = gridColor(); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke();
          ctx.fillStyle = inkColor(); ctx.font = "bold 11.5px sans-serif";
          ctx.fillText(ax[i], cx + Math.cos(a) * (R + 14) - 24, cy + Math.sin(a) * (R + 14) + 4);
        }
        const sc = schools[sel];
        ctx.fillStyle = sc.col + "44"; ctx.strokeStyle = sc.col; ctx.lineWidth = 2.5;
        ctx.beginPath();
        sc.scores.forEach((v, i) => {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          const x = cx + Math.cos(a) * (R * v / 10), y = cy + Math.sin(a) * (R * v / 10);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Bar comparison on right
        ctx.fillStyle = sc.col; ctx.font = "bold 15px Georgia, serif";
        ctx.fillText(L(sc.name, lang), 390, 44);
        sc.scores.forEach((v, i) => {
          const y = 72 + i * 34;
          ctx.fillStyle = mutedColor(); ctx.font = "12px sans-serif"; ctx.fillText(ax[i], 390, y);
          ctx.fillStyle = gridColor(); ctx.fillRect(515, y - 11, 175, 13);
          ctx.fillStyle = sc.col; ctx.fillRect(515, y - 11, 17.5 * v, 13);
          ctx.fillStyle = inkColor(); ctx.font = "bold 11px monospace"; ctx.fillText(`${v}/10`, 695, y);
        });

        log.innerHTML = `<strong>${L({ hu: "Válsághelyzet (pl. váratlan kudarc vagy veszteség) — ", en: "Life Crisis Advice — ", zh: "人生困境指引 — " }, lang)}${L(sc.name, lang)}:</strong><br/>${L(sc.ans, lang)}`;
      }
      draw();
    }
  };

  // 3. Medieval Universals & Proofs of God Stress-Tester
  window.PHIL.simulators.universalsGodLab = {
    category: "ancient",
    chapter: "ch4",
    title: { hu: "Univerzálévita & Középkori Istenérv-Elemző", en: "Universals Ontology & Medieval Proof Stress-Tester", zh: "中世纪共相之争与上帝证明检验器" },
    desc: { hu: "Vizsgáld meg az univerzálévita három álláspontját (Realizmus vs. Konceptualizmus vs. Nominalizmus) és teszteld Anzelm ontológiai érvét Gaunilo és Kant ellenvetéseivel!", en: "Compare Realism, Conceptualism, and Ockham's Nominalism, and stress-test Anselm's Ontological Proof against Gaunilo and Kant.", zh: "对比实在论、概念论与奥卡姆唯名论的本体结构，并用高尼罗与康德反驳检验安瑟伦本体论证明。" },
    mount(el, lang) {
      let tab = "universals";
      let uMode = "nominalism";
      let objection = "none";

      el.innerHTML = `
        <div class="sim-tabs">
          <button class="sim-tab active" data-t="universals">${L({ hu: "Univerzálévita (Ockham borotvája)", en: "Problem of Universals", zh: "共相之争（奥卡姆剃刀）" }, lang)}</button>
          <button class="sim-tab" data-t="anselm">${L({ hu: "Anzelm Ontológiai Érve vs. Kant", en: "Anselm's Proof vs. Kant", zh: "安瑟伦本体论证明 vs 康德" }, lang)}</button>
        </div>
        <div class="sim-controls" id="medCtrls"></div>
        <div class="sim-canvas-wrap"><canvas id="medCanvas"></canvas></div>
        <div class="sim-log" id="medLog"></div>
      `;
      const ctrls = el.querySelector("#medCtrls"), canvas = el.querySelector("#medCanvas"), log = el.querySelector("#medLog");

      function renderCtrls() {
        if (tab === "universals") {
          ctrls.innerHTML = `<div class="ctrl"><label>${L({ hu: "Ontológiai álláspont", en: "Ontological Position", zh: "本体论立场" }, lang)}</label><select id="uSel">
            <option value="realism" ${uMode === "realism" ? "selected" : ""}>Platonic Realism (ante rem)</option>
            <option value="moderate" ${uMode === "moderate" ? "selected" : ""}>Aquinas Moderate Realism (in re)</option>
            <option value="nominalism" ${uMode === "nominalism" ? "selected" : ""}>Ockham Nominalism (post rem / Razor)</option>
          </select></div>`;
          ctrls.querySelector("#uSel").addEventListener("change", (e) => { uMode = e.target.value; draw(); });
        } else {
          ctrls.innerHTML = `<div class="ctrl"><label>${L({ hu: "Aktív ellenvetés", en: "Active Objection", zh: "启用反驳" }, lang)}</label><select id="oSel">
            <option value="none" ${objection === "none" ? "selected" : ""}>${L({ hu: "Nincs (Anzelm eredeti érve)", en: "None (Anselm's Original Proof)", zh: "无（安瑟伦原始论证）" }, lang)}</option>
            <option value="gaunilo" ${objection === "gaunilo" ? "selected" : ""}>${L({ hu: "Gaunilo: Tökéletes Sziget paródia", en: "Gaunilo: Perfect Island Parody", zh: "高尼罗：最完美岛屿类比" }, lang)}</option>
            <option value="kant" ${objection === "kant" ? "selected" : ""}>${L({ hu: "Kant: A létezés nem reális predikátum", en: "Kant: Existence Is Not a Predicate", zh: "康德：存在不是真实谓词" }, lang)}</option>
          </select></div>`;
          ctrls.querySelector("#oSel").addEventListener("change", (e) => { objection = e.target.value; draw(); });
        }
      }

      function draw() {
        const ctx = setupCanvas(canvas, 740, 240);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 740, 240);
        if (tab === "universals") {
          const drawEntity = (x, y, label, col, dash) => {
            ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col + "22"; ctx.lineWidth = 2;
            if (dash) ctx.setLineDash([5, 4]);
            ctx.beginPath(); ctx.roundRect(x, y, 165, 52, 10); ctx.fill(); ctx.stroke();
            ctx.fillStyle = inkColor(); ctx.font = "bold 12.5px sans-serif"; ctx.fillText(label, x + 14, y + 31);
            ctx.restore();
          };
          // 3 individual humans at bottom
          drawEntity(40, 168, "Socrates (Individual)", "#34d399", false);
          drawEntity(285, 168, "Plato (Individual)", "#34d399", false);
          drawEntity(530, 168, "Hypatia (Individual)", "#34d399", false);

          if (uMode === "realism") {
            drawEntity(265, 24, "FORM: 'HUMANITY'", "#d4a24c", false);
            ctx.strokeStyle = "#d4a24c"; ctx.lineWidth = 2;
            [122, 367, 612].forEach((x) => { ctx.beginPath(); ctx.moveTo(347, 76); ctx.lineTo(x, 168); ctx.stroke(); });
            log.innerHTML = L({ hu: "<strong>Extrém realizmus (ante rem):</strong> Az „Emberség” önálló, különálló entitásként létezik az egyedek fölött. Magas ontológiai költség (4 entitás).", en: "<strong>Extreme Realism (ante rem):</strong> 'Humanity' exists independently above particulars. High ontological commitment (4 entities).", zh: "<strong>极端实在论（在物之先）：</strong>“人性”作为独立实体高悬于具体个人之上。" }, lang);
          } else if (uMode === "moderate") {
            drawEntity(265, 86, "SHARED FORM (in re)", "#818cf8", false);
            ctx.strokeStyle = "#818cf8"; ctx.lineWidth = 2;
            [122, 367, 612].forEach((x) => { ctx.beginPath(); ctx.moveTo(347, 138); ctx.lineTo(x, 168); ctx.stroke(); });
            log.innerHTML = L({ hu: "<strong>Mérsékelt realizmus (Aquinói / Arisztotelész, in re):</strong> Nincs külön mennyei Idea, de közös lényegi forma él magukban az egyedi emberekben, amelyet az értelem elvonatkoztat.", en: "<strong>Moderate Realism (Aquinas/Aristotle, in re):</strong> No separate heavenly Form, yet an identical essence exists immanently inside each individual.", zh: "<strong>温和实在论（阿奎那/亚里士多德，在物之中）：</strong>共相内在于每个个体之中，由理智抽象得出。" }, lang);
          } else {
            drawEntity(265, 24, "WORD: 'human' (Mind/Sign)", "#fb7185", true);
            ctx.strokeStyle = "#fb7185"; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.6;
            [122, 367, 612].forEach((x) => { ctx.beginPath(); ctx.moveTo(347, 76); ctx.lineTo(x, 168); ctx.stroke(); });
            ctx.setLineDash([]);
            log.innerHTML = L({ hu: "<strong>Ockham Nominalizmusa (post rem • Ockham borotvája):</strong> A valóságban CSAK a 3 egyedi ember létezik! Az „emberség” pusztán nyelvi-mentális címke a hasonló egyedekre. Minimális ontológia (3 entitás).", en: "<strong>Ockham's Nominalism (post rem):</strong> Only the 3 concrete individuals truly exist! 'Humanity' is merely a linguistic/mental sign grouping similar particulars.", zh: "<strong>奥卡姆唯名论（在物之后 • 剃刀原则）：</strong>实在世界只有3个具体个人，“人”只是归类相似个体的心智/语言符号。" }, lang);
          }
        } else {
          const steps = [
            "P1: God = 'that than which nothing greater can be conceived' (G).",
            "P2: G exists at least in the understanding (mind).",
            "P3: Existing in reality is greater than existing in mind alone.",
            "C:  Therefore G must exist in reality (otherwise >G is conceivable!)."
          ];
          steps.forEach((s, i) => {
            const struck = (objection === "gaunilo" && i === 3) || (objection === "kant" && i === 2);
            ctx.fillStyle = struck ? "rgba(251,113,133,0.18)" : "rgba(129,140,248,0.14)";
            ctx.strokeStyle = struck ? "#fb7185" : "#818cf8"; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.roundRect(28, 18 + i * 52, 684, 40, 8); ctx.fill(); ctx.stroke();
            ctx.fillStyle = struck ? "#fb7185" : inkColor(); ctx.font = "13px monospace";
            ctx.fillText(s + (struck ? "  ◀ CHALLENGED!" : ""), 42, 43 + i * 52);
          });
          if (objection === "none") log.innerHTML = L({ hu: "<strong>Anzelm (1078):</strong> Tisztán a priori (tapasztalat nélküli) deduktív bizonyítás a fogalomból a létezésre.", en: "<strong>Anselm (1078):</strong> Purely a priori deduction from the definition of God to real existence.", zh: "<strong>安瑟伦（1078）：</strong>纯粹从概念定义先验演绎出上帝的现实存在。" }, lang);
          else if (objection === "gaunilo") log.innerHTML = L({ hu: "<strong>Gaunilo ellenvetése:</strong> Ugyanezzel a logikával „bizonyíthatnánk” a legelképzelhetetlenebbül tökéletes Elveszett Sziget létezését is! (Anzelm válasza: egy sziget nem rendelkezhet belsőleg korlátlan tökéletességgel, csak a Szükségszerű Létező.)", en: "<strong>Gaunilo's Parody:</strong> The same logic would 'prove' the Greatest Conceivable Island exists! (Anselm replied it applies solely to a Necessary Being.)", zh: "<strong>高尼罗反驳：</strong>按同样逻辑也能“证明”最完美岛屿必然存在！" }, lang);
          else log.innerHTML = L({ hu: "<strong>Kant döntő kritikája (1781):</strong> A „létezés” nem egy újabb tulajdonság (predikátum), mint a „piros” vagy „mindenható”. 100 valóságos tallér fogalma pontosan ugyanannyi tulajdonságot tartalmaz, mint 100 elképzelt talléré — a P3 premissza hibás!", en: "<strong>Kant's Decisive Critique (1781):</strong> 'Existence' is not a real predicate adding to a concept—100 real thalers have the exact same concept as 100 imagined thalers. Premise P3 fails!", zh: "<strong>康德致命批判（1781）：</strong>“存在”不是增加概念内容的真实谓词——一百枚现实银币与一百枚想象银币概念完全相同，前提P3失效！" }, lang);
        }
      }

      el.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => {
        tab = b.dataset.t;
        el.querySelectorAll(".sim-tab").forEach((x) => x.classList.toggle("active", x.dataset.t === tab));
        renderCtrls(); draw();
      }));
      renderCtrls(); draw();
    }
  };

  // 4. Hume's Problem of Induction & Empiricism Lab
  window.PHIL.simulators.rationalEmpiricLab = {
    category: "modern",
    chapter: "ch6",
    title: { hu: "Hume Indukció-problémája & Russell Pulykája Szimulátor", en: "Hume's Problem of Induction & Black Swan Simulator", zh: "休谟归纳问题与黑天鹅/归纳主义火鸡模拟器" },
    desc: { hu: "Növeld a megfigyelt napok/hattyúk számát (N)! Lásd élőben Hume sokkoló eredményét: a pszichológiai szokás 99,9%-ra nő, de a deduktív logikai bizonyosság végig 0% marad!", en: "Increase past observations N and watch psychological habit climb toward 100% while logical deductive guarantee remains strictly 0%—until Thanksgiving / a Black Swan arrives.", zh: "不断增加过去观察次数N，直观对比心理习惯（趋近100%）与逻辑必然保证（恒为0%），直至黑天鹅骤然降临。" },
    mount(el, lang) {
      let N = 40;
      let blackSwan = false;
      el.innerHTML = `
        <div class="sim-controls">
          <div class="ctrl"><label>${L({ hu: "Megfigyelt napok / fehér hattyúk (N)", en: "Observed White Swans / Days (N)", zh: "已观察天数/白天鹅数 (N)" }, lang)} <span id="nVal">${N}</span></label><input type="range" id="nSlider" min="5" max="365" value="${N}" /></div>
          <button class="secondary-btn small" id="swanBtn">${L({ hu: "Fekete hattyú / Hálaadás bekövetkezik!", en: "Trigger Black Swan / Thanksgiving!", zh: "触发黑天鹅 / 感恩节！" }, lang)}</button>
          <button class="ghost-btn small" id="resetBtn">Reset</button>
        </div>
        <div class="sim-canvas-wrap"><canvas id="humeCanvas"></canvas></div>
        <div class="sim-metrics" id="humeMetrics"></div>
        <div class="sim-log" id="humeLog"></div>
      `;
      const canvas = el.querySelector("#humeCanvas"), metrics = el.querySelector("#humeMetrics"), log = el.querySelector("#humeLog");
      const slider = el.querySelector("#nSlider"), nVal = el.querySelector("#nVal");

      function draw() {
        const ctx = setupCanvas(canvas, 740, 220);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 740, 220);
        const padL = 56, padR = 24, padT = 22, padB = 34, W = 740 - padL - padR, H = 220 - padT - padB;
        ctx.strokeStyle = gridColor(); ctx.lineWidth = 1;
        for (let g = 0; g <= 4; g++) {
          const y = padT + (H * g) / 4;
          ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + W, y); ctx.stroke();
          ctx.fillStyle = mutedColor(); ctx.font = "11px monospace";
          ctx.fillText(`${100 - g * 25}%`, 14, y + 4);
        }
        // Psychological habit curve (Laplace rule of succession (n+1)/(n+2))
        ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.6; ctx.beginPath();
        for (let i = 1; i <= N; i++) {
          const x = padL + (i / 365) * W;
          const p = (blackSwan && i === N) ? 0.05 : (i + 1) / (i + 2);
          const y = padT + (1 - p) * H;
          if (i === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Logical certainty line = strictly 0%
        ctx.strokeStyle = "#fb7185"; ctx.setLineDash([6, 4]); ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(padL, padT + H - 2); ctx.lineTo(padL + (N / 365) * W, padT + H - 2); ctx.stroke();
        ctx.setLineDash([]);

        if (blackSwan) {
          const bx = padL + (N / 365) * W;
          ctx.fillStyle = "#fb7185"; ctx.beginPath(); ctx.arc(bx, padT + H * 0.95, 7, 0, Math.PI * 2); ctx.fill();
          ctx.font = "bold 12px sans-serif"; ctx.fillText("BLACK SWAN!", Math.min(bx - 40, 620), padT + H - 18);
        }

        ctx.fillStyle = "#34d399"; ctx.font = "bold 11.5px sans-serif";
        ctx.fillText("━ " + L({ hu: "Pszichológiai szokás / Induktív bizalom", en: "Psychological Habit / Inductive Confidence", zh: "心理习惯 / 归纳信心" }, lang), padL + 10, 16);
        ctx.fillStyle = "#fb7185";
        ctx.fillText("┅ " + L({ hu: "Hume: Deduktív logikai bizonyosság (0%)", en: "Hume: Deductive Logical Guarantee (0%)", zh: "休谟：逻辑必然保证 (恒为0%)" }, lang), padL + 330, 16);

        const habit = blackSwan ? "SHATTERED" : `${(((N + 1) / (N + 2)) * 100).toFixed(2)}%`;
        metrics.innerHTML = `
          <div class="metric-card"><div class="metric-label">N (Observed)</div><div class="metric-val info">${N}</div></div>
          <div class="metric-card"><div class="metric-label">${L({ hu: "Szokás (Custom)", en: "Habit (Custom)", zh: "心理习惯" }, lang)}</div><div class="metric-val ${blackSwan ? "bad" : "good"}">${habit}</div></div>
          <div class="metric-card"><div class="metric-label">${L({ hu: "Logikai bizonyosság", en: "Deductive Proof", zh: "演绎逻辑证明" }, lang)}</div><div class="metric-val bad">0.00%</div></div>
        `;
        log.innerHTML = blackSwan
          ? L({ hu: "<strong>Fekete hattyú / Hálaadás!</strong> Russell pulykája 364 napon át reggel 9-kor kapott enni — a 365. napon elvágták a nyakát. Hume tanulsága: a természet egyöntetűsége nem bizonyítható körkörösség nélkül!", en: "<strong>Black Swan / Thanksgiving!</strong> Russell's inductivist turkey was fed at 9 AM for 364 days—and slaughtered on day 365. Hume's point: uniformity of nature cannot be proved without circularity.", zh: "<strong>黑天鹅/感恩节降临！</strong>罗素的归纳主义火鸡连续364天9点被喂食，第365天却上了餐桌——过去经验绝不能在逻辑上担保未来！" }, lang)
          : L({ hu: "<strong>Hume érve:</strong> Nem ellentmondás elgondolni, hogy holnap nem kel fel a Nap (ellentétben azzal, hogy 2+2=5). A jövőbeli megfigyelésekre vonatkozó hitünk tehát nem racionális bizonyítás, hanem biológiai <em>szokás (custom)</em>.", en: "<strong>Hume's Argument:</strong> It is never a logical contradiction that the sun might not rise tomorrow. Inductive inference rests on habit/custom rather than deductive reason.", zh: "<strong>休谟论证：</strong>“明天太阳不升起”并无逻辑矛盾；归纳推理根植于心理习惯而非演绎理性。" }, lang);
      }
      slider.addEventListener("input", () => { N = +slider.value; nVal.textContent = N; blackSwan = false; draw(); });
      el.querySelector("#swanBtn").addEventListener("click", () => { blackSwan = true; draw(); });
      el.querySelector("#resetBtn").addEventListener("click", () => { N = 40; slider.value = 40; nVal.textContent = 40; blackSwan = false; draw(); });
      draw();
    }
  };

  // 5. Kant's 2x2 Matrix & Categorical Imperative Tester
  window.PHIL.simulators.kantMatrixLab = {
    category: "modern",
    chapter: "ch7",
    title: { hu: "Kant 2×2 Ítélet-Mátrixa & Kategorikus Imperatívusz Tesztelő", en: "Kant's 2×2 Judgment Matrix & Categorical Imperative Tester", zh: "康德判断2×2矩阵与定言令式测试器" },
    desc: { hu: "Vizsgáld meg Kant négy ítélettípusát, majd tesztelj valódi maximákat a Kategorikus Imperatívusz univerzalizálhatósági és emberiség-formuláján!", en: "Inspect Kant's analytic/synthetic × a priori/a posteriori matrix and run real maxims through the Categorical Imperative universalizability test.", zh: "探索康德分析/综合×先验/后验判断矩阵，并用定言令式的普遍法则与人性公式检验日常行为准则。" },
    mount(el, lang) {
      const maxims = [
        { id: "promise", label: { hu: "„Hamis ígéretet teszek pénzkölcsönért, ha megszorultam.”", en: "'Make a lying promise to borrow money when in need.'", zh: "“缺钱时许下绝不打算履行的诺言以借钱。”" }, cc: false, cw: false, hum: false, exp: { hu: "<strong>ELLENTMONDÁS A FOGALOMBAN (Tökéletes kötelesség megsértése!):</strong> Ha ez általános természeti törvény lenne, senki nem hinne többé egyetlen ígéretnek sem — maga az ígéret intézménye megszűnne, így a maximád önmagát semmisíti meg! Ráadásul a hitelezőt pusztán eszközként kezeled.", en: "<strong>CONTRADICTION IN CONCEPTION (Strict Duty Violated!):</strong> If universalized, nobody would trust promises—destroying the very practice of promising required for your maxim to work! Also treats the lender merely as a means.", zh: "<strong>概念矛盾（违背完全义务）：</strong>若普遍化，无人再相信承诺，“承诺”制度本身瓦解，准则自我毁灭；同时也仅将他人当作工具。" } },
        { id: "help", label: { hu: "„Soha nem segítek másokon bajban, bár megtehetném.”", en: "'Never help others in distress even when I easily could.'", zh: "“即使轻而易举，也绝不帮助陷入困境的他人。”" }, cc: true, cw: false, hum: false, exp: { hu: "<strong>ELLENTMONDÁS AZ AKARATBAN (Tökéletlen kötelesség megsértése):</strong> Logikailag elképzelhető egy önző világ (nincs fogalmi ellentmondás), de racionális lényként <em>nem akarhatod</em>, mert neked magadnak is szükséged lehet mások segítségére céljaid eléréséhez!", en: "<strong>CONTRADICTION IN WILL (Imperfect Duty Violated):</strong> A world of total indifference is logically conceivable, yet as a finite agent needing help yourself, you cannot consistently <em>will</em> it.", zh: "<strong>意志矛盾（违背不完全义务）：</strong>冷漠世界在逻辑上可设想，但作为有限理性者你同样需要他人援手，因而无法前后一致地意愿此法则。" } },
        { id: "truth", label: { hu: "„Igazat mondok akkor is, ha kellemetlen számomra.”", en: "'Tell the truth even when inconvenient for me.'", zh: "“即便对自己不利，仍然诚实守信。”" }, cc: true, cw: true, hum: true, exp: { hu: "<strong>ÁTMENT MINDHÁROM TESZTEN!</strong> Egyetemes törvénnyé tehető ellentmondás nélkül, racionálisan akarható, és tiszteletben tartja mások autonómiáját (cél önmagában).", en: "<strong>PASSES ALL FORMULATIONS!</strong> Universalizable without contradiction in conception or will, and respects the rational autonomy of all agents.", zh: "<strong>全面通过检验！</strong>无概念或意志矛盾，且充分尊重所有理性主体的自主尊严。" } },
        { id: "murderer", label: { hu: "„Hazudok az ajtóban álló baltás gyilkosnak barátom hollétéről.”", en: "'Lie to an axe-murderer at the door asking where my friend hides.'", zh: "“向门前持斧杀手撒谎以隐瞒朋友藏身处。”" }, cc: false, cw: false, hum: true, exp: { hu: "<strong>A KANTI ETIKA HÍRES HATÁRESETE!</strong> Kant 1797-es esszéjében még itt is tiltotta a hazugságot (mivel a hazugság sérti az igazmondás egyetemes alapját) — ám a kortárs kantiánusok (pl. Christine Korsgaard) szerint a gyilkos maga szegte meg a Célok Birodalmának feltételeit, így a védekező félrevezetés megengedhető.", en: "<strong>FAMOUS STRESS CASE!</strong> Kant (1797) shockingly forbade lying even here, whereas modern Kantians (Korsgaard) argue the coercer forfeits normal Kingdom-of-Ends reciprocity.", zh: "<strong>康德伦理著名极限考验！</strong>康德本人曾僵化禁止在此撒谎，但当代康德主义者（如科斯嘉德）认为行凶者已破坏目的王国前提，防御性隐瞒正当。" } }
      ];
      let sel = 0;

      el.innerHTML = `
        <div class="table-wrap" style="margin-top:0;">
          <table class="qtable">
            <thead><tr><th>Kant 2×2</th><th>A priori (${L({ hu: "tapasztalat előtt / szükségszerű", en: "independent of experience", zh: "先于经验 / 必然" }, lang)})</th><th>A posteriori (${L({ hu: "tapasztalati / kontingens", en: "empirical / contingent", zh: "依赖经验 / 偶然" }, lang)})</th></tr></thead>
            <tbody>
              <tr><td><strong>Analitikus</strong></td><td>${L({ hu: "„Minden agglegény nőtlen.” (Fogalmi azonosság)", en: "'All bachelors are unmarried.' (Definitional)", zh: "“所有单身汉都未婚。”（概念包含）" }, lang)}</td><td style="color:var(--rose);">${L({ hu: "LEHETETLEN (üres cella)", en: "IMPOSSIBLE (empty cell)", zh: "不可能（空栏）" }, lang)}</td></tr>
              <tr><td><strong>Szintetikus</strong></td><td style="background:var(--accent-soft);color:var(--accent-bright);"><strong>★ KANT ÁTTÖRÉSE:</strong> 7+5=12; „Minden változásnak van oka”</td><td>${L({ hu: "„A holló fekete.” (Empirikus tény)", en: "'Ravens are black.' (Empirical fact)", zh: "“乌鸦是黑的。”（经验事实）" }, lang)}</td></tr>
            </tbody>
          </table>
        </div>
        <div class="sim-controls">
          <div class="ctrl" style="flex:1;"><label>${L({ hu: "Tesztelendő maxima (Kategorikus Imperatívusz)", en: "Choose Maxim to Test", zh: "选择待检验的行为准则" }, lang)}</label><select id="maxSel">${maxims.map((m, i) => `<option value="${i}">${L(m.label, lang)}</option>`).join("")}</select></div>
        </div>
        <div class="sim-metrics" id="kantMetrics"></div>
        <div class="sim-log" id="kantLog"></div>
      `;
      const mSel = el.querySelector("#maxSel"), met = el.querySelector("#kantMetrics"), log = el.querySelector("#kantLog");
      function render() {
        const m = maxims[sel];
        const ok = (v) => v ? "PASS ✓" : "FAIL ✗";
        met.innerHTML = `
          <div class="metric-card"><div class="metric-label">Contradiction in Conception</div><div class="metric-val ${m.cc ? "good" : "bad"}">${ok(m.cc)}</div></div>
          <div class="metric-card"><div class="metric-label">Contradiction in Will</div><div class="metric-val ${m.cw ? "good" : "bad"}">${ok(m.cw)}</div></div>
          <div class="metric-card"><div class="metric-label">Humanity as End Formula</div><div class="metric-val ${m.hum ? "good" : "bad"}">${ok(m.hum)}</div></div>
        `;
        log.innerHTML = L(m.exp, lang);
      }
      mSel.addEventListener("change", () => { sel = +mSel.value; render(); });
      render();
    }
  };

  // 6. Hegel Dialectic & Marx Historical Materialism
  window.PHIL.simulators.hegelMarxLab = {
    category: "modern",
    chapter: "ch8",
    title: { hu: "Hegel Úr–Szolga Dialektika & Marx Történelmi Materializmus", en: "Hegel's Master–Slave Dialectic & Marx's Historical Materialism", zh: "黑格尔主奴辩证法与马克思历史唯物主义" },
    desc: { hu: "Léptesd végig Hegel Úr–Szolga dialektikájának 4 fázisát, és figyeld az öntudat/függőség megfordulását!", en: "Step through the 4 stages of Hegel's Master–Slave Dialectic and watch recognition and agency invert through labor.", zh: "逐步推进黑格尔主奴辩证法的四个阶段，观察承认与主体性如何借劳动发生辩证逆转。" },
    mount(el, lang) {
      let step = 0;
      const stages = [
        { title: { hu: "1. Találkozás & Elismerés iránti vágy", en: "1. Encounter & Desire for Recognition", zh: "1. 相遇与对承认的渴望" }, mA: 50, sA: 50, txt: { hu: "Két öntudat találkozik: mindkettő csak egy másik szabad tudat elismerése által bizonyosodhat meg saját értékéről → élet-halál harc indul.", en: "Two self-consciousnesses collide, each demanding recognition from an equal—sparking a life-and-death struggle.", zh: "两个自我意识相遇，彼此要求承认，爆发殊死搏斗。" } },
        { title: { hu: "2. Alávetés: Úr (Herr) és Szolga (Knecht)", en: "2. Subjugation: Master & Slave", zh: "2. 臣服：主人与奴隶的分化" }, mA: 90, sA: 20, txt: { hu: "Az egyik fél jobban féli a halált és aláveti magát (Szolga); a győztes (Úr) uralkodik, és a Szolgát dolgoztatja maga helyett.", en: "One fears death and submits (Slave); the victor (Master) dominates and forces the Slave to labor on nature.", zh: "一方因畏死而臣服成为奴隶，胜者成为主人并强迫奴隶劳作。" } },
        { title: { hu: "3. A Dialektikus Fordulat (Munka & Függőség)", en: "3. The Ironic Reversal (Labor & Dependence)", zh: "3. 辩证逆转（劳动与依赖）" }, mA: 35, sA: 78, txt: { hu: "Az Úr elpuhul, függővé válik, és egy alávetett lény elismerése üres számára! Eközben a Szolga a természetet formáló <em>munkában</em> felfedezi saját alkotóerejét és függetlenségét.", en: "The Master grows idle and gets hollow recognition from an unfree subordinate—while the Slave transforms matter via labor and discovers genuine agency!", zh: "主人陷入空虚依赖（被迫承认毫无价值），奴隶却在改造自然的劳动中锻造出真正的独立与自我意识！" } },
        { title: { hu: "4. Aufhebung & Marx fordulata", en: "4. Aufhebung & Marx's Materialist Turn", zh: "4. 扬弃与马克思的唯物转向" }, mA: 65, sA: 95, txt: { hu: "Hegelnél a kölcsönös, egyenlő elismerés (<em>Sittlichkeit</em> / jogállam) haladja meg az egyenlőtlenséget. <strong>Marx</strong> ezt a történelmi osztályharc és az elidegenedett munka megszüntetéseként értelmezi tovább!", en: "Hegel resolves the asymmetry in mutual constitutional recognition; <strong>Marx</strong> translates the Slave's formative labor into historical class struggle and overcoming alienation.", zh: "黑格尔在平等互认的伦理国家中完成扬弃；<strong>马克思</strong>则将其转化为阶级斗争与消除异化劳动的历史唯物主义！" } }
      ];
      el.innerHTML = `
        <div class="sim-controls">
          <div class="ctrl" style="flex:1;"><label>${L({ hu: "Dialektikus fázis", en: "Dialectical Stage", zh: "辩证阶段" }, lang)} <span id="hStep">1 / 4</span></label><input type="range" id="hSlider" min="0" max="3" step="1" value="0" style="width:240px;" /></div>
        </div>
        <div class="sim-canvas-wrap"><canvas id="hmCanvas"></canvas></div>
        <div class="sim-log" id="hmLog"></div>
      `;
      const slider = el.querySelector("#hSlider"), hStep = el.querySelector("#hStep"), canvas = el.querySelector("#hmCanvas"), log = el.querySelector("#hmLog");
      function draw() {
        const st = stages[step];
        hStep.textContent = `${step + 1} / 4`;
        const ctx = setupCanvas(canvas, 740, 210);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 740, 210);

        // Two dynamic agency bars + Nature node
        const drawBar = (x, y, val, col, label) => {
          ctx.fillStyle = inkColor(); ctx.font = "bold 13px sans-serif"; ctx.fillText(label, x, y - 8);
          ctx.fillStyle = gridColor(); ctx.beginPath(); ctx.roundRect(x, y, 280, 26, 8); ctx.fill();
          ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, (280 * val) / 100, 26, 8); ctx.fill();
          ctx.fillStyle = "#090b12"; ctx.font = "bold 12px monospace"; ctx.fillText(`${val}%`, x + 10, y + 17);
        };
        drawBar(40, 56, st.mA, "#f59e0b", L({ hu: "ÚR (Herr) — Valódi függetlenség & öntudat", en: "MASTER (Herr) — True Agency & Recognition", zh: "主人 — 实际自主性与承认" }, lang));
        drawBar(40, 134, st.sA, "#34d399", L({ hu: "SZOLGA (Knecht) — Munka általi öntudat", en: "SLAVE (Knecht) — Self-Consciousness via Labor", zh: "奴隶 — 经由劳动获得的自我意识" }, lang));

        // Dialectical spiral diagram on right
        const cx = 540, cy = 108;
        ctx.strokeStyle = "#818cf8"; ctx.lineWidth = 2;
        ctx.beginPath();
        for (let a = 0; a <= (step + 1) * Math.PI * 1.15; a += 0.08) {
          const r = 14 + a * 6.5;
          const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.72;
          if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = "#d4a24c"; ctx.font = "bold 12px monospace";
        ctx.fillText("AUFHEBUNG SPIRAL", cx - 58, 28);
        ctx.fillStyle = mutedColor(); ctx.font = "11.5px sans-serif";
        ctx.fillText(L({ hu: "Megszüntetve megőrzés", en: "Negate • Preserve • Elevate", zh: "否定 • 保留 • 提升" }, lang), cx - 64, 192);

        log.innerHTML = `<strong>${L(st.title, lang)}</strong><br/>${L(st.txt, lang)}`;
      }
      slider.addEventListener("input", () => { step = +slider.value; draw(); });
      draw();
    }
  };
})();
