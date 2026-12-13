/* GENERADO por compilar.js desde primer-muscle-up.jsx — no editar a mano. */
/* ============================================================
   ¿COMO LOGRAR TU PRIMER MUSCLE UP? — plano secuencia (PS) en el parque
   Tor se queda trabado en la barra; despues: la base (unas ocho dominadas y diez
   fondos bien hechos, la recomendacion habitual de los entrenadores de calistenia,
   no un estudio), las dominadas explosivas hasta el pecho, el agarre falso (la
   muneca arriba de la barra), la pasada en una barra baja con los pies en el piso
   y, al final, el muscle up entero.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var V = global.V,
    E3 = global.E3,
    PS = global.PS,
    P = global.P;
  var Easing = global.Easing,
    clamp = global.clamp;
  var A = global.REELS.ayudas;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";
  var BY = 2.45; // la barra alta
  var XB = 1.6,
    BL = 1.3; // la barra baja (la pasada con los pies en el piso)
  var ZONA_TARJETA = [70, 640, 1010, 1330];
  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 3.0,
    vo: '¿Quieres lograr tu primer muscle up? Mira este video.'
  }, {
    nombre: 'La base',
    dur: 3.8,
    vo: 'Primero domina la base. Haz unas 8 dominadas completas y 10 fondos bien hechos.'
  }, {
    nombre: 'Explosivas',
    dur: 3.8,
    vo: 'Paso 1. Dominadas explosivas. Asegúrate que el pecho toque la barra.'
  }, {
    nombre: 'Agarre falso',
    dur: 3.4,
    vo: 'Paso 2. Agarre falso. Asegúrate que la muñeca esté arriba de la barra.'
  }, {
    nombre: 'La pasada',
    dur: 4.4,
    vo: 'Paso 3. Practica la pasada en una barra baja, con los pies en el piso.'
  }, {
    nombre: 'Todo junto',
    dur: 3.6,
    vo: 'Una vez domines los tres pasos, júntalo todo. Jala fuerte, pasa el pecho y empuja.'
  }, {
    nombre: 'Debate final',
    dur: 3.8,
    vo: '¿Y a ti ya te sale el muscle up o todavía no? Te leo en los comentarios.'
  }];

  /* ---------------- poses en la barra alta ---------------- */
  function manos(p, y, x) {
    p.manoI = [(x || 0) - 0.34, y, 0.02];
    p.manoD = [(x || 0) + 0.34, y, 0.02];
    return p;
  }
  // colgado (k 0) .. el pecho a la barra (k 1)
  function colgado(k) {
    var e = clamp(k, 0, 1),
      cy = BY - 1.32 + 0.62 * e;
    return manos({
      cadera: [0, cy, 0.0],
      tronco: [-4 - 10 * e, 0, 0],
      cabeza: [8 - 4 * e, 0, 0],
      codoI: [1, -0.8, -0.3],
      codoD: [1, -0.8, -0.3],
      pieI: [-0.1, cy - 0.82, 0.02 + 0.1 * e],
      pieD: [0.1, cy - 0.82, 0.02 + 0.1 * e],
      rodillaI: [0.05, 0, 1],
      rodillaD: [0.05, 0, 1],
      pies: [40, 40],
      _libre: true
    }, BY);
  }
  // la pasada: los hombros por encima de las manos, el torso adelante
  function pasada(y0, x) {
    var X = x || 0;
    return manos({
      cadera: [X, y0 - 0.36, -0.26],
      tronco: [38, 0, 0],
      cabeza: [-10, 0, 0],
      codoI: [0.6, -0.2, -1],
      codoD: [0.6, -0.2, -1],
      pieI: [X - 0.1, y0 - 1.16, -0.46],
      pieD: [X + 0.1, y0 - 1.16, -0.46],
      rodillaI: [0.05, 0, 1],
      rodillaD: [0.05, 0, 1],
      pies: [40, 40],
      _libre: true
    }, y0, X);
  }
  // arriba de la barra: brazos estirados, la barra en la cadera
  function apoyo(y0, x, piso) {
    var X = x || 0,
      pie = piso != null ? piso : y0 - 0.88;
    return manos({
      cadera: [X, y0 + 0.02, -0.18],
      tronco: [14, 0, 0],
      cabeza: [4, 0, 0],
      codoI: [0.4, 0, -1],
      codoD: [0.4, 0, -1],
      pieI: [X - 0.1, pie, -0.2],
      pieD: [X + 0.1, pie, -0.2],
      rodillaI: [0.05, 0, 1],
      rodillaD: [0.05, 0, 1],
      pies: [30, 30],
      _libre: true
    }, y0, X);
  }
  // el muscle up entero: u 0..3 (0-1 jala, 1-2 pasa el pecho, 2-3 empuja)
  function muscleUp(u) {
    if (u <= 1) return colgado(Easing.easeOutCubic(clamp(u, 0, 1)));
    if (u <= 2) return PS.mezclar(colgado(1), pasada(BY), Easing.easeInOutSine(u - 1));
    return PS.mezclar(pasada(BY), apoyo(BY), Easing.easeInOutSine(clamp(u - 2, 0, 1)));
  }
  // la pasada en la barra baja: d 0 parado con las manos en la barra .. 1 pasa .. 2 arriba
  function baja(d) {
    var parado = manos({
      cadera: [XB, 0.86, -0.42],
      tronco: [12, 0, 0],
      cabeza: [0, 0, 0],
      codoI: [0.5, -0.4, -1],
      codoD: [0.5, -0.4, -1],
      pieI: [XB - 0.18, 0.115, -0.36],
      pieD: [XB + 0.18, 0.115, -0.36],
      rodillaI: [0.1, 0, 1],
      rodillaD: [0.1, 0, 1],
      _libre: true
    }, BL, XB);
    var pas = pasada(BL, XB);
    pas.pieI = [XB - 0.15, 0.115, -0.5];
    pas.pieD = [XB + 0.15, 0.115, -0.5];
    pas.rodillaI = [0.1, 0, 1];
    pas.rodillaD = [0.1, 0, 1];
    if (d <= 1) return PS.mezclar(parado, pas, Easing.easeInOutSine(clamp(d, 0, 1)));
    return PS.mezclar(pas, apoyo(BL, XB, 0.3), Easing.easeInOutSine(clamp(d - 1, 0, 1)));
  }
  function depie(T, x, z, gesto) {
    return PS.depie(T, {
      x: x || 0,
      z: z || 0,
      gesto: gesto || 0
    });
  }

  // cuando dice jala, pasa y empuja (escena 5): de la voz, o fracciones si todavia no hay voz
  function momentos(b) {
    var tJ = PS.palabra('primer-muscle-up', 5, 'jala'),
      tP = PS.palabra('primer-muscle-up', 5, 'pasa'),
      tE = PS.palabra('primer-muscle-up', 5, 'empuja');
    return {
      j: tJ == null ? b.f(5, 0.29) : tJ,
      p: tP == null ? b.f(5, 0.56) : tP,
      e: tE == null ? b.f(5, 0.78) : tE
    };
  }
  function pose(T, b) {
    // 0 Gancho: jala, se traba con el pecho en la barra y se cae
    if (T < b.f(1, 0)) {
      var sube = b.k(T, [0, 0.1], [0, 0.4], Easing.easeOutCubic),
        cae = b.k(T, [0, 0.72], [0, 0.92], Easing.easeInCubic);
      var p0 = colgado(sube * (1 - cae));
      if (b.entre(T, [0, 0.4], [0, 0.72])) {
        p0.cadera[1] += 0.012 * Math.sin(T * 45);
        p0.tronco[0] += 6 * b.k(T, [0, 0.4], [0, 0.6]);
      }
      return p0;
    }
    // 1 La base: dominadas rapidas
    if (T < b.f(2, 0)) return colgado(PS.rep(b.k(T, [1, 0.05], [1, 0.98]) * 3));
    // 2 Explosivas: hasta el pecho, rapido
    if (T < b.f(3, 0)) {
      var u2 = b.k(T, [2, 0.05], [2, 0.95]) * 2.5,
        f2 = u2 - Math.floor(u2);
      return colgado(f2 < 0.3 ? Easing.easeOutCubic(f2 / 0.3) : 1 - Easing.easeInOutSine((f2 - 0.3) / 0.7));
    }
    // 3 Agarre falso: colgado tranquilo (la tarjeta muestra la muneca); al final se baja
    if (T < b.f(3, 0.8)) return colgado(0.03 * Math.sin(T * 2));
    if (T < b.f(3, 0.9)) return PS.mezclar(colgado(0), depie(T), b.k(T, [3, 0.8], [3, 0.9], Easing.easeInOutSine));
    if (T < b.f(4, 0.08)) return PS.caminar(T, [0, 0], [XB, -0.42], b.k(T, [3, 0.9], [4, 0.08]));
    // 4 La pasada en la barra baja (dos veces)
    if (T < b.f(4, 0.14)) return PS.mezclar(depie(T, XB, -0.42), baja(0), b.k(T, [4, 0.08], [4, 0.14], Easing.easeInOutSine));
    if (T < b.f(4, 0.86)) {
      var u4 = b.k(T, [4, 0.14], [4, 0.86]) * 2,
        f4 = u4 - Math.floor(u4);
      return baja(f4 < 0.45 ? 2 * Easing.easeInOutSine(f4 / 0.45) : f4 < 0.7 ? 2 : 2 * (1 - Easing.easeInOutSine((f4 - 0.7) / 0.3)));
    }
    if (T < b.f(4, 0.92)) return PS.mezclar(baja(0), depie(T, XB, -0.42), b.k(T, [4, 0.86], [4, 0.92], Easing.easeInOutSine));
    if (T < b.f(5, 0.04)) return PS.caminar(T, [XB, -0.42], [0, 0], b.k(T, [4, 0.92], [5, 0.04]));
    // 5 Todo junto: salta a la barra y hace el muscle up entero
    if (T < b.f(5, 0.1)) return PS.mezclar(depie(T), colgado(0), b.k(T, [5, 0.04], [5, 0.1], Easing.easeOutCubic));
    var mo = momentos(b);
    if (T < mo.e + 0.5) {
      // jala hasta que dice "pasa", pasa el pecho hasta que dice "empuja" y empuja
      var u = T < mo.p - 0.1 ? b.k(T, [5, 0.12], mo.p - 0.1) : T < mo.e - 0.1 ? 1 + b.k(T, mo.p - 0.1, mo.e - 0.1) : 2 + b.k(T, mo.e - 0.1, mo.e + 0.45);
      return muscleUp(u);
    }
    // 6 arriba de la barra, le habla a la camara
    var p6 = apoyo(BY);
    p6.cadera[1] += 0.01 * Math.sin(T * 1.6);
    return p6;
  }

  /* ---------------- tarjetas ---------------- */
  function Base(props) {
    var T = props.T,
      w = 840,
      filas = [['8', 'DOMINADAS'], ['10', 'FONDOS']];
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: 270,
      w: w,
      h: 330,
      sombra: "amarillo"
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: "LA BASE"
    }), filas.map(function (f, i) {
      var on = T > props.cuando + 0.3 + i * 0.5,
        y = 100 + i * 110;
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        opacity: on ? 1 : 0.25
      }, /*#__PURE__*/React.createElement("rect", {
        x: 30,
        y: y,
        width: 150,
        height: 92,
        rx: 20,
        fill: C.YEL,
        stroke: C.INK,
        strokeWidth: 6
      }), /*#__PURE__*/React.createElement("text", {
        x: 105,
        y: y + 70,
        textAnchor: "middle",
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: 62,
        fill: C.INK
      }, f[0]), /*#__PURE__*/React.createElement("text", {
        x: 210,
        y: y + 66,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 58,
        fill: C.INK
      }, f[1]), /*#__PURE__*/React.createElement("text", {
        x: w - 40,
        y: y + 66,
        textAnchor: "end",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 40,
        fill: "#5a534b"
      }, "BIEN HECHOS"));
    }));
  }
  // el agarre falso: la mano normal (colgando de los dedos) contra la muneca arriba de la barra
  function Agarre(props) {
    var T = props.T,
      w = 840,
      h = 420;
    var mano = function (x, falso) {
      // barra (circulo), antebrazo que sube y la mano que envuelve la barra
      var bx = x + 150,
        by = 230;
      var brazo = falso ? 'M ' + (bx - 40) + ' 400 L ' + (bx - 34) + ' ' + (by + 8) : 'M ' + bx + ' 400 L ' + bx + ' ' + (by + 70);
      var palma = falso ? 'M ' + (bx - 34) + ' ' + (by + 8) + ' Q ' + (bx - 30) + ' ' + (by - 58) + ' ' + (bx + 18) + ' ' + (by - 44) + ' Q ' + (bx + 58) + ' ' + (by - 26) + ' ' + (bx + 40) + ' ' + (by + 14) : 'M ' + bx + ' ' + (by + 70) + ' Q ' + (bx - 46) + ' ' + (by + 30) + ' ' + (bx - 28) + ' ' + (by - 22) + ' Q ' + (bx + 6) + ' ' + (by - 56) + ' ' + (bx + 34) + ' ' + (by - 20);
      return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
        d: brazo,
        stroke: C.INK,
        strokeWidth: 60,
        strokeLinecap: "round",
        fill: "none"
      }), /*#__PURE__*/React.createElement("path", {
        d: brazo,
        stroke: "#ffffff",
        strokeWidth: 42,
        strokeLinecap: "round",
        fill: "none"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: bx,
        cy: by,
        r: 26,
        fill: C.GRY,
        stroke: C.INK,
        strokeWidth: 8
      }), /*#__PURE__*/React.createElement("path", {
        d: palma,
        stroke: C.INK,
        strokeWidth: 50,
        strokeLinecap: "round",
        fill: "none"
      }), /*#__PURE__*/React.createElement("path", {
        d: palma,
        stroke: "#ffffff",
        strokeWidth: 32,
        strokeLinecap: "round",
        fill: "none"
      }), falso ? /*#__PURE__*/React.createElement("circle", {
        cx: bx - 30,
        cy: by - 2,
        r: 15,
        fill: C.YEL,
        stroke: C.INK,
        strokeWidth: 5
      }) : null);
    };
    var ve = T > props.cuando + 0.6;
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: 270,
      w: w,
      h: h,
      sombra: "verde"
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: "NORMAL",
      fondo: C.GRY,
      color: C.INK
    }), /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 450,
      y: 58,
      text: "AGARRE FALSO",
      fondo: C.GRN
    }), /*#__PURE__*/React.createElement("line", {
      x1: 420,
      y1: 90,
      x2: 420,
      y2: h - 30,
      stroke: C.GRY,
      strokeWidth: 5,
      strokeDasharray: "14 12"
    }), mano(60, false), mano(470, true), ve ? /*#__PURE__*/React.createElement("path", {
      d: "M 700 330 l 26 26 l 50 -60",
      stroke: C.GRN,
      strokeWidth: 16,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none"
    }) : null);
  }
  PS.video({
    id: 'primer-muscle-up',
    titulo: '¿Cómo lograr tu primer muscle up? (plano secuencia)',
    escenas: ESCENAS,
    claves: {
      muscle: 'amarillo',
      up: 'amarillo',
      dominadas: 'amarillo',
      fondos: 'amarillo',
      explosivas: 'amarillo',
      pecho: 'verde',
      agarre: 'amarillo',
      falso: 'amarillo',
      muñeca: 'verde',
      pasada: 'amarillo',
      empuja: 'verde',
      jala: 'verde'
    },
    camara: [[[0, 0], {
      az: 18,
      el: -2,
      dist: 4.0,
      y: 2.25,
      dx: 0,
      dz: -0.05
    }], [[0, 0.9], {
      az: 26,
      el: 2,
      dist: 5.4,
      y: 1.9,
      dx: 0,
      dz: -0.05
    }], [[1, 0.6], {
      az: 40,
      el: 4,
      dist: 5.6,
      y: 1.9,
      dx: 0,
      dz: -0.05
    }], [[2, 0.5], {
      az: 72,
      el: 2,
      dist: 5.4,
      y: 2.0,
      dx: 0,
      dz: -0.05
    }], [[3, 0.5], {
      az: 50,
      el: 4,
      dist: 5.6,
      y: 1.9,
      dx: 0,
      dz: -0.05
    }], [[4, 0.35], {
      az: 70,
      el: 8,
      dist: 5.4,
      y: 1.1,
      dx: XB,
      dz: -0.3
    }], [[4, 0.85], {
      az: 84,
      el: 8,
      dist: 5.2,
      y: 1.1,
      dx: XB,
      dz: -0.3
    }], [[5, 0.45], {
      az: 40,
      el: 0,
      dist: 6.0,
      y: 2.3,
      dx: 0,
      dz: -0.05
    }], [[6, 0.3], {
      az: 26,
      el: 0,
      dist: 5.4,
      y: 2.5,
      dx: 0,
      dz: -0.05
    }], [[6, 1], {
      az: 30,
      el: 0,
      dist: 5.2,
      y: 2.5,
      dx: 0,
      dz: -0.05
    }]],
    libre: [[[0, 0], [0, 0.8]]],
    golpes: [[0, 0.75], [5, 0.97], [6, 0.74]],
    zona: function (T, b) {
      if (b.entre(T, [3, 0.0], [4, 0.0])) return [70, 730, 1010, 1330];
      if (b.entre(T, [1, 0.0], [2, 0.0])) return [70, 680, 1010, 1330];
      if (b.entre(T, [2, 0.0], [5, 0.0]) || b.entre(T, [6, 0.25], [6, 1.01])) return ZONA_TARJETA;
      // el muscle up entero: Tor debajo del rotulo (JALA / EMPUJA) y del ¡MUSCLE UP!
      if (b.entre(T, [5, 0.05], [6, 0.25])) return [70, 600, 1010, 1330];
      return PS.ZONA;
    },
    vista: function (T, b, cam, ex) {
      var abre = ex ? ex.abre : 0,
        p = pose(T, b),
        cara = PS.boca(abre, 'sonrisa'),
        musc = null;
      if (T < b.f(1, 0)) {
        cara = {
          boca: abre > 0.07 ? 'habla' : 'dientes',
          abre: abre,
          cerrada: 'dientes',
          cejas: 'triste'
        };
        musc = {
          dorsal: 'rojo',
          pecho: 'rojo',
          triceps: 'rojo'
        };
      } else if (T < b.f(2, 0)) musc = {
        dorsal: true,
        biceps: true,
        brillo: 0.2
      };else if (T < b.f(3, 0)) musc = {
        dorsal: true,
        biceps: true,
        brillo: 0.4
      };else if (b.entre(T, [4, 0.1], [4, 0.9])) musc = {
        pecho: true,
        triceps: true,
        dorsal: true,
        brillo: 0.25
      };else if (b.entre(T, [5, 0.1], [6, 0])) {
        musc = {
          dorsal: true,
          pecho: true,
          triceps: true,
          brillo: 0.5
        };
        if (T > momentos(b).e) {
          cara = PS.boca(abre, 'sonrisa');
          cara.ojos = 'grandes';
        }
      }
      if (T > b.f(6, 0)) PS.senalar(p, cam, b.k(T, [6, 0.6], [6, 0.74]) * (1 - b.k(T, [6, 0.88], [6, 1])), 1);
      var mira = T < b.f(1, 0) || T > b.f(6, 0) || b.entre(T, momentos(b).e + 0.3, [6, 0]) ? 1 : b.entre(T, [4, 0.1], [4, 0.9]) ? 0 : 0.5;
      PS.mirarCamara(p, cam, mira);
      return {
        figuras: [{
          quien: 'tor',
          pose: p,
          musc: musc,
          cara: cara
        }],
        objetos: [{
          tipo: 'barraFija',
          p: [0, 0, 0.02],
          alto: BY
        }, {
          tipo: 'barraFija',
          p: [XB, 0, 0],
          alto: BL
        }],
        escenario: 'parque'
      };
    },
    lienzo: function (T, b, pr) {
      var r = [];
      if (T < b.f(1, 0)) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
        key: "g",
        T: T,
        c: pr('cabeza'),
        v: 1
      }));
      if (b.entre(T, [2, 0.05], [2, 0.95])) r.push(/*#__PURE__*/React.createElement(V.Lineas, {
        key: "lin",
        T: T,
        c: pr('cuello'),
        v: 1,
        dir: [0, 1]
      }));
      if (b.entre(T, [1, 0.05], [3, 0.0]) || b.entre(T, [5, 0.12], [6, 0.0])) r.push(/*#__PURE__*/React.createElement("g", {
        key: "br"
      }, E3.brilla(T, pr, ['dorsalI', 'dorsalD'], 0.8, true, 80)));
      var tMU = momentos(b).e + 0.4;
      if (b.entre(T, tMU - 0.05, [6, 0.5])) r.push(/*#__PURE__*/React.createElement(V.Confeti, {
        key: "cf",
        T: T,
        desde: tMU,
        v: 1 - b.k(T, [6, 0.3], [6, 0.5])
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [];
      var tit = 1 - b.k(T, [0, 0.8], [1, 0.0]);
      if (tit > 0.01) r.push(/*#__PURE__*/React.createElement("div", {
        key: "tit",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: tit
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "TU PRIMER *MUSCLE UP*",
        y: 300,
        s: 1.1,
        cuando: b.f(0, 0.05)
      })));
      var tMU = momentos(b).e + 0.4,
        uno = T >= tMU;
      r.push(/*#__PURE__*/React.createElement(PS.Pastilla, {
        key: "cont",
        T: T,
        cuando: b.f(0, 0.25),
        label: "MUSCLE UPS",
        valor: uno ? 1 : 0,
        color: uno ? 'verde' : 'rojo',
        pulso: tMU
      }));
      r.push(/*#__PURE__*/React.createElement(Base, {
        key: "base",
        T: T,
        cuando: b.f(1, 0.04),
        hasta: b.f(1, 0.96)
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p1",
        T: T,
        cuando: b.f(2, 0.04),
        hasta: b.f(2, 0.96),
        n: "1",
        titulo: "EXPLOSIVAS",
        sub: "EL PECHO A LA BARRA"
      }));
      r.push(/*#__PURE__*/React.createElement(Agarre, {
        key: "ag",
        T: T,
        cuando: b.f(3, 0.04),
        hasta: b.f(3, 0.96)
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p3",
        T: T,
        cuando: b.f(4, 0.04),
        hasta: b.f(4, 0.96),
        n: "3",
        titulo: "LA PASADA",
        sub: "BARRA BAJA, PIES EN EL PISO"
      }));
      var mo = momentos(b);
      if (b.entre(T, [5, 0.0], mo.e + 0.6)) {
        var paso = T < mo.p ? 'JALA' : T < mo.e ? 'PASA EL PECHO' : 'EMPUJA';
        r.push(/*#__PURE__*/React.createElement(E3.Rot, {
          key: 'jt' + paso,
          T: T,
          text: '*' + paso + '*',
          y: 300,
          s: 1.05,
          cuando: T < mo.p ? mo.j - 0.05 : T < mo.e ? mo.p - 0.05 : mo.e - 0.05
        }));
      }
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "mu",
        T: T,
        cuando: tMU + 0.05,
        hasta: b.f(6, 0.24),
        text: "\xA1MUSCLE UP!",
        px: 118,
        y: 520,
        color: "verde"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(6, 0.3),
        pregunta: "\xBFYA TE SALE?",
        a: {
          text: 'TODAVÍA NO',
          color: 'amarillo'
        },
        b: {
          text: '¡YA!',
          color: 'verde'
        }
      }));
      if (T > tMU) A.sonido('campana', tMU);
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, r);
    },
    sobre: function (T, b, pr) {
      if (!b.entre(T, [6, 0.6], [7, 0])) return null;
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
        cuando: b.f(6, 0.74),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿YA TE SALE?',
      vo: ''
    },
    cierreVo: '¿Quieres ver más videos similares? Sígueme para más contenido.'
  });
})(window);
