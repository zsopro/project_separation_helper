# Azonosító- és visszakövethetőségi szabvány

Verzió: 1.0  
Dátum: 2026-12-15  
Hatály: a központi nyilvántartásban szereplő projektek és repositoryk.

## 1. Cél

A külön repositorykban fejlesztett projektek későbbi, saját tárhelyre történő migrációját úgy készíti elő, hogy a források elkülöníthetők, mégis összekapcsolhatók maradjanak. Ez a szabvány nem ír elő Git merge-et, submodule-t vagy runtime GitHub API-kapcsolatot.

## 2. Azonosítótípusok

- `PRJ-*`: stabil projektidentitás. Példák: `PRJ-GOV`, `PRJ-STLG`, `PRJ-LITO`.
- `MOD-*`: projektmodul vagy önálló felelősségi terület.
- `FILE-*`: egy nyilvántartott fájl stabil leltári azonosítója.
- A GitHub repository, branch, path és blob SHA technikai helyazonosítók, nem helyettesítik a stabil projektazonosítót.

A meglévő `project_id` mezőket nem írjuk át az új azonosító kedvéért. Az új, emberileg olvasható azonosító külön `identity_id` mezőben szerepel.

## 3. Fájlrekord mezői

- `repository_project_id`: melyik projekt repositoryjában található jelenleg a fájl.
- `identity_project_id`: melyik stabil projektidentitás leltárában szerepel.
- `origin_project_id`: eredeti projekt, kizárólag bizonyíték alapján.
- `module_id`: szemantikailag igazolt modul-hozzárendelés.
- `reuse_status`: újrafelhasználási kapcsolat felmért állapota.
- `git_blob_sha`, `last_seen_commit`: az inventory forrásának visszaellenőrizhető Git-állapota.

A repository tree alapján létrehozott rekord nem állítja, hogy a fájl runtime aktív, melyik projekthez készült eredetileg, vagy mely modul használja.

## 4. Bizonyossági állapotok

- `needs_review`: a besoroláshoz nincs elegendő bizonyíték.
- `not_assessed`: az adott dimenziót még nem vizsgáltuk.
- `verified`: dokumentációval, import-/hívási gráffal, teszttel vagy git-történettel igazolt.
- `unknown`: a vizsgálat után sem állapítható meg.
- `not_applicable`: a mező az adott fájlra nem értelmezhető.

Tilos a fájlnevek vagy mappanevek hasonlóságából eredetet, modul-hozzárendelést vagy újrafelhasználást kitalálni.

## 5. Külön repositoryk együttműködése

Fejlesztéskor a projektek külön repositoryban és a kijelölt branchükön maradnak. A központi repository csak a szabványokat, azonosítókat, leltárakat és kapcsolatokat tartalmazza; nem másolja át az alkalmazáskódot.

A végső migrációkor a kód és a nyilvántartás külön komponensként kerül a saját tárhelyre. Az integrációs határ lehet belső modul/API, közös adatbázis-séma vagy csomagolt konfiguráció; ezt a telepítési architektúra határozza meg. A végleges weboldalnak nem kell GitHub API-t hívnia.

## 6. Migrációs követelmények

1. A stabil projekt-, modul- és fájlazonosítók megőrzése.
2. Repository- és branch-metaadatok migrációs forrásként való megőrzése.
3. Az eredeti fájlútvonal és blob SHA rögzítése a migrációs pillanatban.
4. Függőségek és újrafelhasználások külön felmérése.
5. A két projekt forrásainak külön mappákba vagy külön csomagokba szervezése.
6. Importútvonalak, build-konfigurációk, licencek és runtime assetek ellenőrzése.
7. Teljes regressziós és telepítési teszt a GitHub-kapcsolat eltávolítása után.
8. Visszaállítható migrációs csomag és biztonsági mentés.

## 7. Jelenlegi leltár állapota

Az STL Generators repository 350 fájljáról gépi inventory készült a `feature/multicolor-3mf` branch `bed65aca8964feebe67014b53c9483a90bd5632f` commitján. Ez csak a fájlok létezését, útvonalát és Git blob SHA-ját rögzíti. A szemantikai besorolás külön munkafázis.
