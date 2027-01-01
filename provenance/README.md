# Źródła i weryfikacja opracowania

Podstawą opracowania są niemiecka solucja `Komplettlösung_210803.pdf` (244 strony), 101 dodatków New Visitora (968 stron) oraz polskie i niemieckie skrypty moda. Oryginalne pliki PDF znajdują się w `static/materialy/`. Numery plików odpowiadają pozycjom w atlasie. Sumy SHA-256 pozwalają sprawdzić zgodność kopii z oryginałami.

[Audyt polskiej wersji i ilustracji](audyt/README.md) zawiera bieżące wyniki, porównanie rewizji, wykaz stron, dialogów i nazw oraz [planszę](audyt/plansza.png). [Odbiór zmian](audyt/ODBIOR.md) podsumowuje stan lokalny.

## Zawartość tego katalogu

- `pdf-manifest.json` — oryginalne nazwy plików, liczby stron i sumy kontrolne.
- `pdf-outline.json` — oryginalny spis głównego PDF-u z numerami stron.
- `pdf-mapping.json` — robocze propozycje dopasowania tytułów; nie są dowodem zgodności tematu. Nagłówki grup, np. „Banditen”, mogą przypadkowo pasować do innego zadania.
- `atlas-coverage.json` — przypisanie każdego ze 101 dodatków do strony wiki.
- `names-de-pl.json` — 5923 pary rekordów powiązanych przez identyfikatory, ze ścieżkami i numerami linii obu wersji. Słownik publiczny pomija puste i techniczne nazwy `???`.
- `quests.json` — tematy i odczytane wpisy dziennika, pomocniczo do redakcji; nie są gotową solucją ani wykazem zadań dostępnych w każdej rozgrywce.
- `extraction-diagnostics.json` — nieobsłużone wywołania i symbole obecne tylko w jednej wersji. Ekstraktor nie interpretuje dowolnych wyrażeń języka Daedalus.
- `manual-names.json` — sprawdzone aliasy z tabel dodatków. Nazwy opisowe bez jednoznacznego identyfikatora są oznaczone w wartości rekordu.
- `body-corrections.json` — korekty opisowych nazw na podstawie polskich skryptów.

## Zakres opracowania

Główną solucję opracowano w całości od informacji ogólnych na s. 18 do zestawień bonusów na s. 241. Strony 29–30 oraz 242–244 są wykazami dodatków, odtworzonymi jako atlas i jego nawigacja. Instrukcja Schagby ze s. 31 została opracowana na stronie atlasu gry, z uzupełnieniem zasad z polskich skryptów.

Każdy dodatek ma polski opis. Odnośniki do 102 oryginałów zebrano na stronie „O wiki i źródłach”. Tekst wewnątrz oryginalnych zrzutów pozostaje niemiecki. Mapy Gelato i schemat teleportów zachowują także strzałki oraz podpisy umieszczone poza bitmapami PDF-u. Nie opisujemy ilustracji jako przetłumaczonych na polski.

Przy zadaniach komentarze `source: main-pdf p.…` wskazują źródłowe strony. Komentarze `topic:` wskazują temat w skryptach. Samo pokrycie numerów stron nie jest dowodem poprawności semantycznej: treść redagowano rozdziałami, następnie niezależnie sprawdzono próbkę dziewięciu zadań oraz niejednoznaczne nazwy tabel.

[Słownik zadań](../docs/slownik/zadania.md) obejmuje też notatki z dziennika i nazwy odziedziczone z Gothica II. Sam wpis w słowniku nie oznacza, że zadanie jest dostępne w Powrocie Xeresa.

## Rozbieżności zachowane lub poprawione

W tekście oznaczono m.in. poprawioną listę rozmówców Starca z Lasu, odbiorcę zwoju harpii (Hermy), Bobo zamiast Boda, plan pasa zamiast gotowego pasa, kroki zdobycia żołądka owcy u Lobarta, koszt i darmowy wariant mikstur Pyrokara, termin kontaktu z Sabitschem i dodatkową nagrodę w rudzie. Wartości obserwowane w konkretnym zapisie, np. PD z mikstury wiedzy lub różnice wyposażenia przy Amulecie Krwawego Księżyca, pozostają odróżnione od bazowych parametrów przedmiotów.

Nie przypisano na siłę identyfikatorów m.in. kilku opisowym orkowym toporom, kosturom Ognia/Wody oraz osobnemu wierszowi pierścienia trolliej pięści z premią +200. Dodatki mogą pochodzić z innych wersji niż dostępne skrypty.

## Kontrola techniczna

Plik `verification.json` opisuje pierwotną weryfikację wydania. Po synchronizacji było 167 dokumentów. Po redakcji jest ich 168, w tym poradnik o osiągnięciach. Sprawdzono zarówno 5494 kotwice sprzed pobrania zmian, jak i 5862 kotwice z aktualnej gałęzi głównej.

`pnpm check` sprawdza wspólny mechanizm zaznaczania spisu treści, tworzy build, kontroluje wewnętrzne linki i kotwice, zasoby, jednorazową adnotację na stronie głównej, brak stopek z plikiem źródłowym, indeks wyszukiwania i zgodność domeny z CNAME. W solucji kontrola porównuje też kotwice z polskimi nagłówkami. Przy zmianie tytułu zaktualizuj odsyłacze i zachowaj poprzedni identyfikator w pustym znaczniku `<span id="dawna-kotwica"></span>` nad nagłówkiem, aby działały linki spoza wiki. Dodatkowo sprawdzono metadane i jawne kotwice dokumentów, składnię ramek oraz sumy kontrolne 102 kopii PDF.

W podglądzie przeglądarkowym sprawdzono układ komputerowy i szerokość 390 px, wyszukiwanie polskiego zadania i niemieckiej nazwy przedmiotu, przejście do kotwicy, aktywny spis treści przy końcu strony, menu mobilne, przewijanie szerokich tabel oraz otwieranie i zamykanie powiększonej mapy.

Domena wiki: `xeres.mody.sefaris.eu`. Wskazany przez właściciela docelowy adres instalacji: `http://sefaris.eu/powrot-xeresa/installation`; jego niedostępność przed publikacją jest oczekiwana. Git, ustawienia hostingu i DNS pozostają po stronie właściciela. Przygotowanie plików nie oznacza wdrożenia.
