// Impostazioni generali del sito. Modifica qui nome, contatti e profili.
// Lascia una stringa vuota '' per nascondere un link.

export const SITE = {
  // Nome del marchio (brand identity "Carpi Lab") e titolo completo per la home e i motori di ricerca
  name: 'Carpi Lab',
  fullName: 'Carpi Lab — Michele Carpignano',
  author: 'Michele Carpignano',

  // Email mostrata in "Chi sono". Se vuota, il pulsante "Contattami" non compare.
  contactEmail: 'michelecarpignano881@gmail.com',

  // Profilo MakerWorld (pagina con tutti i tuoi modelli)
  makerworldProfile: 'https://makerworld.com/it/@michelecarpi',

  // Altri profili (facoltativi)
  instagram: 'https://www.instagram.com/michele_carpignano.zip/',
  linkedin: 'https://www.linkedin.com/in/michele-carpignano',
  github: '',

  // true = il sito è online ma "solo con il link": i motori di ricerca non lo indicizzano
  // (meta robots + public/robots.txt). Metti false quando vuoi che compaia su Google.
  unlisted: true,
};
