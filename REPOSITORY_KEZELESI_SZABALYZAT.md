# Repository-kezelési szabályzat

Verzió: 1.1  
Hatály: minden, a projektjegyzékben regisztrált fejlesztési projekt.

## 1. Kötelező projektazonosítás

Minden GitHub-olvasás vagy -írás előtt azonosítani kell a projektet, a repository teljes nevét, a célbranchet, a művelet típusát és a pontos fájlútvonalat. Ha bármelyik adat hiányzik, ellentmondásos vagy nem ellenőrizhető, írás nem végezhető.

## 2. Repository- és branch-határok

- Egy projekt fejlesztése csak a projektregiszterben kijelölt repositoryban és branch-en végezhető.
- Minden írás explicit branch célzással történik; default branchre automatikus írás tilos.
- Másik projekt repositoryjába kódot másolni csak dokumentált eredet-, licenc-, függőség- és kompatibilitásvizsgálat után, külön jóváhagyással lehet.
- A jelenlegi kijelölt fejlesztési célok: `stl_generators` → `feature/multicolor-3mf`; `project_separation_helper` → `All_project`.
- A branch nevét és HEAD commitját minden munkamenetben élőben ellenőrizni kell.

## 3. Módosítási munkafolyamat

1. Projektazonosító, repository és branch ellenőrzése.
2. HEAD és célfájl aktuális állapotának ellenőrzése.
3. A fájltérkép és az érintett modulhatárok vizsgálata.
4. Csak a szükséges fájlok módosítása.
5. JSON/forráskód-validáció és releváns tesztek futtatása.
6. Commit a kijelölt branchre, elvárt HEAD SHA-val védett ref-frissítéssel, ahol támogatott.
7. Az eredmény, commit és tesztkorlátok jelentése.

## 4. Azonosítók és eredet

- `project_id` meglévő kulcs; nem írható át pusztán az új identitásrendszer miatt.
- `identity_id` stabil projektazonosító (`PRJ-*`).
- `module_id` modulazonosító (`MOD-*`).
- `file_id` fájlinventory-azonosító (`FILE-*`).
- A repository elhelyezkedése nem bizonyítja az eredeti projektet.
- Bizonyíték nélkül az eredet és modul-hozzárendelés `needs_review`, a reuse `not_assessed`.

## 5. Központi registry szerepe

A központi repository szabályzatot, projekt-/modul-/fájlazonosítókat, inventoryt és kapcsolatokat tárol. Nem másolja át a fejlesztési repositoryk teljes alkalmazáskódját, és nem helyettesíti a GitHub jogosultsági beállításait.

## 6. Végleges tárhelyes telepítés

A végleges termék nem függhet a GitHubtól runtime közben.

- Az összes alkalmazáskód, statikus asset, szerveroldali kód, konfiguráció és szükséges adat a felhasználó saját tárhelyére kerül.
- A GitHub a migrációig fejlesztési forrásként használható, de az éles weboldal nem hívhat GitHub API-t a működéséhez.
- A két repository tartalma külön komponenshatárokkal, stabil projekt-/modul-/fájlazonosítókkal integrálható.
- Nem kötelező Git merge, submodule vagy subtree; a végső könyvtár- és csomagstruktúrát a migrációs terv határozza meg.
- A migráció elfogadási kapuja: GitHub-kapcsolat nélkül sikeres build, telepítés, regresszió, felhasználói munkafolyamat és visszaállítási próba.

## 7. Nagy hatású műveletek

Törlés, branch törlés, force push, history rewrite, merge stabil ágba, repository áthelyezés vagy tömeges fájlmódosítás külön jóváhagyást igényel.

## 8. Biztonság

A központi repository nyilvános; minden tartalmát nyilvánosként kell kezelni. Tilos titkot, tokent, jelszót, privát kulcsot, session cookie-t vagy bizalmas felhasználói adatot commitolni. A szabályzat nem technikai sandbox; tényleges védelmet GitHub jogosultságok és ellenőrzött munkafolyamat ad.
