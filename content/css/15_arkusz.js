// CSS 15: Arkusz egzaminacyjny INF.03 – część CSS: styl witryny według opisu (czcionka, baner, panele obok siebie, stopka, obraz, odnośniki :hover, tabela, lista) blok po bloku i arkusz próbny
var EXH = '<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="utf-8">\n  <title>«Pasieka Kapi|Kapi’s apiary»</title>\n  <link rel="stylesheet" href="styl.css">\n</head>\n<body>\n  <div id="baner"><h1>«Pasieka Kapi – miody naturalne|Kapi’s apiary – natural honey»</h1></div>\n  <div id="lewy">\n    <h2>«Nasze miody|Our honeys»</h2>\n    <ul>\n      <li><a href="lipowy.html">«Lipowy|Lime»</a></li>\n      <li><a href="gryczany.html">«Gryczany|Buckwheat»</a></li>\n    </ul>\n    <img src="ul.png" alt="«Ul|Hive»">\n  </div>\n  <div id="prawy">\n    <h2>«Cennik|Prices»</h2>\n    <table>\n      <tr><th>«Miód|Honey»</th><th>«Cena|Price»</th></tr>\n      <tr><td>«Lipowy|Lime»</td><td>45 zł</td></tr>\n      <tr><td>«Gryczany|Buckwheat»</td><td>50 zł</td></tr>\n    </table>\n  </div>\n  <div id="stopka"><p>«Stronę wykonał: 00000000000|Made by: 00000000000»</p></div>\n</body>\n</html>';
var EXP = {
  all: '* {\n  font-family: Verdana, sans-serif;\n  box-sizing: border-box;\n}',
  baner: '#baner {\n  background-color: #FFB300;\n  color: white;\n  text-align: center;\n  padding: 10px;\n}',
  panele: '#lewy, #prawy {\n  float: left;\n  height: 450px;\n  padding: 15px;\n}\n#lewy {\n  width: 30%;\n  background-color: #FFF3E0;\n}\n#prawy {\n  width: 70%;\n  background-color: #FFF8E1;\n}',
  stopka: '#stopka {\n  clear: both;\n  background-color: #6D4C41;\n  color: white;\n  padding: 10px;\n  text-align: right;\n}',
  img: 'img {\n  width: 80%;\n  border-radius: 20px;\n}',
  linki: 'a {\n  color: #6D4C41;\n  text-decoration: none;\n}\na:hover {\n  color: #E65100;\n  text-decoration: underline;\n}',
  tabela: 'table {\n  border-collapse: collapse;\n  width: 100%;\n}\ntd, th {\n  border: 1px solid #6D4C41;\n  padding: 5px;\n}\ntr:nth-child(even) {\n  background-color: #FFE082;\n}',
};
var EXORDER = ['all', 'baner', 'panele', 'stopka', 'img', 'linki', 'tabela'];
function EXCSS(target) {
  const css = EXORDER.map(k => (target === k || (Array.isArray(target) && target.includes(k)) ? '⟦' + EXP[k] + '⟧' : EXP[k])).join('\n');
  return { 'index.html': EXH, 'styl.css': css };
}
var EXW = [1200];
CH({
  id: 'arkusz', icon: { neutral: '📝', pszczelarz: '🏅', zeglarz: '🏆', animator: '🎓' },
  name: { neutral: T('Arkusz egzaminacyjny', 'The exam paper'), pszczelarz: T('Egzamin pszczelarza', 'The beekeeper exam'), zeglarz: T('Patent sternika', 'The helmsman licence'), animator: T('Egzamin animatora', 'The animator exam') },
  topic: T('Część CSS zadania praktycznego INF.03: arkusz stylów w osobnym pliku według opisu – wspólna czcionka, baner (tło, kolor, wyrównanie, padding), panele lewy i prawy obok siebie z wysokością i szerokościami w %, stopka pod panelami, obraz z zaokrągleniem, odnośniki i :hover, tabela z ramkami i paskami, czytanie kryteriów oceny', 'The CSS part of INF.03: a stylesheet from a description – font, banner, side-by-side panels, footer, image, links and :hover, a striped table; reading the criteria'),
  ek: ['3.1', '2.3', '2.4'],
  lessons: [
    LES('ex1', T('Styl blok po bloku', 'Styling block by block'), {
      theory: T(`
<p>Typowy opis stylu w arkuszu INF.03 i odpowiadające mu reguły:</p>
${TABLE(['Opis z arkusza', 'CSS'], [['„wszystkie elementy: krój czcionki Verdana”', '<code>* { font-family: Verdana; }</code> albo <code>body { … }</code>'], ['„baner: kolor tła #FFB300, biała czcionka, tekst wyśrodkowany, marginesy wewnętrzne 10 px”', '<code>#baner { background-color: #FFB300; color: white; text-align: center; padding: 10px; }</code>'], ['„panel lewy: szerokość 30%, wysokość 450 px, panel prawy: 70%, wyświetlane obok siebie”', '<code>float: left; width: 30%; height: 450px;</code> (oraz box-sizing, jeśli jest padding)'], ['„stopka: pod panelami, tekst wyrównany do prawej”', '<code>#stopka { clear: both; text-align: right; }</code>'], ['„obraz: szerokość 80%, zaokrąglone narożniki 20 px”', '<code>img { width: 80%; border-radius: 20px; }</code>'], ['„odnośnik po najechaniu: kolor #E65100, podkreślony”', '<code>a:hover { color: #E65100; text-decoration: underline; }</code>'], ['„tabela: obramowanie 1 px ciągłe, co drugi wiersz tłem …”', '<code>border: 1px solid …; tr:nth-child(even) { … }</code>']])}
${SNIP(EXCSS(null)['styl.css'], { lang: 'css', title: 'styl.css – wzorcowe rozwiązanie', run: true, files: EXCSS(null) })}
${EXAM('Za każdy element opisu jest osobne kryterium – nie pomijaj „drobiazgów” jak wyrównanie stopki. Selektory piszemy dokładnie dla id i klas z HTML (np. <code>#lewy</code>, a nie <code>.lewy</code>).')}`,
      `<p>A typical INF.03 style description and the matching rules:</p>
${TABLE(['Paper description', 'CSS'], [['“all elements: Verdana font”', '<code>* { font-family: Verdana; }</code> or <code>body { … }</code>'], ['“banner: background #FFB300, white text, centred, inner margins 10 px”', '<code>#baner { background-color: #FFB300; color: white; text-align: center; padding: 10px; }</code>'], ['“left panel: width 30%, height 450 px, right panel: 70%, side by side”', '<code>float: left; width: 30%; height: 450px;</code> (plus box-sizing with padding)'], ['“footer: below the panels, text aligned right”', '<code>#stopka { clear: both; text-align: right; }</code>'], ['“image: width 80%, rounded corners 20 px”', '<code>img { width: 80%; border-radius: 20px; }</code>'], ['“link on hover: colour #E65100, underlined”', '<code>a:hover { color: #E65100; text-decoration: underline; }</code>'], ['“table: 1 px solid border, every other row …”', '<code>border: 1px solid …; tr:nth-child(even) { … }</code>']])}
${SNIP(EXCSS(null)['styl.css'], { lang: 'css', title: 'styl.css – a model solution', run: true, files: EXCSS(null) })}
${EXAM('Each element of the description is a separate criterion – do not skip “details” like the footer alignment. Selectors must match the HTML ids and classes exactly (e.g. <code>#lewy</code>, not <code>.lewy</code>).')}`),
      tasks: [
        QZ(1, T('Opis: „blok o identyfikatorze baner”. Jaki selektor?', '“The block with id baner”. Which selector?'), ['#baner', '.baner', 'baner', 'div.baner'], T('id – #.', 'id – #.')),
        QZ(1, T('Opis: „marginesy wewnętrzne 10 px”. Która właściwość?', '“Inner margins 10 px”. Which property?'), ['padding: 10px;', 'margin: 10px;', 'border: 10px;', 'spacing: 10px;'], T('Wewnętrzne – padding.', 'Inner – padding.')),
        QZ(2, T('Opis: „stopka wyświetlana pod panelami”. Co dodać do stopki?', '“The footer below the panels”. What to add?'), ['clear: both;', 'float: none;', 'position: bottom;', 'display: footer;'], T('Koniec opływania.', 'End the floats.')),
        QZ(2, T('Panele 30% i 70% mają padding 15px i się nie mieszczą. Co poprawić?', '30% + 70% with padding do not fit. Fix?'), ['box-sizing: border-box;', 'clear: both;', 'width: auto;', 'display: inline;'], T('Padding wliczony w szerokość.', 'Padding inside the width.')),
        QZ(3, T('Opis: „co drugi wiersz tabeli, zaczynając od drugiego, tło #FFE082”. Który selektor?', '“Every other row starting from the second”. Which selector?'), ['tr:nth-child(even)', 'tr:nth-child(odd)', 'tr:first-child', 'tr + tr'], T('2, 4, 6… – even.', '2, 4, 6… – even.')),
        CODE(1, T('Krok 1: wszystkie elementy – czcionka <code>Verdana, sans-serif</code> i <code>box-sizing: border-box</code>.', 'Step 1: the universal rule.'), EXCSS('all'), { file: 'styl.css', widths: EXW, probes: ['css:h1,td,a{font-family}', 'css:#lewy{box-sizing}'] }),
        CODE(2, T('Krok 2: baner – tło <code>#FFB300</code>, biała czcionka, tekst wyśrodkowany, padding 10px.', 'Step 2: the banner.'), EXCSS('baner'), { file: 'styl.css', widths: EXW, probes: ['css:#baner{background-color,color,text-align,padding-top}'] }),
        CODE(3, T('Krok 3: panele – lewy 30%, prawy 70%, obok siebie (float), wysokość 450px, padding 15px; tła: lewy <code>#FFF3E0</code>, prawy <code>#FFF8E1</code>.', 'Step 3: the panels.'), EXCSS('panele'), { file: 'styl.css', widths: EXW, probes: ['layout:#lewy,#prawy', 'css:#lewy,#prawy{height,padding-top,background-color}'] }),
        CODE(2, T('Krok 4: stopka – pod panelami, tło <code>#6D4C41</code>, biały tekst, padding 10px, tekst do prawej.', 'Step 4: the footer.'), EXCSS('stopka'), { file: 'styl.css', widths: EXW, probes: ['layout:#lewy,#prawy,#stopka', 'css:#stopka{background-color,color,padding-top,text-align}'] }),
        CODE(1, T('Krok 5: obraz – szerokość 80%, zaokrąglone narożniki 20px.', 'Step 5: the image.'), EXCSS('img'), { file: 'styl.css', widths: EXW, probes: ['css:img{width,border-top-left-radius}'] }),
        CODE(2, T('Krok 6: odnośniki – kolor <code>#6D4C41</code> bez podkreślenia; po najechaniu kolor <code>#E65100</code> i podkreślenie.', 'Step 6: links and hover.'), EXCSS('linki'), { file: 'styl.css', widths: EXW, probes: ['css:a{color,text-decoration-line}', 'rule:a:hover{color,text-decoration}'] }),
        CODE(3, T('Krok 7: tabela – szerokość 100%, ramki połączone (collapse), komórki z ramką 1px solid <code>#6D4C41</code> i paddingiem 5px, parzyste wiersze z tłem <code>#FFE082</code>.', 'Step 7: the table.'), EXCSS('tabela'), { file: 'styl.css', widths: EXW, probes: ['css:table{border-collapse}', 'css:td{border-top-width,border-top-color,padding-top}', 'js:[...document.querySelectorAll("tr")].map(t => getComputedStyle(t).backgroundColor).join(" ")', 'layout:table'] }),
        OUT(1, T('Ile pikseli szerokości ma lewy panel w oknie 1000px (wzorcowy styl)?', 'Left panel width in a 1000px window?'), EXCSS(null), ['700', '330', '285'], T('30% szerokości body: (1000 − 2 · 8px marginesu body) · 0.3 ≈ 295; padding jest wliczony (border-box).', '30% of the body (1000 − 16) ≈ 295.'), { read: 'js:String(document.getElementById("lewy").offsetWidth)', widths: [1000] }),
        FILL(2, T('Uzupełnij panele.', 'Fill in the panels.'), { 'index.html': EXH, 'styl.css': '#lewy, #prawy {\n  __{float}__: left;\n  height: 450px;\n}\n#lewy { width: 30%; }\n#prawy { width: 70%; }\n#stopka { __{clear}__: both; }' }, T('float i clear.', 'float and clear.'), { file: 'styl.css', widths: EXW, probes: ['layout:#lewy,#prawy,#stopka'] }),
        BUG(2, T('Baner nie ma tła. Kliknij linię z błędem.', 'The banner has no background. Click the wrong line.'), { 'index.html': EXH, 'styl.css': '#baner {\n  background-color: #FFB300;\n}' }, ['#baner {', '.baner {'], T('Baner to id – #baner.', 'It is an id.'), { file: 'styl.css', probes: ['css:#baner{background-color}'] }),
      ],
    }),
    LES('ex2', T('Arkusz próbny', 'A mock paper'), {
      theory: T(`
<p>Arkusz próbny – <b>Klub żeglarski „Kapi”</b>. HTML jest gotowy (bloki <code>#baner</code>, <code>#menu</code>, <code>#glowny</code>, <code>#boczny</code>, <code>#stopka</code>), piszesz <code>styl.css</code>:</p>
<ol><li>Wszystkie elementy: czcionka <code>Tahoma</code>, box-sizing border-box.</li>
<li>Baner: tło <code>#0D47A1</code>, biały tekst, wysokość 100px, tekst wyśrodkowany, cień tekstu <code>2px 2px 4px black</code>.</li>
<li>Menu: tło <code>#1976D2</code>, odnośniki białe, bez podkreślenia, w jednej linii z paddingiem 10px; po najechaniu tło odnośnika <code>#0D47A1</code>.</li>
<li>Blok główny 75% i boczny 25% obok siebie, wysokość 400px; boczny z tłem <code>#E3F2FD</code>.</li>
<li>Stopka: pod blokami, tło <code>#0D47A1</code>, biały tekst, padding 10px.</li>
<li>Dla ekranów do 600px: bloki główny i boczny na 100% szerokości, bez stałej wysokości (auto).</li></ol>
${TIP('Pisz po kolei, punkt po punkcie, i po każdym sprawdzaj podgląd – także na wąskim ekranie (📱).')}`,
      `<p>A mock paper – <b>the “Kapi” sailing club</b>. The HTML is ready (blocks <code>#baner</code>, <code>#menu</code>, <code>#glowny</code>, <code>#boczny</code>, <code>#stopka</code>); you write <code>styl.css</code>:</p>
<ol><li>All elements: font <code>Tahoma</code>, box-sizing border-box.</li>
<li>Banner: background <code>#0D47A1</code>, white text, height 100px, centred, text shadow <code>2px 2px 4px black</code>.</li>
<li>Menu: background <code>#1976D2</code>, white links without underline, in one line with 10px padding; link hover background <code>#0D47A1</code>.</li>
<li>Main block 75% and side block 25% side by side, height 400px; side background <code>#E3F2FD</code>.</li>
<li>Footer: below the blocks, background <code>#0D47A1</code>, white text, padding 10px.</li>
<li>Up to 600px: main and side blocks 100% wide with auto height.</li></ol>
${TIP('Work point by point and check the preview after each – also on a narrow screen (📱).')}`),
      tasks: [],
    }),
  ],
});
// arkusz próbny – zadania budowane z jednego wzorca
(function () {
  const H = '<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>«Klub żeglarski Kapi|Kapi sailing club»</title>\n  <link rel="stylesheet" href="styl.css">\n</head>\n<body>\n  <div id="baner"><h1>«Klub żeglarski Kapi|Kapi sailing club»</h1></div>\n  <div id="menu"><a href="#">Start</a><a href="#">«Rejsy|Voyages»</a><a href="#">«Kontakt|Contact»</a></div>\n  <div id="glowny"><h2>«Najbliższe rejsy|Upcoming voyages»</h2><p>«Hel, Bornholm, Gotlandia.|Hel, Bornholm, Gotland.»</p></div>\n  <div id="boczny"><h3>«Pogoda|Weather»</h3><p>«Wiatr 4°B|Wind 4 Bft»</p></div>\n  <div id="stopka">«Autor: 00000000000|Author: 00000000000»</div>\n</body>\n</html>';
  const P = {
    p1: '* {\n  font-family: Tahoma, sans-serif;\n  box-sizing: border-box;\n}',
    p2: '#baner {\n  background-color: #0D47A1;\n  color: white;\n  height: 100px;\n  text-align: center;\n  text-shadow: 2px 2px 4px black;\n}',
    p3: '#menu {\n  background-color: #1976D2;\n}\n#menu a {\n  display: inline-block;\n  padding: 10px;\n  color: white;\n  text-decoration: none;\n}\n#menu a:hover {\n  background-color: #0D47A1;\n}',
    p4: '#glowny, #boczny {\n  float: left;\n  height: 400px;\n}\n#glowny {\n  width: 75%;\n}\n#boczny {\n  width: 25%;\n  background-color: #E3F2FD;\n}',
    p5: '#stopka {\n  clear: both;\n  background-color: #0D47A1;\n  color: white;\n  padding: 10px;\n}',
    p6: '@media (max-width: 600px) {\n  #glowny, #boczny {\n    width: 100%;\n    height: auto;\n  }\n}',
  };
  const K = Object.keys(P);
  const F = t => ({ 'index.html': H, 'styl.css': K.map(k => (t === k || (Array.isArray(t) && t.includes(k)) ? '⟦' + P[k] + '⟧' : P[k])).join('\n') });
  const L = COURSE[COURSE.length - 1].lessons[1];
  L.tasks.push(
    CODE(1, T('Punkt 1: czcionka Tahoma i box-sizing dla wszystkich elementów.', 'Point 1.'), F('p1'), { file: 'styl.css', widths: [1200], probes: ['css:h1,p,a{font-family}', 'css:#glowny{box-sizing}'] }),
    CODE(2, T('Punkt 2: baner według opisu.', 'Point 2: the banner.'), F('p2'), { file: 'styl.css', widths: [1200], probes: ['css:#baner{background-color,color,height,text-align,text-shadow}'] }),
    CODE(2, T('Punkt 3: menu i odnośniki (również :hover).', 'Point 3: the menu.'), F('p3'), { file: 'styl.css', widths: [1200], probes: ['css:#menu{background-color}', 'css:#menu a{display,padding-top,color,text-decoration-line}', 'rule:#menu a:hover{background-color}'] }),
    CODE(3, T('Punkt 4: bloki główny i boczny obok siebie.', 'Point 4: the blocks.'), F('p4'), { file: 'styl.css', widths: [1200], probes: ['layout:#glowny,#boczny', 'css:#glowny,#boczny{height}', 'css:#boczny{background-color}'] }),
    CODE(2, T('Punkt 5: stopka.', 'Point 5: the footer.'), F('p5'), { file: 'styl.css', widths: [1200], probes: ['layout:#glowny,#boczny,#stopka', 'css:#stopka{background-color,color,padding-top}'] }),
    CODE(3, T('Punkt 6: wersja na telefon (do 600px).', 'Point 6: the phone version.'), F('p6'), { file: 'styl.css', widths: [1200, 375], probes: ['layout:#glowny,#boczny', 'css:#glowny{height}'] }),
    CODE(3, T('Cały arkusz próbny: napisz od zera cały plik <code>styl.css</code> (punkty 1–6).', 'The whole mock paper.'), F(K), { file: 'styl.css', widths: [1200, 375], probes: ['css:#baner{background-color,color,height,text-align}', 'css:#menu a{display,color,text-decoration-line}', 'layout:#glowny,#boczny,#stopka', 'css:#stopka{background-color,color}', 'css:h1{font-family}'] }),
    QZ(1, T('Opis: „odnośniki menu w jednej linii z marginesem wewnętrznym 10 px”. Co ustawić odnośnikom?', '“Menu links in one line with 10 px padding”. What to set?'), ['display: inline-block; padding: 10px;', 'display: block; margin: 10px;', 'float: none; padding: 10px;', 'position: inline;'], T('inline-block przyjmuje padding.', 'inline-block takes padding.')),
    QZ(2, T('Gdzie zapisać regułę z media query – na początku czy na końcu arkusza?', 'Where should the media query go?'), [T('na końcu, by nadpisała wcześniejsze reguły', 'at the end, to override earlier rules'), T('na początku', 'at the start'), T('w HTML', 'in HTML'), T('obojętnie', 'anywhere')], T('Przy równej specyficzności wygrywa późniejsza reguła.', 'Later wins.')),
    QZ(2, T('Opis: „cień tekstu przesunięty o 2 px w prawo i w dół, rozmyty 4 px, czarny”. Zapis?', '“A text shadow 2 px right and down, 4 px blur, black”?'), ['text-shadow: 2px 2px 4px black;', 'box-shadow: 2px 2px 4px black;', 'text-shadow: 4px 2px 2px black;', 'shadow: 2px 2px 4px black;'], T('x, y, rozmycie, kolor.', 'x, y, blur, colour.')),
    QZ(3, T('Opis: „bloki główny i boczny mają wysokość 400 px”. Co z tym zrobić na telefonie, gdy treść się nie mieści?', 'What about the fixed 400 px on phones?'), [T('w media query ustawić height: auto', 'set height: auto in the media query'), T('nic', 'nothing'), T('usunąć blok', 'remove the block'), T('ustawić overflow: hidden zawsze', 'always overflow: hidden')], T('Treść nie wyjdzie poza blok.', 'Content will not overflow.')),
    OUT(2, T('Ile bloków stoi obok siebie na ekranie 375px (wzorcowy styl)?', 'How many blocks sit side by side at 375px?'), F(null), ['2', '3', '0'], T('Media query – jeden pod drugim: w każdym rzędzie 1.', 'One per row.'), { read: 'layout:#glowny,#boczny', widths: [375], map: s => String(s.split(' | ')[0].split(' ').length) }),
    FILL(2, T('Uzupełnij zapytanie dla telefonu.', 'Fill in the phone query.'), { 'index.html': H, 'styl.css': '#glowny, #boczny { float: left; height: 400px; }\n#glowny { width: 75%; }\n#boczny { width: 25%; }\n@media (__{max-width}__: 600px) {\n  #glowny, #boczny {\n    width: __{100%}__;\n    height: auto;\n  }\n}' }, T('max-width i 100%.', 'max-width and 100%.'), { file: 'styl.css', widths: [1200, 375], probes: ['layout:#glowny,#boczny'] }),
    BUG(3, T('Odnośniki menu nie mają paddingu w pionie. Kliknij linię z błędem.', 'Menu links have no vertical padding. Click the wrong line.'), { 'index.html': H, 'styl.css': '#menu a {\n  display: inline-block;\n  padding: 10px;\n}' }, ['  display: inline-block;', '  display: inline;'], T('Element inline nie przyjmuje pionowego paddingu w układzie.', 'inline ignores vertical padding in layout.'), { file: 'styl.css', widths: [1200], probes: ['js:String(document.querySelector("#menu").offsetHeight > 30)'] }),
    BUG(2, T('Boczny blok spada pod główny. Kliknij linię z błędem.', 'The side block drops below. Click the wrong line.'), { 'index.html': H, 'styl.css': '#glowny, #boczny { float: left; }\n#glowny { width: 75%; }\n#boczny { width: 25%; }' }, ['#boczny { width: 25%; }', '#boczny { width: 30%; }'], T('75% + 30% > 100%.', '75% + 30% > 100%.'), { file: 'styl.css', widths: [1200], probes: ['layout:#glowny,#boczny'] }),
  );
})();
