/* GENERADO por compilar.js desde siete-tipos-pulido.jsx — no editar a mano. */
/* ============================================================
   7 TIPOS DE PERSONAS — VERSIÓN PULIDA (prueba, diciembre de 2026)
   Pedido del autor: el video de 7 tipos lo pulió otra herramienta de edición a partir del nuestro (lo
   recortó en tomas, acercó a Tor y apretó la voz) y preguntó cómo lo hizo y si se puede mejorar. Esta es
   la versión mejorada, hecha desde el 3D y no recortando el video ya grabado (así Tor sale nítido):

   - **Cortes** en vez de un solo plano: cada tipo tiene dos tomas (una de cuerpo entero y otra más cerca,
     de tres cuartos, cuando cambia la frase) y el gancho pasa por los siete en tomas cortas; cada corte entra
     con un golpe de zoom y cada toma empuja lento hacia Tor (PS.video: cortes, golpeZoom, empujeToma).
   - **Un Tor por toma y más grande**: casi todo el alto del cuadro (sin los vecinos de las otras estaciones),
     el número de cada tipo más chico y debajo de su nombre.
   - **La voz más apretada**: las mismas tomas de Víctor sin "con el celular" ni "Caballero: hace lo suyo y
     se retira", y las pausas acortadas (videos/siete-tipos-pulido-clips, fuera de git).
   - En el gancho, en "y tú seguramente eres alguno de ellos", Tor levanta la vista del celular y te señala.
   - Se graba con el look vivo (desenfoque del fondo, resplandor y color): --look vivo.

   Es el mismo archivo que el original (siete-tipos.jsx arma los dos con SIETE_TIPOS.armar): acá solo van las
   tomas y los momentos de la voz recortada.
   ============================================================ */
(function (global) {
  'use strict';

  var S = global.SIETE_TIPOS,
    mira = S.mira,
    llave = S.llave;

  // los momentos de la voz (fracción de cada línea), sacados de voces/siete-tipos-pulido.js
  var TM = {
    tu: 0.55,
    sube: 0.68,
    min: 0.66,
    sentadillas: 0.64,
    nube: 0.63,
    series: 0.72,
    deja: 0.55,
    sale: 0.65,
    nombre: 0.78,
    arriba: 0.64,
    situ: 0.77
  };
  // el segundo corte de cada línea (donde cambia la frase)
  var CORTE = {
    1: 0.47,
    2: 0.52,
    3: 0.5,
    4: 0.54,
    5: 0.62,
    6: 0.5,
    7: 0.58,
    8: 0.75,
    9: 0.67
  };
  // de qué lado queda la toma de tres cuartos (grados): para que el giro alterne de una línea a la otra
  var LADO = {
    1: -18,
    2: 18,
    3: -16,
    4: 18,
    5: -16,
    6: 18,
    7: -18
  };
  // el fotografo y el que si entrena tienen un neon en la pared de atras: de frente queda detras de la etiqueta,
  // asi que su primera toma va corrida hacia el otro lado
  var FRENTE = {
    1: -8,
    7: 20
  };
  var TOMAS = [];
  // gancho: los siete en tomas cortas y, en "y tú...", Tor (el de siempre) que te señala
  for (var s = 0; s < 7; s++) {
    TOMAS.push({
      en: [0, s * TM.tu / 7],
      k: s + 1,
      zona: 'cuerpo',
      cam: llave(s + 1, {
        az: mira(s + 1) + (FRENTE[s + 1] || (s % 2 ? 9 : -9)),
        el: 7,
        dist: 2.6,
        y: 1.0
      })
    });
  }
  TOMAS.push({
    en: [0, TM.tu],
    k: 8,
    zona: 'medio',
    cam: llave(8, {
      az: mira(8) - 26,
      el: 5,
      dist: 2.2,
      y: 0.95
    })
  });
  // cada tipo: cuerpo entero de frente y, en el corte, más cerca de tres cuartos y más bajo
  for (var j = 1; j <= 7; j++) {
    TOMAS.push({
      en: [j, 0],
      k: j,
      zona: 'cuerpo',
      cam: llave(j, {
        az: mira(j) + (FRENTE[j] || -LADO[j] * 0.3),
        el: 9,
        dist: 2.6,
        y: 1.0
      })
    });
    // el que si entrena se va caminando en la segunda toma: mas abierta, para verlo salir
    TOMAS.push({
      en: [j, CORTE[j]],
      k: j,
      zona: j === 7 ? 'cuerpo' : 'medio',
      cam: llave(j, {
        az: mira(j) + LADO[j],
        el: j === 7 ? 6 : 2,
        dist: 2.2,
        y: 1.15
      })
    });
  }
  // el bonus: desde arriba con el celular y, cuando levanta la vista, de frente
  TOMAS.push({
    en: [8, 0],
    k: 8,
    zona: 'cuerpo',
    cam: llave(8, {
      az: mira(8) - 20,
      el: 18,
      dist: 2.4,
      y: 0.85
    })
  });
  TOMAS.push({
    en: [8, CORTE[8]],
    k: 8,
    zona: 'medio',
    cam: llave(8, {
      az: mira(8) - 4,
      el: 4,
      dist: 2.0,
      y: 0.95
    })
  });
  // el debate: de pie, te señala; y más cerca en "te leo en los comentarios"
  TOMAS.push({
    en: [9, 0],
    k: 8,
    zona: 'cuerpo',
    cam: llave(8, {
      az: mira(8) + 6,
      el: 6,
      dist: 2.6,
      y: 1.1
    })
  });
  TOMAS.push({
    en: [9, CORTE[9]],
    k: 8,
    zona: 'medio',
    cam: llave(8, {
      az: mira(8) - 6,
      el: 3,
      dist: 2.2,
      y: 1.3
    })
  });
  S.armar({
    pulido: true,
    id: 'siete-tipos-pulido',
    titulo: '7 tipos (pulido)',
    tm: TM,
    tomas: TOMAS
  });
})(window);
