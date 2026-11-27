// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // DA COMPLETARE: metti qui il dominio definitivo (es. https://tuodominio.com).
  // Serve per i link canonici e per le versioni EN/IT lette dai motori di ricerca.
  site: 'https://example.com',
  // Se pubblichi su GitHub Pages SENZA dominio personalizzato, in un repository
  // che non si chiama <utente>.github.io, imposta: base: '/nome-repository'
  trailingSlash: 'always',
});
