---
title: "Schagby"
description: "Schagby w Powrocie Xeresa. Polski opis, dane i ilustracje z dodatku do solucji."
slug: /atlas/schagby/
---

<!-- source: appendix 009, Xeres PDFs/Zusatzarbeit von New Visitor/Das Spiel Schagby.pdf; pages 1-6 -->

Schagby to gra planszowa dla dwóch osób. Każda wystawia pięć figur potworów, a celem jest wprowadzenie **jednej własnej figury na ciemny rząd za linią ataku przeciwnika**. Zasady opisane poniżej pochodzą z polskich dialogów Ruedigera i skryptów minigry; podstawowa instrukcja jest też pokazana na stronie 31 niemieckiej solucji.

<!-- source: main-pdf p.31; Content/Story/Dialoge/Ruediger.d Info_Mod_Ruediger_Regeln_Info, Info_Mod_Ruediger_HabKeineFiguren_Info; Content/Neuerungen/Minispiel/B_MG_Spielfigur_Funktionen.d C_MG_SPIELFIGUR_WalkToField -->

## Przygotowanie i przebieg partii {#zasady-schagby}

1. Porozmawiaj z **Ruedigerem** o grze, braku pionków, zasadach oraz stawce. Otrzymasz pięć figur na początek: **trolla, owcę, krwiopijcę, zębacza i chrząszcza**.
2. Przed partią wybierz pięć figur ze swojej kolekcji. Łącznie istnieje dziesięć rodzajów; kolejne zdobywasz, pokonując mistrzów, którzy je opracowali.
3. Gra losuje rozpoczynającego gracza. Rozstawiajcie figury **na zmianę**, po jednej na własnej linii ataku, aż każde wystawi wszystkie pięć.
4. W swojej turze porusz kolejno wszystkimi figurami, które mogą wykonać ruch. Kliknięcie własnego, jeszcze nieporuszonego pionka podświetla dostępne pola. Wybierz jedno z nich. Po wykorzystaniu ruchów następuje tura przeciwnika.
5. Wejście na pole przeciwnika zasadniczo zbija jego figurę: wygrywa atakujący. **Troll i chrząszcz mają szczególne zasady walki**, opisane w tabeli poniżej. Nie można zakończyć ruchu na polu zajętym przez własną figurę.
6. Wygraj, doprowadzając dowolną własną figurę do ciemnego rzędu za linią ataku przeciwnika. Wystarczy **jeden potwór**, a nie wszystkie pięć.

## Figury i ich ruchy {#figury-schagby}

„Naprzód” oznacza ruch ku końcowemu rzędowi przeciwnika. Dostępność pól zależy od położenia i brzegu planszy; podświetlenie w grze pokazuje dozwolone miejsca docelowe.

<!-- source: Content/Neuerungen/Minispiel/Globals_MG.d MG_FIGUR_*; Content/Neuerungen/Minispiel/B_MG_Spielfigur_Funktionen.d C_MG_SPIELFIGUR_SetType, Button_Spielfigur_Enter, C_MG_SPIELFIGUR_WalkToField; Content/Neuerungen/Minispiel/B_MG_MarkFelder.d B_MG_SetPossibilities -->

| Figura | Ruch | Szczególna właściwość |
| --- | --- | --- |
| Troll | O jedno pole w lewo lub w prawo | Opis mówi o wygrywaniu każdej walki i braku możliwości przeskoczenia. Atak na pole zajęte przez trolla kończy się utratą atakującej figury. |
| Owca | O jedno pole naprzód lub w bok; o jedno, dwa albo trzy pola wstecz | Może szybko cofnąć się do obrony. |
| Krwiopijca | O jedno pole po skosie w dowolnym z czterech kierunków | Porusza się po przekątnych. |
| Zębacz | O trzy pola naprzód albo jedno wstecz | Przy końcu planszy może zakończyć skok naprzód bezpośrednio w docelowym ciemnym rzędzie, gdy pełne trzy pola wykraczałyby poza planszę. |
| Chrząszcz | O jedno albo dwa pola naprzód, wstecz lub w bok | Przegrywa starcie z innym rodzajem figury; może zbić wrogiego chrząszcza. |
| Kamienny strażnik | O jedno pole naprzód, wstecz lub w bok | Ruediger przekazuje tę figurę po pierwszym zwycięstwie nad nim. |
| Zając | O jedno albo dwa pola naprzód lub w bok | Według opisu potrafi przeskakiwać przeciwników, z wyjątkiem trolla. |
| Królowa pełzaczy | O jedno pole w lewo lub w prawo | Według opisu zamraża rząd przed sobą na jedną rundę. |
| Balrog | O jedno pole naprzód albo wstecz | Po ruchu spala przeciwników na bezpośrednio sąsiednich polach po swojej lewej i prawej stronie. |
| Goblin | O jedno pole naprzód lub w bok | Opis zapowiada pozostawienie miny na poprzednim polu na jedną rundę. Sprawdzona funkcja wykonywania ruchu nie obsługuje tego efektu, więc nie traktuj go jako pewnego elementu taktyki. |

## Stawki i nagrody Ruedigera {#nagrody-schagby}

<!-- source: Content/Story/Dialoge/Ruediger.d Info_Mod_Ruediger_Spielende01_Info, Info_Mod_Ruediger_Spielende02_Info, Info_Mod_Ruediger_Spielende03_Info, Info_Mod_Ruediger_Meister_Info -->

Pierwsza partia ma stawkę **10 sztuk złota**. Pierwsze zwycięstwo daje **10 złota, 100 PD i figurę kamiennego strażnika**. Przegrana kosztuje 10 złota.

