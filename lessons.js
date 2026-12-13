/* Web-тиркемелерди иштеп чыгуу (Frontend: HTML жана CSS) · ПОВ-1-25 · 17, 18-декабрь 2026
   Эки тилде: M('кыргызча', 'по-русски').
   Тапшырмалар көрүнбөгөн iframe'де автоматтык түрдө текшерилет: DOM, браузер эсептеген стилдер,
   форманын валидациясы жана ар кандай экран кеңдиги (адаптив). */
const noComments = s => String(s || '').replace(/<!--[\s\S]*?-->/g, '');
const CONTROLS = 'input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=reset]):not([type=image]), select, textarea';

/* Форманын бардык милдеттүү талааларын туура маани менен толтуруу (студент кошкон кошумча талаалар үчүн) */
function fillValid(form) {
  for (const el of form.querySelectorAll(CONTROLS)) {
    const ty = (el.type || '').toLowerCase();
    if (ty === 'checkbox') { el.checked = true; continue; }
    if (ty === 'radio') { const g = form.querySelectorAll(`input[type=radio][name="${el.name}"]`); if (![...g].some(r => r.checked)) g[0].checked = true; continue; }
    if (el.tagName === 'SELECT') { const o = [...el.options].find(o => o.value && !o.disabled); if (o) el.value = o.value; continue; }
    if (ty === 'email') { el.value = 'aibek@mail.kg'; continue; }
    if (ty === 'number' || ty === 'range') { el.value = el.min || '18'; continue; }
    if (ty === 'date') { el.value = '2008-05-10'; continue; }
    if (ty === 'tel') { el.value = '+996700123456'; continue; }
    if (ty === 'url') { el.value = 'https://example.kg'; continue; }
    if (ty === 'color') continue;
    el.value = el.minLength > 0 ? 'Айбек123456'.padEnd(el.minLength, 'x') : 'Айбек Асанов';
  }
}
const sameRow = els => els.length > 1 && els.every(e => Math.abs(e.getBoundingClientRect().top - els[0].getBoundingClientRect().top) < 3);
const firstRowCount = els => { if (!els.length) return 0; const top = Math.min(...els.map(e => e.getBoundingClientRect().top)); return els.filter(e => Math.abs(e.getBoundingClientRect().top - top) < 3).length; };

