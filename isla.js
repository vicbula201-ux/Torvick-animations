/* GENERADO por compilar.js desde isla.jsx — no editar a mano. */
/* ============================================================
   COMO SOBREVIVIR EN UNA ISLA PARADISIACA — plano secuencia (PS)
   Tor naufraga en una isla chiquita: el agua (cocos), el fuego, la proteina (pesca
   con lanza y cangrejos), el amigo para no volverse loco (una pelota con cara: la
   parodia de la pelicula, sin copiar su dibujo), el entreno con lo que hay, el caso
   real de Alexander Selkirk y el rescate el dia 365, con barba y mamadisimo.
   Evidencia:
   - Kalman DS, Feldman S, Krieger DR, Bloomer RJ. Comparison of coconut water and a
     carbohydrate-electrolyte sport drink on measures of hydration and physical
     performance in exercise-trained men. J Int Soc Sports Nutr. 2012;9:1. El agua de
     coco rehidrato igual que la bebida deportiva (12 hombres; financiado por una marca
     de agua de coco).
   - Alexander Selkirk vivio solo 4 anos y 4 meses (1704-1709) en las islas Juan
     Fernandez (Chile). Woodes Rogers, A Cruising Voyage Round the World (1712): cuando
     se le acabo la polvora, cazaba las cabras corriendo ("by speed of foot").
   - "Sin agua no duras mas de unos dias": la regla de supervivencia (de 3 a 5 dias,
     segun el calor y el esfuerzo), no un estudio.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var V = global.V,
    E3 = global.E3,
    PS = global.PS,
    P = global.P,
    N = global.N;
  var Easing = global.Easing,
    clamp = global.clamp;
  var A = global.REELS.ayudas;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";
  var FUEGO = [1.05, 0, 0.35],
    WILSON = [-0.75, 0.115, 0.55],
    RAMA = [0.25, 0, -0.75],
    ORILLA = 3.35;
  var ZONA_TARJETA = [70, 640, 1010, 1330];
  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 3.6,
    vo: '¿Cómo sobrevivirías un año solo en una isla paradisíaca?'
  }, {
    nombre: 'Agua',
    dur: 7.2,
    vo: 'Primero, el agua: sin agua no duras más de unos días. Abre cocos: su agua hidrata casi igual que una bebida deportiva.'
  }, {
    nombre: 'Fuego',
    dur: 4.0,
    vo: 'Después, el fuego: para hervir agua, cocinar y pasar la noche.'
  }, {
    nombre: 'Comida',
    dur: 3.6,
    vo: 'Para la proteína, pesca con una lanza y caza cangrejos.'
  }, {
    nombre: 'Wilson',
    dur: 5.0,
    vo: 'Lo más difícil es la soledad. Así que te consigues un amigo... Wilson.'
  }, {
    nombre: 'Entreno',
    dur: 5.4,
    vo: 'Y entrenas con lo que hay: dominadas en una rama, troncos al hombro y sprints en la arena.'
  }, {
    nombre: 'Selkirk',
    dur: 8.0,
    vo: 'No es tan loco: Alexander Selkirk vivió más de cuatro años solo en una isla de Chile. Cuando se le acabó la pólvora, cazaba cabras corriendo.'
  }, {
    nombre: 'Rescate',
    dur: 5.6,
    vo: 'Día trescientos sesenta y cinco: te rescatan. Sales mamadísimo... pero no te vas sin Wilson.'
  }, {
    nombre: 'Debate final',
    dur: 3.6,
    vo: '¿Tú cuántos días aguantarías? Te leo en los comentarios.'
  }];

  /* ---------------- el dia (y la barba) en cada momento ---------------- */
  var DIAS = [[[0, 0], 1], [[0, 1], 1], [[1, 1], 3], [[2, 1], 12], [[3, 1], 30], [[4, 1], 60], [[5, 1], 150], [[6, 1], 300], [[7, 0.3], 365]];
  function diaEn(T, b) {
    for (var i = 1; i < DIAS.length; i++) {
      var a = b.de(DIAS[i - 1][0]),
        c = b.de(DIAS[i][0]);
      if (T <= c) return DIAS[i - 1][1] + (DIAS[i][1] - DIAS[i - 1][1]) * Easing.easeInOutSine(clamp((T - a) / Math.max(0.01, c - a), 0, 1));
    }
    return 365;
  }
  function barbaEn(dia) {
    return clamp(Math.pow((dia - 1) / 220, 0.8), 0, 1);
  }

  /* ---------------- poses ---------------- */
  function depie(T, x, z, gesto) {
    return PS.depie(T, {
      x: x || 0,
      z: z || 0,
      gesto: gesto || 0
    });
  }
  function tendido(x, z) {
    // boca abajo en la arena (llega a la orilla)
    return {
      cadera: [x, 0.19, z],
      tronco: [88, 0, 0],
      cabeza: [-30, 0, 0],
      manoI: [x - 0.45, 0.07, z + 0.95],
      manoD: [x + 0.45, 0.07, z + 0.95],
      codoI: [0.6, 0, -0.3],
      codoD: [0.6, 0, -0.3],
      pieI: [x - 0.15, 0.09, z - 0.95],
      pieD: [x + 0.15, 0.09, z - 0.95],
      rodillaI: [0, -1, 0],
      rodillaD: [0, -1, 0],
      pies: [80, 80],
      _libre: true
    };
  }
  function rodillas(x, z, extra) {
    // arrodillado
    return Object.assign({
      cadera: [x, 0.62, z],
      tronco: [14, 0, 0],
      cabeza: [10, 0, 0],
      pieI: [x - 0.16, 0.1, z - 0.45],
      pieD: [x + 0.16, 0.1, z - 0.45],
      rodillaI: [0, -0.4, 1],
      rodillaD: [0, -0.4, 1],
      manoI: [x - 0.3, 0.6, z + 0.15],
      manoD: [x + 0.3, 0.6, z + 0.15],
      codoI: [0.3, 0, -1],
      codoD: [0.3, 0, -1],
      pies: [70, 70]
    }, extra || {});
  }
  function colgado(k) {
    // en la rama: k 0 abajo .. 1 la barbilla sobre la rama
    var e = clamp(k, 0, 1),
      x = RAMA[0],
      z = RAMA[2],
      alto = 2.4,
      cy = alto - 1.32 + 0.5 * e;
    return {
      cadera: [x, cy, z],
      tronco: [-4, 0, 0],
      cabeza: [6, 0, 0],
      manoI: [x - 0.34, alto, z + 0.02],
      manoD: [x + 0.34, alto, z + 0.02],
      codoI: [1, -0.6, -0.2],
      codoD: [1, -0.6, -0.2],
      pieI: [x - 0.1, cy - 0.8, z - 0.14],
      pieD: [x + 0.1, cy - 0.8, z - 0.14],
      rodillaI: [0.05, 0, 1],
      rodillaD: [0.05, 0, 1],
      pies: [40, 40],
      _libre: true
    };
  }
  function sentadillaTronco(T, k) {
    // el tronco en los hombros (k 0 arriba .. 1 abajo)
    var e = Easing.easeInOutSine(clamp(k, 0, 1)),
      cy = 1.0 - 0.36 * e;
    return {
      cadera: [0, cy, -0.05 - 0.12 * e],
      tronco: [6 + 26 * e, 0, 0],
      cabeza: [-6 - 10 * e, 0, 0],
      pieI: [-0.24, 0.115, 0.0],
      pieD: [0.24, 0.115, 0.0],
      rodillaI: [0.3, 0, 1],
      rodillaD: [0.3, 0, 1],
      manoI: [-0.5, cy + 0.72 - 0.05 * e, -0.12 - 0.1 * e],
      manoD: [0.5, cy + 0.72 - 0.05 * e, -0.12 - 0.1 * e],
      codoI: [0.6, -0.6, -0.5],
      codoD: [0.6, -0.6, -0.5]
    };
  }
  function correrX(T, x0, x1, u) {
    // sprint de x0 a x1 por la arena (z fijo), mirando hacia donde va
    var p = global.TOR3D.correr(T * 2.6, {
      x: 0,
      z: 0,
      largo: 0.34,
      alto: 0.3
    });
    return PS.girar(p, x1 > x0 ? 90 : -90, x0 + (x1 - x0) * u, 0.9);
  }
  function saluda(T) {
    // las dos manos arriba (el barco)
    var p = depie(T),
      w = Math.sin(T * 9);
    p.manoI = [-0.55 + 0.1 * w, 2.15, 0.1];
    p.manoD = [0.55 - 0.1 * w, 2.15, 0.1];
    p.codoI = [1, 0, 0];
    p.codoD = [1, 0, 0];
    return p;
  }
  function conWilson(T, flex) {
    // Wilson en el brazo izquierdo; flex 0..1 el derecho saca biceps
    var p = depie(T),
      e = clamp(flex || 0, 0, 1);
    p.manoI = [-0.12, 1.32, 0.34];
    p.codoI = [0.6, -0.4, -0.6];
    p.manoD = E3.lerp3([0.33, 0.86, 0.06], [0.7, 1.95, 0.1], e);
    p.codoD = E3.lerp3([0.35, 0.2, -1], [0.5, -1, 0.05], e);
    return p;
  }
  function pose(T, b) {
    // 0 llega a la orilla y se levanta
    if (T < b.f(0, 0.35)) return tendido(0, 1.6);
    if (T < b.f(0, 0.6)) return PS.mezclar(tendido(0, 1.6), rodillas(0, 0.9), b.k(T, [0, 0.35], [0, 0.6], Easing.easeInOutSine));
    if (T < b.f(0, 0.85)) return PS.mezclar(rodillas(0, 0.9), depie(T, 0, 0.6), b.k(T, [0, 0.6], [0, 0.85], Easing.easeInOutSine));
    if (T < b.f(1, 0.25)) {
      var p0 = depie(T, 0, 0.6);
      p0.cabeza = [4, 45 * Math.sin(T * 1.6), 0];
      return p0;
    }
    // 1 abre un coco y toma
    if (T < b.f(1, 0.45)) return PS.mezclar(depie(T, 0, 0.6), rodillas(0, 0.6), b.k(T, [1, 0.25], [1, 0.35], Easing.easeInOutSine));
    if (T < b.f(1, 0.6)) return PS.mezclar(rodillas(0, 0.6), depie(T, 0, 0.6), b.k(T, [1, 0.45], [1, 0.6], Easing.easeInOutSine));
    if (T < b.f(2, 0.05)) {
      var p1 = depie(T, 0, 0.6);
      var tm = b.k(T, [1, 0.62], [1, 0.75]);
      p1.manoD = E3.lerp3(p1.manoD, [0.12, 1.62, 0.92], tm);
      p1.codoD = [0.5, -0.7, -0.3];
      return p1;
    }
    // 2 frota los palos al lado del fuego
    if (T < b.f(2, 0.15)) return PS.mezclar(depie(T, 0, 0.6), rodillas(FUEGO[0] - 0.55, FUEGO[2]), b.k(T, [2, 0.05], [2, 0.15], Easing.easeInOutSine));
    if (T < b.f(3, 0.05)) {
      var fr = 0.06 * Math.sin(T * 18) * (1 - b.k(T, [2, 0.6], [2, 0.7]));
      return rodillas(FUEGO[0] - 0.55, FUEGO[2], {
        tronco: [24, 30, 0],
        manoI: [FUEGO[0] - 0.22 + fr, 0.42, FUEGO[2] + 0.12],
        manoD: [FUEGO[0] - 0.18 - fr, 0.46, FUEGO[2] + 0.02],
        codoI: [0.6, 0, -1],
        codoD: [0.6, 0, -1]
      });
    }
    // 3 pesca en la orilla con la lanza (dos golpes) y agarra un cangrejo
    if (T < b.f(3, 0.2)) return PS.caminar(T, [FUEGO[0] - 0.55, FUEGO[2]], [0, ORILLA - 0.55], b.k(T, [3, 0.05], [3, 0.2]));
    if (T < b.f(4, 0.05)) {
      var g = b.k(T, [3, 0.2], [3, 0.7]) * 2,
        f = g - Math.floor(g),
        ab = f < 0.25 ? Easing.easeInCubic(f / 0.25) : 1 - Easing.easeInOutSine((f - 0.25) / 0.75);
      var p3 = depie(T, 0, ORILLA - 0.55);
      p3.tronco = [18 + 12 * ab, 0, 0];
      p3.manoD = [0.12, 1.45 - 0.45 * ab, ORILLA - 0.3 + 0.3 * ab];
      p3.manoI = [-0.05, 1.15 - 0.4 * ab, ORILLA - 0.1 + 0.3 * ab];
      p3.codoI = [0.4, -0.3, -1];
      p3.codoD = [0.4, -0.3, -1];
      return p3;
    }
    // 4 solo; encuentra la pelota, le pinta la cara y la abraza
    if (T < b.f(4, 0.2)) return PS.caminar(T, [0, ORILLA - 0.55], [WILSON[0] + 0.15, WILSON[2] - 0.55], b.k(T, [4, 0.05], [4, 0.2]));
    if (T < b.f(4, 0.62)) return rodillas(WILSON[0] + 0.15, WILSON[2] - 0.45, {
      manoD: [WILSON[0] + 0.05 + 0.04 * Math.sin(T * 12), 0.2, WILSON[2] + 0.05],
      codoD: [0.4, 0, -1],
      manoI: [WILSON[0] - 0.12, 0.14, WILSON[2]]
    });
    if (T < b.f(5, 0.0)) return PS.mezclar(rodillas(WILSON[0] + 0.15, WILSON[2] - 0.45), conWilson(T, 0), b.k(T, [4, 0.62], [4, 0.8], Easing.easeInOutSine));
    // 5 entrena: dominadas en la rama, el tronco al hombro y sprints
    if (T < b.f(5, 0.06)) return PS.mezclar(conWilson(T, 0), colgado(0), b.k(T, [5, 0.0], [5, 0.06], Easing.easeOutCubic));
    if (T < b.f(5, 0.34)) return colgado(PS.rep(b.k(T, [5, 0.06], [5, 0.34]) * 2));
    if (T < b.f(5, 0.4)) return PS.mezclar(colgado(0), sentadillaTronco(T, 0), b.k(T, [5, 0.34], [5, 0.4], Easing.easeInOutSine));
    if (T < b.f(5, 0.7)) return sentadillaTronco(T, PS.rep(b.k(T, [5, 0.4], [5, 0.7]) * 2));
    if (T < b.f(5, 0.76)) return PS.mezclar(sentadillaTronco(T, 0), correrX(T, -1.6, 1.6, 0), b.k(T, [5, 0.7], [5, 0.76], Easing.easeInOutSine));
    // sprints de un lado al otro (sigue en la escena de Selkirk)
    if (T < b.f(7, 0.0)) {
      var s = b.k(T, [5, 0.76], [7, 0.0]) * 3.2,
        n = Math.floor(s),
        u = s - n;
      return n % 2 === 0 ? correrX(T, -1.6, 1.6, u) : correrX(T, 1.6, -1.6, u);
    }
    // 7 el barco: saluda; despues agarra a Wilson y saca biceps
    if (T < b.f(7, 0.08)) return PS.mezclar(correrX(T, 1.6, -1.6, 1), PS.girar(saluda(T), 180, 0, 0), b.k(T, [7, 0.0], [7, 0.08], Easing.easeInOutSine));
    if (T < b.f(7, 0.5)) return PS.girar(saluda(T), 180, 0, 0);
    if (T < b.f(7, 0.6)) return PS.mezclar(PS.girar(saluda(T), 180, 0, 0), conWilson(T, 0), b.k(T, [7, 0.5], [7, 0.6], Easing.easeInOutSine));
    if (T < b.f(8, 0.0)) return conWilson(T, b.k(T, [7, 0.6], [7, 0.75], Easing.easeOutBack) * (1 - b.k(T, [7, 0.95], [8, 0.1])));
    // 8 le habla a la camara con Wilson
    return conWilson(T, 0);
  }
  PS.video({
    id: 'isla',
    titulo: 'Cómo sobrevivir en una isla paradisíaca (plano secuencia)',
    escenas: ESCENAS,
    claves: {
      isla: 'amarillo',
      agua: 'amarillo',
      cocos: 'verde',
      fuego: 'rojo',
      noche: 'amarillo',
      proteína: 'amarillo',
      lanza: 'amarillo',
      soledad: 'rojo',
      amigo: 'verde',
      wilson: 'amarillo',
      rama: 'amarillo',
      troncos: 'amarillo',
      sprints: 'amarillo',
      selkirk: 'amarillo',
      cabras: 'amarillo',
      rescatan: 'verde',
      mamadísimo: 'verde',
      días: 'amarillo'
    },
    camara: [[[0, 0], {
      az: 0,
      el: 34,
      dist: 9.0,
      y: 0.4,
      dx: 0,
      dz: 1.2
    }], [[0, 0.8], {
      az: 10,
      el: 10,
      dist: 5.6,
      y: 1.05,
      dx: 0,
      dz: 0.6
    }], [[1, 0.5], {
      az: 24,
      el: 6,
      dist: 4.6,
      y: 1.2,
      dx: 0,
      dz: 0.6
    }], [[2, 0.4], {
      az: 44,
      el: 8,
      dist: 4.6,
      y: 0.8,
      dx: 0.6,
      dz: 0.4
    }], [[3, 0.5], {
      az: 100,
      el: 6,
      dist: 4.8,
      y: 1.0,
      dx: 0,
      dz: ORILLA - 0.5
    }], [[4, 0.4], {
      az: -20,
      el: 10,
      dist: 4.4,
      y: 0.8,
      dx: WILSON[0],
      dz: WILSON[2] - 0.2
    }], [[5, 0.2], {
      az: 20,
      el: 4,
      dist: 5.6,
      y: 1.6,
      dx: RAMA[0],
      dz: RAMA[2]
    }], [[5, 0.55], {
      az: 34,
      el: 6,
      dist: 5.4,
      y: 1.2,
      dx: 0,
      dz: 0
    }], [[6, 0.4], {
      az: 8,
      el: 8,
      dist: 7.6,
      y: 1.1,
      dx: 0,
      dz: 0.9
    }], [[7, 0.3], {
      az: 12,
      el: 9,
      dist: 6.6,
      y: 1.4,
      dx: -0.2,
      dz: -1.2
    }], [[7, 0.7], {
      az: 18,
      el: 6,
      dist: 5.4,
      y: 1.4,
      dx: 0,
      dz: -0.4
    }], [[8, 0.4], {
      az: 20,
      el: 4,
      dist: 4.4,
      y: 1.35,
      dx: 0,
      dz: 0
    }], [[8, 1], {
      az: 24,
      el: 4,
      dist: 4.2,
      y: 1.35,
      dx: 0,
      dz: 0
    }]],
    libre: [[[0, 0], [0, 0.6]]],
    golpes: [[1, 0.45], [7, 0.66], [8, 0.74]],
    zona: function (T, b) {
      if (b.entre(T, [1, 0.0], [7, 0.0]) || b.entre(T, [8, 0.25], [8, 1.01])) return ZONA_TARJETA;
      return PS.ZONA;
    },
    vista: function (T, b, cam, ex) {
      var abre = ex ? ex.abre : 0,
        p = pose(T, b),
        dia = diaEn(T, b);
      var cara = PS.boca(abre, 'sonrisa'),
        musc = null;
      if (T < b.f(1, 0)) {
        cara = PS.boca(abre, 'o');
        cara.ojos = T < b.f(0, 0.4) ? 'cerrados' : 'grandes';
      }
      if (b.entre(T, [4, 0.0], [4, 0.35])) {
        cara = PS.boca(abre, 'triste');
        cara.cejas = 'triste';
      }
      if (b.entre(T, [5, 0.06], [7, 0.0])) musc = {
        dorsal: true,
        biceps: true,
        cuadriceps: true,
        gluteos: true,
        brillo: 0.3
      };
      if (b.entre(T, [7, 0.6], [8, 0.0])) {
        musc = {
          biceps: true,
          pecho: true,
          abdomen: true,
          brillo: 0.5
        };
        cara = PS.boca(abre, 'sonrisa');
        cara.ojos = 'grandes';
      }
      if (T > b.f(8, 0)) PS.senalar(p, cam, b.k(T, [8, 0.55], [8, 0.72]) * (1 - b.k(T, [8, 0.88], [8, 1])), 1);
      var mira = T > b.f(8, 0) || b.entre(T, [7, 0.6], [8, 0]) || b.entre(T, [4, 0.6], [5, 0]) ? 1 : b.entre(T, [5, 0.7], [7, 0]) ? 0 : 0.4;
      PS.mirarCamara(p, cam, mira);
      var J = global.TOR3D.esqueleto(p),
        mD = J.manoD,
        mI = J.manoI;
      var objs = [{
        tipo: 'fogata',
        p: FUEGO,
        T: T,
        llama: b.k(T, [2, 0.55], [2, 0.75]),
        brillo: b.entre(T, [2, 0.5], [3, 0.15])
      }];
      // el coco: en el piso, en la mano, abierto, en la boca
      if (b.entre(T, [1, 0.25], [2, 0.08])) {
        var enMano = T > b.f(1, 0.38),
          abierto = T > b.f(1, 0.47);
        objs.push({
          tipo: 'coco',
          p: enMano ? [mD.x, mD.y + 0.02, mD.z + 0.04] : [0.15, 0.09, 1.0],
          abierto: abierto
        });
      }
      // la lanza (y el pez cuando lo saca), el cangrejo que pasa
      if (b.entre(T, [3, 0.2], [4, 0.08])) {
        var dir = mD.clone().sub(mI).normalize(),
          punta = mD.clone().add(dir.clone().multiplyScalar(0.75)),
          cola = mI.clone().sub(dir.clone().multiplyScalar(0.45));
        objs.push({
          tipo: 'lanza',
          de: [cola.x, cola.y, cola.z],
          a: [punta.x, punta.y, punta.z]
        });
        if (T > b.f(3, 0.48)) objs.push({
          tipo: 'pez',
          p: [punta.x, punta.y + 0.02, punta.z],
          giro: 90,
          ladea: 20 * Math.sin(T * 14)
        });
        var cx = -1.2 + 1.8 * b.k(T, [3, 0.25], [3, 0.95]);
        objs.push({
          tipo: 'cangrejo',
          p: [cx, 0, ORILLA - 0.9 + 0.05 * Math.sin(T * 8)],
          giro: 90
        });
      }
      // Wilson: en la arena, en el brazo, al lado de la rama mirando el entreno, y en el brazo al final
      var w = WILSON.slice(),
        wg = 0;
      if (T > b.f(4, 0.7) && T < b.f(5, 0.03)) {
        w = [mI.x + 0.05, mI.y + 0.04, mI.z + 0.06];
        wg = -20;
      } else if (T >= b.f(5, 0.03) && T < b.f(7, 0.55)) w = [-0.85, 0.115, -0.2];else if (T >= b.f(7, 0.55)) {
        w = [mI.x + 0.05, mI.y + 0.04, mI.z + 0.06];
        wg = -20;
      }
      objs.push({
        tipo: 'pelota',
        id: 'wilson',
        p: w,
        giro: wg,
        pinta: b.k(T, [4, 0.25], [4, 0.6])
      });
      // la rama y el tronco
      objs.push({
        tipo: 'rama',
        p: RAMA,
        alto: 2.4
      });
      if (b.entre(T, [5, 0.34], [5, 0.76])) {
        var h = (J.manoI.y + J.manoD.y) / 2 + 0.06,
          zt = (J.manoI.z + J.manoD.z) / 2 - 0.04;
        objs.push({
          tipo: 'tronco',
          de: [-0.75, h, zt],
          a: [0.75, h, zt]
        });
      } else objs.push({
        tipo: 'tronco',
        de: [0.9, 0.1, -0.9],
        a: [1.9, 0.1, -0.6]
      });
      // el SOS en la arena (desde el entreno) y el barco del rescate
      objs.push({
        tipo: 'sos',
        p: [0.2, 0, 1.75],
        s: 0.62,
        k: b.k(T, [5, 0.0], [6, 0.9])
      });
      if (T > b.f(6, 0.8)) {
        var ba = b.k(T, [6, 0.8], [7, 0.6], Easing.easeOutCubic);
        objs.push({
          tipo: 'barco',
          p: [-4 + 3.5 * ba, 0, -16 + 8 * ba],
          s: 1.6,
          giro: 60
        });
      }
      return {
        figuras: [{
          quien: 'tor',
          pose: p,
          musc: musc,
          cara: cara,
          barba: barbaEn(dia)
        }],
        objetos: objs,
        escenario: 'isla'
      };
    },
    lienzo: function (T, b, pr) {
      var r = [];
      // la noche del fuego
      var n = b.k(T, [2, 0.35], [2, 0.6]) * (1 - b.k(T, [3, 0.05], [3, 0.25]));
      if (n > 0.01) r.push(/*#__PURE__*/React.createElement("rect", {
        key: "noche",
        x: 0,
        y: 0,
        width: 1080,
        height: 1920,
        fill: C.INK,
        opacity: (0.45 * n).toFixed(3)
      }));
      var ll = b.k(T, [2, 0.55], [2, 0.75]) * (1 - b.k(T, [3, 0.05], [3, 0.25]));
      if (ll > 0.01) r.push(/*#__PURE__*/React.createElement(V.Halo, {
        key: "fuego",
        T: T,
        c: pr([FUEGO[0], 0.35, FUEGO[2]]),
        r: 150,
        v: ll,
        opacidad: 0.35
      }));
      if (b.entre(T, [2, 0.15], [2, 0.6])) r.push(/*#__PURE__*/React.createElement(V.Humo, {
        key: "humo",
        T: T,
        c: pr([FUEGO[0], 0.3, FUEGO[2]]),
        v: b.k(T, [2, 0.2], [2, 0.4]),
        alto: 160
      }));
      if (b.entre(T, [5, 0.06], [5, 0.7])) r.push(/*#__PURE__*/React.createElement("g", {
        key: "br"
      }, E3.brilla(T, pr, ['dorsalI', 'dorsalD'], 0.7, true, 70)));
      if (b.entre(T, [5, 0.76], [7, 0.0])) r.push(/*#__PURE__*/React.createElement(V.Lineas, {
        key: "lin",
        T: T,
        c: pr('cadera'),
        v: 1,
        dir: [1, 0]
      }));
      if (b.entre(T, [7, 0.55], [8, 0.4])) r.push(/*#__PURE__*/React.createElement(V.Confeti, {
        key: "cf",
        T: T,
        desde: b.f(7, 0.6),
        v: 1 - b.k(T, [8, 0.2], [8, 0.4])
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [],
        dia = Math.round(diaEn(T, b));
      var tit = 1 - b.k(T, [0, 0.85], [1, 0.05]);
      if (tit > 0.01) r.push(/*#__PURE__*/React.createElement("div", {
        key: "tit",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: tit
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "SOBREVIVIR EN UNA *ISLA*",
        y: 300,
        s: 1.05,
        cuando: b.f(0, 0.05)
      })));
      r.push(/*#__PURE__*/React.createElement(PS.Pastilla, {
        key: "dia",
        T: T,
        cuando: b.f(0, 0.4),
        label: "D\xCDA",
        valor: dia,
        color: dia >= 365 ? 'verde' : 'amarillo',
        pulso: b.f(7, 0.3)
      }));
      // agua: la regla y el estudio
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p1",
        T: T,
        cuando: b.f(1, 0.04),
        hasta: b.f(1, 0.5),
        n: "1",
        titulo: "EL AGUA",
        sub: "SIN AGUA, SOLO UNOS D\xCDAS",
        color: "rojo",
        sombra: "rojo"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e1",
        T: T,
        cuando: b.f(1, 0.52),
        hasta: b.f(1, 0.98),
        autor: "Kalman y col., 2012",
        detalle: "Agua de coco \u2248 bebida deportiva",
        sombra: "verde"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p2",
        T: T,
        cuando: b.f(2, 0.04),
        hasta: b.f(2, 0.97),
        n: "2",
        titulo: "EL FUEGO",
        sub: "HERVIR, COCINAR, LA NOCHE"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p3",
        T: T,
        cuando: b.f(3, 0.04),
        hasta: b.f(3, 0.97),
        n: "3",
        titulo: "LA PROTE\xCDNA",
        sub: "PESCADO Y CANGREJOS"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p4",
        T: T,
        cuando: b.f(4, 0.04),
        hasta: b.f(4, 0.62),
        n: "4",
        titulo: "UN AMIGO",
        sub: "LA SOLEDAD ES LO M\xC1S DIF\xCDCIL"
      }));
      if (b.entre(T, [4, 0.6], [5, 0.1])) {
        var cw = pr([WILSON[0], 0.4, WILSON[2]]);
        r.push(/*#__PURE__*/React.createElement(E3.Rot, {
          key: "wil",
          T: T,
          text: "*WILSON*",
          y: 300,
          s: 1.2,
          cuando: b.f(4, 0.66)
        }));
      }
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p5",
        T: T,
        cuando: b.f(5, 0.04),
        hasta: b.f(5, 0.97),
        n: "5",
        titulo: "ENTRENA CON LO QUE HAY",
        sub: "RAMA, TRONCO Y ARENA"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e2",
        T: T,
        cuando: b.f(6, 0.04),
        hasta: b.f(6, 0.55),
        etiqueta: "CASO REAL",
        autor: "Alexander Selkirk",
        detalle: "4 a\xF1os y 4 meses solo en una isla de Chile"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e3",
        T: T,
        cuando: b.f(6, 0.57),
        hasta: b.f(6, 0.98),
        etiqueta: "SU RESCATADOR, 1712",
        autor: "Cazaba cabras corriendo",
        detalle: "cuando se le acab\xF3 la p\xF3lvora"
      }));
      if (b.entre(T, [7, 0.25], [8, 0.2])) r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "res",
        T: T,
        cuando: b.f(7, 0.3),
        hasta: b.f(8, 0.15),
        text: "\xA1RESCATADO!",
        px: 116,
        y: 520,
        color: "verde"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(8, 0.28),
        pregunta: "\xBFCU\xC1NTO AGUANTAR\xCDAS?",
        a: {
          text: 'UNA SEMANA',
          color: 'amarillo'
        },
        b: {
          text: 'UN AÑO',
          color: 'verde'
        }
      }));
      if (T > b.f(1, 0.45)) A.sonido('golpe', b.f(1, 0.45));
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, r);
    },
    sobre: function (T, b, pr) {
      if (!b.entre(T, [8, 0.6], [9, 0])) return null;
      var c = pr('manoD');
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
        cuando: b.f(8, 0.72),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CUÁNTO AGUANTARÍAS?',
      vo: 'Compártelo con quien se iría contigo a la isla.'
    },
    cierreVo: 'Sígueme para más contenido.'
  });
})(window);
