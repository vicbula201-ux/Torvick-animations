/* GENERADO por compilar.js desde largos/habitos-grasa/verticales.jsx — no editar a mano. */
/* ============================================================
   8 HABITOS — los 3 clips verticales (9:16) para promocionar el video

   Pedido del autor: "3 clips en formato vertical para promocionar". Reglas suyas que valen aca:
   si no mira a la camara no sale (la animacion tapa toda la pantalla), nada de silencio entre frases
   y transiciones con buen ritmo. Las escenas son de escenas-v.jsx (dibujadas para 1080 de ancho).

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
      gancho: {
        c: -0.62,
        cSub: 0.05,
        txt: 'El truco\nde Odiseo',
        marcadas: ['Odiseo'],
        sub: 'para no caer en la tentación',
        hasta: u.fin('Christopher Nolan') - 0.25
      },
      propias: [esc(u('en donde Odiseo') + 0.38, u.fin('te van a comer', 851) - 0.1, V.VSirenas, {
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
      gancho: {
        c: -0.62,
        cSub: 0.05,
        txt: '«Empiezo\nel lunes»',
        marcadas: ['lunes»'],
        hasta: ej - 0.2,
        sub: 'así es como abandonas'
      },
      propias: [esc(ej + 0.36, fam - 0.3, V.VLunes, {
        cUltra: u('un alimento ultraprocesado', 1110.6) + 0.15,
        cAlc: u('tomar alcohol') + 0.15,
        cPiensa: pi - 0.1,
        cLunes: u('vuelvo a empezar el lunes') + 0.3
      }, {
        alto: [[0, 960], [pi - 0.35, 'llena']]
      }), esc(pro - 0.05, cab - 0.5, V.VLunes, {
        desde: ej + 0.36,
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

  /* 3 · Mi cambio fisico, seis meses */
  clip({
    n: 3,
    nombre: 'mi-cambio-6-meses',
    titulo: 'Mi cambio físico: 6 meses',
    tramos: [[t('una cosa es conocer') - 0.04, t.fin('durante seis meses') + 0.06],
    // dos pausas largas recortadas mientras la animacion llena la pantalla (el corte no se ve)
    [t('te voy a ir compartiendo') - 0.08, t.fin('en mi columna') - 0.233], [t('saben que es un proceso') - 0.066, t.fin('durante el medio') - 0.486], [t('sin rodeos') - 0.286, t.fin('Instagram y de TikTok') + 0.15]],
    claves: {
      conocer: 'amarillo',
      aplicarla: 'verde',
      cambio: 'amarillo',
      seis: 'amarillo',
      meses: 'amarillo',
      espalda: 'rojo',
      cirugía: 'rojo',
      columna: 'rojo',
      adaptar: 'amarillo',
      medio: 'amarillo',
      rodeos: 'amarillo',
      transparencia: 'amarillo',
      instagram: 'amarillo',
      tiktok: 'amarillo'
    }
  }, function (u) {
    var ot = u('y otra cosa muy'),
      porq = u('es por eso que he decidido'),
      doc = u('documentar mi propio'),
      voy = u('te voy a ir compartiendo'),
      qui = u('Y quienes conocen'),
      nos = u('yo no quiero simplemente'),
      sin = u('sin rodeos'),
      asi = u('Así que si quieres'),
      rec = u('te recomiendo seguirme');
    return {
      gancho: {
        c: -0.62,
        cSub: 0.05,
        txt: '6 meses de\ncambio físico',
        marcadas: ['6', 'meses'],
        sub: 'te lo voy a mostrar todo',
        hasta: ot - 0.55
      },
      propias: [esc(ot - 0.02, porq - 0.05, V.VAplicar, {
        cDif: u('muy diferente', 1280) - 0.05,
        cAp: u('aplicarla') - 0.1
      }, {
        alto: 'llena'
      }), esc(doc - 0.05, voy + 0.05, V.VCambio, {
        clip: CLIPS['cambio-v'],
        desde: 7.2,
        cTit: u('mi propio cambio') - 0.05,
        cMes: u('durante seis meses') - 0.05
      }, {
        alto: 'llena'
      }), esc(u('cómo me voy sintiendo') + 0.36, qui - 0.05, V.VLista, {
        cs: [u('cómo me voy sintiendo') + 0.4, u('qué es lo que voy comiendo') - 0.05, u('mis entrenamientos') - 0.05, u('cómo voy evolucionando') - 0.05]
      }, {
        alto: 1040
      }), esc(u('situación de la espalda') - 0.05, nos - 0.1, V.VEspalda, {
        a: CLIPS['espalda-1'],
        b: CLIPS['espalda-2'],
        cCir: u('mi cirugía') - 0.05,
        cAda: u('tendré que adaptar') - 0.05
      }, {
        alto: 'llena'
      }), esc(u('mostrarte el antes') + 0.05, sin - 0.1, V.VMedio, {
        cAnt: u('el antes', 1317),
        cDes: u('y el después') - 0.05,
        cMedio: u('todo lo que ocurre') - 0.05
      }, {
        alto: 'llena'
      }), esc(rec + 0.36, u.fin('Instagram y de TikTok') + 0.6, V.VSigueme, {
        cIg: u('Instagram') - 0.05,
        cTt: u('TikTok') - 0.05
      }, {
        alto: 960
      })],
      textos: [p.titular(sin + 0.25, asi - 0.1, 'Transparencia\ntotal', {
        marcadas: ['total']
      }), p.titular(asi + 0.35, rec - 0.15, 'Acompáñame', {
        marcadas: ['Acompáñame']
      })]
    };
  });
})(window);
