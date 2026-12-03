// Impostazioni generali del sito. Modifica qui nome, contatti e profili.
// Lascia una stringa vuota '' per nascondere un link.

export const SITE = {
  // Nome del marchio (brand identity "Carpi Lab") e titolo completo per la home e i motori di ricerca
  name: 'Carpi Lab',
  fullName: 'Carpi Lab — Michele Carpignano',
  author: 'Michele Carpignano',

  // Email per le richieste di stampe. Se vuota, il pulsante "Request a print"
  // non compare. DA COMPLETARE
  contactEmail: 'michelecarpignano881@gmail.com',

  // Profilo MakerWorld (pagina con tutti i tuoi modelli). DA COMPLETARE
  makerworldProfile: '',

  // Altri profili (facoltativi)
  instagram: 'https://www.instagram.com/michele_carpignano.zip/',
  linkedin: 'https://www.linkedin.com/in/michele-carpignano',
  github: '',

  // CV in PDF per i colloqui: metti il file in public/cv.pdf e scrivi '/cv.pdf'
  cvPath: '',

  // true = il sito è online ma "solo con il link": i motori di ricerca non lo indicizzano
  // (meta robots + public/robots.txt). Metti false quando vuoi che compaia su Google.
  unlisted: true,
};
