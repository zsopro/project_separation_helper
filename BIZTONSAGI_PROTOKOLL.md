# Repository-biztonsági protokoll

## A. Művelet előtti ellenőrzőlista

Minden GitHub-írás előtt ellenőrizd:

- [ ] A felhasználó által kért projekt egyértelmű.
- [ ] A projektazonosító szerepel a központi jegyzékben.
- [ ] A repository teljes neve pontosan egyezik a regisztrált értékkel.
- [ ] A célbranch létezik, és az adott művelethez engedélyezett.
- [ ] A célfájl a megfelelő repositoryban található.
- [ ] A módosítás nem érint másik projektet.
- [ ] Meglévő fájl esetén a legfrissebb tartalom/SHA ellenőrzött.
- [ ] A művelet hatóköre és visszafordíthatósága ismert.
- [ ] Törlés, force push, merge vagy más nagy hatású művelet esetén megvan a külön jóváhagyás.

Ha bármely kötelező ellenőrzés sikertelen, ne végezz írási műveletet.

## B. Repository-váltás

Projektváltáskor a korábbi projekt kontextusát nem szabad automatikusan újrahasználni. Újra ellenőrizni kell a projektazonosítót, repositoryt, branchet, fájltérképet és az aktuális feladatot.

## C. Titkok és személyes adatok

Soha ne commitolj:
- jelszót, hozzáférési tokent, API-kulcsot, privát kulcsot;
- session cookie-t vagy hitelesítési adatot;
- személyes azonosítót, privát levelezést vagy nem nyilvános felhasználói adatot;
- olyan konfigurációt, amely titkot tartalmaz.

Használj környezeti változókat vagy titokkezelőt. Ha titok véletlenül bekerül a Gitbe, a puszta fájltörlés nem elég: a titkot vissza kell vonni/rotálni, és szükség esetén a history-t is kezelni kell.

## D. Nyilvános repository

A központi repository jelenleg nyilvános. Ezért:
- minden itt tárolt tartalom nyilvánosan olvashatóként kezelendő;
- csak általános szabályok, projektazonosítók, nyilvános repository-nevek és nem érzékeny státuszadatok szerepelhetnek benne;
- bizalmas architektúra-részleteket, hozzáférési adatokat és személyes információkat ne tegyél közzé;
- a nyilvános dokumentáció nem ad hozzáférést a hivatkozott repositorykhoz.

## E. Hibás cél észlelése

Ha a repository, branch vagy fájlútvonal nem egyezik:
1. állítsd le az írási műveletet;
2. ne próbáld automatikusan „kitalálni” a helyes célt;
3. jelezd a konkrét eltérést;
4. kérj megerősítést;
5. csak az ellenőrzés után folytasd.

## F. Hiba utáni eljárás

Sikertelen vagy részben sikeres művelet után ellenőrizd a GitHub aktuális állapotát. Ne ismételd meg vakon az írást. Rögzítsd, mely fájlok jöttek létre, melyek nem, és mely commitok készültek el.

## G. Biztonsági korlátok

A protokoll nem helyettesíti a GitHub hozzáférés-kezelését. A repository nyilvánossága, a token jogosultsága, az alkalmazás telepítési hatóköre és a branch protection külön biztonsági réteg. Ahol a GitHub-csomag vagy jogosultság nem biztosít védelmet, azt korlátozásként kell dokumentálni, nem szabad úgy tenni, mintha aktív lenne.
