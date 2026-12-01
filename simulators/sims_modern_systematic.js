window.PHIL = window.PHIL || { chapters: [], simulators: {}, books: [], theses: [], conceptAtlas: [], quizzes: [], parts: [] };

(function () {
  const { L, setupCanvas, bgColor, inkColor, mutedColor, gridColor } = window.PHIL._canvasUtils;

  // 7. Formal Logic Truth-Table & Syllogism Lab
  window.PHIL.simulators.logicLanguageLab = {
    category: "contemporary",
    chapter: "ch10",
    title: { hu: "Formális Logika: Igazságtábla-Generátor & Arisztotelészi Szillogizmus", en: "Formal Logic: Live Truth-Table Generator & Syllogism Validator", zh: "形式逻辑：真值表生成器与三段论验证器" },
    desc: { hu: "Tesztelj ítéletlogikai formulákat (tautológia, kontingens, ellentmondás) valódi igazságtáblával, vagy ellenőrizd az arisztotelészi szillogizmusok érvényességét!", en: "Evaluate propositional logic formulas with live truth tables (tautology/contingent/contradiction) and inspect Aristotelian syllogisms.", zh: "用实时真值表检验命题逻辑公式（重言式/偶然式/矛盾式），或验证亚里士多德三段论有效性。" },
    mount(el, lang) {
      const presets = [
        { name: "Modus Ponens: ((P -> Q) & P) -> Q", expr: "((P -> Q) & P) -> Q" },
        { name: "Modus Tollens: ((P -> Q) & !Q) -> !P", expr: "((P -> Q) & !Q) -> !P" },
        { name: "De Morgan: !(P & Q) <-> (!P | !Q)", expr: "!(P & Q) <-> (!P | !Q)" },
        { name: "Fallacy (Affirming Consequent): ((P -> Q) & Q) -> P", expr: "((P -> Q) & Q) -> P" },
        { name: "Contradiction: P & !P", expr: "P & !P" }
      ];
      const syllogisms = [
        { name: "Barbara (AAA-1) — VALID", p1: "All M are P (All humans are mortal)", p2: "All S are M (All Greeks are humans)", c: "Therefore, All S are P (All Greeks are mortal)", valid: true },
        { name: "Celarent (EAE-1) — VALID", p1: "No M are P (No reptiles are mammals)", p2: "All S are M (All snakes are reptiles)", c: "Therefore, No S are P (No snakes are mammals)", valid: true },
        { name: "Undistributed Middle — INVALID FALLACY!", p1: "All P are M (All dogs are mammals)", p2: "All S are M (All cats are mammals)", c: "Therefore, All S are P (All cats are dogs? ✗)", valid: false }
      ];
      let expr = presets[0].expr, sylIdx = 0, mode = "truth";

      function evalFormula(str, env) {
        let s = str.replace(/\s+/g, "");
        // Replace variables safely
        s = s.replace(/\bP\b/g, env.P ? "true" : "false").replace(/\bQ\b/g, env.Q ? "true" : "false").replace(/\bR\b/g, env.R ? "true" : "false");
        // Recursive descent parser for <->, ->, |, &, !, ()
        let pos = 0;
        function parseIff() {
          let v = parseImp();
          while (s.slice(pos, pos + 3) === "<->") { pos += 3; const r = parseImp(); v = (v === r); }
          return v;
        }
        function parseImp() {
          let v = parseOr();
          if (s.slice(pos, pos + 2) === "->") { pos += 2; const r = parseImp(); v = (!v || r); }
          return v;
        }
        function parseOr() {
          let v = parseAnd();
          while (s[pos] === "|") { pos++; const r = parseAnd(); v = v || r; }
          return v;
        }
        function parseAnd() {
          let v = parseNot();
          while (s[pos] === "&") { pos++; const r = parseNot(); v = v && r; }
          return v;
        }
        function parseNot() {
          if (s[pos] === "!") { pos++; return !parseNot(); }
          if (s[pos] === "(") { pos++; const v = parseIff(); if (s[pos] === ")") pos++; return v; }
          if (s.startsWith("true", pos)) { pos += 4; return true; }
          if (s.startsWith("false", pos)) { pos += 5; return false; }
          throw new Error("Syntax");
        }
        const res = parseIff();
        if (pos !== s.length) throw new Error("Syntax");
        return res;
      }

      el.innerHTML = `
        <div class="sim-tabs">
          <button class="sim-tab active" data-m="truth">${L({ hu: "Ítéletlogika Igazságtábla", en: "Propositional Truth Table", zh: "命题逻辑真值表" }, lang)}</button>
          <button class="sim-tab" data-m="syl">${L({ hu: "Szillogizmus Ellenőrző (Venn)", en: "Syllogism Validator", zh: "三段论验证器" }, lang)}</button>
        </div>
        <div class="sim-controls" id="logCtrls"></div>
        <div id="logOut"></div>
      `;
      const ctrls = el.querySelector("#logCtrls"), out = el.querySelector("#logOut");

      function render() {
        if (mode === "truth") {
          ctrls.innerHTML = `
            <div class="ctrl"><label>${L({ hu: "Klasszikus séma", en: "Preset Law / Fallacy", zh: "经典规则/谬误" }, lang)}</label><select id="preSel">${presets.map((p) => `<option value="${p.expr}" ${p.expr === expr ? "selected" : ""}>${p.name}</option>`).join("")}</select></div>
            <div class="ctrl" style="flex:1;min-width:210px;"><label>${L({ hu: "Formula (!, &, |, ->, <->; P, Q)", en: "Formula (!, &, |, ->, <->; P, Q)", zh: "逻辑公式 (!, &, |, ->, <->; P, Q)" }, lang)}</label><input type="text" id="exprIn" value="${expr}" /></div>
          `;
          ctrls.querySelector("#preSel").addEventListener("change", (e) => { expr = e.target.value; render(); });
          ctrls.querySelector("#exprIn").addEventListener("input", (e) => { expr = e.target.value; renderTable(); });
          renderTable();
        } else {
          ctrls.innerHTML = `<div class="ctrl" style="flex:1;"><label>${L({ hu: "Szillogizmus", en: "Select Syllogism", zh: "选择三段论" }, lang)}</label><select id="sylSel">${syllogisms.map((s, i) => `<option value="${i}" ${i === sylIdx ? "selected" : ""}>${s.name}</option>`).join("")}</select></div>`;
          ctrls.querySelector("#sylSel").addEventListener("change", (e) => { sylIdx = +e.target.value; renderSyl(); });
          renderSyl();
        }
      }

      function renderTable() {
        const hasQ = /\bQ\b/.test(expr);
        const rows = hasQ ? [{ P: true, Q: true }, { P: true, Q: false }, { P: false, Q: true }, { P: false, Q: false }] : [{ P: true }, { P: false }];
        try {
          const vals = rows.map((r) => evalFormula(expr, r));
          const allT = vals.every(Boolean), allF = vals.every((v) => !v);
          const status = allT ? { t: "TAUTOLOGY (Logically Valid ✓)", c: "good" } : (allF ? { t: "CONTRADICTION (Unsatisfiable ✗)", c: "bad" } : { t: "CONTINGENT (Not Deductively Valid!)", c: "warn" });
          out.innerHTML = `
            <div class="table-wrap"><table class="qtable">
              <thead><tr><th>P</th>${hasQ ? "<th>Q</th>" : ""}<th>${expr}</th></tr></thead>
              <tbody>${rows.map((r, i) => `<tr><td>${r.P ? "T" : "F"}</td>${hasQ ? `<td>${r.Q ? "T" : "F"}</td>` : ""}<td style="font-weight:700;color:${vals[i] ? "var(--emerald)" : "var(--rose)"};">${vals[i] ? "TRUE" : "FALSE"}</td></tr>`).join("")}</tbody>
            </table></div>
            <div class="sim-metrics"><div class="metric-card"><div class="metric-label">${L({ hu: "Logikai státusz", en: "Logical Status", zh: "逻辑性质" }, lang)}</div><div class="metric-val ${status.c}">${status.t}</div></div></div>
          `;
        } catch {
          out.innerHTML = `<div class="callout warning"><div>${L({ hu: "Szintaktikai hiba! Használd: P, Q, !, &, |, ->, <-> és zárójeleket.", en: "Syntax error! Use P, Q, !, &, |, ->, <-> and parentheses.", zh: "语法错误！请使用 P, Q, !, &, |, ->, <-> 与括号。" }, lang)}</div></div>`;
        }
      }

      function renderSyl() {
        const s = syllogisms[sylIdx];
        out.innerHTML = `
          <div class="math-box">P1: ${s.p1}<br/>P2: ${s.p2}<br/>────────────────────────────<br/>∴   ${s.c}</div>
          <div class="sim-metrics"><div class="metric-card"><div class="metric-label">Validity</div><div class="metric-val ${s.valid ? "good" : "bad"}">${s.valid ? "DEDUCTIVELY VALID ✓" : "FORMAL FALLACY ✗"}</div></div></div>
          <div class="sim-log">${s.valid ? L({ hu: "A konklúzió szükségszerűen következik a premisszák logikai formájából (Arisztotelész 1. alakzat).", en: "The conclusion follows necessarily from the logical form of the premises.", zh: "结论由前提的逻辑形式必然推出（第一格有效式）。" }, lang) : L({ hu: "Középső fogalom eloszlásának hibája (Undistributed Middle): attól, hogy két halmaz része az „emlősöknek”, még nem fedik egymást!", en: "Fallacy of the Undistributed Middle: sharing a larger set ('mammals') does not mean two subsets overlap!", zh: "中项不周延谬误：两个集合都属于“哺乳动物”并不意味着它们彼此包含！" }, lang)}</div>
        `;
      }

      el.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => {
        mode = b.dataset.m;
        el.querySelectorAll(".sim-tab").forEach((x) => x.classList.toggle("active", x.dataset.m === mode));
        render();
      }));
      render();
    }
  };

  // 8. Kuhn Paradigm Shift & Gettier Lab
  window.PHIL.simulators.scienceParadigmLab = {
    category: "contemporary",
    chapter: "ch11",
    title: { hu: "Kuhn Paradigmaváltás-Szimulátor & Gettier Ellenpélda-Labor", en: "Kuhn's Paradigm Shift Simulator & Gettier Case Analyzer", zh: "库恩范式转换模拟器与盖梯尔反例实验室" },
    desc: { hu: "Halmozz fel anomáliákat a normál tudományban, figyeld a Lakatos-féle védőöv kimerülését és a tudományos forradalmat!", en: "Inject empirical anomalies into normal science and watch Lakatos's protective belt stretch until Kuhnian crisis triggers a scientific revolution.", zh: "向常规科学不断注入实验反常，观察拉卡托斯保护带如何拉伸直至触发库恩式科学革命。" },
    mount(el, lang) {
      let anomalies = 2, adHoc = 0, era = 1;
      el.innerHTML = `
        <div class="sim-controls">
          <button class="secondary-btn small" id="addAnom">+ ${L({ hu: "Új anomália (pl. Merkúr perihéliuma)", en: "Add Anomaly (e.g., Mercury Perihelion)", zh: "新增反常实验" }, lang)}</button>
          <button class="ghost-btn small" id="addPatch">+ ${L({ hu: "Ad-hoc védőöv folt (Lakatos)", en: "Add Protective-Belt Patch", zh: "添加保护带辅助假说" }, lang)}</button>
          <button class="primary-btn small" id="revBtn">${L({ hu: "Paradigmaváltás (Forradalom!)", en: "Trigger Paradigm Shift!", zh: "触发范式革命！" }, lang)}</button>
          <button class="ghost-btn small" id="rstBtn">Reset</button>
        </div>
        <div class="sim-canvas-wrap"><canvas id="kuhnCanvas"></canvas></div>
        <div class="sim-metrics" id="kuhnMetrics"></div>
        <div class="sim-log" id="kuhnLog"></div>
      `;
      const canvas = el.querySelector("#kuhnCanvas"), met = el.querySelector("#kuhnMetrics"), log = el.querySelector("#kuhnLog");
      const paradigms = ["Ptolemaic Geocentric", "Newtonian Mechanics", "Einsteinian Relativity", "Quantum Gravity (Future)"];

      function draw() {
        const pressure = Math.max(0, anomalies * 14 - adHoc * 7);
        const state = pressure < 45 ? { lbl: "NORMAL SCIENCE", col: "#34d399" } : (pressure < 85 ? { lbl: "DEGENERATING / CRISIS", col: "#f59e0b" } : { lbl: "REVOLUTION IMMINENT!", col: "#fb7185" });
        const ctx = setupCanvas(canvas, 740, 210);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 740, 210);

        // Draw Hard Core + Protective Belt + Anomalies
        const cx = 190, cy = 105;
        ctx.strokeStyle = state.col; ctx.lineWidth = 3; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.arc(cx, cy, 78 + Math.min(adHoc * 3, 15), 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "rgba(129,140,248,0.22)"; ctx.strokeStyle = "#818cf8"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(cx, cy, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = inkColor(); ctx.font = "bold 11px monospace"; ctx.fillText("HARD CORE", cx - 32, cy + 4);

        for (let i = 0; i < Math.min(anomalies, 18); i++) {
          const a = (i * 2 * Math.PI) / Math.max(anomalies, 1);
          const r = 60 + (i % 2) * 12;
          ctx.fillStyle = "#fb7185"; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 5, 0, Math.PI * 2); ctx.fill();
        }

        // Crisis gauge on right
        ctx.fillStyle = inkColor(); ctx.font = "bold 15px Georgia, serif";
        ctx.fillText(`Paradigm #${era}: ${paradigms[(era - 1) % paradigms.length]}`, 350, 44);
        ctx.fillStyle = mutedColor(); ctx.font = "12px sans-serif";
        ctx.fillText(L({ hu: "Paradigma-válság nyomásmérő", en: "Crisis Pressure Gauge", zh: "范式危机压力指数" }, lang), 350, 78);
        ctx.fillStyle = gridColor(); ctx.beginPath(); ctx.roundRect(350, 88, 350, 26, 8); ctx.fill();
        ctx.fillStyle = state.col; ctx.beginPath(); ctx.roundRect(350, 88, Math.min(350, pressure * 3.5), 26, 8); ctx.fill();
        ctx.fillStyle = "#090b12"; ctx.font = "bold 12px monospace"; ctx.fillText(`${Math.min(100, pressure)}% — ${state.lbl}`, 362, 106);

        ctx.fillStyle = mutedColor(); ctx.font = "12px sans-serif";
        ctx.fillText("Popper: 1 falsifier refutes • Kuhn: Crisis → Revolution • Lakatos: Belt absorbs", 350, 152);
        ctx.fillStyle = "#d4a24c"; ctx.font = "12px monospace";
        ctx.fillText(`Gettier Reminder: Stopped Clock at 12:00 → JTB ✓, Knowledge ✗!`, 350, 180);

        met.innerHTML = `
          <div class="metric-card"><div class="metric-label">Anomalies</div><div class="metric-val bad">${anomalies}</div></div>
          <div class="metric-card"><div class="metric-label">Ad-hoc Patches</div><div class="metric-val warn">${adHoc}</div></div>
          <div class="metric-card"><div class="metric-label">Phase</div><div class="metric-val ${pressure < 45 ? "good" : (pressure < 85 ? "warn" : "bad")}">${state.lbl}</div></div>
        `;
        log.innerHTML = pressure >= 85
          ? L({ hu: "<strong>Tudományos válság!</strong> A védőöv túlterhelődött (degenerálódó program Lakatosnál) — egy új, merész paradigma (pl. Kopernikusz vagy Einstein) forradalmi váltása küszöbön áll!", en: "<strong>Scientific Crisis!</strong> Ad-hoc patches can no longer save the degenerating programme—a Kuhnian paradigm shift is imminent.", zh: "<strong>科学危机爆发！</strong>保护带修补已趋退化，库恩式的范式革命一触即发。" }, lang)
          : L({ hu: "<strong>Normál tudomány:</strong> A tudósok a meglévő paradigma (kemény mag) keretében oldanak meg rejtvényeket; egyetlen anomália még nem dönti meg az elméletet (szemben a naiv popperiánizmussal).", en: "<strong>Normal Science:</strong> Scientists treat early anomalies as puzzles inside the reigning paradigm rather than immediate falsifications.", zh: "<strong>常规科学阶段：</strong>科学家将初期反常视作既有范式内的谜题，而非立即放弃核心理论。" }, lang);
      }
      el.querySelector("#addAnom").addEventListener("click", () => { anomalies++; draw(); });
      el.querySelector("#addPatch").addEventListener("click", () => { adHoc++; draw(); });
      el.querySelector("#revBtn").addEventListener("click", () => { era++; anomalies = 1; adHoc = 0; draw(); });
      el.querySelector("#rstBtn").addEventListener("click", () => { era = 1; anomalies = 2; adHoc = 0; draw(); });
      draw();
    }
  };

  // 9. Foucault Panopticon vs. Habermas Public Sphere
  window.PHIL.simulators.existentialPowerLab = {
    category: "contemporary",
    chapter: "ch13",
    title: { hu: "Foucault Panoptikon vs. Habermas Ideális Beszédhelyzet", en: "Foucault's Panopticon vs. Habermas's Ideal Speech Network", zh: "福柯全景敞视监狱 vs 哈贝马斯理想言谈网络" },
    desc: { hu: "Válts a két modernitás-modell között! Állítsd a megfigyelési bizonytalanságot Foucault Panoptikonjában, és nézd, hogyan válik a láthatatlan torony belső önfegyelemmé!", en: "Toggle between Foucault's asymmetrical Panopticon surveillance architecture and Habermas's symmetrical communicative public sphere.", zh: "在福柯不对称的全景敞视规训结构与哈贝马斯对称的交往公共领域之间切换对比。" },
    mount(el, lang) {
      let mode = "panopticon", opacity = 80;
      el.innerHTML = `
        <div class="sim-tabs">
          <button class="sim-tab active" data-m="panopticon">Foucault: Panopticon (Power/Knowledge)</button>
          <button class="sim-tab" data-m="habermas">Habermas: Ideal Speech Situation</button>
        </div>
        <div class="sim-controls" id="powCtrls"></div>
        <div class="sim-canvas-wrap"><canvas id="powCanvas"></canvas></div>
        <div class="sim-log" id="powLog"></div>
      `;
      const ctrls = el.querySelector("#powCtrls"), canvas = el.querySelector("#powCanvas"), log = el.querySelector("#powLog");

      function renderCtrls() {
        if (mode === "panopticon") {
          ctrls.innerHTML = `<div class="ctrl"><label>${L({ hu: "Torony átlátszatlansága (Bizonytalanság)", en: "Tower Opacity (Uncertainty)", zh: "中心瞭望塔不透明度（不确定性）" }, lang)} <span>${opacity}%</span></label><input type="range" id="opSl" min="0" max="100" value="${opacity}" /></div>`;
          ctrls.querySelector("#opSl").addEventListener("input", (e) => { opacity = +e.target.value; renderCtrls(); draw(); });
        } else {
          ctrls.innerHTML = `<div class="ctrl"><label>${L({ hu: "Hatalmi aszimmetria: 0% • Szabad nyilvános vita", en: "Power Asymmetry: 0% • Uncoerced Dialogue", zh: "权力不对称：0% • 无强制公共商谈" }, lang)}</label></div>`;
        }
      }

      function draw() {
        const ctx = setupCanvas(canvas, 740, 240);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 740, 240);
        const cx = 220, cy = 122, R = 86, cells = 12;
        if (mode === "panopticon") {
          // Surveillance cone
          ctx.fillStyle = `rgba(251, 113, 133, ${0.15 + opacity / 400})`;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, -0.5, 0.5); ctx.closePath(); ctx.fill();
          // Outer ring of isolated cells
          for (let i = 0; i < cells; i++) {
            const a = (i * 2 * Math.PI) / cells;
            const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
            ctx.fillStyle = opacity > 40 ? "#fb7185" : "#94a3b8";
            ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill();
          }
          // Central watchtower
          ctx.fillStyle = "#d4a24c"; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#090b12"; ctx.font = "bold 10px monospace"; ctx.fillText("EYE", cx - 10, cy + 4);

          const selfPolicing = Math.round(20 + opacity * 0.78);
          ctx.fillStyle = inkColor(); ctx.font = "bold 15px Georgia, serif"; ctx.fillText("Disciplinary Self-Policing", 370, 56);
          ctx.fillStyle = gridColor(); ctx.beginPath(); ctx.roundRect(370, 74, 320, 24, 7); ctx.fill();
          ctx.fillStyle = "#fb7185"; ctx.beginPath(); ctx.roundRect(370, 74, 3.2 * selfPolicing, 24, 7); ctx.fill();
          ctx.fillStyle = "#090b12"; ctx.font = "bold 12px monospace"; ctx.fillText(`${selfPolicing}% Internalized Norm`, 382, 91);
          ctx.fillStyle = mutedColor(); ctx.font = "12.5px sans-serif";
          ctx.fillText("• Cells cannot see each other (no horizontal solidarity)", 370, 132);
          ctx.fillText("• Even an EMPTY tower enforces compliance if opaque!", 370, 156);
          log.innerHTML = L({ hu: "<strong>Foucault kulcsgondolata:</strong> Ha a fogoly sosem tudja, pontosan mikor nézik (magas átlátszatlanság), akkor <em>saját maga őrévé válik</em> — a hatalom olcsó, láthatatlan és automatikus lesz!", en: "<strong>Foucault's Insight:</strong> Because inmates never know when they are observed, even an empty watchtower produces constant self-surveillance and 'docile bodies'.", zh: "<strong>福柯洞见：</strong>由于囚徒永远不知道此刻是否被监视，即便塔内空无一人，规训主体也会将监视内化为自动的自我审查。" }, lang);
        } else {
          const pts = [];
          for (let i = 0; i < 8; i++) {
            const a = (i * 2 * Math.PI) / 8;
            pts.push({ x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R });
          }
          ctx.strokeStyle = "rgba(52,211,153,0.4)"; ctx.lineWidth = 1.4;
          for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
          }
          pts.forEach((p) => { ctx.fillStyle = "#34d399"; ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, Math.PI * 2); ctx.fill(); });
          ctx.fillStyle = inkColor(); ctx.font = "bold 15px Georgia, serif"; ctx.fillText("Communicative Rationality", 370, 56);
          ctx.fillStyle = mutedColor(); ctx.font = "12.5px sans-serif";
          ctx.fillText("1. Equal access to public discourse for all affected", 370, 92);
          ctx.fillText("2. Validity claims: Truth, Rightness, Sincerity", 370, 118);
          ctx.fillText("3. Only 'unforced force of the better argument' rules", 370, 144);
          log.innerHTML = L({ hu: "<strong>Habermas válasza Foucault-ra:</strong> A kommunikáció szimmetrikus hálózatában nem az eszközszerű megfigyelés, hanem a kölcsönös igazolhatóság ad demokratikus legitimitást.", en: "<strong>Habermas's Counter-Model:</strong> Symmetrical public discourse replaces asymmetric surveillance with reciprocal reason-giving.", zh: "<strong>哈贝马斯回应福柯：</strong>在对称开放的公共商谈网络中，相互说理而非暗中监控构成民主规范的合法性。" }, lang);
        }
      }
      el.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => {
        mode = b.dataset.m;
        el.querySelectorAll(".sim-tab").forEach((x) => x.classList.toggle("active", x.dataset.m === mode));
        renderCtrls(); draw();
      }));
      renderCtrls(); draw();
    }
  };

  // 10. Ethics Dilemma Engine
  window.PHIL.simulators.ethicsDilemmaLab = {
    category: "systematic",
    chapter: "ch14",
    title: { hu: "Etikai Dilemma Motor (Villamos, Transzplantáció, Vízbefúló Gyermek)", en: "Moral Dilemma Engine (Trolley, Transplant, Drowning Child)", zh: "道德两难推理引擎（电车、器官移植、溺水儿童）" },
    desc: { hu: "Válassz egy klasszikus erkölcsi dilemmát, dönts benne, és nézd meg, hogyan ítélné meg a helyzetedet Arisztotelész, Kant, Mill és Scanlon!", en: "Choose a classic moral dilemma, cast your own verdict, and compare Aristotle, Kant, Mill, and Scanlon side by side.", zh: "在五大经典道德困境中作出你的抉择，并实时对比亚里士多德、康德、密尔与斯坎伦的伦理评判。" },
    mount(el, lang) {
      const cases = [
        { title: { hu: "1. Villamos — Váltókar (5 vs. 1)", en: "1. Trolley — Switch (5 vs. 1)", zh: "1. 电车难题 — 拉闸版（5换1）" }, prompt: { hu: "Egy elszabadult villamos 5 munkás felé robog. Ha meghúzod a kart, mellékvágányra tér, ahol 1 munkás áll.", en: "A runaway trolley heads toward 5 workers. Pulling a lever diverts it onto a side track where 1 worker stands.", zh: "失控电车冲向5名工人。拉动扳手可将其转至只有1名工人的侧轨。" }, optA: { hu: "Meghúzom a kart (1 hal meg, 5 megmenekül)", en: "Pull the lever (save 5, 1 dies)", zh: "拉动扳手（救5人，1人死）" }, optB: { hu: "Nem avatkozom be", en: "Do not intervene", zh: "不干预" }, views: { util: "PULL ✓ (+4 net lives saved)", kant: "CONTESTED (Double Effect: death is side-effect, not direct means)", virt: "TRAGIC CHOICE (compassion vs. restraint)", cont: "PULL ✓ (prior agreement behind veil favors 5/6 survival)" } },
        { title: { hu: "2. Villamos — Felüljáró (Kövér ember)", en: "2. Trolley — Footbridge (Push 1)", zh: "2. 电车难题 — 天桥推人版" }, prompt: { hu: "Egy felüljárón állsz egy nagydarab férfi mellett. Ha lelököd a sínekre, a teste megállítja a villamost és megment 5 embert.", en: "Standing on a footbridge beside a large man: pushing him onto the track physically stops the trolley, saving 5.", zh: "你站在天桥上，将身旁壮汉推下轨道可用其身体拦停电车救下5人。" }, optA: { hu: "Lelököm (5 élet > 1 élet)", en: "Push him to save 5", zh: "推下他救5人" }, optB: { hu: "NEM lököm le!", en: "Refuse to push!", zh: "拒绝推人！" }, views: { util: "ACT-UTIL: PUSH ✓ (Rule-Util: NO ✗ — destroys social trust)", kant: "STRICTLY FORBIDDEN ✗ (uses a human body directly as a mere means!)", virt: "REFUSE ✗ (a just, compassionate person cannot intentionally kill an innocent)", cont: "REFUSE ✗ (the innocent bystander has decisive grounds to reject)" } },
        { title: { hu: "3. A Transzplantációs Sebész (Judith Thomson)", en: "3. Transplant Surgeon (5 Organs)", zh: "3. 器官移植外科医生" }, prompt: { hu: "5 haldokló beteg vár 5 különböző szervre. Betér egy teljesen egészséges utazó kontrollra — titokban megmenthetnél 5 életet az övé árán.", en: "5 dying patients need 5 organs. A healthy traveler walks in for a checkup—secretly harvesting his organs saves 5.", zh: "5名垂危病人急需器官，一名健康路人来做体检——秘密牺牲他可救5人。" }, optA: { hu: "Feláldozom az egyet ötért", en: "Sacrifice 1 for 5", zh: "牺牲1人救5人" }, optB: { hu: "Elutasítom!", en: "Absolutely refuse!", zh: "坚决拒绝！" }, views: { util: "CRISIS FOR ACT-UTIL! (Rule-utilitarianism rejects to protect hospital trust)", kant: "ABSOLUTE PROHIBITION ✗ (gross violation of human dignity)", virt: "MONSTROUS VICE ✗ (violates medical integrity & justice)", cont: "REJECTED ✗ (nobody could reasonably accept a world of murderous hospitals)" } },
        { title: { hu: "4. Peter Singer: A Vízbefúló Gyermek", en: "4. Peter Singer: Drowning Child", zh: "4. 彼得·辛格：浅池溺水儿童" }, prompt: { hu: "Egy sekély tóban fuldoklik egy kisgyermek. Ha belegázolsz, tönkremegy a 150 ezer Ft-os cipőd/öltönyöd. Ha ez kötelesség, miért nem kötelesség ugyanennyit adni életmentő jótékonyságra?", en: "A toddler is drowning in a shallow pond; saving them ruins your expensive suit. If rescuing them is mandatory, why isn't donating the same sum to save a distant child?", zh: "浅水池中有幼童溺水，跳水救人会毁掉你昂贵的西装；若救人是义务，为何捐出同等金钱拯救远方饥童不是义务？" }, optA: { hu: "Igen, a távolság erkölcsileg irreleváns (Singer)", en: "Yes, physical distance is morally irrelevant", zh: "是的，空间距离在道德上无关紧要" }, optB: { hu: "Vannak jogos személyes határok (Williams)", en: "Special ties & personal projects matter too", zh: "个人生活计划与亲疏关系同样正当" }, views: { util: "RESCUE & DONATE ✓ (impartial effective altruism — Singer)", kant: "RESCUE ✓ (imperfect duty of beneficence allows latitude on how much to give)", virt: "GENEROSITY ✓ (balance between selfishness and self-effacing fanaticism)", cont: "RESCUE ✓ (moderate rescue principle without demanding total self-sacrifice)" } }
      ];
      let idx = 0, pick = null;

      el.innerHTML = `
        <div class="sim-tabs" id="ethTabs"></div>
        <div class="sim-log" id="ethPrompt" style="margin-top:0;margin-bottom:12px;"></div>
        <div class="btn-row" id="ethBtns" style="margin-bottom:12px;"></div>
        <div class="sim-metrics" id="ethViews"></div>
      `;
      const tabs = el.querySelector("#ethTabs"), pr = el.querySelector("#ethPrompt"), btns = el.querySelector("#ethBtns"), views = el.querySelector("#ethViews");

      function render() {
        const c = cases[idx];
        tabs.innerHTML = cases.map((x, i) => `<button class="sim-tab ${i === idx ? "active" : ""}" data-i="${i}">${L(x.title, lang)}</button>`).join("");
        tabs.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { idx = +b.dataset.i; pick = null; render(); }));
        pr.innerHTML = `<strong>${L(c.title, lang)}</strong><br/>${L(c.prompt, lang)}`;
        btns.innerHTML = `
          <button class="${pick === "A" ? "primary-btn" : "secondary-btn"} small" id="btnA">A: ${L(c.optA, lang)}</button>
          <button class="${pick === "B" ? "primary-btn" : "secondary-btn"} small" id="btnB">B: ${L(c.optB, lang)}</button>
        `;
        btns.querySelector("#btnA").addEventListener("click", () => { pick = "A"; render(); });
        btns.querySelector("#btnB").addEventListener("click", () => { pick = "B"; render(); });
        views.innerHTML = `
          <div class="metric-card"><div class="metric-label">Utilitarianism (Mill / Singer)</div><div style="font-size:12.6px;margin-top:4px;color:var(--text-primary);">${c.views.util}</div></div>
          <div class="metric-card"><div class="metric-label">Deontology (Kant)</div><div style="font-size:12.6px;margin-top:4px;color:var(--text-primary);">${c.views.kant}</div></div>
          <div class="metric-card"><div class="metric-label">Virtue Ethics (Aristotle)</div><div style="font-size:12.6px;margin-top:4px;color:var(--text-primary);">${c.views.virt}</div></div>
          <div class="metric-card"><div class="metric-label">Contractualism (Scanlon)</div><div style="font-size:12.6px;margin-top:4px;color:var(--text-primary);">${c.views.cont}</div></div>
        `;
      }
      render();
    }
  };

  // 11. Rawls's Veil of Ignorance Simulator
  window.PHIL.simulators.veilOfIgnoranceLab = {
    category: "systematic",
    chapter: "ch15",
    title: { hu: "Rawls Tudatlanság Fátyla & Igazságossági Szimulátor", en: "Rawls's Veil of Ignorance & Distributive Justice Simulator", zh: "罗尔斯“无知之幕”与分配正义模拟器" },
    desc: { hu: "Válassz társadalmi berendezkedést a Tudatlanság Fátyla mögött (nem tudod, melyik jövedelmi ötödbe születsz!), majd húzz sorsot a születési lottón!", en: "Pick a society behind the Veil of Ignorance (not knowing which quintile you'll be born into), compare worst-off vs. average welfare, and roll the Birth Lottery!", zh: "在“无知之幕”后选择一种社会制度，对比最不利者福祉与平均福祉，并抽取“出生乐透”检验你的选择！" },
    mount(el, lang) {
      const societies = [
        { id: "rawls", name: { hu: "Rawls: Különbségi Elv (Maximin)", en: "Rawls: Difference Principle", zh: "罗尔斯：差别原则" }, q: [48, 62, 78, 96, 130], col: "#34d399" },
        { id: "util", name: { hu: "Utilitarista: Max Átlag", en: "Utilitarian: Max Average", zh: "功利主义：最大平均" }, q: [14, 42, 85, 135, 224], col: "#818cf8" },
        { id: "nozick", name: { hu: "Nozick: Minimális Állam / Piac", en: "Nozick: Libertarian Market", zh: "诺齐克：自由市场最小国家" }, q: [18, 36, 70, 128, 258], col: "#f59e0b" },
        { id: "egal", name: { hu: "Szigorú Egalitarizmus", en: "Strict Egalitarianism", zh: "严格平均主义" }, q: [40, 40, 40, 40, 40], col: "#2dd4bf" }
      ];
      let sel = 0, roll = null;

      el.innerHTML = `
        <div class="sim-tabs" id="veilTabs"></div>
        <div class="sim-controls">
          <button class="primary-btn small" id="rollBtn">🎲 ${L({ hu: "Fátyol lehull: Születési Lottó!", en: "Lift the Veil: Roll Birth Lottery!", zh: "揭开帷幕：抽取出生乐透！" }, lang)}</button>
        </div>
        <div class="sim-canvas-wrap"><canvas id="veilCanvas"></canvas></div>
        <div class="sim-metrics" id="veilMetrics"></div>
        <div class="sim-log" id="veilLog"></div>
      `;
      const tabs = el.querySelector("#veilTabs"), canvas = el.querySelector("#veilCanvas"), met = el.querySelector("#veilMetrics"), log = el.querySelector("#veilLog");

      function draw() {
        const s = societies[sel];
        tabs.innerHTML = societies.map((x, i) => `<button class="sim-tab ${i === sel ? "active" : ""}" data-i="${i}">${L(x.name, lang)}</button>`).join("");
        tabs.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { sel = +b.dataset.i; roll = null; draw(); }));

        const ctx = setupCanvas(canvas, 740, 220);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 740, 220);
        const labels = ["Q1 (Worst-off 20%)", "Q2", "Q3 (Median)", "Q4", "Q5 (Top 20%)"];
        s.q.forEach((v, i) => {
          const x = 44 + i * 136, bh = (v / 260) * 150, y = 180 - bh;
          const isMe = roll === i;
          ctx.fillStyle = isMe ? "#fb7185" : s.col;
          ctx.beginPath(); ctx.roundRect(x, y, 88, bh, [8, 8, 0, 0]); ctx.fill();
          ctx.fillStyle = inkColor(); ctx.font = "bold 12px monospace"; ctx.fillText(`${v}k`, x + 28, y - 6);
          ctx.fillStyle = isMe ? "#fb7185" : mutedColor(); ctx.font = "11px sans-serif"; ctx.fillText(labels[i], x - 6, 200);
          if (isMe) { ctx.fillStyle = "#fb7185"; ctx.font = "bold 11px sans-serif"; ctx.fillText("★ YOU", x + 22, y - 22); }
        });

        const avg = (s.q.reduce((a, b) => a + b, 0) / 5).toFixed(1);
        const minV = s.q[0], ratio = (s.q[4] / s.q[0]).toFixed(1);
        met.innerHTML = `
          <div class="metric-card"><div class="metric-label">${L({ hu: "Legrosszabb helyzetű (Q1)", en: "Least Advantaged (Q1)", zh: "最不利阶层 (Q1)" }, lang)}</div><div class="metric-val ${minV >= 45 ? "good" : "bad"}">${minV}k</div></div>
          <div class="metric-card"><div class="metric-label">${L({ hu: "Társadalmi átlag", en: "Mean Welfare", zh: "社会平均福利" }, lang)}</div><div class="metric-val info">${avg}k</div></div>
          <div class="metric-card"><div class="metric-label">Top / Bottom Ratio</div><div class="metric-val warn">${ratio}×</div></div>
        `;
        log.innerHTML = roll !== null
          ? L({ hu: `<strong>A Fátyol lehullt!</strong> A <strong>Q${roll + 1}</strong> csoportba születtél — jövedelmed: <strong>${s.q[roll]}k</strong>. Rawls érve: ha komolyan félsz attól, hogy Q1-be születhetsz, a Különbségi Elvet választod (48k még mindig jobb, mint a szigorú egalitarizmus 40k-ja, mert az ösztönzők nagyobb tortát sütnek!).`, en: `<strong>Veil Lifted!</strong> You were born into <strong>Q${roll + 1}</strong> with welfare <strong>${s.q[roll]}k</strong>. Notice Rawls beats strict egalitarianism (48k > 40k for Q1) because permissible inequalities grow the pie for the worst-off!`, zh: `<strong>无知之幕揭开！</strong>你出生在 <strong>Q${roll + 1}</strong> 阶层，获得 <strong>${s.q[roll]}k</strong>。注意罗尔斯方案的最不利者（48k）高于严格平均主义（40k），因为适度激励做大了蛋糕！` }, lang)
          : L({ hu: "<strong>Különbségi Elv vs. Utilitarizmus:</strong> Az utilitarista társadalomnak magasabb az átlaga (100k > 82.8k), de a legalsó 20% nyomorog (14k). Rawls szerint a Tudatlanság Fátyla mögött senki nem kockáztatná ezt!", en: "<strong>Difference Principle vs. Utilitarianism:</strong> Utilitarianism has higher mean (100k), yet leaves the bottom quintile at 14k. Rawls argues rational agents behind the Veil maximize the floor (maximin).", zh: "<strong>差别原则 vs 功利主义：</strong>功利主义均值更高（100k），但底层仅得14k；罗尔斯认为理性人在无知之幕后会最大化最低保障。" }, lang);
      }
      el.querySelector("#rollBtn").addEventListener("click", () => { roll = Math.floor(Math.random() * 5); draw(); });
      draw();
    }
  };

  // 12. Philosophy of Mind: Chinese Room + Ship of Theseus + Mary's Room
  window.PHIL.simulators.mindConsciousnessLab = {
    category: "systematic",
    chapter: "ch16",
    title: { hu: "Elme-filozófiai Labor: Kínai Szoba, Mary Szobája & Thészeusz Hajója", en: "Philosophy of Mind Lab: Chinese Room, Mary's Room & Ship of Theseus", zh: "心灵哲学实验室：中文屋、玛丽的房间与忒修斯之船" },
    desc: { hu: "Próbáld ki Searle Kínai Szobáját (szintaxis vs. szemantika), lépj ki Mary fekete-fehér szobájából, és cseréld le Thészeusz hajójának deszkáit 0%-tól 100%-ig!", en: "Run Searle's Chinese Room rulebook, step out of Mary's monochrome room into color qualia, and replace planks on the Ship of Theseus.", zh: "亲历塞尔中文屋规则匹配、走出玛丽的黑白房间体验感质，并逐步替换忒修斯之船的木板。" },
    mount(el, lang) {
      let tab = "chinese", planks = 0, maryOut = false, crOut = "";
      const rules = [
        { inTok: "你好吗？", rule: "IF input == [你好吗？] → OUTPUT [我很好，谢谢！]", outTok: "我很好，谢谢！", meaning: { hu: "„Hogy vagy?” → „Jól vagyok, köszönöm!”", en: "'How are you?' → 'I am fine, thank you!'", zh: "“你好吗？” → “我很好，谢谢！”" } },
        { inTok: "什么是意识？", rule: "IF input == [什么是意识？] → OUTPUT [主观体验与感质。]", outTok: "主观体验与感质。", meaning: { hu: "„Mi a tudat?” → „Szubjektív élmény és kvalia.”", en: "'What is consciousness?' → 'Subjective experience and qualia.'", zh: "“什么是意识？” → “主观体验与感质。”" } }
      ];
      let crIdx = 0;

      el.innerHTML = `
        <div class="sim-tabs">
          <button class="sim-tab active" data-t="chinese">Searle: Chinese Room</button>
          <button class="sim-tab" data-t="theseus">Ship of Theseus</button>
          <button class="sim-tab" data-t="mary">Jackson: Mary's Room</button>
        </div>
        <div id="mindBody"></div>
      `;
      const body = el.querySelector("#mindBody");

      function render() {
        if (tab === "chinese") {
          const r = rules[crIdx];
          body.innerHTML = `
            <div class="sim-controls">
              <div class="ctrl"><label>${L({ hu: "Beérkező kínai jel (nem érted!)", en: "Incoming Chinese Token", zh: "传入的符号串" }, lang)}</label><select id="crSel">${rules.map((x, i) => `<option value="${i}" ${i === crIdx ? "selected" : ""}>${x.inTok}</option>`).join("")}</select></div>
              <button class="primary-btn small" id="crRun">${L({ hu: "Szabálykönyv futtatása (Szintaxis)", en: "Execute Rulebook (Syntax Only)", zh: "按规则书机械输出" }, lang)}</button>
            </div>
            <div class="math-box">RULEBOOK: ${r.rule}${crOut ? `<br/>OUTPUT SENT OUTSIDE: <strong>${crOut}</strong>` : ""}</div>
            <div class="sim-log">${crOut ? L({ hu: `<strong>Turing-teszt: SIKERES ✓ — Valódi megértés?</strong> Kívülről tökéletesen válaszoltál (${L(r.meaning, lang)}), mégis csak formákat párosítottál! Searle: a szintaxis ≠ szemantika. (<em>Rendszer-válasz</em>: talán nem az ember, hanem a teljes szoba+könyv rendszer „ért”?)`, en: `<strong>Turing Test: PASSED ✓ — Genuine Understanding?</strong> Outside observers see fluent Chinese (${L(r.meaning, lang)}), yet inside you merely matched squiggles! Searle: Syntax alone never yields semantics.`, zh: `<strong>图灵测试：通过 ✓ —— 但你真的懂了吗？</strong>外部观察者看到流畅中文，屋内人却只是机械匹配笔画！塞尔借此区分句法运算与语义理解。` }, lang) : L({ hu: "Kattints a szabálykönyv futtatására, és tapasztald meg Searle érvét az Erős AI (és a mai LLM-ek) ellen!", en: "Run the rulebook to experience Searle's argument against Strong AI (and contemporary LLMs).", zh: "点击运行规则书，亲身体验塞尔针对强人工智能的著名论证。" }, lang)}</div>
          `;
          body.querySelector("#crSel").addEventListener("change", (e) => { crIdx = +e.target.value; crOut = ""; render(); });
          body.querySelector("#crRun").addEventListener("click", () => { crOut = rules[crIdx].outTok; render(); });
        } else if (tab === "theseus") {
          body.innerHTML = `
            <div class="sim-controls"><div class="ctrl" style="flex:1;"><label>${L({ hu: "Kicserélt eredeti deszkák aránya", en: "Original Planks Replaced", zh: "已替换原始木板比例" }, lang)} <span>${planks}%</span></label><input type="range" id="plSl" min="0" max="100" step="10" value="${planks}" style="width:240px;" /></div></div>
            <div class="sim-canvas-wrap"><canvas id="shipCanvas"></canvas></div>
            <div class="sim-log" id="shipLog"></div>
          `;
          const ctx = setupCanvas(body.querySelector("#shipCanvas"), 720, 170);
          ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 720, 170);
          // Ship A (continuously sailing)
          ctx.fillStyle = inkColor(); ctx.font = "bold 12px sans-serif"; ctx.fillText("Ship A (Continuous Form & Crew)", 40, 28);
          for (let i = 0; i < 10; i++) {
            ctx.fillStyle = i < planks / 10 ? "#818cf8" : "#d4a24c";
            ctx.fillRect(40 + i * 26, 48, 22, 54);
          }
          // Ship B (Hobbes's reassembled old planks!)
          ctx.fillStyle = inkColor(); ctx.fillText("Ship B (Hobbes's Twist: Rebuilt from Old Planks!)", 370, 28);
          for (let i = 0; i < 10; i++) {
            ctx.fillStyle = i < planks / 10 ? "#d4a24c" : gridColor();
            ctx.fillRect(370 + i * 26, 48, 22, 54);
          }
          ctx.fillStyle = mutedColor(); ctx.font = "11.5px monospace";
          ctx.fillText("■ Gold = Original Wood   ■ Indigo = New Wood", 40, 134);
          body.querySelector("#shipLog").innerHTML = planks === 100
            ? L({ hu: "<strong>Hobbes csavarja (100% csere!):</strong> Ha valaki összegyűjtötte az összes kidobott eredeti deszkát és újraépítette belőlük a B hajót — melyik az „igazi” Thészeusz hajója? A folytonos forma (A) vagy az eredeti anyag (B)? Ugyanez a paradoxon él a személyes azonosságnál (Locke vs. Parfit)!", en: "<strong>Hobbes's Twist (100% Replaced!):</strong> If someone reassembles all discarded original planks into Ship B, which is the 'real' Ship of Theseus—continuous functional Ship A or original-matter Ship B?", zh: "<strong>霍布斯升级版（100%替换）：</strong>若有人用拆下的全部旧木板另造B船，哪艘才是真正的忒修斯之船？持续功能的A船还是原始质料的B船？" }, lang)
            : L({ hu: `Jelenleg a deszkák ${planks}%-a új. Húzd el 100%-ig Hobbes klasszikus paradoxonáért!`, en: `${planks}% of planks replaced. Slide to 100% to trigger Thomas Hobbes's reassembly paradox!`, zh: `当前已替换 ${planks}% 木板，拉至 100% 触发霍布斯重组悖论！` }, lang);
          body.querySelector("#plSl").addEventListener("input", (e) => { planks = +e.target.value; render(); });
        } else {
          body.innerHTML = `
            <div class="sim-controls"><button class="primary-btn small" id="maryBtn">${maryOut ? L({ hu: "Vissza a fekete-fehér szobába", en: "Return to B&W Room", zh: "返回黑白房间" }, lang) : L({ hu: "Mary kilép és először lát PIROSAT!", en: "Mary Steps Outside & Sees RED!", zh: "玛丽走出房间首次看见红色！" }, lang)}</button></div>
            <div style="border-radius:12px;padding:24px;text-align:center;border:1px solid var(--border);background:${maryOut ? "linear-gradient(135deg,#dc2626,#f59e0b)" : "#1f2937"};color:#ffffff;font-family:var(--font-serif);font-size:20px;transition:all 0.35s;">
              ${maryOut ? "🍎 QUALIA: 'So THIS is what red looks like!'" : "⬛ Mary knows λ = 700nm & every V4 neuron firing — in monochrome."}
            </div>
            <div class="sim-log">${maryOut ? L({ hu: "<strong>Frank Jackson (1982) Tudás-érve:</strong> Mary a szobában már <em>minden fizikai tényt</em> tudott a színlátásról. Ha most mégis újat tanult („milyen pirosat látni”), akkor léteznek nem-fizikai tények (<em>kvalia</em>) — tehát a fizikalizmus hiányos!", en: "<strong>Frank Jackson's Knowledge Argument (1982):</strong> Mary already knew ALL physical facts inside the room. If she learns something new upon seeing red, physicalism leaves out subjective qualia!", zh: "<strong>杰克逊知识论证（1982）：</strong>玛丽在屋内已掌握全部物理事实，若走出房间看到红色仍学到新知识，则物理主义遗漏了主观感质（Qualia）！" }, lang) : L({ hu: "Mary briliáns idegtudós, aki egész életében fekete-fehér szobában élt, de mindent tud a fényhullámokról és a látókéregről. Kattints, hogy kilépjen!", en: "Mary is a brilliant neuroscientist raised in a monochrome room knowing all physical facts of vision. Click to let her step outside!", zh: "玛丽是终生住在黑白房间的神经科学家，通晓一切光学与大脑物理事实。点击让她走出房间！" }, lang)}</div>
          `;
          body.querySelector("#maryBtn").addEventListener("click", () => { maryOut = !maryOut; render(); });
        }
      }
      el.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => {
        tab = b.dataset.t;
        el.querySelectorAll(".sim-tab").forEach((x) => x.classList.toggle("active", x.dataset.t === tab));
        render();
      }));
      render();
    }
  };

  // 13. 2,600-Year Philosophical Influence Network
  window.PHIL.simulators.timelineNetworkLab = {
    category: "systematic",
    chapter: "all",
    title: { hu: "2600 Éves Filozófiatörténeti Hatásháló (Interaktív Gráf)", en: "2,600-Year Philosophical Influence Network (Interactive Graph)", zh: "2600年哲学思想影响网络（交互图谱）" },
    desc: { hu: "Kattints bármely filozófusra a hálózatban, és lásd azonnal, kire épített, kit cáfolt, és melyik fejezetben találod!", en: "Click any philosopher node to inspect who influenced them, whom they refuted, and jump straight to their chapter.", zh: "点击任意哲学家节点，立即查看其师承批判链条并跳转至对应章节。" },
    mount(el, lang, hooks) {
      const nodes = [
        { id: "plato", label: "Plato", yr: "-380", x: 70, y: 80, ch: "ch2", col: "#d4a24c", desc: { hu: "Ideatan, Állam — az egész nyugati metafizika forrása.", en: "Theory of Forms & Republic — source of Western idealism.", zh: "理念论与理想国——西方唯心主义源头。" } },
        { id: "aristotle", label: "Aristotle", yr: "-340", x: 70, y: 185, ch: "ch2", col: "#d4a24c", desc: { hu: "Platón tanítványa és kritikusa: hülémorfizmus, logika, erényetika.", en: "Plato's student & critic: hylomorphism, logic, virtue ethics.", zh: "柏拉图门生与批判者：质料形式论、逻辑与美德伦理。" } },
        { id: "aquinas", label: "Aquinas", yr: "1270", x: 185, y: 185, ch: "ch4", col: "#f59e0b", desc: { hu: "Arisztotelész + Avicenna keresztény szintézise (Öt Út, természetjog).", en: "Synthesizes Aristotle & Avicenna into High Scholasticism.", zh: "综合亚里士多德与阿维森纳构建经院哲学高峰。" } },
        { id: "descartes", label: "Descartes", yr: "1641", x: 265, y: 75, ch: "ch5", col: "#c084fc", desc: { hu: "Újkori fordulat: Cogito, racionalizmus, test–lélek dualizmus.", en: "Modern turn: Cogito, rationalism, mind–body dualism.", zh: "近代哲学转向：我思故我在与心身二元论。" } },
        { id: "hume", label: "Hume", yr: "1748", x: 350, y: 185, ch: "ch6", col: "#34d399", desc: { hu: "Brit empirizmus csúcsa: indukció és okság kritikája — felébresztette Kantot!", en: "Peak of empiricism: induction & causation critique—woke Kant!", zh: "经验论巅峰：因果与归纳怀疑论——惊醒康德！" } },
        { id: "kant", label: "KANT ★", yr: "1781", x: 440, y: 128, ch: "ch7", col: "#d4a24c", desc: { hu: "A nagy szintézis: kopernikuszi fordulat, szintetikus a priori, Kategorikus Imperatívusz.", en: "Grand synthesis of rationalism & empiricism; Copernican Revolution.", zh: "综合唯理与经验的哥白尼革命，西方哲学核心枢纽。" } },
        { id: "hegel", label: "Hegel", yr: "1807", x: 535, y: 68, ch: "ch8", col: "#fb7185", desc: { hu: "Kant magánvalójának meghaladása történeti dialektikával (Aufhebung).", en: "Historicizes Kant into dialectical Spirit & Master–Slave.", zh: "以历史辩证法与扬弃超越康德物自体。" } },
        { id: "marx", label: "Marx", yr: "1848", x: 645, y: 45, ch: "ch8", col: "#fb7185", desc: { hu: "Hegel materialista megfordítása: elidegenedés, osztályharc.", en: "Inverts Hegel into Historical Materialism & critique of capital.", zh: "将黑格尔辩证法倒立为历史唯物主义。" } },
        { id: "nietzsche", label: "Nietzsche", yr: "1887", x: 545, y: 205, ch: "ch9", col: "#f59e0b", desc: { hu: "Platón, kereszténység és Kant radikális genealógiai kritikája → Foucault.", en: "Genealogy of morals, perspectivism, overcoming nihilism → Foucault.", zh: "批判柏拉图与传统道德，深刻开启福柯谱系学。" } },
        { id: "witt", label: "Wittgenstein", yr: "1921/53", x: 660, y: 128, ch: "ch10", col: "#818cf8", desc: { hu: "Analitikus nyelvfordulat: Tractatus → Filozófiai vizsgálódások.", en: "Analytic linguistic turn: Picture Theory → Language-Games.", zh: "分析语言转向：从图像论到语言游戏。" } },
        { id: "heidegger", label: "Heidegger", yr: "1927", x: 655, y: 205, ch: "ch12", col: "#c084fc", desc: { hu: "Dasein, Lét és idő → Sartre, Gadamer, Derrida, Foucault.", en: "Being and Time (Dasein) → Sartre, Gadamer, Derrida, Foucault.", zh: "此在生存分析，开启萨特、伽达默尔与德里达。" } }
      ];
      const edges = [
        ["plato", "aristotle"], ["aristotle", "aquinas"], ["plato", "descartes"], ["descartes", "kant"],
        ["hume", "kant"], ["kant", "hegel"], ["hegel", "marx"], ["kant", "nietzsche"],
        ["kant", "witt"], ["hume", "witt"], ["nietzsche", "heidegger"], ["hegel", "heidegger"]
      ];
      let picked = "kant";

      el.innerHTML = `
        <div class="sim-canvas-wrap"><canvas id="netCanvas" style="cursor:pointer;"></canvas></div>
        <div class="sim-log" id="netLog"></div>
      `;
      const canvas = el.querySelector("#netCanvas"), log = el.querySelector("#netLog");

      function draw() {
        const ctx = setupCanvas(canvas, 740, 255);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 740, 255);
        edges.forEach(([a, b]) => {
          const na = nodes.find((n) => n.id === a), nb = nodes.find((n) => n.id === b);
          const hi = a === picked || b === picked;
          ctx.strokeStyle = hi ? "#f0c46c" : gridColor();
          ctx.lineWidth = hi ? 2.4 : 1.3;
          ctx.beginPath(); ctx.moveTo(na.x, na.y); ctx.lineTo(nb.x, nb.y); ctx.stroke();
        });
        nodes.forEach((n) => {
          const isP = n.id === picked;
          ctx.fillStyle = isP ? n.col : bgColor();
          ctx.strokeStyle = n.col; ctx.lineWidth = isP ? 3 : 2;
          ctx.beginPath(); ctx.arc(n.x, n.y, isP ? 22 : 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = isP ? "#090b12" : inkColor(); ctx.font = "bold 10.5px sans-serif";
          ctx.textAlign = "center"; ctx.fillText(n.label, n.x, n.y + 3);
          ctx.fillStyle = mutedColor(); ctx.font = "9.5px monospace"; ctx.fillText(n.yr, n.x, n.y + 31);
        });
        ctx.textAlign = "left";
        const cur = nodes.find((n) => n.id === picked);
        log.innerHTML = `<strong>${cur.label} (${cur.yr})</strong> — ${L(cur.desc, lang)} <button class="ghost-btn small" id="netJump" style="margin-left:8px;">${cur.ch.toUpperCase()} →</button>`;
        log.querySelector("#netJump").addEventListener("click", () => { if (hooks && hooks.jumpToChapter) hooks.jumpToChapter(cur.ch); });
      }
      canvas.addEventListener("click", (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 740;
        const y = ((e.clientY - rect.top) / rect.height) * 255;
        let best = null, bd = 34;
        nodes.forEach((n) => { const d = Math.hypot(n.x - x, n.y - y); if (d < bd) { bd = d; best = n.id; } });
        if (best) { picked = best; draw(); }
      });
      draw();
    }
  };

  // 14. Live Comprehensive Exam (Szigorlat) Drawer & Timer
  window.PHIL.simulators.examSimulatorLab = {
    category: "systematic",
    chapter: "all",
    title: { hu: "Éles Filozófiai Szigorlat Tételhúzó & 3 Perces Vázlat-Időzítő", en: "Live Comprehensive Exam Drawer & 3-Minute Outline Timer", zh: "哲学综合考模拟抽题器与3分钟提纲计时器" },
    desc: { hu: "Húzz éles szigorlati párost (1 történeti + 1 szisztematikus tétel + 2 kötelező alapmű), gyakorold a 3 perces szóbeli vázlatírást, majd ellenőrizd a mintamegoldással!", en: "Draw a realistic exam pair (1 Historical + 1 Systematic thesis + 2 primary books), practice a timed 3-minute outline, and check against the model answer.", zh: "随机抽取“1道哲学史 + 1道系统哲学”双题组合，进行3分钟限时提纲演练并核对满分范例。" },
    mount(el, lang) {
      let drawn = null, secLeft = 180, timerId = null, showAns = false;

      el.innerHTML = `
        <div class="sim-controls">
          <button class="primary-btn small" id="drawBtn">🎲 ${L({ hu: "Új szigorlati tételpár húzása", en: "Draw New Exam Pair", zh: "抽取新考题组合" }, lang)}</button>
          <button class="secondary-btn small" id="timerBtn">⏱ ${L({ hu: "3 perces időzítő indítása", en: "Start 3-Min Timer", zh: "启动3分钟计时" }, lang)}</button>
          <button class="ghost-btn small" id="ansBtn">${L({ hu: "Mintaválasz mutatása", en: "Reveal Model Outlines", zh: "显示满分提纲" }, lang)}</button>
          <div class="progress-pill" id="timerPill">03:00</div>
        </div>
        <div id="drawOut"></div>
      `;
      const out = el.querySelector("#drawOut"), pill = el.querySelector("#timerPill");

      function fmt(s) { return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }
      function drawPair() {
        const all = window.PHIL.theses || [];
        const hist = all.filter((x) => !x.group.startsWith("VI."));
        const syst = all.filter((x) => x.group.startsWith("VI."));
        const h = hist[Math.floor(Math.random() * hist.length)] || all[0];
        const s = syst[Math.floor(Math.random() * syst.length)] || all[all.length - 1];
        drawn = { h, s }; showAns = false;
        renderOut();
      }
      function renderOut() {
        if (!drawn) {
          out.innerHTML = `<div class="sim-log">${L({ hu: "Kattints a „Új szigorlati tételpár húzása” gombra egy éles egyetemi vizsgaszimulációhoz!", en: "Click 'Draw New Exam Pair' to start a live comprehensive exam drill!", zh: "点击“抽取新考题组合”开始模拟真实综合考！" }, lang)}</div>`;
          return;
        }
        out.innerHTML = `
          <div class="card-grid" style="margin-bottom:0;">
            <div class="card">
              <span class="card-tag">${drawn.h.code} • ${drawn.h.group}</span>
              <h3>${L(drawn.h.prompt, lang)}</h3>
              <p style="margin-top:6px;"><strong>Primary Books:</strong> ${drawn.h.books}</p>
              <div class="q-hint" style="margin-top:10px;">${L(drawn.h.hint, lang)}</div>
              ${showAns ? `<div class="q-solution" style="margin-top:10px;">${L(drawn.h.solution, lang)}</div>` : ""}
            </div>
            <div class="card">
              <span class="card-tag indigo">${drawn.s.code} • ${drawn.s.group}</span>
              <h3>${L(drawn.s.prompt, lang)}</h3>
              <p style="margin-top:6px;"><strong>Primary Books:</strong> ${drawn.s.books}</p>
              <div class="q-hint" style="margin-top:10px;">${L(drawn.s.hint, lang)}</div>
              ${showAns ? `<div class="q-solution" style="margin-top:10px;">${L(drawn.s.solution, lang)}</div>` : ""}
            </div>
          </div>
        `;
      }

      el.querySelector("#drawBtn").addEventListener("click", drawPair);
      el.querySelector("#ansBtn").addEventListener("click", () => { if (!drawn) drawPair(); showAns = !showAns; renderOut(); });
      el.querySelector("#timerBtn").addEventListener("click", () => {
        if (timerId) { clearInterval(timerId); timerId = null; }
        secLeft = 180; pill.textContent = fmt(secLeft);
        if (!drawn) drawPair();
        timerId = setInterval(() => {
          secLeft--;
          pill.textContent = fmt(Math.max(0, secLeft));
          if (secLeft <= 0) { clearInterval(timerId); timerId = null; pill.textContent = "TIME UP!"; }
        }, 1000);
      });
      renderOut();
      return () => { if (timerId) clearInterval(timerId); };
    }
  };
})();
