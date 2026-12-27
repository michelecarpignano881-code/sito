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

  // Link Satispay per pagare i pezzi stampati. Se vuoto, il pulsante non compare.
  satispayUrl: 'https://web.satispay.com/download/qrcode/S6Y-SVN--0182E9AE-6764-7A73-BA02-A312914281A5',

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

  // false = Shop sospeso: voce del menu non cliccabile e pagina /shop/ con il solo avviso,
  // senza modulo né Satispay. Il contenuto resta in ShopView.astro: metti true per riaprirlo.
  shopOpen: false,

  // false = servizio di riparazione non attivo, come lo Shop: voce del menu non cliccabile e
  // pagina /repairs/ con il solo avviso. Il contenuto completo si vede in anteprima (npm run dev).
  // Prima di mettere true, con l'ok di Michele: parte fiscale chiarita, dati completati in
  // src/content/repair-service/, partita IVA indicata nel sito se aperta, e informativa privacy
  // aggiornata (oggi parla solo del modulo dello Shop).
  repairServiceOpen: false,
};
