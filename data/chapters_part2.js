window.PHIL = window.PHIL || { chapters: [], simulators: {}, books: [], theses: [], conceptAtlas: [], quizzes: [], parts: [] };

window.PHIL.chapters.push(
  {
    id: "ch4", num: "04", part: "part2", tagColor: "amber",
    sourceBadge: { hu: "400–1400 • Patrisztika, Falszafa & Skolasztika", en: "400–1400 CE • Patristics, Falsafa & Scholasticism", zh: "公元400–1400年 • 教父、伊斯兰与经院哲学" },
    shortTitle: { hu: "Középkor & Skolasztika", en: "Medieval & Scholasticism", zh: "中世纪与经院哲学" },
    title: { hu: "4. Patrisztika, Iszlám Falszafa & Skolasztika", en: "4. Patristics, Islamic Falsafa & High Scholasticism", zh: "4. 教父哲学、伊斯兰哲学与经院哲学" },
    lead: { hu: "Hit és ész nagy szintézise ezer éven át: Szent Ágostontól Avicennán, Al-Ghazálín és Averroësen át Canterburyi Anzelm ontológiai érvéig, Aquinói Szent Tamás Öt Útjáig és Ockham nominalizmusáig.", en: "A millennium of rigorous synthesis between faith and reason: Augustine, Avicenna, Al-Ghazali, Averroes, Anselm's Ontological Argument, Aquinas's Five Ways, and Ockham's Nominalism.", zh: "跨越千年的信仰与理性大综合：奥古斯丁、阿维森纳、安萨里、阿威罗伊、安瑟伦本体论证明、阿奎那五路证明与奥卡姆唯名论。" },
    sections: [
      {
        id: "ch4-s1", num: "4.1",
        title: { hu: "Szent Ágoston & Az Iszlám Aranykor (Avicenna, Al-Ghazálí, Averroës)", en: "Augustine & Classical Islamic Philosophy", zh: "奥古斯丁与古典伊斯兰哲学" },
        blocks: [
          { type: "html", content: {
            hu: "<p>A középkor messze nem volt „sötét szünet” a filozófiában: a keresztény, iszlám és zsidó gondolkodók (pl. Maimonidész) rendkívüli logikai finomsággal vitték tovább Platón és Arisztotelész kérdéseit.</p><ul><li><strong>Hippói Szent Ágoston (354–430):</strong> Megkereszteli az újplatonizmust (Plótinosz). A <em>Vallomások</em> XI. könyvében felteszi a kérdést: „Mi az idő? Ha senki nem kérdi, tudom; ha meg kell magyaráznom, nem tudom” — az idő a lélek kiterjedése (<em>distentio animi</em>). A rossz nem önálló szubsztancia, hanem a jó hiánya (<em>privatio boni</em>).</li><li><strong>Avicenna / Ibn Síná (980–1037):</strong> Éles különbséget tesz a <em>lényeg</em> (mi a dolog) és a <em>létezés</em> (hogy van-e) között; egyetlen létezőben esik egybe a kettő: a <strong>Szükségszerű Létezőben</strong>. A <em>Repülő Ember</em> gondolatkísérlettel 600 évvel Descartes előtt bizonyítja az önmagára irányuló tudat közvetlen bizonyosságát.</li><li><strong>Al-Ghazálí vs. Averroës (Ibn Rusd):</strong> Al-Ghazálí (<em>A filozófusok összeomlása</em>) megkérdőjelezi, hogy a tűz „szükségszerűen” égeti meg a gyapotot — minden okság isteni szokás (Hume előképe!). Averroës megvédi az arisztotelészi okságot és a filozófia jogát a vallás mellett.</li></ul>",
            en: "<p>Medieval philosophy was an era of intense logical rigor spanning Christian, Islamic, and Jewish (Maimonides) traditions:</p><ul><li><strong>Augustine of Hippo (354–430):</strong> Synthesizes Neoplatonism and Christianity; pioneers phenomenology of time (<em>Confessions</em> XI: 'distension of the soul'), defines evil as privation of good (<em>privatio boni</em>), and anticipates Descartes with <em>Si fallor, sum</em>.</li><li><strong>Avicenna / Ibn Sīnā (980–1037):</strong> Introduces the essence–existence distinction, the Proof of the Necessary Existent, and the <em>Floating Man</em> argument for immaterial self-awareness.</li><li><strong>Al-Ghazālī vs. Averroës (Ibn Rushd):</strong> Al-Ghazali's occasionalist critique of necessary causal links anticipates Hume; Averroes defends Aristotelian science and transmits Aristotle back to Latin Europe.</li></ul>",
            zh: "<p>中世纪绝非哲学“黑暗期”，而是基督教、伊斯兰教与犹太教（迈蒙尼德）展开精密逻辑综合的时代：</p><ul><li><strong>奥古斯丁（354–430）：</strong>融合新柏拉图主义，在《忏悔录》第11卷开创时间现象学（心灵的伸展），界定恶为“善的匮乏”。</li><li><strong>阿维森纳 / 伊本·西那（980–1037）：</strong>严格区分本质与存在，论证必然存在者，并以“悬空人”先于笛卡尔论证灵魂自我意识。</li><li><strong>安萨里 vs 阿威罗伊：</strong>安萨里质疑火烧棉花的必然因果（休谟先驱）；阿威罗伊捍卫亚里士多德理性并将评注传入欧洲。</li></ul>"
          }}
        ]
      },
      {
        id: "ch4-s2", num: "4.2",
        title: { hu: "Anzelm, Aquinói Szent Tamás, Ockham & Az Univerzálévita", en: "Anselm, Aquinas, Ockham & The Problem of Universals", zh: "安瑟伦、阿奎那、奥卡姆与共相之争" },
        blocks: [
          { type: "html", content: {
            hu: "<p>A nyugati skolasztika két nagy csúcspontja az <strong>istenbizonyítékok</strong> és az <strong>univerzálévita</strong>:</p><ul><li><strong>Canterburyi Szent Anzelm (1033–1109):</strong> <em>Ontológiai istenérv</em> (a priori): Isten = „aminél nagyobb nem gondolható el”. Ha csak az értelemben létezne, elgondolható lenne nála nagyobb (amely a valóságban is létezik) → ellentmondás! Ellenvetések: Gaunilo „Tökéletes Szigete”, Aquinói Tamás, később Kant („a létezés nem tulajdonság, hanem kvantor”).</li><li><strong>Aquinói Szent Tamás (1225–1274):</strong> <em>Summa Theologiae</em> — a hit nem mond ellent az észnek, hanem kiegészíti azt. Az <strong>Öt Út</strong> (Quinque Viae) mind <em>a posteriori</em> (tapasztalatból induló) érv: mozgás, hatóok, kontingencia, tökéletességi fokok, célirányos rend. Etikájában kidolgozza a <em>természetjogot</em> és a <em>Kettős Hatás Elvét</em>.</li><li><strong>Ockham Vilmos (1285–1347):</strong> Az univerzálévitában szakít a realizmussal: csak egyedi dolgok léteznek (<em>nominalizmus</em>); a fölösleges metafizikai entitásokat levágja <strong>Ockham borotvájával</strong>.</li></ul>",
            en: "<p>High Scholasticism pivots on two enduring debates—<strong>proofs of God</strong> and the <strong>Problem of Universals</strong>:</p><ul><li><strong>Anselm of Canterbury:</strong> The a priori <em>Ontological Argument</em> (challenged by Gaunilo's Perfect Island and Kant's claim that existence is not a real predicate).</li><li><strong>Thomas Aquinas:</strong> <em>Summa Theologiae</em> harmonizes Aristotelian reason with revelation. His <strong>Five Ways</strong> proceed <em>a posteriori</em> from motion, efficient cause, contingency, gradation, and teleology.</li><li><strong>William of Ockham:</strong> Dismantles extra-mental universals via <strong>Nominalism</strong> and <strong>Ockham's Razor</strong> ('Do not multiply entities beyond necessity'), paving the road to modern empiricism.</li></ul>",
            zh: "<p>经院哲学围绕<strong>上帝证明</strong>与<strong>共相之争</strong>达到逻辑高峰：</p><ul><li><strong>安瑟伦：</strong>先验本体论证明（遭高尼罗完美岛屿与康德“存在不是谓词”反驳）。</li><li><strong>托马斯·阿奎那：</strong>《神学大全》调和亚里士多德与神学，提出从经验出发的<strong>五路证明</strong>（运动、动力因、偶然性、完善等级、目的秩序）。</li><li><strong>奥卡姆的威廉：</strong>高举<strong>唯名论</strong>与<strong>奥卡姆剃刀</strong>，否认心外共相，为近代经验科学开辟道路。</li></ul>"
          }},
          { type: "simulator", simId: "universalsGodLab" }
        ]
      }
    ]
  },
  {
    id: "ch5", num: "05", part: "part3", tagColor: "violet",
    sourceBadge: { hu: "1641–1714 • Descartes, Spinoza, Leibniz", en: "1641–1714 • Descartes, Spinoza, Leibniz", zh: "1641–1714 • 笛卡尔、斯宾诺莎、莱布尼茨" },
    shortTitle: { hu: "Kontinentális Racionalizmus", en: "Continental Rationalism", zh: "大陆唯理论" },
    title: { hu: "5. Kontinentális Racionalizmus: Descartes, Spinoza & Leibniz", en: "5. Continental Rationalism: Descartes, Spinoza & Leibniz", zh: "5. 大陆唯理论：笛卡尔、斯宾诺莎与莱布尼茨" },
    lead: { hu: "A tudományos forradalom (Galilei, Newton) hajnalán a racionalisták az ész, a matematika és a veleszületett ideák biztos alapjára építik újjá a filozófiát — három radikálisan eltérő szubsztancia-elmélettel.", en: "At the dawn of modern science, Continental Rationalists rebuild philosophy on mathematical reason and innate ideas—producing three dramatically different theories of substance and mind.", zh: "在近代科学革命曙光下，大陆唯理论者试图以理性与数学为基石重建哲学，构建出三种截然不同的实体与心身体系。" },
    sections: [
      {
        id: "ch5-s1", num: "5.1",
        title: { hu: "René Descartes: Módszeres kétely, Cogito & Szubsztancia-dualizmus", en: "René Descartes: Methodic Doubt, Cogito & Dualism", zh: "笛卡尔：方法论怀疑、我思与心身二元论" },
        blocks: [
          { type: "quote", text: { hu: "Gondolkodom, tehát vagyok (Cogito, ergo sum) — ez az első és legbiztosabb igazság.", en: "I think, therefore I am (Cogito, ergo sum)—the Archimedean point of certainty.", zh: "我思，故我在——一切确定知识的阿基米德支点。" }, author: { hu: "René Descartes: Elmélkedések II. / Értekezés a módszerről", en: "René Descartes, Meditations II / Discourse on Method", zh: "笛卡尔《第一哲学沉思集》" } },
          { type: "html", content: {
            hu: "<p><strong>René Descartes (1596–1650)</strong> az <em>Elmélkedések az első filozófiáról</em> (1641) lapjain a „kosár rohadt alma” hasonlatával kezdi: minden bizonytalan hiedelmet ki kell borítani, hogy sziklaszilárd alapot találjunk.</p><ol><li><strong>A kétely három lépcsője:</strong> (a) az érzékek néha csalnak; (b) az <em>álom-érv</em> ( honnan tudom, hogy most nem álmodom?); (c) a <em>Gonosz Démon</em> (mi van, ha még a 2+3=5-ben is megtéveszt egy hatalmas szellem?).</li><li><strong>Az arkhimédészi pont:</strong> Ahhoz, hogy megtéveszthessenek, <em>lennem kell</em> — gondolkodó dologként (<em>res cogitans</em>).</li><li><strong>Isten mint episztemikus garancia:</strong> A tökéletes lény ideája nem származhat véges elménkből → a tökéletes Isten nem csaló → minden <em>világos és elkülönített</em> idea igaz (<strong>Karteziánus kör</strong> vádja: Isten létét világos ideákkal bizonyítja, majd Istennel igazolja a világos ideákat!).</li><li><strong>Dualizmus:</strong> Két független szubsztancia: gondolkodó elme (<em>res cogitans</em>) és kiterjedt anyag (<em>res extensa</em>). <em>Erzsébet hercegnő kérdése:</em> hogyan tolhat meg egy nem-fizikai gondolat egy fizikai kart?</li></ol>",
            en: "<p>In <em>Meditations on First Philosophy</em> (1641), <strong>Descartes</strong> deploys hyperbolic doubt to discover an unshakable epistemic foundation:</p><ol><li><strong>Three Waves of Doubt:</strong> Deceptive senses → Dream Argument → Evil Demon (doubting even 2+3=5).</li><li><strong>The Cogito:</strong> Even if deceived, I must exist as a thinking thing (<em>res cogitans</em>).</li><li><strong>God & Clear/Distinct Ideas:</strong> A benevolent God guarantees clarity and distinctness (triggering Arnauld's objection of the <em>Cartesian Circle</em>).</li><li><strong>Substance Dualism:</strong> Mind (<em>res cogitans</em>) vs. Matter (<em>res extensa</em>), immediately challenged by Princess Elisabeth's Mind–Body Interaction Problem.</li></ol>",
            zh: "<p><strong>笛卡尔（1596–1650）</strong>在《第一哲学沉思集》(1641) 中以普遍怀疑重构知识大厦：</p><ol><li><strong>三层怀疑：</strong>感官欺骗 → 梦境论证 → 恶魔假说（甚至怀疑 2+3=5）。</li><li><strong>我思支点：</strong>即便受骗，“正在怀疑/思维的我”必然存在。</li><li><strong>上帝担保：</strong>借仁慈上帝担保“清楚明白的观念”为真（引发著名的“笛卡尔循环”质疑）。</li><li><strong>心身二元论：</strong>思维实体（心灵）与广延实体（物质）截然二分，随即遭遇伊丽莎白公主的心身交互追问。</li></ol>"
          }}
        ]
      },
      {
        id: "ch5-s2", num: "5.2",
        title: { hu: "Spinoza Monizmusa & Leibniz Monadológiája", en: "Spinoza's Monism & Leibniz's Monadology", zh: "斯宾诺莎一元论与莱布尼茨单子论" },
        blocks: [
          { type: "table",
            headers: { hu: ["Kérdés", "Descartes (Dualizmus)", "Spinoza (Monizmus)", "Leibniz (Pluralizmus)"], en: ["Question", "Descartes (Dualism)", "Spinoza (Monism)", "Leibniz (Pluralism)"], zh: ["问题", "笛卡尔（二元论）", "斯宾诺莎（一元论）", "莱布尼茨（多元论）"] },
            rows: {
              hu: [
                ["Hány szubsztancia?", "Isten + véges elmék + anyag (2 fajta)", "Csak EGY végtelen: <strong>Deus sive Natura</strong>", "Végtelen sok egyszerű, lelki <strong>monád</strong>"],
                ["Test–lélek viszony", "Oksági interakció (tobozmirigy)", "<strong>Párhuzamosság</strong> (ugyanazon szubsztancia 2 attribútuma)", "<strong>Előre elrendezett harmónia</strong> (2 tökéletes óra)"],
                ["Szabad akarat?", "Igen (korlátlan akarat)", "Szigorú determinizmus; szabadság = okok megértése", "Kompatibilizmus; Isten a legjobb lehetséges világot választja"],
                ["Fő logikai/metafizikai elv", "Világos és elkülönített ideák", "Geometriai rend (<em>more geometrico</em>), <em>conatus</em>", "Elégséges alap elve, Leibniz-törvény, ész- vs. tényigazság"]
              ],
              en: [
                ["How many substances?", "God + finite minds + extended matter", "Exactly ONE infinite: <strong>God or Nature</strong>", "Infinitely many simple mental <strong>Monads</strong>"],
                ["Mind–Body Solution", "Causal interaction (pineal gland)", "<strong>Parallelism</strong> (two attributes of one substance)", "<strong>Pre-established harmony</strong> (synchronized clocks)"],
                ["Free Will?", "Libertarian freedom of will", "Strict determinism; freedom = rational understanding", "Best of all possible worlds; inclined without necessitating"],
                ["Signature Principle", "Clear & distinct perception", "Geometric method, <em>conatus</em>", "Principle of Sufficient Reason, Identity of Indiscernibles"]
              ],
              zh: [
                ["实体数量", "上帝 + 有限心灵 + 广延物质", "唯一无限实体：<strong>神即自然</strong>", "无穷多个无窗户的精神<strong>单子</strong>"],
                ["心身难题方案", "松果体因果交互", "<strong>心身平行论</strong>（同一实体的两面）", "<strong>预定和谐</strong>（两座精准同步的时钟）"],
                ["自由意志", "主张自由意志", "严格决定论；理性理解必然即自由", "上帝选择一切可能世界中最好的世界"],
                ["核心原则", "清楚明白的观念", "几何学证明顺序、自我保存（conatus）", "充足理由律、不可分辨者同一律、推理/事实真理"]
              ]
            }
          }
        ]
      }
    ]
  }
);
