# Conti di Casa

**Chi ha pagato cosa, chi deve quanto.** Dividi le spese con coinquilini, famiglia, amici o compagni di viaggio. Gratis, senza account e senza pubblicità.

👉 **Usalo subito:** https://freeshelf-it.github.io/conti-di-casa/

Fa parte di [FreeShelf](https://freeshelf-it.github.io/), la raccolta di programmi gratuiti per tutti.

## Cosa fa

- **Gruppi** per la casa, il viaggio, la cena tra amici: quanti ne vuoi.
- **Quattro modi di dividere** ogni spesa: in parti uguali (tra tutti o solo alcuni), a quote (chi ha la stanza grande paga di più), a importi esatti, a percentuali. I centesimi non si perdono mai.
- **Spese che si ripetono ogni mese**: affitto, bollette e internet si aggiungono da soli.
- **Per mettersi in pari** con il minor numero di passaggi: basta spuntare la casella quando i soldi sono stati dati.
- **La tua situazione in grande**: "Devi 14,20 € a Luca" oppure "Ti spettano 38,50 €".
- **Statistiche**: per categoria, mese per mese, chi ha pagato e chi ha consumato.
- **Condivisione con un link**: tutto il gruppo viaggia dentro il link, compresso. Chi lo apre vede le spese e può aggiungerne; rimandando il link le spese si uniscono senza doppioni.
- **Riepilogo pronto** da incollare su WhatsApp, **file CSV** per Excel, **stampa o PDF**, **copia di sicurezza** da ripristinare.
- Si installa come app sul telefono e **funziona anche senza connessione**.

## Privacy

I conti restano nel browser del tuo dispositivo. Non c'è nessun server, nessun account, nessun cookie; solo un conteggio anonimo di visite e utilizzi. Il link di condivisione contiene i dati del gruppo dopo il simbolo `#`, che i browser non inviano al server.

## Come funziona dentro

Un'unica pagina HTML con CSS e JavaScript, senza librerie esterne. Gli importi sono gestiti in centesimi interi; la divisione usa il metodo del resto più grande, così la somma delle parti è sempre uguale al totale. La condivisione usa `CompressionStream` (deflate) e Base64 nel frammento dell'indirizzo. Due copie dello stesso gruppo si uniscono voce per voce: vince la versione modificata più di recente, e le eliminazioni viaggiano come "voci cancellate" così non ricompaiono.

Caratteri inclusi in `vendor/font/`: Kalam e Atkinson Hyperlegible, entrambi con licenza SIL Open Font License 1.1 (testo in `vendor/LICENZE.txt`).

## Usarlo sul tuo sito

Copia la cartella così com'è su qualsiasi hosting statico (GitHub Pages, Netlify, una chiavetta USB…). Non serve compilare niente.

## Licenza

MIT: puoi usarlo, modificarlo e ridistribuirlo liberamente. Il programma è fornito così com'è: controlla sempre i conti importanti.
