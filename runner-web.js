/* HTML/CSS/JS редактору + алдын ала көрүү + автоматтык DOM тесттери.
   Ар бир тапшырма жаңы (көрүнбөгөн) iframe'де текшерилет: баскычтар басылат,
   форма жөнөтүлөт, бет кайра жүктөлөт – натыйжа DOM жана localStorage боюнча бааланат. */
(() => {
const M = window.M;
const esc = s => String(s).replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]));
const build = (c) => `<!DOCTYPE html><html lang="ky"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<script>window.__errors=[];addEventListener('error',e=>__errors.push(e.message));<\/script>
<style>${c.css}</style></head><body>
${c.html}
<script>${c.js.replace(/<\/script/gi, '<\\/script')}
<\/script></body></html>`;

function frame(src, visible) {
  return new Promise(res => {
    const f = document.createElement('iframe');
    f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
    f.style.cssText = 'position:fixed;left:-10000px;top:0;width:800px;height:600px;border:0;visibility:hidden';
    f.onload = () => res(f);
    document.body.append(f);
    f.srcdoc = src;
  });
}
const tick = (ms = 30) => new Promise(r => setTimeout(r, ms));

async function helper(src) {
  const t = {};
  t.f = await frame(src); await tick();
  const bind = () => { t.win = t.f.contentWindow; t.doc = t.f.contentDocument; };
  bind();
  Object.assign(t, {
    $: s => t.doc.querySelector(s), $$: s => [...t.doc.querySelectorAll(s)],
    need(s, what) { const e = t.$(s); if (!e) throw new Error(`${what || s} ${M('табылган жок', 'не найден(о)')} (${s})`); return e; },
    text: s => (t.need(s).textContent || '').trim(),
    async click(s) { const e = typeof s === 'string' ? t.need(s) : s; e.click(); await tick(); },
    async type(s, v) { const e = typeof s === 'string' ? t.need(s) : s; e.focus && e.focus(); e.value = v; e.dispatchEvent(new t.win.Event('input', {bubbles: true})); e.dispatchEvent(new t.win.Event('change', {bubbles: true})); await tick(); },
    async submit(s = 'form') { const fm = t.need(s, M('Форма', 'Форма')); if (fm.requestSubmit) { try { fm.requestSubmit(); } catch (e) { fm.dispatchEvent(new t.win.Event('submit', {bubbles: true, cancelable: true})); } } else fm.dispatchEvent(new t.win.Event('submit', {bubbles: true, cancelable: true})); await tick(); },
    async key(el, key) { el.dispatchEvent(new t.win.KeyboardEvent('keydown', {key, bubbles: true})); el.dispatchEvent(new t.win.KeyboardEvent('keyup', {key, bubbles: true})); await tick(); },
    async dbl(el) { el.dispatchEvent(new t.win.MouseEvent('dblclick', {bubbles: true})); await tick(); },
    visible: el => { const cs = t.win.getComputedStyle(el); return cs.display !== 'none' && cs.visibility !== 'hidden' && !el.hidden && el.getClientRects().length > 0; },
    async reload() { t.f.remove(); t.f = await frame(src); await tick(); bind(); },
    errors: () => t.win.__errors || [],
    done() { t.f.remove(); }
  });
  return t;
}

window.RUNNER = {
  mount(el, L, ctx) {
    const files = [['html', 'index.html'], ['css', 'style.css'], ['js', 'script.js']];
    el.innerHTML = `<div class="panel ed"><div class="ph"><div class="tabs" role="group" aria-label="${M('Файлдар', 'Файлы')}">${files.map(([k, n], i) => `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${n}</button>`).join('')}</div>
        <div class="row"><button type="button" class="sm pri" data-a="run">▶ ${M('Көрүү', 'Просмотр')}</button><button type="button" class="sm" data-a="reset">${M('Баштапкы код', 'Исходный код')}</button></div></div>
      <textarea spellcheck="false" aria-label="Код" autocapitalize="off" autocomplete="off" style="min-height:340px"></textarea></div>
      <div class="panel pv" style="margin-top:12px"><div class="ph"><span>${M('Алдын ала көрүү', 'Предпросмотр')}</span><span class="st" data-r="err"></span></div><iframe title="${M('Алдын ала көрүү', 'Предпросмотр')}"></iframe></div>`;
    const ta = el.querySelector('textarea'), pv = el.querySelector('iframe'), errEl = el.querySelector('[data-r=err]');
    const code = {html: ctx.get('html', L.ws.starter.html), css: ctx.get('css', L.ws.starter.css), js: ctx.get('js', L.ws.starter.js)};
    let cur = 'html'; ta.value = code.html;
    const keep = () => { code[cur] = ta.value; ctx.set(cur, ta.value); };
    let tm, pt;
    ta.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(keep, 250); clearTimeout(pt); pt = setTimeout(run, 900); });
    ta.addEventListener('keydown', e => {
      if (e.key === 'Tab') { e.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
    });
    el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
      keep(); cur = b.dataset.f; ta.value = code[cur];
      el.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b));
    });
    function run() {
      keep();
      pv.onload = () => { const er = pv.contentWindow.__errors || []; errEl.textContent = er.length ? M('⚠ JS катасы: ', '⚠ Ошибка JS: ') + er[0] : ''; errEl.classList.toggle('err', !!er.length); setTimeout(() => { const e2 = pv.contentWindow && pv.contentWindow.__errors || []; if (e2.length) { errEl.textContent = M('⚠ JS катасы: ', '⚠ Ошибка JS: ') + e2[0]; errEl.classList.add('err'); } }, 600); };
      pv.srcdoc = build(code);
    }
    el.querySelector('[data-a=run]').onclick = run;
    el.querySelector('[data-a=reset]').onclick = () => {
      if (!confirm(M('Үч файлдын тең коду өчүп, баштапкы шаблон коюлат. Улантасызбы?', 'Код всех трёх файлов удалится и вернётся исходный шаблон. Продолжить?'))) return;
      for (const k of ['html', 'css', 'js']) { code[k] = L.ws.starter[k]; ctx.set(k, code[k]); }
      ta.value = code[cur]; run();
    };
    run();
    return {
      async check() {
        keep();
        const src = build(code), res = {}, keys = L.ws.lsKeys || [];
        const saved = keys.map(k => [k, localStorage.getItem(k)]);
        try {
          for (const task of L.tasks) {
            keys.forEach(k => localStorage.removeItem(k));
            let t = null;
            try {
              t = await helper(src);
              const r = await task.check(t);
              res[task.id] = r === true ? {ok: true, msg: task.okMsg || M('Туура иштейт', 'Работает верно')} : {ok: false, msg: String(r || M('Туура эмес', 'Неверно'))};
            } catch (e) {
              const er = t && t.errors().length ? `\n${M('JS катасы', 'Ошибка JS')}: ${t.errors()[0]}` : '';
              res[task.id] = {ok: false, msg: e.message + er};
            } finally { if (t) t.done(); }
          }
        } finally { saved.forEach(([k, v]) => v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v)); }
        return res;
      }
    };
  }
};
})();
