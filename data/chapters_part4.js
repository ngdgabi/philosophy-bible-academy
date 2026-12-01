window.PHIL = window.PHIL || { chapters: [], simulators: {}, books: [], theses: [], conceptAtlas: [], quizzes: [], parts: [] };

window.PHIL.chapters.push(
  {
    id: "ch8", num: "08", part: "part4", tagColor: "rose",
    sourceBadge: { hu: "1807–1867 • Fichte, Schelling, Hegel, Marx", en: "1807–1867 • German Idealism & Historical Materialism", zh: "1807–1867 • 德国古典哲学与历史唯物主义" },
    shortTitle: { hu: "Hegel & Marx", en: "Hegel & Marx", zh: "黑格尔与马克思" },
    title: { hu: "8. Német Idealizmus & Történetfilozófia: Hegel & Marx", en: "8. German Idealism & Historical Critique: Hegel & Marx", zh: "8. 德国古典哲学与历史唯物主义：黑格尔与马克思" },
    lead: { hu: "Hegel a történelmet a szabadság dialektikus önmegismeréseként fogja fel (Úr–Szolga dialektika, Aufhebung), majd Marx „talpára állítja” a dialektikát: az anyagi termelés, az elidegenedés és az ideológiakritika elméletével.", en: "Hegel historicizes Kantian reason into the dialectical self-realization of Spirit (Master–Slave, Aufhebung), before Marx turns Hegel right-side-up with historical materialism and alienation.", zh: "黑格尔将康德理性历史化为精神自我实现的辩证历程（主奴辩证法、扬弃），马克思继而将其“倒立过来”，创立历史唯物主义与异化批判。" },
    sections: [
      {
        id: "ch8-s1", num: "8.1",
        title: { hu: "G. W. F. Hegel: Dialektika, Aufhebung, Úr–Szolga & Sittlichkeit", en: "Hegel: Dialectic, Aufhebung, Master–Slave & Sittlichkeit", zh: "黑格尔：辩证法、扬弃、主奴辩证法与伦理实体" },
        blocks: [
          { type: "quote", text: { hu: "Az igaz az Egész. Az ész baglya csak a szürkület beálltával kezdi meg röptét.", en: "The True is the Whole. The Owl of Minerva spreads its wings only with the falling of the dusk.", zh: "真理是全体。密涅瓦的猫头鹰要到黄昏到来时才起飞。" }, author: { hu: "G. W. F. Hegel: A szellem fenomenológiája / A jogfilozófia alapvonalai", en: "G. W. F. Hegel, Phenomenology of Spirit / Philosophy of Right", zh: "黑格尔《精神现象学》/《法哲学原理》" } },
          { type: "html", content: {
            hu: "<p>Kant „magánvalója” (<em>Ding an sich</em>) megoldatlan feszültséget hagyott maga után: ha a magánvaló okozza az érzeteinket, hogyan alkalmazhatnánk rá a kizárólag jelenségekre érvényes okság kategóriáját? <strong>Fichte</strong>, <strong>Schelling</strong> és <strong>Hegel (1770–1831)</strong> eltörlik a megismerhetetlen magánvalót: a valóság maga a racionalitás kibontakozása (<em>abszolút idealizmus</em>).</p><ul><li><strong>Dialektika & Aufhebung:</strong> Minden egyoldalú fogalom vagy történelmi korszak belső ellentmondásba ütközik, amely <em>megszüntetve megőrzi és magasabb szintre emeli</em> (<em>Aufhebung</em>) önmagát.</li><li><strong>Úr–Szolga (Herr und Knecht) dialektika:</strong> Az öntudat csak egy másik szabad tudat <em>elismerése</em> révén létezhet. Az élet-halál harcból kikerülő Úr hiába uralkodik, mert alávetett szolgája elismerése értéktelen; eközben a Szolga a halálfélelem fegyelmében és az anyagot átalakító <em>munkában</em> jut valódi öntudatra!</li><li><strong>Sittlichkeit (erkölcsiség):</strong> Kant elvont, individuális <em>Moralität</em>-jével szemben a valódi szabadság konkretizált közösségi intézményekben (család, polgári társadalom, jogállam) valósul meg.</li></ul>",
            en: "<p>Rejecting Kant's unknowable Thing-in-Itself, <strong>Hegel (1770–1831)</strong> argues that reason unfolds historically through immanent contradiction (<em>Aufhebung</em>: cancelling, preserving, and elevating):</p><ul><li><strong>Master–Slave Dialectic:</strong> Self-consciousness requires mutual recognition. The Master's victory is hollow because coerced recognition is worthless, while the Slave gains genuine agency by transforming nature through labor.</li><li><strong>Sittlichkeit vs. Moralität:</strong> Abstract Kantian duty must be embodied in concrete ethical life (family, civil society, constitutional state).</li></ul>",
            zh: "<p>针对康德“物自体不可知”的内在张力，<strong>黑格尔（1770–1831）</strong>将理性历史化，主张绝对精神通过内在矛盾与<em>扬弃（Aufhebung）</em>不断展开：</p><ul><li><strong>主奴辩证法：</strong>自我意识渴求他者承认。主人赢得统治却陷入依赖（来自奴隶的被迫承认毫无价值），奴隶反而在改造自然的劳动中获得真正的独立与自我意识。</li><li><strong>伦理（Sittlichkeit）超越抽象道德：</strong>自由必须具象于家庭、市民社会与宪政国家制度之中。</li></ul>"
          }},
          { type: "simulator", simId: "hegelMarxLab" }
        ]
      },
      {
        id: "ch8-s2", num: "8.2",
        title: { hu: "Karl Marx: Történelmi Materializmus, Elidegenedés & Ideológiakritika", en: "Karl Marx: Historical Materialism, Alienation & Ideology", zh: "马克思：历史唯物主义、异化劳动与意识形态批判" },
        blocks: [
          { type: "html", content: {
            hu: "<p><strong>Karl Marx (1818–1883)</strong> átveszi Hegel dialektikus történetiségét és a munka emberteremtő erejét, de megfordítja idealizmusát: <em>„Nem az emberek tudata határozza meg létüket, hanem megfordítva, társadalmi létük határozza meg tudatukat.”</em></p><ul><li><strong>Alap és felépítmény:</strong> A termelőerők (technológia, munkaerő) és termelési viszonyok (tulajdonforma) alkotják a gazdasági <em>alapot</em>, amelyre a jogi, politikai, vallási és filozófiai <em>felépítmény</em> épül.</li><li><strong>A munka négyféle elidegenedése (1844):</strong> A kapitalista munkamegosztásban a munkás elidegenedik (1) a munkája <em>termékétől</em>, (2) magától a <em>munkatevékenységtől</em>, (3) alkotó emberi <em>nemlényegétől</em> és (4) <em>embertársaitól</em> (verseny).</li><li><strong>Árufetisizmus & Ideológia:</strong> A piacon emberek közötti társadalmi viszonyok tárgyak („áruk” és „árak”) természetes tulajdonságaként jelennek meg; az uralkodó osztály eszméi egyetemes igazságnak álcázzák magukat.</li></ul>",
            en: "<p><strong>Karl Marx (1818–1883)</strong> keeps Hegel's historical dialectic and formative labor but grounds them materially: <em>'It is not consciousness that determines life, but life that determines consciousness.'</em></p><ul><li><strong>Base & Superstructure:</strong> Economic modes of production shape legal, political, and ideological institutions; class contradictions drive epochal change.</li><li><strong>Fourfold Alienation (1844):</strong> Workers are estranged from product, productive act, creative species-being, and fellow humans.</li><li><strong>Commodity Fetishism & Ideology:</strong> Social labor relations masquerade as natural properties of market commodities, hiding historical contingency.</li></ul>",
            zh: "<p><strong>马克思（1818–1883）</strong>继承黑格尔的辩证法与劳动观，却将其奠基于物质实践之上：“不是意识决定生活，而是生活决定意识。”</p><ul><li><strong>经济基础与上层建筑：</strong>生产力与生产关系的矛盾推动社会形态演进，并塑造法律、政治与意识形态上层建筑。</li><li><strong>四重异化（1844）：</strong>工人与劳动产品、劳动过程、类本质及他人相异化。</li><li><strong>商品拜物教与意识形态批判：</strong>人与人的社会关系在市场上被遮蔽为物与物的交换关系。</li></ul>"
          }}
        ]
      }
    ]
  },
  {
    id: "ch9", num: "09", part: "part4", tagColor: "amber",
    sourceBadge: { hu: "1818–1889 • Schopenhauer, Kierkegaard, Mill, Nietzsche", en: "1818–1889 • Will, Faith, Liberty & Genealogy", zh: "1818–1889 • 意志、信仰、自由与谱系" },
    shortTitle: { hu: "Kierkegaard, Mill & Nietzsche", en: "Kierkegaard, Mill & Nietzsche", zh: "克尔凯郭尔、密尔与尼采" },
    title: { hu: "9. 19. Századi Fordulat: Schopenhauer, Kierkegaard, Mill & Nietzsche", en: "9. 19th-Century Revolts: Schopenhauer, Kierkegaard, Mill & Nietzsche", zh: "9. 19世纪思想大裂变：叔本华、克尔凯郭尔、密尔与尼采" },
    lead: { hu: "A nagy racionalista rendszerek után négy korszakalkotó hang: a vak kozmikus Akarat, az egzisztenciális hit-ugrás, a liberális haszonelvűség és a nyugati erkölcs radikális genealógiája.", en: "Four seismic 19th-century responses to modernity: Schopenhauer's blind Will, Kierkegaard's singular leap of faith, Mill's liberal utilitarianism, and Nietzsche's radical genealogy of morals.", zh: "走出黑格尔体系之后的四股巨浪：叔本华的盲目意志、克尔凯郭尔的信仰之跃、密尔的自由功利主义，以及尼采对西方道德的彻底重估。" },
    sections: [
      {
        id: "ch9-s1", num: "9.1",
        title: { hu: "Schopenhauer, Kierkegaard & John Stuart Mill", en: "Schopenhauer, Kierkegaard & John Stuart Mill", zh: "叔本华、克尔凯郭尔与约翰·斯图尔特·密尔" },
        blocks: [
          { type: "html", content: {
            hu: "<ul><li><strong>Arthur Schopenhauer (1788–1860):</strong> Az első nyugati filozófus, aki mélyen beépítette az Upanisadokat és a buddhizmust. Kant magánvalója nem racionális ész, hanem vak, telhetetlen <em>Akarat</em> — ezért az élet szenvedés. Ideiglenes feloldás: a művészet (különösen a zene, az Akarat közvetlen tükre); erkölcsi alap: a <em>részvét</em>.</li><li><strong>Søren Kierkegaard (1813–1855):</strong> „Az igazság a szubjektivitás.” Hegel elvont rendszerével szemben az egyes ember egzisztenciális szorongását és választását állítja: <em>esztétikai</em> (élvezetkereső), <em>etikai</em> (egyetemes kötelesség) és <em>vallási</em> stádium (Ábrahám „teleologikus felfüggesztése az etikaiban” — a hit ugrása).</li><li><strong>John Stuart Mill (1806–1873):</strong> Bentham mennyiségi haszonelvűségét <em>minőségi utilitarizmussá</em> finomítja (magasabb szellemi vs. alacsonyabb testi örömök). <em>A szabadságról</em> (1859) lefekteti a modern liberalizmus <strong>Kár-elvét (Harm Principle)</strong>: a társadalom csak mások sérelmének megakadályozása érdekében avatkozhat be az egyén szabadságába.</li></ul>",
            en: "<ul><li><strong>Arthur Schopenhauer:</strong> Reinterprets Kant's thing-in-itself as blind, striving <em>Will</em>—explaining pervasive suffering and proposing temporary liberation via art/music and ethics of compassion.</li><li><strong>Søren Kierkegaard:</strong> Attacks Hegelian abstraction on behalf of the existing individual across three stages: Aesthetic, Ethical, and Religious (Abraham's paradoxical Leap of Faith).</li><li><strong>John Stuart Mill:</strong> Refines Bentham into qualitative Utilitarianism ('better to be Socrates dissatisfied than a fool satisfied') and establishes the liberal <strong>Harm Principle</strong> & defense of free expression in <em>On Liberty</em>.</li></ul>",
            zh: "<ul><li><strong>叔本华：</strong>融合印度《奥义书》与佛教，将康德物自体揭示为盲目永不满足的<em>意志</em>，借艺术静观与同情伦理寻求痛苦的解脱。</li><li><strong>克尔凯郭尔：</strong>反对黑格尔吞噬个体，提出“真理即主体性”与人生三阶段（审美、伦理、宗教的信仰之跃）。</li><li><strong>密尔：</strong>将边沁功利主义升级为质的功利主义，并在《论自由》中确立现代自由主义基石——<strong>伤害原则</strong>与言论自由辩护。</li></ul>"
          }}
        ]
      },
      {
        id: "ch9-s2", num: "9.2",
        title: { hu: "Friedrich Nietzsche: Genealógia, Nihilizmus & Örök Visszatérés", en: "Friedrich Nietzsche: Genealogy, Nihilism & Eternal Recurrence", zh: "尼采：道德谱系、虚无主义与永恒轮回" },
        blocks: [
          { type: "quote", text: { hu: "Mi lenne, ha egy démon azt súgná: ezt az életet még egyszer és megszámlálhatatlanul sokszor újra kell élned, minden fájdalmával és örömével együtt?", en: "What if a demon whispered: this life as you now live it you will have to live once more and innumerable times more?", zh: "假如魔鬼低语：你现在所过的生活，连同其中的每一分痛苦与欢愉，都必须无数次重演——你会诅咒还是欢呼？" }, author: { hu: "Friedrich Nietzsche: A vidám tudomány (§341)", en: "Friedrich Nietzsche, The Gay Science (§341)", zh: "尼采《快乐的科学》第341节" } },
          { type: "html", content: {
            hu: "<p><strong>Friedrich Nietzsche (1844–1900)</strong> a „gyanakvás hermeneutikájának” (Marx–Nietzsche–Freud) legélesebb kritikusa. Nem új erkölcsi szabálykönyvet ír, hanem magát az „erkölcs értékét” kérdezi meg:</p><ul><li><strong>Úr- és rabszolgamorál (<em>A morál genealógiája</em>):</strong> Az antik nemesek eredetileg a „jó (erős, alkotó) vs. rossz (gyenge, közönséges)” tengelyben gondolkodtak. A tehetetlenek neheztelése (<strong>ressentiment</strong>) ezt megfordította: az erő lett a „gonosz”, az alázat és gyengeség pedig a „jó”.</li><li><strong>„Isten halott” & Nihilizmus:</strong> A platóni–keresztény transzcendens „túlvilág” hiteltelenné vált — a veszély az értékvesztés (passzív nihilizmus) és az elkényelmesedett „utolsó ember”.</li><li><strong>Válasz:</strong> <em>Perspektivizmus</em> (nincsenek nézőpont nélküli tények), <em>Hatalom akarása</em> (életigenlő önmeghaladás), <em>Amor fati</em> (a sors szeretete) és az <em>Örök Visszatérés</em> mint egzisztenciális próbája annak, hogyan élj!</li></ul>",
            en: "<p><strong>Friedrich Nietzsche (1844–1900)</strong> puts the value of morality itself on trial:</p><ul><li><strong>Genealogy of Morals:</strong> Master morality ('good/bad' = noble/base) was inverted through <strong>ressentiment</strong> into slave morality ('good/evil'), turning weakness into virtue.</li><li><strong>'God is Dead' & Nihilism:</strong> Diagnoses the collapse of transcendent Platonic-Christian foundations; unless humans actively create new life-affirming values, passive nihilism ensues.</li><li><strong>Affirmation:</strong> <em>Perspectivism</em>, <em>Will to Power</em> (creative self-overcoming), <em>Amor Fati</em>, and the existential test of <em>Eternal Recurrence</em>.</li></ul>",
            zh: "<p><strong>尼采（1844–1900）</strong>直接追问“道德本身的价值”：</p><ul><li><strong>道德谱系：</strong>贵族的“好/坏”评价在弱者的<em>怨恨（ressentiment）</em>中被倒置为“善/恶”的奴隶道德。</li><li><strong>“上帝死了”与虚无主义：</strong>诊断超越性绝对价值崩塌后的文化虚无危机，警惕平庸的“末人”。</li><li><strong>生命肯定：</strong>视角主义、作为创造性自我超越的权力意志、热爱命运（amor fati）以及作为人生终极试金石的<em>永恒轮回</em>。</li></ul>"
          }}
        ]
      }
    ]
  }
);
