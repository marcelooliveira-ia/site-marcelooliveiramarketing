import { getCollection } from 'astro:content';
import { solucoes } from '../data/solucoes.js';

export async function GET({ site }) {
  const artigos = await getCollection('conteudos');
  const caminhos = ['/', '/solucoes/', ...solucoes.map((s) => `/solucoes/${s.slug}/`), '/sobre/', '/conteudos/', ...artigos.map((a) => `/conteudos/${a.id}/`), '/contato/'];
  const urls = caminhos.map((c) => `<url><loc>${new URL(c, site).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
}
