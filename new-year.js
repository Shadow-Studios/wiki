/* ============================================================
   Shadow Studios Wiki — Новогодняя версия: декорации
   Снегопад, гирлянда, обратный отсчёт, праздничный бейдж.
   Снег можно отключить кнопкой в правом нижнем углу.
   ============================================================ */
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SNOW_KEY = 'ny-snow-enabled';

  /* ---------- Гирлянда ---------- */
  function buildGarland() {
    const garland = document.createElement('div');
    garland.className = 'ny-garland';
    garland.setAttribute('aria-hidden', 'true');
    const colors = ['#ff5f57', '#ffd166', '#6ee7a0', '#74b9ff', '#c084fc'];
    const count = Math.max(18, Math.floor(window.innerWidth / 42));
    for (let i = 0; i < count; i++) {
      const bulb = document.createElement('i');
      bulb.style.color = colors[i % colors.length];
      bulb.style.animationDelay = `${(i % colors.length) * 0.22 + Math.floor(i / colors.length) * 0.08}s`;
      garland.appendChild(bulb);
    }
    document.body.appendChild(garland);
  }

  /* ---------- Снегопад ---------- */
  let canvas = null;
  let ctx = null;
  let flakes = [];
  let rafId = 0;
  let running = false;

  function snowEnabled() {
    if (localStorage.getItem(SNOW_KEY) === 'off') return false;
    return true;
  }

  function createFlakes() {
    const area = window.innerWidth * window.innerHeight;
    const count = Math.min(150, Math.max(40, Math.round(area / 16000)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.8 + Math.random() * 1.9,
      speed: 0.45 + Math.random() * 1.15,
      sway: 0.4 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.35 + Math.random() * 0.55
    }));
  }

  function drawFrame(timestamp) {
    if (!running) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = timestamp / 1000;
    for (const f of flakes) {
      f.y += f.speed;
      f.x += Math.sin(t * 0.9 + f.phase) * f.sway * 0.35;
      if (f.y > window.innerHeight + 6) { f.y = -8; f.x = Math.random() * window.innerWidth; }
      if (f.x > window.innerWidth + 6) f.x = -6;
      if (f.x < -6) f.x = window.innerWidth + 6;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(244, 248, 255, ${f.opacity})`;
      ctx.fill();
    }
    rafId = requestAnimationFrame(drawFrame);
  }

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createFlakes();
  }

  function startSnow() {
    if (running || reducedMotion) return;
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.className = 'ny-snow-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
      ctx = canvas.getContext('2d');
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) { cancelAnimationFrame(rafId); running = false; }
        else if (snowEnabled()) { running = true; rafId = requestAnimationFrame(drawFrame); }
      });
    }
    running = true;
    rafId = requestAnimationFrame(drawFrame);
  }

  function stopSnow() {
    running = false;
    cancelAnimationFrame(rafId);
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  /* ---------- Переключатель снега ---------- */
  function buildToggle() {
    const btn = document.createElement('button');
    btn.className = 'ny-snow-toggle';
    btn.type = 'button';
    btn.title = 'Выключить снег';
    btn.setAttribute('aria-label', 'Включить или выключить снег');
    btn.textContent = '❄';
    const sync = () => {
      const on = snowEnabled();
      btn.classList.toggle('off', !on);
      btn.title = on ? 'Выключить снег' : 'Включить снег';
    };
    btn.addEventListener('click', () => {
      const on = !snowEnabled();
      localStorage.setItem(SNOW_KEY, on ? 'on' : 'off');
      on ? startSnow() : stopSnow();
      sync();
    });
    sync();
    document.body.appendChild(btn);
  }

  /* ---------- Обратный отсчёт и приветствие (только на главной) ---------- */
  function nextNewYear() {
    const now = new Date();
    let year = now.getFullYear();
    const target = new Date(year + 1, 0, 1, 0, 0, 0);
    // Если сейчас начало января, отсчёт всё равно ведётся к ближайшему Новому году
    if (now.getMonth() === 0 && now.getDate() <= 7) return new Date(year, 0, 1, 0, 0, 0);
    return target;
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function buildCountdown() {
    const grid = document.querySelector('.info-grid');
    if (!grid) return;
    const card = document.createElement('article');
    card.className = 'info-card ny-countdown';
    card.innerHTML = `
      <div>
        <p class="ny-countdown-title">С наступающим <span id="ny-year">…</span> годом!</p>
        <small>вся вселенная «Хроники Теней» ждёт праздника</small>
      </div>
      <div class="ny-countdown-cells" role="timer" aria-label="Обратный отсчёт до Нового года">
        <div class="ny-count-cell"><strong id="ny-d">00</strong><span>дней</span></div>
        <div class="ny-count-cell"><strong id="ny-h">00</strong><span>часов</span></div>
        <div class="ny-count-cell"><strong id="ny-m">00</strong><span>минут</span></div>
        <div class="ny-count-cell"><strong id="ny-s">00</strong><span>секунд</span></div>
      </div>
      <span class="ny-tree" aria-hidden="true">✦</span>
    `;
    grid.appendChild(card);

    const yearEl = card.querySelector('#ny-year');
    const dEl = card.querySelector('#ny-d');
    const hEl = card.querySelector('#ny-h');
    const mEl = card.querySelector('#ny-m');
    const sEl = card.querySelector('#ny-s');

    function tick() {
      const now = new Date();
      const target = nextNewYear();
      let diff = Math.max(0, target - now);
      const days = Math.floor(diff / 86400000);
      diff -= days * 86400000;
      const hours = Math.floor(diff / 3600000);
      diff -= hours * 3600000;
      const mins = Math.floor(diff / 60000);
      diff -= mins * 60000;
      const secs = Math.floor(diff / 1000);
      yearEl.textContent = target.getFullYear();
      dEl.textContent = pad(days);
      hEl.textContent = pad(hours);
      mEl.textContent = pad(mins);
      sEl.textContent = pad(secs);
    }
    tick();
    setInterval(tick, 1000);
  }

  function buildGreeting() {
    const actions = document.querySelector('.hero-actions');
    if (!actions) return;
    const pill = document.createElement('div');
    pill.className = 'ny-greeting';
    const target = nextNewYear();
    pill.appendChild(document.createTextNode(`С наступающим ${target.getFullYear()} годом!`));
    actions.after(pill);

    const eyebrow = document.querySelector('.hero .eyebrow');
    if (eyebrow) eyebrow.textContent = 'новогодняя версия энциклопедии';
  }

  function init() {
    // Скрываем битые картинки логотипа, если файла нет (например, при локальном просмотре)
    document.querySelectorAll('.brand-mark img').forEach((img) => {
      img.addEventListener('error', () => { img.style.display = 'none'; });
    });
    buildGarland();
    buildToggle();
    if (!reducedMotion && snowEnabled()) startSnow();
    if (document.body.classList.contains('page-home')) {
      buildGreeting();
      buildCountdown();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
