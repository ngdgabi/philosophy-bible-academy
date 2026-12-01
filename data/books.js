window.PHIL = window.PHIL || { chapters: [], simulators: {}, books: [], theses: [], conceptAtlas: [], quizzes: [], parts: [] };

window.PHIL.books = [
  // ANCIENT (1-11)
  {
    id: "b1", era: "Antiquity", year: "c. 500–450 BCE", field: "Metaphysics", chapter: "ch1",
    author: "Heraclitus & Parmenides (Presocratics)",
    origTitle: "Fragments (Diels–Kranz DK 22 & DK 28)",
    title: { hu: "Preszókratikus töredékek (Hérakleitosz & Parmenidész)", en: "Presocratic Fragments (Heraclitus & Parmenides)", zh: "前苏格拉底残篇（赫拉克利特与巴门尼德）" },
    thesis: { hu: "A mítosztól a logoszig: az állandó változás (panta rhei) és az örök, oszthatatlan Létező szembenállása megalapozza az egész nyugati metafizikát.", en: "From mythos to logos: the clash between universal flux and unchanging Being launches Western metaphysics.", zh: "从神话走向逻各斯：“万物皆流”与“存在唯一不变”的对立奠定了西方形而上学的起点。" },
    examTip: { hu: "Mutasd be, hogyan próbálja Platón és Arisztotelész később feloldani a Hérakleitosz–Parmenidész ellentétet!", en: "Show how Plato and Aristotle later synthesize the Heraclitus–Parmenides tension.", zh: "阐述柏拉图与亚里士多德后来如何综合赫拉克利特与巴门尼德的对立。" }
  },
  {
    id: "b2", era: "Antiquity", year: "c. 399 BCE", field: "Ethics / Method", chapter: "ch1",
    author: "Plato (Socrates)",
    origTitle: "Apologia Sokratous / Meno",
    title: { hu: "Szókratész védőbeszéde & Menón", en: "Apology & Meno", zh: "《申辩篇》与《美诺篇》" },
    thesis: { hu: "„A meg nem vizsgált élet nem érdemes az életre.” Az elenkhosz módszere, a tudatlanság bölcsessége és a tanulás mint visszaemlékezés (anamnészisz).", en: "'The unexamined life is not worth living.' Socratic elenchus, epistemic humility, and learning as recollection (anamnesis).", zh: "“未经审视的生活不值得过。”苏格拉底诘问法、无知之智与回忆说（anamnesis）。" },
    examTip: { hu: "A Menón-paradoxon (hogyan kereshetsz olyat, amiről nem tudod, mi az?) kötelező ismeretelméleti példa.", en: "Meno's Paradox (how can you inquire into what you do not know?) is a classic exam question.", zh: "美诺悖论（如何探求未知之物）是认识论高频考点。" }
  },
  {
    id: "b3", era: "Antiquity", year: "c. 375 BCE", field: "Metaphysics / Political", chapter: "ch2",
    author: "Plato",
    origTitle: "Politeia",
    title: { hu: "Állam (Politeia)", en: "The Republic", zh: "《理想国》" },
    thesis: { hu: "Az igazságosság a lélek és az állam három részének összhangja; a Nap-, Osztott vonal- és Barlang-hasonlat az Ideatan és a filozófuskirályok programja.", en: "Justice as harmony of the tripartite soul and polis; Sun, Divided Line, and Cave allegories anchor the Theory of Forms.", zh: "正义是灵魂与城邦三部分的和谐；太阳、线段与洞穴比喻构筑理念论与哲学王蓝图。" },
    examTip: { hu: "VI–VII. könyv kötelező szigorlati törzsanyag: kösd össze az ontológiai szinteket a megismerési fokokkal!", en: "Books VI–VII are core exam material: map ontological levels directly to cognitive stages.", zh: "第六、七卷为必考核心：须将存在层级与认识层级一一对应。" }
  },
  {
    id: "b4", era: "Antiquity", year: "c. 369 BCE", field: "Epistemology", chapter: "ch2",
    author: "Plato",
    origTitle: "Phaedo & Theaetetus",
    title: { hu: "Phaidón & Theaitétosz", en: "Phaedo & Theaetetus", zh: "《斐多篇》与《泰阿泰德篇》" },
    thesis: { hu: "A Phaidón a lélek halhatatlanságát és az Ideákat vizsgálja; a Theaitétosz megfogalmazza a nyugati ismeretelmélet klasszikus kérdését: a tudás = igazolt igaz vélekedés?", en: "Phaedo argues for Forms and immortality; Theaetetus pioneers the 'knowledge = justified true belief' debate.", zh: "《斐多篇》探讨灵魂与理念；《泰阿泰德篇》首倡“知识=得到辩护的真信念”之问。" },
    examTip: { hu: "Kapcsold össze közvetlenül az 1963-as Gettier-problémával!", en: "Link Theaetetus directly to Edmund Gettier's 1963 counterexamples.", zh: "将其直接关联到1963年的盖梯尔问题。" }
  },
  {
    id: "b5", era: "Antiquity", year: "c. 340 BCE", field: "Metaphysics", chapter: "ch2",
    author: "Aristotle",
    origTitle: "Metaphysica (Alpha, Gamma, Zeta, Lambda)",
    title: { hu: "Metafizika", en: "Metaphysics", zh: "《形而上学》" },
    thesis: { hu: "A létező mint létező tudománya: hülémorfizmus (anyag + forma), potenciál és aktus, Négy Ok, ellentmondásmentesség elve és a Mozdulatlan Mozgató.", en: "Being qua being: hylomorphism (matter + form), potentiality/actuality, Four Causes, non-contradiction, and the Unmoved Mover.", zh: "研究“作为存在的存在”：质料形式论、潜能与现实、四因说、矛盾律与不动推动者。" },
    examTip: { hu: "Tudd pontosan megkülönböztetni Arisztotelész immanens formáját Platón transzcendens Ideájától!", en: "Contrast Aristotle's immanent forms sharply against Plato's transcendent Forms.", zh: "务必清晰区分亚里士多德的内在形式与柏拉图的超越理念。" }
  },
  {
    id: "b6", era: "Antiquity", year: "c. 340 BCE", field: "Ethics", chapter: "ch2",
    author: "Aristotle",
    origTitle: "Ethica Nicomachea",
    title: { hu: "Nikomakhoszi etika", en: "Nicomachean Ethics", zh: "《尼各马可伦理学》" },
    thesis: { hu: "Az ember legfőbb célja az eudaimonia (kiteljesedő boldogság); az erény szokás által kialakított jellemvonás (arany középút) és gyakorlati bölcsesség (phronészisz).", en: "Human flourishing (eudaimonia) through habitual character virtue (the Golden Mean) guided by practical wisdom (phronesis).", zh: "以幸福（eudaimonia）为终极目的，通过实践智慧（phronesis）养成合乎中道的德性品格。" },
    examTip: { hu: "A 20. századi erényetikai reneszánsz (Anscombe, MacIntyre, Foot) alapja.", en: "Foundation of the 20th-century virtue ethics revival (Anscombe, MacIntyre, Foot).", zh: "20世纪美德伦理学复兴（安斯康姆、麦金太尔）的基石。" }
  },
  {
    id: "b7", era: "Antiquity", year: "c. 340 BCE", field: "Logic / Political", chapter: "ch2",
    author: "Aristotle",
    origTitle: "Organon & Politica",
    title: { hu: "Organon (Kategóriák, Analitika) & Politika", en: "Organon & Politics", zh: "《工具论》与《政治学》" },
    thesis: { hu: "A formális szillogisztikus logika megteremtése (10 kategória, dedukció) és az ember mint „zoon politikon” (polisz-alkotó lény) államtanának rendszere.", en: "Birth of formal syllogistic logic (10 categories) and political naturalism ('man is a political animal').", zh: "创立形式三段论逻辑与十范畴体系，并提出“人是天生的政治动物”。" },
    examTip: { hu: "Tudd a Barbara–Celarent–Darii–Ferio szillogizmus-alakzatokat és a jó/elkorcsosult államformák táblázatát.", en: "Know basic syllogistic validity and Aristotle's sixfold classification of constitutions.", zh: "掌握三段论有效性规则与亚里士多德六种政体分类表。" }
  },
  {
    id: "b8", era: "Antiquity", year: "c. 300 BCE", field: "Ethics / Physics", chapter: "ch3",
    author: "Epicurus",
    origTitle: "Letter to Menoeceus & Principal Doctrines",
    title: { hu: "Levél Menoikeuszhoz & Alapelvek", en: "Letter to Menoeceus & Principal Doctrines", zh: "《致美诺扣斯的信》" },
    thesis: { hu: "Atomista hedonizmus: a legfőbb jó a fájdalommentesség (aponia) és a lelki nyugalom (ataraxia); a haláltól való félelem értelmetlen („amikor mi vagyunk, ő nincs”).", en: "Atomistic hedonism: pleasure as absence of pain (aponia) and anxiety (ataraxia); symmetry argument against fearing death.", zh: "原子论快乐主义：至善是无痛苦与心灵宁静；“我们在时死不在，死在时我们不在”。" },
    examTip: { hu: "Válaszd szét a köznapi „falánk epikureizmus” tévhitét Epikurosz valójában mértékletes, barátság-központú filozófiájától.", en: "Refute the caricature of Epicureanism as indulgence—Epicurus championed frugal tranquility and friendship.", zh: "反驳将伊壁鸠鲁曲解为纵欲的俗见，强调其节制与友谊伦理。" }
  },
  {
    id: "b9", era: "Antiquity", year: "c. 125–180 CE", field: "Ethics", chapter: "ch3",
    author: "Epictetus & Marcus Aurelius",
    origTitle: "Enchiridion / Ta eis heauton",
    title: { hu: "Kézikönyvecske & Elmélkedések", en: "Enchiridion & Meditations", zh: "《手册》与《沉思录》" },
    thesis: { hu: "A sztoikus erény egyetlen valódi jó: a kontroll dikotómiája, a kozmopolitizmus (világpolgárság) és a Természettel/Logosszal való összhang.", en: "Virtue is the sole good: dichotomy of control, cosmopolitanism, and living in harmony with cosmic Logos.", zh: "德性是唯一的善：控制二分法、世界公民主义与顺应宇宙逻各斯。" },
    examTip: { hu: "Mutass rá a sztoicizmus hatására Spinozára, Kantra és a modern kognitív viselkedésterápiára (CBT).", en: "Note Stoicism's legacy in Spinoza, Kantian duty, and modern cognitive behavioral therapy.", zh: "指出斯多葛主义对斯宾诺莎、康德及现代认知行为疗法（CBT）的影响。" }
  },
  {
    id: "b10", era: "Antiquity", year: "c. 200 CE", field: "Epistemology", chapter: "ch3",
    author: "Sextus Empiricus",
    origTitle: "Pyrrhoneiai Hypotyposeis",
    title: { hu: "A pürrhóni szkepticizmus vázlatai", en: "Outlines of Pyrrhonism", zh: "《皮浪主义纲要》" },
    thesis: { hu: "Az ítéletfelfüggesztés (epokhé) módszere az egyenlő erejű ellenérvek (isostenia) és Agrippa öt trópusa (végtelen regresszus, körkörösség, önkényes feltevés) révén.", en: "Equipollence of arguments leads to suspension of judgment (epoché) and tranquility; Agrippa's Trilemma.", zh: "通过等力论证与阿格里帕三难困境（无限倒退、循环论证、独断预设）达成悬置判断与心灵宁静。" },
    examTip: { hu: "Agrippa (Münchhausen) trilemmája ma is az ismeretelméleti fundacionalizmus vs. koherentizmus vita motorja.", en: "Agrippa's Trilemma still drives modern foundationalism vs. coherentism debates.", zh: "阿格里帕三难困境至今仍是基础主义与融贯论之争的引擎。" }
  },
  // WORLD / EASTERN (11-15)
  {
    id: "b11", era: "World / Eastern", year: "c. 800–200 BCE", field: "Metaphysics / Ethics", chapter: "ch3",
    author: "Vedic Sages (Vyāsa)",
    origTitle: "Upaniṣads & Bhagavad Gītā",
    title: { hu: "Upanisadok & Bhagavad Gítá", en: "Principal Upanishads & Bhagavad Gita", zh: "《奥义书》与《薄伽梵歌》" },
    thesis: { hu: "Az egyéni én (Átman) és a végső valóság (Brahman) azonossága („Tat Tvam Asi”); a Gítá önzetlen kötelesség-etikája (karma-jóga: cselekedj a gyümölcsökhöz való ragaszkodás nélkül).", en: "Non-dual unity of Self (Atman) and ultimate reality (Brahman); the Gita's detached duty (karma-yoga / dharma).", zh: "梵我一如（Atman=Brahman）；《薄伽梵歌》提出不执着结果的无私义务伦理（业瑜伽）。" },
    examTip: { hu: "Hasonlítsd össze a Gítá kötelesség-etikáját Kant kategorikus imperatívuszával és Schopenhauer Upanisad-recepciójával!", en: "Compare the Gita's disinterested duty with Kant's ethics and Schopenhauer's philosophy.", zh: "可将《薄伽梵歌》的无私义务与康德伦理学及叔本华哲学对比。" }
  },
  {
    id: "b12", era: "World / Eastern", year: "c. 475 BCE", field: "Ethics / Political", chapter: "ch3",
    author: "Confucius (Kongzi) & Mencius",
    origTitle: "Lunyu (論語) & Mengzi (孟子)",
    title: { hu: "Beszélgetések és mondások (Lun-jü) & Menciusz", en: "The Analects & Mencius", zh: "《论语》与《孟子》" },
    thesis: { hu: "Kapcsolati erényetika: emberség (ren), rituális harmónia (li), nemes ember (junzi); Menciusz a négy erkölcsi csírával bizonyítja az emberi természet alapvető jóságát.", en: "Relational virtue ethics grounded in humaneness (ren), ritual (li), and self-cultivation; Mencius's four moral sprouts.", zh: "关系性美德伦理：仁、礼、君子修身；孟子以“四端”论证人性本善。" },
    examTip: { hu: "Kiváló összehasonlítási pont Arisztotelész erényetikájával (karakterformálás + közösségi szerepek).", en: "Rich comparative link to Aristotelian virtue ethics and contemporary communitarianism.", zh: "与亚里士多德美德伦理学及当代社群主义形成极佳对照。" }
  },
  {
    id: "b13", era: "World / Eastern", year: "c. 400–300 BCE", field: "Metaphysics / Epistemology", chapter: "ch3",
    author: "Laozi & Zhuangzi",
    origTitle: "Daodejing (道德經) & Zhuangzi (莊子)",
    title: { hu: "Út és Erény könyve (Dao De Jing) & Csuang-ce", en: "Daodejing & Zhuangzi", zh: "《道德经》与《庄子》" },
    thesis: { hu: "A kimondhatatlan Dao, a spontán, erőlködésmentes cselekvés (wu-wei), és Csuang-ce perspektivizmusa (Pillangó-álom: álmodom, hogy pillangó vagyok, vagy fordítva?).", en: "The ineffable Dao, effortless action (wu-wei), and Zhuangzi's radical perspectivism (Butterfly Dream skepticism).", zh: "不可言说之道、无为而治，以及庄子的视角主义与“庄周梦蝶”怀疑论。" },
    examTip: { hu: "A Pillangó-álom közvetlen párhuzama Descartes I. Elmélkedésének álom-érvével!", en: "Pair Zhuangzi's Butterfly Dream directly with Descartes's Dream Argument.", zh: "将“庄周梦蝶”与笛卡尔第一沉思的梦境论证并置分析。" }
  },
  {
    id: "b14", era: "World / Eastern", year: "c. 150–250 CE", field: "Metaphysics / Logic", chapter: "ch3",
    author: "Nāgārjuna (Early Buddhism)",
    origTitle: "Mūlamadhyamakakārikā & Dhammapada",
    title: { hu: "A Középút alapversei & Dhammapada", en: "Fundamental Verses of the Middle Way", zh: "《中论》与《法句经》" },
    thesis: { hu: "A Négy Nemes Igazság, az én-nélküliség (anātman) és Nágárdzsuna dialektikus bizonyítása: minden jelenség függő keletkezésű és üres (śūnyatā), a kettős igazság tanával.", en: "Four Noble Truths, non-self (anatman), and Nāgārjuna's tetralemma proving emptiness (śūnyatā) as dependent origination.", zh: "四圣谛、无我与龙树的四句否定：一切法因缘和合而空，确立二谛中道。" },
    examTip: { hu: "Hasonlítsd össze az anātman (én-nélküliség) tant Hume „köteg-én” (bundle theory) és Parfit én-elméletével!", en: "Connect Buddhist non-self (anatman) with Hume's bundle theory and Derek Parfit's reductionism.", zh: "将佛教“无我”与休谟“束缚自我论”及帕菲特人格同一性理论贯通。" }
  },
  // MEDIEVAL & ISLAMIC (15-20)
  {
    id: "b15", era: "Medieval", year: "397–426 CE", field: "Metaphysics / Theology", chapter: "ch4",
    author: "Augustine of Hippo",
    origTitle: "Confessiones & De Civitate Dei",
    title: { hu: "Vallomások & Isten városáról", en: "Confessions & The City of God", zh: "《忏悔录》与《上帝之城》" },
    thesis: { hu: "A belső idő-fenomenológia (XI. könyv), a rossz mint a jó hiánya (privatio boni), a szabad akarat és a „Si fallor, sum” (ha tévedek, vagyok).", en: "Phenomenology of time (Book XI), evil as privation of good (privatio boni), free will, and 'Si fallor, sum'.", zh: "内在时间现象学（第11卷）、恶乃善之匮乏、自由意志与“如果我受骗，我必存在”。" },
    examTip: { hu: "Ágoston idő-elemzését Husserl és Heidegger, „Si fallor, sum” érvét Descartes idézi tovább.", en: "Augustine's time analysis shapes Husserl/Heidegger; 'Si fallor, sum' anticipates Descartes.", zh: "奥古斯丁的时间分析启发胡塞尔与海德格尔，其反怀疑论证先于笛卡尔。" }
  },
  {
    id: "b16", era: "Medieval", year: "c. 1027", field: "Metaphysics / Mind", chapter: "ch4",
    author: "Avicenna (Ibn Sīnā)",
    origTitle: "Kitāb al-Shifāʾ (Ilāhiyyāt)",
    title: { hu: "A gyógyulás könyve — Metafizika", en: "The Metaphysics of the Healing", zh: "《治疗论·形而上学》" },
    thesis: { hu: "A lényeg (esszencia) és létezés (egzisztencia) szétválasztása, a Szükségszerű Létező bizonyítása és a „Repülő Ember” érv a lélek önismeretéről.", en: "Essence–existence distinction, proof of the Necessary Existent, and the 'Floating Man' argument for immaterial self-awareness.", zh: "严格区分本质与存在，论证“必然存在者”，并提出著名的“悬空人”思想实验。" },
    examTip: { hu: "Aquinói Szent Tamás teljes létezés-metafizikája Avicenna lényeg–létezés különbségére épül.", en: "Aquinas's entire ontology of esse vs. essentia builds directly on Avicenna.", zh: "阿奎那的存在形而上学直接建基于阿维森纳的本质/存在区分。" }
  },
  {
    id: "b17", era: "Medieval", year: "1078", field: "Metaphysics / Logic", chapter: "ch4",
    author: "Anselm of Canterbury",
    origTitle: "Proslogion",
    title: { hu: "Proslogion (Ontológiai istenérv)", en: "Proslogion (Ontological Argument)", zh: "《宣讲》（本体论证明）" },
    thesis: { hu: "„Fides quaerens intellectum”: Isten az, aminél nagyobb nem gondolható el — ha csak az elmében létezne, elgondolható lenne nála nagyobb (a valóságban is létező).", en: "A priori proof from the concept of 'that than which nothing greater can be conceived'—debated by Gaunilo, Aquinas, and Kant.", zh: "“信仰寻求理解”：从“无法想象比之更伟大者”先验推演上帝必然存在于现实中。" },
    examTip: { hu: "Tudd Gaunilo „Tökéletes Sziget” ellenérvét és Kant kritikáját („a létezés nem reális predikátum”)!", en: "Always pair Anselm with Gaunilo's Lost Island and Kant's 'existence is not a real predicate'.", zh: "务必同时掌握高尼罗“最完美岛屿”反驳与康德“存在不是真实谓词”的批判。" }
  },
  {
    id: "b18", era: "Medieval", year: "c. 1095 / 1180", field: "Epistemology / Reason", chapter: "ch4",
    author: "Al-Ghazālī & Averroës (Ibn Rushd)",
    origTitle: "Tahāfut al-Falāsifa vs. Tahāfut al-Tahāfut & Faṣl al-Maqāl",
    title: { hu: "A filozófusok összeomlása vs. Döntő értekezés", en: "Incoherence of the Philosophers vs. Decisive Treatise", zh: "《哲学家的矛盾》与《决定性论断》" },
    thesis: { hu: "Al-Ghazálí okkazionalista okságkritikája (Hume előképe!) vs. Averroës válasza a filozófiai demonstráció és a kinyilatkoztatás harmóniájáról.", en: "Al-Ghazali's skeptical critique of necessary causation (anticipating Hume) vs. Averroes's defense of Aristotelian reason.", zh: "安萨里对必然因果律的质疑（先于休谟）与伊本·鲁世德对亚里士多德理性的辩护。" },
    examTip: { hu: "Averroës Arisztotelész-kommentárjai („A Kommentátor”) indították el a 13. századi európai skolasztikát.", en: "Averroes's commentaries sparked the 13th-century Aristotelian revolution in Europe.", zh: "阿威罗伊的亚里士多德评注引发了13世纪欧洲经院哲学复兴。" }
  },
  {
    id: "b19", era: "Medieval", year: "1265–1274", field: "Metaphysics / Ethics", chapter: "ch4",
    author: "Thomas Aquinas",
    origTitle: "Summa Theologiae",
    title: { hu: "Summa Theologiae (Öt Út & Természetjog)", en: "Summa Theologiae", zh: "《神学大全》" },
    thesis: { hu: "Arisztotelész és a keresztény teológia nagy szintézise: az Öt Út (a posteriori istenérvek), a természetjogi etika és a kettős hatás elve.", en: "Grand synthesis of Aristotle and Christianity: the Five Ways, Natural Law ethics, and the Doctrine of Double Effect.", zh: "亚里士多德哲学与基督教神学的宏大综合：五路证明、自然法伦理与双重效应原则。" },
    examTip: { hu: "A Kettős Hatás Elve a mai orvosetikában és a Villamos-problémában is kulcsfontosságú!", en: "Aquinas's Doctrine of Double Effect remains central in modern Trolley and bioethics debates.", zh: "阿奎那的双重效应原则至今仍是电车难题与生命伦理的核心。" }
  },
  {
    id: "b20", era: "Medieval", year: "c. 1323", field: "Logic / Metaphysics", chapter: "ch4",
    author: "William of Ockham",
    origTitle: "Summa Logicae",
    title: { hu: "Summa Logicae (Nominalizmus & Ockham borotvája)", en: "Summa Logicae", zh: "《逻辑大全》" },
    thesis: { hu: "Radikális nominalizmus az univerzálévitában és a takarékosság módszertani elve (Ockham borotvája): ne szaporítsuk a létezőket szükségtelenül.", en: "Radical nominalism rejecting extra-mental universals and methodological parsimony (Ockham's Razor).", zh: "共相之争中的彻底唯名论，以及简约方法论原则（奥卡姆剃刀）。" },
    examTip: { hu: "A skolasztika felbomlása és a modern empirikus természettudomány felé vezető híd.", en: "Marks the bridge from late scholasticism toward modern empiricism and scientific method.", zh: "标志晚期经院哲学向近代经验科学过渡的关键桥梁。" }
  },
  // EARLY MODERN (21-31)
  {
    id: "b21", era: "Early Modern", year: "1532", field: "Political", chapter: "ch6",
    author: "Niccolò Machiavelli",
    origTitle: "Il Principe",
    title: { hu: "A fejedelem", en: "The Prince", zh: "《君主论》" },
    thesis: { hu: "A politikai realizmus születése: a politika elválasztása a keresztény magánerkölcstől; virtù (cselekvő erő) vs. fortuna (szerencse).", en: "Birth of political realism separating statecraft from private morality: virtù vs. fortuna.", zh: "近代政治现实主义的诞生：政治与私人道德分离，探讨能力（virtù）与命运（fortuna）。" },
    examTip: { hu: "Hasonlítsd össze Platón ideális filozófuskirályával és Hobbes szuverénjével!", en: "Contrast Machiavelli's political realism with Plato's philosopher-king and Hobbes.", zh: "对比柏拉图的哲学王与霍布斯的主权者理论。" }
  },
  {
    id: "b22", era: "Early Modern", year: "1641", field: "Epistemology / Mind", chapter: "ch5",
    author: "René Descartes",
    origTitle: "Meditationes de Prima Philosophia",
    title: { hu: "Elmélkedések az első filozófiáról", en: "Meditations on First Philosophy", zh: "《第一哲学沉思集》" },
    thesis: { hu: "Az újkori filozófia nyitánya: radikális kétely (Gonosz Démon), Cogito ergo sum, világos és elkülönített ideák, szubsztancia-dualizmus (res cogitans vs. res extensa).", en: "Dawn of modern philosophy: hyperbolic doubt (Evil Demon), Cogito, clear and distinct ideas, and mind–body dualism.", zh: "近代哲学开端：普遍怀疑（恶魔假说）、我思故我在、清楚明白的观念与心身二元论。" },
    examTip: { hu: "Tudd a „karteziánus kör” (Arnauld ellenvetése) és Erzsébet hercegnő test–lélek interakciós kritikáját!", en: "Know the Cartesian Circle (Arnauld) and Princess Elisabeth's mind–body interaction objection.", zh: "必背“笛卡尔循环”及伊丽莎白公主对心身交互的批判。" }
  },
  {
    id: "b23", era: "Early Modern", year: "1651", field: "Political", chapter: "ch6",
    author: "Thomas Hobbes",
    origTitle: "Leviathan",
    title: { hu: "Leviatán", en: "Leviathan", zh: "《利维坦》" },
    thesis: { hu: "A természeti állapot „mindenki háborúja mindenki ellen” („magányos, szegény, nyomorúságos, állatias és rövid”), amelyből a racionális önérdek abszolút szuverénhez (társadalmi szerződéshez) vezet.", en: "State of nature as 'war of all against all' motivates a social contract authorizing an absolute sovereign for peace.", zh: "自然状态是“一切人反对一切人的战争”，理性自利促使人们订立契约建立绝对主权者。" },
    examTip: { hu: "Játékelméleti kapcsolat: a természeti állapot klasszikus Fogolydilemma!", en: "Game-theoretic insight: Hobbes's state of nature is a classic Prisoner's Dilemma.", zh: "博弈论视角：霍布斯的自然状态本质上是囚徒困境。" }
  },
  {
    id: "b24", era: "Early Modern", year: "1677", field: "Metaphysics / Ethics", chapter: "ch5",
    author: "Baruch Spinoza",
    origTitle: "Ethica, ordine geometrico demonstrata",
    title: { hu: "Etika (Geometriai rendben bizonyítva)", en: "Ethics", zh: "《伦理学》" },
    thesis: { hu: "Szubsztancia-monizmus (Deus sive Natura), szigorú determinizmus, conatus (önfenntartási törekvés) és a szabadság mint az érzelmek okainak racionális megértése.", en: "Substance monism (God or Nature), strict determinism, conatus, and freedom via adequate rational understanding of passions.", zh: "实体一元论（神即自然）、严格决定论、自我保存倾向（conatus）以及以理性理解情感达致自由。" },
    examTip: { hu: "Az egyetlen nagy újkori racionalista, aki elutasítja a test–lélek dualizmust és a teleológiát.", en: "The boldest early modern rejection of dualism, anthropomorphism, and final causes.", zh: "近代唯理论中最彻底拒绝二元论与目的论的体系。" }
  },
  {
    id: "b25", era: "Early Modern", year: "1714", field: "Metaphysics / Logic", chapter: "ch5",
    author: "Gottfried Wilhelm Leibniz",
    origTitle: "Monadologie & Discours de métaphysique",
    title: { hu: "Monadológia & Értekezés a metafizikáról", en: "Monadology & Discourse on Metaphysics", zh: "《单子论》与《形而上学谈》" },
    thesis: { hu: "„Ablaktalan” egyszerű szubsztanciák (monádok), előre elrendezett harmónia, észigazságok vs. tényigazságok, az elégséges alap elve és a „lehetséges világok legjobbika”.", en: "Windowless monads in pre-established harmony, truths of reason vs. fact, Principle of Sufficient Reason, best of all possible worlds.", zh: "无窗户的单子、预定和谐、推理真理与事实真理、充足理由律及“一切可能世界中最好的世界”。" },
    examTip: { hu: "Azonosíthatatlanok azonossága (Leibniz-törvény) és a lehetséges világok ma a modális logika (Kripke) alapjai!", en: "Leibniz's Law and possible worlds directly shaped modern modal logic (Kripke).", zh: "莱布尼茨同一律与可能世界理论直接奠定了现代模态逻辑。" }
  },
  {
    id: "b26", era: "Early Modern", year: "1689", field: "Epistemology / Political", chapter: "ch6",
    author: "John Locke",
    origTitle: "An Essay Concerning Human Understanding & Two Treatises",
    title: { hu: "Értekezés az emberi értelemről & Két értekezés a polgári kormányzatról", en: "Essay Concerning Human Understanding & Two Treatises", zh: "《人类理解论》与《政府论》" },
    thesis: { hu: "A veleszületett ideák cáfolata (tabula rasa), elsődleges/másodlagos minőségek, emlékezetalapú személyes azonosság; a politikában elidegeníthetetlen élet, szabadság és tulajdon.", en: "Critique of innate ideas (tabula rasa), primary/secondary qualities, memory-based personal identity; natural rights and consent of the governed.", zh: "批判天赋观念（白板说）、第一/第二性质、记忆同一性；政治上确立生命、自由、财产自然权利与宪政。" },
    examTip: { hu: "Locke egyszerre a brit empirizmus ÉS a modern liberális alkotmányosság atyja.", en: "Locke is simultaneously the anchor of British empiricism AND constitutional liberalism.", zh: "洛克既是英国经验论之父，也是现代自由宪政主义奠基人。" }
  },
  {
    id: "b27", era: "Early Modern", year: "1713", field: "Metaphysics / Epistemology", chapter: "ch6",
    author: "George Berkeley",
    origTitle: "Three Dialogues between Hylas and Philonous",
    title: { hu: "Három párbeszéd Hülasz és Philonusz között", en: "Three Dialogues between Hylas and Philonous", zh: "《海拉斯与菲洛诺斯的三篇对话》" },
    thesis: { hu: "Immaterializmus („Esse est percipi”): Locke elsődleges minőségei is tudatfüggőek, az észlelet nélküli anyag ellentmondásos — csak elmék és ideák léteznek.", en: "Immaterialism ('to be is to be perceived'): primary qualities are also mind-dependent; only minds and ideas exist.", zh: "非物质论（存在即被感知）：论证第一性质同样依赖心智，世界仅由心灵与观念构成。" },
    examTip: { hu: "Lásd be, hogyan vezet Locke empirizmusának következetes végiggondolása Berkeleyhez, majd Hume-hoz!", en: "Trace the logical progression Locke → Berkeley → Hume across empiricism.", zh: "梳理洛克→贝克莱→休谟的经验论内在逻辑演进。" }
  },
  {
    id: "b28", era: "Early Modern", year: "1739 / 1748", field: "Epistemology / Ethics", chapter: "ch6",
    author: "David Hume",
    origTitle: "A Treatise of Human Nature & Enquiry Concerning Human Understanding",
    title: { hu: "Értekezés az emberi természetről & Tanulmány az emberi értelemről", en: "Treatise of Human Nature & First Enquiry", zh: "《人性论》与《人类理解研究》" },
    thesis: { hu: "Hume villája (ideák viszonyai vs. ténykérdések), az okság és az indukció szkeptikus kritikája, a „köteg-én” (bundle self), és a „van”–„kell” szakadék.", en: "Hume's Fork, skepticism about causation and induction, bundle theory of self, and the Is–Ought gap.", zh: "休谟之叉、因果律与归纳怀疑论、自我束理论以及“是”与“应当”的鸿沟。" },
    examTip: { hu: "Hume a szigorlat egyik legfontosabb tengelypontja: ő ébresztette fel Kantot, és rá épül a 20. századi logikai pozitivizmus is.", en: "Hume is a pivot of the entire exam: he woke Kant and inspired 20th-century empiricism.", zh: "休谟是哲学史枢纽：他惊醒了康德，并深刻塑造了20世纪分析哲学。" }
  },
  {
    id: "b29", era: "Early Modern", year: "1762", field: "Political", chapter: "ch6",
    author: "Jean-Jacques Rousseau",
    origTitle: "Du contrat social",
    title: { hu: "A társadalmi szerződésről", en: "The Social Contract", zh: "《社会契约论》" },
    thesis: { hu: "„Az ember szabadnak születik, mégis mindenütt láncokat visel.” Valódi szabadság az önmagunknak adott törvénynek való engedelmesség az általános akarat (volonté générale) révén.", en: "Freedom is obedience to self-prescribed law through the General Will (volonté générale), distinct from the mere 'will of all'.", zh: "“人生而自由，却无往不在枷锁之中。”自由是通过“公意”服从自己为自己立的法。" },
    examTip: { hu: "Rousseau „autonómia mint öntörvényűség” eszméje közvetlenül Kant etikájának alapja!", en: "Rousseau's idea of freedom as self-legislation directly inspired Kantian moral autonomy.", zh: "卢梭“自律即自由”的思想直接孕育了康德的道德自律理论。" }
  },
  {
    id: "b30", era: "Early Modern", year: "1781 / 1787", field: "Epistemology / Metaphysics", chapter: "ch7",
    author: "Immanuel Kant",
    origTitle: "Kritik der reinen Vernunft",
    title: { hu: "A tiszta ész kritikája", en: "Critique of Pure Reason", zh: "《纯粹理性批判》" },
    thesis: { hu: "Kopernikuszi fordulat: a tárgyak igazodnak megismerésünkhöz. Szintetikus a priori tudás a tér-idő szemlélet és a 12 kategória révén; a metafizika határai (jelenség vs. magánvaló).", en: "Copernican Revolution: objects conform to our cognition. Synthetic a priori knowledge via Space, Time, and 12 Categories; limits of pure reason.", zh: "哥白尼革命：对象须符合人的认识形式。借时空直观与十二范畴证成先天综合判断，并划定现象与物自体的界限。" },
    examTip: { hu: "A nyugati filozófiatörténet vízválasztója: tudd, hogyan szintetizálja a racionalizmust és az empirizmust!", en: "The watershed of Western philosophy: explain how Kant synthesizes rationalism and empiricism.", zh: "西方哲学分水岭：必须阐明康德如何综合唯理论与经验论。" }
  },
  {
    id: "b31", era: "Early Modern", year: "1785 / 1790", field: "Ethics / Aesthetics", chapter: "ch7",
    author: "Immanuel Kant",
    origTitle: "Grundlegung zur Metaphysik der Sitten & Kritik der Urteilskraft",
    title: { hu: "Az erkölcsök metafizikájának alapvetése & Az ítélőerő kritikája", en: "Groundwork of the Metaphysics of Morals & Critique of Judgment", zh: "《道德形而上学奠基》与《判断力批判》" },
    thesis: { hu: "Csak a jó akarat korlátlanul jó; a Kategorikus Imperatívusz (univerzalizálhatóság, emberiség-formula, célok birodalma); az ítélőerő kritikájában az érdekmentes tetszés és a fenséges.", en: "Only the good will is unconditionally good; Categorical Imperative formulations; disinterested aesthetic judgment and the sublime.", zh: "唯有善良意志无条件为善；定言令式三大公式；第三批判中的无利害审美与崇高论。" },
    examTip: { hu: "Tudd alkalmazni a Kategorikus Imperatívusz tesztjét a hamis ígéretre és a kötelességből vs. kötelességszerűen cselekvés különbségét.", en: "Master the false-promise universalizability test and acting from duty vs. merely in accord with duty.", zh: "熟练演练虚假承诺的可普遍化检验，以及“出于义务”与“合乎义务”的区别。" }
  },
  // 19TH CENTURY (32-38)
  {
    id: "b32", era: "19th Century", year: "1807", field: "Metaphysics / History", chapter: "ch8",
    author: "G. W. F. Hegel",
    origTitle: "Phänomenologie des Geistes",
    title: { hu: "A szellem fenomenológiája", en: "Phenomenology of Spirit", zh: "《精神现象学》" },
    thesis: { hu: "A tudat történeti-dialektikus útja az érzéki bizonyosságtól az abszolút tudásig; az öntudat elismerésért folytatott harca (Úr–Szolga dialektika) és az Aufhebung.", en: "Dialectical journey of consciousness from sense-certainty to Absolute Knowing; struggle for recognition (Master–Slave dialectic).", zh: "意识从感性确定性到绝对知识的辩证历程；主奴辩证法与承认的斗争。" },
    examTip: { hu: "Kerüld a leegyszerűsítő „tézis–antitézis–szintézis” klisét — használd az immanens belső ellentmondás és Aufhebung fogalmát!", en: "Avoid reducing Hegel to a rigid 'thesis–antithesis–synthesis' cliché; emphasize immanent contradiction and Aufhebung.", zh: "避免机械套用“正反合”标签，应重点阐明内在否定与扬弃（Aufhebung）。" }
  },
  {
    id: "b33", era: "19th Century", year: "1818", field: "Metaphysics / Aesthetics", chapter: "ch9",
    author: "Arthur Schopenhauer",
    origTitle: "Die Welt als Wille und Vorstellung",
    title: { hu: "A világ mint akarat és képzet", en: "The World as Will and Representation", zh: "《作为意志和表象的世界》" },
    thesis: { hu: "Kant magánvalóját vak, telhetetlen kozmikus Akaratként azonosítja, amelyből szenvedés fakad; megváltást ideiglenesen a művészet (zene), tartósan a részvét és az akarat tagadása ad.", en: "Identifies Kant's thing-in-itself as blind cosmic Will causing suffering; temporary release via art/music and ethics of compassion.", zh: "将康德物自体揭示为盲目贪婪的宇宙意志；艺术（尤其是音乐）与同情伦理带来解脱。" },
    examTip: { hu: "Schopenhauer közvetlen híd Kant, az Upanisadok/buddhizmus, Nietzsche és a korai Wittgenstein között.", en: "Crucial bridge connecting Kant, Indian philosophy, Nietzsche, and early Wittgenstein.", zh: "连接康德、印度哲学、尼采与早期维特根斯坦的关键桥梁。" }
  },
  {
    id: "b34", era: "19th Century", year: "1843", field: "Existentialism / Religion", chapter: "ch9",
    author: "Søren Kierkegaard",
    origTitle: "Frygt og Bæven & Enten–Eller",
    title: { hu: "Félelem és reszketés & Vagy–vagy", en: "Fear and Trembling & Either/Or", zh: "《恐惧与颤栗》与《非此即彼》" },
    thesis: { hu: "Hegel rendszerével szemben az egyes egzisztáló egyén („az igazság a szubjektivitás”); esztétikai, etikai és vallási stádium, Ábrahám hit-ugrása.", en: "Revolt against Hegelian abstraction in favor of the concrete existing individual: aesthetic, ethical, and religious stages; leap of faith.", zh: "反叛黑格尔抽象体系，高扬个体生存（“真理即主体性”）、人生三阶段与信仰之跃。" },
    examTip: { hu: "Az egzisztencializmus előfutára — kösd össze Heidegger szorongás-fogalmával (Angst) és Sartre választás-fogalmával.", en: "Father of existentialism—link his concept of angst/anxiety to Heidegger and Sartre.", zh: "存在主义先驱，将其“焦虑”概念与海德格尔、萨特相连。" }
  },
  {
    id: "b35", era: "19th Century", year: "1844 / 1846 / 1867", field: "Political / History", chapter: "ch8",
    author: "Karl Marx (& Friedrich Engels)",
    origTitle: "Ökonomisch-philosophische Manuskripte, Die deutsche Ideologie, Das Kapital",
    title: { hu: "1844-es kéziratok, A német ideológia & A tőke", en: "1844 Manuscripts, German Ideology & Capital", zh: "《1844年手稿》、《德意志意识形态》与《资本论》" },
    thesis: { hu: "Hegel dialektikájának „talpára állítása”: történelmi materializmus (alap–felépítmény), négyféle elidegenedés, árufetisizmus, értéktöbblet és osztályharc.", en: "Inverting Hegel: historical materialism (base/superstructure), fourfold alienation, commodity fetishism, and ideology critique.", zh: "把黑格尔辩证法“倒立过来”：历史唯物主义、异化劳动、商品拜物教与意识形态批判。" },
    examTip: { hu: "XI. Feuerbach-tézis: „A filozófusok eddig csak értelmezték a világot; a feladat az, hogy megváltoztassuk.”", en: "11th Thesis on Feuerbach marks philosophy's turn toward social praxis and critical theory.", zh: "《关于费尔巴哈的提纲》第11条标志哲学向社会实践与批判理论的转向。" }
  },
  {
    id: "b36", era: "19th Century", year: "1859 / 1861", field: "Ethics / Political", chapter: "ch9",
    author: "John Stuart Mill",
    origTitle: "On Liberty & Utilitarianism",
    title: { hu: "A szabadságról & Haszonelvűség", en: "On Liberty & Utilitarianism", zh: "《论自由》与《功利主义》" },
    thesis: { hu: "Minőségi utilitarizmus („inkább elégedetlen Szókratész, mint elégedett bolond”), a Kár-elv (Harm Principle), a szólásszabadság védelme és a „többség zsarnoksága” elleni küzdelem.", en: "Qualitative utilitarianism (higher vs. lower pleasures), the Harm Principle, defense of free speech against tyranny of the majority.", zh: "质的功利主义（宁做痛苦的苏格拉底）、伤害原则与反对“多数人的暴政”。" },
    examTip: { hu: "Különítsd el Bentham mennyiségi kalkulusától és vesd össze Kant deontológiájával!", en: "Distinguish Mill from Bentham's quantitative calculus and contrast both with Kant.", zh: "区分密尔与边沁的量的计算，并与康德义务论对比。" }
  },
  {
    id: "b37", era: "19th Century", year: "1886–1887", field: "Ethics / Culture", chapter: "ch9",
    author: "Friedrich Nietzsche",
    origTitle: "Zur Genealogie der Moral & Jenseits von Gut und Böse",
    title: { hu: "A morál genealógiájáról & Túl jón és rosszon", en: "On the Genealogy of Morality & Beyond Good and Evil", zh: "《道德的谱系》与《善恶的彼岸》" },
    thesis: { hu: "Az erkölcs történeti-pszichológiai leleplezése (úr- vs. rabszolgamorál, ressentiment, bűntudat, aszketikus eszmény), perspektivizmus és az értékek átértékelése.", en: "Historical-psychological genealogy of morals (master vs. slave morality, ressentiment, ascetic ideal) and perspectivism.", zh: "揭示道德的历史与心理谱系（主人/奴隶道德、怨恨、禁欲理想）、视角主义与重估一切价值。" },
    examTip: { hu: "Foucault teljes genealógiai módszere közvetlenül Nietzsche Morál genealógiájából ered.", en: "Foucault's entire genealogical method grows directly from Nietzsche's Genealogy.", zh: "福柯的谱系学方法直接继承自尼采《道德的谱系》。" }
  },
  {
    id: "b38", era: "19th Century", year: "1883–1885", field: "Existentialism / Ethics", chapter: "ch9",
    author: "Friedrich Nietzsche",
    origTitle: "Also sprach Zarathustra & Die fröhliche Wissenschaft",
    title: { hu: "Így szólott Zarathustra & A vidám tudomány", en: "Thus Spoke Zarathustra & The Gay Science", zh: "《查拉图斯特拉如是说》与《快乐的科学》" },
    thesis: { hu: "„Isten halott”, a nihilizmus meghaladása az Örök Visszatérés egzisztenciális próbájával (amor fati), a hatalom akarása és az emberfeletti ember (Übermensch) mint önmeghaladás.", en: "'God is dead', overcoming nihilism via the existential test of Eternal Recurrence, amor fati, and self-overcoming.", zh: "“上帝死了”、以永恒轮回思想实验克服虚无主义、热爱命运与自我超越。" },
    examTip: { hu: "Cáfold a náci félremagyarázást: Nietzsche élesen antinacionalista volt, az Übermensch alkotó önmeghaladás, nem biológiai fajelmélet.", en: "Clarify that Nietzsche despised nationalism/antisemitism; Übermensch signifies creative self-overcoming.", zh: "澄清纳粹曲解：尼采强烈反对民族主义与反犹主义，超人是创造性的自我超越。" }
  },
  // 20TH CENTURY ANALYTIC & SCIENCE (39-46)
  {
    id: "b39", era: "20th Century", year: "1892 / 1905", field: "Language / Logic", chapter: "ch10",
    author: "Gottlob Frege & Bertrand Russell",
    origTitle: "Über Sinn und Bedeutung & On Denoting",
    title: { hu: "Értelem és jelölet & A denotálásról", en: "On Sense and Reference & On Denoting", zh: "《论涵义与指称》与《论指称》" },
    thesis: { hu: "A modern predikátumlogika és analitikus nyelvfilozófia születése: Frege Sinn/Bedeutung megkülönböztetése és Russell határozott leírás-elmélete („Franciaország jelenlegi királya kopasz”).", en: "Birth of modern predicate logic and analytic philosophy: sense vs. reference and Russell's theory of definite descriptions.", zh: "现代谓词逻辑与分析哲学诞生：弗雷格涵义/指称二分与罗素摹状词理论。" },
    examTip: { hu: "Tudd leírni Russell elemzését a „Franciaország jelenlegi királya kopasz” mondatról (létezés + egyértelműség + predikáció)!", en: "Be ready to write out Russell's existential analysis of 'The present King of France is bald'.", zh: "熟记罗素对“当今法国国王是秃头”的存在量词分解。" }
  },
  {
    id: "b40", era: "20th Century", year: "1921", field: "Language / Logic", chapter: "ch10",
    author: "Ludwig Wittgenstein",
    origTitle: "Tractatus Logico-Philosophicus",
    title: { hu: "Logikai-filozófiai értekezés (Tractatus)", en: "Tractatus Logico-Philosophicus", zh: "《逻辑哲学论》" },
    thesis: { hu: "A világ tények összessége; a mondat a valóság logikai képe; a filozófiai problémák nyelvi zavarok; „Amiről nem lehet beszélni, arról hallgatni kell.”", en: "The world is the totality of facts; propositions picture reality; ethics and value lie outside sayable factual propositions.", zh: "世界是事实的总和；命题是现实的逻辑图像；“对于不可说之物，必须保持沉默。”" },
    examTip: { hu: "Különítsd el a „mondható” (tények) és a „megmutatkozó” (logikai forma, etika, misztikum) birodalmát!", en: "Distinguish what can be 'said' (contingent facts) from what can only be 'shown' (logic, ethics).", zh: "准确区分“可说之物”（事实）与“只能显示之物”（逻辑形式、伦理、神秘）。" }
  },
  {
    id: "b41", era: "20th Century", year: "1953", field: "Language / Mind", chapter: "ch10",
    author: "Ludwig Wittgenstein",
    origTitle: "Philosophische Untersuchungen",
    title: { hu: "Filozófiai vizsgálódások", en: "Philosophical Investigations", zh: "《哲学研究》" },
    thesis: { hu: "A késői Wittgenstein önrevíziója: „a jelentés a használat”, nyelvjátékok, családi hasonlóság, szabálykövetési paradoxon és a magánnyelv-érv (bogár a dobozban).", en: "Late Wittgenstein's pivot: meaning as use, language-games, family resemblance, rule-following, and the Private Language Argument.", zh: "晚期转向：意义即使用、语言游戏、家族相似、遵守规则悖论与私人语言论证。" },
    examTip: { hu: "Az analitikus szigorlat legkedveltebb párosa: korai vs. késői Wittgenstein összehasonlítása.", en: "Comparing early vs. late Wittgenstein is one of the most frequent exam essay prompts.", zh: "比较前后期维特根斯坦是最常考的分析哲学大题。" }
  },
  {
    id: "b42", era: "20th Century", year: "1951 / 1960", field: "Epistemology / Language", chapter: "ch10",
    author: "W. V. O. Quine",
    origTitle: "Two Dogmas of Empiricism & Word and Object",
    title: { hu: "Az empirizmus két dogmája & Szó és tárgy", en: "Two Dogmas of Empiricism & Word and Object", zh: "《经验论的两个教条》与《词与对象》" },
    thesis: { hu: "A logikai pozitivizmus megdöntése: nincs éles analitikus–szintetikus határ, a tudás egységes „hiedelemháló” (holizmus), és a fordítás határozatlansága („Gavagai”).", en: "Refutes logical positivism: rejects analytic/synthetic split, introduces confirmation holism ('web of belief') and indeterminacy of translation.", zh: "击溃逻辑实证主义：消解分析/综合二分，提出信念之网整体论与翻译不确定性（Gavagai）。" },
    examTip: { hu: "Kapcsold össze Kant analitikus–szintetikus rendszerével és a naturalizált episztemológiával.", en: "Connect Quine back to Kant's analytic/synthetic taxonomy and Duhem–Quine holism.", zh: "将其与康德的分析/综合划分以及迪昂-蒯因整体论相连。" }
  },
  {
    id: "b43", era: "20th Century", year: "1980", field: "Language / Metaphysics", chapter: "ch10",
    author: "Saul Kripke",
    origTitle: "Naming and Necessity",
    title: { hu: "Megnevezés és szükségszerűség", en: "Naming and Necessity", zh: "《命名与必然性》" },
    thesis: { hu: "A tulajdonnevek nem leírások rövidítései, hanem oksági láncon át rögzített „merev kijelölők”; az a priori (episztemikus) és a szükségszerű (metafizikai) kettéválasztása (víz = H₂O).", en: "Causal theory of reference, rigid designators, and separating epistemology (a priori) from metaphysics (necessity): necessary a posteriori truths.", zh: "因果指称论、严格指示词，将认识论（先验）与形而上学（必然）分开，提出后验必然真理。" },
    examTip: { hu: "Kripke rehabilitiálta az analitikus metafizikát és az esszencializmust a 20. század végén!", en: "Kripke revitalized analytic metaphysics and essentialism after decades of positivist skepticism.", zh: "克里普克在20世纪后期复兴了分析形而上学与本质主义。" }
  },
  {
    id: "b44", era: "20th Century", year: "1934 / 1963", field: "Philosophy of Science", chapter: "ch11",
    author: "Karl Popper",
    origTitle: "Logik der Forschung (The Logic of Scientific Discovery)",
    title: { hu: "A tudományos kutatás logikája", en: "The Logic of Scientific Discovery", zh: "《科学发现的逻辑》" },
    thesis: { hu: "A falszifikacionizmus (cáfolhatóság) mint demarkációs kritérium Hume indukció-problémájának megoldására; kritikai racionalizmus és „Nyitott társadalom”.", en: "Falsifiability as the criterion of demarcation solving Hume's induction problem via conjectures and refutations.", zh: "以可证伪性作为划界标准回应休谟归纳问题，提出猜想与反驳的批判理性主义。" },
    examTip: { hu: "Tudd Popper kritikáját a freudizmussal és a vulgarizált marxizmussal szemben, valamint a Duhem–Quine ellenvetést Popperrel szemben!", en: "Know both Popper's demarcation cases and the Duhem–Quine objection to naïve falsificationism.", zh: "既要掌握波普尔的划界案例，也要掌握迪昂-蒯因对朴素证伪主义的反驳。" }
  },
  {
    id: "b45", era: "20th Century", year: "1962 / 1978", field: "Philosophy of Science", chapter: "ch11",
    author: "Thomas Kuhn & Imre Lakatos",
    origTitle: "The Structure of Scientific Revolutions & Methodology of Scientific Research Programmes",
    title: { hu: "A tudományos forradalmak szerkezete & Kutatási programok", en: "Structure of Scientific Revolutions & Research Programmes", zh: "《科学革命的结构》与《科学研究纲领方法论》" },
    thesis: { hu: "Kuhn: normál tudomány, paradigmák, anomáliák, forradalmi paradigmaváltás és összemérhetetlenség. Lakatos: kemény mag + védőöv, progresszív vs. degenerálódó programok.", en: "Kuhn's paradigms, anomalies, and incommensurable revolutions; Lakatos's hard core + protective belt synthesis.", zh: "库恩提出常规科学、反常与不可通约的范式革命；拉卡托斯以硬核+保护带调和波普尔与库恩。" },
    examTip: { hu: "A tudományfilozófia kötelező hármasa: Popper → Kuhn → Lakatos (+ Feyerabend).", en: "Always structure Philosophy of Science around the arc Popper → Kuhn → Lakatos (+ Feyerabend).", zh: "科学哲学大题黄金主线：波普尔 → 库恩 → 拉卡托斯（+费耶阿本德）。" }
  },
  {
    id: "b46", era: "20th Century", year: "1963", field: "Epistemology", chapter: "ch11",
    author: "Edmund Gettier",
    origTitle: "Is Justified True Belief Knowledge? (Analysis, 3 pages)",
    title: { hu: "Igazolt igaz hit-e a tudás?", en: "Is Justified True Belief Knowledge?", zh: "《得到辩护的真信念是知识吗？》" },
    thesis: { hu: "A filozófiatörténet leghíresebb 3 oldalas cikke: bizonyítja, hogy az igazolt igaz hit (JTB) nem elégséges a tudáshoz az episztemikus szerencse miatt.", en: "The most famous 3-page paper in modern philosophy: JTB is insufficient for knowledge due to epistemic luck.", zh: "现代哲学史上最著名的三页论文：证明因认知运气，JTB不足以构成知识。" },
    examTip: { hu: "Tudd felidézni a fő poszt-Gettier megoldásokat: reliabilizmus (Goldman), biztonság (Williamson/Sosa), erény-episztemológia.", en: "Know post-Gettier responses: reliabilism, no-false-lemmas, safety/sensitivity, and virtue epistemology.", zh: "熟记后盖梯尔方案：可靠主义、安全条件与德性认识论。" }
  },
  // 20TH CENTURY CONTINENTAL & CRITICAL (47-51)
  {
    id: "b47", era: "20th Century", year: "1913 / 1936", field: "Phenomenology", chapter: "ch12",
    author: "Edmund Husserl",
    origTitle: "Ideen I & Die Krisis der europäischen Wissenschaften",
    title: { hu: "Eszmék I. & Az európai tudományok válsága", en: "Ideas I & Crisis of European Sciences", zh: "《观念》第一卷与《欧洲科学的危机》" },
    thesis: { hu: "„Vissza magukhoz a dolgokhoz!” A fenomenológia megalapítása: intencionalitás, epoché (zárójelbe tétel), eidétikus redukció és az életvilág (Lebenswelt).", en: "'Back to the things themselves!' Intentionality, phenomenological reduction (epoché), and the pre-scientific Lifeworld (Lebenswelt).", zh: "“回到事物本身！”确立现象学方法：意向性、悬置（epoché）与生活世界（Lebenswelt）。" },
    examTip: { hu: "Husserl nélkül nem érthető sem Heidegger, sem Sartre, sem Merleau-Ponty, sem Levinas.", en: "Husserl is the indispensable starting point for all 20th-century continental philosophy.", zh: "胡塞尔是理解整个20世纪欧陆现象学与存在主义的起点。" }
  },
  {
    id: "b48", era: "20th Century", year: "1927", field: "Ontology / Existentialism", chapter: "ch12",
    author: "Martin Heidegger",
    origTitle: "Sein und Zeit",
    title: { hu: "Lét és idő", en: "Being and Time", zh: "《存在与时间》" },
    thesis: { hu: "A létkérdés (Seinsfrage) újranyitása a Dasein egzisztenciális analitikáján keresztül: világban-benne-lét, kéznélvalóság (Zuhandenheit), gond (Sorge), halálhoz-viszonyuló-lét és időbeliség.", en: "Reopening the Question of Being via Dasein: Being-in-the-world, ready-to-hand tools, Care (Sorge), Being-towards-death, and temporality.", zh: "借此在（Dasein）的生存论分析重启存在问题：在世存有、上手状态、操心、向死而在与时间性。" },
    examTip: { hu: "Magyarázd meg a kalapács-példával a „kéznélvalóság” (Zuhandenheit) és „előttünkvalóság” (Vorhandenheit) különbségét!", en: "Use the broken hammer example to illustrate ready-to-hand vs. present-at-hand!", zh: "善用“坏掉的锤子”阐释上手状态与在手状态的区别。" }
  },
  {
    id: "b49", era: "20th Century", year: "1943 / 1949", field: "Existentialism", chapter: "ch12",
    author: "Jean-Paul Sartre & Simone de Beauvoir",
    origTitle: "L'Être et le Néant & Le Deuxième Sexe",
    title: { hu: "A lét és a semmi & A második nem", en: "Being and Nothingness & The Second Sex", zh: "《存在与虚无》与《第二性》" },
    thesis: { hu: "Sartre: magábanvaló vs. magáértvaló lét, „a létezés megelőzi a lényeget”, rosszhiszeműség (pincér-példa). Beauvoir: a nő mint társadalmilag konstruált Másik.", en: "Sartre: being-in-itself vs. for-itself, radical freedom, bad faith. Beauvoir: situated freedom and woman constructed as the Other.", zh: "萨特：自在与自为、存在先于本质、自欺；波伏瓦：处境中的自由与女性作为被建构的他者。" },
    examTip: { hu: "Kontraszt: Sartre radikális szabadsága vs. Beauvoir és Merleau-Ponty „szituált/testi” szabadsága.", en: "Contrast Sartre's absolute freedom with Beauvoir's situated freedom and Merleau-Ponty's embodiment.", zh: "对比萨特的绝对自由与波伏瓦的处境自由及梅洛-庞蒂的具身性。" }
  },
  {
    id: "b50", era: "20th Century", year: "1951 / 1958 / 1981", field: "Political / Critical Theory", chapter: "ch13",
    author: "Hannah Arendt & Jürgen Habermas",
    origTitle: "The Human Condition & Theorie des kommunikativen Handelns",
    title: { hu: "Vita activa & A kommunikatív cselekvés elmélete", en: "The Human Condition & Theory of Communicative Action", zh: "《人的境况》与《交往行动理论》" },
    thesis: { hu: "Arendt: a totalitarizmus anatómiája, a gonosz banalitása, munka/gyártás/cselekvés triásza. Habermas: a nyilvánosság szerkezete, kommunikatív racionalitás és diszkurzusetika.", en: "Arendt: labor/work/action triad, plurality, banality of evil. Habermas: public sphere, communicative action, discourse ethics.", zh: "阿伦特：极权主义起源、平庸之恶与劳动/制作/行动；哈贝马斯：公共领域与商谈伦理。" },
    examTip: { hu: "Mindketten a modern demokrácia és a nyilvános tér védelmezői a technokrata elidegenedéssel szemben.", en: "Both defend democratic public space against technocratic instrumentalization.", zh: "二者皆致力于对抗工具理性膨胀、守护民主公共领域。" }
  },
  {
    id: "b51", era: "20th Century", year: "1967 / 1975", field: "Post-Structuralism", chapter: "ch13",
    author: "Michel Foucault & Jacques Derrida",
    origTitle: "Surveiller et punir & De la grammatologie",
    title: { hu: "Felügyelet és büntetés & Grammatológia", en: "Discipline and Punish & Of Grammatology", zh: "《规训与惩罚》与《论文字学》" },
    thesis: { hu: "Foucault: tudás-archeológia, hatalom-genealógia, Panoptikon és biopolitika. Derrida: a logocentrizmus dekonstrukciója, a jelenlét metafizikájának kritikája és différance.", en: "Foucault's disciplinary power/knowledge & biopolitics; Derrida's deconstruction of logocentrism and différance.", zh: "福柯剖析规训权力/知识与生命政治；德里达解构逻各斯中心主义并提出延异。" },
    examTip: { hu: "Tudd összevetni a Foucault–Habermas vitát (minden ész hatalom-e, vagy van emancipatórikus nyilvános ész?).", en: "Highlight the Foucault–Habermas debate: is all reason power-laden, or can discourse be emancipatory?", zh: "重点把握福柯与哈贝马斯之争：理性究竟全是权力效应，还是蕴含解放潜能？" }
  },
  // SYSTEMATIC CONTEMPORARY (52-56)
  {
    id: "b52", era: "Contemporary", year: "1971", field: "Political / Ethics", chapter: "ch15",
    author: "John Rawls",
    origTitle: "A Theory of Justice",
    title: { hu: "Az igazságosság elmélete", en: "A Theory of Justice", zh: "《正义论》" },
    thesis: { hu: "A politikai filozófia újjászületése: „igazságosság mint méltányosság”, Eredeti Helyzet, Tudatlanság Fátyla, Egyenlő Szabadság Elve és Különbségi Elv.", en: "Revived political philosophy: Justice as Fairness, Original Position, Veil of Ignorance, Equal Liberty and Difference Principle.", zh: "复兴政治哲学：作为公平的正义、原初状态、无知之幕、平等自由原则与差别原则。" },
    examTip: { hu: "Rawls az utilitarizmus legnagyobb modern kihívója: „az utilitarizmus nem veszi komolyan a személyek közötti különbséget”.", en: "Rawls's core anti-utilitarian critique: utilitarianism ignores the separateness of persons.", zh: "罗尔斯反功利主义核心名言：功利主义没有认真对待人与人之间的区分。" }
  },
  {
    id: "b53", era: "Contemporary", year: "1974", field: "Political", chapter: "ch15",
    author: "Robert Nozick",
    origTitle: "Anarchy, State, and Utopia",
    title: { hu: "Anarchia, állam és utópia", en: "Anarchy, State, and Utopia", zh: "《无政府、国家与乌托邦》" },
    thesis: { hu: "Libertárius válasz Rawlsra: az egyéneknek sérthetetlen jogaik vannak, csak a minimális („éjjeliőr”) állam legitim; jogosultság-elmélet, Wilt Chamberlain-érv és Élménygép.", en: "Libertarian reply to Rawls: inviolable individual rights, minimal night-watchman state, Wilt Chamberlain & Experience Machine.", zh: "对罗尔斯的自由至上主义回应：最小国家、持有正义、张伯伦论证与体验机思想实验。" },
    examTip: { hu: "Nozick Élménygép (Experience Machine) gondolatkísérlete a hedonizmus legerősebb kortárs cáfolata is!", en: "Nozick's Experience Machine is also the sharpest modern refutation of pure hedonism.", zh: "诺齐克的“体验机”同时也是反驳纯粹享乐主义的最强现代论证。" }
  },
  {
    id: "b54", era: "Contemporary", year: "1981 / 1984", field: "Ethics / Personal Identity", chapter: "ch14",
    author: "Alasdair MacIntyre & Derek Parfit",
    origTitle: "After Virtue & Reasons and Persons",
    title: { hu: "Az erény nyomában & Okok és személyek", en: "After Virtue & Reasons and Persons", zh: "《追寻美德》与《理与人》" },
    thesis: { hu: "MacIntyre: a felvilágosodás etikai projektjének válsága és visszatérés Arisztotelészhez. Parfit: teletranszportáció, redukcionista személyes azonosság és a „Visszataszító Következtetés”.", en: "MacIntyre revives Aristotelian virtue ethics; Parfit reshapes personal identity (teletransportation) and population ethics (Repugnant Conclusion).", zh: "麦金太尔复兴亚里士多德美德伦理；帕菲特以远程传送革新同一性理论与人口伦理学。" },
    examTip: { hu: "Parfit: a túlélésnél nem a numerikus azonosság, hanem a pszichológiai kapcsolódás (Relation R) számít.", en: "Parfit's radical claim: 'Identity is not what matters in survival—psychological connectedness (Relation R) is.'", zh: "帕菲特的核心论断：在生存中重要的不是严格同一性，而是心理联结关系（Relation R）。" }
  },
  {
    id: "b55", era: "Contemporary", year: "1974 / 1980", field: "Philosophy of Mind / AI", chapter: "ch16",
    author: "Thomas Nagel & John Searle",
    origTitle: "What Is It Like to Be a Bat? & Minds, Brains, and Programs",
    title: { hu: "Milyen denevérnek lenni? & Kínai Szoba", en: "What Is It Like to Be a Bat? & The Chinese Room", zh: "《成为一只蝙蝠是什么感觉？》与《中文屋》" },
    thesis: { hu: "Nagel: a szubjektív elsőszemélyű élmény nem redukálható objektív fizikára. Searle: a szintaktikus programfuttatás (Turing-teszt) nem hoz létre valódi szemantikai megértést.", en: "Nagel: subjective first-person consciousness resists objective reduction. Searle: syntax alone never produces semantic understanding.", zh: "内格尔：主观第一人称体验无法还原为客观物理描述；塞尔：仅靠句法运算无法产生语义理解。" },
    examTip: { hu: "Kiemelten aktuális a nagy nyelvi modellek (LLM-ek) és a mesterséges intelligencia filozófiai vitájában!", en: "Directly central to contemporary philosophy of LLMs and artificial intelligence.", zh: "在当代大语言模型与强AI哲学争论中处于绝对核心。" }
  },
  {
    id: "b56", era: "Contemporary", year: "1996", field: "Philosophy of Mind", chapter: "ch16",
    author: "David Chalmers",
    origTitle: "The Conscious Mind",
    title: { hu: "A tudatos elme (A tudat nehéz problémája)", en: "The Conscious Mind (The Hard Problem)", zh: "《有意识的心灵》（意识的难问题）" },
    thesis: { hu: "Különbség a tudat „egyszerű” (funkcionális/idegtudományi) és „nehéz” problémája között; a filozófiai zombi elképzelhetősége cáfolja a reduktív fizikalizmust (tulajdonság-dualizmus / pánpszichizmus).", en: "Separates 'easy' functional problems from the Hard Problem of qualia via the Conceivability Argument (philosophical zombies).", zh: "区分意识的“简单问题”与“难问题”，借“哲学僵尸”可设想性论证挑战还原物理主义。" },
    examTip: { hu: "Állítsd szembe Daniel Dennett (illuzionizmus / Consciousness Explained) fizikalista álláspontjával!", en: "Contrast Chalmers sharply against Daniel Dennett's functionalist/illusionist account.", zh: "将其与丹尼尔·丹尼特的功能主义/错觉论形成鲜明对比。" }
  }
];
