const raiz = document.documentElement;
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* menu e cabeçalho */
const topo = document.querySelector('.topo');
const botao = document.querySelector('.hamb');
const abrir = (v) => { topo.classList.toggle('aberto', v); botao.setAttribute('aria-expanded', String(v)); };
botao.addEventListener('click', () => abrir(!topo.classList.contains('aberto')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && topo.classList.contains('aberto')) { abrir(false); botao.focus(); } });
const solido = () => topo.classList.toggle('solido', scrollY > 24);
addEventListener('scroll', solido, { passive: true }); solido();

/* eclipse entre páginas */
addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (calmo || !a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || url.pathname === location.pathname) return;
  e.preventDefault();
  try { sessionStorage.setItem('eclipse', '1'); } catch {}
  raiz.classList.add('saindo');
  setTimeout(() => location.assign(url.href), 600);
});
addEventListener('pageshow', (e) => { if (e.persisted) raiz.classList.remove('saindo', 'chegando'); });

/* revelações ligadas à rolagem */
if (!calmo) {
  Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.9) return; // o que já está visível não pisca
      gsap.from(el, { y: 36, autoAlpha: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    document.querySelectorAll('[data-eclipse]').forEach((el) => {
      gsap.fromTo(el, { clipPath: 'circle(28% at 50% 0%)' }, { clipPath: 'circle(150% at 50% 0%)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: 0.4 } });
    });
  });
}

/* formulário (só na página de contato) */
if (document.querySelector('[data-form]')) import('./form.js');

/* 3D: carregado depois do conteúdo; sem WebGL fica o desenho em SVG */
const carregar = () => import('./connected.js').then((m) => m.iniciar()).catch(() => {});
if ('requestIdleCallback' in window) requestIdleCallback(carregar, { timeout: 1500 }); else setTimeout(carregar, 400);
