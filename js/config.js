/* ===== CappyPasta - CSS: ustawienia aplikacji (reszta kodu jest wspólna dla kursów stron WWW) ===== */
window.APPCFG = {
  app: 'kapicss', ls: 'kapicss-v1', lst: 'kapicss-teacher-v1', pfx: 'KAPICSS1', short: 'CSS',
  courses: {
    css: { name: 'CSS', ide: 'pma', ext: 'css', logo: 'CSS', fw: 'CSS3 · Chrome', main: 'index.html', lang: 'css', clet: 'C', bar: ['🌐 Live Server: 127.0.0.1:5500', '📁 kapi-css'] },
    bootstrap: { name: 'Bootstrap', ide: 'pma', ext: 'html', logo: 'B', fw: 'Bootstrap 5.3 · Chrome', main: 'index.html', lang: 'html', clet: 'B', bar: ['🌐 Live Server: 127.0.0.1:5500', '📁 kapi-bootstrap'] },
  },
  themes: ['pszczelarz', 'zeglarz', 'animator'],
  thico: { pszczelarz: '🐝', zeglarz: '⛵', animator: '🎬' },
  dir: 'C:\\Users\\Kapi\\Documents\\kapi-css',
  // ikona: tarcza CSS3 z kapibarą
  logo: '<svg viewBox="0 0 100 100" width="22" height="22" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="20" fill="#1f2937"/><path d="M18 12h44l-4 46-18 6-18-6z" fill="#264de4"/><path d="M40 16v44l14-5 3-39z" fill="#2965f1"/><text x="40" y="44" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="15" fill="#fff">3</text><ellipse cx="72" cy="78" rx="16" ry="11" fill="#8d6e63"/><circle cx="82" cy="73" r="7" fill="#a1887f"/><circle cx="84" cy="71" r="1.4" fill="#1f2937"/><ellipse cx="88.5" cy="74.5" rx="1.6" ry="1.2" fill="#5d4037"/></svg>',
  // efekty kształcenia INF.03.3 Projektowanie stron internetowych – część CSS (panel nauczyciela)
  ek: [
    ['2', { pl: 'stosuje kaskadowe arkusze stylów', en: 'uses Cascading Style Sheets' }, true],
    ['2.1', { pl: 'dołącza style do dokumentu i stosuje selektory', en: 'links styles and uses selectors' }],
    ['2.2', { pl: 'formatuje tekst, kolory i tła', en: 'formats text, colours and backgrounds' }],
    ['2.3', { pl: 'stosuje model pudełkowy: marginesy, dopełnienia, obramowania', en: 'uses the box model: margins, padding, borders' }],
    ['2.4', { pl: 'formatuje listy, tabele, odnośniki i formularze', en: 'styles lists, tables, links and forms' }],
    ['3', { pl: 'projektuje układ strony', en: 'designs page layouts' }, true],
    ['3.1', { pl: 'stosuje float, position, display', en: 'uses float, position, display' }],
    ['3.2', { pl: 'stosuje Flexbox i Grid', en: 'uses Flexbox and Grid' }],
    ['3.3', { pl: 'tworzy strony responsywne (media queries)', en: 'builds responsive pages (media queries)' }],
    ['4', { pl: 'stosuje efekty i animacje CSS', en: 'uses CSS effects and animations' }, true],
    ['4.1', { pl: 'stosuje pseudoklasy, przejścia, transformacje i animacje', en: 'uses pseudo-classes, transitions, transforms and animations' }],
    ['5', { pl: 'stosuje framework Bootstrap', en: 'uses the Bootstrap framework' }, true],
    ['5.1', { pl: 'stosuje siatkę i klasy narzędziowe Bootstrap', en: 'uses the Bootstrap grid and utilities' }],
    ['5.2', { pl: 'stosuje komponenty Bootstrap', en: 'uses Bootstrap components' }],
    ['6', { pl: 'sprawdza poprawność i dostępność stylów', en: 'checks style validity and accessibility' }, true],
    ['6.1', { pl: 'korzysta z narzędzi deweloperskich i walidatora CSS', en: 'uses developer tools and the CSS validator' }],
  ],
};
