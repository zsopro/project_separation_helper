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


## 2026-12-15 – 1.3 Generátor- és Kulcstartó modulhatárok

- A STL Generators branch új, élő HEAD-je: `f677f383371752f6117e37d70fe3ff2bde7cf184`; a 352 fájlos inventory és a modulnyilvántartás ehhez a forrásállapothoz frissült.
- Új modulazonosítók: `MOD-STLG-RELIEF-GENERATORS` és `MOD-STLG-KEYCHAIN`; a modulregiszter 15 területet tartalmaz.
- A Litofán/Dombormű modell- és Inspector-fájlok külön generátormodulokként lettek besorolva; a közös builder és UI segédek nem lettek másolatként kezelve.
- A Kulcstartó külön modulazonosítót kapott; a betűkatalógus, OpenType geometria, közös előzmény, asset adapter és Export Manager kapcsolatai rögzítve.
- A statikus importgráf 90 közvetlen kapcsolatot, az újrafelhasználási nyilvántartás 12 bizonyított kapcsolatot tartalmaz.
- 208 fájl kapott dokumentált vagy importtal igazolt modul-hozzárendelést; 144 fájl továbbra is felülvizsgálatra vár.
- A fájltérkép kiegészült a generátormodulok és a Kulcstartó felelősségi határaival.



## 2026-12-26 – Modellbontó és összeállító modul regisztrálása

- A `zsopro/stl_generators` aktív `feature/multicolor-3mf` ágán létrejött a `model-splitting-studio/` dokumentációs könyvtár.
- Létrejött a termék-/architektúraspecifikáció, az F0–F12 fejlesztési szakaszterv és a fájl-/kapcsolattérkép.
- A fő projektleírás, a 3D nyomtatási állapotdokumentum, a további fejlesztési terv, a README és a gyökér fájltérkép hivatkozik az új modulra.
- A központi modulregiszterben új azonosító: `MOD-STLG-MODEL-SPLITTING`, státusz: `specified_not_started`.
- A menühely: Háló és nyomtatás-előkészítés → Modellbontó és összeállító; új főmenü nem készül.
- A specifikáció rögzíti a geometriai, színalapú és kombinált bontást, az intelligens ecsetet, a többféle kötést, a gép-/anyagfüggő csap- és furatkompenzációt, a kalibrációt, az Exploded View-t, a minőségellenőrzést és a slicer-/nyomtatási elfogadást.
- A forráskód-implementáció nem kezdődött el; a státusz szándékosan tervezési/specifikációs.
- A tervezett forrásfájlok nem kerültek tévesen implementáltként vagy verifiedként a központi fájlregiszterbe.


## 2026-12-26 – Modellbontó F0 feltárás és architekturális döntés

- A zsopro/stl_generators feature/multicolor-3mf ágán rögzítve az ADR-0001: külön geometriai és színalapú munkamód, közös Model Splitting Core.
- A felhasználó a feladat célja alapján választ munkamódot; nincs külön előzetes bontástípus-beállítás.
- A közös eszköztár mindkét módban elérhető: intelligens ecset, régiónövesztés, manuális kijelölés/vágás, alkatrészkezelés, illesztések, kalibráció, Exploded View, validáció és export.
- Statikus forrásaudit igazolta a Generic Asset v1, importadapterek, ThreeViewport, IMR/QAE, Manufacturing Workflow, generikus STL/3MF export és Assembly Contract v2 meglétét.
- Rögzített kockázatok: import adapter attribútumvesztése (vertex color/UV/normál), Assembly forrás-egység és Generic Asset mm eltérése, QAE baseline lefedettségi korlátai, viewer picking/brush API további auditja.
- A modulregiszter státusza f0_discovery_in_progress; a tényleges algoritmus-implementáció nem kezdődött el.
- F0 lezárásához még futtatott tesztek, videóalapú követelményellenőrzés, jogtiszta fixture-ek és a nyitott adapter-/egységszerződések validálása szükséges.


## 2026-12-26 – Modellbontó F0 folytatás

- Két külön menü-munkamód elhelyezve a stl_generators data/toolDirectory.json Háló kategóriájában; a meglévő item ID-k kompatibilitási okból megmaradtak.
- Generic Asset import adapter: normál, UV, csúcsszín, anyagindex, textúra- és assembly forrás-metaadatok megőrzése.
- Forrásegység normalizálás mm-re; ismeretlen egység explicit figyelmeztetéssel.
- Three.js adapter: vertex attribútumok, többanyagú group-hozzárendelések, normálok helyes világtranszformációja.
- Új regressziós tesztek hozzáadva; a célzott mesh-import adapter tesztfájl GitHub Actions futása sikeres.
- F0 nem zárható le: a teljes 3D/npm tesztfolyamat és a MAIS validáció hibát jelez; viewer picking/brush, első osztályú assembly adapter, fixture round-trip és videó-alapú követelményjegyzék még hiányzik.


