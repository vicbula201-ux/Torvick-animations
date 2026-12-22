/* GENERADO por compilar.js desde formula-1.jsx — no editar a mano. */
(function (global) {
  'use strict';

  var C = global.CINE;
  var Z = C.taller('formula-1-3d', {});
  //TOMAS
  Z.escena(0, 999, 'nada', {
    luz: C.LUZ.verano,
    lugar: {
      alto: function () {
        return 0;
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-9, 9],
      ancho: [-9, 9],
      paso: 1,
      lejos: 400,
      suelo: 'pasto',
      arena: 0x4F7A26,
      arena2: 0x79A13A
    },
    figuras: [],
    cam: function () {
      return {
        p: [0, 1.5, -4],
        m: [0, 1, 0],
        fov: 40
      };
    }
  });
  Z.registrar({
    titulo: '¿Quieres ser piloto de Fórmula 1? (cine 3D)',
    escenas: ESCENAS(),
    rotulos: [],
    etapas: [],
    fichas: [],
    suena: []
  });
  function ESCENAS() {
    return [{
      nombre: 'gancho',
      dur: 4.78,
      vo: 'Si estás loco y algún día quieres ser piloto de Fórmula 1, mira este video.'
    }, {
      nombre: 'kart',
      dur: 5.12,
      vo: 'Antes de llegar a manejar un Ferrari o un Mercedes-Benz, primero debes empezar en un kart.'
    }, {
      nombre: 'aprendes',
      dur: 4.48,
      vo: 'Ahí aprendes a frenar, a adelantarte y competir con otros corredores.'
    }, {
      nombre: 'escalera',
      dur: 8.32,
      vo: 'La ruta habitual después de los karts es pasar a los monoplazas de Fórmula 4, después a Fórmula 3 y luego a Fórmula 2.'
    }, {
      nombre: 'suerte',
      dur: 5.4,
      vo: 'Si logras tener éxito en todas estas etapas y tienes algo de suerte, ¿ya estás en Fórmula 1?'
    }, {
      nombre: 'superlicencia',
      dur: 7.66,
      vo: 'Pues no. Antes de eso necesitas la superlicencia de la FIA para poder competir en la Fórmula 1.'
    }, {
      nombre: 'puntos',
      dur: 9.1,
      vo: 'Además de eso te piden 40 puntos, que consigues según tus resultados en los campeonatos de Fórmula 4, de Fórmula 3 y de Fórmula 2.'
    }, {
      nombre: 'asiento',
      dur: 9.98,
      vo: 'Una vez ya tengas la licencia y el puntaje necesario, te falta lo más importante: que un equipo de Fórmula 1 te dé la oportunidad de correr.'
    }, {
      nombre: 'pregunta',
      dur: 5.36,
      vo: 'Y tú, ¿con qué equipo te gustaría competir en la Fórmula 1? Te leo en los comentarios.'
    }];
  }
})(window);