window.COURSE = {
  key: 'web25h',
  topic: 'Web-тиркемелер (Frontend)',
  title: M('Web-тиркемелерди иштеп чыгуу', 'Разработка Web-приложений'),
  sub: M('Frontendке басым: 17 жана 18-декабрдагы 2 сабак – HTML (структура, семантика, формалар) жана CSS (box model, Flexbox, Grid, адаптив). Кодду ушул жерде жазасыз, система баракты браузерде ачып, ар бир талапты өзү текшерип баалайт. 2-сабак 1-сабак аткарылганда ачылат.',
    'Упор на Frontend: 2 урока 17 и 18 декабря – HTML (структура, семантика, формы) и CSS (box model, Flexbox, Grid, адаптивность). Вы пишете код прямо здесь, система открывает страницу в браузере, сама проверяет каждое требование и ставит оценку. Урок 2 открывается после выполнения урока 1.'),
  lessons: [
  /* ======================= 1: HTML ======================= */
  {
    id: 'l1', short: M('HTML жана формалар', 'HTML и формы'), day: M('Бейшемби', 'Четверг'), date: '17.12.2026', pair: M('3-пара', '3-я пара'), kind: M('Практикалык иш №11', 'Практическая работа №11'),
    title: M('HTML негиздери: структура, семантика жана формалар', 'Основы HTML: структура, семантика и формы'),
    goal: M('Туура HTML документ түзүү, семантикалык тегдерди, шилтемелерди, сүрөттөрдү, тизмелерди, таблицаны жана текшерүүсү бар каттоо формасын колдонуу.',
      'Создать корректный HTML-документ, использовать семантические теги, ссылки, изображения, списки, таблицу и форму регистрации с проверкой.'),
    taskLead: M('Бир барактуу «Студенттин барагын» жазасыз: өзүңүз жөнүндө, сабактарыңыз, расписание жана каттоо формасы. Кодду <b>index.html</b> өтмөгүндө жазыңыз (каалсаңыз <b>style.css</b>те жасалгалаңыз), анан <b>«Текшерүү»</b> басыңыз.',
      'Вы пишете одностраничную «Страницу студента»: о себе, ваши предметы, расписание и форма регистрации. Пишите код во вкладке <b>index.html</b> (при желании оформите в <b>style.css</b>), затем нажмите <b>«Проверить»</b>.'),
    theory: `
<p>${M('<b>HTML</b> барактын <b>структурасын</b> жана <b>маанисин</b> сүрөттөйт, <b>CSS</b> – көрүнүшүн, <b>JavaScript</b> – кыймылын. Frontend ушул үчөөнөн турат.', '<b>HTML</b> описывает <b>структуру</b> и <b>смысл</b> страницы, <b>CSS</b> – внешний вид, <b>JavaScript</b> – поведение. Frontend состоит из этих трёх частей.')}</p>
<h3>${M('Документтин каркасы', 'Каркас документа')}</h3>
<pre>&lt;!DOCTYPE html&gt;
&lt;html lang="${M('ky', 'ru')}"&gt;
&lt;head&gt;
  &lt;meta charset="utf-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;
  &lt;title&gt;${M('Айбектин барагы', 'Страница Айбека')}&lt;/title&gt;
  &lt;link rel="stylesheet" href="style.css"&gt;
&lt;/head&gt;
&lt;body&gt; ... &lt;/body&gt;
&lt;/html&gt;</pre>
<h3>${M('Семантикалык тегдер', 'Семантические теги')}</h3>
<p>${M('<code>&lt;div&gt;</code> эч нерсе билдирбейт. Семантикалык тегдер браузерге, издөө системаларына жана экран окугучтарга (көзү начар көргөндөр үчүн) бөлүктүн маанисин айтат:', '<code>&lt;div&gt;</code> ничего не означает. Семантические теги сообщают браузеру, поисковикам и экранным дикторам (для незрячих) смысл блока:')}</p>
<pre>&lt;header&gt; &lt;h1&gt;…&lt;/h1&gt; &lt;nav&gt;…&lt;/nav&gt; &lt;/header&gt;
&lt;main&gt;
  &lt;section id="about"&gt; &lt;h2&gt;${M('Мен жөнүндө', 'Обо мне')}&lt;/h2&gt; … &lt;/section&gt;
  &lt;section id="subjects"&gt; &lt;h2&gt;${M('Сабактарым', 'Мои предметы')}&lt;/h2&gt; … &lt;/section&gt;
&lt;/main&gt;
&lt;footer&gt;© 2026&lt;/footer&gt;</pre>
<p>${M('Баракта <b>бир гана</b> <code>&lt;h1&gt;</code> болот, бөлүмдөр <code>&lt;h2&gt;</code> менен башталат.', 'На странице <b>один</b> <code>&lt;h1&gt;</code>, разделы начинаются с <code>&lt;h2&gt;</code>.')}</p>
<h3>${M('Шилтемелер жана сүрөттөр', 'Ссылки и изображения')}</h3>
<pre>&lt;a href="#about"&gt;${M('Мен жөнүндө', 'Обо мне')}&lt;/a&gt;                     &lt;!-- ${M('барактын ичиндеги id\'ге', 'к id на этой же странице')} --&gt;
&lt;a href="https://github.com" target="_blank" rel="noopener"&gt;GitHub&lt;/a&gt;
&lt;img src="photo.jpg" alt="${M('Айбектин сүрөтү', 'Фото Айбека')}" width="200"&gt;</pre>
<p>${M('<code>alt</code> – сүрөт жүктөлбөсө же экран окугуч үчүн текст. <code>rel="noopener"</code> – жаңы өтмөктө ачылган сайт сиздин баракты башкара албашы үчүн.', '<code>alt</code> – текст, если изображение не загрузилось, и для экранного диктора. <code>rel="noopener"</code> – чтобы сайт в новой вкладке не мог управлять вашей страницей.')}</p>
<h3>${M('Тизмелер жана таблица', 'Списки и таблица')}</h3>
<pre>&lt;ul&gt; &lt;li&gt;HTML&lt;/li&gt; &lt;li&gt;CSS&lt;/li&gt; &lt;li&gt;JavaScript&lt;/li&gt; &lt;/ul&gt;

&lt;table&gt;
  &lt;thead&gt; &lt;tr&gt; &lt;th&gt;${M('Күн', 'День')}&lt;/th&gt; &lt;th&gt;${M('Сабак', 'Предмет')}&lt;/th&gt; &lt;/tr&gt; &lt;/thead&gt;
  &lt;tbody&gt;
    &lt;tr&gt; &lt;td&gt;${M('Дүйшөмбү', 'Понедельник')}&lt;/td&gt; &lt;td&gt;${M('Алгоритмдештирүү', 'Алгоритмизация')}&lt;/td&gt; &lt;/tr&gt;
    &lt;tr&gt; &lt;td&gt;${M('Бейшемби', 'Четверг')}&lt;/td&gt; &lt;td&gt;Web&lt;/td&gt; &lt;/tr&gt;
  &lt;/tbody&gt;
&lt;/table&gt;</pre>
<h3>${M('Формалар', 'Формы')}</h3>
<pre>&lt;form&gt;
  &lt;label for="name"&gt;${M('Аты-жөнү', 'ФИО')}&lt;/label&gt;
  &lt;input id="name" name="name" type="text" required&gt;

  &lt;label for="email"&gt;Email&lt;/label&gt;
  &lt;input id="email" name="email" type="email" required&gt;

  &lt;label for="password"&gt;${M('Сырсөз', 'Пароль')}&lt;/label&gt;
  &lt;input id="password" name="password" type="password" minlength="6" required&gt;

  &lt;label for="group"&gt;${M('Тайпа', 'Группа')}&lt;/label&gt;
  &lt;select id="group" name="group"&gt; &lt;option&gt;ПОВ-1-25&lt;/option&gt; &lt;/select&gt;

  &lt;button type="submit"&gt;${M('Катталуу', 'Зарегистрироваться')}&lt;/button&gt;
&lt;/form&gt;</pre>
<ul>
<li>${M('<code>&lt;label for="id"&gt;</code> талаа менен байланышат: жазууну басканда талаа тандалат, экран окугуч талаанын атын окуйт.', '<code>&lt;label for="id"&gt;</code> связывается с полем: клик по подписи выбирает поле, экранный диктор читает его название.')}</li>
<li>${M('<b>Браузердин текшерүүсү</b> (валидация): <code>required</code> – милдеттүү, <code>type="email"</code> – email форматы, <code>minlength="6"</code> – эң аз узундук. Ката болсо форма жөнөтүлбөйт.', '<b>Проверка браузером</b> (валидация): <code>required</code> – обязательное, <code>type="email"</code> – формат email, <code>minlength="6"</code> – минимальная длина. При ошибке форма не отправится.')}</li>
<li>${M('Радио-баскычтар бир топто болушу үчүн <code>name</code>\'и бирдей болот; топту <code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code> менен ороп коюу туура.', 'Радиокнопки одной группы имеют одинаковый <code>name</code>; группу правильно обернуть в <code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code>.')}</li>
</ul>
<div class="note">${M('Текшерүү (F12 → Elements) менен баракыңыздын DOM дарагын карап көрүңүз. Даяр болгондо барагыңызды GitHub Pages\'ке жарыялаңыз.', 'Посмотрите DOM-дерево страницы через F12 → Elements. Когда будет готово, опубликуйте страницу на GitHub Pages.')}</div>`,
    ws: {
      files: ['html', 'css'],
      starter: {
        html: `<!-- 1. ${M('Документтин каркасын жазыңыз', 'Напишите каркас документа')}: DOCTYPE, html (lang), head (meta charset, title), body -->
<!-- 2. ${M('Семантика', 'Семантика')}: header (h1 + nav), main (${M('жок дегенде 2 section, ар биринде h2', 'минимум 2 section, в каждом h2')}), footer -->
<!-- 3. ${M('nav ичинде бөлүмдөрдүн id\'лерине 3 шилтеме', 'в nav 3 ссылки на id разделов')}: <a href="#about">…</a> -->
<!-- 4. ${M('alt менен сүрөт жана target="_blank" rel="noopener" менен тышкы шилтеме', 'изображение с alt и внешняя ссылка с target="_blank" rel="noopener"')} -->
<!-- 5. ${M('Тизме (ul/ol, ≥ 3 li) жана таблица (thead > th, tbody ≥ 2 сап)', 'Список (ul/ol, ≥ 3 li) и таблица (thead > th, tbody ≥ 2 строки)')} -->
<!-- 6–7. ${M('Каттоо формасы', 'Форма регистрации')}: name="name", name="email", name="password", select ${M('же', 'или')} textarea, button type="submit" -->

`,
        css: `/* ${M('Каалсаңыз барагыңызды жасалгалаңыз (бул сабакта CSS бааланбайт)', 'При желании оформите страницу (в этом уроке CSS не оценивается)')} */
body {
  font-family: system-ui, sans-serif;
  max-width: 760px;
  margin: 0 auto;
  padding: 16px;
}
`
      }
    },
    tasks: [
      {id: 'doc', text: M('Документтин каркасы: <code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;html lang="…"&gt;</code>, <code>&lt;meta charset="utf-8"&gt;</code> жана бош эмес <code>&lt;title&gt;</code>.', 'Каркас документа: <code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;html lang="…"&gt;</code>, <code>&lt;meta charset="utf-8"&gt;</code> и непустой <code>&lt;title&gt;</code>.'), check: async t => {
        const h = noComments(t.code.html);
        if (!/<!doctype\s+html\s*>/i.test(h)) return M('<!DOCTYPE html> жок – ал документтин биринчи сабы болушу керек.', 'Нет <!DOCTYPE html> – он должен быть первой строкой документа.');
        if (!/<html[^>]*\slang\s*=\s*["']?[a-z]{2}/i.test(h)) return M('<html> тегинде lang атрибуту жок: <html lang="ky">', 'У тега <html> нет атрибута lang: <html lang="ru">');
        if (!/<meta[^>]*charset\s*=\s*["']?utf-8/i.test(h)) return M('<head> ичинде <meta charset="utf-8"> жок.', 'В <head> нет <meta charset="utf-8">.');
        if (!t.doc.title.trim()) return M('<title> жок же бош – барактын аталышын жазыңыз.', '<title> отсутствует или пуст – напишите заголовок страницы.');
        return true; }},
      {id: 'sem', text: M('Семантика: <code>header</code> (ичинде <code>h1</code> жана <code>nav</code>), <code>main</code> (жок дегенде 2 <code>section</code>, ар биринде <code>h2</code>), <code>footer</code>. Баракта бир гана <code>h1</code>.', 'Семантика: <code>header</code> (внутри <code>h1</code> и <code>nav</code>), <code>main</code> (минимум 2 <code>section</code>, в каждом <code>h2</code>), <code>footer</code>. На странице только один <code>h1</code>.'), check: async t => {
        for (const s of ['header', 'main', 'footer']) t.need(s, `<${s}>`);
        if (!t.$('header h1')) return M('<header> ичинде <h1> жок.', 'Внутри <header> нет <h1>.');
        if (!t.$('header nav')) return M('<header> ичинде <nav> жок.', 'Внутри <header> нет <nav>.');
        const h1 = t.$$('h1').length; if (h1 !== 1) return M(`Баракта ${h1} <h1> бар – бир гана болушу керек.`, `На странице ${h1} <h1> – должен быть ровно один.`);
        const secs = t.$$('main section');
        if (secs.length < 2) return M(`<main> ичинде ${secs.length} <section> бар, жок дегенде 2 керек.`, `Внутри <main> ${secs.length} <section>, нужно минимум 2.`);
        if (secs.some(s => !s.querySelector('h2'))) return M('Ар бир <section> өзүнүн <h2> аталышы менен башталышы керек.', 'Каждый <section> должен начинаться со своего заголовка <h2>.');
        return true; }},
      {id: 'nav', text: M('Навигация: <code>nav</code> ичинде жок дегенде 3 шилтеме барактын бөлүмдөрүнө (<code>href="#about"</code>) алып барат – ар бир <code>#id</code> баракта бар.', 'Навигация: в <code>nav</code> минимум 3 ссылки на разделы страницы (<code>href="#about"</code>) – каждый <code>#id</code> существует на странице.'), check: async t => {
        const a = t.$$('nav a[href^="#"]').filter(x => x.getAttribute('href').length > 1);
        if (a.length < 3) return M(`nav ичинде бөлүмдөргө ${a.length} шилтеме бар, жок дегенде 3 керек (href="#id").`, `В nav ${a.length} ссылок на разделы, нужно минимум 3 (href="#id").`);
        const bad = a.filter(x => !t.doc.getElementById(decodeURIComponent(x.getAttribute('href').slice(1))));
        if (bad.length) return M(`Бул шилтемелердин бөлүмү жок: ${bad.map(x => x.getAttribute('href')).join(', ')} – section\'го ошол id\'ни бериңиз.`, `Для этих ссылок нет раздела: ${bad.map(x => x.getAttribute('href')).join(', ')} – дайте section такой id.`);
        return true; }},
      {id: 'media', text: M('Сүрөт <code>&lt;img&gt;</code> (<code>src</code> жана мааниси бар <code>alt</code>) жана жаңы өтмөктө ачылуучу тышкы шилтеме: <code>target="_blank" rel="noopener"</code>.', 'Изображение <code>&lt;img&gt;</code> (<code>src</code> и осмысленный <code>alt</code>) и внешняя ссылка, открывающаяся в новой вкладке: <code>target="_blank" rel="noopener"</code>.'), check: async t => {
        const imgs = t.$$('img');
        if (!imgs.length) return M('Баракта <img> жок.', 'На странице нет <img>.');
        if (imgs.some(i => !i.getAttribute('src'))) return M('Ар бир <img>\'де src болушу керек.', 'У каждого <img> должен быть src.');
        if (imgs.some(i => !(i.getAttribute('alt') || '').trim())) return M('Ар бир <img>\'де сүрөттү сүрөттөгөн alt болушу керек.', 'У каждого <img> должен быть alt, описывающий изображение.');
        const ext = t.$$('a[href^="http"]');
        if (!ext.length) return M('Тышкы шилтеме жок (href="https://...").', 'Нет внешней ссылки (href="https://...").');
        const nb = ext.find(x => x.target === '_blank');
        if (!nb) return M('Тышкы шилтеме жаңы өтмөктө ачылсын: target="_blank".', 'Внешняя ссылка должна открываться в новой вкладке: target="_blank".');
        if (!/noopener|noreferrer/.test(nb.rel)) return M('target="_blank" менен бирге rel="noopener" жазыңыз.', 'Вместе с target="_blank" укажите rel="noopener".');
        return true; }},
      {id: 'lists', text: M('Тизме (<code>ul</code> же <code>ol</code>, жок дегенде 3 <code>li</code>) жана таблица: <code>thead</code> ичинде <code>th</code>, <code>tbody</code> ичинде жок дегенде 2 сап.', 'Список (<code>ul</code> или <code>ol</code>, минимум 3 <code>li</code>) и таблица: <code>th</code> внутри <code>thead</code>, минимум 2 строки в <code>tbody</code>.'), check: async t => {
        const lists = t.$$('main ul, main ol');
        if (!lists.some(l => l.querySelectorAll(':scope > li').length >= 3)) return M('<main> ичинде жок дегенде 3 <li>\'си бар <ul> же <ol> жок.', 'В <main> нет <ul> или <ol> минимум с 3 <li>.');
        const tb = t.$('table'); if (!tb) return M('<table> жок.', 'Нет <table>.');
        if (!tb.querySelector('thead th')) return M('Таблицанын аталыштары <thead> ичиндеги <th> менен жазылсын.', 'Заголовки таблицы должны быть <th> внутри <thead>.');
        const rows = tb.querySelectorAll('tbody tr');
        if (rows.length < 2) return M(`<tbody> ичинде ${rows.length} сап, жок дегенде 2 керек.`, `В <tbody> ${rows.length} строк, нужно минимум 2.`);
        if ([...rows].some(r => !r.querySelector('td'))) return M('tbody\'дин саптарында <td> уячалар болушу керек.', 'В строках tbody должны быть ячейки <td>.');
        return true; }},
      {id: 'form', text: M('Каттоо формасы: <code>name="name"</code> (text), <code>name="email"</code> (<code>type="email"</code>), <code>name="password"</code> (<code>type="password"</code>), <code>select</code> же <code>textarea</code>, <code>button type="submit"</code>. <b>Ар бир</b> талаанын <code>&lt;label&gt;</code>\'и бар.', 'Форма регистрации: <code>name="name"</code> (text), <code>name="email"</code> (<code>type="email"</code>), <code>name="password"</code> (<code>type="password"</code>), <code>select</code> или <code>textarea</code>, <code>button type="submit"</code>. У <b>каждого</b> поля есть <code>&lt;label&gt;</code>.'), check: async t => {
        const f = t.need('form', M('Форма', 'Форма'));
        const nm = f.querySelector('[name=name]'), em = f.querySelector('[name=email]'), pw = f.querySelector('[name=password]');
        if (!nm || nm.tagName !== 'INPUT' || nm.type !== 'text') return M('Формада <input type="text" name="name"> жок.', 'В форме нет <input type="text" name="name">.');
        if (!em || em.type !== 'email') return M('Формада <input type="email" name="email"> жок.', 'В форме нет <input type="email" name="email">.');
        if (!pw || pw.type !== 'password') return M('Формада <input type="password" name="password"> жок.', 'В форме нет <input type="password" name="password">.');
        if (!f.querySelector('select, textarea')) return M('Формага <select> же <textarea> кошуңуз.', 'Добавьте в форму <select> или <textarea>.');
        if (!f.querySelector('button:not([type]), button[type=submit], input[type=submit]')) return M('Жөнөтүү баскычы жок: <button type="submit">', 'Нет кнопки отправки: <button type="submit">');
        const noLab = [...f.querySelectorAll(CONTROLS)].filter(el => !el.labels || !el.labels.length || ![...el.labels].some(l => l.textContent.trim()));
        if (noLab.length) return M(`Бул талаалардын <label>\'и жок: ${noLab.map(el => el.name || el.id || el.type).join(', ')}. <label for="id"> жазып, талаага ошол id\'ни бериңиз.`, `У этих полей нет <label>: ${noLab.map(el => el.name || el.id || el.type).join(', ')}. Напишите <label for="id"> и дайте полю этот id.`);
        return true; }},
      {id: 'valid', text: M('Браузердин текшерүүсү: үч талаа тең <code>required</code>; туура эмес email (<code>abc</code>) жана 6 символдон кыска сырсөз (<code>minlength="6"</code>) кабыл алынбайт, туура маанилер өтөт.', 'Проверка браузером: все три поля <code>required</code>; неверный email (<code>abc</code>) и пароль короче 6 символов (<code>minlength="6"</code>) не принимаются, верные значения проходят.'), check: async t => {
        const f = t.need('form'), nm = f.querySelector('[name=name]'), em = f.querySelector('[name=email]'), pw = f.querySelector('[name=password]');
        if (!nm || !em || !pw) return M('Алгач 6-тапшырманы аткарыңыз (name, email, password талаалары).', 'Сначала выполните задание 6 (поля name, email, password).');
        for (const [el, n] of [[nm, 'name'], [em, 'email'], [pw, 'password']]) if (!el.required) return M(`${n} талаасына required атрибутун кошуңуз.`, `Добавьте атрибут required полю ${n}.`);
        fillValid(f); nm.value = ''; if (f.checkValidity()) return M('Аты бош болсо да форма өтүп жатат.', 'Форма проходит даже с пустым именем.');
        fillValid(f); em.value = 'abc'; if (f.checkValidity()) return M('email "abc" кабыл алынды – type="email" болушу керек.', 'email "abc" принят – нужен type="email".');
        /* minlength браузерде колдонуучу өзү жазганда гана текшерилет, ошондуктан атрибутту карайбыз */
        if (!(pw.minLength >= 6)) return M('Сырсөз 6 символдон кыска болбосун: password талаасына minlength="6" кошуңуз.', 'Пароль не короче 6 символов: добавьте полю password minlength="6".');
        fillValid(f); nm.value = 'Айбек Асанов'; em.value = 'aibek@mail.kg'; pw.value = 'qwerty12';
        if (!f.checkValidity()) { const bad = [...f.elements].find(e => e.willValidate && !e.checkValidity()); return M(`Туура маанилер менен да форма өтпөй жатат (${bad ? bad.name || bad.type : '?'}: ${bad ? bad.validationMessage : ''}).`, `Форма не проходит даже с верными значениями (${bad ? bad.name || bad.type : '?'}: ${bad ? bad.validationMessage : ''}).`); }
        return true; }},
      {id: 'radio', extra: true, text: M('Радио-баскычтардын тобу: <code>fieldset</code> + <code>legend</code>, ичинде <code>name</code>\'и бирдей жок дегенде 2 <code>input type="radio"</code>, ар биринин <code>label</code>\'и бар (мисалы: «Окуу формасы: күндүзгү / сырттан»).', 'Группа радиокнопок: <code>fieldset</code> + <code>legend</code>, внутри минимум 2 <code>input type="radio"</code> с одинаковым <code>name</code>, у каждой есть <code>label</code> (например: «Форма обучения: очная / заочная»).'), check: async t => {
        const fs = t.$$('form fieldset').find(x => x.querySelectorAll('input[type=radio]').length >= 2);
        if (!fs) return M('Форманын ичинде жок дегенде 2 радио-баскычы бар <fieldset> жок.', 'В форме нет <fieldset> минимум с 2 радиокнопками.');
        if (!fs.querySelector('legend') || !fs.querySelector('legend').textContent.trim()) return M('<fieldset>\'ке <legend> аталышын жазыңыз.', 'Добавьте в <fieldset> заголовок <legend>.');
        const r = [...fs.querySelectorAll('input[type=radio]')];
        if (!r[0].name || r.some(x => x.name !== r[0].name)) return M('Радио-баскычтардын name атрибуту бирдей болушу керек – ошондо бирөөсү гана тандалат.', 'У радиокнопок должен быть одинаковый name – тогда выбирается только одна.');
        if (r.some(x => !x.labels || !x.labels.length)) return M('Ар бир радио-баскычтын <label>\'и болсун.', 'У каждой радиокнопки должен быть <label>.');
        return true; }}
    ],
    quiz: [
      {q: M('Эмне үчүн <code>&lt;div&gt;</code>\'дин ордуна <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code> колдонобуз?', 'Зачем вместо <code>&lt;div&gt;</code> использовать <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>?'), o: [M('Алар өзү түстүү болот', 'Они сами по себе цветные'), M('Бөлүктүн маанисин браузерге, издөө системаларына жана экран окугучтарга айтат', 'Они сообщают смысл блока браузеру, поисковикам и экранным дикторам'), M('div эскирген, иштебейт', 'div устарел и не работает'), M('Барак тезирээк жүктөлөт', 'Страница грузится быстрее')], a: 1},
      {q: M('<code>alt</code> атрибуту эмне үчүн керек?', 'Зачем нужен атрибут <code>alt</code>?'), o: [M('Сүрөттүн өлчөмү үчүн', 'Для размера изображения'), M('Сүрөт жүктөлбөсө же экран окугуч үчүн сүрөттү сөз менен сүрөттөйт', 'Описывает изображение словами, если оно не загрузилось, и для экранного диктора'), M('Сүрөттү шилтеме кылат', 'Делает изображение ссылкой'), M('Керек эмес', 'Не нужен')], a: 1},
      {q: M('<code>&lt;label for="email"&gt;</code> кантип иштейт?', 'Как работает <code>&lt;label for="email"&gt;</code>?'), o: [M('id="email" болгон талаа менен байланышат: жазууну басса талаа тандалат', 'Связывается с полем id="email": клик по подписи выбирает поле'), M('Email жөнөтөт', 'Отправляет email'), M('Талааны жашырат', 'Скрывает поле'), M('name="email" менен гана иштейт', 'Работает только с name="email"')], a: 0},
      {q: M('Форма жөнөтүлбөй, «Заполните это поле» деп чыкты. Себеби?', 'Форма не отправляется и пишет «Заполните это поле». Почему?'), o: [M('Интернет жок', 'Нет интернета'), M('required талаа бош калган – браузер өзү текшерди', 'Поле с required осталось пустым – браузер проверил сам'), M('CSS ката', 'Ошибка в CSS'), M('Сервер иштебейт', 'Сервер не работает')], a: 1}
    ]
  },
  /* ======================= 2: CSS ======================= */
  {
    id: 'l2', short: M('CSS: Flexbox, Grid, адаптив', 'CSS: Flexbox, Grid, адаптив'), day: M('Жума', 'Пятница'), date: '18.12.2026', pair: M('1-пара', '1-я пара'), kind: M('Практикалык иш №12', 'Практическая работа №12'),
    title: M('CSS: box model, Flexbox, Grid жана адаптивдүү дизайн', 'CSS: box model, Flexbox, Grid и адаптивный дизайн'),
    goal: M('Даяр HTML баракты CSS менен жасалгалоо: өзгөрмөлөр, типографика, box model, Flexbox менен меню, Grid менен карточкалар жана телефонго ылайыкташуу.',
      'Оформить готовую HTML-страницу через CSS: переменные, типографика, box model, меню на Flexbox, карточки на Grid и адаптация под телефон.'),
    taskLead: M('<b>index.html</b> даяр – аны өзгөртпөй эле, <b>style.css</b>ти жазыңыз. Система баракты <b>375px</b> (телефон), <b>800px</b> жана <b>1100px</b> (компьютер) кеңдикте ачып текшерет.',
      '<b>index.html</b> уже готов – не меняя его, напишите <b>style.css</b>. Система откроет страницу при ширине <b>375px</b> (телефон), <b>800px</b> и <b>1100px</b> (компьютер) и проверит.'),
    theory: `
<h3>${M('Селекторлор жана каскад', 'Селекторы и каскад')}</h3>
<pre>p { … }            /* ${M('тег', 'тег')} */
.card { … }        /* ${M('класс', 'класс')} */
#main { … }        /* id */
nav a { … }        /* ${M('nav ичиндеги шилтемелер', 'ссылки внутри nav')} */
.card:hover { … }  /* ${M('чычкан үстүнө келгенде', 'при наведении мыши')} */</pre>
<p>${M('Бир элементке бир нече эреже туура келсе, <b>так</b> (specific) селектор жеңет: id &gt; класс &gt; тег; бирдей болсо – кийин жазылганы.', 'Если к элементу подходят несколько правил, побеждает более <b>специфичный</b> селектор: id &gt; класс &gt; тег; при равенстве – записанный позже.')}</p>
<h3>${M('CSS өзгөрмөлөрү', 'CSS-переменные')}</h3>
<pre>:root { --main: #1240e0; --radius: 12px; }
a { color: var(--main); }</pre>
<h3>${M('Box model', 'Box model')}</h3>
<p>${M('Ар бир элемент – кутуча: <b>content</b> → <b>padding</b> (ички боштук) → <b>border</b> → <b>margin</b> (тышкы боштук). <code>box-sizing: border-box</code> болсо, <code>width</code> padding менен border\'ди да камтыйт – эсептөө оңой.', 'Каждый элемент – коробка: <b>content</b> → <b>padding</b> (внутренний отступ) → <b>border</b> → <b>margin</b> (внешний отступ). С <code>box-sizing: border-box</code> <code>width</code> включает padding и border – считать проще.')}</p>
<pre>*, *::before, *::after { box-sizing: border-box; }
.card { padding: 16px; border: 1px solid #ddd; border-radius: 12px; box-shadow: 0 2px 8px rgb(0 0 0 / .1); }</pre>
<h3>Flexbox – ${M('бир сызык (катар же мамы)', 'одна ось (строка или столбец)')}</h3>
<pre>header { display: flex; justify-content: space-between; align-items: center; }
nav ul { display: flex; gap: 16px; list-style: none; padding: 0; }</pre>
<h3>Grid – ${M('эки өлчөм (саптар жана мамычалар)', 'два измерения (строки и колонки)')}</h3>
<pre>.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}</pre>
<h3>${M('Адаптив: media query', 'Адаптивность: media query')}</h3>
<pre>img { max-width: 100%; height: auto; }   /* ${M('сүрөт контейнерден чыкпайт', 'картинка не вылезает из контейнера')} */

@media (max-width: 600px) {
  header { flex-direction: column; }
  nav ul { flex-wrap: wrap; justify-content: center; }
}</pre>
<p>${M('Телефондо барак <b>горизонталдуу сыдырылбашы</b> керек. Браузерде F12 → телефон сүрөтчөсү (Device Toolbar) менен ар кандай кеңдикти сынап көрүңүз.', 'На телефоне страница <b>не должна прокручиваться по горизонтали</b>. Проверьте разные ширины в браузере: F12 → значок телефона (Device Toolbar).')}</p>
<div class="note">${M('Компьютер эсептеген стилди F12 → Elements → <b>Computed</b> өтмөгүнөн көрөсүз – система да ушул маанилерди текшерет.', 'Вычисленные стили видны в F12 → Elements → вкладка <b>Computed</b> – система проверяет именно эти значения.')}</div>`,
    ws: {
      files: ['html', 'css'],
      starter: {
        html: `<header>
  <h1>ПОВ-1-25</h1>
  <nav>
    <ul>
      <li><a href="#">${M('Башкы бет', 'Главная')}</a></li>
      <li><a href="#">${M('Сабактар', 'Предметы')}</a></li>
      <li><a href="#">${M('Расписание', 'Расписание')}</a></li>
      <li><a href="#">${M('Байланыш', 'Контакты')}</a></li>
    </ul>
  </nav>
</header>
<main>
  <section class="hero">
    <h2>${M('Frontend үйрөнөбүз', 'Изучаем Frontend')}</h2>
    <p>${M('HTML – структура, CSS – көрүнүш, JavaScript – кыймыл.', 'HTML – структура, CSS – внешний вид, JavaScript – поведение.')}</p>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='300'%3E%3Crect width='900' height='300' fill='%231240e0'/%3E%3Ctext x='450' y='170' font-size='48' fill='white' text-anchor='middle' font-family='sans-serif'%3EHTML %2B CSS%3C/text%3E%3C/svg%3E" width="900" height="300" alt="HTML + CSS">
  </section>
  <section class="cards">
    <article class="card"><h3>HTML</h3><p>${M('Барактын структурасы жана семантикасы.', 'Структура и семантика страницы.')}</p></article>
    <article class="card"><h3>CSS</h3><p>${M('Түстөр, шрифттер, box model.', 'Цвета, шрифты, box model.')}</p></article>
    <article class="card"><h3>Flexbox</h3><p>${M('Бир сызыктагы жайгашуу.', 'Расположение по одной оси.')}</p></article>
    <article class="card"><h3>Grid</h3><p>${M('Саптар жана мамычалар.', 'Строки и колонки.')}</p></article>
  </section>
</main>
<footer>© 2026 ПОВ-1-25</footer>
`,
        css: `/* 1. ${M('Өзгөрмөлөр (:root) жана шрифт', 'Переменные (:root) и шрифт')} */


/* 2. ${M('Типографика: h1 ≥ 32px, line-height ≥ 1.4', 'Типографика: h1 ≥ 32px, line-height ≥ 1.4')} */


/* 3. ${M('.card: padding, border-radius, border же box-shadow, box-sizing', '.card: padding, border-radius, border или box-shadow, box-sizing')} */


/* 4. :hover + transition */


/* 5. Flexbox: header ${M('жана', 'и')} nav ul */


/* 6. Grid: .cards */


/* 7. ${M('Адаптив', 'Адаптивность')}: img + @media */

`
      }
    },
    tasks: [
      {id: 'vars', text: M('<code>:root</code> ичинде жок дегенде бир CSS өзгөрмөсү (<code>--main: …</code>) жарыяланып, <code>var(--…)</code> менен колдонулат; <code>body</code>\'нин шрифти (<code>font-family</code>) берилген.', 'В <code>:root</code> объявлена минимум одна CSS-переменная (<code>--main: …</code>) и используется через <code>var(--…)</code>; задан шрифт <code>body</code> (<code>font-family</code>).'), check: async t => {
        const rs = t.rules();
        if (!rs.some(r => r.selectorText && /:root/.test(r.selectorText) && [...r.style].some(p => p.startsWith('--')))) return M(':root { --main: #1240e0; } сыяктуу өзгөрмө жарыялаңыз.', 'Объявите переменную, например :root { --main: #1240e0; }.');
        if (!/var\(\s*--/.test(t.code.css)) return M('Өзгөрмөнү var(--main) менен колдонуңуз.', 'Используйте переменную через var(--main).');
        const ff = t.css('body').fontFamily;
        if (!ff || /^"?times/i.test(ff) || ff.trim() === 'serif') return M('body үчүн font-family жазыңыз, мисалы: font-family: system-ui, sans-serif;', 'Задайте font-family для body, например: font-family: system-ui, sans-serif;');
        return true; }},
      {id: 'type', text: M('Типографика: <code>h1</code> – жок дегенде 32px, <code>body</code>\'нин <code>line-height</code>\'ы – жок дегенде 1.4.', 'Типографика: <code>h1</code> – минимум 32px, <code>line-height</code> у <code>body</code> – минимум 1.4.'), check: async t => {
        const h1 = t.px(t.css('h1').fontSize); if (h1 < 32) return M(`h1\'дин өлчөмү ${h1}px – жок дегенде 32px болсун.`, `Размер h1 – ${h1}px, нужно минимум 32px.`);
        const b = t.css('body'), lh = b.lineHeight === 'normal' ? 0 : t.px(b.lineHeight) / t.px(b.fontSize);
        if (lh < 1.39) return M(`body\'нин line-height\'ы ${lh ? lh.toFixed(2) : 'normal'} – 1.4 же андан көп жазыңыз (line-height: 1.5).`, `line-height у body – ${lh ? lh.toFixed(2) : 'normal'}, укажите 1.4 или больше (line-height: 1.5).`);
        return true; }},
      {id: 'box', text: M('Box model: <code>.card</code> – <code>padding</code> ≥ 12px, <code>border-radius</code> ≥ 4px, <code>border</code> же <code>box-shadow</code>, <code>box-sizing: border-box</code>.', 'Box model: <code>.card</code> – <code>padding</code> ≥ 12px, <code>border-radius</code> ≥ 4px, <code>border</code> или <code>box-shadow</code>, <code>box-sizing: border-box</code>.'), check: async t => {
        const c = t.css('.card');
        const pads = ['Top', 'Right', 'Bottom', 'Left'].map(s => t.px(c['padding' + s]));
        if (Math.min(...pads) < 12) return M(`.card\'дын padding\'и ${pads.join('/')}px – ар тарабы жок дегенде 12px болсун.`, `padding у .card – ${pads.join('/')}px, с каждой стороны нужно минимум 12px.`);
        if (t.px(c.borderTopLeftRadius) < 4) return M('.card\'га border-radius бериңиз (жок дегенде 4px).', 'Задайте .card border-radius (минимум 4px).');
        if (t.px(c.borderTopWidth) === 0 && c.boxShadow === 'none') return M('.card\'га border же box-shadow бериңиз.', 'Задайте .card border или box-shadow.');
        if (c.boxSizing !== 'border-box') return M('.card үчүн box-sizing: border-box жазыңыз (же * { box-sizing: border-box; }).', 'Укажите box-sizing: border-box для .card (или * { box-sizing: border-box; }).');
        return true; }},
      {id: 'hover', text: M('Псевдо-класс: <code>.card:hover</code> жана <code>nav a:hover</code> эрежелери бар, <code>.card</code>\'дын өзгөрүүсү жумшак (<code>transition</code>).', 'Псевдокласс: есть правила <code>.card:hover</code> и <code>nav a:hover</code>, изменение <code>.card</code> плавное (<code>transition</code>).'), check: async t => {
        const sel = t.rules().map(r => r.selectorText || '').join(' , ');
        if (!/\.card:hover/.test(sel)) return M('.card:hover эрежеси жок.', 'Нет правила .card:hover.');
        if (!/(^|[\s,>])a:hover/.test(sel)) return M('nav a:hover эрежеси жок (шилтемеге чычкан келгенде өзгөрсүн).', 'Нет правила nav a:hover (ссылка должна меняться при наведении).');
        if (!t.css('.card').transitionDuration.split(',').some(d => parseFloat(d) > 0)) return M('.card\'га transition бериңиз, мисалы: transition: transform .2s;', 'Задайте .card transition, например: transition: transform .2s;');
        return true; }},
      {id: 'flex', text: M('Flexbox: <code>header</code> – <code>display: flex</code>, <code>justify-content: space-between</code>, <code>align-items: center</code>; <code>nav ul</code> – flex, бир катарда, <code>gap</code> менен, маркерсиз (<code>list-style: none</code>).', 'Flexbox: <code>header</code> – <code>display: flex</code>, <code>justify-content: space-between</code>, <code>align-items: center</code>; <code>nav ul</code> – flex, в одну строку, с <code>gap</code>, без маркеров (<code>list-style: none</code>).'), check: async t => {
        const h = t.css('header');
        if (!/flex/.test(h.display)) return M('header үчүн display: flex жазыңыз.', 'Укажите display: flex для header.');
        if (h.justifyContent !== 'space-between') return M('header: justify-content: space-between (логотип солдо, меню оңдо).', 'header: justify-content: space-between (логотип слева, меню справа).');
        if (h.alignItems !== 'center') return M('header: align-items: center (тигинен ортого).', 'header: align-items: center (по центру по вертикали).');
        const u = t.css('nav ul');
        if (!/flex/.test(u.display)) return M('nav ul үчүн display: flex жазыңыз.', 'Укажите display: flex для nav ul.');
        if (u.listStyleType !== 'none') return M('nav ul: list-style: none (маркерлерди алып салыңыз).', 'nav ul: list-style: none (уберите маркеры).');
        if (t.px(u.columnGap) <= 0) return M('nav ul: пункттардын арасына gap бериңиз.', 'nav ul: задайте gap между пунктами.');
        if (!sameRow(t.$$('nav li'))) return M('800px кеңдикте менюнун пункттары бир катарда болушу керек.', 'При ширине 800px пункты меню должны быть в одной строке.');
        return true; }},
      {id: 'grid', text: M('Grid: <code>.cards</code> – <code>display: grid</code>, <code>gap</code> ≥ 8px; 800px кеңдикте бир катарда жок дегенде 2, 1100px\'те жок дегенде 3 карточка.', 'Grid: <code>.cards</code> – <code>display: grid</code>, <code>gap</code> ≥ 8px; при 800px в строке минимум 2 карточки, при 1100px – минимум 3.'), check: async t => {
        const g = t.css('.cards');
        if (!/grid/.test(g.display)) return M('.cards үчүн display: grid жазыңыз.', 'Укажите display: grid для .cards.');
        if (Math.min(t.px(g.columnGap), t.px(g.rowGap)) < 8) return M('.cards: gap жок дегенде 8px болсун.', '.cards: gap должен быть минимум 8px.');
        const cards = t.$$('.card');
        let n = firstRowCount(cards); if (n < 2) return M(`800px кеңдикте бир катарда ${n} карточка – жок дегенде 2 болсун.`, `При 800px в строке ${n} карточка – нужно минимум 2.`);
        await t.width(1100); n = firstRowCount(cards);
        if (n < 3) return M(`1100px кеңдикте бир катарда ${n} карточка – жок дегенде 3 болсун (repeat(auto-fit, minmax(220px, 1fr))).`, `При 1100px в строке ${n} карточки – нужно минимум 3 (repeat(auto-fit, minmax(220px, 1fr))).`);
        return true; }},
      {id: 'adapt', text: M('Адаптив: жок дегенде бир <code>@media</code> эреже бар; 375px (телефон) кеңдикте барак горизонталдуу сыдырылбайт (сүрөт да кичирейет) жана карточкалар бир мамычада турат.', 'Адаптивность: есть хотя бы одно правило <code>@media</code>; при 375px (телефон) нет горизонтальной прокрутки (картинка тоже уменьшается), карточки стоят в одну колонку.'), check: async t => {
        if (!t.rules().some(r => r.type === 4 /* CSSMediaRule */)) return M('@media (max-width: 600px) { … } эрежесин жазыңыз.', 'Напишите правило @media (max-width: 600px) { … }.');
        await t.width(375);
        const img = t.$('.hero img'); if (img && img.getBoundingClientRect().width > 375) return M('375px\'те сүрөт экранга батпай жатат: img { max-width: 100%; height: auto; }', 'При 375px картинка не помещается: img { max-width: 100%; height: auto; }');
        const sw = t.doc.documentElement.scrollWidth;
        if (sw > 376) { const wide = t.$$('body *').filter(e => e.getBoundingClientRect().right > 377).map(e => e.tagName.toLowerCase() + (e.className ? '.' + e.className : '')).slice(0, 3); return M(`375px\'те барак ${sw}px кең – горизонталдуу сыдырылат. Батпай жаткандар: ${wide.join(', ')}. @media ичинде header\'ди flex-direction: column, менюну flex-wrap: wrap кылыңыз.`, `При 375px страница шириной ${sw}px – есть горизонтальная прокрутка. Не помещаются: ${wide.join(', ')}. В @media сделайте header flex-direction: column, меню flex-wrap: wrap.`); }
        const cards = t.$$('.card');
        if (firstRowCount(cards) !== 1) return M('375px\'те карточкалар бир мамычада (биринин астында бири) турушу керек.', 'При 375px карточки должны стоять в одну колонку (одна под другой).');
        return true; }},
      {id: 'sticky', extra: true, text: M('Жабышчаак меню: <code>header</code> – <code>position: sticky; top: 0</code>, фону тунук эмес жана <code>z-index</code> берилген – барак сыдырылганда меню жогоруда калат.', 'Липкое меню: <code>header</code> – <code>position: sticky; top: 0</code>, непрозрачный фон и <code>z-index</code> – при прокрутке меню остаётся наверху.'), check: async t => {
        const h = t.css('header');
        if (h.position !== 'sticky') return M('header: position: sticky; top: 0;', 'header: position: sticky; top: 0;');
        if (h.top !== '0px') return M('header: top: 0 жазыңыз.', 'Укажите header: top: 0.');
        if (/rgba\(0, 0, 0, 0\)|transparent/.test(h.backgroundColor)) return M('header\'ге фон түсүн бериңиз – болбосо астындагы текст көрүнүп калат.', 'Задайте header цвет фона – иначе под ним просвечивает текст.');
        if (h.zIndex === 'auto') return M('header\'ге z-index бериңиз (мисалы 10).', 'Задайте header z-index (например 10).');
        return true; }}
    ],
    quiz: [
      {q: M('<code>box-sizing: border-box</code> эмнени өзгөртөт?', 'Что меняет <code>box-sizing: border-box</code>?'), o: [M('width padding жана border\'ди да камтыйт', 'width включает в себя padding и border'), M('Кутучанын түсүн өзгөртөт', 'Меняет цвет блока'), M('margin\'ди алып салат', 'Убирает margin'), M('Кутучаны тегеректейт', 'Скругляет блок')], a: 0},
      {q: M('Flexbox менен Grid\'дин негизги айырмасы?', 'Главное отличие Flexbox от Grid?'), o: [M('Айырмасы жок', 'Никакого'), M('Flexbox – бир сызык (катар же мамыча), Grid – эки өлчөм (саптар жана мамычалар)', 'Flexbox – одна ось (строка или колонка), Grid – два измерения (строки и колонки)'), M('Grid эскирген', 'Grid устарел'), M('Flexbox телефондо гана иштейт', 'Flexbox работает только на телефоне')], a: 1},
      {q: M('<code>@media (max-width: 600px) { … }</code> ичиндеги эрежелер качан иштейт?', 'Когда работают правила внутри <code>@media (max-width: 600px) { … }</code>?'), o: [M('Дайыма', 'Всегда'), M('Экрандын кеңдиги 600px же андан аз болгондо', 'Когда ширина экрана 600px или меньше'), M('600px\'тен кең болгондо', 'Когда шире 600px'), M('Басып чыгарганда гана', 'Только при печати')], a: 1},
      {q: M('<code>.card</code> жана <code>#main .card</code> бир элементке туура келсе, кайсынысы жеңет?', 'Если к элементу подходят <code>.card</code> и <code>#main .card</code>, какое правило победит?'), o: [M('Кийин жазылганы дайыма', 'Всегда записанное позже'), M('<code>#main .card</code> – анын тактыгы (specificity) жогору', '<code>#main .card</code> – у него выше специфичность'), M('<code>.card</code> – кыскасы', '<code>.card</code> – оно короче'), M('Экөө тең иштебейт', 'Ни одно не сработает')], a: 1}
    ]
  }]
};
