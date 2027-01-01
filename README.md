# Powrót Xeresa — polska wiki

Solucja i atlas do modyfikacji Gothic II: Noc Kruka, na wspólnym wzorze Sefaris. Docelowy adres: [xeres.mody.sefaris.eu](https://xeres.mody.sefaris.eu).

## Jak edytować wiki

Drobne poprawki możesz zgłosić bezpośrednio w przeglądarce:

1. W [katalogu stron na GitHubie](https://github.com/Sefaris/xeres-pl-wiki/tree/main/docs) otwórz rozdział i wybierz artykuł.
2. Zaloguj się na GitHubie i kliknij **ikonę ołówka**. Jeśli GitHub poprosi o utworzenie forka, utwórz własną kopię repozytorium.
3. Popraw treść i zapisz zmiany z krótkim opisem na osobnej gałęzi.
4. Utwórz **Pull Request** do repozytorium wiki. Napisz, co zmieniasz i dlaczego; opiekunowie sprawdzą zgłoszenie.

Zachowuj układ dokumentu i identyfikatory nagłówków, np. `{#nazwa-zadania}`, aby linki do zadań nadal działały.

Błąd lub brakującą informację możesz też zgłosić na [Discordzie Sefaris](https://discord.gg/9EVFJv5Uyf).

## Praca lokalna

Wymagane: Node.js 24 i pnpm 11.19.0.

```sh
pnpm install --frozen-lockfile
pnpm start
```

Podgląd działa pod adresem wskazanym w terminalu. Inny port można wskazać poleceniem `pnpm start --port 18763`. Przed wysłaniem zmian uruchom:

```sh
pnpm check
```

Polecenie sprawdza zachowanie spisu treści, buduje wiki i kontroluje linki, zasoby, kotwice, indeks wyszukiwarki, domenę oraz obecność informacji o pochodzeniu opracowania na stronie głównej.

## Pliki

- `docs/` — polskie opracowanie, główna solucja, poradniki, atlas i słownik.
- `static/img/` — ilustracje i mapy; `static/materialy/` — oryginalne PDF-y.
- `sidebars.js` — układ menu; `site-profile.js` — profil moda i domena.
- [Dokumentacja źródeł](provenance/README.md) opisuje powiązania nazw i wyniki weryfikacji. Narzędzie `tools/extract-sources.py` odświeża dane bez nadpisywania stron wiki. Tryb `--scripts-only` wymaga Pythona. Do przetwarzania PDF-ów potrzebna jest też biblioteka `pypdf`.

Zwykłe teksty zapisuj jako `.md`; `.mdx` jest potrzebne przy komponentach. Zachowuj frontmatter, jawne adresy i kotwice. Przy poprawianiu nazw sprawdź parę identyfikatorów w skryptach DE/PL. Nie usuwaj wariantów ani ostrzeżeń opisanych w źródle.

Repozytorium jest przygotowane pod GitHub Pages. Właściciel zarządza Gitem, ustawieniami Pages, DNS i publikacją.

## Autorzy i źródła

**Twórcy modyfikacji:** Teutonic Team.

**Niemiecka solucja:** Iv0r0niC, Permagothiczocker1, IceDancer i Raziel. Autorzy dziękują za pomoc oraz zapisy gry osobom: neotrx, TentarrTharkun, New Visitor, Gregox, axon i Roland54.

**Dodatki, mapy i ilustracje:** New Visitor. Polskie nazwy pochodzą z dostarczonych skryptów polskiej wersji moda.

Materiały obejmują główną solucję i 101 dodatków, łącznie 1212 stron. Niemieckie napisy wewnątrz oryginalnych ilustracji zachowano. Opracowanie nie zastępuje informacji o zgodności konkretnej wersji gry; rozbieżności oznaczono przy opisach.
