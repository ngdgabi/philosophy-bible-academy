window.PHIL = window.PHIL || { chapters: [], simulators: {}, books: [], theses: [], conceptAtlas: [], quizzes: [], parts: [] };

window.PHIL.chapters.push(
  {
    id: "ch1", num: "01", part: "part1", tagColor: "",
    sourceBadge: { hu: "Kr. e. 600–399 • Mítosztól a Logoszig", en: "600–399 BCE • Mythos to Logos", zh: "公元前600–399年 • 从神话到逻各斯" },
    shortTitle: { hu: "Preszókratikusok & Szókratész", en: "Presocratics & Socrates", zh: "前苏格拉底与苏格拉底" },
    title: { hu: "1. Preszókratikusok, Szofisták & A Szókratészi Fordulat", en: "1. Presocratics, Sophists & The Socratic Turn", zh: "1. 前苏格拉底、智者派与苏格拉底转向" },
    lead: { hu: "Hogyan született meg a racionális filozófia a görög poliszban? Thalész arkhé-keresésétől Hérakleitosz és Parmenidész nagy metafizikai összecsapásán át Szókratész etikai kérdezéséig.", en: "How rational philosophy emerged in the Greek polis—from Milesian archê to the clash of Heraclitus and Parmenides, Zeno's paradoxes, Sophistic relativism, and Socratic elenchus.", zh: "理性哲学如何在希腊城邦诞生：从米利都本原追问、赫拉克利特与巴门尼德之争、芝诺悖论，到智者相对主义与苏格拉底诘问法。" },
    sections: [
      {
        id: "ch1-s1", num: "1.1",
        title: { hu: "A mítosztól a logoszig: Mílétosziak, Püthagoreusok & Atomisták", en: "From Mythos to Logos: Milesians, Pythagoreans & Atomists", zh: "从神话到逻各斯：米利都学派、毕达哥拉斯与原子论" },
        blocks: [
          { type: "html", content: {
            hu: "<p>A nyugati filozófia a Kr. e. 6. századi ióniai kereskedővárosban, Mílétoszban született, amikor <strong>Thalész</strong> (Kr. e. 624–546) már nem istenek akaratával, hanem egységes természeti őselvvel (<em>arkhé</em>) magyarázta a világot. A kulcsforradalom nem az volt, hogy „minden víz”, hanem az, hogy <strong>érvekkel vitatható, racionális hipotézist</strong> állított fel.</p><ul><li><strong>Mílétoszi monisták:</strong> Thalész (víz), Anaximandrosz (az <em>apeiron</em> — a határtalan/meghatározatlan), Anaximenész (levegő — ritkulás és sűrűsödés mint mennyiségi mechanizmus).</li><li><strong>Püthagorasz:</strong> „Minden szám” — a valóság mélyszerkezete matematikai arány (zenei harmónia, geometria) + a lélek tisztulása.</li><li><strong>Pluralisták & Atomisták:</strong> Empedoklész (4 elem + Szeretet/Viszály), Anaxagorasz (<em>Nusz</em> / Ész), majd <strong>Leukipposz és Démokritosz</strong>: csak oszthatatlan <em>atomok</em> és üres tér léteznek; minden más (szín, íz) puszta konvenció.</li></ul>",
            en: "<p>Western philosophy began in 6th-century BCE Miletus when <strong>Thales</strong> replaced mythic genealogies with a single natural first principle (<em>archê</em>). The breakthrough was not the claim 'all is water,' but offering a <strong>criticizable, rational hypothesis</strong>.</p><ul><li><strong>Milesian Monists:</strong> Thales (water), Anaximander (<em>apeiron</em> — the boundless), Anaximenes (air via rarefaction/condensation).</li><li><strong>Pythagoreans:</strong> Reality is fundamentally mathematical harmony and proportion.</li><li><strong>Pluralists & Atomists:</strong> Empedocles (4 roots), Anaxagoras (<em>Nous</em> / Mind), and <strong>Leucippus & Democritus</strong>: only indivisible <em>atoms</em> and void exist; sensory qualities are convention.</li></ul>",
            zh: "<p>西方哲学诞生于公元前6世纪的米利都，<strong>泰勒斯</strong>首次摒弃神话叙事，转而寻找统一的自然始基（<em>archê</em>）。真正的革命在于提出了<strong>可供理性辩论与反驳的假说</strong>。</p><ul><li><strong>米利都学派：</strong>泰勒斯（水）、阿那克西曼德（无定/apeiron）、阿那克西美尼（气，借稀散与凝聚转化万物）。</li><li><strong>毕达哥拉斯派：</strong>“万物皆数”，以数学和谐揭示实在结构。</li><li><strong>多元论与原子论：</strong>恩培多克勒（四根）、阿那克萨戈拉（努斯/心灵），直至<strong>留基伯与德谟克利特</strong>：唯有不可分的原子与虚空是真实的。</li></ul>"
          }},
          { type: "callout", variant: "beginner", content: {
            hu: "Gondolj a preszókratikusokra mint az emberiség első „egyesített fizika-elmélet” alkotóira: azt kérdezték, hogyan maradhat a világ <em>egy</em> (ugyanaz a kozmosz), miközben minden folyamatosan <em>változik</em> (a fa elég, a víz elpárolog, az ember megöregszik).",
            en: "Think of the Presocratics as humanity's first grand unification theorists asking: how can the cosmos remain <em>one</em> stable reality while everything visibly <em>changes</em>?",
            zh: "可以把前苏格拉底哲学家看作人类最早的“大统一理论”探索者：在万物生灭流转的表象背后，究竟是什么维持着宇宙的统一性？"
          }}
        ]
      },
      {
        id: "ch1-s2", num: "1.2",
        title: { hu: "Hérakleitosz vs. Parmenidész & Zénón paradoxonjai", en: "Heraclitus vs. Parmenides & Zeno's Paradoxes", zh: "赫拉克利特 vs 巴门尼德与芝诺悖论" },
        blocks: [
          { type: "table",
            headers: { hu: ["Szempont", "Hérakleitosz (Ephezosz)", "Parmenidész (Elea)"], en: ["Dimension", "Heraclitus of Ephesus", "Parmenides of Elea"], zh: ["维度", "赫拉克利特（爱菲斯）", "巴门尼德（埃利亚）"] },
            rows: {
              hu: [
                ["Alaptézis", "„Minden folyik” (panta rhei); nem léphetsz kétszer ugyanabba a folyóba.", "„A létező van, a nemlétező nincs” — a változás és sokaság logikai ellentmondás."],
                ["Őselv / Szerkezet", "Tűz és az ellentétek harcát irányító kozmikus <strong>Logosz</strong>.", "Az <strong>Egyetlen, gömbszerű, örök, mozdulatlan Létező</strong>."],
                ["Megismerés forrása", "Az érzékek + a rejtett Logosz megértése.", "Kizárólag a tiszta deduktív ész (az igazság útja vs. a látszat/doxa útja)."],
                ["Védelem / Hatás", "Folyamatfilozófia, Hegel, Nietzsche.", "<strong>Zénón paradoxonjai</strong> (Akhilleusz, Nyíl); Platón Ideái, logika születése."]
              ],
              en: [
                ["Core Thesis", "Universal flux: you cannot step into the same river twice.", "Being is, Non-Being is not—change and plurality are logically impossible."],
                ["Underlying Order", "Fire & cosmic <strong>Logos</strong> balancing tension of opposites.", "Single, eternal, indivisible, motionless <strong>Being</strong>."],
                ["Epistemology", "Senses interpreted through the hidden Logos.", "Pure deductive reason alone (Way of Truth vs. Way of Opinion/Doxa)."],
                ["Defense / Legacy", "Process philosophy, Hegel, Nietzsche.", "<strong>Zeno's Paradoxes</strong> (Achilles, Arrow); Plato's Forms, deductive logic."]
              ],
              zh: [
                ["核心论点", "万物皆流，人不能两次踏进同一条河流。", "存在者存在，非存在者不存在；运动与多样性皆是逻辑矛盾。"],
                ["根本秩序", "永恒活火与统御对立面张力的<strong>逻各斯</strong>。", "唯一、永恒、不可分、不动的<strong>存在</strong>。"],
                ["认识论", "感官经验结合对隐秘逻各斯的洞察。", "唯独纯粹演绎理性（真理之路 vs 意见之路）。"],
                ["辩护与影响", "过程哲学、黑格尔、尼采。", "<strong>芝诺悖论</strong>（阿喀琉斯追龟、飞矢不动）；柏拉图理念论与演绎逻辑。"]
              ]
            }
          },
          { type: "callout", variant: "argument", content: {
            hu: "<strong>Zénón Dichotómia & Akhilleusz-paradoxona:</strong> Ahhoz, hogy eljuss A-ból B-be, előbb meg kell tenned az út felét, majd a maradék felét, és így tovább végtelen sokszor. Hogyan tehető meg véges idő alatt végtelen sok szakasz? (A modern matematikai feloldás: a végtelen mértani sor 1/2 + 1/4 + 1/8 + ... = 1 konvergens — de filozófiailag a tér és idő folytonosságának kérdése a kvantumgravitációban ma is él!)",
            en: "<strong>Zeno's Dichotomy & Achilles Paradox:</strong> To travel from A to B you must complete infinitely many half-distances. How can infinitely many tasks finish in finite time? (Solved mathematically by convergent series 1/2 + 1/4 + ... = 1, yet philosophically still alive in supertasks and Planck-scale spacetime!)",
            zh: "<strong>芝诺二分法与阿喀琉斯悖论：</strong>从A到B须先走完一半、再走完余下的一半，如此无穷。有限时间如何完成无穷步？（数学上靠收敛级数1/2+1/4+...=1化解，但时空连续性问题在现代物理学中仍具深刻哲学意义。）"
          }}
        ]
      },
      {
        id: "ch1-s3", num: "1.3",
        title: { hu: "Szofisták & Szókratész: Elenkhosz, Apológia, Etikai Intellektualizmus", en: "Sophists & Socrates: Elenchus, Apology & Ethical Intellectualism", zh: "智者派与苏格拉底：诘问法、申辩与伦理理智主义" },
        blocks: [
          { type: "quote", text: { hu: "A meg nem vizsgált élet nem érdemes az ember számára az életre.", en: "The unexamined life is not worth living.", zh: "未经审视的生活不值得过。" }, author: { hu: "Szókratész (Platón: Apológia 38a)", en: "Socrates (Plato, Apology 38a)", zh: "苏格拉底（柏拉图《申辩篇》38a）" } },
          { type: "html", content: {
            hu: "<p>Az athéni demokráciában a <strong>szofisták</strong> (Prótagorasz, Gorgiasz, Thraszümakhosz) pénzért tanítottak retorikát. Prótagorasz tétele — <em>„Minden dolog mértéke az ember”</em> — episztemikus és erkölcsi relativizmust hirdetett (<em>phüszisz</em> = természet vs. <em>nomosz</em> = társadalmi konvenció).</p><p><strong>Szókratész (Kr. e. 469–399)</strong> nem írt egyetlen sort sem, de az <em>elenkhosz</em> (kérdezve cáfoló párbeszéd) módszerével megteremtette a nyugati erkölcsfilozófiát:</p><ol><li><strong>A tudatlanság bölcsessége:</strong> A delphoi jósda azért nevezte a legbölcsebbnek, mert nem hiszi, hogy tudja, amit nem tud.</li><li><strong>Általános definíciók keresése:</strong> Nem egyes bátor tetteket keres, hanem a <em>bátorság</em>, <em>jámborág</em> (Euthüphrón-dilemma!), <em>igazságosság</em> lényegét.</li><li><strong>Etikai intellektualizmus:</strong> „Az erény tudás.” Senki nem cselekszik szándékosan rosszat — aki rosszat tesz, az valójában téved arról, mi a saját valódi java (az <em>akraszia</em>, azaz akaratgyengeség tagadása).</li></ol>",
            en: "<p>In democratic Athens, <strong>Sophists</strong> (Protagoras, Gorgias, Thrasymachus) taught persuasion for fees, challenging objective truth with <em>nomos</em> (convention) vs. <em>physis</em> (nature). Protagoras declared: <em>'Man is the measure of all things.'</em></p><p><strong>Socrates (469–399 BCE)</strong> wrote nothing, yet transformed philosophy via the <em>elenchus</em> (dialectical cross-examination):</p><ol><li><strong>Socratic Wisdom:</strong> Recognizing one's own ignorance exposes false conceit of knowledge.</li><li><strong>Universal Definitions:</strong> Seeking what piety (<em>Euthyphro Dilemma!</em>), courage, and justice truly are—not mere examples.</li><li><strong>Ethical Intellectualism:</strong> Virtue is knowledge; nobody knowingly chooses evil (denial of <em>akrasia</em> / weakness of will).</li></ol>",
            zh: "<p>在雅典民主制下，<strong>智者派</strong>（普罗泰戈拉、高尔吉亚）收费教授修辞术，主张“人是万物的尺度”，将真理与道德相对化为约定（nomos）。</p><p><strong>苏格拉底（前469–前399）</strong>述而不作，通过<em>诘问法（elenchus）</em>开启伦理转向：</p><ol><li><strong>无知之智：</strong>自知其无知才是真智慧。</li><li><strong>追问普遍定义：</strong>追问虔诚（尤西弗罗困境！）、勇敢与正义的本质，而非罗列事例。</li><li><strong>伦理理智主义：</strong>“美德即知识”，无人明知故犯（否认意志软弱/akrasia）。</li></ol>"
          }},
          { type: "callout", variant: "exam", content: {
            hu: "<strong>Euthüphrón-dilemma (Platón: Euthüphrón 10a):</strong> „Azért szeretik-e az istenek a jámborságot, mert az jámbor, vagy azért jámbor, mert szeretik?” — Ez a mai napig az isteni parancs-etika (Divine Command Theory) legerősebb cáfolata!",
            en: "<strong>Euthyphro Dilemma (10a):</strong> 'Is the pious loved by the gods because it is pious, or is it pious because it is loved by the gods?' — Still the decisive dilemma against Divine Command Theory in ethics!",
            zh: "<strong>尤西弗罗困境：</strong>“某事之所以虔诚是因为神喜爱它，还是神喜爱它是因为它本身虔诚？”——至今仍是反驳神命论伦理学的最强论证！"
          }}
        ]
      }
    ]
  },
  {
    id: "ch2", num: "02", part: "part1", tagColor: "indigo",
    sourceBadge: { hu: "Kr. e. 427–322 • Az Athéni Akadémia & Lükeion", en: "427–322 BCE • Academy & Lyceum", zh: "公元前427–322年 • 阿卡德米与吕克昂" },
    shortTitle: { hu: "Platón & Arisztotelész", en: "Plato & Aristotle", zh: "柏拉图与亚里士多德" },
    title: { hu: "2. Platón & Arisztotelész: A Nyugati Filozófia Két Pillére", en: "2. Plato & Aristotle: Twin Pillars of Western Philosophy", zh: "2. 柏拉图与亚里士多德：西方哲学的双峰" },
    lead: { hu: "Whitehead híres mondása szerint az egész európai filozófia lábjegyzetek sorozata Platónhoz — míg Arisztotelész megteremtette a logika, a metafizika, a biológia és az erényetika rendszeres szótárát.", en: "Whitehead called European philosophy a series of footnotes to Plato—while Aristotle forged the systematic vocabulary of logic, metaphysics, ethics, politics, and aesthetics.", zh: "怀特海称西方哲学皆为柏拉图的注脚；而亚里士多德则奠定了逻辑学、形而上学、美德伦理与政治学的系统学科框架。" },
    sections: [
      {
        id: "ch2-s1", num: "2.1",
        title: { hu: "Platón Ideatana, a Három Hasonlat & a Tripartit Lélek", en: "Plato's Theory of Forms, Three Allegories & Tripartite Soul", zh: "柏拉图理念论、三大比喻与灵魂三分" },
        blocks: [
          { type: "html", content: {
            hu: "<p><strong>Platón (Kr. e. 427–347)</strong> megoldja a Hérakleitosz–Parmenidész konfliktust: két ontológiai szintet különít el. Az érzéki tárgyak világa folyton változik (csak <em>doxa</em> = vélekedés lehetséges róla), míg a transzcendens <strong>Ideák (Formák) világa</strong> örök, változatlan és tökéletes (igazi tudás = <em>episztémé</em>). Az egyedi szép dolgok a Szépség Ideájában való részesedés (<em>methexisz</em>) révén szépek.</p><p>Az <em>Állam</em> (Politeia) VI–VII. könyvében három összefüggő kép világítja meg ezt a rendszert: (1) a <strong>Nap-hasonlat</strong> (a Jó Ideája ad létet és érthetőséget minden más Ideának); (2) az <strong>Osztott vonal</strong> (négy megismerési fok); (3) a <strong>Barlang-hasonlat</strong> (a filozófus felemelkedése az árnyékoktól a napfényig, majd kötelessége visszatérni a poliszba).</p>",
            en: "<p><strong>Plato (427–347 BCE)</strong> resolves Heraclitus vs. Parmenides via two realms: the changing sensible world yields only opinion (<em>doxa</em>), while eternal, mind-independent <strong>Forms (Eide)</strong> ground genuine knowledge (<em>episteme</em>). Particulars have properties by participating (<em>methexis</em>) in Forms.</p><p>In <em>Republic</em> Books VI–VII, three linked images map reality: the <strong>Sun</strong> (Form of the Good illuminates truth and being), the <strong>Divided Line</strong> (four cognitive stages), and the <strong>Cave</strong> (education as turning the soul from shadows to reality, followed by the philosopher's duty to return).</p>",
            zh: "<p><strong>柏拉图（前427–前347）</strong>通过划分两个世界调和赫拉克利特与巴门尼德：流变的可感世界仅产生意见（doxa），永恒不变的<strong>理念世界</strong>才提供真知识（episteme）。具体事物通过“分有”理念获得性质。</p><p>《理想国》第六、七卷的三大比喻环环相扣：<strong>太阳喻</strong>（善的理念赋予存在与可知性）、<strong>线段喻</strong>（四级认识阶梯）、<strong>洞穴喻</strong>（哲学教育即灵魂转向，以及哲学王重返城邦的政治义务）。</p>"
          }},
          { type: "simulator", simId: "caveDialecticLab" }
        ]
      },
      {
        id: "ch2-s2", num: "2.2",
        title: { hu: "Arisztotelész Metafizikája, Logikája & Nikomakhoszi Etikája", en: "Aristotle's Metaphysics, Logic & Nicomachean Ethics", zh: "亚里士多德的形而上学、逻辑与尼各马可伦理学" },
        blocks: [
          { type: "html", content: {
            hu: "<p><strong>Arisztotelész (Kr. e. 384–322)</strong> 20 évig volt Platón tanítványa, majd elutasította a külön világban lebegő Ideákat („kedves Platón, de kedvesebb az igazság”). Nála a forma <em>immanens</em> — magában a konkrét egyedi létezőben (<strong>szubsztancia / ouszia</strong>) létezik az anyaggal egységben (<strong>hülémorfizmus</strong>).</p><ul><li><strong>Négy Ok:</strong> Anyagi (márvány), Formai (Dávid alakja), Hatóok (Michelangelo vésője), Célok / <em>telosz</em> (művészi-közösségi rendeltetés).</li><li><strong>Potenciál (dünamisz) & Aktus (energeia):</strong> A változás a lehetőség kibontakozása — a csúcson a tiszta aktus, a <em>Mozdulatlan Mozgató</em> áll, amely mint vágyott cél (szeretet tárgya) mozgatja a kozmoszt.</li><li><strong>Nikomakhoszi etika:</strong> Az ember célja az <em>eudaimonia</em> (virágzó, kiteljesedett élet). Az erkölcsi erény nem szabálytáblázat, hanem jellembeli szokás, a <em>meszotész</em> (arany középút két szélsőség között, pl. gyávaság — <strong>bátorság</strong> — vakmerőség), amelyet a <em>phronészisz</em> (gyakorlati bölcsesség) irányít.</li></ul>",
            en: "<p><strong>Aristotle (384–322 BCE)</strong> rejected transcendent Forms: forms exist <em>immanently</em> inside concrete individual <strong>substances (ousia)</strong> united with matter (<strong>hylomorphism</strong>).</p><ul><li><strong>Four Causes:</strong> Material (bronze), Formal (shape/blueprint), Efficient (sculptor), Final / <em>telos</em> (purpose).</li><li><strong>Potentiality & Actuality:</strong> Change is actualizing potential, grounded ultimately in pure actuality—the <em>Unmoved Mover</em>, moving the cosmos as an object of desire.</li><li><strong>Nicomachean Ethics:</strong> The highest human good is <em>eudaimonia</em> (flourishing). Moral virtue is a cultivated character mean between deficiency and excess (e.g., cowardice — <strong>courage</strong> — rashness), guided by <em>phronesis</em> (practical wisdom).</li></ul>",
            zh: "<p><strong>亚里士多德（前384–前322）</strong>拒绝高悬天外的分离理念（“吾爱吾师，吾更爱真理”），主张形式内在于具体个体实体之中，与质料不可分离（<strong>质料形式论</strong>）。</p><ul><li><strong>四因说：</strong>质料因、形式因、动力因与目的因（telos）。</li><li><strong>潜能与现实：</strong>变化是潜能向现实的转化，最高端为纯粹现实——作为终极目的吸引宇宙运转的<em>不动推动者</em>。</li><li><strong>尼各马可伦理学：</strong>最高善是<em>幸福（eudaimonia）</em>；道德德性是经由习惯养成的过度与不及之间的<em>中道</em>（如怯懦—勇敢—鲁莽），由实践智慧（phronesis）把握。</li></ul>"
          }},
          { type: "callout", variant: "warning", content: {
            hu: "<strong>Gyakori szigorlati hiba:</strong> Arisztotelész „arany középútja” NEM számtani középérték és NEM langyos középszerűség! A megfelelő időben, megfelelő emberrel szemben, megfelelő okból és módon megnyilvánuló kiválóság — és vannak tettek (pl. gyilkosság, lopás), amelyeknek nincs „középútjuk”.",
            en: "<strong>Exam Pitfall:</strong> Aristotle's Golden Mean is NOT arithmetic moderation or mediocrity! It is context-sensitive excellence—and Aristotle explicitly notes acts like murder or theft have no virtuous mean.",
            zh: "<strong>常见误区：</strong>亚里士多德的“中道”绝非算术平均或平庸折中，而是在恰当时机以恰当方式表现的卓越；且谋杀、盗窃等恶行本身不存在“中道”。"
          }}
        ]
      }
    ]
  },
  {
    id: "ch3", num: "03", part: "part1", tagColor: "teal",
    sourceBadge: { hu: "Hellenizmus + India & Kína • Világfilozófiai Kánon", en: "Hellenistic + South & East Asian Canon", zh: "希腊化 + 印度与中国经典" },
    shortTitle: { hu: "Hellenizmus & Keleti Kánon", en: "Hellenistic & Eastern Canon", zh: "希腊化与东方经典" },
    title: { hu: "3. Hellenista Iskolák & A Klasszikus Keleti Bölcselet", en: "3. Hellenistic Schools & Classical World Philosophy", zh: "3. 希腊化生活哲学与东方经典智慧" },
    lead: { hu: "Sztoicizmus, epikureizmus, pürrhóni szkepticizmus — valamint az Upanisadok, a buddhizmus (Nágárdzsuna), Konfuciusz és a daoizmus (Lao-ce, Csuang-ce) alaptézisei.", en: "Stoicism, Epicureanism, and Pyrrhonian Skepticism alongside the Upanishads, Buddhism (Nāgārjuna), Confucianism, and Daoism—completing a genuinely global philosophical literacy.", zh: "斯多葛、伊壁鸠鲁与皮浪怀疑论，结合奥义书、佛教（龙树）、儒家（孔孟）与道家（老庄），构建真正全球视野的哲学素养。" },
    sections: [
      {
        id: "ch3-s1", num: "3.1",
        title: { hu: "Hellenista Életfilozófiák: Sztoicizmus, Epikureizmus, Szkepticizmus", en: "Hellenistic Therapies of the Soul", zh: "希腊化心灵治疗哲学：斯多葛、伊壁鸠鲁与怀疑论" },
        blocks: [
          { type: "html", content: {
            hu: "<p>Nagy Sándor hódításai után a görög poliszok elvesztették függetlenségüket; a filozófia fókuszába a politikai államtervezés helyett az egyén lelki nyugalma (<strong>ataraxia</strong>) került:</p><ul><li><strong>Sztoicizmus (Kitioni Zénón, Seneca, Epiktétosz, Marcus Aurelius):</strong> Panteista determinizmus (a kozmoszt racionális Logosz hatja át). Egyetlen igazi jó az erény; minden más (vagyon, egészség, hírnév) <em>közömbös (adiaphora)</em>. Epiktétosz alapszabálya: csak ítéleteink és akaratunk áll hatalmunkban.</li><li><strong>Epikureizmus (Epikurosz, Lucretius):</strong> Démokritosz atomizmusára épülő mértékletes hedonizmus. A <em>Tetrapharmakos</em> (Négyes gyógyír): (1) Ne félj az istenektől; (2) Ne félj a haláltól (nincs többé érzékelés); (3) A jó könnyen elérhető; (4) A rossz könnyen elviselhető.</li><li><strong>Pürrhóni szkepticizmus (Pürrhón, Sextus Empiricus):</strong> Minden dogmatikus állítással szemben állítható egyenlő erejű ellenérv → ítéletfelfüggesztés (<em>epokhé</em>) → meglepő módon ebből következik a lelki béke (<em>ataraxia</em>). <strong>Agrippa öt trópusa</strong> (végtelen regresszus, körkörösség, dogmatikus feltevés) ma is alapvető ismeretelméleti probléma.</li></ul>",
            en: "<p>After Alexander's conquests dissolved the independent polis, philosophy turned into therapy for individual tranquility (<strong>ataraxia</strong>):</p><ul><li><strong>Stoicism (Zeno, Seneca, Epictetus, Marcus Aurelius):</strong> Cosmic rational Logos; virtue is the sole good; health/wealth are 'indifferents'; master the Dichotomy of Control.</li><li><strong>Epicureanism (Epicurus, Lucretius):</strong> Atomistic, frugal hedonism seeking absence of bodily pain (<em>aponia</em>) and mental anxiety (<em>ataraxia</em>) through friendship and the Fourfold Cure (<em>Tetrapharmakos</em>).</li><li><strong>Pyrrhonian Skepticism (Sextus Empiricus):</strong> Opposing equally strong arguments produces suspension of judgment (<em>epoché</em>) and unexpected tranquility; <strong>Agrippa's Trilemma</strong> challenges all foundational justification.</li></ul>",
            zh: "<p>亚历山大帝国解体城邦自治后，哲学转向安顿个体心灵的宁静（<strong>ataraxia</strong>）：</p><ul><li><strong>斯多葛派（芝诺、塞涅卡、爱比克泰德、奥勒留）：</strong>宇宙受理性逻各斯支配；唯有德性是善，外物皆为“无所谓之事”；践行控制二分法。</li><li><strong>伊壁鸠鲁派：</strong>原子论基础上的节制快乐主义，提出“四药方”消除对神灵与死亡的恐惧，崇尚友谊。</li><li><strong>皮浪怀疑论（塞克斯都·恩披里柯）：</strong>等力论证引向悬置判断（epoché）进而获得宁静；阿格里帕三难困境至今挑战知识辩护。</li></ul>"
          }}
        ]
      },
      {
        id: "ch3-s2", num: "3.2",
        title: { hu: "Keleti Klasszikus Kánon: India (Vedanta & Buddhizmus) és Kína (Konfuciusz & Daoizmus)", en: "Classical South & East Asian Philosophy", zh: "东方经典：印度（吠檀多与佛教）与中国（儒家与道家）" },
        blocks: [
          { type: "html", content: {
            hu: "<p>Egy valóban művelt filozófiai látókörhöz elengedhetetlen a két legnagyobb nem-nyugati klasszikus hagyomány ismerete:</p><ul><li><strong>Upanisadok & Bhagavad Gítá (India):</strong> Monista metafizika — a mély belső én (<em>Átman</em>) azonos a végső kozmikus valósággal (<em>Brahman</em>: „Tat Tvam Asi” — Az vagy Te). A <em>Gítá</em> a <em>karma-jógát</em> tanítja: tedd kötelességedet (<em>dharma</em>) a gyümölcsökhöz való önző ragaszkodás nélkül.</li><li><strong>Buddhizmus & Nágárdzsuna:</strong> A <em>Négy Nemes Igazság</em> (szenvedés/dukkha → oka a sóvárgás → megszüntethető → Nemes Nyolcrétű Ösvény). Radikális szakítás az Upanisadokkal: nincs maradandó lélek (<strong>anātman</strong>). <em>Nágárdzsuna</em> (Kr. u. 2. sz.) a <em>Mūlamadhyamakakārikā</em>-ban bizonyítja, hogy minden függően keletkezik, ezért minden jelenség <em>üres (śūnyatā)</em> az önálló lényegtől.</li><li><strong>Konfucianizmus (Konfuciusz, Menciusz, Hszün-ce):</strong> Az ember erkölcsi tökéletesedése kapcsolati szerepeken és szertartásokon (<em>li</em>) keresztül valósul meg az emberség (<em>ren</em>) felé. Menciusz szerint az ember alapvetően jó (a kútba eső gyermek példája), Hszün-ce szerint természete önző, ezért szorul rituális nevelésre.</li><li><strong>Daoizmus (Lao-ce, Csuang-ce):</strong> „Az út (<em>Dao</em>), amely kimondható, nem az örök Út.” A merev társadalmi szabályok helyett a természettel összhangban lévő spontán cselekvést (<em>wu-wei</em>) hirdeti. Csuang-ce <em>Pillangó-álma</em> és perspektivizmusa a szkepticizmus és relativitás remekműve.</li></ul>",
            en: "<p>Comprehensive philosophical literacy requires mastering the great South and East Asian canons:</p><ul><li><strong>Upanishads & Bhagavad Gita:</strong> Non-dual unity of Self (<em>Atman</em>) and ultimate reality (<em>Brahman</em>); the Gita's <em>karma-yoga</em> (acting from duty without attachment to fruits).</li><li><strong>Buddhism & Nāgārjuna:</strong> Four Noble Truths, radical denial of an eternal self (<strong>anatman</strong>), dependent origination (<em>pratītyasamutpāda</em>), and Nāgārjuna's Middle Way of emptiness (<em>śūnyatā</em>).</li><li><strong>Confucianism (Confucius, Mencius, Xunzi):</strong> Relational virtue ethics via <em>ren</em> (humaneness) and <em>li</em> (ritual); Mencius's child-at-the-well argument for innate moral sprouts vs. Xunzi's corrective cultivation.</li><li><strong>Daoism (Laozi, Zhuangzi):</strong> The ineffable <em>Dao</em>, effortless alignment (<em>wu-wei</em>), and Zhuangzi's Butterfly Dream & radical perspectivism.</li></ul>",
            zh: "<p>完整的哲学素养离不开印度与中国两大古典传统：</p><ul><li><strong>奥义书与薄伽梵歌：</strong>梵我一如（Atman=Brahman）；《薄伽梵歌》以业瑜伽倡导履行责任而不执着果报。</li><li><strong>佛教与龙树：</strong>四圣谛、彻底否定永恒实体的“无我”（anātman）、缘起论，以及龙树《中论》以缘起论证“空性”（śūnyatā）。</li><li><strong>儒家（孔、孟、荀）：</strong>借礼（li）修仁（ren）的关系性美德伦理；孟子“孺子入井”论性善四端 vs 荀子化性起伪。</li><li><strong>道家（老、庄）：</strong>“道可道，非常道”，崇尚顺应自然的无为（wu-wei），以及庄周梦蝶的深刻怀疑与视角主义。</li></ul>"
          }},
          { type: "simulator", simId: "easternCompassLab" }
        ]
      }
    ]
  }
);
