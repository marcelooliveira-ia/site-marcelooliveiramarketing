/* Connected Motion: quatro fitas, uma por especialidade, que se trançam (abertura),
   correm lado a lado (soluções), viram um só caminho (método) e convergem (contato). */
import { WebGLRenderer, Scene, PerspectiveCamera, Group, BufferGeometry, BufferAttribute, ShaderMaterial, Mesh, DoubleSide, Color, SphereGeometry, MeshBasicMaterial } from 'three';

const vert = /* glsl */`
uniform float uTime, uState, uI;
varying vec3 vN, vP; varying float vU;
const float PI = 3.14159265;
vec3 caminho(float u, float s){
  float t = uTime*.22, f = uI*PI*.5, x = (u-.5)*9.0, env = sin(PI*u);
  vec3 a = vec3(x*.82, sin(u*PI*2.2+f+t)*(.35+env*.85) + (u-.5)*1.7, cos(u*PI*2.2+f+t)*(.25+env*.8));
  vec3 b = vec3(x*.95, (uI-1.5)*.78 + sin(u*5.0+f*.7+t)*.2, sin(u*3.0+f+t)*.35);
  vec3 c = vec3(x, sin(u*PI*2.0)*.95 + (uI-1.5)*.1*(1.2-env), (uI-1.5)*.09);
  float k = 1.0-smoothstep(0.0,.85,u);
  vec3 d = vec3(x*.85, (uI-1.5)*1.35*k*k + sin(u*9.0+f+t*2.0)*.12*k, cos(f)*1.1*k);
  if(s<1.0) return mix(a,b,smoothstep(0.0,1.0,s));
  if(s<2.0) return mix(b,c,smoothstep(0.0,1.0,s-1.0));
  return mix(c,d,smoothstep(0.0,1.0,s-2.0));
}
void main(){
  float u = position.x, lado = position.y;
  vec3 p = caminho(u,uState);
  vec3 T = normalize(caminho(u+.004,uState)-p);
  float giro = u*PI*2.6 + uI*.8 + uTime*.18;
  vec3 B = normalize(cross(T, vec3(0.0,cos(giro),sin(giro))));
  float largura = .15*pow(max(sin(PI*u),0.0),.7)+.012;
  p += B*lado*largura;
  vec4 mv = modelViewMatrix*vec4(p,1.0);
  vN = normalize(normalMatrix*cross(B,T)); vP = mv.xyz; vU = u;
  gl_Position = projectionMatrix*mv;
}`;
const frag = /* glsl */`
uniform vec3 uCor; uniform float uTime, uAlpha, uDim, uI;
varying vec3 vN, vP; varying float vU;
void main(){
  vec3 N = normalize(vN), V = normalize(-vP);
  if(dot(N,V)<0.0) N = -N;
  vec3 L = normalize(vec3(-.4,.7,.6));
  float dif = max(dot(N,L),0.0), esp = pow(max(dot(reflect(-L,N),V),0.0),24.0);
  float borda = pow(1.0-max(dot(N,V),0.0),2.0);
  float sinal = smoothstep(.06,0.0,abs(fract(vU - uTime*.07 - uI*.25)-.5));
  vec3 c = uCor*(.28+.85*dif) + vec3(1.0,.92,.75)*esp*.55 + vec3(.91,.64,0.0)*(borda*.5+sinal*.55);
  gl_FragColor = vec4(c*uDim, uAlpha*smoothstep(0.0,.08,vU)*smoothstep(1.0,.94,vU));
}`;

