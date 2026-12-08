#!/usr/bin/env node
/* Import sběrů ze sítě X do x.js (záložka „Síť X“).
   Vstup:  sber-x/*.json  – surová data ze sběru (Claude in Chrome → Google Drive, složka agrese-v-politice-socialni-site)
           sber-x/kurace.json – posouzení nálezů (značky {{ }}, vyřazené položky, přepisy terčů), seznam sběrů
   Výstup: x.js (window.SOC = {META, E, D})
   Sběry, které v kurace.json nejsou (např. X1 z 28. 10. 2026), se z dosavadního x.js převezmou beze změny.
   Použití: node nastroje/import-x.js        (z kořene repozitáře) */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), DIR = path.join(ROOT, 'sber-x'), OUT = path.join(ROOT, 'x.js');

global.window = {};
eval(fs.readFileSync(OUT, 'utf8'));
const OLD = window.SOC || { META: {}, E: {}, D: [] };
window.E = {}; window.NGO = { E: {} };
eval(fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'ngo.js'), 'utf8'));
const KNOWN = Object.assign({}, window.E, (window.NGO || {}).E);

const K = JSON.parse(fs.readFileSync(path.join(DIR, 'kurace.json'), 'utf8'));
const E = Object.assign({}, OLD.E, K.E || {});
const ent = k => E[k] || KNOWN[k] || null;
const ids = new Set(K.sbery.map(s => s.id));
const fmt = d => `${+d.slice(8, 10)}. ${+d.slice(5, 7)}. ${d.slice(0, 4)}`;
const TYP = { post: 'příspěvek', odpoved: 'odpověď', 'citace s komentarem': 'citace s komentářem' };
const errs = [];

const D = (OLD.D || []).filter(e => !ids.has(e.sb || 'X1'));
const runs = ((OLD.META || {}).sbery || []).filter(s => !ids.has(s.id));

for (const S of K.sbery) {
  const run = { id: S.id, d: S.d, od: S.od, do: S.do, nastroj: S.nastroj, pozn: S.pozn, profily: [], vynechano: [] };
  for (const f of S.soubory || []) {
    const J = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
    const mes = (J.pokryti || []).map(m => ({ m: m.mesic, n: m.proslo }));
    run.profily.push({ k: J.politik, ucet: J.ucet, prispevku: mes.reduce((s, m) => s + (m.n || 0), 0), kandidatu: (J.nalezy || []).length,
      od: J.od || S.od, do: J.do || J.sbirano || S.do, mesice: mes, pozn: J.pokryti_pozn || '', zpracovano: true, zdroj: J.drive || f });
    for (const n of J.nalezy || []) {
      const c = (K.nalezy || {})[n.url];
      if (!c) { errs.push(`chybí posouzení: ${n.url}`); continue; }
      if (c.vynech) { run.vynechano.push({ k: J.politik, url: n.url, d: n.datum, proc: c.vynech }); continue; }
      let q = n.text;
      for (const z of c.z || []) { if (!q.includes(z)) { errs.push(`úsek „${z}“ není v textu ${n.url}`); continue; } q = q.replace(z, `{{${z}}}`); }
      const tg = c.tg || n.terc;
      tg.forEach(t => { if (!ent(t)) errs.push(`neznámý terč „${t}“ (${n.url}) – doplň do kurace.json E`); });
      const ks = tg.map(t => (ent(t) || {}).k);
      const dir = tg.includes('Petr Pavel') ? 'pp' : ks.some(k => k === 'med' || k === 'nov') ? 'pm' : ks.includes('ngo') ? 'pn' : 'po';
      const lvl = c.lv || n.uroven, tr = c.tr || (lvl === 'g' ? 'g' : 'a');
      const ws = [];
      if (tr === 'g') ws.push('Šedá zóna: ' + (n.proc || '').replace(/\.$/, '') + '.');
      if (q.includes('(…)')) ws.push('Výňatek z příspěvku, vynechané části jsou označeny (…).');
      if (c.w) ws.push(c.w);
      const r = n.reaguje_na || {};
      const ctx = [n.kontext, r.autor ? `Reaguje na ${r.autor}: „${r.text}“${r.utok === 'ano' ? ' (výchozí příspěvek sám obsahoval útok)' : ''}` : ''].filter(Boolean).join(' · ');
      const e = { d: n.datum, l: fmt(n.datum), dir, tr, a: J.politik, tg, ch: 'X – ' + (TYP[n.typ] || n.typ), q, x: n.proc, s: [[`X – ${J.ucet} (${fmt(n.datum).slice(0, -5)})`, n.url]], sb: S.id };
      if (tr === 'a') e.lv = +lvl || 2;
      if (ctx) e.ctx = ctx;
      if (n.reakce) e.o = 'Dosah: ' + n.reakce + '.';
      if (ws.length) e.w = ws.join(' ');
      D.push(e);
    }
  }
  for (const p of S.dalsi || []) run.profily.push(Object.assign({ zpracovano: false }, p));
  runs.push(run);
}

D.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
D.forEach((e, i) => { e.n = 'S' + (i + 1); });
runs.sort((a, b) => a.d < b.d ? -1 : 1);
const META = { sit: 'X', popis: 'Případy zachycené přímo na profilech na síti X (příspěvky a odpovědi), ne z médií. Samostatná evidence, nesčítá se do hlavních přehledů.',
  sledovane: K.sledovane, ucty: K.ucty, sbery: runs };

if (errs.length) { console.error('CHYBY:\n' + errs.join('\n')); process.exit(1); }
const hdr = `/* Záložka „Síť X“ – GENEROVÁNO skriptem nastroje/import-x.js ze sber-x/*.json a sber-x/kurace.json; ručně neupravovat.
   META.sledovane = prioritně sledované profily; META.ucty = účty na X; META.sbery = jednotlivé sběry
   (id, d = datum sběru, od/do = sledované období, profily = [{k, prispevku, kandidatu, od, do, mesice:[{m,n}], zpracovano, pozn}],
   vynechano = nálezy, které posouzením neprošly). D = případy (schéma jako window.D, navíc sb = id sběru, ctx = kontext vlákna). */
`;
fs.writeFileSync(OUT, hdr + 'window.SOC={\n"META":' + JSON.stringify(META) + ',\n"E":' + JSON.stringify(E) + ',\n"D":[\n' + D.map(e => JSON.stringify(e)).join(',\n') + '\n]};\n');
const by = {}; D.forEach(e => { const k = e.sb + ' ' + e.a; by[k] = (by[k] || 0) + 1; });
console.log(`x.js: ${D.length} případů, ${runs.length} sběry`, by);
