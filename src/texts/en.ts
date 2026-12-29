/** `what` says what happens to a visitor, `fix` what to change. Words in braces are filled in. */
export const en = {
  title: 'Accessibility check: {site}',
  date: 'Date',
  pages: 'Pages checked',
  weights: {
    stop: 'Somebody cannot go on here',
    hard: 'Hard to use',
    advice: 'Not required, but it helps',
  },
  clean: 'The program found nothing to correct.',
  limits:
    'A program finds only a part of the problems. Whether the texts make sense, whether the order is logical and how the page sounds in a screen reader has to be judged by a person. This report is not a certificate.',
  way: 'The way of the Tab key',
  wayText:
    'This is how a person without a mouse moves through the page. Each number is one press of the Tab key.',
  wayStops: 'Stops: {count}.',
  wayCut: 'The program stopped counting after {count} stops, so the rest of the page was not walked through.',
  wayNone: 'The Tab key stops nowhere on this page.',
  wayPicture: 'Picture of the page with the stops of the Tab key drawn on it',
  place: 'Where',
  code: 'Code',
  change: 'What to change',
  more: 'Other places with the same fault: {count}',
  rule: 'WCAG {number}, level {level}',
  now: 'Now',
  better: 'Enough',
  picture: 'The place on the page, framed',
  failed: 'Pages that could not be opened',
  rules: {
    trap: {
      what: 'The keyboard gets stuck here: the Tab key goes round in circles. Places that cannot be reached any more: {missed}.',
      fix: 'Let Tab leave the last element and Shift+Tab the first one. Only an open dialog may hold the focus, and then the Escape key has to close it.',
    },
    mouseOnly: {
      what: 'This reacts to the mouse only. Somebody with a keyboard, a switch or a screen reader cannot press it.',
      fix: 'Use a button element, or a link if it opens another page. A div with a click handler would need tabindex, a role and its own handling of Enter and Space.',
    },
    'mouseOnly.skipped': {
      what: 'The Tab key passes this by, so it cannot be used without a mouse.',
      fix: 'Look for a script that takes the focus away again, such as onfocus="blur()", or that moves it somewhere else.',
    },
    'nameless.button': {
      what: 'A screen reader says only “button” here, without a word about what it does.',
      fix: 'Put text into the button. If it shows only an icon, add aria-label with the action, for example “Close”.',
    },
    'nameless.link': {
      what: 'A screen reader says only “link” here, without a word about where it leads.',
      fix: 'Put text into the link. If it holds only a picture, name the target in the alt text of the picture.',
    },
    field: {
      what: 'This field has no label. People who cannot see the page do not learn what to enter.',
      fix: 'Connect a label with the field: <label for="…"> with the id of the field, or put the field inside the label.',
    },
    placeholder: {
      what: 'Only the hint “{text}” says what belongs here, and it disappears with the first letter.',
      fix: 'Add a label that stays visible. The hint may stay as an example.',
    },
    focusUnseen: {
      what: 'Nothing changes here when the focus arrives, so a person with a keyboard loses their place.',
      fix: 'Give :focus-visible a clear outline, for example outline: 3px solid. Look for outline: none in the styles.',
    },
    focusCovered: {
      what: 'When the focus arrives here, the element lies completely behind another one: {cover}.',
      fix: 'Leave room for fixed bars with scroll-padding, or move the focus into the layer on top.',
    },
    focusHidden: {
      what: 'The focus goes to something that cannot be seen.',
      fix: 'Take closed menus and dialogs out of the order with display: none, hidden or inert. A link that skips to the content has to appear when the focus arrives.',
    },
    image: {
      what: 'This picture has no alternative text. A screen reader passes over it or reads out the file name.',
      fix: 'Add alt and say in it what the picture tells. If it is only decoration, write alt="".',
    },
    'image.file': {
      what: 'The alternative text is only a file name: “{alt}”.',
      fix: 'Write what the picture shows and why it is there.',
    },
    frame: {
      what: 'This embedded page has no title, so a screen reader cannot say what is inside.',
      fix: 'Add title to the iframe, for example “Map with our address”.',
    },
    reference: {
      what: '{attribute} points to “{id}”, but nothing on the page has this id.',
      fix: 'Correct the id or remove the attribute.',
    },
    contrast: {
      what: 'The text is hard to tell from its background: the contrast is {ratio} to 1, and at least {wanted} to 1 is needed.',
      fix: 'Make the text darker or lighter, or change the background.',
    },
    'contrast.picture': {
      what: 'In some places the text gets lost in the picture or gradient behind it: the contrast is {ratio} to 1, and at least {wanted} to 1 is needed.',
      fix: 'Put a plain or half-transparent layer between the picture and the text.',
    },
    narrow: {
      what: 'On a narrow screen this does not fit: the page needs {width} pixels, and there are 320. The same happens on a computer at 400% zoom.',
      fix: 'Replace fixed widths with max-width and let columns wrap. Only tables, maps and the like may be wider, inside a box that scrolls on its own.',
    },
    spacing: {
      what: 'If a reader sets wider spacing between letters and lines, a part of this text is cut off.',
      fix: 'Replace the fixed height with min-height, and do not hide what does not fit.',
    },
    zoom: {
      what: 'The page forbids enlarging with two fingers.',
      fix: 'Remove user-scalable=no and maximum-scale from the viewport tag.',
    },
    target: {
      what: 'This is hard to hit: {width} by {height} pixels, with a neighbour close by.',
      fix: 'Make it at least 24 by 24 pixels with padding, or leave more space around it.',
    },
    motion: {
      what: 'This keeps moving although the visitor has asked the system for less motion. It distracts, and some people get dizzy.',
      fix: 'Stop the animation inside @media (prefers-reduced-motion: reduce), or offer a button that pauses it.',
    },
    sound: {
      what: 'Sound starts by itself and drowns out the screen reader.',
      fix: 'Remove autoplay, or start without sound.',
    },
    language: {
      what: 'The page does not say which language it is in, so a screen reader may read it with the wrong pronunciation.',
      fix: 'Name the language in the html tag, for example lang="en".',
    },
    'language.wrong': {
      what: 'The page gives its language as “{lang}”, but the text is written in another script.',
      fix: 'Change lang in the html tag together with the language of the text.',
    },
    title: {
      what: 'The page has no title. It is the first thing a screen reader says, and the name of the tab.',
      fix: 'Add a title: first the page, then the website.',
    },
    'headings.none': {
      what: 'There is no main heading. Many people with a screen reader find their way by jumping from heading to heading.',
      fix: 'Mark the name of the page as h1.',
    },
    'headings.jump': {
      what: 'The headings jump from level {from} to level {to}, as if something were missing between them.',
      fix: 'Choose the level by the structure of the page, and set the size with CSS.',
    },
    main: {
      what: 'The main part of the page is not marked, so a screen reader cannot jump straight to it.',
      fix: 'Put the content into a main element.',
    },
  },
};

export type Texts = typeof en;
export type RuleText = keyof Texts['rules'];
