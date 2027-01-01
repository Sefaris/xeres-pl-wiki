# Powrót Xeresa · audyt polskiej wiki

[Odbiór](ODBIOR.md) · [Plansza 17 przykładów](plansza.html) · [Podgląd PNG](plansza.png) · [Wszystkie obrazy](obrazy.csv) · [Strony](strony.csv) · [Atlas](atlas.csv)

## Co sprawdzono

Stan na 1 stycznia 2027. Oba polskie repozytoria przed pobraniem były czyste. Zdalny HEAD wskazał w obu przypadkach `refs/heads/main`. Wykonano `git fetch origin main` i `git merge --ff-only origin/main`. Tabela wskazuje rewizje bazowe przed rozpoczęciem redakcji wiki.

| Repozytorium | Przed pobraniem | Po pobraniu | Zakres |
| --- | --- | --- | --- |
| Xeres-PL, main | `4284aceed1cfe24fd6ecd6ff93cf9b4ccf83aed7` | `0d5e5d5af7d2fb83bec2d749e976e2fed33cf97f` | 15 commitów, 1475 plików, +38 535 / −19 458 |
| xeres-pl-wiki, main | `f78b0f832072f7380f1eaa6d3ac9a990aeb02f0a` | `5ad974d94a24a7bd695fe36a516d5b11fa737bfb` | 1 commit, 124 pliki, +20 729 / −14 304 |
| Niemieckie skrypty, master | `1f3b5649c89cb4b4dee1b74c739f3fcb8464aa54` | bez zmian | Lokalna referencja DE, tylko odczyt |

[Pierwotne 163 dokumenty](strony-f78b0f8.csv) obejmowały 5494 jawne kotwice. Po pobraniu doszły cztery strony o piratach i Gwardii Królewskiej w rozdziałach II i III. [Porównanie po synchronizacji](strony.csv) obejmuje wszystkie 167 dotychczasowych stron i nową stronę o osiągnięciach. Zmieniono 132 istniejące dokumenty, w tym indeks i każde ze 101 opracowań atlasu, 17 stron solucji, 8 poradników, 4 strony słownika i stronę główną. Pozostałe 35 stron objęła również zmiana szablonu. W śledzonych plikach docs różnica wynosi +1406 / −2544 wiersze. Poza tym nowy poradnik ma 126 wierszy.

## Jak odtworzyć porównanie

Wszystkie CSV są zapisane w UTF-8 z BOM i używają średnika jako separatora. Dane o ścieżkach i identyfikatorach są przeznaczone do pracy redakcyjnej. Katalog provenance pozostaje poza buildem.

- [Zmiany skryptów](zmiany-skryptow.csv) klasyfikują niepuste linie różnicy w Scripts według konstrukcji języka. 1300 ścieżek przy wyłączonym wykrywaniu zmian nazw. Klasyfikacja po wzorcach jest orientacyjna, m.in. przeniesienie linii daje usunięcie i dodanie. W całym zakresie są też zasoby graficzne, czcionki, dokumentacja, narzędzia i poprawka systemu obrażeń.
- [Nazwy](nazwy.csv) zestawiają 5923 symbole z nazwami DE i PL, pozycjami w obu drzewach źródłowych oraz docelowym hasłem. Kolumna sprzed aktualizacji dotyczy danych wiki z f78b0f8. Wspólne klucze wykazały zmianę 362 identyfikatorów przedmiotów, 145 postaci i 94 tematów. Po deduplikacji według typu i obu wartości to 316, 71 i 93 różne zmiany nazw. Puste pole w starym zestawie może oznaczać nieobecny symbol.
- Po pobraniu gałęzi wiki dotychczasowy ekstraktor odtworzył wszystkie 5197 wcześniejszych par i 3111 wpisów dziennika. Dopiero uwzględnienie nazw NPC zadanych przez stałe z Text.d dodało 726 identyfikatorów, w tym 26 nowych par nazw. Dla przykładu `NAME_Torwache` z niemieckiej wersji może odpowiadać różnym polskim etykietom. Dla strażników 1236 i 1237 bezpośrednia nazwa w pliku polskiej postaci ma pierwszeństwo. Wynik ekstrakcji sprawdzono po identyfikatorach, niezależnie od kolejności plików.
- W słowniku zgrupowano 5902 identyfikatory pod 3876 hasłami (2055 przedmiotów, 1098 postaci, 723 tematy). 5901 nazw zgadza się po normalizacji formatowania. `ITRU_TELEPORT_3` ma w PL nieprzetłumaczony symbol `NAME_SPL_TELEPORT_3`, dlatego strona sygnalizuje brak nazwy. Pominięto 19 pustych i dwa oznaczone `???`. Wśród rozpoznanych nazw nie ma niepowiązanych identyfikatorów.
- [Dziennik](dziennik.csv) obejmuje 727 tematów. Porównanie treści z poprzednią migawką wiki dało 3082 → 3111 wpisów. W 331 tematach zmieniły się zbiory tekstów (984 dawne i 1013 nowe wystąpienia, również przeredagowane). 448 tematów powiązano z opisem w solucji lub atlasie. Tematy obejmują też ogólne notatki oraz pozycje odziedziczone. [Diagnostyka](../extraction-diagnostics.json) zachowuje po 34 wywołania na wersję, których nie dało się odczytać jako prostego literału.
- [Dialogi](dialogi.csv) porównują tekst po `AI_Output` w Story według identyfikatora wypowiedzi. W obu polskich rewizjach odczytano 30 354 unikalne klucze. 3751 tekstów zmieniono. 30 344 mają odpowiednik DE, 10 tylko PL, w tym jedna ze zmienionych kwestii. CSV zawiera zmiany i wyjątki, lokalizacje i trafienia pełnych kwestii po usunięciu końcowej interpunkcji (co najmniej 12 znaków i 3 słowa). Sprawdzono trzy grupy starych trafień. Pytanie do Fenii nie jest rozmową z Zahitem, pytanie do Menela nie jest rozmową z Andokaiem, a odpowiedź u Anselma ma poprawioną wielkość liter. Sam wspólny fragment nie uzasadnia globalnej zamiany.
- [Notatki o pochodzeniu](pochodzenie.csv) przypisują 713 komentarzy redakcyjnych do sekcji. Historyczne numery wierszy w komentarzach mogą się przesuwać. Aktualne identyfikatory i lokalizacje zawierają zestawienia powyżej. Dane można odświeżyć przez `python tools/extract-sources.py --scripts-only`. Ta komenda aktualizuje pliki źródłowe raportowania, nie redaguje stron.

