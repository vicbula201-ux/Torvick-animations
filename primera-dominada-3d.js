/* GENERADO por compilar.js desde primera-dominada-3d.jsx — no editar a mano. */
/* ============================================================
   TU PRIMERA DOMINADA (diciembre de 2026) — id: primera-dominada-3d
   El comienzo de primera-dominada.jsx en el estilo cine, con sus mismos textos y tiempos: el gancho, colgarse y el
   remo invertido. Hecho para el telefono de la tienda (tienda/video/primera-dominada). Poses de cine-barra.jsx.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    lerp = C.lerp,
    suave = C.suave,
    curva = C.curva,
    G = C.G,
    k = C.kit('primera-dominada-3d', {}),
    plano = k.plano,
    habla = k.habla,
    HB = 2.42;
  var MB = Object.assign({}, k.TOR, {
    manoL: 'agarra',
    manoR: 'agarra'
  });
  var SER = function (t) {
      return {
        boca: 'seria',
        cejas: 0.5,
        parpado: C.parpado(t, 0.4)
      };
    },
    ESF = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.9,
        parpado: 0.25 + 0.2 * Math.sin(t * 9)
      };
    },
    NO = function () {
      return {
        boca: 'dientes',
        cejas: -0.5,
        alza: 0.7,
        parpado: 0.5
      };
    };
  function alta(ob) {
    G.barraFija(ob, 'bf', [0, 0, 0], 0, HB);
  }
  function sud(n) {
    return function (e, u, t, F) {
      C.sudor(e, u, F[0], n || 6);
    };
  }
  function repe(f) {
    f -= Math.floor(f);
    return f < 0.45 ? suave(0, 0.42, f) : 1 - suave(0.52, 0.98, f);
  }
  function remo(hb, v) {
    return function (u) {
      return C.remoInv(u, {
        hb: hb,
        k: repe(u * v)
      });
    };
  }
  function baja(hb) {
    return function (ob) {
      G.barraFija(ob, 'bb', [0, 0, 0], 0, hb, {
        ancho: 1.7
      });
    };
  }
  plano(0, 1.87, 'no sube', 'playa', {
    modelo: MB,
    pose: function (u) {
      return C.barra(u, {
        p: [0, HB, 0],
        k: curva([[0, 0.02], [0.75, 0.42], [1.25, 0.38], [1.9, 0.02]], u),
        tiembla: 2.2,
        patea: suave(0.1, 0.5, u) * (1 - suave(1.3, 1.8, u))
      });
    },
    cara: NO,
    sudor: 1,
    sombraR: 3,
    obj: alta,
    polvo: sud(10),
    cam: [[1.4, 1.75, 3.2], [0, 1.80, 0], [0.9, 1.90, 2.9], [0, 1.86, 0], 52]
  });
  habla(1.87, 2.81, 'mira', 'azotea', {
    gesto: 'mano',
    cam: [[0.30, 1.42, 1.95], [0, 1.36, 0], [0.22, 1.44, 1.7], [0, 1.38, 0], 44]
  });
  plano(2.81, 5.10, 'cuelgate', 'gym', {
    modelo: MB,
    sala: {
      sinRack: true
    },
    pose: function (u) {
      return C.barra(u, {
        p: [0, HB, 0],
        k: 0,
        hombro: 30
      });
    },
    cara: SER,
    sombraR: 3,
    obj: alta,
    cam: [[-2.0, 1.45, 3.1], [0, 1.70, 0], [-1.3, 1.60, 3.2], [0, 1.74, 0], 50]
  });
  plano(5.10, 7.91, 'baja los hombros', 'azotea', {
    modelo: MB,
    pose: function (u) {
      return C.barra(u, {
        p: [0, HB, 0],
        k: 0,
        hombro: lerp(32, 2, suave(0.35, 1.15, u))
      });
    },
    cara: SER,
    sombraR: 3,
    obj: function (ob, u, t, F) {
      alta(ob);
      var g = suave(0.3, 0.55, u),
        y = 0.04 * Math.sin(u * 8);
      if (g > 0.02) ['L', 'R'].forEach(function (n, i) {
        var s = i ? -1 : 1,
          b = F[0]['brazo' + n].o,
          l = 0.17 * g;
        G.flecha(ob, 'fl' + n, C.Me([b[0] + s * 0.26, b[1] + 0.10 + y, b[2]], [l, 0, 0], [0, 0, l], [0, -l, 0]), 0x14905F);
      });
    },
    cam: [[0.0, 1.85, 2.75], [0, 1.92, 0], [0.0, 1.90, 2.35], [0, 1.94, 0], 48]
  });
  plano(7.91, 9.95, 'remo invertido', 'deposito', {
    modelo: MB,
    pose: remo(1.0, 0.95),
    cara: ESF,
    sudor: 0.4,
    sombraR: 2.8,
    obj: baja(1.0),
    polvo: sud(),
    cam: [[2.35, 1.15, 2.55], [0, 0.66, 0.36], [2.05, 1.25, 2.55], [0, 0.68, 0.32], 50]
  });
  plano(9.95, 11.40, 'barra baja', 'gym', {
    modelo: MB,
    sala: {
      sinRack: true
    },
    pose: remo(1.0, 0.95),
    desde: 0.1,
    cara: ESF,
    sudor: 0.5,
    sombraR: 2.8,
    obj: baja(1.0),
    polvo: sud(),
    cam: [[-1.5, 1.50, 2.8], [0, 0.72, 0.25], [-1.9, 1.40, 2.6], [0, 0.72, 0.25], 48]
  });
  plano(11.40, 12.95, 'mas parado', 'playa', {
    modelo: MB,
    pose: remo(1.32, 0.95),
    cara: SER,
    sombraR: 2.8,
    obj: baja(1.32),
    cam: [[2.45, 1.30, 2.50], [0, 0.86, 0.20], [2.25, 1.32, 2.60], [0, 0.86, 0.20], 50]
  });
  plano(12.95, 14.65, 'mas acostado', 'playa', {
    modelo: MB,
    pose: remo(0.80, 0.80),
    cara: ESF,
    sudor: 1,
    sombraR: 2.8,
    obj: baja(0.80),
    polvo: sud(10),
    cam: [[2.45, 0.95, 2.40], [0, 0.52, 0.36], [2.20, 1.00, 2.40], [0, 0.52, 0.34], 50]
  });
  k.Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Tu primera dominada (cine 3D, el comienzo)',
    etapasDe: 3,
    etapaPre: '',
    paso: 'paso',
    accion: 3.8,
    escenas: [{
      nombre: 'gancho',
      dur: 2.81,
      vo: '¿Quieres hacer tu primera dominada? Mira este video.'
    }, {
      nombre: 'colgado',
      dur: 5.10,
      vo: 'Paso 1. Cuélgate de la barra y baja los hombros, sin doblar los brazos.'
    }, {
      nombre: 'remo invertido',
      dur: 6.74,
      vo: 'Paso 2. Remo invertido en una barra baja. Mientras más acostado, más difícil se hace.'
    }],
    rotulos: [[0.05, 2.7, 'TU PRIMERA *DOMINADA*', 1.05], [2.95, 5.0, '1. *CUÉLGATE*', 1.3], [5.25, 7.85, 'HOMBROS *ABAJO*', 1.2], [8.05, 11.3, '2. *REMO* INVERTIDO', 1.05], [11.55, 12.88, 'MÁS *FÁCIL*', 1.3], [13.05, 14.6, 'MÁS *DIFÍCIL*', 1.3]],
    claves: {
      dominada: 'amarillo',
      'cuélgate': 'amarillo',
      hombros: 'verde',
      brazos: 'verde',
      remo: 'amarillo',
      acostado: 'amarillo',
      'difícil': 'rojo'
    },
    suena: []
  });
})(window);
