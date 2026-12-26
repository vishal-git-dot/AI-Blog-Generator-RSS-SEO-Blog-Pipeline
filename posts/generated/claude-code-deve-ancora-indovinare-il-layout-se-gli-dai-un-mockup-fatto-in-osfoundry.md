---
title: "Claude Code deve ancora indovinare il layout se gli dai un mockup fatto in osFoundry?"
slug: "claude-code-deve-ancora-indovinare-il-layout-se-gli-dai-un-mockup-fatto-in-osfoundry"
author: "BBT"
source: "devto_ai"
published: "Sat, 26 Dec 2026 21:30:47 +0000"
description: ""Un'immagine vale più di mille parole" è un buon consiglio per i prompt. Un piano scritto può suonare giusto mentre tu e il modello immaginate schermate dive..."
keywords: "non, layout, per, con, frame, etichetta, testo, mockup"
generated: "2026-12-26T21:35:20.227937"
---

# Claude Code deve ancora indovinare il layout se gli dai un mockup fatto in osFoundry?

## Overview

"Un'immagine vale più di mille parole" è un buon consiglio per i prompt. Un piano scritto può suonare giusto mentre tu e il modello immaginate schermate diverse, come mostra questo articolo sulla progettazione di interfacce con una finestra venuta male. Quindi di solito si consiglia di disegnare prima un mockup e darlo a Claude Code. Dopo, si dice, non resta niente da indovinare. Quest'ultimo passaggio si può verificare senza alcuna IA. Basta prendere un mockup e contare quanti layout diversi produrrebbero esattamente quell'immagine. La prova: sei scelte innocue La schermata è un annuncio di un'app inventata per scambiare piante, su un telefono largo 393 punti: una foto, un nome, un'etichetta di stato e un pulsante principale in basso. Sei sue parti si possono costruire in due modi: Parte Un modo Un altro modo Margine laterale 16 fisso 4,07% della larghezza Foto 88 fisso 22,4% della larghezza Colonna di testo riempie lo spazio rimasto 177 fisso Nome lungo va a capo una riga, tagliato Etichetta di stato larga quanto il testo 64 fisso Pulsante principale ancorato in basso 24 sotto la lista Due opzioni, sei volte, fanno 64 layout. Un breve script Python posiziona i riquadri di ciascuno e confronta posizioni e dimensioni. La larghezza del testo è stimata in mezzo corpo del carattere per lettera: approssimativa, ma uguale per tutti. Il risultato a 393 di larghezza layouts tried: 64 identical to the mockup at 393 wide: 64 Tutti. La tabella è stata scelta perché fosse possibile, quindi il numero non stupisce. Conta che ogni opzione sia qualcosa che uno sviluppatore sensato scriverebbe. Un margine in percentuale non è un errore. Nemmeno un pulsante che segue la lista. L'immagine non ha un'opinione su nulla di tutto ciò. Poi gli stessi 64 sono stati messi su un telefono largo 320: different results: 10 wider than the screen: 32 worst overflow: 73 px Metà dei layout che coincidevano perfettamente con il mockup ora esce di lato. Sono quelli con la colonna di testo fissa. Quindi l'affermazione è vera a metà Un mockup stabilisce l'aspetto della schermata a una dimensione e con certi dati. Non dice che cosa cede quando cambiano la dimensione o i dati. In termini di layout, hai mostrato i valori e tenuto per te le regole. Claude Code non sceglie a caso tra 64 opzioni, ovviamente. Può leggere i tuoi componenti e seguirli, e questo probabilmente risolve alcune delle sei. Lo script misura quanto l'immagine lascia aperto, non quante volte Claude sbaglia. Quale secondo frame aiuta di più? Se un frame non basta, la domanda successiva è quale aggiungere. Lo script ha provato ogni candidato e contato i layout ancora possibili: Mockup più Layout rimasti Ancora indecisi la stessa schermata larga 320 4 etichetta, pulsante principale un nome di 46 caratteri 16 margine, foto, colonna di testo, etichetta un'etichetta di stato più lunga 16 margine, foto, nome, pulsante principale una lista vuota 32 tutto tranne il pulsante principale Il telefono stretto vince nettamente. Un solo frame in più porta da 64 a 4. Con il nome lungo ne restano 2, con l'etichetta più lunga ne resta 1. La lista vuota arriva ultima, anche se per gli utenti conta molto. È una decisione sui contenuti e vincola appena il layout. Esempio: gli stessi tre annunci a 393 e 320 di larghezza, nel frame stretto il nome lungo occupa più righe Questa coppia è stata fatta nell'Interface Editor di osFoundry . Racchiude tre delle quattro prove in due frame: schermo stretto, nome lungo ed etichetta più lunga. In un editor con auto layout il secondo frame costa poco. La colonna di testo riempie lo spazio, la foto ha dimensione fissa, l'etichetta si adatta al testo e il frame è semplicemente più stretto. Se qualcosa si rompe, lo vedi mentre stai ancora disegnando. Oppure scrivi le regole L'altro modo per passare da 64 a 1 è dire le regole. Per questa schermata, quattro righe coprono tutti e sei i punti: Margine laterale 16 a ogni larghezza. Foto 88 x 88, non scala mai. La colonna di testo prende la larghezza rimasta. I nomi vanno a capo. L'etichetta di stato è larga quanto il testo e non si restringe mai. "Offer a plant" è ancorato in fondo allo schermo. È meno lavoro di un secondo frame, purché tu conosca già le regole. Molti non le conoscono finché non vedono la versione stretta. Disegnala una volta per trovarle, poi scrivile. La guida di OpenAI per Codex chiede le stesse cose dall'altro lato: più riferimenti invece di uno, desktop e mobile, più viste vuote o in caricamento , con brevi note dove l'immagine non è chiara. Il consiglio non dipende dal modello, perché la lacuna sta nell'immagine. Controlla alla larghezza che non hai disegnato Qualunque cosa consegni, chiedi un controllo a una dimensione che non era nel mockup. Nell'articolo di Anthropic sui layout responsive (ottobre 2025), Claude Code prova le proprie modifiche a 320 e 512 px cercando lo scorrimento laterale. In questo esperimento, 320 da solo avrebbe svelato tutti i 32 layout che escono. Un frame a 393 non può farlo, per quanto sia disegnato con cura. Per provare con la tua schermata, copia il frame, portalo a 320 e inserisci il tuo nome reale più lungo. L'editor è incluso nell' app desktop di osFoundry , e qualsiasi strumento di design con auto layout mostrerà la stessa cosa.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/bbt-it/claude-code-deve-ancora-indovinare-il-layout-se-gli-dai-un-mockup-fatto-in-osfoundry-39i6

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
