---
name: pubblica-progetto
description: Pubblica sul sito un progetto già revisionato (draft false, build, commit e push su GitHub). Usalo quando Michele dice "pubblica <progetto>" o "metti online".
---

# Pubblica progetto

1. Individua lo slug (chiedi se non è chiaro) e leggi `src/content/projects/<slug>/index.md` e `it.md`.
2. Fai girare l'agente `revisore-tecnico`. Se il verdetto è **NON PRONTA**, fermati e mostra i problemi.
3. Se la scheda o la traduzione contengono `DA COMPLETARE`, fermati: il sito non compilerebbe.
4. Mostra a Michele il riepilogo (titolo, link MakerWorld se presente, "stampato su richiesta" sì/no, in evidenza sì/no) e chiedi conferma esplicita.
5. Con la conferma: imposta `draft: false`, poi chiedi all'agente `sviluppatore-sito` la build di controllo.
6. Se la build passa: `git add` della sola cartella del progetto, commit `Add project: <titolo>`, `git push`. GitHub Actions pubblica il sito in 1–2 minuti.
7. Se manca il repository remoto, spiega a Michele come collegarlo (vedi README.md) invece di procedere.
