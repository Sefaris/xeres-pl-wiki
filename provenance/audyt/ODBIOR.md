# Odbiór lokalnej aktualizacji · 1 stycznia 2027

[Porównanie i przykładowy diff](README.md) · [Audyt ilustracji](ZDJECIA.md) · [Plansza 17 ujęć](plansza.png) · [Wszystkie obrazy](obrazy.csv) · [Strony](strony.csv)

- Skrypty PL na main przeszły z 4284ace do 0d5e5d5, wiki na main z f78b0f8 do 5ad974d. Oba pobrania tylko fast-forward. DE na master pozostało na 1f3b564. Pełne identyfikatory i statystyki w raporcie.
- 163 → 167 → **168 dokumentów**. Zmieniono 132 dotychczasowe strony, dodano [75 osiągnięć](../../docs/poradnik/osiagniecia.md). W atlasie jest 101 dodatków. Słownik obejmuje 3876 haseł. Porównano 5923 pary symboli, 3111 wpisów dziennika i 3751 zmienionych kwestii.
- Do sprawdzenia w pierwszej kolejności polecam [Adanosa](../../docs/poradnik/podstawy.md#adanos), [kupców Juana](../../docs/solucja/rozdzial-2/poboczne-gornicza-dolina.md#napad-na-kupca), [nagrodę u Genna](../../docs/atlas/otrucie-faice.md) oraz [teleporty w Gelato](../../docs/atlas/platforma-teleportacyjna-w-gelato.md).
- pnpm check i git diff --check przeszły. 5 testów, 169 HTML z 404, 24 873 linki lokalne, 678 zewnętrznych, 5826 pozycji wyszukiwania. Brak utraconych kotwic w obu zestawach historycznych. Sprawdzono 12 tras w Chrome. Jedyna widoczna wzmianka PDF jest na stronie głównej.
- Z 2742 grafik **1085 zachować, 572 obsłużyć podpisem, 1072 kandydatów do nowych ujęć PL, 13 do decyzji**. Zero identycznych plików. 45 bardzo podobnych par. Zachowano wszystkie ilustracje, autorstwo i 102 oryginały PDF, łącznie 320 540 940 B w buildzie.
- Brak testu w grze. Klasyfikacja obrazów opiera się na przeglądzie miniatur, wybranych powiększeniach, OCR i danych gry. Nie każdą scenę da się potwierdzić tą metodą. Jedna runa nie ma ustalonej polskiej nazwy.
- Poradnik i pliki audytu wchodzą w skład aktualizacji repozytorium. Katalog audytu pozostaje poza publikowaną stroną.
