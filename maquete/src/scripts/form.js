const form = document.querySelector('[data-form]');
const status = form.querySelector('.status');
const regras = {
  nome: (v) => v.trim().length >= 2 || 'Informe o seu nome.',
  telefone: (v) => /^\D*(\d\D*){10,13}$/.test(v) || 'Informe o telefone com DDD.',
  email: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Confira o e-mail.',
  solucao: (v) => !!v || 'Escolha uma opção.',
  mensagem: (v) => v.trim().length >= 10 || 'Descreva a necessidade em pelo menos 10 caracteres.',
};
function validar(nome) {
  const campo = form.elements[nome], r = regras[nome](campo.value);
  campo.setAttribute('aria-invalid', String(r !== true));
  document.getElementById(`erro-${nome}`).textContent = r === true ? '' : r;
  return r === true;
}
for (const nome in regras) {
  form.elements[nome].addEventListener('blur', () => form.elements[nome].value && validar(nome));
  form.elements[nome].addEventListener('input', () => form.elements[nome].getAttribute('aria-invalid') === 'true' && validar(nome));
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const falhas = Object.keys(regras).filter((n) => !validar(n));
  if (falhas.length) { status.textContent = 'Revise os campos destacados.'; form.elements[falhas[0]].focus(); return; }
  const v = (n) => form.elements[n].value.trim();
  const texto = [`Olá, Marcelo. Meu nome é ${v('nome')}.`, v('empresa') && `Empresa: ${v('empresa')}`, `Telefone: ${v('telefone')}`,
    v('email') && `E-mail: ${v('email')}`, `Interesse: ${v('solucao')}`, null, v('mensagem')].filter((x) => x || x === null).map((x) => x ?? '');
  const url = `https://wa.me/${form.dataset.form}?text=${encodeURIComponent(texto.join('\n'))}`;
  status.textContent = 'Mensagem pronta. Envie-a no WhatsApp para concluir. ';
  const link = Object.assign(document.createElement('a'), { href: url, target: '_blank', rel: 'noopener', textContent: 'Abrir o WhatsApp', className: 'seta' });
  status.append(link);
  window.open(url, '_blank', 'noopener');
});