## Zmiany widoczne w grze i poradniku

| Dawny opis lub DE | Obecny opis | Podstawa sprawdzenia w Scripts/Content |
| --- | --- | --- |
| Scar, Cutter, Wedge, Oric, Cedric | Blizna, Siekacz, Klin, Orik, Cedrik | Wspólne instancje NPC i dialogi. W zdaniach m.in. „z Blizną”, „do Orika”, „Siekaczowi” |
| Fädar, Yrdan, Kurga, Stakov | Flaemar, Ydran, Kurgan, Strewak | Flaemar.d, BaalNamib.d, Kurgan_OM.d, Geist.d. Przy ciele gracz widzi „Zamarznięte zwłoki” |
| Łuk duchów | Widmowy łuk, 125 obrażeń, 120 zręczności, zasięg 25 m i premia przeciw nieumarłym | IT_Ranged_Weapons.d, ITRW_GEISTERBOGEN |
| Runenmacht, Sturmbringer | Runa mocy, Ostrze Burzy | ITMW_ZWEIHAENDER3, ITMW_STURMBRINGER |
| Menduluskraut, Mithrida, Pianta | Ziele Mendulusa, Mitrida, Piante | ITPL_MENDULUS, ITPL_MITHRIDA, ITPL_PIANTE oraz Genn.d |
| Tylko 100 złota u Adanosa, raz dziennie | 50, 100 lub 1000. Dzienny bonus PD jest osobny od progów i przychylności. 14 wpłat po 1000 pokrywa progi | Story/Dialog_Mobsis/PrayAdanosSchrein.d |
| Jedna kwota za list Soerena | 250 złota od razu albo 500 po pytaniu o plany i wyborze powrotu do Górniczej Doliny | Genn.d, Info_Mod_Genn_Soeren_B oraz A i E |
| Nagroda za próbę bez wariantów | 500, 800, 1000 lub 1500 PD. Pełny sukces daje też strój i 1000 złota. Nauka kosztuje 5 PN na standardowych poziomach | Faice.d, Pruefung2 i Pruefung3, B_GetLearnCostTalent.d |
| Florentinus, potem Hortensius. Wystarczy otworzyć książkę | Drugi jest Hortensius, trzeci Florentius. Po otwarciu księgi trzeba przeczytać notatkę. Negocjacje do 700 złota, Orik daje 30 bryłek rudy i 200 złota | Juan.d, Orik.d, IT_Written.d, UseJuanBook i Use_JuanNotiz |
| Niejasne wymagania dostawy broni | 7 dobrych mieczy, 5 dobrych długich mieczy, 3 rubinowe ostrza. Nie ostrzyć przed oddaniem | Andre.d |
| Ogólna teleportacja między światami | Wybór krainy i celu, specjalne warunki powrotu z Patherionu | TeleportObelisk.d |
| Dowolna kolejność prób u piratów | Przystąpienie do grupy Morgana może zamknąć rozpoczętą próbę Francisa porażką | Morgan.d |
| Brak zbiorczego poradnika o osiągnięciach | 75 nazw zweryfikowanych z tablicą gry, pięć wymaga wspólnego zapisu Spine. Opisano ryzyko dotyczące poziomu trudności | Spine/Spine_UserConstants.d i docs/OSIAGNIECIA.md w polskim repozytorium |

