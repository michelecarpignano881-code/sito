// @ts-check
import { defineConfig } from 'astro/config';
import devVideoRange from './src/integrations/dev-video-range.mjs';

export default defineConfig({
  // Indirizzo su GitHub Pages (repository "sito"). Se un giorno usi un dominio tuo,
  // metti qui il dominio (es. https://tuodominio.com) e togli la riga "base".
  site: 'https://michelecarpignano881-code.github.io',
  base: '/sito',
  trailingSlash: 'always',
  // Anteprima: video a pezzi per Safari su iPhone (vedi src/integrations/dev-video-range.mjs)
  integrations: [devVideoRange()],
});
