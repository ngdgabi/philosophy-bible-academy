window.PHIL = window.PHIL || { chapters: [], simulators: {}, books: [], theses: [], conceptAtlas: [], quizzes: [], parts: [] };

window.PHIL.chapters.push(
  {
    id: "ch10", num: "10", part: "part5", tagColor: "indigo",
    sourceBadge: { hu: "1879–1980 • Frege, Russell, Wittgenstein, Quine, Kripke", en: "1879–1980 • The Linguistic Turn & Analytic Philosophy", zh: "1879–1980 • 语言转向与分析哲学" },
    shortTitle: { hu: "Logika & Analitikus Filozófia", en: "Logic & Analytic Philosophy", zh: "逻辑与分析哲学" },
    title: { hu: "10. A Nyelvi Fordulat: Logika & Analitikus Nyelvfilozófia", en: "10. The Linguistic Turn: Formal Logic & Analytic Philosophy", zh: "10. 语言转向：现代逻辑与分析语言哲学" },
    lead: { hu: "A 20. századi angolszász filozófia a nyelv és a matematikai logika precíz elemzésében kereste a filozófiai problémák megoldását (vagy feloldását): Fregétől a két Wittgensteinen át Quine-ig és Kripkéig.", en: "From Frege's quantifier logic and Russell's descriptions through early and late Wittgenstein to Quine's holism and Kripke's modal metaphysics.", zh: "从弗雷格谓词逻辑与罗素摹状词，经前后期维特根斯坦的剧烈转向，再到蒯因整体论与克里普克模态形而上学。" },
    sections: [
      {
        id: "ch10-s1", num: "10.1",
        title: { hu: "Frege, Russell, Korai vs. Késői Wittgenstein, Quine & Kripke", en: "Frege, Russell, Early vs. Late Wittgenstein, Quine & Kripke", zh: "弗雷格、罗素、前后期维特根斯坦、蒯因与克里普克" },
        blocks: [
          { type: "html", content: {
            hu: "<ul><li><strong>Gottlob Frege (1848–1925):</strong> A modern predikátumlogika (∀, ∃) megteremtője. <em>Sinn und Bedeutung</em> (1892): az „Esthajnalcsillag” és „Hajnalcsillag” jelölete azonos (Vénusz), értelmük különböző — a mondat jelölete az igazságérték, értelme a gondolat.</li><li><strong>Bertrand Russell (1872–1970):</strong> <em>A denotálásról</em> (1905): a „Franciaország jelenlegi királya kopasz” nem egy nemlétező királyról szól, hanem hamis egzisztenciális állítás: <code>∃x (K(x) ∧ ∀y(K(y)→y=x) ∧ B(x))</code>.</li><li><strong>Ludwig Wittgenstein (1889–1951):</strong> Két korszakalkotó, egymásnak ellentmondó filozófiát alkotott! A <em>Tractatus</em> (1921) logikai kép-elmélete szerint a nyelv tényeket képez le („Amiről nem lehet beszélni, arról hallgatni kell”). A <em>Filozófiai vizsgálódások</em> (1953) szerint a jelentés a társadalmi használat (<strong>nyelvjátékok</strong>, <em>családi hasonlóság</em>, <strong>magánnyelv-érv</strong>).</li><li><strong>Quine (1951) & Kripke (1980):</strong> Quine lerombolja az analitikus–szintetikus határt és a redukcionizmust (<em>hiedelemháló</em> / holizmus). Kripke a <strong>merev kijelölők</strong> és az oksági névelmélet segítségével bebizonyítja, hogy léteznek <em>a posteriori szükségszerű</em> igazságok (pl. Víz = H₂O), újra megnyitva az analitikus metafizikát!</li></ul>",
            en: "<ul><li><strong>Frege:</strong> Invents modern predicate logic; distinguishes <em>Sense</em> (mode of presentation) from <em>Reference</em> (object/truth-value).</li><li><strong>Russell:</strong> Theory of Definite Descriptions resolves puzzles of non-existent entities ('The present King of France is bald' is simply false).</li><li><strong>Early vs. Late Wittgenstein:</strong> Shifts from the <em>Tractatus</em> Picture Theory of logical form to <em>Philosophical Investigations</em>: meaning is use, language-games, family resemblance, and the Private Language Argument.</li><li><strong>Quine & Kripke:</strong> Quine dismantles logical positivism via confirmation holism ('web of belief'); Kripke's <em>Naming and Necessity</em> introduces rigid designators and a posteriori necessities ('Water = H₂O').</li></ul>",
            zh: "<ul><li><strong>弗雷格：</strong>创立现代谓词逻辑；区分<em>涵义</em>（呈现方式）与<em>指称</em>（对象/真值）。</li><li><strong>罗素：</strong>摹状词理论用存在量词消解非存在对象悖论（“当今法国国王是秃头”为假）。</li><li><strong>前后期维特根斯坦：</strong>从《逻辑哲学论》的逻辑图像论彻底转向《哲学研究》的“意义即使用”、语言游戏、家族相似与私人语言论证。</li><li><strong>蒯因与克里普克：</strong>蒯因以信念之网整体论击溃实证主义；克里普克借严格指示词与后验必然性复兴分析形而上学。</li></ul>"
          }},
          { type: "simulator", simId: "logicLanguageLab" }
        ]
      }
    ]
  },
  {
    id: "ch11", num: "11", part: "part5", tagColor: "teal",
    sourceBadge: { hu: "1934–napjainkig • Popper, Kuhn, Lakatos, Gettier", en: "1934–Present • Science & Contemporary Epistemology", zh: "1934–至今 • 科学哲学与当代认识论" },
    shortTitle: { hu: "Tudományfilozófia & Gettier", en: "Science & Epistemology", zh: "科学哲学与认识论" },
    title: { hu: "11. Tudományfilozófia & Kortárs Ismeretelmélet", en: "11. Philosophy of Science & Contemporary Epistemology", zh: "11. 科学哲学与当代认识论" },
    lead: { hu: "Mi választja el a tudományt az áltudománytól, és valóban halad-e a tudomány? Plusz a 20. századi ismeretelméletet felforgató 3 oldalas cikk: a Gettier-probléma.", en: "Demarcation, falsifiability, paradigms, and research programmes (Popper, Kuhn, Lakatos, Feyerabend) alongside post-Gettier epistemology and skepticism.", zh: "科学与伪科学的划界、证伪、范式转换与研究纲领（波普尔、库恩、拉卡托斯），以及颠覆传统知识定义的盖梯尔问题。" },
    sections: [
      {
        id: "ch11-s1", num: "11.1",
        title: { hu: "Popper → Kuhn → Lakatos → Feyerabend & Gettier", en: "Popper, Kuhn, Lakatos, Feyerabend & Post-Gettier Epistemology", zh: "波普尔→库恩→拉卡托斯与后盖梯尔认识论" },
        blocks: [
          { type: "html", content: {
            hu: "<p>A <strong>Bécsi Kör</strong> (Schlick, Carnap, Neurath) verifikációs elve szerint csak a tapasztalatilag igazolható vagy logikai állítások értelmesek. Erre érkezett négy korszakos válasz:</p><ul><li><strong>Karl Popper (1934):</strong> A tudomány ismérve a <strong>falszifikálhatóság</strong> (cáfolhatóság). A jó elmélet kockázatos jóslatokat tesz (pl. Einstein fényelhajlása); az áltudomány (pl. asztrológia) mindent megmagyaráz utólag, így cáfolhatatlan.</li><li><strong>Thomas Kuhn (1962):</strong> A tudósok a mindennapokban nem cáfolni próbálják a <em>paradigmát</em>, hanem rejtvényeket oldanak meg (<em>normál tudomány</em>). Ha felhalmozódnak az <em>anomáliák</em>, krízis tör ki, majd <strong>paradigmaváltás</strong> (tudományos forradalom), ahol a régi és új fogalomrendszer részben <em>összemérhetetlen</em>.</li><li><strong>Lakatos Imre (1978):</strong> A <em>tudományos kutatási program</em> „kemény magját” segédhipotézisek „védőöve” óvja. Racionális a program, amíg <em>progresszív</em> (új tényeket jósol meg), és irracionális, ha <em>degenerálódik</em>. <strong>Paul Feyerabend</strong> szerint nincs egyetlen módszer („anything goes”).</li><li><strong>Edmund Gettier (1963):</strong> Cáfolja Platón óta fennálló „Tudás = Igazolt Igaz Hit (JTB)” definíciót: ha ránézel egy pontosan 12:00-kor megállt órára éppen délben, igazolt és igaz hited van — mégsem <em>tudás</em>! Megoldások: reliabilizmus, biztonság (safety), erény-episztemológia.</li></ul>",
            en: "<p>Responding to Vienna Circle verificationism, 20th-century philosophy of science traced a famous dialectic:</p><ul><li><strong>Popper:</strong> Demarcation via <strong>falsifiability</strong>—bold conjectures exposed to decisive refutation (challenged by Duhem–Quine holism).</li><li><strong>Kuhn:</strong> History shows cycles of <em>normal science</em> → accumulating <em>anomalies</em> → crisis → incommensurable <em>paradigm shift</em>.</li><li><strong>Lakatos & Feyerabend:</strong> Lakatos rescues rationality via <em>hard core + protective belt</em> (progressive vs. degenerating programmes); Feyerabend urges methodological pluralism.</li><li><strong>Gettier (1963):</strong> Refutes 'Knowledge = Justified True Belief' via epistemic luck (e.g., a stopped clock read at the exact right hour), launching reliabilism, safety, and virtue epistemology.</li></ul>",
            zh: "<p>针对维也纳学派的证实原则，20世纪科学哲学展开经典辩证脉络：</p><ul><li><strong>波普尔：</strong>以<strong>可证伪性</strong>作为划界标准（面临迪昂-蒯因整体论挑战）。</li><li><strong>库恩：</strong>科学史呈现“常规科学→反常累积→危机→不可通约的范式革命”周期。</li><li><strong>拉卡托斯与费耶阿本德：</strong>拉卡托斯以硬核+保护带及进步/退化纲领重建科学理性；费耶阿本德提倡方法论多元。</li><li><strong>盖梯尔（1963）：</strong>以停钟等认知运气反例推翻“知识=JTB”，催生可靠主义、安全条件与德性认识论。</li></ul>"
          }},
          { type: "simulator", simId: "scienceParadigmLab" }
        ]
      }
    ]
  },
  {
    id: "ch12", num: "12", part: "part5", tagColor: "violet",
    sourceBadge: { hu: "1913–1969 • Husserl, Heidegger, Sartre, Beauvoir, Merleau-Ponty, Gadamer, Levinas", en: "1913–1969 • Phenomenology, Existentialism & Hermeneutics", zh: "1913–1969 • 现象学、存在主义与诠释学" },
    shortTitle: { hu: "Fenomenológia & Egzisztencializmus", en: "Phenomenology & Existentialism", zh: "现象学与存在主义" },
    title: { hu: "12. Fenomenológia, Egzisztencializmus & Hermeneutika", en: "12. Phenomenology, Existentialism & Hermeneutics", zh: "12. 现象学、存在主义与哲学诠释学" },
    lead: { hu: "A kontinentális hagyomány szíve: hogyan tapasztaljuk a világot még a tudományos absztrakció előtt? A megélt tudat, a Dasein, a radikális szabadság, a testiség és a Másik etikai arca.", en: "The heart of Continental philosophy: pre-scientific lived experience, Dasein's Being-in-the-world, radical and situated freedom, embodiment, hermeneutics, and the face of the Other.", zh: "欧陆哲学的核心脉络：回归前科学的生活世界、此在的在世存有、绝对与处境自由、具身知觉、诠释学循环与他者的面容。" },
    sections: [
      {
        id: "ch12-s1", num: "12.1",
        title: { hu: "Husserl, Heidegger, Sartre, Beauvoir, Merleau-Ponty, Gadamer & Levinas", en: "From Husserl to Heidegger, Sartre, Beauvoir, Gadamer & Levinas", zh: "胡塞尔、海德格尔、萨特、波伏瓦、梅洛-庞蒂、伽达默尔与列维纳斯" },
        blocks: [
          { type: "quote", text: { hu: "Az ember szabadságra van ítélve: a létezés megelőzi a lényeget.", en: "Man is condemned to be free: existence precedes essence.", zh: "人注定是自由的：存在先于本质。" }, author: { hu: "Jean-Paul Sartre: Az egzisztencializmus humanizmus (1946)", en: "Jean-Paul Sartre, Existentialism Is a Humanism (1946)", zh: "萨特《存在主义是一种人道主义》" } },
          { type: "table",
            headers: { hu: ["Gondolkodó", "Kulcsmű", "Központi fogalmak & Hozzájárulás"], en: ["Thinker", "Landmark Work", "Core Concepts & Breakthrough"], zh: ["哲学家", "代表作", "核心概念与贡献"] },
            rows: {
              hu: [
                ["Edmund Husserl", "Eszmék I. (1913) / Válság (1936)", "<strong>Intencionalitás</strong> (a tudat mindig valamire irányul), <strong>epoché</strong> (zárójelbe tétel), <em>Lebenswelt</em> (életvilág)."],
                ["Martin Heidegger", "Lét és idő (1927)", "<strong>Dasein</strong>, világban-benne-lét, kéznélvalóság (kalapács), <em>das Man</em> (inautenticitás), szorongás (<em>Angst</em>) & <strong>halálhoz-viszonyuló-lét</strong>."],
                ["Jean-Paul Sartre", "A lét és a semmi (1943)", "Magábanvaló vs. magáértvaló lét, radikális szabadság, <strong>rosszhiszeműség</strong> (<em>mauvaise foi</em> — pincér-példa), a Másik tekintete."],
                ["Simone de Beauvoir", "A második nem (1949)", "Szituált szabadság; „az ember nem születik nőnek, hanem azzá válik” — a nő mint történetileg konstruált <em>Másik</em>."],
                ["Maurice Merleau-Ponty", "Az észlelés fenomenológiája (1945)", "<strong>Testi fenomenológia</strong>: nem „van” egy testünk, hanem megélt testként (<em>corps propre</em>) ismerjük meg a világot."],
                ["Hans-Georg Gadamer", "Igazság és módszer (1960)", "<strong>Hermeneutikai kör</strong>, horizontok összeolvadása, az előítéletek (előfeltevések) produktív szerepe a megértésben."],
                ["Emmanuel Levinas", "Teljesség és végtelen (1961)", "<strong>Az etika az első filozófia</strong> (nem az ontológia!): a <em>Másik arca</em> végtelen etikai felelősséget ró rám."]
              ],
              en: [
                ["Edmund Husserl", "Ideas I (1913) / Crisis (1936)", "<strong>Intentionality</strong>, phenomenological reduction (<strong>epoché</strong>), and pre-scientific <em>Lifeworld</em>."],
                ["Martin Heidegger", "Being and Time (1927)", "<strong>Dasein</strong>, Being-in-the-world, ready-to-hand equipment, <em>das Man</em>, <em>Angst</em>, and <strong>Being-towards-death</strong>."],
                ["Jean-Paul Sartre", "Being and Nothingness (1943)", "Being-in-itself vs. for-itself, radical freedom, <strong>bad faith</strong> (<em>mauvaise foi</em>), and the Look of the Other."],
                ["Simone de Beauvoir", "The Second Sex (1949)", "Situated freedom; 'One is not born, but rather becomes, a woman'—analyzing woman as constructed Other."],
                ["Maurice Merleau-Ponty", "Phenomenology of Perception (1945)", "<strong>Embodied cognition</strong>: perception is fundamentally anchored in the lived body, overcoming Cartesian dualism."],
                ["Hans-Georg Gadamer", "Truth and Method (1960)", "<strong>Hermeneutic circle</strong>, fusion of horizons, historical situatedness of all textual understanding."],
                ["Emmanuel Levinas", "Totality and Infinity (1961)", "<strong>Ethics as First Philosophy</strong>: the face of the Other interrupts self-centered ontology with infinite responsibility."]
              ],
              zh: [
                ["胡塞尔", "《观念 I》/《欧洲科学的危机》", "<strong>意向性</strong>、现象学悬置（<strong>epoché</strong>）与前科学的<em>生活世界</em>。"],
                ["海德格尔", "《存在与时间》(1927)", "<strong>此在（Dasein）</strong>、在世存有、上手状态、常人沉沦、畏与<strong>向死而在</strong>。"],
                ["萨特", "《存在与虚无》(1943)", "自在与自为、绝对自由、<strong>自欺</strong>（侍者之例）与他者凝视。"],
                ["波伏瓦", "《第二性》(1949)", "处境自由；“女人不是天生的，而是变成的”——剖析女性作为社会建构的他者。"],
                ["梅洛-庞蒂", "《知觉现象学》(1945)", "<strong>具身现象学</strong>：身体主体先于主客二分地朝向世界。"],
                ["伽达默尔", "《真理与方法》(1960)", "<strong>诠释学循环</strong>、视域融合与效果历史意识。"],
                ["列维纳斯", "《总体与无限》(1961)", "<strong>伦理学作为第一哲学</strong>：他者的面容呼唤无限伦理责任。"]
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: "ch13", num: "13", part: "part5", tagColor: "rose",
    sourceBadge: { hu: "1944–1990 • Frankfurti Iskola, Arendt, Habermas, Foucault, Derrida", en: "1944–1990 • Critical Theory, Power & Deconstruction", zh: "1944–1990 • 批判理论、权力与解构" },
    shortTitle: { hu: "Kritikai Elmélet & Posztstrukturalizmus", en: "Critical Theory & Power", zh: "批判理论与后结构主义" },
    title: { hu: "13. Kritikai Elmélet, Hatalom & Posztstrukturalizmus", en: "13. Critical Theory, Power & Post-Structuralism", zh: "13. 批判理论、规训权力与后结构主义" },
    lead: { hu: "Hogyan fordulhatott a felvilágosodás totalitarizmusba, hogyan termel a modern hatalom „igazságot” és önmegfigyelő szubjektumokat, és megmenthető-e a nyilvános ész?", en: "How Enlightenment reason intersected with totalitarianism, disciplinary power, and textual instability—from Adorno and Arendt to Habermas, Foucault, and Derrida.", zh: "反思启蒙为何走向极权、现代权力如何生产主体与知识，以及公共交往理性是否可救——阿多诺、阿伦特、哈贝马斯、福柯与德里达。" },
    sections: [
      {
        id: "ch13-s1", num: "13.1",
        title: { hu: "Frankfurti Iskola, Arendt, Habermas vs. Foucault & Derrida", en: "Frankfurt School, Arendt & Habermas vs. Foucault & Derrida", zh: "法兰克福学派、阿伦特、哈贝马斯 vs 福柯与德里达" },
        blocks: [
          { type: "html", content: {
            hu: "<ul><li><strong>Adorno & Horkheimer (1944):</strong> <em>A felvilágosodás dialektikája</em> — a felszabadítónak szánt ész pusztán <em>eszközszerű ésszé</em> (hatékonyság, technikai uralom) szűkült, amely a totalitarizmusba és a standardizáló <em>kultúriparba</em> torkollott.</li><li><strong>Hannah Arendt (1906–1975):</strong> <em>A totalitarizmus eredete</em>, <em>Vita activa</em> (munka vs. gyártás vs. pluralista politikai <strong>cselekvés</strong>) és az <em>Eichmann Jeruzsálemben</em>: <strong>a gonosz banalitása</strong> — a tömeggyilkos bürokrata nem démon, hanem nem hajlandó más szemszögéből gondolkodni.</li><li><strong>Jürgen Habermas (*1929):</strong> Megvédi a modernitást: a stratégiai manipuláció mellett létezik <strong>kommunikatív racionalitás</strong>, ahol az érvényességi igények nyilvános vitájában a „jobb érv kényszertelen kényszere” dönt.</li><li><strong>Michel Foucault (1926–1984):</strong> A hatalom nem felülről tiltó királyi kard, hanem hálózatos, produktív <strong>hatalom/tudás</strong>, amely intézményekben (<em>Panoptikon</em> — önmegfigyelés) és a <em>biopolitikán</em> át formálja a „normális” szubjektumot.</li><li><strong>Jacques Derrida (1930–2004):</strong> A <strong>dekonstrukció</strong> megmutatja, hogy a nyugati metafizika bináris hierarchiái (beszéd/írás, jelenlét/hiány, természet/kultúra) belső ellentmondásokon nyugszanak; a jelentés a <em>différance</em> játékában sosem zárul le végleg.</li></ul>",
            en: "<ul><li><strong>Adorno & Horkheimer:</strong> <em>Dialectic of Enlightenment</em> diagnoses how emancipatory reason collapses into instrumental domination and the conformist Culture Industry.</li><li><strong>Hannah Arendt:</strong> Analyzes totalitarianism, the <strong>banality of evil</strong> (thoughtless bureaucratic conformity), and political <strong>action</strong> as the realm of human plurality and new beginnings.</li><li><strong>Jürgen Habermas:</strong> Rescues Enlightenment via <strong>Communicative Action</strong> and discourse ethics—legitimacy grounded in coercion-free public argument.</li><li><strong>Michel Foucault:</strong> Traces historical <em>epistemes</em>, productive <strong>Power/Knowledge</strong>, <strong>Panopticon</strong> self-surveillance, and modern <em>biopolitics</em>.</li><li><strong>Jacques Derrida:</strong> <strong>Deconstruction</strong> destabilizes Western logocentric binaries (speech/writing, presence/absence) through <em>différance</em>.</li></ul>",
            zh: "<ul><li><strong>阿多诺与霍克海默：</strong>《启蒙辩证法》揭示启蒙理性滑向工具理性统治与标准化“文化工业”。</li><li><strong>汉娜·阿伦特：</strong>剖析极权主义与<strong>平庸之恶</strong>（放弃思考的官僚顺从），在《人的境况》中礼赞多元公共“行动”。</li><li><strong>哈贝马斯：</strong>区分工具理性与<strong>交往理性</strong>，在无强制公共商谈与商谈伦理中挽救启蒙计划。</li><li><strong>福柯：</strong>揭示<em>知识型</em>、生产性的<strong>权力/知识</strong>、<strong>全景敞视</strong>自我规训与生命政治。</li><li><strong>德里达：</strong>以<strong>解构</strong>和<em>延异（différance）</em>瓦解西方逻各斯中心主义的二元等级对立。</li></ul>"
          }},
          { type: "simulator", simId: "existentialPowerLab" }
        ]
      }
    ]
  }
);
