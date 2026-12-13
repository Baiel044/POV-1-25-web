/* Web-тиркемелерди иштеп чыгуу · ПОВ-1-25 · 17, 18-декабрь 2026
   Эки тилде: M('кыргызча', 'по-русски').
   Тапшырмалар көрүнбөгөн iframe'де автоматтык түрдө текшерилет (баскычтар басылат, бет кайра жүктөлөт). */
const num = (t, s) => { const v = parseFloat(t.text(s)); if (Number.isNaN(v)) throw new Error(M(`${s} ичинде сан жок: "${t.text(s)}"`, `В ${s} нет числа: "${t.text(s)}"`)); return v; };
const expectEq = (got, exp, what) => { if (got !== exp) throw new Error(M(`${what}: ${got} чыкты, ${exp} болушу керек`, `${what}: получилось ${got}, должно быть ${exp}`)); };
async function addTodo(t, text) { await t.type('#text', text); await t.submit('#form'); }
const liText = li => ((li.querySelector('.text') || li).textContent || '').trim();
const shown = t => t.$$('#list li').filter(t.visible);

window.COURSE = {
  key: 'web25',
  topic: 'Web-тиркемелер',
  title: M('Web-тиркемелерди иштеп чыгуу', 'Разработка Web-приложений'),
  sub: M('17 жана 18-декабрдагы 2 долбоор: JavaScriptте Counter App жана Todo App. Кодду ушул жерде жазасыз, система тиркемени өзү «колдонуп» – баскычтарды басып, бетти кайра жүктөп – ар бир талапты текшерет жана баалайт. 2-долбоор 1-долбоор аткарылганда ачылат.',
    '2 проекта 17 и 18 декабря: Counter App и Todo App на JavaScript. Вы пишете код прямо здесь, а система сама «пользуется» приложением – нажимает кнопки, перезагружает страницу – проверяет каждое требование и ставит оценку. Проект 2 открывается после выполнения проекта 1.'),
  lessons: [
  /* ======================= 1 ======================= */
  {
    id: 'l1', short: M('2-долбоор: Counter App', 'Проект 2: Counter App'), day: M('Бейшемби', 'Четверг'), date: '17.12.2026', pair: M('3-пара', '3-я пара'), kind: M('Практикалык иш №11', 'Практическая работа №11'),
    title: M('2-ДОЛБООР. JavaScriptте Counter App', 'ПРОЕКТ 2. Counter App на JavaScript'),
    goal: M('JavaScript менен Counter App түзүү жана маанисин LocalStorage\'ке сактоо.', 'Создать Counter App на JavaScript и сохранять значение в LocalStorage.'),
    taskLead: M('Кодду <b>index.html</b>, <b>style.css</b>, <b>script.js</b> өтмөктөрүндө жазыңыз – алдын ала көрүү автоматтык жаңыланат. Элементтердин <b>id</b>\'лери тапшырмада көрсөтүлгөндөй болушу керек: система аларды ошол аттар менен издейт.',
      'Пишите код во вкладках <b>index.html</b>, <b>style.css</b>, <b>script.js</b> – предпросмотр обновляется автоматически. <b>id</b> элементов должны быть такими, как в задании: система ищет их по этим именам.'),
    theory: `
<p>${M('Тиркеменин <b>абалы (state)</b> бир өзгөрмөдө сакталат. Ар бир өзгөрүүдөн кийин <code>render()</code> функциясы экранды жаңылайт – ошондуктан экранды жаңылоо бир гана жерде жазылат.', '<b>Состояние (state)</b> приложения хранится в одной переменной. После каждого изменения функция <code>render()</code> обновляет экран – поэтому обновление экрана описано только в одном месте.')}</p>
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
<h3>${M('Эмне үчүн Number()?', 'Зачем Number()?')}</h3>
<p>${M('<code>localStorage</code> баарын <b>сап</b> катары сактайт: <code>"5" + 1 = "51"</code>. <code>Number("5") + 1 = 6</code>. Ачкыч жок болсо <code>getItem</code> <code>null</code> берет, <code>Number(null) || 0</code> → 0.', '<code>localStorage</code> хранит всё как <b>строки</b>: <code>"5" + 1 = "51"</code>. <code>Number("5") + 1 = 6</code>. Если ключа нет, <code>getItem</code> вернёт <code>null</code>, <code>Number(null) || 0</code> → 0.')}</p>
<h3>${M('Кадам жана чектер', 'Шаг и ограничения')}</h3>
<pre>const step = Number(document.querySelector("#step").value) || 1;
count = Math.min(100, count + step);       // ${M('100дөн ашпайт', 'не больше 100')}
plus.disabled  = count >= 100;             // ${M('чекте баскыч өчөт', 'на границе кнопка отключается')}
minus.disabled = count <= 0;</pre>
<h3>${M('Талаптар (id\'лер)', 'Требования (id)')}</h3>
<ul>
<li>${M('<code>#out</code> – сан; <code>#plus</code>, <code>#minus</code>, <code>#reset</code> – «+», «–», «Сброс» баскычтары (<code>&lt;button&gt;</code>).', '<code>#out</code> – число; <code>#plus</code>, <code>#minus</code>, <code>#reset</code> – кнопки «+», «–», «Сброс» (<code>&lt;button&gt;</code>).')}</li>
<li>${M('<code>#step</code> – кадам талаасы (<code>&lt;input type="number" value="1"&gt;</code>).', '<code>#step</code> – поле шага (<code>&lt;input type="number" value="1"&gt;</code>).')}</li>
<li>${M('Кошумча: <code>#theme</code> – караңгы тема баскычы (<code>body</code>\'ге <code>dark</code> классы), <code>#history</code> – маанилердин тарыхы (<code>&lt;ul&gt;</code>, ар бир өзгөрүүдө жаңы <code>&lt;li&gt;</code>).', 'Дополнительно: <code>#theme</code> – кнопка тёмной темы (класс <code>dark</code> у <code>body</code>), <code>#history</code> – история значений (<code>&lt;ul&gt;</code>, новый <code>&lt;li&gt;</code> при каждом изменении).')}</li>
</ul>
<div class="note">${M('Даяр болгондо долбоорду VS Code\'до <code>counter</code> папкасына көчүрүп, GitHub\'га жүктөп, Pages\'те жарыялаңыз.', 'Когда будет готово, скопируйте проект в папку <code>counter</code> в VS Code, загрузите на GitHub и опубликуйте в Pages.')}</div>`,
    ws: {
      lsKeys: ['count', 'history', 'theme'],
      starter: {
        html: `<div class="app">
  <h1>Counter App</h1>
  <!-- 1. ${M('Сан', 'Число')}: <div id="out">0</div> -->
  <!--    ${M('Баскычтар', 'Кнопки')}: id="minus" (–), id="plus" (+), id="reset" (${M('Сброс', 'Сброс')}) -->
  <!-- 4. ${M('Кадам', 'Шаг')}: <input id="step" type="number" value="1" min="1"> -->

</div>
`,
        css: `/* 2. ${M('Тиркемени ортого жайгаштырып, жасалгалаңыз', 'Расположите приложение по центру и оформите')} */
body {
  font-family: system-ui, sans-serif;
}
`,
        js: `// 3. ${M('Абал (state) жана render()', 'Состояние (state) и render()')}
let count = 0;

function render() {

}

render();
`
      }
    },
    tasks: [
      {id: 'html', text: M('HTML: сан <code>#out</code> (башында 0) жана «+» <code>#plus</code>, «–» <code>#minus</code>, «Сброс» <code>#reset</code> баскычтары.', 'HTML: число <code>#out</code> (вначале 0) и кнопки «+» <code>#plus</code>, «–» <code>#minus</code>, «Сброс» <code>#reset</code>.'), check: async t => {
        t.need('#out', M('Сан (#out)', 'Число (#out)'));
        for (const [s, n] of [['#plus', '«+»'], ['#minus', '«–»'], ['#reset', '«Сброс»']]) { const b = t.need(s, M(n + ' баскычы', 'Кнопка ' + n)); if (b.tagName !== 'BUTTON') return M(`${s} <button> болушу керек`, `${s} должен быть <button>`); }
        expectEq(num(t, '#out'), 0, M('Баштапкы маани', 'Начальное значение'));
        return true; }},
      {id: 'css', text: M('CSS: тиркеме барактын <b>ортосунда</b> турат жана сан чоң шрифт менен (≥ 32px) жазылган.', 'CSS: приложение стоит <b>по центру</b> страницы, число написано крупным шрифтом (≥ 32px).'), check: async t => {
        const o = t.need('#out'), fs = parseFloat(t.win.getComputedStyle(o).fontSize);
        if (fs < 32) return M(`#out шрифтинин өлчөмү ${fs}px – жок дегенде 32px болсун (font-size).`, `Размер шрифта #out – ${fs}px, нужно минимум 32px (font-size).`);
        const rg = t.doc.createRange(); rg.selectNodeContents(o); const r = rg.getBoundingClientRect();
        if (!r.width) return M('#out ичинде сан көрүнбөй жатат.', 'Число в #out не видно.');
        const cx = r.left + r.width / 2;
        if (Math.abs(cx - 400) > 60) return M('Тиркеме ортодо эмес: flex + justify-content: center, же margin: 0 auto колдонуңуз.', 'Приложение не по центру: используйте flex + justify-content: center или margin: 0 auto.');
        return true; }},
      {id: 'btns', text: M('JS: үч баскыч тең иштейт – «+» кошот, «–» кемитет, «Сброс» 0гө кайтарат.', 'JS: все три кнопки работают – «+» прибавляет, «–» убавляет, «Сброс» возвращает 0.'), check: async t => {
        await t.click('#plus'); await t.click('#plus'); await t.click('#plus'); expectEq(num(t, '#out'), 3, M('«+» 3 жолу басылганда', 'После 3 нажатий «+»'));
        await t.click('#minus'); expectEq(num(t, '#out'), 2, M('Андан кийин «–»', 'Затем «–»'));
        await t.click('#reset'); expectEq(num(t, '#out'), 0, M('«Сброс» басылганда', 'После «Сброс»'));
        return true; }},
      {id: 'step', text: M('Кадам (step) талаасы <code>#step</code>: кадам 5 болсо, «+» 5ке көбөйтөт, «–» 5ке азайтат.', 'Поле шага <code>#step</code>: при шаге 5 «+» прибавляет 5, «–» отнимает 5.'), check: async t => {
        t.need('#step', M('Кадам талаасы', 'Поле шага'));
        await t.type('#step', '5'); await t.click('#plus'); expectEq(num(t, '#out'), 5, M('Кадам 5, «+»', 'Шаг 5, «+»'));
        await t.click('#plus'); expectEq(num(t, '#out'), 10, M('Дагы «+»', 'Ещё «+»'));
        await t.click('#minus'); expectEq(num(t, '#out'), 5, '«–»');
        return true; }},
      {id: 'limits', text: M('Чектер: минимум <b>0</b>, максимум <b>100</b>; чекте тиешелүү баскыч <code>disabled</code> болот.', 'Ограничения: минимум <b>0</b>, максимум <b>100</b>; на границе соответствующая кнопка становится <code>disabled</code>.'), check: async t => {
        if (!t.need('#minus').disabled) return M('0 болгондо «–» баскычы disabled болушу керек.', 'При 0 кнопка «–» должна быть disabled.');
        await t.click('#minus'); if (num(t, '#out') < 0) return M('Сан 0дөн төмөн түшпөшү керек.', 'Число не должно опускаться ниже 0.');
        await t.type('#step', '50'); await t.click('#plus'); await t.click('#plus');
        expectEq(num(t, '#out'), 100, M('Кадам 50, «+» эки жолу', 'Шаг 50, «+» дважды'));
        if (!t.$('#plus').disabled) return M('100 болгондо «+» баскычы disabled болушу керек.', 'При 100 кнопка «+» должна быть disabled.');
        await t.click('#plus'); if (num(t, '#out') > 100) return M('Сан 100дөн ашпашы керек.', 'Число не должно превышать 100.');
        if (t.$('#minus').disabled) return M('100 болгондо «–» иштеши керек.', 'При 100 кнопка «–» должна работать.');
        return true; }},
      {id: 'storage', text: M('Маани <code>localStorage</code>\'ке сакталат: бетти жаңылагандан кийин сан жоголбойт.', 'Значение сохраняется в <code>localStorage</code>: после обновления страницы число не пропадает.'), check: async t => {
        await t.click('#plus'); await t.click('#plus'); await t.click('#plus');
        await t.reload();
        expectEq(num(t, '#out'), 3, M('Бет кайра жүктөлгөндөн кийин', 'После перезагрузки страницы'));
        return true; }},
      {id: 'render', text: M('Код түзүлүшү: экранды жаңылоо <code>render()</code> функциясында, маани <code>Number()</code> менен окулат.', 'Структура кода: обновление экрана – в функции <code>render()</code>, значение читается через <code>Number()</code>.'), check: async t => {
        if (typeof t.win.render !== 'function') return M('render() функциясы табылган жок (function render() { ... }).', 'Функция render() не найдена (function render() { ... }).');
        const js = [...t.doc.scripts].map(s => s.textContent).join('\n');
        if (!/Number\s*\(/.test(js) && !/parseInt|parseFloat|\+localStorage/.test(js)) return M('localStorage\'тен окулган сапты Number() менен санга айлантыңыз.', 'Преобразуйте строку из localStorage в число через Number().');
        if (t.errors().length) return M('Консолдо JS катасы бар: ', 'В консоли ошибка JS: ') + t.errors()[0];
        return true; }},
      {id: 'theme', extra: true, text: M('Караңгы тема: <code>#theme</code> баскычы <code>body</code>\'ге <code>dark</code> классын кошуп/алып салат жана фон өзгөрөт.', 'Тёмная тема: кнопка <code>#theme</code> добавляет/убирает класс <code>dark</code> у <code>body</code>, и фон меняется.'), check: async t => {
        const b = t.need('#theme', M('Тема баскычы', 'Кнопка темы')), body = t.doc.body, bg0 = t.win.getComputedStyle(body).backgroundColor;
        await t.click(b);
        if (!body.classList.contains('dark') && !t.doc.documentElement.classList.contains('dark')) return M('Басканда body\'ге dark классы кошулушу керек.', 'При нажатии у body должен появиться класс dark.');
        if (t.win.getComputedStyle(body).backgroundColor === bg0) return M('body.dark үчүн CSS\'те башка фон түсүн жазыңыз.', 'Задайте в CSS другой цвет фона для body.dark.');
        await t.click(b);
        if (body.classList.contains('dark')) return M('Кайра басканда dark классы алынышы керек.', 'При повторном нажатии класс dark должен убираться.');
        return true; }},
      {id: 'hist', extra: true, text: M('Маанилердин тарыхы: <code>#history</code> тизмесине ар бир өзгөрүүдө жаңы <code>&lt;li&gt;</code> кошулат.', 'История значений: при каждом изменении в список <code>#history</code> добавляется новый <code>&lt;li&gt;</code>.'), check: async t => {
        t.need('#history', M('Тарых тизмеси', 'Список истории'));
        const n0 = t.$$('#history li').length;
        await t.click('#plus'); await t.click('#plus'); await t.click('#minus');
        const n1 = t.$$('#history li').length;
        if (n1 - n0 < 3) return M(`3 өзгөрүүдөн кийин #history\'ге 3 <li> кошулушу керек (кошулганы: ${n1 - n0}).`, `После 3 изменений в #history должно добавиться 3 <li> (добавлено: ${n1 - n0}).`);
        return true; }}
    ],
    quiz: [
      {q: M('Тиркемедеги <b>state</b> деген эмне?', 'Что такое <b>state</b> в приложении?'), o: [M('CSS стили', 'Стиль CSS'), M('Тиркеменин учурдагы маалыматы (мисалы count өзгөрмөсү), экран ошондон түзүлөт', 'Текущие данные приложения (например, переменная count), по ним строится экран'), M('HTML тег', 'HTML-тег'), M('Сервер', 'Сервер')], a: 1},
      {q: M('Эмне үчүн <code>render()</code> өзүнчө функция?', 'Почему <code>render()</code> – отдельная функция?'), o: [M('Экранды жаңылоо бир жерде жазылып, ар бир өзгөрүүдөн кийин аны гана чакырабыз', 'Обновление экрана описано в одном месте, и после каждого изменения вызываем только её'), M('JavaScript талап кылат', 'Этого требует JavaScript'), M('Тезирээк иштейт', 'Работает быстрее'), M('localStorage үчүн гана', 'Только для localStorage')], a: 0},
      {q: M('<code>Number()</code> эмне үчүн колдонулат?', 'Зачем используется <code>Number()</code>?'), o: [M('Санды сапка айлантуу үчүн', 'Чтобы превратить число в строку'), M('localStorage сактаган сапты (<code>"5"</code>) санга айлантуу үчүн, болбосо "5" + 1 = "51"', 'Чтобы превратить строку из localStorage (<code>"5"</code>) в число, иначе "5" + 1 = "51"'), M('Кокус сан алуу үчүн', 'Чтобы получить случайное число'), M('Керек эмес', 'Не нужен')], a: 1},
      {q: M('Бет жаңыланганда маани кантип сакталат?', 'Как значение сохраняется при обновлении страницы?'), o: [M('Өзгөрмөлөр өзү сакталат', 'Переменные сохраняются сами'), M('Ар бир өзгөрүүдө localStorage.setItem менен жазып, баштаганда getItem менен окуйбуз', 'При каждом изменении пишем через localStorage.setItem, при запуске читаем через getItem'), M('Cookie аркылуу гана', 'Только через cookie'), M('Сакталбайт', 'Не сохраняется')], a: 1}
    ]
  },
  /* ======================= 2 ======================= */
  {
    id: 'l2', short: M('3-долбоор: Todo App', 'Проект 3: Todo App'), day: M('Жума', 'Пятница'), date: '18.12.2026', pair: M('1-пара', '1-я пара'), kind: M('Практикалык иш №12', 'Практическая работа №12'),
    title: M('3-ДОЛБООР. JavaScriptте Todo App', 'ПРОЕКТ 3. Todo App на JavaScript'),
    goal: M('JavaScript менен Todo App түзүү: кошуу, өчүрүү, белгилөө, фильтр, сактоо (CRUD).', 'Создать Todo App на JavaScript: добавление, удаление, отметка, фильтр, сохранение (CRUD).'),
    taskLead: M('Тапшырмада көрсөтүлгөн <b>id</b> жана <b>класстарды</b> так колдонуңуз – система тиркемени ошол аттар менен «колдонуп» текшерет.', 'Используйте точно те <b>id</b> и <b>классы</b>, что указаны в задании – система «пользуется» приложением по этим именам.'),
    theory: `
<p>${M('<b>CRUD</b> – Create (кошуу), Read (окуу/чыгаруу), Update (өзгөртүү), Delete (өчүрүү). Тапшырма – <code>{ id, text, done }</code> объектиси, тизме – массив.', '<b>CRUD</b> – Create (создание), Read (чтение/вывод), Update (изменение), Delete (удаление). Задача – объект <code>{ id, text, done }</code>, список – массив.')}</p>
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
<h3>${M('render(): createElement жана textContent', 'render(): createElement и textContent')}</h3>
<pre>function render() {
  list.innerHTML = "";
  for (const t of tasks) {
    const li = document.createElement("li");
    li.classList.toggle("done", t.done);
    const span = document.createElement("span");
    span.className = "text";
    span.textContent = t.text;          // ${M('XSS\'тен коргойт!', 'защищает от XSS!')}
    // ${M('+ checkbox (change → toggle) жана button.del (click → remove)', '+ checkbox (change → toggle) и button.del (click → remove)')}
    li.append(span);
    list.append(li);
  }
}</pre>
<p>${M('<b>innerHTML\'дин коркунучу:</b> колдонуучу <code>&lt;img src=x onerror=alert(1)&gt;</code> жазса, ал код катары иштеп кетет (XSS). <code>textContent</code> аны жөн гана текст катары көрсөтөт.', '<b>Опасность innerHTML:</b> если пользователь введёт <code>&lt;img src=x onerror=alert(1)&gt;</code>, это выполнится как код (XSS). <code>textContent</code> покажет это просто как текст.')}</p>
<h3>${M('Талаптар (id жана класстар)', 'Требования (id и классы)')}</h3>
<ul>
<li>${M('<code>form#form</code> ичинде <code>input#text</code> жана кошуу баскычы; <code>ul#list</code> – тизме.', 'Внутри <code>form#form</code> – <code>input#text</code> и кнопка добавления; <code>ul#list</code> – список.')}</li>
<li>${M('Ар бир <code>li</code>: <code>span.text</code>, <code>input[type=checkbox]</code> (белгилөө), <code>button.del</code> (өчүрүү); аткарылганда <code>li.done</code>.', 'Каждый <code>li</code>: <code>span.text</code>, <code>input[type=checkbox]</code> (отметка), <code>button.del</code> (удаление); выполненная – <code>li.done</code>.')}</li>
<li>${M('Фильтр баскычтары: <code>data-filter="all"</code>, <code>"active"</code>, <code>"done"</code>.', 'Кнопки фильтра: <code>data-filter="all"</code>, <code>"active"</code>, <code>"done"</code>.')}</li>
<li>${M('Кошумча: <code>#left</code> – аткарыла элек тапшырмалардын саны; <code>span.text</code> эки жолу басылганда (<code>dblclick</code>) <code>input.edit</code> пайда болуп, Enter менен сакталат.', 'Дополнительно: <code>#left</code> – число невыполненных задач; при двойном клике (<code>dblclick</code>) по <code>span.text</code> появляется <code>input.edit</code>, сохранение по Enter.')}</li>
</ul>
<div class="note">${M('<code>submit</code> окуясында <code>e.preventDefault()</code> унутпаңыз – болбосо бет кайра жүктөлөт.', 'Не забудьте <code>e.preventDefault()</code> в событии <code>submit</code> – иначе страница перезагрузится.')}</div>`,
    ws: {
      lsKeys: ['tasks', 'filter'],
      starter: {
        html: `<div class="app">
  <h1>Todo App</h1>
  <form id="form">
    <input id="text" placeholder="${M('Жаңы тапшырма...', 'Новая задача...')}" autocomplete="off">
    <button>${M('Кошуу', 'Добавить')}</button>
  </form>
  <!-- ${M('Фильтр: data-filter="all" / "active" / "done" баскычтары', 'Фильтр: кнопки data-filter="all" / "active" / "done"')} -->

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
  // ${M('createElement менен li, span.text, checkbox жана button.del чыгарыңыз', 'выведите через createElement li, span.text, checkbox и button.del')}
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  // ${M('бош текстти өткөрбөңүз, тапшырманы кошуп, inputту тазалаңыз', 'не пропускайте пустой текст, добавьте задачу и очистите input')}
});

render();
`
      }
    },
    tasks: [
      {id: 'html', text: M('HTML: <code>form#form</code>, <code>input#text</code>, <code>ul#list</code> жана үч фильтр баскычы (<code>data-filter</code>: all, active, done).', 'HTML: <code>form#form</code>, <code>input#text</code>, <code>ul#list</code> и три кнопки фильтра (<code>data-filter</code>: all, active, done).'), check: async t => {
        t.need('form#form', M('Форма', 'Форма')); t.need('#form #text', M('Форма ичиндеги input#text', 'input#text внутри формы')); t.need('ul#list', M('Тизме ul#list', 'Список ul#list'));
        for (const f of ['all', 'active', 'done']) t.need(`[data-filter="${f}"]`, M(`«${f}» фильтр баскычы`, `Кнопка фильтра «${f}»`));
        return true; }},
      {id: 'add', text: M('Кошуу: <code>submit</code> окуясында тапшырма тизмеге кошулат, input тазаланат, <b>бош текст</b> кошулбайт.', 'Добавление: по событию <code>submit</code> задача добавляется в список, input очищается, <b>пустой текст</b> не добавляется.'), check: async t => {
        await addTodo(t, 'Сабак окуу');
        const li = t.$$('#list li'); expectEq(li.length, 1, M('Бир тапшырма кошкондон кийин li саны', 'Число li после добавления одной задачи'));
        if (!liText(li[0]).includes('Сабак окуу')) return M('li ичинде тапшырманын тексти жок.', 'В li нет текста задачи.');
        if (t.$('#text').value !== '') return M('Кошкондон кийин input тазаланышы керек.', 'После добавления input должен очищаться.');
        await addTodo(t, '    ');
        expectEq(t.$$('#list li').length, 1, M('Бош текст жөнөтүлгөндө li саны', 'Число li после отправки пустого текста'));
        if (t.errors().length) return M('JS катасы: ', 'Ошибка JS: ') + t.errors()[0];
        return true; }},
      {id: 'xss', text: M('render(): элементтер <code>createElement</code> жана <code>textContent</code> менен түзүлөт – <code>&lt;b&gt;</code> сыяктуу HTML код болуп иштебейт.', 'render(): элементы создаются через <code>createElement</code> и <code>textContent</code> – HTML вроде <code>&lt;b&gt;</code> не выполняется как код.'), check: async t => {
        await addTodo(t, '<b>XSS</b>');
        const li = t.$('#list li'); if (!li) return M('Тапшырма кошулган жок.', 'Задача не добавлена.');
        if (li.querySelector('b')) return M('Текст HTML болуп иштеп кетти (innerHTML)! textContent колдонуңуз.', 'Текст выполнился как HTML (innerHTML)! Используйте textContent.');
        if (!liText(li).includes('<b>XSS</b>')) return M('Текст өзгөрүп кетти: <b>XSS</b> так ошондой көрүнүшү керек.', 'Текст изменился: <b>XSS</b> должен отображаться именно так.');
        if (!li.querySelector('.text')) return M('Тексттин span\'ине text классын бериңиз: span.className = "text".', 'Дайте span с текстом класс text: span.className = "text".');
        return true; }},
      {id: 'crud', text: M('Белгилөө жана өчүрүү: checkbox басылганда <code>li.done</code> болот, <code>button.del</code> тапшырманы өчүрөт.', 'Отметка и удаление: при клике по checkbox появляется <code>li.done</code>, <code>button.del</code> удаляет задачу.'), check: async t => {
        await addTodo(t, 'Биринчи'); await addTodo(t, 'Экинчи');
        let li = t.$$('#list li'); expectEq(li.length, 2, M('Эки тапшырмадан кийин li саны', 'Число li после двух задач'));
        const cb = li[0].querySelector('input[type=checkbox]'); if (!cb) return M('li ичинде input[type=checkbox] жок.', 'В li нет input[type=checkbox].');
        await t.click(cb);
        li = t.$$('#list li');
        const first = li.find(x => liText(x).includes('Биринчи'));
        if (!first || !first.classList.contains('done')) return M('Белгиленген тапшырманын li\'сине done классы кошулган жок.', 'У li отмеченной задачи не появился класс done.');
        const second = li.find(x => liText(x).includes('Экинчи')), del = second && second.querySelector('button.del');
        if (!del) return M('li ичинде button.del жок.', 'В li нет button.del.');
        await t.click(del);
        li = t.$$('#list li'); expectEq(li.length, 1, M('Өчүргөндөн кийин li саны', 'Число li после удаления'));
        if (!liText(li[0]).includes('Биринчи')) return M('Туура эмес тапшырма өчүп кетти.', 'Удалена не та задача.');
        return true; }},
      {id: 'filter', text: M('«Баары / Активдүү / Аткарылган» фильтри: тиешелүү тапшырмалар гана көрүнөт.', 'Фильтр «Все / Активные / Выполненные»: видны только соответствующие задачи.'), check: async t => {
        await addTodo(t, 'Бир'); await addTodo(t, 'Эки'); await addTodo(t, 'Үч');
        const cb = t.$$('#list li')[1].querySelector('input[type=checkbox]'); if (!cb) return M('checkbox жок.', 'Нет checkbox.'); await t.click(cb);
        await t.click('[data-filter="active"]'); expectEq(shown(t).length, 2, M('«Активдүү» фильтринде көрүнгөн li', 'Видимых li в фильтре «active»'));
        if (shown(t).some(x => liText(x).includes('Эки'))) return M('«Активдүү» фильтринде аткарылган тапшырма көрүнбөшү керек.', 'В фильтре «active» не должна быть видна выполненная задача.');
        await t.click('[data-filter="done"]'); expectEq(shown(t).length, 1, M('«Аткарылган» фильтринде көрүнгөн li', 'Видимых li в фильтре «done»'));
        await t.click('[data-filter="all"]'); expectEq(shown(t).length, 3, M('«Баары» фильтринде көрүнгөн li', 'Видимых li в фильтре «all»'));
        return true; }},
      {id: 'storage', text: M('LocalStorage: бет кайра жүктөлгөндө тапшырмалар жана алардын абалы (done) сакталат.', 'LocalStorage: после перезагрузки страницы задачи и их состояние (done) сохраняются.'), check: async t => {
        await addTodo(t, 'Сакталсын'); await addTodo(t, 'Бул да');
        const cb = t.$$('#list li')[0].querySelector('input[type=checkbox]'); if (cb) await t.click(cb);
        await t.reload();
        const li = t.$$('#list li'); expectEq(li.length, 2, M('Кайра жүктөлгөндөн кийин li саны', 'Число li после перезагрузки'));
        if (li.filter(x => x.classList.contains('done')).length !== 1) return M('Кайра жүктөлгөндөн кийин done абалы сакталган жок.', 'После перезагрузки состояние done не сохранилось.');
        const cb2 = li.find(x => x.classList.contains('done')).querySelector('input[type=checkbox]');
        if (cb2 && !cb2.checked) return M('Аткарылган тапшырманын checkbox\'у белгиленген (checked) болушу керек.', 'Checkbox выполненной задачи должен быть отмечен (checked).');
        return true; }},
      {id: 'json', text: M('Маалымат <code>localStorage</code>\'тин <code>"tasks"</code> ачкычында JSON массив катары сакталат: ар биринде <code>id</code>, <code>text</code>, <code>done</code>.', 'Данные хранятся в <code>localStorage</code> под ключом <code>"tasks"</code> как JSON-массив: у каждой задачи <code>id</code>, <code>text</code>, <code>done</code>.'), check: async t => {
        await addTodo(t, 'JSON');
        let arr; try { arr = JSON.parse(localStorage.getItem('tasks')); } catch (e) { return M('"tasks" ачкычында туура JSON жок.', 'В ключе "tasks" некорректный JSON.'); }
        if (!Array.isArray(arr) || arr.length !== 1) return M('"tasks" – бир тапшырмасы бар массив болушу керек.', '"tasks" должен быть массивом с одной задачей.');
        const o = arr[0];
        if (!('id' in o) || o.text !== 'JSON' || o.done !== false) return M('Тапшырма {id, text: "JSON", done: false} түрүндө болушу керек. Азыр: ', 'Задача должна иметь вид {id, text: "JSON", done: false}. Сейчас: ') + JSON.stringify(o);
        return true; }},
      {id: 'left', extra: true, text: M('Эсептегич: <code>#left</code> аткарыла элек тапшырмалардын санын көрсөтөт.', 'Счётчик: <code>#left</code> показывает число невыполненных задач.'), check: async t => {
        t.need('#left', M('Эсептегич #left', 'Счётчик #left'));
        await addTodo(t, 'a'); await addTodo(t, 'b'); await addTodo(t, 'c');
        if (!/\b3\b/.test(t.text('#left'))) return M(`3 активдүү тапшырмада #left "${t.text('#left')}" көрсөтүп жатат.`, `При 3 активных задачах #left показывает "${t.text('#left')}".`);
        await t.click(t.$$('#list li')[0].querySelector('input[type=checkbox]'));
        if (!/\b2\b/.test(t.text('#left'))) return M(`Бирөө белгиленгенде #left 2 көрсөтүшү керек ("${t.text('#left')}").`, `Когда одна отмечена, #left должен показывать 2 ("${t.text('#left')}").`);
        return true; }},
      {id: 'edit', extra: true, text: M('Оңдоо: <code>span.text</code> эки жолу басылганда <code>input.edit</code> чыгат, Enter басканда жаңы текст сакталат.', 'Редактирование: при двойном клике по <code>span.text</code> появляется <code>input.edit</code>, по Enter новый текст сохраняется.'), check: async t => {
        await addTodo(t, 'Эски');
        const sp = t.$('#list li .text'); if (!sp) return M('span.text жок.', 'Нет span.text.');
        await t.dbl(sp);
        const ed = t.$('#list input.edit'); if (!ed) return M('dblclick\'тен кийин input.edit пайда болгон жок.', 'После dblclick не появился input.edit.');
        ed.value = 'Жаңы'; ed.dispatchEvent(new t.win.Event('input', {bubbles: true}));
        await t.key(ed, 'Enter');
        if (!t.$$('#list li').some(x => liText(x) === 'Жаңы')) return M('Enter басылгандан кийин текст жаңыланган жок.', 'После Enter текст не обновился.');
        const arr = JSON.parse(localStorage.getItem('tasks') || '[]');
        if (!arr.some(x => x.text === 'Жаңы')) return M('Оңдолгон текст localStorage\'ке сакталган жок.', 'Исправленный текст не сохранился в localStorage.');
        return true; }}
    ],
    quiz: [
      {q: M('<b>CRUD</b> эмнени билдирет?', 'Что означает <b>CRUD</b>?'), o: [M('Create, Read, Update, Delete – маалымат менен төрт негизги иш', 'Create, Read, Update, Delete – четыре основные операции с данными'), 'CSS, React, URL, DOM', M('Кодду көчүрүү', 'Копирование кода'), M('Серверди өчүрүү', 'Выключение сервера')], a: 0},
      {q: M('Ар бир тапшырмага <code>id</code> эмне үчүн керек?', 'Зачем каждой задаче <code>id</code>?'), o: [M('Кооздук үчүн', 'Для красоты'), M('Тексттери бирдей болсо да, так кайсы тапшырманы өчүрүү/белгилөө керектигин билүү үчүн', 'Чтобы точно знать, какую задачу удалить/отметить, даже если тексты одинаковые'), M('Сорттоо үчүн гана', 'Только для сортировки'), M('Керек эмес', 'Не нужен')], a: 1},
      {q: M('Бул жерде <code>filter</code> жана <code>map</code> кандай милдет аткарат?', 'Какую роль здесь выполняют <code>filter</code> и <code>map</code>?'), o: [M('filter – өчүрүү (керектүүлөрүн калтыруу), map – бирөөнүн done абалын өзгөртүп, жаңы массив түзүү', 'filter – удаление (оставляем нужные), map – меняем done у одной задачи и создаём новый массив'), M('Экөө тең сорттойт', 'Оба сортируют'), M('filter – CSS фильтри', 'filter – CSS-фильтр'), M('map – карта көрсөтөт', 'map – показывает карту')], a: 0},
      {q: M('<code>innerHTML</code>\'дин коркунучу эмнеде?', 'В чём опасность <code>innerHTML</code>?'), o: [M('Жай иштейт', 'Работает медленно'), M('Колдонуучу жазган текст HTML/JS код катары иштеп кетиши мүмкүн (XSS)', 'Текст пользователя может выполниться как HTML/JS-код (XSS)'), M('Кыргыз тамгаларын көрсөтпөйт', 'Не показывает кириллицу'), M('Коркунучу жок', 'Опасности нет')], a: 1}
    ]
  }]
};
