window.PHIL = window.PHIL || { chapters: [], simulators: {}, books: [], theses: [], conceptAtlas: [], quizzes: [], parts: [] };

window.PHIL.chapters.push(
  {
    id: "ch14", num: "14", part: "part6", tagColor: "emerald",
    sourceBadge: { hu: "Szisztematikus I. • Normatív, Meta- & Alkalmazott Etika", en: "Systematic I • Normative, Meta- & Applied Ethics", zh: "系统哲学 I • 规范伦理、元伦理与应用伦理" },
    shortTitle: { hu: "Etika & Metaetika", en: "Ethics & Metaethics", zh: "伦理学与元伦理学" },
    title: { hu: "14. Normatív Etika, Metaetika & Erkölcsi Dilemmák", en: "14. Normative Ethics, Metaethics & Moral Dilemmas", zh: "14. 规范伦理学、元伦理学与道德两难" },
    lead: { hu: "Hogyan döntsünk éles erkölcsi konfliktusokban, és egyáltalán mit jelent az, hogy valami „jó”? Erényetika, deontológia, utilitarizmus, kontraktualizmus és a metaetikai realizmus–antirealizmus vita.", en: "Virtue Ethics, Deontology, Utilitarianism, and Contractualism tested on classic moral dilemmas—plus metaethics (Realism, Expressivism, Error Theory) and applied ethics (Singer, Parfit).", zh: "在经典道德困境中检验美德伦理、义务论、功利主义与契约论，并深入元伦理学（实在论、表达主义、错误理论）与应用伦理。" },
    sections: [
      {
        id: "ch14-s1", num: "14.1",
        title: { hu: "A Négy Normatív Etikai Keret & A Metaetika Térképe", en: "Four Normative Frameworks & The Metaethical Map", zh: "四大规范伦理框架与元伦理学版图" },
        blocks: [
          { type: "table",
            headers: { hu: ["Irányzat", "Képviselők", "Döntési mérce", "Tipikus erősség / Gyengeség"], en: ["Framework", "Key Thinkers", "Criterion of Rightness", "Strength / Vulnerability"], zh: ["流派", "代表人物", "正当标准", "优势与软肋"] },
            rows: {
              hu: [
                ["Erényetika", "Arisztotelész, Anscombe, MacIntyre, Foot", "Mit tenne az erényes, gyakorlati bölcsességgel (<em>phronészisz</em>) bíró ember?", "Gazdag morális pszichológia / Kevésbé ad egzakt szabályt új dilemmákra."],
                ["Deontológia", "Kant, W. D. Ross, Korsgaard", "Univerzalizálható kötelesség & személyek célként tisztelete.", "Megvédi az emberi jogokat / Kötelességütközések, extrém következmények."],
                ["Utilitarizmus", "Bentham, Mill, Sidgwick, Peter Singer", "A nettó jóllét/boldogság pártatlan maximalizálása.", "Világos, kiterjeszthető állatokra és jövőre / Kisebbség feláldozása (Transzplantáció)."],
                ["Kontraktualizmus", "T. M. Scanlon, Rawls", "Olyan elvek, amelyeket senki nem utasíthat el észszerűen.", "Kölcsönös igazolhatóság / Határesetek (nem-emberi lények, csecsemők)."]
              ],
              en: [
                ["Virtue Ethics", "Aristotle, Anscombe, MacIntyre, Foot", "What a virtuous agent with <em>phronesis</em> would characteristically do.", "Rich moral psychology / Less algorithmic action-guidance."],
                ["Deontology", "Kant, W. D. Ross, Korsgaard", "Universalizable duty & respecting persons as ends in themselves.", "Protects inviolable rights / Rigidity in tragic rule-conflicts."],
                ["Utilitarianism", "Bentham, Mill, Sidgwick, Peter Singer", "Impartial maximization of net well-being/pleasure.", "Clear, inclusive of animals & future / Sacrificing the innocent (Transplant)."],
                ["Contractualism", "T. M. Scanlon, Rawls", "Principles no one could reasonably reject as a basis for agreement.", "Mutual justifiability / Margin cases (animals, non-contractors)."]
              ],
              zh: [
                ["美德伦理", "亚里士多德、安斯康姆、麦金太尔", "具备实践智慧的德性者会如何行动？", "贴近真实道德心理 / 新情境下行动指令较模糊。"],
                ["义务论", "康德、罗斯、科斯嘉德", "可普遍化的义务与尊重人作为目的。", "捍卫不可侵犯的尊严与权利 / 义务冲突时显僵化。"],
                ["功利主义", "边沁、密尔、辛格", "无偏私地最大化净福祉。", "清晰且涵盖动物与未来世代 / 易受器官移植反例挑战。"],
                ["契约论", "斯坎伦、罗尔斯", "遵循任何人都无法合理拒绝的原则。", "强调相互可辩护性 / 边缘主体（如动物）纳入困难。"]
              ]
            }
          },
          { type: "callout", variant: "argument", content: {
            hu: "<strong>Metaetika gyorskalauz:</strong> (1) <em>Morális realizmus</em> (Moore, Parfit): léteznek objektív erkölcsi tények; (2) <em>Hiba-elmélet</em> (Mackie): az erkölcsi kijelentések objektív tényekre törekszenek, de ilyenek nincsenek → mind hamis; (3) <em>Expresszivizmus/Emotivizmus</em> (Ayer, Blackburn): az erkölcsi mondatok attitűdöket fejeznek ki, nem tényállítások.",
            en: "<strong>Metaethics in 3 Lines:</strong> (1) <em>Moral Realism</em>: objective moral truths exist; (2) <em>Error Theory</em> (Mackie): moral claims aim at objective facts that don't exist, so all are false; (3) <em>Expressivism</em> (Ayer, Blackburn): moral claims express attitudes/endorsements rather than truth-apt beliefs.",
            zh: "<strong>元伦理学速览：</strong>(1) <em>道德实在论</em>：客观道德事实存在；(2) <em>错误理论</em>（麦基）：道德判断试图断言客观事实但此类事实不存在，故全假；(3) <em>表达主义</em>：道德话语表达赞成/反对态度而非真假陈述。"
          }},
          { type: "simulator", simId: "ethicsDilemmaLab" }
        ]
      }
    ]
  },
  {
    id: "ch15", num: "15", part: "part6", tagColor: "amber",
    sourceBadge: { hu: "Szisztematikus II. • Szerződés, Szabadság & Igazságosság", en: "Systematic II • Social Contract, Liberty & Justice", zh: "系统哲学 II • 契约、自由与分配正义" },
    shortTitle: { hu: "Politikai Filozófia & Rawls", en: "Political Philosophy & Rawls", zh: "政治哲学与罗尔斯" },
    title: { hu: "15. Politikai Filozófia: Állam, Szabadság & Elosztási Igazságosság", en: "15. Political Philosophy: Legitimacy, Liberty & Distributive Justice", zh: "15. 政治哲学：合法性、自由与分配正义" },
    lead: { hu: "Mi teszi legitimvé az államhatalmat, mit jelent a szabadság (Isaiah Berlin), és hogyan osztanánk el a társadalmi javakat a Tudatlanság Fátyla mögött (Rawls vs. Nozick vs. Sen)?", en: "State legitimacy from Hobbes, Locke, and Rousseau through Berlin's Two Concepts of Liberty to the landmark distributive justice debate of Rawls, Nozick, and Sen/Nussbaum.", zh: "从霍布斯、洛克、卢梭的合法性论证，经伯林两种自由概念，直抵罗尔斯、诺齐克与森/努斯鲍姆的当代分配正义大论战。" },
    sections: [
      {
        id: "ch15-s1", num: "15.1",
        title: { hu: "Rawls Tudatlanság Fátyla, Nozick Minimális Állama & Sen Képességei", en: "Rawls's Veil of Ignorance, Nozick's Minimal State & Sen's Capabilities", zh: "罗尔斯无知之幕、诺齐克最小国家与森的能力进路" },
        blocks: [
          { type: "html", content: {
            hu: "<p>A 20. század legfontosabb politikai filozófiai műve, <strong>John Rawls: <em>Az igazságosság elmélete</em> (1971)</strong> újraélesztette a társadalmi szerződés hagyományát. A gondolatkísérlet: tervezd meg a társadalom alapintézményeit a <strong>Tudatlanság Fátyla</strong> mögött — úgy, hogy nem tudod, gazdag vagy szegény, tehetséges vagy beteg, többségi vagy kisebbségi leszel-e!</p><ol><li><strong>1. Elv (Egyenlő szabadság — lexikális elsőbbség):</strong> Mindenkinek egyenlő joga van a legszélesebb alapvető szabadságjogokhoz (lelkiismeret, szólás, szavazás).</li><li><strong>2. Elv (Különbségi elv & Esélyegyenlőség):</strong> Gazdasági egyenlőtlenség csak akkor igazságos, ha nyitott pozíciókhoz kapcsolódik ÉS <em>a legrosszabb helyzetűek helyzetét is maximálisan javítja</em> (<strong>maximin</strong>).</li></ol><p><strong>Fő kihívók:</strong> <strong>Robert Nozick</strong> (1974) libertárius <em>jogosultság-elmélete</em> (Wilt Chamberlain-érv: az újraelosztás a munkád gyümölcsének kényszerített elvonása → csak az „éjjeliőr” állam legitim); <strong>Michael Sandel</strong> kommunitárius kritikája; valamint <strong>Amartya Sen & Martha Nussbaum</strong> <em>képesség-megközelítése</em> (a tényleges emberi szabadságképességek számítanak, nem pusztán a jövedelem).</p>",
            en: "<p><strong>John Rawls's <em>A Theory of Justice</em> (1971)</strong> revived social contract theory via the <strong>Original Position</strong> behind a <strong>Veil of Ignorance</strong> (not knowing your class, talents, gender, or wealth):</p><ol><li><strong>Equal Basic Liberties (Lexically Prior):</strong> Equal right to the most extensive basic liberties compatible with like liberty for all.</li><li><strong>Fair Equality of Opportunity & Difference Principle:</strong> Socio-economic inequalities are justified solely if they work to the greatest benefit of the least-advantaged members (<strong>maximin</strong>).</li></ol><p><strong>Major Replies:</strong> <strong>Robert Nozick</strong> (libertarian Entitlement Theory & Wilt Chamberlain argument for a minimal state), <strong>Michael Sandel</strong> (communitarianism), and <strong>Amartya Sen / Martha Nussbaum</strong> (Capabilities Approach measuring real freedoms to live flourishing lives).</p>",
            zh: "<p><strong>约翰·罗尔斯《正义论》(1971)</strong> 借<strong>无知之幕</strong>后的原初状态复兴了社会契约论——在你不知自身阶层、天赋、性别与贫富的情况下设计社会制度：</p><ol><li><strong>第一原则（平等基本自由，词典优先）：</strong>每个人对最广泛的基本自由享有平等权利。</li><li><strong>第二原则（机会公平与差别原则）：</strong>社会经济不平等唯有同时满足公平机会平等且<em>使最不利者获得最大利益</em>（最大最小化原则）时才正当。</li></ol><p><strong>核心回应：</strong><strong>诺齐克</strong>的自由至上主义持有正义与张伯伦论证（主张最小国家）；<strong>桑德尔</strong>的社群主义批判；以及<strong>阿马蒂亚·森与努斯鲍姆</strong>的能力进路（关注人的实质可行能力而非单纯收入）。</p>"
          }},
          { type: "simulator", simId: "veilOfIgnoranceLab" }
        ]
      }
    ]
  },
  {
    id: "ch16", num: "16", part: "part6", tagColor: "violet",
    sourceBadge: { hu: "Szisztematikus III. • Elme, AI, Szabad Akarat & Esztétika", en: "Systematic III • Mind, AI, Free Will, Identity & Aesthetics", zh: "系统哲学 III • 心灵、AI、自由意志与美学" },
    shortTitle: { hu: "Elme, AI, Szabad Akarat & Esztétika", en: "Mind, AI, Free Will & Aesthetics", zh: "心灵、AI、自由意志与美学" },
    title: { hu: "16. Elme- & Tudatfilozófia, Metafizika & Esztétika", en: "16. Philosophy of Mind, AI, Metaphysics & Aesthetics", zh: "16. 心灵与意识哲学、形而上学与美学" },
    lead: { hu: "Hogyan születik meg a szubjektív élmény a fizikai agyból? Gondolkodhat-e egy gép? Van-e szabad akaratunk, és mi marad ugyanaz bennünk az idő múlásával?", en: "Consciousness, qualia, Strong AI (Turing vs. Searle), the Hard Problem (Chalmers vs. Dennett), Free Will (Frankfurt cases), Personal Identity (Locke vs. Parfit), and Philosophy of Art.", zh: "主观意识如何从物理大脑中涌现？机器能否真正理解？自由意志、人格同一性与艺术哲学终极问题全景解析。" },
    sections: [
      {
        id: "ch16-s1", num: "16.1",
        title: { hu: "Tudat, Kvalia, Kínai Szoba & A Tudat Nehéz Problémája", en: "Consciousness, Qualia, Chinese Room & The Hard Problem", zh: "意识、感质、中文屋与意识的难问题" },
        blocks: [
          { type: "html", content: {
            hu: "<p>A 21. század egyik legizgalmasabb filozófiai frontvonala a <strong>tudat és a mesterséges intelligencia</strong> viszonya:</p><ul><li><strong>Funkcionalizmus & Turing-teszt:</strong> Alan Turing (1950) és Hilary Putnam szerint a mentális állapotokat funkcionális szerepük definiálja (bemenet → belső állapot → kimenet), így elvben nem-biológiai hordozón is megvalósíthatók (<em>többszörös megvalósíthatóság</em>).</li><li><strong>Searle Kínai Szobája (1980):</strong> Egy angol anyanyelvű ember egy szabálykönyv segítségével hibátlanul válaszol kínai írásjelekre anélkül, hogy egy szót is értene — tehát a szintaktikus szimbólum-manipuláció (erős AI) önmagában nem ad szemantikát és intencionalitást!</li><li><strong>A kvalia-triász (Nagel, Jackson, Chalmers):</strong> <em>Nagel</em>: soha nem tudjuk meg objektív fizikából, „milyen denevérnek lenni”; <em>Jackson</em>: a fekete-fehér szobában felnőtt tudós <em>Mary</em> újat tanul, amikor először meglátja a pirosat; <em>Chalmers</em>: ha logikailag elképzelhető egy fizikailag velünk azonos, de belső élmény nélküli <em>filozófiai zombi</em>, a reduktív fizikalizmus nem teljes.</li></ul>",
            en: "<p>Philosophy of Mind and AI stands at the center of 21st-century philosophy:</p><ul><li><strong>Functionalism & Turing Test:</strong> Mental states are defined by functional input–state–output roles, allowing <em>multiple realizability</em> across silicon or neurons.</li><li><strong>Searle's Chinese Room (1980):</strong> Following syntactic rules inside a room passes the Turing Test without understanding a single word—arguing syntax never suffices for semantics.</li><li><strong>The Qualia Triad:</strong> <em>Nagel</em> ('What is it like to be a bat?'), <em>Jackson</em> (Mary's Black-and-White Room), and <em>Chalmers</em> (Hard Problem & Philosophical Zombies) vs. <em>Daniel Dennett</em>'s physicalist/illusionist rebuttal.</li></ul>",
            zh: "<p>心灵哲学与人工智能意识问题是21世纪哲学最活跃的前沿：</p><ul><li><strong>功能主义与图灵测试：</strong>心理状态由输入-内部状态-输出的功能角色界定，因而具有<em>多重可实现性</em>。</li><li><strong>塞尔中文屋（1980）：</strong>屋内人按规则书操作汉字通过图灵测试却不懂中文——论证句法运算不等于语义理解。</li><li><strong>感质三杰：</strong><em>内格尔</em>（蝙蝠论证）、<em>杰克逊</em>（玛丽的黑白房间）与<em>查默斯</em>（意识难问题与哲学僵尸），直面<em>丹尼特</em>的物理主义反击。</li></ul>"
          }},
          { type: "simulator", simId: "mindConsciousnessLab" }
        ]
      },
      {
        id: "ch16-s2", num: "16.2",
        title: { hu: "Szabad Akarat, Személyes Azonosság & Esztétika", en: "Free Will, Personal Identity & Aesthetics", zh: "自由意志、人格同一性与美学" },
        blocks: [
          { type: "html", content: {
            hu: "<ul><li><strong>Szabad akarat:</strong> <em>Kemény determinizmus</em> vs. <em>Libertarizmus</em> vs. <em>Kompatibilizmus</em> (Hume, Frankfurt: szabad az a tett, amely összhangban van saját másodrendű akaratunkkal — még akkor is, ha egy rejtett neuro-chip megakadályozta volna az ellenkező döntést!).</li><li><strong>Személyes azonosság:</strong> <em>Thészeusz hajója</em> (ha minden deszkát kicserélünk, ugyanaz a hajó marad?). <em>Locke</em> emlékezet-kritériumát <em>Derek Parfit</em> (<em>Reasons and Persons</em>) a Mars-teletranszportációval gondolja tovább: nem a merev numerikus azonosság, hanem a pszichológiai kapcsolódás (<em>Relation R</em>) a fontos.</li><li><strong>Esztétika:</strong> Platón (mimézis-kritika) → Arisztotelész (katarzis) → Kant (érdekmentes tetszés, fenséges) → Nietzsche (apollóni/dionüszoszi) → <em>Arthur Danto</em> (Warhol Brillo-doboza & az <em>Artworld</em> intézményi művészetelmélete).</li></ul>",
            en: "<ul><li><strong>Free Will:</strong> Hard Determinism vs. Libertarianism vs. Compatibilism (Hume, Harry Frankfurt's hierarchical desires & neurosurgeon counterexample to Alternate Possibilities).</li><li><strong>Personal Identity:</strong> Ship of Theseus; Locke's psychological continuity refined by Derek Parfit's Teletransporter ('Relation R' matters more than strict numerical identity).</li><li><strong>Aesthetics:</strong> Mimesis (Plato) → Catharsis (Aristotle) → Disinterested Taste & Sublime (Kant) → Apollonian/Dionysian (Nietzsche) → Artworld/Institutional Theory (Danto on Warhol).</li></ul>",
            zh: "<ul><li><strong>自由意志：</strong>硬决定论 vs 自由意志论 vs 相容论（休谟、法兰克福二阶欲望与反驳可选择原则的神经芯片案例）。</li><li><strong>人格同一性：</strong>忒修斯之船；洛克记忆论发展至帕菲特远程传送实验（心理联结 Relation R 比严格同一更重要）。</li><li><strong>美学：</strong>柏拉图摹仿批判→亚里士多德净化→康德无利害审美与崇高→尼采日神/酒神→丹托“艺术界”理论。</li></ul>"
          }},
          { type: "callout", variant: "exam", content: {
            hu: "<strong>Gratulálunk!</strong> Ha mind a 16 fejezetet, a 14 interaktív labort, az 56 alapkönyv kánonját és a 24 kidolgozott tételt átnézted, próbáld ki a <em>Szigorlati Tételbank</em> tetején lévő időzített <strong>Tételhúzó Trénert</strong> és a 30 kérdéses <strong>Szigorlati Kvízt</strong>!",
            en: "<strong>Ready for the Exam!</strong> Once you've explored all 16 chapters, 14 labs, 56 canonical books, and 24 exam theses, test yourself with the timed <strong>Comprehensive Exam Drawer</strong> (in Exam Theses) and the 30-question <strong>Mastery Quiz</strong>!",
            zh: "<strong>备考就绪！</strong>完成全部16章、14个实验室与56部书单后，前往<em>论述题库</em>体验计时<strong>模拟抽题器</strong>并挑战30道<strong>综合自测题</strong>！"
          }}
        ]
      }
    ]
  }
);
