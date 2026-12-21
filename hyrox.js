/* GENERADO por compilar.js desde hyrox.jsx — no editar a mano. */
/* ============================================================
   ¿QUIERES HACER UN HYROX? — plano secuencia con cortes, en la arena de HYROX
   Pedido del autor (diciembre de 2026): "analiza esta animacion e imitala de ahora en adelante", a partir de
   un video que hizo con ChatGPT con su voz: Tor recorre las 8 estaciones de un HYROX individual, con un
   kilometro de carrera antes de cada una ("otro kilometro", en un pasillo con columnas de luz y la ciudad al
   atardecer), en un pabellon con publico, vallas con chevrones y la pista de color de cada estacion.
   Lo que se toma de la referencia (y queda como estilo de aqui en adelante, ver CLAUDE.md):
   - tomas cortas con cortes (2 o 3 por estacion) que empujan lento o giran alrededor de Tor;
   - el marcador de arriba a la derecha (HYROX INDIVIDUAL n/8 con sus 8 segmentos), la etiqueta de la estacion
     (el numero en su caja amarilla y el nombre en el rotulo negro con punta) y la ficha con la distancia;
   - subtitulos de 2 a 4 palabras con la palabra clave en amarillo;
   - Tor sin camiseta con munequeras amarillas y cara decidida; el escenario cambia de color por estacion.
   Lo que se mejora: el 3D con desenfoque de movimiento al grabar (grabar.js --fluido) y Tor que no se sale
   del cuadro (el encuadre automatico de cada toma).
   HYROX es una marca: se nombra, pero no se copia su logo ni su arte (el marcador y las etiquetas son propios).
   Datos (reglamento de HYROX, categoria individual): 8 km de carrera (1 km antes de cada estacion) y 8
   estaciones en este orden: SkiErg 1.000 m, Sled Push 50 m, Sled Pull 50 m, Burpee Broad Jumps 80 m,
   Rowing 1.000 m, Farmers Carry 200 m, Sandbag Lunges 100 m y Wall Balls 100 repeticiones.
   La voz es la de Victor, sacada del video de referencia (la musica separada con UVR; ver CLAUDE.md).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var V = global.V,
    E3 = global.E3,
    PS = global.PS,
    P = global.P,
    TOR3D = global.TOR3D;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";
  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 3.94,
    vo: 'Si estás loco y algún día quieres hacer un Hyrox, mira este video.'
  }, {
    nombre: 'Formato',
    dur: 5.06,
    vo: 'En un Hyrox individual corres un kilómetro antes de llegar a cada estación.'
  }, {
    nombre: 'SkiErg',
    dur: 5.73,
    vo: 'Primera estación, SkiErg: mil metros de tracción vertical en ergómetro de esquí.'
  }, {
    nombre: 'Sled Push',
    dur: 6.72,
    vo: 'Estación dos, Sled Push: 50 metros de empuje de trineo cargado en pista de césped.'
  }, {
    nombre: 'Sled Pull',
    dur: 6.79,
    vo: 'Estación tres, Sled Pull: 50 metros de arrastre de trineo tirando de cuerda hacia atrás.'
  }, {
    nombre: 'Burpee Broad Jumps',
    dur: 6.76,
    vo: 'Estación cuatro, Burpee Broad Jumps, con salto de longitud continuo durante 80 metros.'
  }, {
    nombre: 'Rowing',
    dur: 6.72,
    vo: 'Estación cinco, Rowing: mil metros de remo ergómetro con tracción de piernas y brazos.'
  }, {
    nombre: 'Farmers Carry',
    dur: 6.33,
    vo: "Estación seis, Farmer's Carry: caminando 200 metros cargando dos kettlebells pesadas."
  }, {
    nombre: 'Sandbag Lunges',
    dur: 6.15,
    vo: 'Estación siete, Sandbag Lunges: 100 metros de zancada con saco de arena sobre los hombros.'
  }, {
    nombre: 'Wall Balls',
    dur: 6.9,
    vo: 'Y por último, los Wall Balls: 100 repeticiones de sentadillas y lanzamiento de balón a la pared.'
  }, {
    nombre: 'Locura',
    dur: 2.8,
    vo: 'La verdad, una completa locura.'
  }, {
    nombre: 'Debate final',
    dur: 4.18,
    vo: '¿Y tú? ¿Estás tan loco para hacer un Hyrox? Te leo en los comentarios.'
  }];
  // las estaciones (la escena j = estacion j - 1): nombre en la etiqueta, distancia, piso de la arena
  var EST = [null, null, {
    n: 1,
    nombre: 'SKIERG',
    dist: '1.000 M',
    piso: 'azul',
    act: 'skierg',
    ficha: 'verde'
  }, {
    n: 2,
    nombre: 'SLED PUSH',
    dist: '50 M',
    piso: 'cesped',
    act: 'push'
  }, {
    n: 3,
    nombre: 'SLED PULL',
    dist: '50 M',
    piso: 'cesped',
    act: 'pull'
  }, {
    n: 4,
    nombre: 'BURPEE BROAD JUMPS',
    dist: '80 M',
    piso: 'pista',
    act: 'burpee'
  }, {
    n: 5,
    nombre: 'ROWING',
    dist: '1.000 M',
    piso: 'azul',
    act: 'remo',
    ficha: 'verde'
  }, {
    n: 6,
    nombre: "FARMER'S CARRY",
    dist: '200 M',
    piso: 'cesped',
    act: 'farmer'
  }, {
    n: 7,
    nombre: 'SANDBAG LUNGES',
    dist: '100 M',
    piso: 'violeta',
    act: 'lunges'
  }, {
    n: 8,
    nombre: 'WALL BALLS',
    dist: '100 REPS',
    piso: 'oscuro',
    act: 'wallballs'
  }];
  var CORRE = 0.17; // en las estaciones 2 a 8, la escena empieza con el ultimo tramo del kilometro ("otro kilometro")

  /* ---------------- las tomas: [escena, fraccion], que hace Tor, el piso y la camara (de c0 a c1) ---------------- */
  function T_(en, act, piso, c0, c1, extra) {
    return Object.assign({
      en: en,
      act: act,
      piso: piso,
      c0: c0,
      c1: c1 || c0
    }, extra || {});
  }
  var TOMAS = [T_([0, 0], 'push', 'cesped', {
    az: 38,
    el: 4,
    dist: 4.0,
    y: 0.8
  }, {
    az: 52,
    el: 6,
    dist: 3.8,
    y: 0.8
  }), T_([0, 0.4], 'gancho', 'cesped', {
    az: 8,
    el: 2,
    dist: 3.6,
    y: 1.1
  }, {
    az: -6,
    el: 3,
    dist: 3.4,
    y: 1.15
  }), T_([1, 0], 'correr', 'pasillo', {
    az: 70,
    el: 4,
    dist: 4.4,
    y: 1.05
  }, {
    az: 95,
    el: 5,
    dist: 4.4,
    y: 1.05
  }), T_([1, 0.36], 'correr', 'pasillo', {
    az: 4,
    el: 3,
    dist: 4.4,
    y: 1.05
  }, {
    az: 0,
    el: 4,
    dist: 4.1,
    y: 1.05
  }), T_([1, 0.7], 'correr', 'pasillo', {
    az: 160,
    el: 6,
    dist: 4.3,
    y: 1.1
  }, {
    az: 140,
    el: 5,
    dist: 4.2,
    y: 1.1
  }), T_([2, 0], 'skierg', 'azul', {
    az: 128,
    el: 5,
    dist: 4.2,
    y: 1.15
  }, {
    az: 115,
    el: 6,
    dist: 4.0,
    y: 1.15
  }), T_([2, 0.5], 'skierg', 'azul', {
    az: 62,
    el: 6,
    dist: 4.4,
    y: 1.15
  }, {
    az: 72,
    el: 4,
    dist: 4.2,
    y: 1.1
  })];
  // estaciones 2 a 8: la carrera, y dos tomas de la estacion
  var CAMS = {
    push: [{
      az: 52,
      el: 8,
      dist: 4.6,
      y: 0.75
    }, {
      az: 40,
      el: 6,
      dist: 4.2,
      y: 0.75
    }, {
      az: 96,
      el: 4,
      dist: 4.6,
      y: 0.75
    }, {
      az: 88,
      el: 5,
      dist: 4.4,
      y: 0.75
    }],
    pull: [{
      az: 80,
      el: 9,
      dist: 5.4,
      y: 0.8
    }, {
      az: 66,
      el: 8,
      dist: 5.0,
      y: 0.8
    }, {
      az: 24,
      el: 6,
      dist: 4.2,
      y: 1.0
    }, {
      az: 36,
      el: 6,
      dist: 4.0,
      y: 1.0
    }],
    burpee: [{
      az: 72,
      el: 9,
      dist: 5.0,
      y: 0.6
    }, {
      az: 84,
      el: 8,
      dist: 4.8,
      y: 0.6
    }, {
      az: 28,
      el: 7,
      dist: 4.8,
      y: 0.7
    }, {
      az: 16,
      el: 6,
      dist: 4.6,
      y: 0.75
    }],
    remo: [{
      az: 88,
      el: 8,
      dist: 4.4,
      y: 0.6
    }, {
      az: 96,
      el: 6,
      dist: 4.2,
      y: 0.6
    }, {
      az: 42,
      el: 12,
      dist: 4.6,
      y: 0.65
    }, {
      az: 30,
      el: 10,
      dist: 4.4,
      y: 0.65
    }],
    farmer: [{
      az: 14,
      el: 3,
      dist: 4.6,
      y: 0.95
    }, {
      az: 4,
      el: 3,
      dist: 4.3,
      y: 0.95
    }, {
      az: -42,
      el: 5,
      dist: 4.4,
      y: 0.95
    }, {
      az: -30,
      el: 4,
      dist: 4.2,
      y: 0.95
    }],
    lunges: [{
      az: 10,
      el: 4,
      dist: 4.4,
      y: 1.0
    }, {
      az: 0,
      el: 4,
      dist: 4.1,
      y: 1.0
    }, {
      az: -76,
      el: 5,
      dist: 4.4,
      y: 0.95
    }, {
      az: -90,
      el: 4,
      dist: 4.2,
      y: 0.95
    }],
    wallballs: [{
      az: 158,
      el: 8,
      dist: 5.6,
      y: 1.5
    }, {
      az: 148,
      el: 7,
      dist: 5.3,
      y: 1.45
    }, {
      az: 64,
      el: 5,
      dist: 5.0,
      y: 1.45
    }, {
      az: 74,
      el: 5,
      dist: 4.8,
      y: 1.4
    }]
  };
  var CAM_CARRERA = [[{
    az: 160,
    el: 6,
    dist: 4.2,
    y: 1.1
  }, {
    az: 175,
    el: 5,
    dist: 4.0,
    y: 1.1
  }], [{
    az: 80,
    el: 4,
    dist: 4.2,
    y: 1.05
  }, {
    az: 98,
    el: 5,
    dist: 4.2,
    y: 1.05
  }], [{
    az: 10,
    el: 4,
    dist: 4.4,
    y: 1.05
  }, {
    az: -4,
    el: 4,
    dist: 4.2,
    y: 1.05
  }]];
  for (var j = 3; j <= 9; j++) {
    var e = EST[j],
      cs = CAMS[e.act],
      cc = CAM_CARRERA[j % 3];
    TOMAS.push(T_([j, 0], 'correr', 'pasillo', cc[0], cc[1]));
    TOMAS.push(T_([j, CORRE], e.act, e.piso, cs[0], cs[1]));
    TOMAS.push(T_([j, j === 9 ? 0.56 : 0.6], e.act, e.piso, cs[2], cs[3]));
  }
  TOMAS.push(T_([10, 0], 'meta', 'oscuro', {
    az: 0,
    el: 6,
    dist: 4.4,
    y: 1.1
  }, {
    az: 6,
    el: 5,
    dist: 4.0,
    y: 1.15
  }));
  TOMAS.push(T_([11, 0], 'debate', 'oscuro', {
    az: 18,
    el: 4,
    dist: 3.8,
    y: 1.2
  }, {
    az: 8,
    el: 4,
    dist: 3.6,
    y: 1.2
  }));
  TOMAS.push(T_([11, 0.52], 'debate', 'oscuro', {
    az: -10,
    el: 3,
    dist: 3.3,
    y: 1.3
  }, {
    az: -4,
    el: 3,
    dist: 3.1,
    y: 1.3
  }));
  function tomaEn(T, b) {
    var i = 0;
    for (var k = 0; k < TOMAS.length; k++) if (T >= b.de(TOMAS[k].en) - 1e-6) i = k;
    return i;
  }
  function avanceToma(T, b, i) {
    var t0 = b.de(TOMAS[i].en),
      t1 = i + 1 < TOMAS.length ? b.de(TOMAS[i + 1].en) : b.total;
    return clamp((T - t0) / Math.max(0.1, t1 - t0), 0, 1);
  }

  /* ---------------- las poses (Tor en el origen, mirando a +z; el pabellon corre con el avance) ---------------- */
  var ease = Easing.easeInOutSine;
  // pose por llaves [[u, pose], ...] (u 0..1, la ultima llave cierra el ciclo)
  function porLlaves(ls, u) {
    for (var i = 0; i < ls.length - 1; i++) {
      if (u >= ls[i][0] && u <= ls[i + 1][0]) return PS.mezclar(ls[i][1], ls[i + 1][1], ease((u - ls[i][0]) / Math.max(1e-4, ls[i + 1][0] - ls[i][0])));
    }
    return ls[ls.length - 1][1];
  }
  function ciclo(x) {
    return x - Math.floor(x);
  }
  // los pies de una marcha (empujar, caminar): la planta va hacia atras con el piso y vuelve por el aire
  function marcha(p, fase, o) {
    var a = fase * Math.PI * 2;
    p.pies = [0, 0];
    [0, 1].forEach(function (i) {
      var ai = a + i * Math.PI,
        s = i ? 1 : -1,
        sn = Math.sin(ai),
        lift = sn < 0 ? o.H * Math.pow(-sn, 0.8) : 0;
      p[i ? 'pieD' : 'pieI'] = [s * (o.ancho || 0.15), 0.115 + lift, (o.zc || 0) + o.L * Math.cos(ai)];
      p.pies[i] = sn < 0 ? (o.punta || 20) * -sn : o.apoyo || 0;
    });
    return p;
  }
  // 1. correr (el kilometro): zancada larga, el pabellon corre a 4 x largo x cadencia
  var CAD = 1.45,
    LARGO = 0.36;
  function correr(T) {
    var p = TOR3D.correr(T * CAD, {
      largo: LARGO,
      alto: 0.28
    });
    p.tronco[0] += 3;
    return p;
  }
  function avCorrer(T) {
    return T * CAD * 4 * LARGO;
  }
  // 2. SkiErg: los brazos tiran desde arriba hasta los muslos con la cadera y las rodillas (1,25 s por tiron)
  var SKI = [[0, {
    cadera: [0, 0.99, 0.0],
    tronco: [4, 0, 0],
    cabeza: [-8, 0, 0],
    manoI: [-0.15, 1.86, 0.46],
    manoD: [0.15, 1.86, 0.46],
    codoI: [0.6, 0.1, -0.5],
    codoD: [0.6, 0.1, -0.5],
    pieI: [-0.17, 0.115, 0.06],
    pieD: [0.17, 0.115, 0.06],
    rodillaI: [0.1, 0, 1],
    rodillaD: [0.1, 0, 1],
    hombros: {
      sube: 0.6,
      junta: 0
    }
  }], [0.36, {
    cadera: [0, 0.8, -0.12],
    tronco: [48, 0, 0],
    cabeza: [12, 0, 0],
    manoI: [-0.24, 0.66, 0.3],
    manoD: [0.24, 0.66, 0.3],
    codoI: [0.3, 0, -1],
    codoD: [0.3, 0, -1],
    pieI: [-0.17, 0.115, 0.06],
    pieD: [0.17, 0.115, 0.06],
    rodillaI: [0.1, 0, 1],
    rodillaD: [0.1, 0, 1],
    hombros: {
      sube: -0.2,
      junta: 0.3
    }
  }], [0.48, {
    cadera: [0, 0.82, -0.1],
    tronco: [44, 0, 0],
    cabeza: [10, 0, 0],
    manoI: [-0.25, 0.7, 0.26],
    manoD: [0.25, 0.7, 0.26],
    codoI: [0.3, 0, -1],
    codoD: [0.3, 0, -1],
    pieI: [-0.17, 0.115, 0.06],
    pieD: [0.17, 0.115, 0.06],
    rodillaI: [0.1, 0, 1],
    rodillaD: [0.1, 0, 1],
    hombros: {
      sube: -0.1,
      junta: 0.2
    }
  }]];
  SKI.push([1, SKI[0][1]]);
  function skierg(T) {
    return porLlaves(SKI, ciclo(T / 1.25));
  }
  // 3. Sled Push: inclinado ~55 grados, las manos en los postes, pasos cortos y fuertes
  var CAD_PUSH = 0.75,
    L_PUSH = 0.3;
  function push(T) {
    var f = T * CAD_PUSH,
      a = f * Math.PI * 2;
    var p = {
      cadera: [0.02 * Math.sin(a), 0.8 + 0.015 * Math.cos(2 * a), -0.28],
      tronco: [56, 4 * Math.sin(a), 0],
      cabeza: [-38, 0, 0],
      manoI: [-0.27, 1.1, 0.5],
      manoD: [0.27, 1.1, 0.5],
      codoI: [0.5, -0.4, -0.6],
      codoD: [0.5, -0.4, -0.6],
      rodillaI: [0.05, 0, 1],
      rodillaD: [0.05, 0, 1],
      hombros: {
        sube: 0.2
      }
    };
    return marcha(p, f, {
      zc: -0.62,
      L: L_PUSH,
      H: 0.14,
      ancho: 0.16,
      punta: 35,
      apoyo: 30
    });
  }
  function avPush(T) {
    return T * CAD_PUSH * 4 * L_PUSH;
  }
  // 4. Sled Pull: echado atras, una mano tras la otra (0,9 s por tiron); el trineo viene hacia Tor
  var PER_PULL = 0.9;
  function manoPull(u) {
    // u 0..1: 0..0.5 tira (de adelante a la cadera), 0.5..1 vuelve por arriba
    if (u < 0.5) {
      var k = ease(u / 0.5);
      return [0.04 + 0.08 * k, 1.16 - 0.24 * k, 0.6 - 0.66 * k];
    }
    var k2 = ease((u - 0.5) / 0.5);
    return [0.12 - 0.08 * k2, 0.92 + 0.24 * k2 + 0.12 * Math.sin(Math.PI * k2), -0.06 + 0.66 * k2];
  }
  function pull(T) {
    var u = ciclo(T / PER_PULL),
      mI = manoPull(ciclo(u + 0.5)),
      mD = manoPull(u);
    return {
      cadera: [0, 0.86 - 0.02 * Math.sin(u * Math.PI * 4), -0.06],
      tronco: [-12 + 4 * Math.sin(u * Math.PI * 4), 6, 0],
      cabeza: [12, -6, 0],
      manoI: [mI[0] - 0.16, mI[1], mI[2]],
      manoD: [mD[0], mD[1], mD[2]],
      codoI: [0.4, -0.6, -0.6],
      codoD: [0.4, -0.6, -0.6],
      pieI: [-0.2, 0.115, 0.28],
      pieD: [0.22, 0.115, -0.32],
      rodillaI: [0.1, 0, 1],
      rodillaD: [0.15, 0, 1],
      pies: [0, 0],
      hombros: {
        sube: 0.1
      }
    };
  }
  // la mano que esta tirando (la cuerda pasa por ella)
  function manoTira(p, T) {
    return ciclo(T / PER_PULL) < 0.5 ? p.manoD : p.manoI;
  }
  // 5. Burpee Broad Jumps: abajo, pecho al piso, arriba, y el salto largo (2 s por burpee; el salto avanza 1,3 m)
  var BUR = function () {
    var pie = [[-0.17, 0.115, 0.0], [0.17, 0.115, 0.0]],
      manosPiso = [[-0.22, 0.05, 0.34], [0.22, 0.05, 0.34]];
    var dePie = {
      cadera: [0, 0.99, 0],
      tronco: [4, 0, 0],
      cabeza: [0, 0, 0],
      manoI: [-0.3, 0.86, 0.06],
      manoD: [0.3, 0.86, 0.06],
      codoI: [0.35, 0.2, -1],
      codoD: [0.35, 0.2, -1],
      pieI: pie[0],
      pieD: pie[1],
      rodillaI: [0.15, 0, 1],
      rodillaD: [0.15, 0, 1],
      pies: [0, 0],
      _libre: true
    };
    var abajo = {
      cadera: [0, 0.56, -0.16],
      tronco: [48, 0, 0],
      cabeza: [-20, 0, 0],
      manoI: manosPiso[0],
      manoD: manosPiso[1],
      codoI: [0.4, 0, -1],
      codoD: [0.4, 0, -1],
      pieI: pie[0],
      pieD: pie[1],
      rodillaI: [0.25, 0, 1],
      rodillaD: [0.25, 0, 1],
      pies: [0, 0],
      _libre: true
    };
    var plancha = {
      cadera: [0, 0.42, -0.2],
      tronco: [72, 0, 0],
      cabeza: [-50, 0, 0],
      manoI: manosPiso[0],
      manoD: manosPiso[1],
      codoI: [0.5, -0.4, -1],
      codoD: [0.5, -0.4, -1],
      pieI: [-0.16, 0.1, -1.08],
      pieD: [0.16, 0.1, -1.08],
      rodillaI: [0, -1, 0.2],
      rodillaD: [0, -1, 0.2],
      pies: [62, 62],
      _libre: true
    };
    var pecho = {
      cadera: [0, 0.2, -0.28],
      tronco: [86, 0, 0],
      cabeza: [-60, 0, 0],
      manoI: [-0.3, 0.05, 0.28],
      manoD: [0.3, 0.05, 0.28],
      codoI: [0.6, -0.5, -1],
      codoD: [0.6, -0.5, -1],
      pieI: [-0.16, 0.1, -1.12],
      pieD: [0.16, 0.1, -1.12],
      rodillaI: [0, -1, 0.2],
      rodillaD: [0, -1, 0.2],
      pies: [62, 62],
      _libre: true
    };
    var carga = {
      cadera: [0, 0.66, -0.12],
      tronco: [42, 0, 0],
      cabeza: [-24, 0, 0],
      manoI: [-0.26, 0.7, -0.42],
      manoD: [0.26, 0.7, -0.42],
      codoI: [0.3, 0, -1],
      codoD: [0.3, 0, -1],
      pieI: pie[0],
      pieD: pie[1],
      rodillaI: [0.2, 0, 1],
      rodillaD: [0.2, 0, 1],
      pies: [0, 0],
      _libre: true
    };
    var vuelo = {
      cadera: [0, 1.28, 0.02],
      tronco: [18, 0, 0],
      cabeza: [-12, 0, 0],
      manoI: [-0.26, 1.85, 0.42],
      manoD: [0.26, 1.85, 0.42],
      codoI: [0.4, 0.2, -1],
      codoD: [0.4, 0.2, -1],
      pieI: [-0.17, 0.5, -0.18],
      pieD: [0.17, 0.5, -0.18],
      rodillaI: [0.1, 0, 1],
      rodillaD: [0.1, 0, 1],
      pies: [30, 30],
      _libre: true
    };
    var aterriza = {
      cadera: [0, 0.62, -0.08],
      tronco: [36, 0, 0],
      cabeza: [-18, 0, 0],
      manoI: [-0.26, 0.98, 0.46],
      manoD: [0.26, 0.98, 0.46],
      codoI: [0.3, 0, -1],
      codoD: [0.3, 0, -1],
      pieI: pie[0],
      pieD: pie[1],
      rodillaI: [0.25, 0, 1],
      rodillaD: [0.25, 0, 1],
      pies: [0, 0],
      _libre: true
    };
    return [[0, dePie], [0.12, abajo], [0.22, plancha], [0.32, pecho], [0.42, plancha], [0.52, abajo], [0.6, carga], [0.72, vuelo], [0.84, aterriza], [1, dePie]];
  }();
  var PER_BUR = 2.0;
  function burpee(T) {
    return porLlaves(BUR, ciclo(T / PER_BUR));
  }
  function avBurpee(T) {
    var n = Math.floor(T / PER_BUR),
      u = ciclo(T / PER_BUR);
    return 1.3 * (n + Easing.easeInOutSine(clamp((u - 0.6) / 0.24, 0, 1)));
  }
  // 6. Rowing: el asiento corre por el riel; piernas, espalda y brazos (1,7 s por palada)
  function remoPose(seat, tr, mano, codo, rod) {
    return {
      cadera: [0, 0.5, seat],
      tronco: [tr, 0, 0],
      cabeza: [-tr * 0.6, 0, 0],
      manoI: [-0.15, mano[0], mano[1]],
      manoD: [0.15, mano[0], mano[1]],
      codoI: codo,
      codoD: codo,
      pieI: [-0.13, 0.33, 0.44],
      pieD: [0.13, 0.33, 0.44],
      rodillaI: [0.12, rod, 0.35],
      rodillaD: [0.12, rod, 0.35],
      pies: [-35, -35],
      _libre: true,
      hombros: {
        sube: 0
      }
    };
  }
  var REMO = [[0, remoPose(0.0, 26, [0.66, 0.66], [0.3, 0, -1], 1)], [0.2, remoPose(-0.3, 16, [0.72, 0.36], [0.3, 0, -1], 1)], [0.34, remoPose(-0.42, -16, [0.84, 0.08], [0.4, -0.2, -1], 1)], [0.46, remoPose(-0.42, -22, [0.88, -0.3], [0.9, -0.2, -1], 0.6)], [0.6, remoPose(-0.42, -12, [0.82, 0.08], [0.4, -0.2, -1], 0.6)], [0.76, remoPose(-0.38, 22, [0.72, 0.36], [0.3, 0, -1], 1)]];
  REMO.push([1, REMO[0][1]]);
  function remo(T) {
    return porLlaves(REMO, ciclo(T / 1.7));
  }
  // 7. Farmer's Carry: caminar erguido con dos kettlebells, los hombros abajo
  var CAD_FAR = 0.95,
    L_FAR = 0.3;
  function farmer(T) {
    var f = T * CAD_FAR,
      a = f * Math.PI * 2;
    var p = {
      cadera: [0.025 * Math.sin(a), 0.965 + 0.014 * Math.cos(2 * a), 0],
      tronco: [2, 5 * Math.sin(a), 2 * Math.sin(a)],
      cabeza: [0, -3 * Math.sin(a), 0],
      manoI: [-0.36, 0.74 + 0.01 * Math.sin(2 * a), 0.02 + 0.03 * Math.sin(a)],
      manoD: [0.36, 0.74 + 0.01 * Math.sin(2 * a + 1), 0.02 - 0.03 * Math.sin(a)],
      codoI: [0.2, 0, -1],
      codoD: [0.2, 0, -1],
      rodillaI: [0.05, 0, 1],
      rodillaD: [0.05, 0, 1],
      hombros: {
        sube: -0.4
      }
    };
    return marcha(p, f, {
      L: L_FAR,
      H: 0.09,
      ancho: 0.14,
      punta: 18
    });
  }
  function avFarmer(T) {
    return T * CAD_FAR * 4 * L_FAR;
  }
  // 8. Sandbag Lunges: el saco en los hombros; baja, sube y adelanta la pierna de atras (1,6 s por zancada)
  var PER_LUN = 1.6,
    PASO_LUN = 0.8;
  function lunges(T) {
    var n = Math.floor(T / PER_LUN),
      u = ciclo(T / PER_LUN),
      adelante = n % 2 ? 'I' : 'D',
      atras = n % 2 ? 'D' : 'I';
    var baja = ease(clamp(u / 0.42, 0, 1)) * (1 - ease(clamp((u - 0.45) / 0.25, 0, 1)));
    var av = ease(clamp((u - 0.45) / 0.55, 0, 1));
    var sx = function (L) {
      return L === 'I' ? -0.16 : 0.16;
    };
    var p = {
      cadera: [0, 0.95 - 0.42 * baja, -0.02],
      tronco: [4 + 4 * baja, 0, 0],
      cabeza: [-4, 0, 0],
      manoI: [-0.4, 1.63 - 0.42 * baja, 0.03],
      manoD: [0.4, 1.63 - 0.42 * baja, 0.03],
      codoI: [0.3, -1, 0.5],
      codoD: [0.3, -1, 0.5],
      pies: [0, 0],
      hombros: {
        sube: 0.3
      }
    };
    p['pie' + adelante] = [sx(adelante), 0.115, 0.4 - PASO_LUN * av];
    var sw = av,
      alto = Math.sin(Math.PI * sw) * 0.16;
    p['pie' + atras] = [sx(atras), 0.115 + alto + 0.05 * baja, -0.4 + PASO_LUN * sw];
    p['rodilla' + adelante] = [0.05, 0, 1];
    p['rodilla' + atras] = [0.05, -0.3, 1];
    p.pies[atras === 'I' ? 0 : 1] = 50 * baja + 15 * Math.sin(Math.PI * sw);
    return p;
  }
  function avLunges(T) {
    var n = Math.floor(T / PER_LUN),
      u = ciclo(T / PER_LUN);
    return PASO_LUN * (n + ease(clamp((u - 0.45) / 0.55, 0, 1)));
  }
  // 9. Wall Balls: sentadilla con el balon al pecho, sube y lo lanza al blanco (1,5 s por repeticion)
  var PER_WB = 1.5,
    DIANA = [0, 3.0, 1.2];
  var WB = [[0, {
    cadera: [0, 0.99, 0],
    tronco: [4, 0, 0],
    cabeza: [8, 0, 0],
    manoI: [-0.15, 1.28, 0.3],
    manoD: [0.15, 1.28, 0.3],
    codoI: [0.5, -0.6, 0.2],
    codoD: [0.5, -0.6, 0.2],
    pieI: [-0.2, 0.115, 0.02],
    pieD: [0.2, 0.115, 0.02],
    rodillaI: [0.3, 0, 1],
    rodillaD: [0.3, 0, 1],
    pies: [0, 0]
  }], [0.3, {
    cadera: [0, 0.56, -0.14],
    tronco: [30, 0, 0],
    cabeza: [-10, 0, 0],
    manoI: [-0.15, 0.98, 0.34],
    manoD: [0.15, 0.98, 0.34],
    codoI: [0.5, -0.6, 0.2],
    codoD: [0.5, -0.6, 0.2],
    pieI: [-0.2, 0.115, 0.02],
    pieD: [0.2, 0.115, 0.02],
    rodillaI: [0.3, 0, 1],
    rodillaD: [0.3, 0, 1],
    pies: [0, 0]
  }], [0.48, {
    cadera: [0, 1.0, 0],
    tronco: [0, 0, 0],
    cabeza: [22, 0, 0],
    manoI: [-0.15, 2.02, 0.32],
    manoD: [0.15, 2.02, 0.32],
    codoI: [0.4, 0.2, -0.4],
    codoD: [0.4, 0.2, -0.4],
    pieI: [-0.2, 0.13, 0.02],
    pieD: [0.2, 0.13, 0.02],
    rodillaI: [0.3, 0, 1],
    rodillaD: [0.3, 0, 1],
    pies: [20, 20]
  }], [0.62, {
    cadera: [0, 0.99, 0],
    tronco: [2, 0, 0],
    cabeza: [26, 0, 0],
    manoI: [-0.2, 1.5, 0.3],
    manoD: [0.2, 1.5, 0.3],
    codoI: [0.6, -0.3, -0.2],
    codoD: [0.6, -0.3, -0.2],
    pieI: [-0.2, 0.115, 0.02],
    pieD: [0.2, 0.115, 0.02],
    rodillaI: [0.3, 0, 1],
    rodillaD: [0.3, 0, 1],
    pies: [0, 0]
  }], [0.86, {
    cadera: [0, 0.99, 0],
    tronco: [2, 0, 0],
    cabeza: [24, 0, 0],
    manoI: [-0.15, 1.92, 0.34],
    manoD: [0.15, 1.92, 0.34],
    codoI: [0.4, 0.2, -0.4],
    codoD: [0.4, 0.2, -0.4],
    pieI: [-0.2, 0.115, 0.02],
    pieD: [0.2, 0.115, 0.02],
    rodillaI: [0.3, 0, 1],
    rodillaD: [0.3, 0, 1],
    pies: [0, 0]
  }]];
  WB.push([1, WB[0][1]]);
  function wallballs(T) {
    return porLlaves(WB, ciclo(T / PER_WB));
  }
  // el balon: en las manos, vuela al blanco, rebota y vuelve a las manos
  function balonWB(T, p) {
    var u = ciclo(T / PER_WB),
      entreManos = function () {
        return [(p.manoI[0] + p.manoD[0]) / 2, (p.manoI[1] + p.manoD[1]) / 2 + 0.05, (p.manoI[2] + p.manoD[2]) / 2 + 0.12];
      };
    if (u < 0.48 || u > 0.92) return entreManos();
    var a = [0, 2.12, 0.42],
      d = [DIANA[0], DIANA[1], DIANA[2] - 0.22],
      c = [0, 1.98, 0.44];
    if (u < 0.66) {
      var k = (u - 0.48) / 0.18;
      return [0, a[1] + (d[1] - a[1]) * Easing.easeOutQuad(k), a[2] + (d[2] - a[2]) * k];
    }
    var k2 = (u - 0.66) / 0.26;
    return [0, d[1] + (c[1] - d[1]) * Easing.easeInQuad(k2), d[2] + (c[2] - d[2]) * k2];
  }

  /* ---------------- la camara: una por toma (de c0 a c1, sin cortes adentro) ---------------- */
  function camara(T, b) {
    var i = tomaEn(T, b),
      t = TOMAS[i],
      k = Easing.easeInOutSine(avanceToma(T, b, i));
    var c = PS.mezclar(t.c0, t.c1, k);
    return Object.assign({
      dx: 0,
      dz: 0
    }, c);
  }

  /* ---------------- el marcador, la etiqueta de la estacion y la ficha ---------------- */
  // HYROX INDIVIDUAL n/8 con los 8 segmentos (hechos en amarillo, el actual en verde)
  function Marcador(props) {
    var T = props.T,
      n = props.n,
      e = Easing.easeOutBack(clamp((T - props.cuando) / 0.45, 0, 1));
    if (e <= 0) return null;
    var w = 330,
      x = 1040 - w,
      y = 140;
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        pointerEvents: 'none'
      }
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (x + w) + ' ' + y + ') scale(' + e.toFixed(3) + ') translate(' + -w + ' 0)'
    }, /*#__PURE__*/React.createElement("rect", {
      x: 6,
      y: 6,
      width: w,
      height: 74,
      rx: 14,
      fill: C.YEL
    }), /*#__PURE__*/React.createElement("rect", {
      x: 0,
      y: 0,
      width: w,
      height: 74,
      rx: 14,
      fill: C.INK,
      stroke: "#ffffff",
      strokeWidth: 3
    }), /*#__PURE__*/React.createElement("text", {
      x: 18,
      y: 34,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 28,
      letterSpacing: 1,
      fill: "#ffffff"
    }, "HYROX"), /*#__PURE__*/React.createElement("text", {
      x: 110,
      y: 34,
      fontFamily: FUENTE,
      fontWeight: 700,
      fontSize: 22,
      letterSpacing: 2,
      fill: C.YEL
    }, "INDIVIDUAL"), /*#__PURE__*/React.createElement("text", {
      x: w - 18,
      y: 34,
      textAnchor: "end",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 30,
      fill: "#ffffff"
    }, n + ' / 8'), [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
      var hecho = i < n - 1,
        ahora = i === n - 1;
      var lleno = ahora ? clamp(props.k == null ? 1 : props.k, 0, 1) : 1;
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("rect", {
        x: 18 + i * 37,
        y: 48,
        width: 31,
        height: 12,
        rx: 4,
        fill: "#3B362F"
      }), hecho || ahora ? /*#__PURE__*/React.createElement("rect", {
        x: 18 + i * 37,
        y: 48,
        width: 31 * (hecho ? 1 : lleno),
        height: 12,
        rx: 4,
        fill: hecho ? C.YEL : C.GRN
      }) : null);
    })));
  }
  // la etiqueta: el numero en su caja amarilla y el nombre en el rotulo negro con punta (se abre de izquierda a derecha)
  function Etiqueta(props) {
    var T = props.T,
      u = T - props.cuando;
    if (u < 0 || props.hasta != null && T > props.hasta + 0.3) return null;
    var sal = props.hasta == null ? 0 : Easing.easeInCubic(clamp((T - props.hasta) / 0.3, 0, 1));
    var px = 56,
      nom = props.nombre,
      wNom = PS.medir(nom, px) + 1.2 * nom.length,
      H = 86,
      caja = 86,
      pad = 26,
      punta = 34;
    var W = caja + 14 + wNom + pad * 2 + punta,
      x0 = (1080 - W) / 2,
      y = props.y || 250;
    var kC = Easing.easeOutBack(clamp(u / 0.35, 0, 1)),
      kF = Easing.easeOutExpo(clamp((u - 0.1) / 0.45, 0, 1)),
      kT = Easing.easeOutCubic(clamp((u - 0.2) / 0.35, 0, 1));
    var w = (wNom + pad * 2) * kF,
      xr = x0 + caja + 14;
    var forma = function (dx, dy) {
      return 'M ' + (xr + dx) + ' ' + (y + dy) + ' L ' + (xr + w + dx) + ' ' + (y + dy) + ' L ' + (xr + w + punta * kF + dx) + ' ' + (y + H / 2 + dy) + ' L ' + (xr + w + dx) + ' ' + (y + H + dy) + ' L ' + (xr + dx) + ' ' + (y + H + dy) + ' Z';
    };
    var dy = M_life(T) - 40 * sal;
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        pointerEvents: 'none',
        opacity: 1 - sal
      }
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(0 ' + dy.toFixed(1) + ')'
    }, /*#__PURE__*/React.createElement("path", {
      d: forma(9, 9),
      fill: C.YEL,
      opacity: kF
    }), /*#__PURE__*/React.createElement("path", {
      d: forma(0, 0),
      fill: C.INK,
      stroke: "#ffffff",
      strokeWidth: 3
    }), /*#__PURE__*/React.createElement("text", {
      x: xr + pad,
      y: y + H / 2 + px * 0.36 + (1 - kT) * 30,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: px,
      letterSpacing: 1.2,
      fill: "#ffffff",
      opacity: kT
    }, nom), /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (x0 + caja / 2) + ' ' + (y + H / 2) + ') scale(' + kC.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: -caja / 2 + 6,
      y: -H / 2 + 6,
      width: caja,
      height: H,
      rx: 12,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("rect", {
      x: -caja / 2,
      y: -H / 2,
      width: caja,
      height: H,
      rx: 12,
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 5
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 20,
      textAnchor: "middle",
      fontFamily: "'Archivo Black', sans-serif",
      fontSize: 52,
      fill: C.INK
    }, props.num))));
  }
  function M_life(T) {
    return global.M.life(T, 3.4, 5);
  }
  // la ficha con la distancia (amarilla, o verde en las de 1.000 m), debajo de la etiqueta
  function Ficha(props) {
    var T = props.T,
      e = Easing.easeOutBack(clamp((T - props.cuando) / 0.4, 0, 1));
    if (e <= 0 || props.hasta != null && T > props.hasta + 0.3) return null;
    var sal = props.hasta == null ? 0 : Easing.easeInCubic(clamp((T - props.hasta) / 0.3, 0, 1));
    var px = 40,
      w = PS.medir(props.text, px) + 56,
      h = 58,
      y = props.y || 352,
      fondo = props.color === 'verde' ? C.GRN : C.YEL;
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        pointerEvents: 'none',
        opacity: 1 - sal
      }
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(540 ' + (y + h / 2 + M_life(T) - 40 * sal).toFixed(1) + ') scale(' + e.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: -w / 2 + 6,
      y: -h / 2 + 6,
      width: w,
      height: h,
      rx: h / 2,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("rect", {
      x: -w / 2,
      y: -h / 2,
      width: w,
      height: h,
      rx: h / 2,
      fill: fondo,
      stroke: C.INK,
      strokeWidth: 5
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 14,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: px,
      fill: props.color === 'verde' ? '#ffffff' : C.INK
    }, props.text)));
  }

  /* ---------------- el video ---------------- */
  var MUNECAS = true;
  PS.video({
    id: 'hyrox',
    titulo: '¿Quieres hacer un HYROX? (arena 3D)',
    escenas: ESCENAS,
    suave: false,
    // los ciclos (correr, remar, burpees) no se promedian: se verian lentos
    claves: {
      hyrox: 'amarillo',
      loco: 'rojo',
      kilómetro: 'amarillo',
      estación: 'amarillo',
      skierg: 'amarillo',
      vertical: 'amarillo',
      push: 'amarillo',
      trineo: 'amarillo',
      césped: 'verde',
      pull: 'amarillo',
      cuerda: 'amarillo',
      burpee: 'amarillo',
      jumps: 'amarillo',
      '80': 'amarillo',
      rowing: 'amarillo',
      piernas: 'amarillo',
      brazos: 'amarillo',
      "farmer's": 'amarillo',
      carry: 'amarillo',
      '200': 'amarillo',
      pesadas: 'rojo',
      sandbag: 'amarillo',
      lunges: 'amarillo',
      hombros: 'amarillo',
      wall: 'amarillo',
      balls: 'amarillo',
      '100': 'amarillo',
      pared: 'amarillo',
      locura: 'rojo',
      comentarios: 'verde'
    },
    camara: camara,
    cortes: TOMAS.slice(1).map(function (t) {
      return t.en;
    }),
    golpeZoom: 0.07,
    empujeToma: 0.05,
    zona: function (T, b) {
      return [60, 440, 1020, 1400];
    },
    vista: function (T, b, cam, ex) {
      var i = tomaEn(T, b),
        t = TOMAS[i],
        j = t.en[0],
        abre = ex ? ex.abre : 0;
      var pose,
        av = 0,
        objetos = [],
        extra = [],
        cara = {
          cejas: 'enojo',
          boca: 'sonrisa'
        },
        musc = {};
      var cansado = clamp((j - 2) / 7, 0, 1);
      if (t.act === 'correr') {
        pose = correr(T);
        av = avCorrer(T);
        musc = {
          cuadriceps: 'claro',
          gemelos: 'claro',
          brillo: 0.15
        };
      } else if (t.act === 'gancho') {
        pose = PS.depie(T, {
          gesto: 0.8 * b.k(T, [0, 0.5], [0, 0.6])
        });
        PS.mirarCamara(pose, cam, 0.9);
        PS.senalar(pose, cam, b.k(T, [0, 0.62], [0, 0.74]) * (1 - b.k(T, [0, 0.92], [1, 0])), 1);
        cara = PS.boca(abre, 'sonrisa');
      } else if (t.act === 'skierg') {
        pose = skierg(T);
        objetos.push({
          tipo: 'skierg',
          p: [0, 0, 0.84],
          manos: [pose.manoI, pose.manoD]
        });
        musc = {
          dorsal: true,
          triceps: 'claro',
          abdomen: 'claro',
          brillo: 0.35
        };
        extra.push([0, 2.25, 0.84, 0.2]);
      } else if (t.act === 'push') {
        pose = push(T);
        av = avPush(T);
        objetos.push({
          tipo: 'trineo',
          p: [0, 0, 1.0]
        });
        musc = {
          cuadriceps: true,
          gluteos: true,
          gemelos: 'claro',
          brillo: 0.35
        };
        extra.push([0, 0.3, 1.55, 0.2]);
      } else if (t.act === 'pull') {
        pose = pull(T);
        var kp = b.k(T, [j, CORRE], [j + 1, 0]),
          zs = 5.4 - 3.4 * kp + 0.12 * Math.sin(T / PER_PULL * Math.PI * 2);
        var anillo = [0, 0.12, zs - 0.5],
          mt = manoTira(pose, T),
          otra = mt === pose.manoD ? pose.manoI : pose.manoD;
        objetos.push({
          tipo: 'trineo',
          p: [0, 0, zs],
          giro: 180
        });
        objetos.push({
          tipo: 'cuerda',
          puntos: [anillo, [mt[0] * 0.5, (anillo[1] + mt[1]) / 2, (anillo[2] + mt[2]) / 2], mt, otra, [0.18, 0.5, -0.32], [0.32, 0.03, -0.55], [0.55, 0.03, -0.7], [0.4, 0.03, -0.95], [0.2, 0.03, -0.75]]
        });
        musc = {
          dorsal: true,
          biceps: 'claro',
          isquios: 'claro',
          brillo: 0.35
        };
      } else if (t.act === 'burpee') {
        pose = burpee(T);
        av = avBurpee(T);
        musc = {
          cuadriceps: true,
          pecho: 'claro',
          gluteos: 'claro',
          brillo: 0.3
        };
      } else if (t.act === 'remo') {
        pose = remo(T);
        var u = ciclo(T / 1.7),
          seat = pose.cadera[2];
        objetos.push({
          tipo: 'remoErg',
          p: [0, 0, 0],
          asiento: seat,
          mango: [0, (pose.manoI[1] + pose.manoD[1]) / 2, (pose.manoI[2] + pose.manoD[2]) / 2]
        });
        musc = {
          cuadriceps: true,
          dorsal: true,
          biceps: 'claro',
          brillo: 0.3
        };
        extra.push([0, 0.5, 1.1, 0.3]);
        extra.push([0, 0.3, -1.25, 0.1]);
      } else if (t.act === 'farmer') {
        pose = farmer(T);
        av = avFarmer(T);
        objetos.push({
          tipo: 'kettlebell',
          p: [pose.manoI[0], pose.manoI[1] + 0.02, pose.manoI[2]],
          giro: 90,
          s: 1.3
        });
        objetos.push({
          tipo: 'kettlebell',
          p: [pose.manoD[0], pose.manoD[1] + 0.02, pose.manoD[2]],
          giro: 90,
          s: 1.3
        });
        musc = {
          trapecio: true,
          abdomen: 'claro',
          brillo: 0.35
        };
        cara = {
          cejas: 'enojo',
          boca: 'dientes'
        };
      } else if (t.act === 'lunges') {
        pose = lunges(T);
        av = avLunges(T);
        objetos.push({
          tipo: 'saco',
          p: [0, pose.cadera[1] + 0.7, -0.07]
        });
        musc = {
          cuadriceps: true,
          gluteos: true,
          brillo: 0.35
        };
        cara = {
          cejas: 'enojo',
          boca: 'dientes'
        };
      } else if (t.act === 'wallballs') {
        pose = wallballs(T);
        objetos.push({
          tipo: 'diana',
          p: [0, 0, DIANA[2] + 0.035]
        });
        objetos.push({
          tipo: 'balonMed',
          p: balonWB(T, pose),
          giro: T * 200
        });
        musc = {
          cuadriceps: true,
          deltoides: true,
          gluteos: 'claro',
          brillo: 0.35
        };
        extra.push([0, 3.0, DIANA[2], 0.35]);
      } else if (t.act === 'meta') {
        // brazos arriba (la meta) y despues las manos en las rodillas, sin aire
        var kc = b.k(T, [10, 0.5], [10, 0.75]);
        var arriba = PS.depie(T, {});
        arriba.manoI = [-0.46, 2.0, 0.1];
        arriba.manoD = [0.46, 2.0, 0.1];
        arriba.codoI = [1, 0.3, -0.2];
        arriba.codoD = [1, 0.3, -0.2];
        var rodillas = {
          cadera: [0, 0.82, -0.12],
          tronco: [40, 0, 0],
          cabeza: [-30, 0, 0],
          manoI: [-0.2, 0.6, 0.2],
          manoD: [0.2, 0.6, 0.2],
          codoI: [0.6, 0, -1],
          codoD: [0.6, 0, -1],
          pieI: [-0.22, 0.115, 0.02],
          pieD: [0.22, 0.115, 0.02],
          rodillaI: [0.3, 0, 1],
          rodillaD: [0.3, 0, 1]
        };
        pose = PS.mezclar(arriba, rodillas, ease(kc));
        pose.tronco = [pose.tronco[0] + 3 * Math.sin(T * 7) * kc, 0, 0];
        PS.mirarCamara(pose, cam, 0.8 * (1 - kc) + 0.5 * kc);
        cara = PS.boca(abre, kc > 0.5 ? 'abierta' : 'dientes');
        cara.cejas = kc > 0.5 ? 'triste' : 'alzadas';
        musc = {
          cuadriceps: 'claro',
          dorsal: 'claro',
          brillo: 0.2
        };
      } else {
        // el debate: mira a la camara, la senala y pregunta
        pose = PS.depie(T, {
          gesto: 0.7
        });
        PS.mirarCamara(pose, cam, 0.95);
        PS.senalar(pose, cam, b.k(T, [11, 0.2], [11, 0.32]) * (1 - b.k(T, [11, 0.5], [11, 0.6])), 1);
        cara = PS.boca(abre, 'sonrisa');
        cara.cejas = 'alzadas';
      }
      if (t.act !== 'gancho' && t.act !== 'debate' && t.act !== 'meta' && t.act !== 'correr') {
        cara.cejas = 'enojo';
        if (cansado > 0.6 && !cara.boca) cara.boca = 'dientes';
      }
      if (abre > 0.08 && t.act !== 'gancho' && t.act !== 'debate' && t.act !== 'meta') {
        var cb = cara.boca;
        cara = PS.boca(abre, cb || 'sonrisa');
        cara.cejas = 'enojo';
      }
      cara.parpadeo = V.parpadeo(T);
      return {
        figuras: [{
          quien: 'tor',
          pose: pose,
          cara: cara,
          musc: musc,
          munequeras: MUNECAS
        }],
        objetos: objetos,
        encuadreExtra: extra,
        // window.HYROX_SIN_ARENA: Tor y su equipo sobre blanco (las laminas del e-book)
        escenario: global.HYROX_SIN_ARENA ? false : {
          tipo: 'arena',
          piso: t.piso,
          avance: av,
          luz: [0, 0]
        }
      };
    },
    lienzo: function (T, b, pr, info) {
      if (global.CAPAS_FUERA) return null;
      var r = [],
        i = tomaEn(T, b),
        t = TOMAS[i];
      // el sudor en las ultimas estaciones y en la meta
      if ((t.act === 'farmer' || t.act === 'lunges' || t.act === 'wallballs' || t.act === 'meta') && T > b.f(7, 0)) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
        key: "g",
        T: T,
        c: pr('cabeza', 0),
        v: 0.7
      }));
      // el musculo que trabaja, encendido
      if (t.act === 'push' || t.act === 'lunges') r.push(/*#__PURE__*/React.createElement(V.Halo, {
        key: "h",
        T: T,
        c: pr('m:cuadriceps', 0),
        r: 120,
        v: 0.8
      }));
      if (t.act === 'skierg' || t.act === 'pull') r.push(/*#__PURE__*/React.createElement(V.Halo, {
        key: "h",
        T: T,
        c: pr('m:dorsal', 0),
        r: 120,
        v: 0.8
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      // window.CAPAS_FUERA: sin el HUD ni los rotulos (las laminas del e-book de HYROX)
      if (global.CAPAS_FUERA) return null;
      var r = [],
        i = tomaEn(T, b),
        t = TOMAS[i],
        j = t.en[0];
      // el titulo del gancho y el formato
      r.push(/*#__PURE__*/React.createElement("div", {
        key: "t0",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: 1 - b.k(T, [0, 0.9], [1, 0.02])
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "\xBFUN *HYROX*?",
        y: 250,
        s: 1.1,
        cuando: b.f(0, 0.04)
      })));
      if (j === 1) {
        var k1 = b.k(T, [1, 0.46], [1, 0.52]);
        if (k1 < 1) r.push(/*#__PURE__*/React.createElement("div", {
          key: "t1",
          style: {
            position: 'absolute',
            inset: 0,
            opacity: 1 - k1
          }
        }, /*#__PURE__*/React.createElement(E3.Rot, {
          T: T,
          text: "*8 KM* + 8 ESTACIONES",
          y: 250,
          s: 0.95,
          cuando: b.f(1, 0.04)
        })));
        if (k1 > 0) r.push(/*#__PURE__*/React.createElement("div", {
          key: "t2",
          style: {
            position: 'absolute',
            inset: 0
          }
        }, /*#__PURE__*/React.createElement(E3.Rot, {
          T: T,
          text: "*1 KM* ANTES DE CADA ESTACI\xD3N",
          y: 250,
          s: 0.85,
          cuando: b.f(1, 0.5)
        })));
      }
      // el marcador desde el formato; la estacion que toca (en la carrera ya muestra la que viene)
      var n = j < 2 ? 1 : Math.min(8, j - 1);
      var kEst = j >= 2 && j <= 9 ? b.k(T, [j, j === 2 ? 0 : CORRE], [j + 1, 0]) : j < 2 ? 0 : 1;
      if (j >= 1) r.push(/*#__PURE__*/React.createElement(Marcador, {
        key: "m",
        T: T,
        cuando: b.f(1, 0.02),
        n: n,
        k: kEst
      }));
      // otro kilometro (el ultimo antes de los wall balls)
      if (j >= 3 && j <= 9 && T < b.f(j, CORRE)) r.push(/*#__PURE__*/React.createElement("div", {
        key: 'ok' + j,
        style: {
          position: 'absolute',
          inset: 0
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: j === 9 ? '*ÚLTIMO* KILÓMETRO' : 'OTRO *KILÓMETRO*',
        y: 250,
        s: 0.95,
        cuando: b.f(j, 0.0) + 0.02,
        tono: j === 9 ? 'verde' : null
      })));
      // la etiqueta y la ficha de la estacion
      if (j >= 2 && j <= 9) {
        var e = EST[j],
          c0 = b.f(j, j === 2 ? 0.02 : CORRE + 0.01);
        if (T >= c0) {
          r.push(/*#__PURE__*/React.createElement(Etiqueta, {
            key: 'e' + j,
            T: T,
            cuando: c0,
            num: '0' + e.n,
            nombre: e.nombre,
            y: 250
          }));
          var txt = e.dist;
          if (j === 9 && T > b.f(9, 0.3)) txt = Math.min(100, Math.round(100 * b.k(T, [9, 0.3], [9, 0.97]))) + ' / 100';
          r.push(/*#__PURE__*/React.createElement(Ficha, {
            key: 'f' + j,
            T: T,
            cuando: c0 + 0.15,
            text: txt,
            color: e.ficha || (j === 9 && T > b.f(9, 0.96) ? 'verde' : null),
            y: 356
          }));
        }
      }
      // 8 de 8: la meta con confeti
      if (j === 10) {
        r.push(/*#__PURE__*/React.createElement("svg", {
          key: "conf",
          width: 1080,
          height: 1920,
          style: {
            position: 'absolute',
            left: 0,
            top: 0,
            overflow: 'visible',
            pointerEvents: 'none'
          }
        }, /*#__PURE__*/React.createElement(V.Confeti, {
          T: T,
          desde: b.f(10, 0.0)
        })));
        r.push(/*#__PURE__*/React.createElement("div", {
          key: "meta",
          style: {
            position: 'absolute',
            inset: 0
          }
        }, /*#__PURE__*/React.createElement(E3.Rot, {
          T: T,
          text: "*8 DE 8* \xA1META!",
          y: 250,
          s: 1.05,
          cuando: b.f(10, 0.02),
          tono: "verde"
        })));
      }
      if (j === 11) r.push(/*#__PURE__*/React.createElement("div", {
        key: "deb",
        style: {
          position: 'absolute',
          inset: 0
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "\xBFTE LE *MIDES*?",
        y: 250,
        s: 1.1,
        cuando: b.f(11, 0.04)
      })));
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, r);
    },
    sobre: function (T, b, pr) {
      if (global.CAPAS_FUERA || !b.entre(T, [11, 0.2], [11, 0.62])) return null;
      var c = pr('manoD', 0);
      return /*#__PURE__*/React.createElement("svg", {
        width: 1080,
        height: 1920,
        style: {
          position: 'absolute',
          left: 0,
          top: 0,
          overflow: 'visible'
        }
      }, /*#__PURE__*/React.createElement(PS.Toque, {
        T: T,
        cuando: b.f(11, 0.32),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 3.6,
      pregunta: '¿QUIERES VER MÁS?',
      vo: '¿Quieres ver más videos similares?'
    },
    cierreVo: 'Sígueme para más contenido.'
  });
})(window);
