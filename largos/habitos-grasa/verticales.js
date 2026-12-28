/* GENERADO por compilar.js desde largos/habitos-grasa/verticales.jsx — no editar a mano. */
/* ============================================================
   8 HABITOS — los 3 clips verticales (9:16) para promocionar el video

   Pedido del autor: "3 clips en formato vertical para promocionar". Reglas suyas que valen aca:
   si no mira a la camara no sale (la animacion tapa toda la pantalla), nada de silencio entre frases
   y transiciones con buen ritmo. Las escenas son de escenas-v.jsx (dibujadas para 1080 de ancho).

   Pedido del autor: nada de titular de entrada. Cada clip abre de golpe con la animacion ya andando y los
   subtitulos (la primera escena empieza antes del segundo 0).

   Los tramos son segundos del CORTE (t('frase', desde)); las escenas y los textos van en segundos
   del CLIP: u(t(...)).
   ============================================================ */
(function (global) {
  'use strict';

  var L = global.LARGOS,
    p = L.plan,
    V = global.HGV;
  var ID = 'habitos-grasa',
    t = L.buscador(ID);
  var CLIPS = (global.CLIPS || {})[ID] || {};
  var BASE = {
    id: ID,
    sello: true,
    flash: false,
    vozPareja: true,
    yTitular: 352,
    tamTitular: 0.88,
    cierre: {
      dur: 2.5,
      C: V.VCierre
    }
  };
  function clip(datos, arma) {
    var u = L.relojVertical(datos.tramos),
      uu = function (f, desde) {
        return u(t(f, desde));
      };
    uu.fin = function (f, desde) {
      return u(t.fin(f, desde));
    };
    uu.en = u;
    L.vertical(Object.assign({}, BASE, datos, arma(uu)));
  }
  function esc(ini, fin, C, props, o) {
    return Object.assign({
      ini: ini,
      fin: fin,
      C: C,
      props: props
    }, o);
  }

  /* 1 · La Odisea: el truco es planear antes de que llegue la tentacion */
  clip({
    n: 1,
    nombre: 'la-odisea',
    titulo: 'El truco de Odiseo',
    tramos: [[t('Te has visto la película') - 0.03, t.fin('Christopher Nolan') + 0.06], [t('hay un tramo') - 0.04, t.fin('te van a comer', 851) + 0.12], [t('Odiseo, antes de llegar') + 0.08, t.fin('no lo desamarraran', 866) + 0.1], [t('odiseo no esperó', 901) - 0.08, t.fin('alimento ultra procesado', 922) + 0.12], [t('No dependas constantemente') - 0.06, t.fin('conseguir el objetivo', 1093) + 0.03]],
    claves: {
      odisea: 'amarillo',
      odiseo: 'amarillo',
      sirenas: 'amarillo',
      trampa: 'rojo',
      comer: 'rojo',
      'mástil': 'amarillo',
      nada: 'rojo',
      anticipación: 'verde',
      'tentación': 'rojo',
      'tentado': 'rojo',
      ultraprocesado: 'rojo',
      'motivación': 'rojo',
      sistema: 'verde',
      objetivo: 'verde'
    },
    reemplazos: {
      'ultra procesado': 'ULTRAPROCESADO'
    }
  }, function (u) {
    var sir = u('unas sirenas'),
      tr = u('es una trampa'),
      dijo = u('le dijo a su tripulación', 857),
      nada = u('por nada del mundo, aunque'),
      pri = u('el primero planeó'),
      eso = u('y eso es justamente', 912);
    var ej = u('como por ejemplo', 921),
      sis = u('ten un sistema', 1091);
    return {
      propias: [esc(-0.6, u.fin('Christopher Nolan') - 0.3, V.VBarcoAbre, {
        cOdi: u('La Odisea') - 0.05,
        cBaja: u('Christopher Nolan') - 0.3,
        cBajaP: u('La Odisea') - 0.06
      }, {
        alto: [[0, 'llena'], [u('La Odisea') - 0.06, 960]]
      }), esc(u('en donde Odiseo') + 0.38, u.fin('te van a comer', 851) - 0.1, V.VSirenas, {
        cSir: sir - 0.05,
        cTent: u('sentir tentado') - 0.05,
        cTrampa: tr - 0.05,
        cComer: u('te van a comer', 851) + 0.15
      }, {
        alto: [[0, 960], [sir - 0.45, 'llena']]
      }), esc(dijo + 0.36, u.fin('no lo desamarraran', 866) - 0.1, V.VMastil, {
        cAmarra: u('lo amarraran') - 0.05,
        cNada: nada - 0.05,
        cGanas: u('todas las ganas') - 0.1,
        cNoD: u('no lo desamarraran')
      }, {
        alto: [[0, 960], [nada - 0.4, 'llena']]
      }), esc(pri + 0.1, eso - 0.15, V.VPlan, {
        cPlan: pri + 0.3,
        cCheck: u('con anticipación', 909) + 0.5
      }, {
        alto: 'llena'
      }), esc(ej - 0.05, u.fin('alimento ultra procesado', 922) - 0.05, V.VPapitas, {
        clip: CLIPS['papitas-v']
      }, {
        alto: 'llena'
      }), esc(sis + 0.3, u.fin('conseguir el objetivo', 1093) + 0.6, V.VSistema, {
        cs: sis + 0.7
      }, {
        alto: 960
      })],
      textos: [p.titular(u('no esperó a estar') - 0.05, u('para evitar la tentación', 905) - 0.05, 'No esperó', {
        marcadas: ['No']
      }), p.titular(u('lo que tú deberías') - 0.05, u('esas ganas de', 917) - 0.1, 'Hazlo tú', {
        marcadas: ['tú'],
        tam: 1.15
      }), p.titular(u('esas ganas de', 917) + 0.1, ej - 0.5, 'Cuando te\nsientas tentado', {
        marcadas: ['tentado:rojo']
      }), p.titular(u('No dependas constantemente'), u('Sé inteligente') - 0.1, 'No dependas de\ntu motivación', {
        marcadas: ['motivación:rojo']
      })]
    };
  });

  /* 2 · "Ya la cague... empiezo el lunes" */
  clip({
    n: 2,
    nombre: 'empiezo-el-lunes',
    titulo: 'Empiezo el lunes',
    tramos: [[t('¿Alguna vez has comido') - 0.02, t.fin('Nada es perfecto') + 0.04], [t('No es necesario empezar') - 0.08, t.fin('siguiente comida', 1165) + 0.06]],
    claves: {
      ultraprocesado: 'rojo',
      alcohol: 'rojo',
      cagué: 'rojo',
      lunes: 'amarillo',
      familiar: 'amarillo',
      común: 'amarillo',
      abandonar: 'rojo',
      mentalidad: 'amarillo',
      perfecto: 'amarillo',
      'comida': 'verde'
    }
  }, function (u) {
    var ej = u('como por ejemplo un'),
      pi = u('ya la cagué'),
      fam = u('te suena familiar'),
      pro = u('El problema es que', 1125.4),
      cab = u('esa mentalidad'),
      nes = u('No es necesario empezar'),
      sig = u('Puedes comenzar desde');
    return {
      propias: [esc(-0.25, fam - 0.3, V.VLunes, {
        cVistos: [0.2, 0.2 + ej * 0.33, 0.2 + ej * 0.66],
        cUltra: u('un alimento ultraprocesado', 1110.6) + 0.15,
        cAlc: u('tomar alcohol') + 0.15,
        cPiensa: pi - 0.1,
        cLunes: u('vuelvo a empezar el lunes') + 0.3
      }, {
        alto: [[0, 'llena'], [0.86, 960], [pi - 0.35, 'llena']]
      }), esc(pro - 0.05, cab - 0.5, V.VLunes, {
        desde: -0.25,
        cUltra: u('un alimento ultraprocesado', 1110.6),
        cAlc: u('tomar alcohol'),
        cPiensa: 0,
        cLunes: pi,
        cProb: pro + 0.6,
        cAban: u('para abandonar') + 0.1,
        cQuita: u('Tienes que quitarte')
      }, {
        alto: 'llena'
      }), esc(nes - 0.05, u.fin('siguiente comida', 1165) + 0.6, V.VSiguiente, {
        cLun: u('siguiente lunes', 1162) + 0.35,
        cSig: sig - 0.05
      }, {
        alto: [[0, 960], [u('siguiente comida', 1165) - 0.35, 'llena']]
      })],
      textos: [p.titular(fam + 0.15, u('esto es muchísimo') - 0.1, '¿Te suena\nfamiliar?', {
        marcadas: ['familiar?']
      }), p.titular(u('a mí también me ha pasado') - 0.05, pro - 0.5, 'A mí también', {
        marcadas: ['también']
      }), p.titular(cab + 0.1, u('Nada es perfecto') - 0.1, 'Todo o nada', {
        marcadas: ['Todo:rojo', 'o:rojo', 'nada:rojo']
      }), p.titular(u('Nada es perfecto') - 0.05, nes - 0.42, 'Nada es\nperfecto', {
        marcadas: ['Nada']
      })]
    };
  });

  /* 3 · Dormir poco = salir con el celular al 30 %. Los tramos van en otro orden que en el largo: primero la
     comparacion (abre con el celular), despues los efectos, el estudio y el consejo */
  clip({
    n: 3,
    nombre: 'bateria-al-30',
    titulo: 'Tu batería al 30 %',
    tramos: [[739.3, 747.367], [751.333, 755.467], [713.733, 739.233], [685.433, 705.9], [755.5, 761.233]],
    claves: {
      teléfono: 'amarillo',
      '30': 'rojo',
      agotar: 'rojo',
      insuficiente: 'rojo',
      negativos: 'rojo',
      decidir: 'amarillo',
      ansiedad: 'rojo',
      recuperación: 'amarillo',
      nada: 'rojo',
      '80': 'amarillo',
      '270': 'verde',
      prolongar: 'verde',
      rutina: 'amarillo',
      '7': 'verde',
      '9': 'verde'
    }
  }, function (u) {
    var dec = u('a la hora de decidir'),
      e22 = u('En 2022'),
      rut = u('rutina de sueño', 755);
    return {
      propias: [esc(-0.6, u('Y es que dormir', 713) - 0.12, V.VBateria, {
        cNoche: u('habiéndolo cargado') - 0.1,
        cCarg: u('cargado solamente') - 0.05,
        c30: u('30%', 742.6),
        cTu: u('En algún momento', 751),
        cMitad: u('a mitad del día', 754)
      }, {
        alto: 'llena'
      }), esc(dec - 0.05, e22 - 0.05, V.VPoco, {
        cs: [dec + 0.25, u('da más ansiedad') - 0.05, u('en nuestra recuperación') - 0.05, u('nada de ganas') - 0.05]
      }, {
        alto: 960
      }), esc(e22 - 0.05, u.fin('grupo de control', 704) - 0.05, V.VEstudioSueno, {
        c80: u('80 adultos'),
        cMenos: u('menos de 6', 693) - 0.05,
        cGrupo: u('Aquellos que consiguieron') + 0.3,
        c270: u('270', 701)
      }, {
        alto: 'llena',
        entra: 'sube'
      }), esc(rut + 0.1, u.en(761.233) + 0.6, V.VDuerme, {
        clip: CLIPS.durmiendo,
        cHoras: u('entre 7', 759) - 0.05
      }, {
        alto: [[0, 960], [u('entre 7', 759) + 0.8, 'llena']]
      })],
      textos: [p.titular(u('dormir insuficiente') - 0.05, u('no hace falta ni', 715) + 0.9, 'Dormir poco', {
        marcadas: ['poco:rojo']
      })]
    };
  });
})(window);
