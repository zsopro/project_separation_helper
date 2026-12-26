# project_separation_helper

A központi projekt- és repository-elkülönítési nyilvántartás.

## Cél

A különálló fejlesztési projektek, repository-k, branchek és modulok összekeveredésének megelőzése. A repository a szabályozás, az azonosítók, a fájlinventory és a projektek közötti kapcsolatok központja; nem tárolja az STL Generators alkalmazáskódját.

## Munkaterület

- Repository: `zsopro/project_separation_helper`
- Kijelölt branch: `All_project`
- Láthatóság: public; minden tartalom nyilvánosként kezelendő.
- A központi szabályzat nem helyettesíti a GitHub jogosultsági és branch-védelmi beállításait.

## Dokumentumok és nyilvántartások

| Útvonal | Rendeltetés |
|---|---|
| `REPOSITORY_KEZELESI_SZABALYZAT.md` | Kötelező repository- és branch-kezelési szabályok |
| `BIZTONSAGI_PROTOKOLL.md` | Művelet előtti ellenőrzés és adatbiztonság |
| `PROJEKTJEGYZEK.md` | Ember által olvasható projektregiszter |
| `MODOSITASI_NAPLO.md` | Központi változásnapló |
| `config/project_registry.json` | Stabil projektidentitások és repository-k |
| `config/repository_rules.json` | Géppel olvasható műveleti szabályok |
| `config/module_registry.json` | Modulazonosítók és dokumentált státuszok |
| `config/file_registry_stl_generators.json` | STL Generators fájlinventory |
| `config/dependency_registry.json` | Függőségi kapcsolatok felmérési állapota |
| `config/reuse_registry.json` | Újrafelhasználási kapcsolatok felmérési állapota |
| `config/registry_schema.json` | Fájlrekord JSON Schema |
| `docs/IDENTITY_AND_TRACEABILITY_STANDARD.md` | Azonosító- és migrációs szabvány |
| `docs/REGISTRY_MIGRATION_STATUS.md` | Leltár és migrációs munkafázisok |
| `tools/validate-registry.mjs` | Függőségmentes strukturális ellenőrző |

## Azonosítási modell

- `project_id`: meglévő belső projektkulcs; visszamenőleges kompatibilitás miatt megmarad.
- `identity_id`: stabil, emberileg olvasható projektazonosító (`PRJ-*`).
- `module_id`: modulazonosító (`MOD-*`).
- `file_id`: leltári fájlazonosító (`FILE-*`).

A repositoryban való jelenlegi elhelyezkedés nem azonos a fájl eredetével. Az ismeretlen eredet, modul-hozzárendelés és reuse állapot nem található ki.

## Ellenőrzés

Node.js 18 vagy újabb környezetben:

```bash
node tools/validate-registry.mjs
```

A validátor strukturális és konzisztencia-ellenőrzéseket végez, nem helyettesíti a teljes JSON Schema-validátort, az importgráf-auditot vagy a runtime teszteket.

## Végleges telepítési irány

A GitHub a fejlesztési időszak repository-forrása. A végleges weboldal és minden runtime kód a saját tárhelyen fut; az éles alkalmazásnak nem kell GitHub API-kapcsolat. A migrációkor a két projekt külön modulhatárokkal és közös belső azonosítókkal integrálható, a repositoryk összeolvasztása nélkül is.


## Modulnyilvántartás

A központi `config/module_registry.json` jelenleg 16 modulazonosítót tartalmaz. A dokumentált fő területek: M05–M09, Laser Vector Editor, Laser Image Wizard, Parametric 3D Studio, Portrait Relief Studio, Quality Assessment Engine, Mesh Repair, Shared Platform Services és Mesh Import Workspace.

A `config/file_registry_stl_generators.json` 352 fájlt tart nyilván; ebből 208 kapott bizonyítékkal alátámasztott modul-hozzárendelést. A fennmaradó fájlok besorolása nyitott.

A függőségi és újrafelhasználási nyilvántartás jelenleg részleges: 90 statikus importkapcsolat és 12 közvetlenül igazolt reuse kapcsolat szerepel benne. Ezek nem teljes runtime gráfot jelentenek.


Kiemelt további modulok: `MOD-STLG-RELIEF-GENERATORS` (Litofán/Dombormű) és `MOD-STLG-KEYCHAIN` (Kulcstartó).



A 2026-12-26-i F0-feltárás során a MOD-STLG-MODEL-SPLITTING modul státusza f0_discovery_in_progress értékre változott. A statikus forrásaudit rögzítette a meglévő Generic Asset, import/export, viewer, QAE, manufacturing és assembly kapcsolódásokat, valamint a nyitott integrációs kockázatokat. A bontó funkciók implementációja még nem kezdődött el. Részletes leírása a `zsopro/stl_generators` repository `feature/multicolor-3mf` ágán a `model-splitting-studio/` könyvtárban található. A modul még nem implementált; fájlbesorolás csak források létrejötte és ellenőrzése után történik.
