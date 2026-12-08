// 언어: 주소 뒤에 ?lang=en 이 붙어 있으면 영어로 시작
let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ko';
let C;

const br = s => s.replace(/\n/g, '<br>');
const copyBtn = text =>
  `<button class="copy" data-copy="${text}" aria-label="${C.ui.copy}"><img src="assets/icon-copy.svg" alt="" loading="lazy" width="15" height="15"></button>`;

const accounts = () => C.accounts.map(g => `
  <section class="account">
    <h2>${g.title}</h2>
    ${g.list.map(a => `
      <div class="acc">
        <p class="who"><b>${a.name}</b></p>
        <p class="num">${a.bank} ${a.number} ${copyBtn(a.number)}</p>
      </div>`).join('')}
  </section>`).join('');

const render = {
  cover: () => `
    <section class="cover">
      <h1 class="name">${C.groom}</h1>
      <img class="and" src="assets/and.svg" alt="and" width="28" height="14">
      <h1 class="name">${C.bride}</h1>
      <img class="photo" src="${C.photo}" alt="" width="1000" height="1389">
      ${render.location()}
      <div class="lines"><p>${C.date}</p></div>
      <button class="lang" id="lang">${C.ui.lang}</button>
    </section>`,

  location: () => `
    <section class="location">
      <h2>${C.venue.name}</h2>
    </section>`,

  greeting: () => `
    <section class="greeting">
      <p>${br(C.greeting.body)}</p>
    </section>`,

  gallery: () => `
    <section class="photos">
      <div class="gallery">
        ${C.gallery.map((src, i) => `<img src="${src}" alt="" loading="lazy" width="1080" height="1350">`).join('')}
      </div>
      <div class="dots">${C.gallery.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>
    </section>`,

  directions: () => `
    <details class="directions" open>
      <summary>${C.directions.title}</summary>
      <div class="item"><h3>${C.ui.address}</h3><p class="addr">${br(C.venue.address)} ${copyBtn(C.venue.address.replace(/\n/g, ' '))}</p></div>
      ${C.directions.items.map(i => `<div class="item"><h3>${i.title}</h3><p>${br(i.body)}</p></div>`).join('')}
    </details>`,

  closing: () => `
    <details class="closing" open>
      <summary>${C.closing.title}</summary>
      <p>${br(C.closing.body)}</p>
      ${accounts()}
    </details>`,
};

const draw = () => {
  C = lang === 'en' ? { ...CONTENT.ko, ...CONTENT.en } : CONTENT.ko;
  document.documentElement.lang = lang;
  document.getElementById('app').innerHTML =
    C.sections.map(s => render[s]()).join('') +
    `<button class="share" id="share"><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 15V3M7 8l5-5 5 5M5 12v8h14v-8"/></svg></span>${C.ui.share}</button>`;
  // 사진 넘기면 아래 점 표시 바뀜
  const g = document.querySelector('.gallery');
  if (g) g.onscroll = () => {
    const i = Math.round(g.scrollLeft / g.clientWidth);
    document.querySelectorAll('.dots i').forEach((d, j) => d.classList.toggle('on', i === j));
  };
};
// 첫 화면 높이를 한 번만 재서 고정 (스크롤로 주소창이 줄어도 사진 크기 안 바뀜). 화면 회전 때만 다시 잼
const setVh = () => document.documentElement.style.setProperty('--vh', innerHeight + 'px');
setVh();
let lastW = innerWidth;
addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; setVh(); } });

draw();

// 클립보드 복사 (실패하면 textarea + execCommand 로 한 번 더)
const toast = msg => {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toast.id);
  toast.id = setTimeout(() => t.classList.remove('on'), 1800);
};
const copy = async (text, msg) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = Object.assign(document.createElement('textarea'), { value: text });
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (!ok) return toast(C.ui.copyFailed);
  }
  toast(msg);
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-copy], #share, #lang');
  if (!b) return;
  if (b.dataset.copy) return copy(b.dataset.copy, C.ui.copied);
  if (b.id === 'lang') {
    lang = lang === 'en' ? 'ko' : 'en';
    history.replaceState(null, '', lang === 'en' ? '?lang=en' : location.pathname);
    return draw();
  }
  const url = location.href.split('#')[0];
  if (navigator.share) navigator.share({ ...C.share, url }).catch(() => {});
  else copy(url, C.ui.linkCopied);
});
