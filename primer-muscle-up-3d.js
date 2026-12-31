/* GENERADO por compilar.js desde primer-muscle-up-3d.jsx — no editar a mano. */
/* ============================================================
   TU PRIMER MUSCLE UP (diciembre de 2026) — id: primer-muscle-up-3d
   El comienzo de primer-muscle-up.jsx en el estilo cine, con sus mismos textos y tiempos: el gancho, la base y el
   paso 1. Hecho para el telefono de la tienda (tienda/video/muscle-up). Las poses son de cine-barra.jsx.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    lerp = C.lerp,
    suave = C.suave,
    curva = C.curva,
    G = C.G,
    k = C.kit('primer-muscle-up-3d', {}),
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
    FELIZ = function (t) {
      return {
        boca: 'sonrisa',
        cejas: 0.1,
        feliz: true,
        parpado: C.parpado(t, 0.2)
      };
    };
  function alta(c) {
    return function (ob) {
      G.barraFija(ob, 'bf', [0, 0, 0], 0, HB, {
        c: c
      });
    };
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
  var SUBIDA = function (u) {
    return curva([[0, 0.0], [0.22, 0.05], [0.70, 1.0], [1.02, 2.0], [1.20, 2.08], [1.62, 3.0], [2.4, 3.0]], u);
  };
  plano(0, 1.86, 'muscle up', 'playa', {
    modelo: MB,
    pose: function (u) {
      return C.barra(u, {
        p: [0, HB, 0],
        k: SUBIDA(u)
      });
    },
    cara: function (t) {
      return t > 1.45 ? FELIZ(t) : ESF(t);
    },
    sudor: 0.5,
    sombraR: 3,
    obj: alta(),
    polvo: sud(),
    cam: [[2.7, 1.75, 2.9], [0, 2.02, 0], [2.3, 2.15, 2.9], [0, 2.52, 0], 54]
  });
  habla(1.86, 3.26, 'mira', 'azotea', {
    gesto: 'mano',
    cam: [[0.30, 1.42, 1.95], [0, 1.36, 0], [0.22, 1.44, 1.7], [0, 1.38, 0], 44]
  });
  plano(3.26, 4.72, 'la base', 'gym', {
    modelo: MB,
    sala: {
      sinRack: true
    },
    pose: function (u) {
      return C.barra(u, {
        p: [0, HB, 0],
        k: 0,
        hombro: lerp(26, 6, suave(0.2, 0.9, u))
      });
    },
    cara: SER,
    sombraR: 3,
    obj: alta(),
    cam: [[-1.5, 1.55, 3.3], [0, 1.72, 0], [-1.0, 1.65, 3.1], [0, 1.76, 0], 50]
  });
  plano(4.72, 6.86, 'ocho dominadas', 'deposito', {
    modelo: MB,
    pose: function (u) {
      return C.dominada(u, {
        p: [0, HB, 0],
        k: repe(u * 0.93),
        tope: -0.015
      });
    },
    cara: ESF,
    sudor: 0.5,
    sombraR: 3,
    obj: alta(),
    polvo: sud(),
    cam: [[1.5, 2.25, 3.1], [0, 1.88, 0], [0.9, 2.45, 2.9], [0, 1.92, 0], 52]
  });
  plano(6.86, 9.13, 'diez fondos', 'azotea', {
    modelo: MB,
    pose: function (u) {
      return C.fondo(u, {
        hb: 1.15,
        k: 1 - repe(u * 0.88)
      });
    },
    cara: ESF,
    sudor: 0.5,
    sombraR: 2.6,
    obj: function (ob) {
      G.paralelas(ob, 'pa', [0, 0, 0], 0, 1.15, {
        c: 0xFFC800
      });
    },
    polvo: sud(),
    cam: [[2.5, 1.30, 2.0], [0, 1.28, 0], [2.8, 1.35, 1.4], [0, 1.30, 0], 50]
  });
  plano(9.13, 11.84, 'explosivas', 'playa', {
    modelo: MB,
    pose: function (u) {
      return C.barra(u, {
        p: [0, HB, 0],
        k: curva([[0, 0], [0.35, 0], [0.72, 1], [0.86, 1], [1.42, 0], [1.66, 0], [2.02, 1], [2.16, 1], [2.8, 0]], u)
      });
    },
    cara: ESF,
    sudor: 0.7,
    sombraR: 3,
    obj: alta(),
    polvo: sud(8),
    cam: [[2.9, 1.95, 2.0], [0, 1.98, 0], [3.2, 2.10, 1.2], [0, 2.02, 0], 52]
  });
  plano(11.84, 14.43, 'pecho a la barra', 'gym', {
    modelo: MB,
    sala: {
      sinRack: true
    },
    pose: function (u) {
      return C.barra(u, {
        p: [0, HB, 0],
        k: curva([[0, 0], [0.30, 0], [0.80, 1], [1.60, 1], [2.3, 0.15], [2.7, 0]], u),
        tiembla: 0.6
      });
    },
    cara: ESF,
    sudor: 0.9,
    sombraR: 3,
    obj: alta(),
    polvo: sud(8),
    cam: [[2.1, 2.30, 1.7], [0, 2.18, -0.08], [1.9, 2.42, 1.2], [0, 2.26, -0.10], 46]
  });
  k.Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Tu primer muscle up (cine 3D, el comienzo)',
    etapasDe: 3,
    etapaPre: '',
    paso: 'paso',
    accion: 3.8,
    escenas: [{
      nombre: 'gancho',
      dur: 3.26,
      vo: '¿Quieres lograr tu primer muscle up? Mira este video.'
    }, {
      nombre: 'la base',
      dur: 5.87,
      vo: 'Primero domina la base. Haz unas 8 dominadas completas y 10 fondos bien hechos.'
    }, {
      nombre: 'explosivas',
      dur: 5.30,
      vo: 'Paso 1. Dominadas explosivas. Asegúrate que el pecho toque la barra.'
    }],
    rotulos: [[0.05, 3.1, 'TU PRIMER *MUSCLE UP*', 1.1], [3.4, 4.65, 'LA *BASE*', 1.4], [4.85, 6.8, '*8* DOMINADAS', 1.25], [7.0, 9.05, '*10* FONDOS', 1.35], [9.3, 11.75, '1. *EXPLOSIVAS*', 1.2], [11.95, 14.35, 'PECHO A LA *BARRA*', 1.05]],
    claves: {
      muscle: 'amarillo',
      'up?': 'amarillo',
      dominadas: 'amarillo',
      fondos: 'amarillo',
      explosivas: 'amarillo',
      pecho: 'verde',
      barra: 'verde'
    },
    suena: []
  });
})(window);
