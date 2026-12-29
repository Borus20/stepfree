import type { Texts } from './en.ts';

export const de: Texts = {
  title: 'Prüfung der Barrierefreiheit: {site}',
  date: 'Datum',
  pages: 'Geprüfte Seiten',
  weights: {
    stop: 'Hier kommt jemand nicht weiter',
    hard: 'Schwer zu benutzen',
    advice: 'Nicht vorgeschrieben, aber hilfreich',
  },
  clean: 'Das Programm hat nichts zu verbessern gefunden.',
  limits:
    'Ein Programm findet nur einen Teil der Probleme. Ob die Texte sinnvoll sind, ob die Reihenfolge stimmt und wie die Seite im Screenreader klingt, muss ein Mensch beurteilen. Dieser Bericht ist kein Zertifikat.',
  way: 'Der Weg der Tabulatortaste',
  wayText:
    'So bewegt sich ein Mensch ohne Maus durch die Seite. Jede Nummer ist ein Druck auf die Tabulatortaste.',
  wayStops: 'Stationen: {count}.',
  wayCut: 'Nach {count} Stationen hat das Programm aufgehört, der Rest der Seite wurde nicht abgelaufen.',
  wayNone: 'Die Tabulatortaste hält auf dieser Seite nirgends.',
  wayPicture: 'Bild der Seite mit den eingezeichneten Stationen der Tabulatortaste',
  place: 'Wo',
  code: 'Code',
  change: 'Was zu ändern ist',
  more: 'Weitere Stellen mit demselben Fehler: {count}',
  rule: 'WCAG {number}, Stufe {level}',
  now: 'Jetzt',
  better: 'Ausreichend',
  picture: 'Die Stelle auf der Seite, umrahmt',
  failed: 'Seiten, die sich nicht öffnen ließen',
  rules: {
    trap: {
      what: 'Hier bleibt die Tastatur stecken: Die Tabulatortaste läuft im Kreis. Stellen, die nicht mehr erreichbar sind: {missed}.',
      fix: 'Lassen Sie Tab das letzte und Umschalt+Tab das erste Element verlassen. Nur ein offener Dialog darf den Fokus festhalten, und dann muss die Escape-Taste ihn schließen.',
    },
    mouseOnly: {
      what: 'Das reagiert nur auf die Maus. Mit Tastatur, Taster oder Screenreader lässt es sich nicht betätigen.',
      fix: 'Nehmen Sie ein button-Element, oder einen Link, wenn eine andere Seite aufgeht. Ein div mit Klick bräuchte tabindex, eine role und eine eigene Behandlung von Eingabe- und Leertaste.',
    },
    'mouseOnly.skipped': {
      what: 'Die Tabulatortaste geht daran vorbei, ohne Maus ist es also nicht benutzbar.',
      fix: 'Suchen Sie nach einem Skript, das den Fokus gleich wieder wegnimmt, etwa onfocus="blur()", oder ihn woandershin setzt.',
    },
    'nameless.button': {
      what: 'Ein Screenreader sagt hier nur „Schalter“ und kein Wort darüber, was er tut.',
      fix: 'Schreiben Sie Text in den Knopf. Zeigt er nur ein Symbol, ergänzen Sie aria-label mit der Aktion, zum Beispiel „Schließen“.',
    },
    'nameless.link': {
      what: 'Ein Screenreader sagt hier nur „Link“ und kein Wort darüber, wohin er führt.',
      fix: 'Schreiben Sie Text in den Link. Enthält er nur ein Bild, nennen Sie das Ziel im alt-Text des Bildes.',
    },
    field: {
      what: 'Dieses Feld hat keine Beschriftung. Wer die Seite nicht sieht, erfährt nicht, was hineingehört.',
      fix: 'Verbinden Sie eine Beschriftung mit dem Feld: <label for="…"> mit der id des Feldes, oder setzen Sie das Feld in das label.',
    },
    placeholder: {
      what: 'Nur der Hinweis „{text}“ sagt, was hier hineingehört, und er verschwindet mit dem ersten Buchstaben.',
      fix: 'Ergänzen Sie eine Beschriftung, die sichtbar bleibt. Der Hinweis kann als Beispiel stehen bleiben.',
    },
    focusUnseen: {
      what: 'Hier ändert sich nichts, wenn der Fokus ankommt. Wer mit der Tastatur arbeitet, weiß nicht mehr, wo er ist.',
      fix: 'Geben Sie :focus-visible einen deutlichen Rahmen, zum Beispiel outline: 3px solid. Suchen Sie in den Stilen nach outline: none.',
    },
    focusCovered: {
      what: 'Wenn der Fokus ankommt, liegt das Element ganz hinter einem anderen: {cover}.',
      fix: 'Halten Sie mit scroll-padding Platz für feste Leisten frei, oder setzen Sie den Fokus in die obere Ebene.',
    },
    focusHidden: {
      what: 'Der Fokus geht auf etwas, das nicht zu sehen ist.',
      fix: 'Nehmen Sie geschlossene Menüs und Dialoge mit display: none, hidden oder inert aus der Reihenfolge. Ein Link zum Überspringen muss erscheinen, sobald er den Fokus hat.',
    },
    image: {
      what: 'Dieses Bild hat keinen Alternativtext. Ein Screenreader übergeht es oder liest den Dateinamen vor.',
      fix: 'Ergänzen Sie alt und sagen Sie darin, was das Bild mitteilt. Ist es nur Schmuck, schreiben Sie alt="".',
    },
    'image.file': {
      what: 'Der Alternativtext ist nur ein Dateiname: „{alt}“.',
      fix: 'Schreiben Sie, was das Bild zeigt und warum es da ist.',
    },
    frame: {
      what: 'Diese eingebettete Seite hat keinen Titel, ein Screenreader kann also nicht sagen, was darin ist.',
      fix: 'Ergänzen Sie title am iframe, zum Beispiel „Karte mit unserer Adresse“.',
    },
    reference: {
      what: '{attribute} verweist auf „{id}“, aber nichts auf der Seite hat diese id.',
      fix: 'Berichtigen Sie die id oder entfernen Sie das Attribut.',
    },
    contrast: {
      what: 'Der Text hebt sich schlecht vom Hintergrund ab: Der Kontrast ist {ratio} zu 1, nötig sind mindestens {wanted} zu 1.',
      fix: 'Machen Sie den Text dunkler oder heller, oder ändern Sie den Hintergrund.',
    },
    'contrast.picture': {
      what: 'Stellenweise geht der Text im Bild oder Farbverlauf dahinter unter: Der Kontrast ist {ratio} zu 1, nötig sind mindestens {wanted} zu 1.',
      fix: 'Legen Sie eine einfarbige oder halb durchsichtige Fläche zwischen Bild und Text.',
    },
    narrow: {
      what: 'Das passt nicht auf einen schmalen Bildschirm: Die Seite braucht {width} Pixel, vorhanden sind 320. Dasselbe passiert am Computer bei 400 % Zoom.',
      fix: 'Ersetzen Sie feste Breiten durch max-width und lassen Sie Spalten umbrechen. Nur Tabellen, Karten und Ähnliches dürfen breiter sein, in einem Kasten, der für sich scrollt.',
    },
    spacing: {
      what: 'Stellt jemand größere Abstände zwischen Buchstaben und Zeilen ein, wird ein Teil dieses Textes abgeschnitten.',
      fix: 'Ersetzen Sie die feste Höhe durch min-height und verstecken Sie nicht, was nicht hineinpasst.',
    },
    zoom: {
      what: 'Die Seite verbietet das Vergrößern mit zwei Fingern.',
      fix: 'Entfernen Sie user-scalable=no und maximum-scale aus dem viewport-Tag.',
    },
    target: {
      what: 'Das ist schwer zu treffen: {width} mal {height} Pixel, mit einem Nachbarn dicht daneben.',
      fix: 'Machen Sie es mit padding mindestens 24 mal 24 Pixel groß, oder lassen Sie ringsum mehr Platz.',
    },
    motion: {
      what: 'Das bewegt sich weiter, obwohl der Besucher im System weniger Bewegung eingestellt hat. Es lenkt ab, und manchen wird davon schwindlig.',
      fix: 'Halten Sie die Animation in @media (prefers-reduced-motion: reduce) an, oder bieten Sie einen Pausenknopf an.',
    },
    sound: {
      what: 'Der Ton beginnt von selbst und übertönt den Screenreader.',
      fix: 'Entfernen Sie autoplay, oder beginnen Sie ohne Ton.',
    },
    language: {
      what: 'Die Seite nennt ihre Sprache nicht, ein Screenreader liest sie womöglich mit falscher Aussprache.',
      fix: 'Nennen Sie die Sprache im html-Tag, zum Beispiel lang="de".',
    },
    'language.wrong': {
      what: 'Die Seite gibt als Sprache „{lang}“ an, der Text ist aber in einer anderen Schrift geschrieben.',
      fix: 'Ändern Sie lang im html-Tag zusammen mit der Sprache des Textes.',
    },
    title: {
      what: 'Die Seite hat keinen Titel. Er ist das Erste, was ein Screenreader sagt, und der Name des Tabs.',
      fix: 'Ergänzen Sie title: zuerst die Seite, dann die Website.',
    },
    'headings.none': {
      what: 'Es gibt keine Hauptüberschrift. Viele Menschen mit Screenreader finden sich zurecht, indem sie von Überschrift zu Überschrift springen.',
      fix: 'Zeichnen Sie den Namen der Seite als h1 aus.',
    },
    'headings.jump': {
      what: 'Die Überschriften springen von Ebene {from} auf Ebene {to}, als fehlte etwas dazwischen.',
      fix: 'Wählen Sie die Ebene nach dem Aufbau der Seite, und die Größe mit CSS.',
    },
    main: {
      what: 'Der Hauptteil der Seite ist nicht gekennzeichnet, ein Screenreader kann also nicht direkt dorthin springen.',
      fix: 'Setzen Sie den Inhalt in ein main-Element.',
    },
  },
};
