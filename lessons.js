/* Web-тиркемелерди иштеп чыгуу · ПОВ-1-25 · 17, 18-декабрь 2026
   Тапшырмалар көрүнбөгөн iframe'де автоматтык түрдө текшерилет (баскычтар басылат, бет кайра жүктөлөт). */
const num = (t, s) => { const v = parseFloat(t.text(s)); if (Number.isNaN(v)) throw new Error(`${s} ичинде сан жок: "${t.text(s)}"`); return v; };
const expectEq = (got, exp, what) => { if (got !== exp) throw new Error(`${what}: ${got} чыкты, ${exp} болушу керек`); };
async function addTodo(t, text) { await t.type('#text', text); await t.submit('#form'); }
const liText = li => ((li.querySelector('.text') || li).textContent || '').trim();
const shown = t => t.$$('#list li').filter(t.visible);

window.COURSE = {
  key: 'web25',
  topic: 'Web-тиркемелер',
  title: 'Web-тиркемелерди иштеп чыгуу',
  sub: '17 жана 18-декабрдагы 2 долбоор: JavaScriptте Counter App жана Todo App. Кодду ушул жерде жазасыз, система тиркемени өзү «колдонуп» – баскычтарды басып, бетти кайра жүктөп – ар бир талапты текшерет жана баалайт. 2-долбоор 1-долбоор аткарылганда ачылат.',
  lessons: [
  /* ======================= 1 ======================= */
  {
    id: 'l1', short: '2-долбоор: Counter App', day: 'Бейшемби', date: '17.12.2026', pair: '3-пара', kind: 'Практикалык иш №11',
    title: '2-ДОЛБООР. JavaScriptте Counter App',
    goal: 'JavaScript менен Counter App түзүү жана маанисин LocalStorage\'ке сактоо.',
    taskLead: 'Кодду <b>index.html</b>, <b>style.css</b>, <b>script.js</b> өтмөктөрүндө жазыңыз – алдын ала көрүү автоматтык жаңыланат. Элементтердин <b>id</b>\'лери тапшырмада көрсөтүлгөндөй болушу керек: система аларды ошол аттар менен издейт.',
    theory: `
<p>Тиркеменин <b>абалы (state)</b> бир өзгөрмөдө сакталат. Ар бир өзгөрүүдөн кийин <code>render()</code> функциясы экранды жаңылайт – ошондуктан экранды жаңылоо бир гана жерде жазылат.</p>
<pre>let count = Number(localStorage.getItem("count")) || 0;
const out = document.querySelector("#out");

function render() {
  out.textContent = count;
  localStorage.setItem("count", count);
}

document.querySelector("#plus").addEventListener("click", () => {
  count++;
  render();
});
render();</pre>
<h3>Эмне үчүн Number()?</h3>
<p><code>localStorage</code> баарын <b>сап</b> катары сактайт: <code>"5" + 1 = "51"</code>. <code>Number("5") + 1 = 6</code>. Ачкыч жок болсо <code>getItem</code> <code>null</code> берет, <code>Number(null) || 0</code> → 0.</p>
<h3>Кадам жана чектер</h3>
<pre>const step = Number(document.querySelector("#step").value) || 1;
count = Math.min(100, count + step);       // 100дөн ашпайт
plus.disabled  = count >= 100;             // чекте баскыч өчөт
minus.disabled = count <= 0;</pre>
<h3>Талаптар (id'лер)</h3>
<ul>
<li><code>#out</code> – сан; <code>#plus</code>, <code>#minus</code>, <code>#reset</code> – «+», «–», «Сброс» баскычтары (<code>&lt;button&gt;</code>).</li>
<li><code>#step</code> – кадам талаасы (<code>&lt;input type="number" value="1"&gt;</code>).</li>
<li>Кошумча: <code>#theme</code> – караңгы тема баскычы (<code>body</code>\'ге <code>dark</code> классы), <code>#history</code> – маанилердин тарыхы (<code>&lt;ul&gt;</code>, ар бир өзгөрүүдө жаңы <code>&lt;li&gt;</code>).</li>
</ul>
<div class="note">Даяр болгондо долбоорду VS Code'до <code>counter</code> папкасына көчүрүп, GitHub'га жүктөп, Pages'те жарыялаңыз.</div>`,
    ws: {
      lsKeys: ['count', 'history', 'theme'],
      starter: {
        html: `<div class="app">
  <h1>Counter App</h1>
  <!-- 1. Сан: <div id="out">0</div> -->
  <!--    Баскычтар: id="minus" (–), id="plus" (+), id="reset" (Сброс) -->
  <!-- 4. Кадам: <input id="step" type="number" value="1" min="1"> -->

</div>
`,
        css: `/* 2. Тиркемени ортого жайгаштырып, жасалгалаңыз */
body {
  font-family: system-ui, sans-serif;
}
`,
        js: `// 3. Абал (state) жана render()
let count = 0;

function render() {

}

render();
`
      }
    },
    tasks: [
      {id: 'html', text: 'HTML: сан <code>#out</code> (башында 0) жана «+» <code>#plus</code>, «–» <code>#minus</code>, «Сброс» <code>#reset</code> баскычтары.', check: async t => {
        t.need('#out', 'Сан (#out)');
        for (const [s, n] of [['#plus', '«+»'], ['#minus', '«–»'], ['#reset', '«Сброс»']]) { const b = t.need(s, n + ' баскычы'); if (b.tagName !== 'BUTTON') return `${s} <button> болушу керек`; }
        expectEq(num(t, '#out'), 0, 'Баштапкы маани');
        return true; }},
      {id: 'css', text: 'CSS: тиркеме барактын <b>ортосунда</b> турат жана сан чоң шрифт менен (≥ 32px) жазылган.', check: async t => {
        const o = t.need('#out'), fs = parseFloat(t.win.getComputedStyle(o).fontSize);
        if (fs < 32) return `#out шрифтинин өлчөмү ${fs}px – жок дегенде 32px болсун (font-size).`;
        const rg = t.doc.createRange(); rg.selectNodeContents(o); const r = rg.getBoundingClientRect();
        if (!r.width) return '#out ичинде сан көрүнбөй жатат.';
        const cx = r.left + r.width / 2;
        if (Math.abs(cx - 400) > 60) return 'Тиркеме ортодо эмес: flex + justify-content: center, же margin: 0 auto колдонуңуз.';
        return true; }},
      {id: 'btns', text: 'JS: үч баскыч тең иштейт – «+» кошот, «–» кемитет, «Сброс» 0гө кайтарат.', check: async t => {
        await t.click('#plus'); await t.click('#plus'); await t.click('#plus'); expectEq(num(t, '#out'), 3, '«+» 3 жолу басылганда');
        await t.click('#minus'); expectEq(num(t, '#out'), 2, 'Андан кийин «–»');
        await t.click('#reset'); expectEq(num(t, '#out'), 0, '«Сброс» басылганда');
        return true; }},
      {id: 'step', text: 'Кадам (step) талаасы <code>#step</code>: кадам 5 болсо, «+» 5ке көбөйтөт, «–» 5ке азайтат.', check: async t => {
        t.need('#step', 'Кадам талаасы');
        await t.type('#step', '5'); await t.click('#plus'); expectEq(num(t, '#out'), 5, 'Кадам 5, «+»');
        await t.click('#plus'); expectEq(num(t, '#out'), 10, 'Дагы «+»');
        await t.click('#minus'); expectEq(num(t, '#out'), 5, '«–»');
        return true; }},
      {id: 'limits', text: 'Чектер: минимум <b>0</b>, максимум <b>100</b>; чекте тиешелүү баскыч <code>disabled</code> болот.', check: async t => {
        if (!t.need('#minus').disabled) return '0 болгондо «–» баскычы disabled болушу керек.';
        await t.click('#minus'); if (num(t, '#out') < 0) return 'Сан 0дөн төмөн түшпөшү керек.';
        await t.type('#step', '50'); await t.click('#plus'); await t.click('#plus');
        expectEq(num(t, '#out'), 100, 'Кадам 50, «+» эки жолу');
        if (!t.$('#plus').disabled) return '100 болгондо «+» баскычы disabled болушу керек.';
        await t.click('#plus'); if (num(t, '#out') > 100) return 'Сан 100дөн ашпашы керек.';
        if (t.$('#minus').disabled) return '100 болгондо «–» иштеши керек.';
        return true; }},
      {id: 'storage', text: 'Маани <code>localStorage</code>\'ке сакталат: бетти жаңылагандан кийин сан жоголбойт.', check: async t => {
        await t.click('#plus'); await t.click('#plus'); await t.click('#plus');
        await t.reload();
        expectEq(num(t, '#out'), 3, 'Бет кайра жүктөлгөндөн кийин');
        return true; }},
      {id: 'render', text: 'Код түзүлүшү: экранды жаңылоо <code>render()</code> функциясында, маани <code>Number()</code> менен окулат.', check: async t => {
        if (typeof t.win.render !== 'function') return 'render() функциясы табылган жок (function render() { ... }).';
        const js = [...t.doc.scripts].map(s => s.textContent).join('\n');
        if (!/Number\s*\(/.test(js) && !/parseInt|parseFloat|\+localStorage/.test(js)) return 'localStorage\'тен окулган сапты Number() менен санга айлантыңыз.';
        if (t.errors().length) return 'Консолдо JS катасы бар: ' + t.errors()[0];
        return true; }},
      {id: 'theme', extra: true, text: 'Караңгы тема: <code>#theme</code> баскычы <code>body</code>\'ге <code>dark</code> классын кошуп/алып салат жана фон өзгөрөт.', check: async t => {
        const b = t.need('#theme', 'Тема баскычы'), body = t.doc.body, bg0 = t.win.getComputedStyle(body).backgroundColor;
        await t.click(b);
        if (!body.classList.contains('dark') && !t.doc.documentElement.classList.contains('dark')) return 'Басканда body\'ге dark классы кошулушу керек.';
        if (t.win.getComputedStyle(body).backgroundColor === bg0) return 'body.dark үчүн CSS\'те башка фон түсүн жазыңыз.';
        await t.click(b);
        if (body.classList.contains('dark')) return 'Кайра басканда dark классы алынышы керек.';
        return true; }},
      {id: 'hist', extra: true, text: 'Маанилердин тарыхы: <code>#history</code> тизмесине ар бир өзгөрүүдө жаңы <code>&lt;li&gt;</code> кошулат.', check: async t => {
        t.need('#history', 'Тарых тизмеси');
        const n0 = t.$$('#history li').length;
        await t.click('#plus'); await t.click('#plus'); await t.click('#minus');
        const n1 = t.$$('#history li').length;
        if (n1 - n0 < 3) return `3 өзгөрүүдөн кийин #history\'ге 3 <li> кошулушу керек (кошулганы: ${n1 - n0}).`;
        return true; }}
    ],
    quiz: [
      {q: 'Тиркемедеги <b>state</b> деген эмне?', o: ['CSS стили', 'Тиркеменин учурдагы маалыматы (мисалы count өзгөрмөсү), экран ошондон түзүлөт', 'HTML тег', 'Сервер'], a: 1},
      {q: 'Эмне үчүн <code>render()</code> өзүнчө функция?', o: ['Экранды жаңылоо бир жерде жазылып, ар бир өзгөрүүдөн кийин аны гана чакырабыз', 'JavaScript талап кылат', 'Тезирээк иштейт', 'localStorage үчүн гана'], a: 0},
      {q: '<code>Number()</code> эмне үчүн колдонулат?', o: ['Санды сапка айлантуу үчүн', 'localStorage сактаган сапты (<code>"5"</code>) санга айлантуу үчүн, болбосо "5" + 1 = "51"', 'Кокус сан алуу үчүн', 'Керек эмес'], a: 1},
      {q: 'Бет жаңыланганда маани кантип сакталат?', o: ['Өзгөрмөлөр өзү сакталат', 'Ар бир өзгөрүүдө localStorage.setItem менен жазып, баштаганда getItem менен окуйбуз', 'Cookie аркылуу гана', 'Сакталбайт'], a: 1}
    ]
  },
  /* ======================= 2 ======================= */
  {
    id: 'l2', short: '3-долбоор: Todo App', day: 'Жума', date: '18.12.2026', pair: '1-пара', kind: 'Практикалык иш №12',
    title: '3-ДОЛБООР. JavaScriptте Todo App',
    goal: 'JavaScript менен Todo App түзүү: кошуу, өчүрүү, белгилөө, фильтр, сактоо (CRUD).',
    taskLead: 'Тапшырмада көрсөтүлгөн <b>id</b> жана <b>класстарды</b> так колдонуңуз – система тиркемени ошол аттар менен «колдонуп» текшерет.',
    theory: `
<p><b>CRUD</b> – Create (кошуу), Read (окуу/чыгаруу), Update (өзгөртүү), Delete (өчүрүү). Тапшырма – <code>{ id, text, done }</code> объектиси, тизме – массив.</p>
<pre>let tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];

function add(text) {
  tasks.push({ id: Date.now(), text, done: false });
  save();
}
const remove = (id) => { tasks = tasks.filter(t => t.id !== id); save(); };
const toggle = (id) => {
  tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  save();
};
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}</pre>
<h3>render(): createElement жана textContent</h3>
<pre>function render() {
  list.innerHTML = "";
  for (const t of tasks) {
    const li = document.createElement("li");
    li.classList.toggle("done", t.done);
    const span = document.createElement("span");
    span.className = "text";
    span.textContent = t.text;          // XSS'тен коргойт!
    // + checkbox (change → toggle) жана button.del (click → remove)
    li.append(span);
    list.append(li);
  }
}</pre>
<p><b>innerHTML'дин коркунучу:</b> колдонуучу <code>&lt;img src=x onerror=alert(1)&gt;</code> жазса, ал код катары иштеп кетет (XSS). <code>textContent</code> аны жөн гана текст катары көрсөтөт.</p>
<h3>Талаптар (id жана класстар)</h3>
<ul>
<li><code>form#form</code> ичинде <code>input#text</code> жана кошуу баскычы; <code>ul#list</code> – тизме.</li>
<li>Ар бир <code>li</code>: <code>span.text</code>, <code>input[type=checkbox]</code> (белгилөө), <code>button.del</code> (өчүрүү); аткарылганда <code>li.done</code>.</li>
<li>Фильтр баскычтары: <code>data-filter="all"</code>, <code>"active"</code>, <code>"done"</code>.</li>
<li>Кошумча: <code>#left</code> – аткарыла элек тапшырмалардын саны; <code>span.text</code> эки жолу басылганда (<code>dblclick</code>) <code>input.edit</code> пайда болуп, Enter менен сакталат.</li>
</ul>
<div class="note"><code>submit</code> окуясында <code>e.preventDefault()</code> унутпаңыз – болбосо бет кайра жүктөлөт.</div>`,
    ws: {
      lsKeys: ['tasks', 'filter'],
      starter: {
        html: `<div class="app">
  <h1>Todo App</h1>
  <form id="form">
    <input id="text" placeholder="Жаңы тапшырма..." autocomplete="off">
    <button>Кошуу</button>
  </form>
  <!-- Фильтр: data-filter="all" / "active" / "done" баскычтары -->

  <ul id="list"></ul>
</div>
`,
        css: `body { font-family: system-ui, sans-serif; }
.app { max-width: 480px; margin: 40px auto; }
li.done .text { text-decoration: line-through; opacity: .6; }
`,
        js: `let tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];
const form = document.querySelector("#form");
const input = document.querySelector("#text");
const list = document.querySelector("#list");

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

function render() {
  // createElement менен li, span.text, checkbox жана button.del чыгарыңыз
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  // бош текстти өткөрбөңүз, тапшырманы кошуп, inputту тазалаңыз
});

render();
`
      }
    },
    tasks: [
      {id: 'html', text: 'HTML: <code>form#form</code>, <code>input#text</code>, <code>ul#list</code> жана үч фильтр баскычы (<code>data-filter</code>: all, active, done).', check: async t => {
        t.need('form#form', 'Форма'); t.need('#form #text', 'Форма ичиндеги input#text'); t.need('ul#list', 'Тизме ul#list');
        for (const f of ['all', 'active', 'done']) t.need(`[data-filter="${f}"]`, `«${f}» фильтр баскычы`);
        return true; }},
      {id: 'add', text: 'Кошуу: <code>submit</code> окуясында тапшырма тизмеге кошулат, input тазаланат, <b>бош текст</b> кошулбайт.', check: async t => {
        await addTodo(t, 'Сабак окуу');
        const li = t.$$('#list li'); expectEq(li.length, 1, 'Бир тапшырма кошкондон кийин li саны');
        if (!liText(li[0]).includes('Сабак окуу')) return 'li ичинде тапшырманын тексти жок.';
        if (t.$('#text').value !== '') return 'Кошкондон кийин input тазаланышы керек.';
        await addTodo(t, '    ');
        expectEq(t.$$('#list li').length, 1, 'Бош текст жөнөтүлгөндө li саны');
        if (t.errors().length) return 'JS катасы: ' + t.errors()[0];
        return true; }},
      {id: 'xss', text: 'render(): элементтер <code>createElement</code> жана <code>textContent</code> менен түзүлөт – <code>&lt;b&gt;</code> сыяктуу HTML код болуп иштебейт.', check: async t => {
        await addTodo(t, '<b>XSS</b>');
        const li = t.$('#list li'); if (!li) return 'Тапшырма кошулган жок.';
        if (li.querySelector('b')) return 'Текст HTML болуп иштеп кетти (innerHTML)! textContent колдонуңуз.';
        if (!liText(li).includes('<b>XSS</b>')) return 'Текст өзгөрүп кетти: <b>XSS</b> так ошондой көрүнүшү керек.';
        if (!li.querySelector('.text')) return 'Тексттин span\'ине text классын бериңиз: span.className = "text".';
        return true; }},
      {id: 'crud', text: 'Белгилөө жана өчүрүү: checkbox басылганда <code>li.done</code> болот, <code>button.del</code> тапшырманы өчүрөт.', check: async t => {
        await addTodo(t, 'Биринчи'); await addTodo(t, 'Экинчи');
        let li = t.$$('#list li'); expectEq(li.length, 2, 'Эки тапшырмадан кийин li саны');
        const cb = li[0].querySelector('input[type=checkbox]'); if (!cb) return 'li ичинде input[type=checkbox] жок.';
        await t.click(cb);
        li = t.$$('#list li');
        const first = li.find(x => liText(x).includes('Биринчи'));
        if (!first || !first.classList.contains('done')) return 'Белгиленген тапшырманын li\'сине done классы кошулган жок.';
        const second = li.find(x => liText(x).includes('Экинчи')), del = second && second.querySelector('button.del');
        if (!del) return 'li ичинде button.del жок.';
        await t.click(del);
        li = t.$$('#list li'); expectEq(li.length, 1, 'Өчүргөндөн кийин li саны');
        if (!liText(li[0]).includes('Биринчи')) return 'Туура эмес тапшырма өчүп кетти.';
        return true; }},
      {id: 'filter', text: '«Баары / Активдүү / Аткарылган» фильтри: тиешелүү тапшырмалар гана көрүнөт.', check: async t => {
        await addTodo(t, 'Бир'); await addTodo(t, 'Эки'); await addTodo(t, 'Үч');
        const cb = t.$$('#list li')[1].querySelector('input[type=checkbox]'); if (!cb) return 'checkbox жок.'; await t.click(cb);
        await t.click('[data-filter="active"]'); expectEq(shown(t).length, 2, '«Активдүү» фильтринде көрүнгөн li');
        if (shown(t).some(x => liText(x).includes('Эки'))) return '«Активдүү» фильтринде аткарылган тапшырма көрүнбөшү керек.';
        await t.click('[data-filter="done"]'); expectEq(shown(t).length, 1, '«Аткарылган» фильтринде көрүнгөн li');
        await t.click('[data-filter="all"]'); expectEq(shown(t).length, 3, '«Баары» фильтринде көрүнгөн li');
        return true; }},
      {id: 'storage', text: 'LocalStorage: бет кайра жүктөлгөндө тапшырмалар жана алардын абалы (done) сакталат.', check: async t => {
        await addTodo(t, 'Сакталсын'); await addTodo(t, 'Бул да');
        const cb = t.$$('#list li')[0].querySelector('input[type=checkbox]'); if (cb) await t.click(cb);
        await t.reload();
        const li = t.$$('#list li'); expectEq(li.length, 2, 'Кайра жүктөлгөндөн кийин li саны');
        if (li.filter(x => x.classList.contains('done')).length !== 1) return 'Кайра жүктөлгөндөн кийин done абалы сакталган жок.';
        const cb2 = li.find(x => x.classList.contains('done')).querySelector('input[type=checkbox]');
        if (cb2 && !cb2.checked) return 'Аткарылган тапшырманын checkbox\'у белгиленген (checked) болушу керек.';
        return true; }},
      {id: 'json', text: 'Маалымат <code>localStorage</code>\'тин <code>"tasks"</code> ачкычында JSON массив катары сакталат: ар биринде <code>id</code>, <code>text</code>, <code>done</code>.', check: async t => {
        await addTodo(t, 'JSON');
        let arr; try { arr = JSON.parse(localStorage.getItem('tasks')); } catch (e) { return '"tasks" ачкычында туура JSON жок.'; }
        if (!Array.isArray(arr) || arr.length !== 1) return '"tasks" – бир тапшырмасы бар массив болушу керек.';
        const o = arr[0];
        if (!('id' in o) || o.text !== 'JSON' || o.done !== false) return 'Тапшырма {id, text: "JSON", done: false} түрүндө болушу керек. Азыр: ' + JSON.stringify(o);
        return true; }},
      {id: 'left', extra: true, text: 'Эсептегич: <code>#left</code> аткарыла элек тапшырмалардын санын көрсөтөт.', check: async t => {
        t.need('#left', 'Эсептегич #left');
        await addTodo(t, 'a'); await addTodo(t, 'b'); await addTodo(t, 'c');
        if (!/\b3\b/.test(t.text('#left'))) return `3 активдүү тапшырмада #left "${t.text('#left')}" көрсөтүп жатат.`;
        await t.click(t.$$('#list li')[0].querySelector('input[type=checkbox]'));
        if (!/\b2\b/.test(t.text('#left'))) return `Бирөө белгиленгенде #left 2 көрсөтүшү керек ("${t.text('#left')}").`;
        return true; }},
      {id: 'edit', extra: true, text: 'Оңдоо: <code>span.text</code> эки жолу басылганда <code>input.edit</code> чыгат, Enter басканда жаңы текст сакталат.', check: async t => {
        await addTodo(t, 'Эски');
        const sp = t.$('#list li .text'); if (!sp) return 'span.text жок.';
        await t.dbl(sp);
        const ed = t.$('#list input.edit'); if (!ed) return 'dblclick\'тен кийин input.edit пайда болгон жок.';
        ed.value = 'Жаңы'; ed.dispatchEvent(new t.win.Event('input', {bubbles: true}));
        await t.key(ed, 'Enter');
        if (!t.$$('#list li').some(x => liText(x) === 'Жаңы')) return 'Enter басылгандан кийин текст жаңыланган жок.';
        const arr = JSON.parse(localStorage.getItem('tasks') || '[]');
        if (!arr.some(x => x.text === 'Жаңы')) return 'Оңдолгон текст localStorage\'ке сакталган жок.';
        return true; }}
    ],
    quiz: [
      {q: '<b>CRUD</b> эмнени билдирет?', o: ['Create, Read, Update, Delete – маалымат менен төрт негизги иш', 'CSS, React, URL, DOM', 'Кодду көчүрүү', 'Серверди өчүрүү'], a: 0},
      {q: 'Ар бир тапшырмага <code>id</code> эмне үчүн керек?', o: ['Кооздук үчүн', 'Тексттери бирдей болсо да, так кайсы тапшырманы өчүрүү/белгилөө керектигин билүү үчүн', 'Сорттоо үчүн гана', 'Керек эмес'], a: 1},
      {q: 'Бул жерде <code>filter</code> жана <code>map</code> кандай милдет аткарат?', o: ['filter – өчүрүү (керектүүлөрүн калтыруу), map – бирөөнүн done абалын өзгөртүп, жаңы массив түзүү', 'Экөө тең сорттойт', 'filter – CSS фильтри', 'map – карта көрсөтөт'], a: 0},
      {q: '<code>innerHTML</code>\'дин коркунучу эмнеде?', o: ['Жай иштейт', 'Колдонуучу жазган текст HTML/JS код катары иштеп кетиши мүмкүн (XSS)', 'Кыргыз тамгаларын көрсөтпөйт', 'Коркунучу жок'], a: 1}
    ]
  }]
};
