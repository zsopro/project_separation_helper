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

- [ ] A 350 fájl szemantikai besorolása a fő és alprojekt fájltérképek alapján.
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
