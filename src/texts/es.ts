import type { Texts } from './en.ts';

export const es: Texts = {
  title: 'Control de accesibilidad: {site}',
  date: 'Fecha',
  pages: 'Páginas revisadas',
  weights: {
    stop: 'Aquí alguien no puede seguir',
    hard: 'Difícil de usar',
    advice: 'No es obligatorio, pero ayuda',
  },
  clean: 'El programa no ha encontrado nada que corregir.',
  limits:
    'Un programa solo encuentra una parte de los problemas. Si los textos se entienden, si el orden es lógico y cómo suena la página en un lector de pantalla lo tiene que juzgar una persona. Este informe no es un certificado.',
  way: 'El recorrido de la tecla Tab',
  wayText: 'Así se mueve por la página una persona sin ratón. Cada número es una pulsación de la tecla Tab.',
  wayStops: 'Paradas: {count}.',
  wayCut: 'El programa dejó de contar tras {count} paradas, así que el resto de la página no se recorrió.',
  wayNone: 'La tecla Tab no se detiene en ningún sitio de esta página.',
  wayPicture: 'Imagen de la página con las paradas de la tecla Tab dibujadas encima',
  place: 'Dónde',
  code: 'Código',
  change: 'Qué cambiar',
  more: 'Otros lugares con el mismo fallo: {count}',
  rule: 'WCAG {number}, nivel {level}',
  now: 'Ahora',
  better: 'Suficiente',
  picture: 'El lugar en la página, enmarcado',
  failed: 'Páginas que no se pudieron abrir',
  rules: {
    trap: {
      what: 'El teclado se queda atrapado aquí: la tecla Tab da vueltas en círculo. Lugares a los que ya no se puede llegar: {missed}.',
      fix: 'Permita que Tab salga del último elemento y Mayús+Tab del primero. Solo un diálogo abierto puede retener el foco, y entonces la tecla Escape tiene que cerrarlo.',
    },
    mouseOnly: {
      what: 'Esto solo reacciona al ratón. Quien usa un teclado, un pulsador o un lector de pantalla no puede activarlo.',
      fix: 'Use un elemento button, o un enlace si abre otra página. Un div con clic necesitaría tabindex, un role y su propia respuesta a Intro y Espacio.',
    },
    'mouseOnly.skipped': {
      what: 'La tecla Tab pasa de largo, así que no se puede usar sin ratón.',
      fix: 'Busque un script que quite el foco de nuevo, como onfocus="blur()", o que lo lleve a otro sitio.',
    },
    'nameless.button': {
      what: 'Un lector de pantalla solo dice aquí «botón», sin una palabra sobre lo que hace.',
      fix: 'Ponga texto en el botón. Si solo muestra un icono, añada aria-label con la acción, por ejemplo «Cerrar».',
    },
    'nameless.link': {
      what: 'Un lector de pantalla solo dice aquí «enlace», sin una palabra sobre adónde lleva.',
      fix: 'Ponga texto en el enlace. Si solo contiene una imagen, indique el destino en el texto alt de la imagen.',
    },
    field: {
      what: 'Este campo no tiene etiqueta. Quien no ve la página no sabe qué debe escribir.',
      fix: 'Una una etiqueta con el campo: <label for="…"> con el id del campo, o ponga el campo dentro de label.',
    },
    placeholder: {
      what: 'Solo la pista «{text}» dice qué va aquí, y desaparece con la primera letra.',
      fix: 'Añada una etiqueta que siga visible. La pista puede quedarse como ejemplo.',
    },
    focusUnseen: {
      what: 'Aquí no cambia nada cuando llega el foco, y quien usa el teclado pierde el sitio.',
      fix: 'Dé a :focus-visible un contorno claro, por ejemplo outline: 3px solid. Busque outline: none en los estilos.',
    },
    focusCovered: {
      what: 'Cuando llega el foco, el elemento queda completamente detrás de otro: {cover}.',
      fix: 'Deje sitio para las barras fijas con scroll-padding, o lleve el foco a la capa de encima.',
    },
    focusHidden: {
      what: 'El foco va a algo que no se ve.',
      fix: 'Saque del orden los menús y diálogos cerrados con display: none, hidden o inert. Un enlace para saltar al contenido tiene que aparecer cuando recibe el foco.',
    },
    image: {
      what: 'Esta imagen no tiene texto alternativo. Un lector de pantalla la omite o lee el nombre del archivo.',
      fix: 'Añada alt y diga en él lo que cuenta la imagen. Si es solo decoración, escriba alt="".',
    },
    'image.file': {
      what: 'El texto alternativo es solo un nombre de archivo: «{alt}».',
      fix: 'Escriba qué muestra la imagen y por qué está ahí.',
    },
    frame: {
      what: 'Esta página incrustada no tiene título, y un lector de pantalla no puede decir qué hay dentro.',
      fix: 'Añada title al iframe, por ejemplo «Mapa con nuestra dirección».',
    },
    reference: {
      what: '{attribute} apunta a «{id}», pero nada en la página tiene ese id.',
      fix: 'Corrija el id o quite el atributo.',
    },
    contrast: {
      what: 'El texto se distingue mal del fondo: el contraste es de {ratio} a 1, y hace falta al menos {wanted} a 1.',
      fix: 'Haga el texto más oscuro o más claro, o cambie el fondo.',
    },
    'contrast.picture': {
      what: 'En algunos puntos el texto se pierde en la imagen o el degradado de detrás: el contraste es de {ratio} a 1, y hace falta al menos {wanted} a 1.',
      fix: 'Ponga una capa lisa o semitransparente entre la imagen y el texto.',
    },
    narrow: {
      what: 'Esto no cabe en una pantalla estrecha: la página necesita {width} píxeles y hay 320. Lo mismo pasa en un ordenador con un zoom del 400 %.',
      fix: 'Cambie los anchos fijos por max-width y deje que las columnas bajen de línea. Solo las tablas, los mapas y similares pueden ser más anchos, dentro de una caja con su propio desplazamiento.',
    },
    spacing: {
      what: 'Si un lector pone más espacio entre letras y líneas, una parte de este texto queda cortada.',
      fix: 'Cambie la altura fija por min-height y no oculte lo que no cabe.',
    },
    zoom: {
      what: 'La página prohíbe ampliar con dos dedos.',
      fix: 'Quite user-scalable=no y maximum-scale de la etiqueta viewport.',
    },
    target: {
      what: 'Esto es difícil de acertar: {width} por {height} píxeles, con un vecino muy cerca.',
      fix: 'Llévelo a 24 por 24 píxeles como mínimo con padding, o deje más espacio alrededor.',
    },
    motion: {
      what: 'Esto sigue moviéndose aunque el visitante ha pedido al sistema menos movimiento. Distrae, y a algunas personas les da mareo.',
      fix: 'Detenga la animación dentro de @media (prefers-reduced-motion: reduce), u ofrezca un botón de pausa.',
    },
    sound: {
      what: 'El sonido empieza solo y tapa al lector de pantalla.',
      fix: 'Quite autoplay o empiece sin sonido.',
    },
    language: {
      what: 'La página no dice en qué idioma está, y un lector de pantalla puede leerla con una pronunciación equivocada.',
      fix: 'Indique el idioma en la etiqueta html, por ejemplo lang="es".',
    },
    'language.wrong': {
      what: 'La página indica «{lang}» como idioma, pero el texto usa otra escritura.',
      fix: 'Cambie lang en la etiqueta html junto con el idioma del texto.',
    },
    title: {
      what: 'La página no tiene título. Es lo primero que dice un lector de pantalla y el nombre de la pestaña.',
      fix: 'Añada title: primero la página, después el sitio web.',
    },
    'headings.none': {
      what: 'No hay encabezado principal. Mucha gente con lector de pantalla se orienta saltando de un encabezado a otro.',
      fix: 'Marque el nombre de la página como h1.',
    },
    'headings.jump': {
      what: 'Los encabezados saltan del nivel {from} al {to}, como si faltara algo en medio.',
      fix: 'Elija el nivel según la estructura de la página y el tamaño con CSS.',
    },
    main: {
      what: 'La parte principal de la página no está marcada, y un lector de pantalla no puede saltar directamente a ella.',
      fix: 'Ponga el contenido en un elemento main.',
    },
  },
};
