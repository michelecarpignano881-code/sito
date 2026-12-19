---
# Traduzione italiana — solo testi. I dati tecnici restano in index.md.
# process e gallery: stesso ordine e stesso numero di voci di index.md.
title: "Restauro di un supporto laptop Muji: gommini di ricambio stampati in 3D"
summary: "Due dei quattro gommini antiscivolo del mio supporto laptop pieghevole Muji erano spariti, e il portatile scivolava. Ho misurato le tasche vuote, modellato in Fusion un gommino parametrico e ne ho stampati di nuovi in TPU flessibile."
coverAlt: "Prima e dopo, con la stessa inquadratura: a sinistra un'asta del supporto Muji con la tasca del gommino vuota, a destra la stessa asta con il nuovo gommino in TPU nero inserito nella tasca."
coverLabels: ["Prima", "Dopo"]
gallery:
  - alt: "Il supporto Muji restaurato, aperto a X e visto dall'alto: i due nuovi gommini in TPU nero sulle aste in alto e i due gommini grigi originali sulle aste in basso."
    labels: ["Gommino nuovo", "Gommino nuovo", "Gommino originale", "Gommino originale"]
  - alt: "Supporto laptop pieghevole in alluminio Muji aperto a X su una scrivania di legno. Le due aste in basso hanno ancora i gommini grigi; sulle due aste in alto restano solo le tasche vuote."
    labels: ["Tasca vuota", "Tasca vuota", "Gommino originale", "Gommino originale"]
  - alt: "Primo piano di un'asta in basso del supporto con il gommino grigio originale, un rettangolo con gli angoli arrotondati incassato in una tasca poco profonda."
    labels: ["Gommino originale", "Gancio"]
  - alt: "Primo piano di un'asta in alto del supporto: il gommino manca e nella tasca vuota si vede la colla vecchia."
    labels: ["Tasca vuota"]
  - alt: "Un'altra asta in alto con la tasca vuota e i residui di colla dove c'era il gommino."
    labels: ["Tasca vuota"]
  - alt: "Un gommino stampato in TPU nero su un tappetino da taglio: si vedono gli angoli arrotondati e la superficie superiore texturizzata."
    labels: ["Gommino in TPU"]
  - alt: "Un gommino stampato in TPU nero sull'angolo di un tappetino da taglio con la scala in centimetri, lungo circa 2,6 cm."
    labels: ["Gommino in TPU"]
  - alt: "Il gommino di prova in TPU nero accanto a una tasca vuota sul supporto chiuso: la sagoma corrisponde alla tasca."
    labels: ["Gommino di prova", "Tasca vuota"]
process:
  - title: "Due gommini persi, un supporto che scivola"
    text: "Ho questo supporto pieghevole in alluminio di Muji da circa un anno, e viaggia con me: in biblioteca, a casa di amici. Il portatile appoggia su quattro piccoli gommini grigi, incassati in tasche poco profonde sulle aste. Col tempo i due gommini in alto si sono staccati, lasciando solo le tasche vuote e un po' di colla vecchia. Il supporto si apriva e funzionava ancora, ma il portatile non stava più fermo: scivolava. Tutto il resto era in ottimo stato, solido e ben fatto, quindi ripararlo aveva più senso che ricomprarlo. I due gommini in basso c'erano ancora, e mi hanno dato la forma originale da copiare: un rettangolo piatto con gli angoli arrotondati."
    imageAlt: "Tasca vuota su un'asta in alto del supporto, con la colla vecchia dove c'era il gommino."
    labels: ["Tasca vuota"]
  - title: "Misurare la tasca, modellare il gommino"
    text: "La pagina del prodotto Muji non riporta né le misure né il materiale dei gommini, quindi l'unico riferimento è stato il calibro. La tasca misura circa 26 × 6 mm ed è profonda meno di 1 mm. Ho modellato il gommino in Fusion come pezzo parametrico: lunghezza, larghezza, spessore, raggio degli angoli e gioco sono parametri utente, così ogni correzione è un solo numero da cambiare. Il raggio degli angoli (1,5 mm) è stimato dalle foto, non misurato. La prima versione era spessa 1 mm, per sporgere un po' dalla tasca e fare presa sul portatile."
    imageAlt: "Un gommino stampato in TPU nero su un tappetino da taglio con la scala in centimetri."
    labels: ["Gommino in TPU"]
  - title: "Versione 2: lo spazio per entrare"
    text: "Un gommino tagliato esattamente sulla tasca rischia di non entrare: la stampa tende a uscire un filo più grande, e le misure sono approssimative. La versione 2 toglie 0,1 mm per lato, per un totale di 25,8 × 5,8 × 1 mm. Quel piccolo spazio lascia posto anche alla colla."
  - title: "Stampa in TPU"
    text: "I gommini sono stampati in TPU 95A HF di Bambu Lab, un filamento flessibile, su una Bambu Lab X1 Carbon con ugello da 0,4 mm e piatto texturizzato. Con pezzi così sottili ogni strato conta, quindi l'altezza layer è 0,1 mm, con il primo layer da 0,2 mm."
  - title: "Stampe di prova: trovare lo spessore"
    text: "Il primo gommino di prova aveva la sagoma giusta e copriva la tasca quasi alla perfezione, ma era troppo spesso: sporgeva parecchio dall'alluminio, mentre i gommini originali stanno quasi a filo. I motivi erano due: era più spesso della profondità della tasca, e nella tasca c'era ancora la colla vecchia. Così ho pulito la tasca e ho stampato una serie di quattro gommini da 0,5, 0,6, 0,7 e 0,8 mm, ognuno con lo spessore inciso sotto. Quello da 0,5 mm era il migliore dei quattro, e ho fatto un passo in più, scendendo a 0,4 mm. I gommini di prova erano ancora un filo più grandi della tasca, quindi il gioco è passato da 0,1 a 0,2 mm per lato."
    imageAlt: "Il gommino di prova in TPU nero inserito nella tasca del supporto, che sporge visibilmente dalla superficie di alluminio."
    labels: ["Gommino di prova", "Gancio"]
  - title: "Versione 3: il gommino finale"
    text: "Il gommino finale misura 25,6 × 5,6 × 0,4 mm. Entrambi i gommini mancanti sono di nuovo al loro posto: due nuovi, neri, sulle aste in alto, accanto ai due grigi originali sulle aste in basso. La foto di copertina mostra la stessa asta prima e dopo, dalla stessa angolazione."
    imageAlt: "Il supporto restaurato visto dall'alto, con i due nuovi gommini neri sulle aste in alto."
    labels: ["Gommino nuovo", "Gommino nuovo", "Gommino originale", "Gommino originale"]
# Dati mostrati in pagina, tradotti (i valori tecnici sono quelli di index.md)
category: "ricambi"
tags: [restauro, ricambio, Muji, supporto laptop, TPU, parametrico]
print:
  printer: "Bambu Lab X1 Carbon"
  colors: ["Nero"]
  parts: "1 modello di gommino, stampato una volta per ogni gommino mancante (2 su questo supporto)"
  dimensions: "25,6 × 5,6 × 0,4 mm (un gommino)"
---
