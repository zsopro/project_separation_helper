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
