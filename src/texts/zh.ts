import type { Texts } from './en.ts';

export const zh: Texts = {
  title: '无障碍检查：{site}',
  date: '日期',
  pages: '检查的页面数',
  weights: { stop: '有人在这里无法继续', hard: '使用困难', advice: '并非必须，但有帮助' },
  clean: '程序没有发现需要改正的地方。',
  limits:
    '程序只能找出一部分问题。文字是否有意义、顺序是否合理、页面在屏幕阅读器里听起来如何，都要由人来判断。本报告不是证书。',
  way: 'Tab 键的路线',
  wayText: '不用鼠标的人就是这样浏览页面的。每个数字代表按一次 Tab 键。',
  wayStops: '停留点：{count}。',
  wayCut: '程序在 {count} 个停留点后停止计数，页面其余部分没有走完。',
  wayNone: 'Tab 键在这个页面上没有任何停留点。',
  wayPicture: '标出 Tab 键停留点的页面图片',
  place: '位置',
  code: '代码',
  change: '如何修改',
  more: '有同样问题的其他位置：{count}',
  rule: 'WCAG {number}，{level} 级',
  now: '现在',
  better: '足够',
  picture: '页面上的位置，已加框',
  failed: '无法打开的页面',
  rules: {
    trap: {
      what: '键盘在这里被困住：Tab 键一直在原地打转。再也到不了的位置有 {missed} 处。',
      fix: '让 Tab 能离开最后一个元素，Shift+Tab 能离开第一个元素。只有打开的对话框可以留住焦点，而且必须能用 Escape 键关闭。',
    },
    mouseOnly: {
      what: '这里只对鼠标有反应。使用键盘、开关设备或屏幕阅读器的人无法按下它。',
      fix: '请使用 button 元素；如果是打开另一个页面，就用链接。带点击事件的 div 还需要 tabindex、role，并自行处理回车键和空格键。',
    },
    'mouseOnly.skipped': {
      what: 'Tab 键会跳过这里，所以没有鼠标就无法使用。',
      fix: '查找把焦点立刻移走的脚本，例如 onfocus="blur()"，或者把焦点转到别处的脚本。',
    },
    'nameless.button': {
      what: '屏幕阅读器在这里只会说“按钮”，完全不说它的作用。',
      fix: '在按钮里放上文字。如果只显示图标，请用 aria-label 写明操作，例如“关闭”。',
    },
    'nameless.link': {
      what: '屏幕阅读器在这里只会说“链接”，完全不说它通向哪里。',
      fix: '在链接里放上文字。如果里面只有图片，请在图片的 alt 中写明目标。',
    },
    field: {
      what: '这个输入框没有标签。看不见页面的人不知道该填什么。',
      fix: '把标签和输入框关联起来：用 <label for="…"> 写上输入框的 id，或把输入框放进 label 里。',
    },
    placeholder: {
      what: '只有提示“{text}”说明这里该填什么，而输入第一个字后它就消失了。',
      fix: '加一个始终可见的标签。提示可以保留作为示例。',
    },
    focusUnseen: {
      what: '焦点到达时这里没有任何变化，使用键盘的人会找不到自己的位置。',
      fix: '给 :focus-visible 设置清楚的轮廓，例如 outline: 3px solid。在样式里查找 outline: none。',
    },
    focusCovered: {
      what: '焦点到达时，这个元素完全被另一个元素挡住：{cover}。',
      fix: '用 scroll-padding 为固定栏留出空间，或把焦点移到最上面的图层里。',
    },
    focusHidden: {
      what: '焦点跑到了看不见的地方。',
      fix: '用 display: none、hidden 或 inert 把关闭的菜单和对话框移出顺序。跳到正文的链接在获得焦点时必须显示出来。',
    },
    image: {
      what: '这张图片没有替代文字。屏幕阅读器会跳过它，或者念出文件名。',
      fix: '加上 alt，写明图片要传达的内容。如果只是装饰，就写 alt=""。',
    },
    'image.file': {
      what: '替代文字只是一个文件名：“{alt}”。',
      fix: '写明图片上有什么，以及为什么放在这里。',
    },
    frame: {
      what: '这个嵌入页面没有标题，屏幕阅读器无法说明里面是什么。',
      fix: '给 iframe 加上 title，例如“标有我们地址的地图”。',
    },
    reference: { what: '{attribute} 指向“{id}”，但页面上没有这个 id。', fix: '改正 id，或删除这个属性。' },
    contrast: {
      what: '文字很难和背景区分开：对比度是 {ratio}:1，至少需要 {wanted}:1。',
      fix: '把文字调深或调浅，或者更换背景。',
    },
    'contrast.picture': {
      what: '有些地方文字融进了后面的图片或渐变里：对比度是 {ratio}:1，至少需要 {wanted}:1。',
      fix: '在图片和文字之间加一层纯色或半透明的底。',
    },
    narrow: {
      what: '在窄屏幕上放不下：页面需要 {width} 像素，而屏幕只有 320 像素。电脑放大到 400% 时也一样。',
      fix: '把固定宽度改成 max-width，让各栏自动换行。只有表格、地图等内容可以更宽，并放在能单独滚动的框里。',
    },
    spacing: {
      what: '如果读者加大字距和行距，这段文字会有一部分被切掉。',
      fix: '把固定高度改成 min-height，不要隐藏放不下的内容。',
    },
    zoom: { what: '页面禁止用双指放大。', fix: '从 viewport 标签中删除 user-scalable=no 和 maximum-scale。' },
    target: {
      what: '这里很难点中：{width}×{height} 像素，旁边还紧挨着别的目标。',
      fix: '用 padding 把它放大到至少 24×24 像素，或在周围多留些空间。',
    },
    motion: {
      what: '访问者已在系统中要求减少动态效果，但这里仍在不停地动。它会分散注意力，还会让一些人头晕。',
      fix: '在 @media (prefers-reduced-motion: reduce) 中停止动画，或提供暂停按钮。',
    },
    sound: { what: '声音会自动播放，盖过屏幕阅读器。', fix: '删除 autoplay，或从静音开始播放。' },
    language: {
      what: '页面没有说明使用的语言，屏幕阅读器可能会用错误的发音朗读。',
      fix: '在 html 标签中写明语言，例如 lang="zh"。',
    },
    'language.wrong': {
      what: '页面标明的语言是“{lang}”，但文字使用的是另一种文字系统。',
      fix: '更换文字语言时，同时修改 html 标签中的 lang。',
    },
    title: {
      what: '页面没有标题。标题是屏幕阅读器最先念出的内容，也是标签页的名称。',
      fix: '加上 title：先写页面名，再写网站名。',
    },
    'headings.none': {
      what: '没有主标题。许多使用屏幕阅读器的人靠在标题之间跳转来找到方向。',
      fix: '把页面名称标为 h1。',
    },
    'headings.jump': {
      what: '标题从 {from} 级直接跳到 {to} 级，好像中间少了什么。',
      fix: '按页面结构选择级别，用 CSS 设置大小。',
    },
    main: { what: '页面的主要部分没有标记，屏幕阅读器无法直接跳到那里。', fix: '把内容放进 main 元素。' },
  },
};
