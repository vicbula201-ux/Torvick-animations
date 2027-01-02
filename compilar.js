/* ============================================================
   compilar.js — regenera primitivas.js y app.js desde los .jsx

   Solo hace falta correrlo si editaste algun .jsx:

       node compilar.js                  (todos)
       node compilar.js dominadas.jsx    (solo ese)

   Existe por una sola razon: los .jsx cargados con type="text/babel"
   se piden por XHR, y el navegador bloquea esa peticion cuando la
   pagina se abrio con doble clic (file://). Los .js generados se
   cargan como scripts normales y funcionan en los dos casos.
   Los .jsx siguen siendo la fuente: no edites los .js a mano.
   ============================================================ */
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_BABEL = 'https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.4/babel.min.js';
// orden de carga: motor -> primitivas -> cuerpo -> piezas extra -> marca -> reel -> videos
// (los videos largos: motor -> primitivas -> marca -> largo -> largo-iconos -> largo-plantillas -> largos/<id>/)
const FUENTES = [
  'primitivas.jsx', 'app.jsx',
  'cine-tor.jsx', 'cine3d.jsx', 'cine-luz.jsx', 'cine-mundo.jsx', 'cine-hud.jsx', 'marathon-sables.jsx', 'cine-tomas.jsx', 'cine-agarre.jsx', 'cine-lugares.jsx', 'cine-deportes.jsx', 'cine-maquinas.jsx', 'cine-montana.jsx', 'cine-nieve.jsx', 'cine-gym.jsx', 'cine-sitios.jsx', 'cine-malecon.jsx', 'cine-quilla.jsx', 'cine-mando.jsx', 'cine-cosas.jsx', 'cine-aire.jsx', 'cine-agua.jsx', 'cine-ola.jsx', 'cine-arena.jsx', 'cine-via.jsx', 'cine-octagono.jsx', 'cine-templo.jsx', 'cine-selva.jsx', 'cine-estadio.jsx', 'cine-apalaches.jsx', 'cine-andes.jsx', 'cine-estilo.jsx',
  'red-bull-400.jsx', 'ultraman.jsx', 'formula-1.jsx', 'alto-de-letras.jsx', 'everest.jsx', 'review-huevo-3d.jsx', 'delicioso-3d.jsx', 'primer-l-sit-3d.jsx', 'cinturon-3d.jsx', 'que-es-peor-3d.jsx', 'malecon-3d.jsx', 'navy-seals-3d.jsx', 'siete-errores-3d.jsx', 'paracaidismo-3d.jsx', 'skysurf-3d.jsx', 'buceo-3d.jsx', 'nazare-3d.jsx', 'sandboard-3d.jsx', 'badwater-3d.jsx', 'ticlio-3d.jsx', 'ufc-3d.jsx', 'shaolin-3d.jsx', 'lanceros-3d.jsx', 'goggins-3d.jsx', 'decatlon-3d.jsx', 'barkley-3d.jsx', 'letras-libano-3d.jsx',
  'cuerpo.jsx', 'perfil.jsx', 'frente.jsx', 'equipo.jsx', 'tor.jsx', 'novia.jsx',
  'nutricion.jsx', 'muebles.jsx', 'marca.jsx', 'reel.jsx', 'plantillas.jsx', 'vivo.jsx', 'identidad.jsx', 'tor-hoja.jsx',
  'face-pull.jsx', 'sentadilla-sumo.jsx', 'elevacion-piernas.jsx', 'press-banca.jsx', 'dominadas.jsx',
  'silla-extensora.jsx', 'fondos.jsx', 'flexiones.jsx', 'remo-t.jsx', 'encogimientos.jsx',
  'proteinas.jsx', 'curl-barra.jsx', 'fondos-banco.jsx', 'pantorrilla.jsx', 'jalon.jsx',
  'hierro.jsx', 'grasas.jsx', 'carbohidratos.jsx', 'minerales.jsx', 'objetivos.jsx',
  'curl-mancuernas.jsx', 'peptidos.jsx', 'triceps-polea.jsx', 'bulgara.jsx', 'abduccion.jsx', 'plancha.jsx',
  'cristiano.jsx', 'hip-thrust.jsx', 'remo-bajo.jsx', 'elevacion-lateral.jsx', 'triceps-frances.jsx',
  'kane.jsx', 'sentadilla-maquina.jsx', 'marihuana.jsx', 'prensa-piernas.jsx', 'lebron.jsx',
  'abdominal.jsx',
  'biceps-top3.jsx', 'creatina.jsx', 'porno.jsx', 'novato-avanzado.jsx', 'calistenia-gym.jsx', 'gluteos.jsx',
  'cerveza.jsx', 'ex.jsx', 'gta6.jsx', 'vape.jsx', 'chatarra.jsx',
  'press-militar.jsx', 'peso-muerto.jsx', 'zancada.jsx', 'abdominal-polea.jsx', 'flexion-pecho.jsx',
  'top3.jsx', 'espalda-top3.jsx', 'pecho-top3.jsx', 'triceps-top3.jsx', 'abdominales-top3.jsx',
  'gluteos-top3.jsx', 'isquios-top3.jsx', 'cuadriceps-top3.jsx',
  'remo-serrucho.jsx', 'tor3d.jsx', 'escena3d.jsx', 'plano.jsx', 'remo-mancuernas-3d.jsx',
  'press-militar-3d.jsx', 'flexiones-3d.jsx', 'zancada-3d.jsx', 'abdominal-polea-3d.jsx',
  'pecho-top3-3d.jsx', 'triceps-top3-3d.jsx', 'abdominales-top3-3d.jsx',
  'gluteos-top3-3d.jsx', 'isquios-top3-3d.jsx', 'cuadriceps-top3-3d.jsx',
  'cerveza-3d.jsx', 'ex-3d.jsx', 'vape-3d.jsx', 'chatarra-3d.jsx', 'novato-avanzado-3d.jsx', 'tabla-nutricional-3d.jsx',
  'plancha-3d.jsx', 'abduccion-3d.jsx', 'curl-mancuernas-3d.jsx', 'peso-muerto-3d.jsx',
  'peptidos-3d.jsx', 'creatina-3d.jsx', 'calistenia-gym-3d.jsx', 'remo-serrucho-3d.jsx', 'fondos-3d.jsx', 'triceps-polea-3d.jsx', 'hierro-3d.jsx', 'grasas-3d.jsx', 'carbohidratos-3d.jsx', 'pesado-liviano.jsx', 'fallo.jsx', 'cardio-musculo.jsx', 'maquinas-libre.jsx', 'parciales.jsx', 'tor-passa.jsx', 'maraton-sin-parar.jsx', 'contar-calorias.jsx', 'liviano-sin-parar.jsx', 'primera-dominada.jsx', 'primer-muscle-up.jsx', 'primer-l-sit.jsx', 'que-es-peor.jsx', 'crush-gym.jsx', 'isla.jsx', 'ironman.jsx', 'veganos.jsx', 'zombis.jsx', 'zombis-1.jsx', 'zombis-2.jsx', 'zombis-3.jsx', 'plantilla.jsx', 'frecuencia.jsx', 'rodilla-doc.jsx', 'beso.jsx', 'que-prefieres.jsx', 'erecciones.jsx', 'espalda-polea.jsx', 'iceberg-gym.jsx', 'delicioso.jsx', 'tecnica-ejercicios.jsx', 'review-huevo.jsx', 'cobra-sofa.jsx', 'siete-tipos.jsx', 'siete-tipos-pulido.jsx', 'ranking-satira.jsx', 'voy-pa-adentro.jsx', 'cinturon.jsx', 'relojes.jsx', 'garmin.jsx', 'apple-garmin.jsx', 'hyrox.jsx',
  'largo.jsx', 'largo-iconos.jsx', 'largo-plantillas.jsx', 'largo-kit.jsx', 'largo-vertical.jsx'
];

