import type { Texts } from './en.ts';

export const fr: Texts = {
  title: 'Contrôle d’accessibilité : {site}',
  date: 'Date',
  pages: 'Pages contrôlées',
  weights: {
    stop: 'Ici, quelqu’un ne peut pas continuer',
    hard: 'Difficile à utiliser',
    advice: 'Pas obligatoire, mais utile',
  },
  clean: 'Le programme n’a rien trouvé à corriger.',
  limits:
    'Un programme ne trouve qu’une partie des problèmes. Si les textes ont un sens, si l’ordre est logique et comment la page sonne dans un lecteur d’écran, seule une personne peut en juger. Ce rapport n’est pas un certificat.',
  way: 'Le parcours de la touche Tab',
  wayText:
    'Voici comment une personne sans souris parcourt la page. Chaque numéro est un appui sur la touche Tab.',
  wayStops: 'Arrêts : {count}.',
  wayCut:
    'Le programme a cessé de compter après {count} arrêts, le reste de la page n’a donc pas été parcouru.',
  wayNone: 'La touche Tab ne s’arrête nulle part sur cette page.',
  wayPicture: 'Image de la page avec les arrêts de la touche Tab dessinés dessus',
  place: 'Où',
  code: 'Code',
  change: 'Ce qu’il faut changer',
  more: 'Autres endroits avec le même défaut : {count}',
  rule: 'WCAG {number}, niveau {level}',
  now: 'Actuel',
  better: 'Suffisant',
  picture: 'L’endroit dans la page, encadré',
  failed: 'Pages impossibles à ouvrir',
  rules: {
    trap: {
      what: 'Le clavier reste coincé ici : la touche Tab tourne en rond. Endroits devenus inaccessibles : {missed}.',
      fix: 'Laissez Tab quitter le dernier élément et Maj+Tab le premier. Seule une boîte de dialogue ouverte peut retenir le focus, et la touche Échap doit alors la fermer.',
    },
    mouseOnly: {
      what: 'Ceci ne réagit qu’à la souris. Avec un clavier, un contacteur ou un lecteur d’écran, on ne peut pas l’activer.',
      fix: 'Utilisez un élément button, ou un lien s’il ouvre une autre page. Un div cliquable aurait besoin de tabindex, d’un role et de sa propre gestion des touches Entrée et Espace.',
    },
    'mouseOnly.skipped': {
      what: 'La touche Tab passe à côté, on ne peut donc pas s’en servir sans souris.',
      fix: 'Cherchez un script qui retire aussitôt le focus, comme onfocus="blur()", ou qui le déplace ailleurs.',
    },
    'nameless.button': {
      what: 'Un lecteur d’écran dit seulement « bouton » ici, sans un mot sur son rôle.',
      fix: 'Mettez du texte dans le bouton. S’il ne montre qu’une icône, ajoutez aria-label avec l’action, par exemple « Fermer ».',
    },
    'nameless.link': {
      what: 'Un lecteur d’écran dit seulement « lien » ici, sans un mot sur sa destination.',
      fix: 'Mettez du texte dans le lien. S’il ne contient qu’une image, indiquez la destination dans le texte alt de l’image.',
    },
    field: {
      what: 'Ce champ n’a pas d’étiquette. Qui ne voit pas la page n’apprend pas ce qu’il faut saisir.',
      fix: 'Reliez une étiquette au champ : <label for="…"> avec l’id du champ, ou placez le champ dans label.',
    },
    placeholder: {
      what: 'Seule l’indication « {text} » dit ce qu’il faut écrire, et elle disparaît dès la première lettre.',
      fix: 'Ajoutez une étiquette qui reste visible. L’indication peut rester comme exemple.',
    },
    focusUnseen: {
      what: 'Rien ne change ici quand le focus arrive, et la personne au clavier perd le fil.',
      fix: 'Donnez à :focus-visible un contour net, par exemple outline: 3px solid. Cherchez outline: none dans les styles.',
    },
    focusCovered: {
      what: 'Quand le focus arrive, l’élément se trouve entièrement derrière un autre : {cover}.',
      fix: 'Réservez la place des barres fixes avec scroll-padding, ou déplacez le focus dans la couche du dessus.',
    },
    focusHidden: {
      what: 'Le focus va sur quelque chose d’invisible.',
      fix: 'Retirez de l’ordre les menus et dialogues fermés avec display: none, hidden ou inert. Un lien d’accès au contenu doit apparaître quand il reçoit le focus.',
    },
    image: {
      what: 'Cette image n’a pas de texte alternatif. Un lecteur d’écran l’ignore ou lit le nom du fichier.',
      fix: 'Ajoutez alt et dites-y ce que l’image raconte. Si elle est purement décorative, écrivez alt="".',
    },
    'image.file': {
      what: 'Le texte alternatif n’est qu’un nom de fichier : « {alt} ».',
      fix: 'Écrivez ce que montre l’image et pourquoi elle est là.',
    },
    frame: {
      what: 'Cette page intégrée n’a pas de titre, un lecteur d’écran ne peut donc pas dire ce qu’elle contient.',
      fix: 'Ajoutez title à l’iframe, par exemple « Plan avec notre adresse ».',
    },
    reference: {
      what: '{attribute} renvoie à « {id} », mais rien dans la page ne porte cet id.',
      fix: 'Corrigez l’id ou retirez l’attribut.',
    },
    contrast: {
      what: 'Le texte se distingue mal du fond : le contraste est de {ratio} pour 1, il faut au moins {wanted} pour 1.',
      fix: 'Rendez le texte plus foncé ou plus clair, ou changez le fond.',
    },
    'contrast.picture': {
      what: 'Par endroits, le texte se perd dans l’image ou le dégradé derrière lui : le contraste est de {ratio} pour 1, il faut au moins {wanted} pour 1.',
      fix: 'Placez une couche unie ou semi-transparente entre l’image et le texte.',
    },
    narrow: {
      what: 'Ceci ne tient pas sur un écran étroit : la page demande {width} pixels, il y en a 320. La même chose arrive sur un ordinateur avec un zoom de 400 %.',
      fix: 'Remplacez les largeurs fixes par max-width et laissez les colonnes passer à la ligne. Seuls les tableaux, les plans et autres peuvent être plus larges, dans un cadre qui défile seul.',
    },
    spacing: {
      what: 'Si un lecteur augmente l’espace entre les lettres et les lignes, une partie de ce texte est coupée.',
      fix: 'Remplacez la hauteur fixe par min-height et ne masquez pas ce qui dépasse.',
    },
    zoom: {
      what: 'La page interdit d’agrandir avec deux doigts.',
      fix: 'Retirez user-scalable=no et maximum-scale de la balise viewport.',
    },
    target: {
      what: 'Ceci est difficile à atteindre : {width} sur {height} pixels, avec un voisin tout proche.',
      fix: 'Donnez-lui au moins 24 sur 24 pixels avec padding, ou laissez plus d’espace autour.',
    },
    motion: {
      what: 'Ceci continue de bouger alors que le visiteur a demandé moins de mouvement au système. Cela distrait et donne le vertige à certains.',
      fix: 'Arrêtez l’animation dans @media (prefers-reduced-motion: reduce), ou proposez un bouton de pause.',
    },
    sound: {
      what: 'Le son démarre tout seul et couvre le lecteur d’écran.',
      fix: 'Retirez autoplay ou démarrez sans le son.',
    },
    language: {
      what: 'La page n’indique pas sa langue, un lecteur d’écran risque donc de la lire avec une mauvaise prononciation.',
      fix: 'Indiquez la langue dans la balise html, par exemple lang="fr".',
    },
    'language.wrong': {
      what: 'La page annonce la langue « {lang} », mais le texte utilise une autre écriture.',
      fix: 'Changez lang dans la balise html en même temps que la langue du texte.',
    },
    title: {
      what: 'La page n’a pas de titre. C’est la première chose que dit un lecteur d’écran, et le nom de l’onglet.',
      fix: 'Ajoutez title : d’abord la page, puis le site.',
    },
    'headings.none': {
      what: 'Il n’y a pas de titre principal. Beaucoup de personnes avec un lecteur d’écran s’orientent en sautant de titre en titre.',
      fix: 'Marquez le nom de la page comme h1.',
    },
    'headings.jump': {
      what: 'Les titres sautent du niveau {from} au niveau {to}, comme s’il manquait quelque chose entre les deux.',
      fix: 'Choisissez le niveau selon la structure de la page, et la taille avec le CSS.',
    },
    main: {
      what: 'La partie principale de la page n’est pas signalée, un lecteur d’écran ne peut donc pas y aller directement.',
      fix: 'Placez le contenu dans un élément main.',
    },
  },
};
