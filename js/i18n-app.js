/* ===== CappyPasta - CSS: teksty tej aplikacji (przygody, wstęp, wskazówki) ===== */
Object.assign(WORDS, {
  pszczelarz: { pl: { ch: 'Ul', les: 'Plaster', lv: ['Larwa', 'Robotnica', 'Zbieraczka', 'Strażniczka', 'Pszczelarz', 'Mistrz pasieki', 'Hodowca matek', 'Opiekun barci', 'Królowa ula', 'Złoty Plaster CSS'] },
                en: { ch: 'Hive', les: 'Comb', lv: ['Larva', 'Worker bee', 'Forager', 'Guard bee', 'Beekeeper', 'Apiary master', 'Queen breeder', 'Tree-hive keeper', 'Queen of the hive', 'Golden Comb of CSS'] } },
  zeglarz: { pl: { ch: 'Rejs', les: 'Hals', lv: ['Majtek', 'Chłopiec okrętowy', 'Marynarz', 'Bosman', 'Żeglarz', 'Sternik', 'Nawigator', 'Oficer wachtowy', 'Kapitan', 'Złoty Kompas CSS'] },
             en: { ch: 'Voyage', les: 'Tack', lv: ['Deckhand', 'Cabin boy', 'Sailor', 'Boatswain', 'Yachtsman', 'Helmsman', 'Navigator', 'Watch officer', 'Captain', 'Golden Compass of CSS'] } },
  animator: { pl: { ch: 'Scena', les: 'Ujęcie', lv: ['Kartka', 'Szkicownik', 'Fazownik', 'Kolorysta', 'Animator', 'Reżyser animacji', 'Mistrz ruchu', 'Scenograf', 'Producent', 'Złota Klatka CSS'] },
              en: { ch: 'Scene', les: 'Shot', lv: ['Sheet', 'Sketcher', 'In-betweener', 'Colourist', 'Animator', 'Animation director', 'Motion master', 'Set designer', 'Producer', 'Golden Frame of CSS'] } },
});
Object.assign(UI.pl, {
  confirmNo: 'w oknie confirm test klika „Anuluj”',
  appShort: 'CSS', tagline: 'CSS i Bootstrap z kapibarą Kapi – od pierwszego koloru do egzaminu INF.03',
  intro: 'Jestem Kapi <i class=cpy></i> i nauczę Cię <b>pisać wygląd stron</b>: selektory, kolory, czcionki, model pudełkowy, układy Flexbox i Grid, strony responsywne i animacje w <b>CSS</b>, a w drugim kursie – siatkę i komponenty <b>Bootstrap</b>. Wszystko pod egzamin <b>INF.03</b>. Twoje style działają w prawdziwej przeglądarce, a podgląd pokaże stronę na telefonie, tablecie i komputerze.',
  th_pszczelarz: 'Pszczelarz', th_pszczelarzd: 'Pasieka Kapi – plastry miodu, ule w rzędach, etykiety słoików i sklep z miodem',
  th_zeglarz: 'Żeglarz', th_zeglarzd: 'Port Kapi – flagi sygnałowe, mapy rejsów, dziennik pokładowy i strona klubu żeglarskiego',
  th_animator: 'Animator', th_animatord: 'Studio Kapi – klatki filmu, plansze postaci, ruch i przejścia na scenie',
  badCode: 'To nie jest poprawny plik postępu CappyPasta - CSS albo został zmieniony.',
  sandboxD: 'Własna strona HTML ze stylami CSS (i Bootstrapem)',
  tips: ['Selektor klasy zaczyna się kropką, a id – krzyżykiem.', 'Każda deklaracja kończy się średnikiem.', 'Gdy styl nie działa, sprawdź w narzędziach (F12), czy reguła nie jest nadpisana.', 'margin to odstęp na zewnątrz, padding – wewnątrz ramki.', 'box-sizing: border-box ułatwia liczenie szerokości.', 'display: flex na rodzicu układa dzieci w rzędzie.', 'Kolory zapisuj jako #rrggbb, rgb() albo nazwą.', 'Jednostki rem skalują się z rozmiarem czcionki.', 'Media query zaczynaj od wersji na telefon (mobile first).', 'W Bootstrapie wiersz .row dzielimy na 12 kolumn.'],
});
Object.assign(UI.en, {
  confirmNo: 'in the confirm dialog the test clicks “Cancel”',
  appShort: 'CSS', tagline: 'CSS and Bootstrap with Kapi the capybara – from the first colour to the INF.03 exam',
  intro: 'I am Kapi <i class=cpy></i> and I will teach you to <b>style web pages</b>: selectors, colours, fonts, the box model, Flexbox and Grid layouts, responsive pages and animations in <b>CSS</b>, and in the second course – the <b>Bootstrap</b> grid and components. All for the <b>INF.03</b> exam. Your styles run in a real browser and the preview shows the page on a phone, a tablet and a desktop.',
  th_pszczelarz: 'Beekeeper', th_pszczelarzd: 'Kapi’s apiary – honeycombs, rows of hives, jar labels and a honey shop',
  th_zeglarz: 'Sailor', th_zeglarzd: 'Kapi’s harbour – signal flags, voyage maps, a logbook and a sailing club site',
  th_animator: 'Animator', th_animatord: 'Kapi’s studio – film frames, character sheets, motion and transitions on stage',
  badCode: 'This is not a valid CappyPasta - CSS progress file or it has been changed.',
  sandboxD: 'Your own HTML page with CSS (and Bootstrap)',
  tips: ['A class selector starts with a dot, an id with a hash.', 'Every declaration ends with a semicolon.', 'If a style does not work, check in DevTools (F12) whether it is overridden.', 'margin is space outside, padding – inside the border.', 'box-sizing: border-box makes widths easier.', 'display: flex on the parent lines up the children.', 'Write colours as #rrggbb, rgb() or a name.', 'rem units scale with the font size.', 'Start media queries from the phone version (mobile first).', 'In Bootstrap a .row has 12 columns.'],
});