Przykładowy wycinek zmian w [solucji Górniczej Doliny](../../docs/solucja/rozdzial-2/poboczne-gornicza-dolina.md) i [podstawach gry](../../docs/poradnik/podstawy.md), ze skróconymi akapitami.

```diff
- Juan skieruje cię do Florentinusa przed Obozem na Bagnie.
+ | Hortensius | Przed Obozem na Bagnie | 7 łyżek, 4 rozdrabniacze, 140 sztuk złota, 12 butelek ginu, 6 porcji miodu i 2 lutnie |
+ | Florentius | W pobliżu Nowego Obozu, koło Ryżowego Księcia | Księga dla Juana |
- Można modlić się raz dziennie.
+ | 1000 sztuk złota | 500 PD | +5 |
```

Pełny diff poradników wyświetli `git diff 5ad974d HEAD -- docs`. [Osiągnięcia](../../docs/poradnik/osiagniecia.md) opracowano na podstawie polskiej wersji gry.

## Granice weryfikacji

Przejrzano cały korpus tekstowy, zestawienia, odsyłacze i widoczny tekst po kompilacji. Porównanie automatyczne obejmuje identyfikatory, dosłowne fragmenty, nazwy i warianty pisowni. Przebieg zadań, liczby, rozbieżności nazw i kontekst sprawdzano w odpowiednich dialogach oraz funkcjach. Nie jest to dowód ręcznego porównania każdej parafrazy z każdą gałęzią dialogu. Nie uruchamiano gry. W szczególności położenie obiektów w świecie, zachowanie po wczytaniu zapisów i przyznawanie osiągnięć w finale wymagają osobnego sprawdzenia. Historyczny opis położenia domu przy kamiennym kręgu w Tugettso oraz nieukończony wątek kryształu bagiennego smoka pozostawiono opisowo. Nie udało się potwierdzić nazw „Lorenz” i „Galmenkle” jako polskich etykiet.

## Weryfikacja publikowanej części

- `pnpm check` zakończył się kodem 0. Pięć testów spisu treści, produkcyjny `pnpm build` i `pnpm verify`. 169 plików HTML z 404, 24 873 odnośniki lokalne, 678 zewnętrznych, 5826 wpisów wyszukiwania. Odnośniki zewnętrzne zostały zliczone i sprawdzone pod kątem struktury. Dostępności zdalnych serwerów nie badano.
- W komplecie 168 stron zachowano adresy dotychczasowych artykułów i wszystkie 5862 jawne kotwice z 5ad974d oraz 5494 z f78b0f8. Wliczono aliasy, pominięto przykładową składnię w kodzie. Identyczna kolejność 2806 odwołań do ilustracji w dokumentach.
- Usunięto wstrzykiwanie SourceNote. Test wymaga pojedynczej adnotacji na stronie głównej i odrzuca stopki z linkiem do pliku artykułu. Kontrole adresów, kotwic, wyszukiwarki, zasobów i CNAME pozostały. Nie zmieniano workflow GitHub Pages.
- Po usunięciu znaczników, stylów, skryptów i komentarzy z HTML skan PDF, ścieżek lokalnych, .md, .d, nazw skryptów, GitHub i notatek technicznych dał jedno trafienie PDF na stronie głównej. Tak samo w polach title, page i text indeksu. Zachowano kredyty Teutonic Team, Iv0r0niC, Permagothiczocker1, IceDancer, Raziel, New Visitora i podziękowania. Odnośniki do oryginałów zebrano w „O wiki i źródłach”.
- W lokalnym podglądzie Chrome sprawdzono 12 tras przy szerokościach 390, 1180 i 1280 px. Obejmowały stronę główną, źródła, mapę i jej powiększenie, otrucie Faice'a, Próbę, Szybkie leczenie, dwa słowniki, osiągnięcia, Adanosa, kupców Juana i Strewaka. Bez przewijania całej strony w poziomie. 17 obrazów planszy załadowało się z lokalnych plików.
- W static/materialy i w build/materialy pozostają te same **102 pliki PDF o łącznym rozmiarze 320 540 940 B**. Zgodność SHA-256 z manifestem potwierdzona. Ograniczenie widoczności linków nie zmniejsza rozmiaru publikacji. Ewentualne wydzielenie archiwum wymaga decyzji właściciela, sprawdzenia praw, przekierowań i ciągłości odsyłaczy. Nie usuwano plików.

[Osobny audyt ilustracji, koszty i kolejność prac](ZDJECIA.md)
