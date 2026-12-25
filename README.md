# Agrese v politice

Interaktivní evidence doložených nadávek, urážek a výhrůžek v české politice za posledních pět let.

**➡️ Web projektu: https://www.kopeckykamil.cz/agresepolitiku/**

**☕ Podpořte projekt: https://buymeacoffee.com/kopeckyk**

## O projektu

Projekt sleduje, jak se v české politice a kolem ní mluví. Zaznamenává útoky:

- politiků na novináře a média, na jiné politiky a na prezidenta a první dámu,
- novinářů, komentátorů a veřejných osobností na politiky,
- jednotlivců a anonymů na politiky a novináře, včetně útoků na političky.

Samostatně, mimo hlavní statistiky, eviduje také útoky mezi politiky a neziskovými organizacemi,
urážky skupin obyvatel, útoky na Evropskou unii a zahraniční hlavy států a další urážky od politiků
(například na adresu občanů, umělců, soudců nebo institucí).

Na webu najdete přehled případů, mapu útoků, žebříčky, profily osob a seznam posledních aktualizací.

## Jak evidence vzniká

- Každý případ má odkaz na zdroj, zpravidla i doslovnou citaci, kontext a případnou dohru či obhajobu autora.
- Zařazují se vulgarity, osobní urážky a dehonestace, výhrůžky, výzvy k násilí a fyzické útoky.
- Hraniční výroky (posměch, sarkastické nálepky) jsou označené jako **šedá zóna**.
- Slušně formulovaná kritika, i když je ostrá, se nezařazuje.
- Sledují se výroky koalice, opozice i novinářů.

Evidence vychází z veřejně dostupných zdrojů a není úplným soupisem všech výroků. Data se průběžně aktualizují.

## Podpora

Pokud vám projekt připadá užitečný, můžete ho podpořit na
**[buymeacoffee.com/kopeckyk](https://buymeacoffee.com/kopeckyk)**. Děkuji!

## Soubory

- `index.html` – stránka (styl, rozhraní, metodologie)
- `data.js` – hlavní evidence: osoby, případy, seznam aktualizací a verze dat (`window.VER`)
- `ngo.js` – neziskovky
- `skup.js` – urážky skupin obyvatel
- `jine.js` – další urážky od politiků
- `eu.js`, `hlavy.js` – útoky na Evropskou unii a na zahraniční hlavy států
- `x.js` – data ze sítě X (generuje `nastroje/import-x.js` ze složky `sber-x/`; postup v `sber-x/POSTUP.md`)
- `images/` – fotky osob, loga médií a náhled pro sociální sítě
- `VERZE.txt` – číslo verze a přehled změn

Stránka je statická a nepotřebuje sestavení, stačí otevřít `index.html`. Po každé změně ve větvi `main`
se web automaticky nahraje přes GitHub Actions.

## Autor

Kamil Kopecký – [kopeckykamil.cz](https://www.kopeckykamil.cz/)
