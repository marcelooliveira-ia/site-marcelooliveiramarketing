# Maquete — Marcelo Oliveira Marketing Digital & IA

Projeto Astro isolado do site publicado (a raiz do repositório continua sendo o site atual).

```bash
npm ci
SITE_URL=https://endereco-da-publicacao npm run build   # gera dist/
```

- `PUBLIC_INDEXAR=sim` libera a indexação (desligada na maquete).
- Novo artigo: um arquivo `.md` em `src/content/conteudos/` (título, resumo, tema, data).
- Especialidades: `src/data/solucoes.js`. Contato e método: `src/data/site.js`.
- Elemento 3D: `src/scripts/connected.js`.
- Formulário: sem backend; monta a mensagem e abre o WhatsApp.
- Medição (GA4/Pixel) não está ligada.
- Futuro: cases reais, quando autorizados, entram como nova coleção em `src/content.config.ts`, com páginas próprias. Nada disso existe nesta versão.
