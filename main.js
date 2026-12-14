document.documentElement.classList.add('js');

// メニュー
const hd = document.querySelector('.hd');
const btn = document.querySelector('.hd__btn');
btn.addEventListener('click', () => {
  const open = hd.classList.toggle('is-open');
  btn.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.hd__nav a').forEach(a => a.addEventListener('click', () => {
  hd.classList.remove('is-open'); btn.setAttribute('aria-expanded', false);
}));

// BEFORE / AFTER 切り替え（触らなければ4秒ごとに自動で切り替わる）
document.querySelectorAll('[data-ba]').forEach(ba => {
  const tabs = ba.querySelectorAll('[data-show]');
  const show = key => {
    tabs.forEach(t => t.classList.toggle('is-on', t.dataset.show === key));
    ba.querySelectorAll('[data-pane]').forEach(p => p.classList.toggle('is-on', p.dataset.pane === key));
  };
  let auto = setInterval(() => show(ba.querySelector('.is-on[data-show]').dataset.show === 'before' ? 'after' : 'before'), 4000);
  tabs.forEach(t => t.addEventListener('click', () => { clearInterval(auto); show(t.dataset.show); }));
});

// スクロールで出てくる（IntersectionObserverが無い環境では最初から表示）
const targets = document.querySelectorAll('.sec__head, .svc__card, .pair, .steps li, .gal figure, .flow__list li, .repair__why, .repair__thumbs figure');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  targets.forEach(el => { el.classList.add('rv'); io.observe(el); });
}
// 保険：3秒後に全部表示
setTimeout(() => targets.forEach(el => el.classList.add('is-in')), 3000);

