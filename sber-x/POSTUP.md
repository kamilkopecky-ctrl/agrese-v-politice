# Záložka „Síť X“ – jak se data dostávají na web

1. **Sběr (Claude in Chrome, prohlížeč uživatele).** Podle zadání v Google Drive
   (`agrese-v-politice-socialni-site/00-zadani-sit-X`) se projdou profily na X a do téže složky se uloží
   jeden dokument na profil a období, např. `rajchl-x-2026-10-29_2026-12-15` (obsah = JSON).
   Sledované profily: Jindřich Rajchl, Petr Macinka, Filip Turek, Společnost pro obranu svobody projevu.
2. **Převzetí (Claude Code).** Nové dokumenty ve složce (porovnej s `sber-x/*.json` a polem `drive`)
   se přečtou přes konektor Google Drive a uloží jako `sber-x/<název>.json` (doplň `"drive": "<odkaz>"`).
3. **Posouzení.** Do `sber-x/kurace.json`:
   - do `sbery` přidej nový sběr (`id` = další „X“ + číslo, `d` = datum sběru, `od`/`do` = celé období,
     `nastroj`, `soubory` = seznam převzatých souborů),
   - do `nalezy` ke každé URL buď `{"z": ["urážlivý úsek", …]}` (úseky musí být doslova v textu;
     z nich vzniknou značky {{ }}), nebo `{"vynech": "důvod"}` – slušná kritika, nejasný terč, duplicita;
     případně přepis `tg`, `tr`, `lv`, `w`,
   - nové terče do `E`.
   Platí stejná pravidla jako v hlavní evidenci (viz metodologie).
4. **Import.** `node nastroje/import-x.js` – vygeneruje `x.js`, přečísluje případy a zkontroluje, že každý nález
   je posouzen, úseky existují a terče jsou v registru. Pak publikovat artifact (s `x.js` mezi soubory) a commit.

Časový rámec se eviduje vždy: u sběru (`od`–`do`), u každého profilu a po měsících (`pokryti` → `mesice`).
Sběry, které se překrývají, se v počtu prošlých příspěvků nesčítají dvakrát.
