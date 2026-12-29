import type { Texts } from './en.ts';

export const it: Texts = {
  title: 'Controllo di accessibilità: {site}',
  date: 'Data',
  pages: 'Pagine controllate',
  weights: {
    stop: 'Qui qualcuno non può andare avanti',
    hard: 'Difficile da usare',
    advice: 'Non obbligatorio, ma aiuta',
  },
  clean: 'Il programma non ha trovato nulla da correggere.',
  limits:
    'Un programma trova solo una parte dei problemi. Se i testi hanno senso, se l’ordine è logico e come suona la pagina in un lettore di schermo deve giudicarlo una persona. Questo rapporto non è un certificato.',
  way: 'Il percorso del tasto Tab',
  wayText: 'Così una persona senza mouse si muove nella pagina. Ogni numero è una pressione del tasto Tab.',
  wayStops: 'Fermate: {count}.',
  wayCut:
    'Il programma ha smesso di contare dopo {count} fermate, quindi il resto della pagina non è stato percorso.',
  wayNone: 'Il tasto Tab non si ferma in nessun punto di questa pagina.',
  wayPicture: 'Immagine della pagina con le fermate del tasto Tab disegnate sopra',
  place: 'Dove',
  code: 'Codice',
  change: 'Che cosa cambiare',
  more: 'Altri punti con lo stesso difetto: {count}',
  rule: 'WCAG {number}, livello {level}',
  now: 'Ora',
  better: 'Sufficiente',
  picture: 'Il punto nella pagina, incorniciato',
  failed: 'Pagine che non si sono aperte',
  rules: {
    trap: {
      what: 'La tastiera resta intrappolata qui: il tasto Tab gira in tondo. Punti che non si possono più raggiungere: {missed}.',
      fix: 'Lasci che Tab esca dall’ultimo elemento e Maiusc+Tab dal primo. Solo una finestra aperta può trattenere il focus, e allora il tasto Esc deve chiuderla.',
    },
    mouseOnly: {
      what: 'Questo reagisce solo al mouse. Con una tastiera, un sensore o un lettore di schermo non si può attivare.',
      fix: 'Usi un elemento button, o un link se apre un’altra pagina. Un div cliccabile avrebbe bisogno di tabindex, di un role e di una gestione propria di Invio e Spazio.',
    },
    'mouseOnly.skipped': {
      what: 'Il tasto Tab lo salta, quindi senza mouse non si può usare.',
      fix: 'Cerchi uno script che toglie subito il focus, come onfocus="blur()", o che lo sposta altrove.',
    },
    'nameless.button': {
      what: 'Un lettore di schermo qui dice solo «pulsante», senza una parola su che cosa fa.',
      fix: 'Metta del testo nel pulsante. Se mostra solo un’icona, aggiunga aria-label con l’azione, per esempio «Chiudi».',
    },
    'nameless.link': {
      what: 'Un lettore di schermo qui dice solo «link», senza una parola su dove porta.',
      fix: 'Metta del testo nel link. Se contiene solo un’immagine, indichi la destinazione nel testo alt dell’immagine.',
    },
    field: {
      what: 'Questo campo non ha etichetta. Chi non vede la pagina non sa che cosa scrivere.',
      fix: 'Colleghi un’etichetta al campo: <label for="…"> con l’id del campo, oppure metta il campo dentro label.',
    },
    placeholder: {
      what: 'Solo il suggerimento «{text}» dice che cosa va qui, e sparisce con la prima lettera.',
      fix: 'Aggiunga un’etichetta che resti visibile. Il suggerimento può restare come esempio.',
    },
    focusUnseen: {
      what: 'Qui non cambia nulla quando arriva il focus, e chi usa la tastiera perde il segno.',
      fix: 'Dia a :focus-visible un contorno chiaro, per esempio outline: 3px solid. Cerchi outline: none negli stili.',
    },
    focusCovered: {
      what: 'Quando arriva il focus, l’elemento sta completamente dietro un altro: {cover}.',
      fix: 'Lasci spazio alle barre fisse con scroll-padding, o sposti il focus nel livello superiore.',
    },
    focusHidden: {
      what: 'Il focus va su qualcosa che non si vede.',
      fix: 'Tolga dall’ordine i menu e le finestre chiusi con display: none, hidden o inert. Un link per saltare al contenuto deve comparire quando riceve il focus.',
    },
    image: {
      what: 'Questa immagine non ha testo alternativo. Un lettore di schermo la salta o legge il nome del file.',
      fix: 'Aggiunga alt e dica lì che cosa racconta l’immagine. Se è solo decorazione, scriva alt="".',
    },
    'image.file': {
      what: 'Il testo alternativo è solo un nome di file: «{alt}».',
      fix: 'Scriva che cosa mostra l’immagine e perché è lì.',
    },
    frame: {
      what: 'Questa pagina incorporata non ha titolo, quindi un lettore di schermo non può dire che cosa contiene.',
      fix: 'Aggiunga title all’iframe, per esempio «Mappa con il nostro indirizzo».',
    },
    reference: {
      what: '{attribute} rimanda a «{id}», ma nulla nella pagina ha questo id.',
      fix: 'Corregga l’id o tolga l’attributo.',
    },
    contrast: {
      what: 'Il testo si distingue male dallo sfondo: il contrasto è {ratio} a 1, ne serve almeno {wanted} a 1.',
      fix: 'Renda il testo più scuro o più chiaro, oppure cambi lo sfondo.',
    },
    'contrast.picture': {
      what: 'In alcuni punti il testo si perde nell’immagine o nella sfumatura dietro: il contrasto è {ratio} a 1, ne serve almeno {wanted} a 1.',
      fix: 'Metta uno strato uniforme o semitrasparente tra l’immagine e il testo.',
    },
    narrow: {
      what: 'Questo non entra in uno schermo stretto: la pagina ha bisogno di {width} pixel e ce ne sono 320. Lo stesso accade al computer con lo zoom al 400%.',
      fix: 'Sostituisca le larghezze fisse con max-width e lasci andare a capo le colonne. Solo tabelle, mappe e simili possono essere più larghe, in un riquadro che scorre da sé.',
    },
    spacing: {
      what: 'Se un lettore aumenta lo spazio tra lettere e righe, una parte di questo testo viene tagliata.',
      fix: 'Sostituisca l’altezza fissa con min-height e non nasconda ciò che non entra.',
    },
    zoom: {
      what: 'La pagina vieta di ingrandire con due dita.',
      fix: 'Tolga user-scalable=no e maximum-scale dal tag viewport.',
    },
    target: {
      what: 'Questo è difficile da colpire: {width} per {height} pixel, con un vicino molto vicino.',
      fix: 'Lo porti ad almeno 24 per 24 pixel con padding, o lasci più spazio intorno.',
    },
    motion: {
      what: 'Questo continua a muoversi anche se il visitatore ha chiesto al sistema meno movimento. Distrae, e ad alcuni dà le vertigini.',
      fix: 'Fermi l’animazione dentro @media (prefers-reduced-motion: reduce), o offra un pulsante di pausa.',
    },
    sound: {
      what: 'L’audio parte da solo e copre il lettore di schermo.',
      fix: 'Tolga autoplay o parta senza audio.',
    },
    language: {
      what: 'La pagina non dice in che lingua è, e un lettore di schermo può leggerla con la pronuncia sbagliata.',
      fix: 'Indichi la lingua nel tag html, per esempio lang="it".',
    },
    'language.wrong': {
      what: 'La pagina indica come lingua «{lang}», ma il testo usa un’altra scrittura.',
      fix: 'Cambi lang nel tag html insieme alla lingua del testo.',
    },
    title: {
      what: 'La pagina non ha titolo. È la prima cosa che dice un lettore di schermo e il nome della scheda.',
      fix: 'Aggiunga title: prima la pagina, poi il sito.',
    },
    'headings.none': {
      what: 'Non c’è un titolo principale. Molte persone con un lettore di schermo si orientano saltando da un titolo all’altro.',
      fix: 'Segni il nome della pagina come h1.',
    },
    'headings.jump': {
      what: 'I titoli saltano dal livello {from} al livello {to}, come se in mezzo mancasse qualcosa.',
      fix: 'Scelga il livello in base alla struttura della pagina e la dimensione con il CSS.',
    },
    main: {
      what: 'La parte principale della pagina non è segnalata, quindi un lettore di schermo non può andarci direttamente.',
      fix: 'Metta il contenuto in un elemento main.',
    },
  },
};