// videos largos: cada largos/<id>/*.jsx se compila solo, sin anotarlo aca
function fuentesLargos() {
  if (!fs.existsSync('largos')) return [];
  const out = [];
  for (const d of fs.readdirSync('largos')) {
    const dir = path.join('largos', d);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir)) if (f.endsWith('.jsx')) out.push(path.join(dir, f));
  }
  return out.sort();
}

async function traerBabel() {
  const cache = path.join(os.tmpdir(), 'babel-standalone-7.26.4.js');
  if (!fs.existsSync(cache)) {
    process.stdout.write('bajando Babel standalone… ');
    const r = await fetch(URL_BABEL);
    if (!r.ok) throw new Error('no se pudo bajar Babel: HTTP ' + r.status);
    fs.writeFileSync(cache, Buffer.from(await r.arrayBuffer()));
    console.log('listo');
  }
  return require(cache);
}

(async () => {
  const Babel = await traerBabel();
  const pedidos = process.argv.slice(2);
  const lista = pedidos.length ? pedidos : FUENTES.filter((f) => fs.existsSync(f)).concat(fuentesLargos());
  for (const fuente of lista) {
    const destino = fuente.replace(/\.jsx$/, '.js');
    const src = fs.readFileSync(fuente, 'utf8');
    const { code } = Babel.transform(src, { presets: ['react'], filename: fuente });
    fs.writeFileSync(destino,
      '/* GENERADO por compilar.js desde ' + fuente + ' — no editar a mano. */\n' + code + '\n');
    console.log(fuente + ' -> ' + destino + '  (' + code.length + ' chars)');
  }
})().catch((e) => { console.error('falló:', e.message); process.exit(1); });