export function iniciar() {
  const palco = document.querySelector('.palco');
  const canvas = palco.querySelector('canvas');
  const movel = matchMedia('(max-width: 820px)').matches;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, alpha: true, antialias: !movel, powerPreference: 'low-power' }); }
  catch { return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, movel ? 1.25 : 1.75));
  const cena = new Scene(), camera = new PerspectiveCamera(36, 1, 0.1, 60), grupo = new Group();
  camera.position.z = 10; cena.add(grupo);

  const N = movel ? 110 : 240, pos = new Float32Array((N + 1) * 6), idx = [];
  for (let i = 0; i <= N; i++) {
    pos.set([i / N, -1, 0, i / N, 1, 0], i * 6);
    if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const geo = new BufferGeometry(); geo.setAttribute('position', new BufferAttribute(pos, 3)); geo.setIndex(idx);
  const tempo = { value: 0 }, estado = { value: 0 }, alfa = { value: 1 };
  // ordem igual à das especialidades no site
  const fitas = ['#E9A400', '#D9D7D0', '#8B8F97', '#9C7212'].map((cor, i) => {
    const m = new ShaderMaterial({ vertexShader: vert, fragmentShader: frag, side: DoubleSide, transparent: true,
      uniforms: { uTime: tempo, uState: estado, uAlpha: alfa, uI: { value: i }, uCor: { value: new Color(cor) }, uDim: { value: 1 } } });
    const mesh = new Mesh(geo, m); mesh.frustumCulled = false; grupo.add(mesh); return m;
  });
  // cinco pontos do método, visíveis quando as fitas viram um caminho
  const matPonto = new MeshBasicMaterial({ color: '#E9A400', transparent: true });
  const bola = new SphereGeometry(0.12, 20, 20);
  const pontos = [0.14, 0.32, 0.5, 0.68, 0.86].map((u) => {
    const p = new Mesh(bola, matPonto); p.position.set((u - 0.5) * 9, Math.sin(u * Math.PI * 2) * 0.95, 0.15); grupo.add(p); return p;
  });

  let foco = -1;
  document.querySelectorAll('[data-fita]').forEach((el) => {
    const i = Number(el.dataset.fita);
    const on = () => { foco = i; if (calmo) quadro(0); }, off = () => { foco = -1; if (calmo) quadro(0); };
    el.addEventListener('pointerenter', on); el.addEventListener('pointerleave', off);
    el.addEventListener('focus', on); el.addEventListener('blur', off);
  });
  const fixo = document.body.dataset.fita;

  const ler = (el) => ({ s: +el.dataset.state, x: +el.dataset.x, y: +(el.dataset.y ?? 0), k: +(el.dataset.scale ?? 1), a: +(el.dataset.alpha ?? 1) });
  // cada seção é um marco; sem cena própria, herda a da página, discreta depois da primeira dobra
  const base = ler(document.body);
  const marcos = [...document.querySelectorAll('main section, main header.topo-pagina, main .cena')]
    .map((el, i) => ({ el, v: el.dataset.state !== undefined ? ler(el) : { ...base, a: i === 0 ? base.a : 0.2 } }));
  // cena-alvo: interpola entre os marcos conforme o centro da tela
  function alvo() {
    const meio = innerHeight / 2;
    const lista = marcos.map((m) => { const r = m.el.getBoundingClientRect(); return { c: r.top + Math.min(r.height, innerHeight) / 2, f: r.bottom - innerHeight / 2, v: m.v }; });
    if (meio <= lista[0].c) return { ...lista[0].v };
    for (let i = 1; i < lista.length; i++) {
      const A = lista[i - 1], B = lista[i];
      if (meio > B.c) continue;
      // a cena se mantém enquanto a seção ocupa a tela e muda na passagem para a próxima
      const ini = Math.max(A.c, A.f), t = B.c > ini ? Math.min(1, Math.max(0, (meio - ini) / (B.c - ini))) : 1, r = {};
      for (const k in A.v) r[k] = A.v[k] + (B.v[k] - A.v[k]) * t;
      return r;
    }
    return { ...lista.at(-1).v };
  }

  let w = 0, h = 0, px = 0, py = 0;
  const atual = alvo();
  function medir() {
    if (canvas.clientWidth === w && canvas.clientHeight === h) return;
    w = canvas.clientWidth; h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  if (!movel) addEventListener('pointermove', (e) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; }, { passive: true });

  function quadro(seg) {
    medir();
    const a = alvo(), q = calmo ? 1 : 0.06;
    for (const k in atual) atual[k] += (a[k] - atual[k]) * q;
    const estreito = camera.aspect < 1;
    tempo.value = calmo ? 3 : seg;
    estado.value = atual.s;
    alfa.value = atual.a * (estreito ? 0.6 : 1);
    grupo.position.set(estreito ? atual.x * 0.2 : atual.x, atual.y + (estreito ? 2.2 : 0), 0);
    grupo.scale.setScalar(atual.k * (estreito ? 0.56 : Math.min(1, camera.aspect / 1.6)));
    grupo.rotation.set(py * 0.18, px * 0.28 - 0.18, Math.max(0, 1 - atual.s) * 0.2);
    const ativo = fixo !== undefined ? Number(fixo) : foco;
    fitas.forEach((m, i) => { const d = m.uniforms.uDim; const t = ativo < 0 || ativo === i ? 1 : 0.22; d.value += (t - d.value) * (calmo ? 1 : 0.1); });
    const peso = Math.max(0, 1 - Math.abs(atual.s - 2) * 1.6);
    matPonto.opacity = peso * alfa.value; pontos.forEach((p) => (p.visible = peso > 0.01));
    renderer.render(cena, camera);
  }

  let id = 0;
  const laco = (ms) => { quadro(ms / 1000); id = requestAnimationFrame(laco); };
  const ligar = () => { if (!id && !calmo && !document.hidden) id = requestAnimationFrame(laco); };
  const parar = () => { cancelAnimationFrame(id); id = 0; };
  document.addEventListener('visibilitychange', () => (document.hidden ? parar() : ligar()));
  canvas.addEventListener('webglcontextlost', () => { parar(); palco.classList.remove('pronto'); });
  quadro(3); palco.classList.add('pronto'); ligar();
  if (calmo) { addEventListener('scroll', () => quadro(3), { passive: true }); addEventListener('resize', () => quadro(3)); }
}
