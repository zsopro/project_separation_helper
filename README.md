# project_separation_helper

A központi projekt- és repository-elkülönítési nyilvántartás.

## Cél

A különálló fejlesztési projektek, GitHub-repository-k, branchek, dokumentációk és módosítások összekeveredésének megelőzése. Ez a repository közös irányítási és szabályozási központ; nem helyettesíti a GitHub jogosultsági és branch-védelmi beállításait.

## Munkaterület

- **Repository:** `zsopro/project_separation_helper`
- **Kezelt branch:** `All_project`
- **Láthatóság:** public (a tulajdonos költségkorlátja miatt)
- **Alapelv:** a központi szabályzat nyilvános, titkokat és bizalmas adatokat nem tartalmaz.

## Dokumentumok

| Fájl | Rendeltetés |
|---|---|
| `REPOSITORY_KEZELESI_SZABALYZAT.md` | Kötelező projekt- és repository-kezelési szabályok |
| `PROJEKTJEGYZEK.md` | Ember által olvasható projektregiszter |
| `BIZTONSAGI_PROTOKOLL.md` | Módosítás előtti ellenőrzés és adatbiztonság |
| `MODOSITASI_NAPLO.md` | A központi szabályzat változásainak naplója |
| `config/project_registry.json` | Géppel feldolgozható projektregiszter |
| `config/repository_rules.json` | Géppel feldolgozható ellenőrzési szabályok |

## Alapszabályok

1. Minden projektnek egyértelmű, név szerinti repository-hozzárendelése van.
2. Minden írási művelet előtt ellenőrizni kell a repositoryt, a branchet és a célfájlt.
3. Másik projekt repositoryjába tilos a folyamatban lévő projekt feladatából automatikusan írni.
4. A projektek közötti fájl- vagy kódátvitel külön, dokumentált döntést és céloldali ellenőrzést igényel.
5. A központi nyilvántartás nem tárol hitelesítő adatot, tokent vagy titkot.
6. A bizonytalan repository- vagy branch-azonosítás esetén az írási műveletet meg kell állítani.

## Fontos korlát

A szabályzat és a JSON-fájlok önmagukban nem kényszerítik ki a GitHubon a hozzáférési korlátozásokat. A tényleges védelmet GitHub-jogosultságokkal, branch protection/ruleset beállításokkal, ellenőrzött automatizálással és körültekintő munkafolyamattal kell kiegészíteni.

## Módosítás

A központi szabályzat módosításakor frissítsd a kapcsolódó JSON-konfigurációt és a módosítási naplót is. A változtatásokat kis, áttekinthető commitokban rögzítsd.
