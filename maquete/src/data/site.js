export const site = {
  nome: 'Marcelo Oliveira Marketing Digital & IA',
  whatsapp: '5521990800215',
  whatsappVisivel: '(21) 99080-0215',
  instagram: 'https://www.instagram.com/marcelooliveira.ia/',
  instagramNome: '@marcelooliveira.ia',
  cidade: 'Rio de Janeiro, RJ',
};

// Maquete fica fora dos buscadores para não competir com o site oficial.
// Na versão definitiva: PUBLIC_INDEXAR=sim
export const indexar = import.meta.env.PUBLIC_INDEXAR === 'sim';

export const wa = (msg = 'Olá, Marcelo. Quero conversar sobre a presença digital da minha empresa.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const menu = [
  { href: '/', label: 'Início' },
  { href: '/solucoes/', label: 'Soluções' },
  { href: '/sobre/', label: 'Sobre' },
  { href: '/conteudos/', label: 'Conteúdos' },
  { href: '/contato/', label: 'Contato' },
];

export const metodo = [
  { t: 'Entendimento', d: 'Conversa sobre o negócio, o público, o que já existe e onde está a dificuldade.' },
  { t: 'Estratégia', d: 'Prioridades, escopo e ordem de execução definidos por escrito antes de produzir.' },
  { t: 'Desenvolvimento', d: 'Criação de peças, páginas, assistentes e fluxos, com pontos de revisão no caminho.' },
  { t: 'Implementação', d: 'Publicação, integração e testes para que tudo funcione no dia a dia da empresa.' },
  { t: 'Evolução', d: 'Acompanhamento contínuo para ajustar o que for preciso e decidir o próximo passo.' },
];
