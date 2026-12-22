/* GENERADO por compilar.js desde ultraman.jsx — no editar a mano. */
(function (global) {
  'use strict';

  var C = global.CINE;
  var Z = C.taller('ultraman-3d', {});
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
    titulo: '¿Te atreves a un Ultraman? (cine 3D)',
    escenas: ESCENAS(),
    rotulos: [],
    etapas: [],
    fichas: [],
    suena: []
  });
  function ESCENAS() {
    return [{
      nombre: 'gancho',
      dur: 5.92,
      vo: 'Si pensabas que el Ironman era una locura, entonces tienes que conocer el Ultraman.'
    }, {
      nombre: 'que-es',
      dur: 6.46,
      vo: 'Es una carrera multideportiva de tres días y 515 kilómetros de distancia en total.'
    }, {
      nombre: 'nado',
      dur: 8.74,
      vo: 'La primera es de natación, nadando 10 kilómetros en el océano desde la bahía de Kailua hasta la bahía de Keauhou.'
    }, {
      nombre: 'bici-1',
      dur: 9.29,
      vo: 'Luego vienen 145 kilómetros en bicicleta. Un ascenso continuo desde el sur de la isla hasta el Parque Nacional de los Volcanes.'
    }, {
      nombre: 'bici-2',
      dur: 12.49,
      vo: 'En el segundo día vuelves a coger la bicicleta y esta vez son, escucha bien, 276 kilómetros pedaleando en bicicleta, atravesando toda la isla de Hawái.'
    }, {
      nombre: 'doble',
      dur: 11.09,
      vo: 'En el tercer y último día no haces una maratón. ¡Haces dos maratones de manera continua! 84,4 kilómetros en total.'
    }, {
      nombre: 'kona',
      dur: 11.15,
      vo: 'Comienzas en Hawi y terminas en el muelle de Kailua-Kona. Allí te espera toda la gente para felicitarte y abrazarte por semejante hazaña que acabas de conseguir.'
    }, {
      nombre: 'tope',
      dur: 4.56,
      vo: 'Cabe resaltar que cada etapa debe completarse en doce horas o menos.'
    }, {
      nombre: 'locura',
      dur: 3.96,
      vo: 'La verdad, esto sí es una verdadera locura.'
    }, {
      nombre: 'pregunta',
      dur: 4.58,
      vo: 'Y tú, ¿estás tan loco para hacer un Ultraman algún día? Te leo en los comentarios.'
    }];
  }
})(window);
