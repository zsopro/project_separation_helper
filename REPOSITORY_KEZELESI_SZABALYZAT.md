# Repository-kezelési szabályzat

Verzió: 1.0  
Hatály: minden, a projektjegyzékben regisztrált fejlesztési projekt.

## 1. Alapfogalmak

- **Projekt:** önálló célokkal, fejlesztési tervvel és dokumentációval rendelkező munkaegység.
- **Repository:** a projekt forrásainak és verziótörténetének elsődleges Git-tárolója.
- **Aktív projekt:** az a projekt, amelynek feladatán éppen dolgozunk.
- **Engedélyezett branch:** az adott művelethez a projektregiszterben vagy az aktuális, kifejezett felhasználói utasításban rögzített branch.
- **Központi repository:** `zsopro/project_separation_helper`, központi szabályzatokkal és nyilvántartással.

## 2. Kötelező projektazonosítás

Minden GitHub-olvasás vagy -írás előtt azonosítani kell:

1. a projekt egyedi azonosítóját;
2. a repository teljes nevét (`owner/repository`);
3. a célbranchet;
4. a művelet típusát (olvasás, létrehozás, módosítás, törlés, merge);
5. a pontos fájlútvonalat vagy érintett erőforrást.

Ha bármelyik adat hiányzik, ellentmondásos vagy nem ellenőrizhető, írási művelet nem végezhető. Ilyenkor pontosítást kell kérni.

## 3. Repository-határok

- Egy projekt feladata csak a hozzá rendelt repositoryban végezhető.
- Másik projekt repositoryjába nem szabad kényelmi okból, automatikusan vagy hallgatólagosan átmásolni fájlokat.
- Közös könyvtár, modul vagy kód átvétele előtt ellenőrizni kell a forrás licencét, függőségeit és a célprojekt kompatibilitását.
- Projektek összevonása, szétválasztása vagy repository-váltása csak kifejezett döntés és nyilvántartás-frissítés után történhet.
- Az azonos vagy hasonló fájlnevek nem bizonyítják, hogy két fájl ugyanahhoz a projekthez tartozik.

## 4. Branch-szabályok

- Minden írásnál explicit módon meg kell adni az engedélyezett célbranchet.
- Nem szabad automatikusan a repository alapértelmezett branchére írni.
- A `main` és más stabil ágak védelmét külön GitHub ruleset/branch protection beállításokkal kell biztosítani, ha a csomag és a jogosultságok ezt lehetővé teszik.
- A központi repository kijelölt munkabranche: `All_project`.
- Branch létrehozása, átnevezése, törlése vagy merge csak külön jóváhagyással végezhető.
- A branch neve önmagában nem jogosultság: a tényleges hozzáférést a GitHub szabályai határozzák meg.

## 5. Módosítási munkafolyamat

1. Projekt és repository ellenőrzése.
2. Branch és aktuális állapot ellenőrzése.
3. Célfájl meglétének és tartalmának ellenőrzése.
4. A módosítás hatókörének meghatározása.
5. Csak a szükséges fájlok módosítása.
6. Diff vagy módosítási eredmény áttekintése.
7. Releváns tesztek futtatása, ha elérhetők.
8. Commit készítése egyértelmű, projektet és célt leíró üzenettel.
9. Eredmény, commit és esetleges tesztkorlátok jelentése.
10. A központi nyilvántartás frissítése, ha repository-, branch-, státusz- vagy architektúra-adat változott.

## 6. Törlés és nagy hatású műveletek

Fájlok tömeges törlése, repository archiválása/törlése, branch törlése, force push, history rewrite, merge stabil ágba vagy repositoryk közötti áthelyezés előtt külön, egyértelmű felhasználói jóváhagyás szükséges. A jóváhagyás nélküli műveletet meg kell állítani.

## 7. Dokumentáció

Minden projekt saját dokumentációs igazságforrással rendelkezik. A központi projektjegyzék csak az azonosításhoz és navigációhoz szükséges adatokat tartalmazza; nem másolja át a projektek teljes műszaki dokumentációját.

## 8. Szabályütközés

Elsőbbségi sorrend:
1. GitHub tényleges jogosultsági és biztonsági korlátozásai;
2. a felhasználó legfrissebb, kifejezett utasítása;
3. ez a központi szabályzat;
4. az adott projekt dokumentációja és korábbi munkaszokásai.

Ha a szabályok között ellentmondás van, ne találgass: állítsd meg az írást és kérj pontosítást.

## 9. A szabályzat határai

Ez a dokumentum működési előírás, nem technikai sandbox. Nem garantálja önmagában, hogy egy eszköz vagy integráció ne férjen hozzá más repositoryhoz. A tényleges elszigetelést a hozzáférési jogosultságok, branch-védelem és ellenőrzött eszközhasználat biztosítja.
