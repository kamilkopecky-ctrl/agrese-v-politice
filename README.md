# Agrese v politice

Evidence doložených nadávek, urážek a výhrůžek v české politice od roku 2021: politici vůči novinářům
i sobě navzájem, útoky na prezidenta, novináři vůči politikům a výhrůžky anonymů. Každý případ se zdrojem,
mapa útoků a rejstřík osob.

Veřejná adresa: https://www.kopeckykamil.cz/agresepolitiku/

## Soubory

- `index.html` – stránka (styl, rozhraní, metodologie)
- `data.js` – entity a případy; verze dat je v `window.VER`
- `ngo.js` – data záložky Neziskovky
- `skup.js`, `jine.js`, `eu.js`, `hlavy.js` – další samostatné kategorie
- `x.js` – data záložky Síť X (generuje `nastroje/import-x.js` ze `sber-x/`; postup v `sber-x/POSTUP.md`)
- `images/` – lokální fotky osob, loga médií a náhled pro sociální sítě (`og-image.jpg`)
- `VERZE.txt` – číslo uložené verze a odkud pochází

Stránka je statická, stačí nahrát obsah repozitáře na web. Zdrojem je artefakt na claude.ai,
tento repozitář drží jeho zálohu a historii verzí.