## 2026-12-26 – Modellbontó F0 adapterrefaktor és kijelölési szerződés

- A generikus import/Three.js adapterek külön js/genericAssetAdapters.js modulba kerültek; nincs statikus függőségük a generátor Studio Core-tól vagy annak Three.js buildláncától.
- A js/studioAssetAdapters.js a generátor-specifikus adaptert tartja meg, és kompatibilitási re-exportot ad. Az importWorkspace közvetlenül a független generikus adaptert használja.
- PBR baseColor tömbök egységes #RRGGBB színmezővé normalizálódnak, opacity/metallic/roughness metaadatok megtartásával.
- A ThreeViewport forrásaudit nem talált raycaster/face-picking/brush API-t; a komponensszintű MAIS Selection nem helyettesíti a face-szintű régiókijelölést.
- Elkészült a közös picking, intelligens ecset és régiónövesztés F3 szerződése.
- A korábbi CI-hiba gyökéroka: a generikus adaptertesztek szükségtelenül behúzták a studioCore -> solidGeometryBuilder -> three függőséget. A függőségi határ szétválasztva; az új teljes CI-futások eredménye még várat magára.


## 2026-12-26 – Modellbontó F0–F12 algoritmusmag és munkafelület

- Implementált determinisztikus Model Splitting Core: topológia/komponensek, határélek, normálalapú régiók, material ID és vertex-color szegmentáció, region growing, kézi kijelölési műveletek, submesh extraction, vágásisík-jelöltek és tényleges triangle clipping.
- Közös ModelSplittingController geometry/color/combined/manual módokkal, Undo/Redo-val, ecsettel, split plan-nel és assembly manifest validálással.
- ThreeViewport face-picking és nem destruktív kijelölési overlay.
- Új közös munkafelület; a két Háló-kategóriás menübejegyzés külön mode queryvel ugyanazt a felületet nyitja.
- Alkatrészek külön STL/3MF exportja bekötve; nyitott vagy nem-manifold alkatrészek exportja blokkolva.
- Illesztésméret-tervezés, külön male/female clearance számítás, lineáris kalibráció, exploded transzform és topológiai előellenőrzés bekötve.
- Dedikált core CI és böngészős elfogadási tesztek hozzáadva. A CI első futása két tesztet hibásnak talált (intersect elágazás, anyaghatár a geometriai ecsettesztben); mindkettő javítva, új futás ellenőrzés alatt.
- A síkvágás jelenleg nyitott felületet ad; cap triangulation hiányában az eredmény nem exportálható gyártásra. A lokális falvastagság, UV-textúra szegmentáció, kötésgeometria, ütközésvizsgálat, tartós gép-/anyagprofil és valós nyomtatási elfogadás továbbra is nyitott.


## 2026-12-26 – Modellbontó validációs frissítés

- A külön modellbontó browser acceptance workflow elindult és zöld eredményt adott a 7a85da0 commiton: a két külön munkamód, modellimport, régiójavaslat és kijelölhető alkatrész UI-folyamat böngészőben lefutott.
- A core CI korábbi teljes futása 21/21 tesztet sikeresen teljesített; ezt követően további vertex-color seam, ecsetsugár és nagyobb hálós tesztek kerültek be, ezek legfrissebb CI-ellenőrzése még folyamatban/queue állapotú.
- A teljes M14 böngészős suite egy korábbi futásában a modellbontótól független M13 Loft állomásprofil-érték teszt bukott el; ezt a modellbontó saját zöld browser acceptance eredményétől elkülönítve kell kezelni.


## 2026-12-26 – Modellbontó első algoritmikus és böngészős tesztkapu

- A legfrissebb dedikált algoritmusmag-CI sikeres: **26 teszt / 26 sikeres / 0 hiba** (commit: c06a34d508104201e7d85d26eb9ea4e7a0f817b9).
- A legfrissebb dedikált böngészős elfogadási workflow sikeres (commit: d4e0f3e8f9f98336e1896c2f6a88b67aed4ba213): import, külön geometriai/színalapú mód, régiójavaslat és kijelölés böngészőben ellenőrizve.
- A csap és furat külön méretkorrekciós mezőt kapott, és a korrekciók regressziós tesztje is a zöld core tesztfutás része.
- A teljes F0–F12 kiadási kapu továbbra is nyitott a hiányzó térfogati zárás, falvastagság, kötésgeometria és külső gyártási tesztek miatt.
