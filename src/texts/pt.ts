import type { Texts } from './en.ts';

export const pt: Texts = {
  title: 'Verificação de acessibilidade: {site}',
  date: 'Data',
  pages: 'Páginas verificadas',
  weights: {
    stop: 'Aqui alguém não consegue continuar',
    hard: 'Difícil de usar',
    advice: 'Não é obrigatório, mas ajuda',
  },
  clean: 'O programa não encontrou nada para corrigir.',
  limits:
    'Um programa só encontra uma parte dos problemas. Se os textos fazem sentido, se a ordem é lógica e como a página soa num leitor de tela, só uma pessoa pode avaliar. Este relatório não é um certificado.',
  way: 'O caminho da tecla Tab',
  wayText: 'É assim que uma pessoa sem mouse percorre a página. Cada número é um toque na tecla Tab.',
  wayStops: 'Paradas: {count}.',
  wayCut:
    'O programa parou de contar depois de {count} paradas, portanto o resto da página não foi percorrido.',
  wayNone: 'A tecla Tab não para em lugar nenhum desta página.',
  wayPicture: 'Imagem da página com as paradas da tecla Tab desenhadas por cima',
  place: 'Onde',
  code: 'Código',
  change: 'O que mudar',
  more: 'Outros lugares com a mesma falha: {count}',
  rule: 'WCAG {number}, nível {level}',
  now: 'Agora',
  better: 'Suficiente',
  picture: 'O lugar na página, com uma moldura',
  failed: 'Páginas que não puderam ser abertas',
  rules: {
    trap: {
      what: 'O teclado fica preso aqui: a tecla Tab anda em círculos. Lugares que já não podem ser alcançados: {missed}.',
      fix: 'Deixe Tab sair do último elemento e Shift+Tab do primeiro. Só uma janela aberta pode segurar o foco, e então a tecla Escape tem de fechá-la.',
    },
    mouseOnly: {
      what: 'Isto só reage ao mouse. Quem usa teclado, acionador ou leitor de tela não consegue ativar.',
      fix: 'Use um elemento button, ou um link se abrir outra página. Um div com clique precisaria de tabindex, role e tratamento próprio de Enter e Espaço.',
    },
    'mouseOnly.skipped': {
      what: 'A tecla Tab passa direto por aqui, então não dá para usar sem mouse.',
      fix: 'Procure um script que tira o foco de novo, como onfocus="blur()", ou que o leva para outro lugar.',
    },
    'nameless.button': {
      what: 'Um leitor de tela diz aqui apenas “botão”, sem uma palavra sobre o que ele faz.',
      fix: 'Coloque texto no botão. Se ele só mostra um ícone, acrescente aria-label com a ação, por exemplo “Fechar”.',
    },
    'nameless.link': {
      what: 'Um leitor de tela diz aqui apenas “link”, sem uma palavra sobre aonde ele leva.',
      fix: 'Coloque texto no link. Se ele só contém uma imagem, indique o destino no texto alt da imagem.',
    },
    field: {
      what: 'Este campo não tem rótulo. Quem não vê a página não sabe o que escrever.',
      fix: 'Ligue um rótulo ao campo: <label for="…"> com o id do campo, ou coloque o campo dentro de label.',
    },
    placeholder: {
      what: 'Só a dica “{text}” diz o que vai aqui, e ela some com a primeira letra.',
      fix: 'Acrescente um rótulo que continue visível. A dica pode ficar como exemplo.',
    },
    focusUnseen: {
      what: 'Nada muda aqui quando o foco chega, e quem usa o teclado se perde.',
      fix: 'Dê a :focus-visible um contorno claro, por exemplo outline: 3px solid. Procure outline: none nos estilos.',
    },
    focusCovered: {
      what: 'Quando o foco chega, o elemento está completamente atrás de outro: {cover}.',
      fix: 'Deixe espaço para as barras fixas com scroll-padding, ou leve o foco para a camada de cima.',
    },
    focusHidden: {
      what: 'O foco vai para algo que não se vê.',
      fix: 'Tire da ordem os menus e janelas fechados com display: none, hidden ou inert. Um link para pular ao conteúdo tem de aparecer quando recebe o foco.',
    },
    image: {
      what: 'Esta imagem não tem texto alternativo. Um leitor de tela a ignora ou lê o nome do arquivo.',
      fix: 'Acrescente alt e diga nele o que a imagem conta. Se for só decoração, escreva alt="".',
    },
    'image.file': {
      what: 'O texto alternativo é só um nome de arquivo: “{alt}”.',
      fix: 'Escreva o que a imagem mostra e por que está ali.',
    },
    frame: {
      what: 'Esta página incorporada não tem título, e um leitor de tela não consegue dizer o que há dentro.',
      fix: 'Acrescente title ao iframe, por exemplo “Mapa com o nosso endereço”.',
    },
    reference: {
      what: '{attribute} aponta para “{id}”, mas nada na página tem esse id.',
      fix: 'Corrija o id ou retire o atributo.',
    },
    contrast: {
      what: 'O texto mal se distingue do fundo: o contraste é de {ratio} para 1, e são necessários pelo menos {wanted} para 1.',
      fix: 'Deixe o texto mais escuro ou mais claro, ou mude o fundo.',
    },
    'contrast.picture': {
      what: 'Em alguns pontos o texto se perde na imagem ou no degradê atrás dele: o contraste é de {ratio} para 1, e são necessários pelo menos {wanted} para 1.',
      fix: 'Coloque uma camada lisa ou semitransparente entre a imagem e o texto.',
    },
    narrow: {
      what: 'Isto não cabe numa tela estreita: a página precisa de {width} pixels e há 320. O mesmo acontece num computador com zoom de 400%.',
      fix: 'Troque larguras fixas por max-width e deixe as colunas quebrarem. Só tabelas, mapas e afins podem ser mais largos, dentro de uma caixa com rolagem própria.',
    },
    spacing: {
      what: 'Se um leitor aumenta o espaço entre letras e linhas, uma parte deste texto fica cortada.',
      fix: 'Troque a altura fixa por min-height e não esconda o que não cabe.',
    },
    zoom: {
      what: 'A página proíbe ampliar com dois dedos.',
      fix: 'Retire user-scalable=no e maximum-scale da tag viewport.',
    },
    target: {
      what: 'Isto é difícil de acertar: {width} por {height} pixels, com um vizinho muito perto.',
      fix: 'Aumente para pelo menos 24 por 24 pixels com padding, ou deixe mais espaço em volta.',
    },
    motion: {
      what: 'Isto continua se mexendo embora o visitante tenha pedido ao sistema menos movimento. Distrai, e algumas pessoas ficam tontas.',
      fix: 'Pare a animação dentro de @media (prefers-reduced-motion: reduce), ou ofereça um botão de pausa.',
    },
    sound: {
      what: 'O som começa sozinho e encobre o leitor de tela.',
      fix: 'Retire autoplay ou comece sem som.',
    },
    language: {
      what: 'A página não diz em que idioma está, e um leitor de tela pode lê-la com a pronúncia errada.',
      fix: 'Indique o idioma na tag html, por exemplo lang="pt".',
    },
    'language.wrong': {
      what: 'A página indica “{lang}” como idioma, mas o texto usa outra escrita.',
      fix: 'Mude lang na tag html junto com o idioma do texto.',
    },
    title: {
      what: 'A página não tem título. É a primeira coisa que um leitor de tela diz e o nome da aba.',
      fix: 'Acrescente title: primeiro a página, depois o site.',
    },
    'headings.none': {
      what: 'Não há título principal. Muita gente com leitor de tela se orienta pulando de título em título.',
      fix: 'Marque o nome da página como h1.',
    },
    'headings.jump': {
      what: 'Os títulos pulam do nível {from} para o {to}, como se faltasse algo no meio.',
      fix: 'Escolha o nível pela estrutura da página e o tamanho com CSS.',
    },
    main: {
      what: 'A parte principal da página não está marcada, e um leitor de tela não consegue pular direto para ela.',
      fix: 'Coloque o conteúdo num elemento main.',
    },
  },
};
