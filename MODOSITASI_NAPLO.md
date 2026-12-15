# Központi módosítási napló

## 2026-12-15 – 1.1 azonosító- és fájlinventory rendszer

- Élőben ellenőrizve a `zsopro/project_separation_helper` `All_project` branchét: `9f0577eea9e28744a6102d6a2c3a21e155da7177`.
- Élőben ellenőrizve a `zsopro/stl_generators` `feature/multicolor-3mf` branchét: `cf498165a60e5af64be1d6cb33878a1313726ac6`.
- A projektregiszter megőrizte a korábbi `project_id` kulcsokat, és külön `identity_id` mezőt kapott.
- Létrejött a `PRJ-*`, `MOD-*`, `FILE-*` azonosítási szabvány.
- A STL Generators branch teljes, nem csonkolt Git tree alapján 351 fájl került gépi inventoryba; a fájlrekordok blob SHA-t és commitot rögzítenek.
- A fájlok eredete és modul-hozzárendelése szándékosan `needs_review`; a fájlnév vagy repository tree nem tekinthető bizonyítéknak.
- Létrejött a modulregiszter, a függőségi és újrafelhasználási registry alapja, JSON Schema és Node.js strukturális validátor.
- A központi szabályzat rögzíti a végleges telepítési irányt: minden runtime kód a saját tárhelyen fut, a GitHub nem éles API- vagy runtime-függőség.
- A migrációs architektúra dokumentum és a fájltérkép bekerült az STL Generators branchre; az inventory 351 fájlra frissült.
- A tényleges szemantikai fájlosztályozás, importgráf- és reuse-audit a következő munkafázis; nem tekinthető elvégzettnek.

## 2026-12-14 – 1.0 alaprendszer

- Létrejött a központi projekt- és repository-elkülönítési szabályzat.
- Rögzítve a központi repository és az `All_project` munk branch.
- Dokumentálva a nyilvános repositoryhoz igazított adatkezelés.
- Bevezetve a művelet előtti repository-, branch- és fájlútvonal-ellenőrzés.


## 2026-12-15 – 1.2 szemantikai besorolás és kapcsolatfeltárás

- A STL Generators branch friss, élő HEAD-je: `ef0da63f03cc1e7b4fc18752c119b81ea8f0b3f1`; a 352 fájlos inventory ehhez a commitállapothoz lett szinkronizálva.
- A felhasználó által közben hozzáadott `tests/import-workspace-ui.test.js` bekerült a fájltérképbe és egyedi `FILE-STLG-000352` azonosítót kapott.
- 146 fájl modul-hozzárendelése történt meg explicit fájltérkép vagy ellenőrzött import alapján; 206 fájl besorolása nyitott maradt.
- 55 közvetlen statikus importkapcsolat került a függőségi nyilvántartásba; ez részleges gráf, nem teljes runtime-dependency audit.
- 7 bizonyított újrafelhasználási kapcsolat került a reuse registrybe.
- A QAE státusza dokumentációs-only; a mappában jelenleg három dokumentációs fájl van, implementációs forrás nincs.
- A M06/M07 CI futások az előző ellenőrzött forráscommiton zöldek; M06 valós fotós és böngészős elfogadás, M07 teljes böngészős és SVG round-trip elfogadás továbbra is nyitott.
- A registry validátora kiterjesztve ellenőrzi az egyedi azonosítókat, a modulazonosítók létezését, a besorolási bizonyítékot és a függőségi/újrafelhasználási hivatkozások érvényességét.
