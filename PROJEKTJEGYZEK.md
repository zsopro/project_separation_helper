# Központi projektjegyzék

Utolsó élő ellenőrzés: 2026-12-26

| Projektazonosító | Stabil identitás | Projekt | Repository | Kijelölt branch | Ellenőrzött állapot |
|---|---|---|---|---|---|
| `project_separation_helper` | `PRJ-GOV` | Központi projekt- és repository-felügyelet | `zsopro/project_separation_helper` | `All_project` | HEAD: `9f0577eea9e28744a6102d6a2c3a21e155da7177` |
| `stl_generators` | `PRJ-STLG` | STL Generators | `zsopro/stl_generators` | `feature/multicolor-3mf` | HEAD: `f677f383371752f6117e37d70fe3ff2bde7cf184`; 351 fájl inventory |
| `litofan_es_dombor` | `PRJ-LITO` | Litofán és dombormű | `zsopro/litofan_es_dombor` | Még ellenőrizendő | Kapcsolata az STL Generators projekttel külön felülvizsgálandó |

## Azonosítási szabályok

- A régi `project_id` kulcsokat nem nevezzük át; az új stabil azonosító külön `identity_id` mező.
- A repository-projektazonosító azt rögzíti, hol található most a fájl; az eredeti projekt ettől eltérhet.
- A branch státuszát minden írás előtt élőben újra ellenőrizni kell.
- A hasonló fájlnevek nem bizonyítanak közös eredetet vagy újrafelhasználást.
- A központi repository nem tartalmazza a kezelt projektek alkalmazáskódját.



## 2026-12-26 – STL Generators új modul

A `PRJ-STLG` projekten belül specifikációs státusszal rögzítve a `MOD-STLG-MODEL-SPLITTING` – Modellbontó és összeállító stúdió. Fejlesztési repository: `zsopro/stl_generators`, branch: `feature/multicolor-3mf`. A részletes specifikáció, F0–F12 fejlesztési szakaszok és tervezett fájlkapcsolatok a `model-splitting-studio/` könyvtárban találhatók. Két külön munkamód (geometriai modellbontás és színalapú modellbontás / AMS-No AMS), közös bontómotorral és eszköztárral. F0 statikus forrásaudit folyamatban; implementáció még nincs. A pontos navigációs besorolást a data/toolDirectory.json alapján az F0 zárásakor kell rögzíteni.
