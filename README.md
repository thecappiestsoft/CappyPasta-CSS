# CappyPasta - CSS

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyPasta – CSS na CappySoft.pl](https://cappysoft.pl/2026/12/11/cappypasta-css/)

Dwa kursy w jednej aplikacji z kapibarą Kapi: **CSS** (pisanie wyglądu stron od pierwszego koloru do arkusza egzaminacyjnego) i **Bootstrap 5** (siatka, klasy narzędziowe i komponenty). Kurs wybiera się na stronie startowej. Style działają w przeglądarce, w prawdziwym silniku Chrome/Firefox/Edge. Podgląd pokazuje stronę na szerokości telefonu, tabletu i komputera.

Materiał obejmuje **podstawy i rozszerzenie do egzaminu zawodowego INF.03** (projektowanie stron internetowych):
- ramki „Na egzaminie INF.03”,
- zadania w stylu arkuszy CKE,
- pytania do części pisemnej,
- arkusze próbne części praktycznej.

## Kurs CSS – 15 działów, ponad 440 zadań

1. Pierwsze style: reguła, sposoby dołączania, kaskada i dziedziczenie
2. Selektory i specyficzność
3. Kolory i tła, gradienty
4. Tekst i czcionki, jednostki
5. Model pudełkowy, `box-sizing`, wyśrodkowanie
6. Listy, odnośniki i pseudoklasy
7. Tabele i formularze
8. `display`, `float` i `position` – klasyczny układ egzaminacyjny
9. Flexbox
10. Grid
11. Strony responsywne i `@media`
12. Pseudoelementy, przejścia i transformacje
13. Animacje `@keyframes`
14. Zmienne CSS, `calc()`, walidator i dobre praktyki
15. Arkusz INF.03: styl witryny blok po bloku i arkusz próbny

## Kurs Bootstrap – 10 działów, ponad 290 zadań

1. Start: dołączenie z CDN, kontenery, kolory motywu
2. Siatka: `row`, `col`, punkty przerwania, odstępy, przesunięcia
3. Klasy narzędziowe: odstępy, wyświetlanie, ramki, flex
4. Typografia, obrazy i tabele
5. Przyciski, odznaki, alerty, paski postępu
6. Nawigacja: `navbar`, zakładki, okruszki, stronicowanie
7. Karty i listy grup
8. Formularze i walidacja
9. Komponenty interaktywne: collapse, akordeon, dropdown, modal, karuzela
10. Projekt: cała witryna w Bootstrapie

## Jak to działa

- **Typy zadań:**
  - quiz,
  - „co pokaże strona” (odpowiedź z prawdziwego uruchomienia),
  - uzupełnianie luk,
  - wskazywanie błędnej linii,
  - pisanie stylów i stron.

  Rozwiązanie jest sprawdzane przez uruchomienie strony i porównanie z wzorcem: stylów obliczonych przez przeglądarkę, reguł arkusza (także dla `:hover`), pseudoelementów, układu bloków na kilku szerokościach ekranu, widoczności elementów i zachowania komponentów po kliknięciach.
- **CappyWeb** – uruchamianie stron w odizolowanej ramce (`iframe sandbox`). Bootstrap 5.3.3 jest dołączony lokalnie (licencja MIT, `vendor/BOOTSTRAP-LICENSE`): adres CDN w kodzie ucznia jest zamieniany na kopię lokalną, więc podgląd działa bez internetu.
- **Plac zabaw**: własna strona z plikami `index.html`, `style.css`, `script.js` i dowolnymi dodatkowymi.
- **Trzy przygody:** Pszczelarz, Żeglarz, Animator. Do tego:
  - postęp i odznaki,
  - panel nauczyciela z efektami kształcenia INF.03,
  - odblokowywanie działów,
  - plik postępu ucznia z weryfikacją rozwiązań.

## Uruchomienie

Aplikacja jest statyczna. Wystarczy dowolny serwer HTTP w katalogu repozytorium:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Jest też wersja w jednym pliku: `node tools/bundle.js` tworzy `dist/cappypasta-css.html`.

## Budowanie treści

Treść kursów leży w `content/css/*.js` i `content/bootstrap/*.js` (po polsku, z angielskim tłumaczeniem w `T('pl', 'en')`, a w kodzie w zapisie `«pl|en»`).

```bash
node tools/build.js                      # buduje js/data/course.js (oba kursy, PL i EN)
node tools/build.js --check              # tylko sprawdza, nic nie zapisuje
node tools/build.js --course=bootstrap   # tylko jeden kurs
node tools/build.js --only=9             # tylko wybrane działy
```

Build uruchamia każdy przykład i wzorcowe rozwiązanie w Chrome bez okna (Playwright, `tools/verify.py`). Odpowiedzi do zadań „co pokaże strona” wylicza z prawdziwego uruchomienia. Zgłasza błędy, gdy:
- coś nie działa,
- błędna opcja jest równa poprawnej,
- kod startowy już spełnia zadanie,
- wersja „z błędem” daje ten sam wynik co poprawna,
- dział ma mniej niż 30 zadań,
- brakuje tłumaczenia.

Wymagania buildu: Node.js 18+, Python 3 z pakietem `playwright` i przeglądarką Chromium (`python3 -m playwright install chromium`).

## Struktura

- `js/web/kweb.js` – CappyWeb: uruchamianie stron, sondy, walidator HTML
- `js/web/vendor.js` – lokalna kopia Bootstrapa 5.3.3
- `js/webui.js` – widoki lekcji, zadań, podglądu i placu zabaw
- `js/config.js` – ustawienia aplikacji (kursy, przygody, efekty kształcenia)
- `content/` – treść kursów, `tools/` – build, weryfikacja i bundle

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyPasta-CSS/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.

## Licencja

MIT – zobacz plik [LICENSE](LICENSE). Bootstrap © The Bootstrap Authors, licencja MIT.
