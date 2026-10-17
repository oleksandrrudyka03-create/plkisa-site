// PLkisaBot: немного JavaScript: появление блоков, смена листов урока, мини-тест, вкладки программы.
// Без скрипта страница остаётся целой: всё видно, вопросы теста показаны с ответами в <noscript>.
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- появление при прокрутке (один раз) ----------
  const targets = [...document.querySelectorAll('[data-reveal], .level')];
  // шторку (clip-path) наблюдатель не видит, поэтому следим за её родителем
  const watched = new Map(targets.map((el) => [el.classList.contains('shutter') ? el.parentElement : el, el]));
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        watched.get(entry.target)?.classList.add('is-in');
        io.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    watched.forEach((_, el) => io.observe(el));
    // страховка: всё, что на экране, но так и не появилось, показываем
    window.addEventListener('load', () => setTimeout(() => {
      watched.forEach((target, el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) target.classList.add('is-in');
      });
    }, 2500));
  }

  // ---------- первый экран: листы уроков тихо сменяют друг друга ----------
  const sheets = [...document.querySelectorAll('.sheets img')];
  if (sheets.length > 1 && !reduced) {
    let i = 0;
    let timer = null;
    const next = () => {
      sheets[i].classList.remove('is-on');
      i = (i + 1) % sheets.length;
      sheets[i].classList.add('is-on');
    };
    const start = () => { if (!timer) timer = setInterval(next, 5600); };
    const stop = () => { clearInterval(timer); timer = null; };
    start();
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  }

  // ---------- видео: при «меньше движения» стоит на кадре-заставке ----------
  document.querySelectorAll('video').forEach((v) => {
    if (reduced) { v.removeAttribute('autoplay'); v.pause(); }
  });

  // ---------- мини-тест: 4 настоящих вопроса из plkisa_test.json (первый вариант верный) ----------
  const Q = [
    { level: 'A1', q: 'Что значит «Jak się nazywasz?»', options: ['Как тебя зовут?', 'Как у тебя дела?', 'Где ты живёшь?', 'Сколько тебе лет?'],
      note: 'Это из урока A1-02 «Знакомство».' },
    { level: 'A2', q: 'Mieszkam w ___ (Warszawa).', options: ['Warszawie', 'Warszawa', 'Warszawę', 'Warszawy'],
      note: 'После w в значении «где» нужен предложный падеж, miejscownik. Урок A1-10 «Где я?».' },
    { level: 'B1', q: 'Что значит польское слово «uroda»?', options: ['красота', 'уродство', 'урожай', 'рождение'],
      note: 'Ложный друг переводчика. Таким словам посвящён урок B1-12.' },
    { level: 'B2', q: 'Что значит «zapomnieć języka w gębie»?', options: ['растеряться и не знать, что сказать', 'забыть иностранный язык', 'проговориться', 'много болтать'],
      note: 'Идиома с частями тела, как в уроке B2-05 «Голова на плечах».' },
  ];
  const PRAISE = ['Brawo, Киса! Красава, так держать! 💪', 'Świetnie, Киса! Огонь! 🔥', 'Doskonale, Киса! В точку! 🎯', 'Super, Киса! Чётко, как по методичке! ✨']; // taste-skill-ignore: похвала бота дословно
  const kb = document.getElementById('t-kb');
  if (kb) {
    const qEl = document.getElementById('t-q');
    const countEl = document.getElementById('t-count');
    const barEl = document.getElementById('t-bar');
    const reply = document.getElementById('t-reply');
    const score = document.getElementById('t-score');
    const nextBtn = document.getElementById('t-next');
    const tabs = [...document.querySelectorAll('.levels [role="tab"]')];
    const answers = Q.map(() => null); // индекс выбранного варианта или -1
    let cur = 0;

    const shuffle = (n) => {
      const a = [...Array(n).keys()];
      for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
      return a;
    };
    const bar = (done, total) => '▰'.repeat(Math.round(10 * done / total)) + '▱'.repeat(10 - Math.round(10 * done / total));
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    const showReply = (n) => {
      const a = answers[n];
      if (a === null) { reply.classList.remove('is-shown'); reply.innerHTML = ''; return; }
      const right = Q[n].options[0];
      reply.innerHTML = a === 0
        ? `✅ <b>Верно!</b> ${PRAISE[n % PRAISE.length]}<br>${esc(Q[n].note)}` // taste-skill-ignore: ответ бота
        : `Правильно: <b>${esc(right)}</b>.<br>${esc(Q[n].note)}`;
      reply.classList.remove('is-shown');
      void reply.offsetWidth; // перезапуск анимации
      reply.classList.add('is-shown');
    };

    const updateScore = () => {
      const done = answers.filter((a) => a !== null).length;
      const ok = answers.filter((a) => a === 0).length;
      if (done < Q.length) { score.textContent = done ? `Отвечено ${done} из 4, верно ${ok}.` : ''; return; }
      score.textContent = `Готово: ${ok} из 4. Полный тест на 16 вопросов есть в боте: команда /test.`;
      nextBtn.textContent = 'Пройти заново';
    };

    const render = (n) => {
      cur = n;
      const q = Q[n];
      qEl.textContent = q.q;
      countEl.textContent = `вопрос ${n + 1} из 4`;
      barEl.textContent = bar(n + 1, 4);
      tabs.forEach((t, k) => t.setAttribute('aria-selected', String(k === n)));
      const order = shuffle(q.options.length);
      kb.innerHTML = '';
      order.forEach((o) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.o = String(o);
        b.textContent = q.options[o];
        kb.appendChild(b);
      });
      const idk = document.createElement('button');
      idk.type = 'button';
      idk.className = 'wide';
      idk.dataset.o = '-1';
      idk.textContent = '🤷 Не знаю'; // taste-skill-ignore: кнопка бота
      kb.appendChild(idk);
      if (answers[n] !== null) lock(n);
      showReply(n);
    };

    const lock = (n) => {
      kb.querySelectorAll('button').forEach((b) => {
        const o = Number(b.dataset.o);
        b.disabled = true;
        if (o === 0) b.classList.add('is-right');
        else if (o === answers[n]) b.classList.add('is-wrong');
      });
    };

    kb.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      answers[cur] = Number(b.dataset.o);
      lock(cur);
      showReply(cur);
      updateScore();
    });
    tabs.forEach((t, k) => t.addEventListener('click', () => render(k)));
    nextBtn.addEventListener('click', () => {
      if (answers.every((a) => a !== null)) {
        answers.fill(null);
        nextBtn.textContent = 'Следующий вопрос';
        updateScore();
        render(0);
        return;
      }
      const after = [...Q.keys()].map((k) => (cur + 1 + k) % Q.length).find((k) => answers[k] === null);
      render(after ?? (cur + 1) % Q.length);
    });
    render(0);
  }

  // ---------- программа: вкладки уровней ----------
  const agenda = document.querySelector('[data-agenda]');
  if (agenda) {
    const tabs = [...agenda.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
    const select = (k, focus) => {
      tabs.forEach((t, j) => {
        t.setAttribute('aria-selected', String(j === k));
        t.tabIndex = j === k ? 0 : -1;
        panels[j].hidden = j !== k;
      });
      panels[k].classList.add('is-in');
      if (focus) tabs[k].focus();
    };
    tabs.forEach((t, k) => {
      t.addEventListener('click', () => select(k));
      t.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); select((k + d + tabs.length) % tabs.length, true); }
      });
    });
    tabs.forEach((t, j) => { t.tabIndex = j === 0 ? 0 : -1; });
    panels.forEach((p, j) => { p.hidden = j !== 0; });
    agenda.querySelectorAll('.level__name').forEach((h) => h.classList.add('sr-only'));
  }
})();
