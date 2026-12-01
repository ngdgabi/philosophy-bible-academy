window.PHIL = window.PHIL || { chapters: [], simulators: {}, books: [], theses: [], conceptAtlas: [], quizzes: [], parts: [] };

window.PHIL.chapters.push(
  {
    id: "ch6", num: "06", part: "part3", tagColor: "emerald",
    sourceBadge: { hu: "1651–1762 • Hobbes, Locke, Berkeley, Hume, Rousseau", en: "1651–1762 • Empiricism & Enlightenment", zh: "1651–1762 • 英国经验论与启蒙契约" },
    shortTitle: { hu: "Brit Empirizmus & Hume", en: "British Empiricism & Hume", zh: "英国经验论与休谟" },
    title: { hu: "6. Brit Empirizmus & A Társadalmi Szerződés Klasszikusai", en: "6. British Empiricism & Early Modern Social Contract", zh: "6. 英国经验论与近代社会契约论" },
    lead: { hu: "„Semmi sincs az értelemben, ami előbb ne lett volna az érzékekben.” Locke tiszta lapjától Berkeley immaterializmusán át Hume briliáns szkepticizmusáig, amely megrázta a tudomány és az erkölcs alapjait.", en: "From Locke's tabula rasa through Berkeley's immaterialism to Hume's devastating critique of induction, causation, and the self—plus the political revolutions of Hobbes, Locke, and Rousseau.", zh: "从洛克白板说、贝克莱“存在即被感知”到休谟对因果、归纳与自我的彻底批判，以及霍布斯、洛克、卢梭的社会契约理论。" },
    sections: [
      {
        id: "ch6-s1", num: "6.1",
        title: { hu: "Locke, Berkeley & Hume: Az Empirizmus Radikalizálódása", en: "Locke, Berkeley & Hume: Radicalizing Empiricism", zh: "洛克、贝克莱与休谟：经验论的三级跳" },
        blocks: [
          { type: "html", content: {
            hu: "<p>A brit empiristák elutasítják a racionalisták veleszületett ideáit, és minden ismeretet a tapasztalatra vezetnek vissza — ám ez meglepően radikális következményekhez vezet:</p><ul><li><strong>John Locke (1632–1704):</strong> Az elme születéskor <em>tabula rasa</em> (tiszta lap). Különbség az <em>elsődleges minőségek</em> (alak, méret, mozgás — magukban a tárgyakban vannak) és a <em>másodlagos minőségek</em> (szín, hang, meleg — érzékszerveinkben keletkeznek) között. A szubsztancia puszta ismeretlen hordozó („valami, nem tudom, mi”).</li><li><strong>George Berkeley (1685–1753):</strong> Rámutat, hogy a méret és alak is változik a nézőponttól függően — tehát minden tulajdonság tudatfüggő! Az észlelet nélküli „anyag” ellentmondásos: <strong>Esse est percipi</strong> (létezni = észleltnek lenni).</li><li><strong>David Hume (1711–1776):</strong> Minden idea élénk érzéki <em>benyomás</em> (impression) halvány másolata. <strong>Hume villája:</strong> minden értelmes állítás vagy <em>ideák viszonya</em> (logika/matematika, a priori), vagy <em>ténykérdés</em> (tapasztalati, kontingens). Mivel nincs benyomásunk a „szükségszerű oksági kapocsról” vagy az „állandó énről”, az okság pszichológiai <em>szokás</em>, az én pedig észleletek kötege (<em>bundle theory</em>). <strong>Hume-féle guillotine:</strong> tényállításokból („van”) logikailag nem következik norma („kell”).</li></ul>",
            en: "<p>British Empiricists reject innate ideas and ground all knowledge in experience—driving a dramatic philosophical escalation:</p><ul><li><strong>John Locke:</strong> Mind as <em>tabula rasa</em>; distinguishes objective <em>primary qualities</em> (shape, extension) from observer-dependent <em>secondary qualities</em> (color, taste).</li><li><strong>George Berkeley:</strong> Shows primary qualities are equally mind-dependent; unperceived matter is incoherent → <strong>Esse est percipi</strong> (sustained by God's perception).</li><li><strong>David Hume:</strong> <em>Hume's Fork</em> splits knowledge into Relations of Ideas (a priori) vs. Matters of Fact (empirical). Causation is never observed as necessary connection—only constant conjunction + psychological <strong>custom</strong>. Induction cannot be proved without circularity; the self is a <strong>bundle of perceptions</strong>; 'ought' cannot be deduced from 'is'.</li></ul>",
            zh: "<p>英国经验论者否定天赋观念，坚持一切知识源于经验，却一步步推向震撼哲学史的怀疑结论：</p><ul><li><strong>洛克：</strong>心灵初如白板；区分客观的<em>第一性质</em>（广延、形状）与依赖感官的<em>第二性质</em>（颜色、气味）。</li><li><strong>贝克莱：</strong>指出第一性质同样依赖感知，废除不可感知的物质实体→<strong>存在即被感知</strong>。</li><li><strong>休谟：</strong>提出<em>休谟之叉</em>（观念关系 vs 事实问题）；我们从未见过“必然因果联系”，只见过恒常联结与心理<em>习惯</em>；归纳法无法无循环地证明；自我是知觉之束；“是”推不出“应当”。</li></ul>"
          }},
          { type: "simulator", simId: "rationalEmpiricLab" }
        ]
      }
    ]
  },
  {
    id: "ch7", num: "07", part: "part3", tagColor: "",
    sourceBadge: { hu: "1781–1790 • A Három Kritika", en: "1781–1790 • The Three Critiques", zh: "1781–1790 • 三大批判" },
    shortTitle: { hu: "Kant Kopernikuszi Fordulata", en: "Kant's Revolution", zh: "康德的哥白尼革命" },
    title: { hu: "7. Immanuel Kant: A Három Kritika & A Kopernikuszi Fordulat", en: "7. Immanuel Kant: The Three Critiques & Copernican Revolution", zh: "7. 康德：三大批判与哥白尼革命" },
    lead: { hu: "Kant egyesítette a racionalizmust és az empirizmust, átalakította az ismeretelméletet, megalapozta a modern deontológiai etikát és a modern esztétikát. A filozófiatörténet legnagyobb vízválasztója.", en: "Awakened by Hume from his 'dogmatic slumber,' Kant synthesized rationalism and empiricism, redefined metaphysics, created deontological ethics, and founded modern aesthetics.", zh: "休谟将康德从“独断论迷梦”中惊醒；康德以哥白尼革命综合唯理论与经验论，奠定义务论伦理学与现代美学，成为西方哲学史最大分水岭。" },
    sections: [
      {
        id: "ch7-s1", num: "7.1",
        title: { hu: "A tiszta ész kritikája: Szintetikus a priori, Jelenség & Magánvaló", en: "Critique of Pure Reason: Synthetic A Priori, Phenomena & Noumena", zh: "《纯粹理性批判》：先天综合判断、现象与物自体" },
        blocks: [
          { type: "quote", text: { hu: "Gondolatok tartalom nélkül üresek, szemléletek fogalmak nélkül vakok.", en: "Thoughts without content are empty, intuitions without concepts are blind.", zh: "思维无内容则空，直观无概念则盲。" }, author: { hu: "Immanuel Kant: A tiszta ész kritikája (A51/B75)", en: "Immanuel Kant, Critique of Pure Reason (A51/B75)", zh: "康德《纯粹理性批判》" } },
          { type: "html", content: {
            hu: "<p>Kant felismerte, hogy két tengelyt összekevertek elődei: (1) <em>analitikus vs. szintetikus</em> (logikai tartalombővítés) és (2) <em>a priori vs. a posteriori</em> (tapasztalatfüggetlenség). A nagy kérdés: <strong>hogyan lehetségesek szintetikus a priori ítéletek</strong> (mint a matematika és az okság törvénye)?</p><p><strong>A kopernikuszi fordulat:</strong> Nem elménk igazodik passzívan a tárgyakhoz, hanem minden lehetséges tapasztalatnak igazodnia kell elménk a priori „szoftveréhez”:</p><ul><li><strong>Transzcendentális esztétika (Érzékiség):</strong> A <em>tér</em> és az <em>idő</em> nem külső tartályok, hanem érzékiségünk tiszta a priori formái.</li><li><strong>Transzcendentális analitika (Értelem):</strong> A <strong>12 kategória</strong> (mennyiség, minőség, reláció — benne szubsztancia és <em>okság</em>! —, modalitás) rendezi az érzéki sokféleséget objektív természetté.</li><li><strong>Transzcendentális dialektika (Ész határai):</strong> Csak a <em>jelenségeket (phaenomena)</em> ismerjük meg, a <em>magánvalót (Ding an sich / noumenon)</em> soha! Ha az ész a tapasztalaton túlra alkalmazza a kategóriákat (Isten, lélek, világegész), négy feloldhatatlan <strong>antinómiába</strong> ütközik.</li></ul>",
            en: "<p>Kant separates two orthogonal distinctions—<em>analytic vs. synthetic</em> and <em>a priori vs. a posteriori</em>—and asks: <strong>How are synthetic a priori judgments possible?</strong></p><p><strong>Copernican Revolution:</strong> Instead of cognition passively conforming to objects, objects of experience must conform to the mind's a priori structures:</p><ul><li><strong>Transcendental Aesthetic:</strong> Space and Time are pure a priori forms of sensibility (grounding mathematics).</li><li><strong>Transcendental Analytic:</strong> 12 Categories of Understanding (including <em>Causality</em> and <em>Substance</em>) synthesize sensations into lawful nature—answering Hume!</li><li><strong>Transcendental Dialectic:</strong> Categories apply strictly to <em>Phenomena</em>, never to <em>Things-in-Themselves (Noumena)</em>. Speculating beyond experience triggers Antinomies—curbing dogmatic metaphysics to leave room for moral freedom.</li></ul>",
            zh: "<p>康德区分了“分析/综合”与“先验/后验”两组维度，直指核心问题：<strong>先天综合判断如何可能？</strong></p><p><strong>哥白尼革命：</strong>不是认识被动符合对象，而是经验对象必须符合人类心灵的先天认知框架：</p><ul><li><strong>先验感性论：</strong>时间与空间是人类感性的纯粹先验直观形式（为数学奠基）。</li><li><strong>先验分析论：</strong>知性的十二范畴（含实体、因果等）将感性杂多综合为有序自然——正面回应休谟！</li><li><strong>先验辩证论：</strong>范畴只适用于现象界，不可及于<em>物自体（Noumenon）</em>；理性僭越界限必陷四大二律背反。</li></ul>"
          }},
          { type: "simulator", simId: "kantMatrixLab" }
        ]
      },
      {
        id: "ch7-s2", num: "7.2",
        title: { hu: "A gyakorlati ész & Az ítélőerő kritikája: Autonómia, Kategorikus Imperatívusz & Szépség", en: "Practical Reason & Judgment: Autonomy, Categorical Imperative & Aesthetics", zh: "实践理性与判断力批判：自律、定言令式与审美" },
        blocks: [
          { type: "html", content: {
            hu: "<p>Kant a <em>Grundlegung</em>-ban (1785) és <em>A gyakorlati ész kritikájában</em> (1788) az erkölcsöt függetleníti a következményektől és az érzelmi hajlamtól: a világon egyetlen dolog jó korlátozás nélkül — a <strong>jó akarat</strong>, amely tiszta tiszteletből, kötelességből (<em>aus Pflicht</em>) cselekszik.</p><ul><li><strong>Hipotetikus vs. Kategorikus imperatívusz:</strong> „Ha gazdag akarsz lenni, spórolj” (feltételes) vs. „Ne tégy hamis ígéretet!” (feltétlen, minden racionális lényre érvényes).</li><li><strong>Három fő formula:</strong> (1) <em>Általános törvény formulája</em> (univerzalizálhatóság); (2) <em>Emberiség-formula</em> (soha ne pusztán eszközként, mindig célként is kezeld a személyt); (3) <em>Autonómia / Célok birodalma</em> (a racionális lény saját magának adja az erkölcsi törvényt).</li><li><strong>Az ítélőerő kritikája (1790):</strong> A szép „érdekmentes tetszés” és „cél nélküli célszerűség”, a <em>fenséges</em> pedig a végtelen természet előtt ébredő, az emberi ész fölényét tudatosító borzongás.</li></ul>",
            en: "<p>In the <em>Groundwork</em> (1785) and <em>Second Critique</em> (1788), Kant grounds morality not in consequences or feelings, but in the <strong>Good Will</strong> acting from rational duty (<em>aus Pflicht</em>) and <strong>Autonomy</strong>:</p><ul><li><strong>Formula of Universal Law:</strong> Act only on maxims you can simultaneously will to become universal law without contradiction.</li><li><strong>Formula of Humanity:</strong> Always treat humanity, in yourself or another, never merely as a means, but always at the same time as an end.</li><li><strong>Third Critique (1790):</strong> Aesthetic judgment of the Beautiful is disinterested pleasure with universal subjective validity; the Sublime reveals moral freedom towering over raw physical magnitude.</li></ul>",
            zh: "<p>在《道德形而上学奠基》与《实践理性批判》中，康德将道德奠基于纯粹出于义务的<strong>善良意志</strong>与理性<strong>自律</strong>：</p><ul><li><strong>普遍法则公式：</strong>只按你能同时意愿其成为普遍法则的准则行动。</li><li><strong>人性目的公式：</strong>永远把你自己或他人的人性当作目的，绝不仅当作手段。</li><li><strong>判断力批判（1790）：</strong>美是“无利害的愉悦”与“无目的的合目的性”；崇高则在对宏大自然力的震撼中唤醒人的道德尊严。</li></ul>"
          }}
        ]
      }
    ]
  }
);