Po zwycięstwach Ruediger proponuje kolejno stawki **20, 40, 80 i 160 złota**. Wygrywając, otrzymujesz daną kwotę oraz **50 PD**; przegrywając, płacisz stawkę. Do następnej stawki przechodzisz po zwycięstwie. Po wygranej przy stawce 160 złota możecie dalej grać, ale kolejne partie nie dają złota ani doświadczenia.

Ruediger nie podaje dokładnych miejsc pobytu pozostałych mistrzów. Radzi szukać ich w gospodach.

## Gdzie szukać przeciwników {#miejsca-gry}

<!-- source: main-pdf p.31 -->

Główna solucja wymienia gospodarzy gry w karczmie Khoraty (Ruediger, początek), u Thekli na farmie Onara, w gospodzie „Martwa Harpia”, w obu gospodach miejskich Khorinis — portowej oraz „Pod Wesołym Knurem” — i w karczmie Nowego Obozu przy Silesie. Przy „Martwej Harpii” autor stawia znak zapytania, czy jest to przeciwnik końcowy.

Przy wybieraniu początkowych figur łatwo przeoczyć krwiopijcę w lewym górnym rogu. Zaznacz figurę, a następnie pole jasnego rzędu po swojej stronie i powtarzaj czynność dla pozostałych.

Autor PDF-u wspomina o trzech zwycięstwach przed wyłączeniem nagród. Sprawdzone polskie dialogi Ruedigera mają sekwencję stawek 10, 20, 40, 80 i 160 złota opisaną powyżej; zapis PDF-u nie jest więc dokładnym opisem tej wersji skryptów.


![Instrukcja Schagby z głównej solucji, strona 31](/img/solucja/strona-31-1.webp)

## Ilustracje z gry {#ilustracje}

Zrzuty pochodzą z niemieckiego wydania gry. Kliknij ilustrację, aby ją powiększyć. Numer strony pozwala porównać opis z oryginałem.

### Strona 1 {#strona-1}

![Schagby — strona 1, ilustracja 1](/img/atlas/009-001-01.webp)

![Schagby — strona 1, ilustracja 2](/img/atlas/009-001-02.webp)

![Schagby — strona 1, ilustracja 3](/img/atlas/009-001-03.webp)

![Schagby — strona 1, ilustracja 4](/img/atlas/009-001-04.webp)

![Schagby — strona 1, ilustracja 5](/img/atlas/009-001-05.webp)

![Schagby — strona 1, ilustracja 6](/img/atlas/009-001-06.webp)

![Schagby — strona 1, ilustracja 7](/img/atlas/009-001-07.webp)

![Schagby — strona 1, ilustracja 8](/img/atlas/009-001-08.webp)

![Schagby — strona 1, ilustracja 9](/img/atlas/009-001-09.webp)


### Strona 2 {#strona-2}

![Schagby — strona 2, ilustracja 1](/img/atlas/009-002-01.webp)

![Schagby — strona 2, ilustracja 2](/img/atlas/009-002-02.webp)

![Schagby — strona 2, ilustracja 3](/img/atlas/009-002-03.webp)

![Schagby — strona 2, ilustracja 4](/img/atlas/009-002-04.webp)

![Schagby — strona 2, ilustracja 5](/img/atlas/009-002-05.webp)

![Schagby — strona 2, ilustracja 6](/img/atlas/009-002-06.webp)

![Schagby — strona 2, ilustracja 7](/img/atlas/009-002-07.webp)

![Schagby — strona 2, ilustracja 8](/img/atlas/009-002-08.webp)

![Schagby — strona 2, ilustracja 9](/img/atlas/009-002-09.webp)


### Strona 3 {#strona-3}

![Schagby — strona 3, ilustracja 1](/img/atlas/009-003-01.webp)

![Schagby — strona 3, ilustracja 2](/img/atlas/009-003-02.webp)

![Schagby — strona 3, ilustracja 3](/img/atlas/009-003-03.webp)

![Schagby — strona 3, ilustracja 4](/img/atlas/009-003-04.webp)

![Schagby — strona 3, ilustracja 5](/img/atlas/009-003-05.webp)

![Schagby — strona 3, ilustracja 6](/img/atlas/009-003-06.webp)

![Schagby — strona 3, ilustracja 7](/img/atlas/009-003-07.webp)

![Schagby — strona 3, ilustracja 8](/img/atlas/009-003-08.webp)

![Schagby — strona 3, ilustracja 9](/img/atlas/009-003-09.webp)


### Strona 4 {#strona-4}

![Schagby — strona 4, ilustracja 1](/img/atlas/009-004-01.webp)

![Schagby — strona 4, ilustracja 2](/img/atlas/009-004-02.webp)

![Schagby — strona 4, ilustracja 3](/img/atlas/009-004-03.webp)

![Schagby — strona 4, ilustracja 4](/img/atlas/009-004-04.webp)


### Strona 5 {#strona-5}

![Schagby — strona 5, ilustracja 1](/img/atlas/009-005-01.webp)

![Schagby — strona 5, ilustracja 2](/img/atlas/009-005-02.webp)


### Strona 6 {#strona-6}

![Schagby — strona 6, ilustracja 1](/img/atlas/009-006-01.webp)

![Schagby — strona 6, ilustracja 2](/img/atlas/009-006-02.webp)

![Schagby — strona 6, ilustracja 3](/img/atlas/009-006-03.webp)

## Oryginalny dodatek {#oryginalny-dodatek}

<a href="pathname:///materialy/009-schagby.pdf" target="_blank" rel="noopener noreferrer">Otwórz niemiecki PDF — Schagby</a> (6 stron).
