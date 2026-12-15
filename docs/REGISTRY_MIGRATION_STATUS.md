# Registry bevezetési és migrációs állapot

Dátum: 2026-12-15

## Elvégzett alapozás

- [x] A kijelölt branchek élő ellenőrzése.
- [x] Az STL Generators recursive Git tree lekérése, csonkolás nélkül.
- [x] 350 blob/fájl leltározása; 26 könyvtárbejegyzés nem került fájlrekordként a listába.
- [x] Minden fájlhoz egyedi `FILE-STLG-######` azonosító létrehozása.
- [x] Repository-, branch-, commit-, útvonal- és blob SHA-adatok megőrzése.
- [x] Projektidentitás és repository-projektazonosító szétválasztása.
- [x] Modulregiszter létrehozása dokumentált modulokhoz.
- [x] Függőségi és újrafelhasználási registry alap létrehozása, nem felmért státusszal.
- [x] Strukturális validátor és JSON Schema létrehozása.

## Még nem elvégzett vizsgálatok

- [ ] A 351 fájl szemantikai besorolása a fő és alprojekt fájltérképek alapján.
- [ ] Import-/export- és hívási gráf gépi felmérése.
- [ ] Runtime belépési pontok és ténylegesen betöltött modulok ellenőrzése.
- [ ] Git-történet és eredeti projekt-hozzárendelések felülvizsgálata.
- [ ] Duplikált vagy újrafelhasznált algoritmusok azonosítása.
- [ ] M06–M09 és a lézeres modulok név-/határütközéseinek rendezése.
- [ ] Saját tárhelyes célstruktúra és belső integrációs szerződés véglegesítése.

## Fontos értelmezés

A gépi inventory nem teljes architekturális audit. A `module_id` és `origin_project_id` mezők szándékosan üresek; a megfelelő státusz `needs_review`. A függőségi és reuse registry üres listája nem jelenti azt, hogy nincs ilyen kapcsolat: a `scan_status` értéke `not_yet_scanned`.

## Következő munkasorrend

1. Fájltérképek szerinti szemantikai csoportosítás, bizonyítéklinkekkel.
2. Importgráf és belépési pontok ellenőrzése.
3. Modul-hozzárendelések validálása tesztekkel és dokumentációval.
4. Kód-újrafelhasználási és függőségi kapcsolatok feltárása.
5. A migrációs célstruktúra elkészítése; csak ezután történhet tényleges repository-összevonás vagy telepítés.


## 2026-12-15 – Szemantikai leltár és részleges kapcsolati gráf

- [x] A friss STL Generators branch teljes, nem csonkolt tree-je alapján 352 fájl inventoryja.
- [x] Egyedi fájlazonosítók és 352 egyedi útvonal; az új import workspace teszt `FILE-STLG-000352` azonosítót kapott.
- [x] 146 fájl modul-hozzárendelése dokumentált fájltérkép vagy ellenőrzött forrásimport alapján.
- [x] 55 közvetlen statikus importkapcsolat rögzítve.
- [x] 7 bizonyított újrafelhasználási kapcsolat rögzítve.
- [x] Külön Shared Platform Services és Mesh Import Workspace modulazonosító bevezetve.
- [x] A QAE jelenlegi állapota dokumentációs-only-ként rögzítve; implementációs forrás még nincs.

### Nyitott feladatok

- [ ] A fennmaradó 206 fájl besorolása.
- [ ] HTML belépési pontok, script betöltési sorrendek, dinamikus importok, CDN/WASM, CSS és asset függőségek feltérképezése.
- [ ] Teljes runtime gráf és ténylegesen betöltött modulok ellenőrzése.
- [ ] Eredeti projekt-hozzárendelések git-történet alapján történő bizonyítása.
- [ ] A 2D Vector Engine és a Parametric 3D Studio közötti tervezett M08 integráció határainak véglegesítése.
- [ ] A közös szolgáltatások licenc-, verzió- és migrációs kompatibilitásának vizsgálata.

A 55 kapcsolat részleges, forráskódban ellenőrzött statikus importgráf. Nem tekinthető teljes függőségi vagy runtime auditnak.


## 2026-12-15 – Generátormodulok és Kulcstartó besorolása

- [x] Litofán/Dombormű generátormodulok azonosítása a `generatorRegistry.js` és a külön modell/Inspector importok alapján.
- [x] Kulcstartó önálló modulazonosítója és betű-/asset-/export szolgáltatáskapcsolatainak rögzítése.
- [x] 352 fájl teljes inventoryjának szinkronizálása a `f677f383371752f6117e37d70fe3ff2bde7cf184` commitra.
- [x] 208 fájl bizonyítékokon alapuló modul-hozzárendelése; 144 fájl felülvizsgálatra maradt.
- [x] 90 statikus importkapcsolat és 12 újrafelhasználási kapcsolat rögzítése.

### Következő auditfeladatok

- [ ] A fennmaradó 144 fájl besorolása a fájltérkép és az HTML belépési pontok alapján.
- [ ] A fő Litofán/Dombormű oldal inline scriptjeinek, generator registry és Inspector betöltési sorrendjének vizsgálata.
- [ ] A Kulcstartó teljes HTML belépési és font/CDN betöltési útvonalának ellenőrzése.
- [ ] Közös platform szolgáltatások tényleges fogyasztóinak teljes feltérképezése.
- [ ] Runtime és külső függőségi gráf (Three.js, OpenType.js, Manifold, polygon-clipping) külön leltára.
