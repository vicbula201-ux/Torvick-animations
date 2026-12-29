/* Busca piezas de G y C definidas en mas de un modulo cine-*.jsx (la ultima que carga pisa a la otra y rompe videos viejos).
   node herramientas/nombres.js   ->  nada = todo bien */
const fs = require('fs'), donde = {};
fs.readdirSync('.').filter((f) => /^cine.*\.jsx$/.test(f)).forEach((f) => {
  const s = fs.readFileSync(f, 'utf8'), pone = (n) => { (donde[n] = donde[n] || new Set()).add(f); };
  for (const m of s.matchAll(/\b([GC])\.(\w+) = (?!=)/g)) pone(m[1] + '.' + m[2]);
  for (const m of s.matchAll(/Object\.assign\(([GC]), \{([^{}]*)\}/g)) for (const k of m[2].matchAll(/(\w+):/g)) pone(m[1] + '.' + k[1]);
});
let mal = 0;
Object.keys(donde).sort().forEach((n) => { if (donde[n].size > 1) { mal = 1; console.log(n, [...donde[n]].join(' ')); } });
process.exit(mal);
