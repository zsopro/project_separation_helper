# Központi projektjegyzék

Utolsó élő ellenőrzés: 2026-12-15

| Projektazonosító | Stabil identitás | Projekt | Repository | Kijelölt branch | Ellenőrzött állapot |
|---|---|---|---|---|---|
| `project_separation_helper` | `PRJ-GOV` | Központi projekt- és repository-felügyelet | `zsopro/project_separation_helper` | `All_project` | HEAD: `9f0577eea9e28744a6102d6a2c3a21e155da7177` |
| `stl_generators` | `PRJ-STLG` | STL Generators | `zsopro/stl_generators` | `feature/multicolor-3mf` | HEAD: `bed65aca8964feebe67014b53c9483a90bd5632f`; 350 fájl inventory |
| `litofan_es_dombor` | `PRJ-LITO` | Litofán és dombormű | `zsopro/litofan_es_dombor` | Még ellenőrizendő | Kapcsolata az STL Generators projekttel külön felülvizsgálandó |

## Azonosítási szabályok

- A régi `project_id` kulcsokat nem nevezzük át; az új stabil azonosító külön `identity_id` mező.
- A repository-projektazonosító azt rögzíti, hol található most a fájl; az eredeti projekt ettől eltérhet.
- A branch státuszát minden írás előtt élőben újra ellenőrizni kell.
- A hasonló fájlnevek nem bizonyítanak közös eredetet vagy újrafelhasználást.
- A központi repository nem tartalmazza a kezelt projektek alkalmazáskódját.
