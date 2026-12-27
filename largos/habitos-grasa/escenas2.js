/* GENERADO por compilar.js desde largos/habitos-grasa/escenas2.jsx — no editar a mano. */
/* ============================================================
   8 HABITOS — escenas 2: habitos 3 (saciedad), 4 (movimiento) y 5 (fuerza)
   Usa las ayudas de escenas.jsx (window.HG)
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var L = global.LARGOS,
    E = L.E,
    K = L.K,
    mov = L.mov,
    HG = global.HG;
  var N = global.N,
    B = global.B,
    MU = global.MU;
  var Easing = global.Easing,
    clamp = global.clamp;
  var INK = '#14110F',
    YEL = '#FFD400',
    RED = '#E03A2F',
    GRN = '#16A06A',
    GRY = '#C9C3B8',
    BLANCO = '#FFFFFF',
    TENUE = L.TENUE;
  var F = L.F,
    F_MONO = L.F_MONO;
  var prog = mov.prog,
    entra = mov.entra,
    sale = mov.sale,
    junta = mov.junta,
    deriva = mov.deriva;
  var sonido = L.sonido;
  var lerp = HG.lerp,
    tramo = HG.tramo,
    ePop = HG.ePop;
  var Svg = HG.Svg,
    Traza = HG.Traza,
    Pop = HG.Pop,
    Comida = HG.Comida,
    Com = HG.Com,
    Ficha = HG.Ficha,
    Tor = HG.Tor,
    Suelo = HG.Suelo,
    Casa = HG.Casa,
    Casilla = HG.Casilla,
    DIAS = HG.DIAS;

  /* ---- Tor de perfil, caminando de verdad ----
     n = pasos dados (con decimales), w = largo del paso y h = altura del escalon en unidades de la figura (1000 = su altura).
     Los pies quedan plantados en el piso (o en cada escalon) y la cadera pasa por encima. */
  function andar(n, w, h, o) {
    o = o || {};
    var pie = function (f) {
      // el pie f pisa f, f+2, f+4... y viaja mientras el otro esta plantado
      var i = Math.floor((n - f + 1) / 2) * 2 + f,
        u = n - (i - 1),
        v,
        a,
        b;
      if (u < 0) u = 0;
      if (u >= 1) return {
        x: i * w,
        y: i * h,
        alto: 0,
        ang: 0,
        i: i
      };
      a = i - 2;
      b = i;
      v = Easing.easeInOutSine(u);
      return {
        x: lerp(a, b, v) * w,
        y: lerp(a, b, Easing.easeOutCubic(u)) * h,
        alto: Math.sin(Math.PI * u) * (o.alto || 62) + h * 0.35 * Math.sin(Math.PI * u),
        ang: u < 0.45 ? 30 * Math.sin(Math.PI * u / 0.45) : -12 * Math.sin(Math.PI * (u - 0.45) / 0.55),
        i: i
      };
    };
    var A = pie(0),
      C = pie(1),
      cx = (A.x + C.x) / 2,
      cy = Math.max(A.y, C.y) * 0.62 + Math.min(A.y, C.y) * 0.38;
    var bote = Math.abs(Math.sin(Math.PI * n)) * 10,
      PISO = 1300;
    var cad = [700, PISO - 32 - cy - 516 - bote],
      inc = o.inclina == null ? 3 : o.inclina,
      r = inc * Math.PI / 180;
    var cue = [cad[0] - Math.sin(r) * 404, cad[1] - Math.cos(r) * 404],
      hom = [cue[0] + 8 + Math.sin(r) * 60, cue[1] + 66];
    var enX = function (q) {
      return [700 - (q.x - cx), PISO - 32 - q.y - q.alto];
    };
    var pun = function (tob, ang) {
      var a = (ang || 0) * Math.PI / 180,
        dx = -112,
        dy = 20;
      return [tob[0] + dx * Math.cos(a) + dy * Math.sin(a), tob[1] - dx * Math.sin(a) + dy * Math.cos(a)];
    };
    var tA = enX(A),
      tC = enX(C);
    var brazo = function (k) {
      var a = (90 + k * (o.braceo || 26)) * Math.PI / 180,
        c = [hom[0] + Math.cos(a) * 232, hom[1] + Math.sin(a) * 232];
      var b = a + (o.codo == null ? 24 : o.codo) * Math.PI / 180;
      return [c, [c[0] + Math.cos(b) * 214, c[1] + Math.sin(b) * 214]];
    };
    var sw = clamp((C.x - A.x) / w, -1, 1),
      b1 = brazo(sw),
      b2 = brazo(-sw);
    return {
      x: cx,
      y: cy,
      pose: {
        cadera: cad,
        cuello: cue,
        hombro: hom,
        curva: 0,
        cabeza: o.cabeza || 0,
        codo: b1[0],
        mano: b1[1],
        codo2: b2[0],
        mano2: b2[1],
        rodilla: B.ik(cad, tA, 272, 268, -1),
        tobillo: tA,
        punta: pun(tA, A.ang),
        rodilla2: B.ik(cad, tC, 272, 268, -1),
        tobillo2: tC,
        punta2: pun(tC, C.ang)
      }
    };
  }
  // x, y = donde pisa el paso 0. dir 1 = hacia la derecha. fijo: la figura queda en x (el piso corre)
  function Camina(props) {
    var T = props.T,
      s = props.s || 0.36,
      q = andar(props.n, props.w || 250, props.h || 0, props),
      dir = props.dir || 1;
    var c = props.c == null ? null : props.c;
    if (c != null && T < c) return null;
    var e = junta(c == null ? {
      p: 1,
      opacity: 1,
      x: 0,
      y: 0,
      escala: 1,
      blur: 0
    } : ePop(T, c, 0.5), sale(T, props.sale));
    if (e.opacity <= 0.002) return null;
    var X = props.x + (props.fijo ? 0 : dir * q.x * s),
      Y = props.y;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: X - 700 * s,
        top: Y - 1300 * s,
        width: 1400 * s,
        height: 1400 * s,
        opacity: e.opacity,
        filter: e.blur > 0.3 ? 'blur(' + e.blur.toFixed(1) + 'px)' : undefined,
        transform: 'translate(' + (e.x || 0) + 'px,' + (e.y || 0) + 'px) scale(' + (-dir * e.escala).toFixed(4) + ',' + e.escala.toFixed(4) + ')',
        transformOrigin: '50% 80%'
      }
    }, /*#__PURE__*/React.createElement(B.Perfil, {
      s: s,
      pose: q.pose,
      musc: props.musc,
      ropa: props.ropa,
      parpadeo: HG.parpadeo(T, 1),
      fondo: props.fondo,
      children: props.children
    }));
  }

  /* =========================================================
     HABITO 3: COMIDA QUE SACIA
     ========================================================= */

  function Plato(props) {
    var T = props.T,
      r = props.r;
    var k = Easing.easeOutBack(clamp((T - props.c) / 0.55, 0, 1));
    if (k <= 0) return null;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + props.x + ' ' + props.y + ') scale(' + k.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("ellipse", {
      cx: 0,
      cy: r * 0.98,
      rx: r * 0.95,
      ry: r * 0.1,
      fill: "rgba(20,17,15,0.16)"
    }), /*#__PURE__*/React.createElement("circle", {
      r: r,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 11
    }), /*#__PURE__*/React.createElement("circle", {
      r: r * 0.76,
      fill: BLANCO,
      stroke: GRY,
      strokeWidth: 8
    }));
  }

  // dos platos con las mismas calorias y volumenes muy distintos
  function EscDosPlatos(props) {
    var T = props.T,
      at = props.at,
      y = 520;
    var izq = [['brocoli', -120, -130, 190], ['espinaca', 60, -170, 170], ['manzana', 160, -30, 160], ['legumbres', -20, -10, 200], ['pollo', -160, 60, 190], ['banana', 20, 130, 180], ['brocoli', 150, 110, 160]];
    var kM = tramo(T, props.cMisma, props.cMisma + 0.9),
      kV = tramo(T, props.cVol, props.cVol + 1.1, Easing.easeOutQuart),
      kD = tramo(T, props.cDens, props.cDens + 0.6);
    var tomas = [{
      x: 960,
      y: 540,
      z: 1.12
    }, {
      c: at + 0.4,
      d: 3.2,
      x: 960,
      y: 540,
      z: 1.0
    }, {
      c: props.cVol - 0.2,
      d: 1.2,
      x: 950,
      y: 545,
      z: 1.05
    }, {
      c: props.cDens - 0.3,
      d: 1.2,
      x: 960,
      y: 560,
      z: 1
    }];
    var barra = function (x, alto, color) {
      return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
        d: 'M ' + x + ' ' + (y + 290) + ' L ' + x + ' ' + (y + 290 - 580 * alto * kV),
        stroke: color,
        strokeWidth: 34,
        strokeLinecap: "round",
        opacity: kV > 0.01 ? 1 : 0
      }));
    };
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur,
      empuje: 0
    }, /*#__PURE__*/React.createElement(K.Viaje, {
      T: T,
      tomas: tomas
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(Plato, {
      T: T,
      c: at + 0.02,
      x: 520,
      y: y,
      r: 330
    }), /*#__PURE__*/React.createElement(Plato, {
      T: T,
      c: at + 0.2,
      x: 1400,
      y: y,
      r: 330
    }), barra(130, 1, GRN), barra(1790, 0.36, RED)), izq.map(function (q, i) {
      return /*#__PURE__*/React.createElement(Comida, {
        key: i,
        T: T,
        n: q[0],
        x: 520 + q[1],
        y: y + q[2],
        tam: q[3] * (1.2 + 0.1 * kV),
        c: props.cUno + i * 0.1,
        rot: i * 37 % 30 - 15,
        sonido: i % 2 ? null : 'pop',
        g: 0.12,
        amp: 2
      });
    }), /*#__PURE__*/React.createElement(Comida, {
      T: T,
      n: "hamburguesa",
      x: 1400,
      y: y,
      tam: 270,
      c: props.cUno + 0.75,
      sonido: "pop",
      amp: 2
    }), kM > 0 ? /*#__PURE__*/React.createElement(E.Pos, {
      x: 960,
      y: y,
      e: ePop(T, props.cMisma, 0.5)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 176,
        height: 176,
        borderRadius: 88,
        background: INK,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: L.SOMBRA_CHICA
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: 104,
      height: 104,
      viewBox: "0 0 104 104"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 12 36 Q 32 16 52 32 Q 72 48 92 28 M 12 74 Q 32 54 52 70 Q 72 86 92 66",
      fill: "none",
      stroke: YEL,
      strokeWidth: 15,
      strokeLinecap: "round"
    })))) : null, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 118,
      c: props.cMisma,
      s: props.cDens - 0.15,
      tam: 0.86,
      marcadas: ['mismas']
    }, "\u2248 las mismas calor\xEDas"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 520,
      y: 925,
      c: props.cVol,
      s: props.cDens - 0.1,
      dir: "arriba",
      fondo: "verde",
      tam: 1.25
    }, "Mucho volumen"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 1400,
      y: 925,
      c: props.cVol + 0.5,
      s: props.cDens - 0.1,
      dir: "arriba",
      fondo: "rojo",
      tam: 1.25
    }, "Poco volumen"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 118,
      c: props.cDens + 0.05,
      tam: 1.05,
      marcadas: ['energética']
    }, "Densidad energ\xE9tica"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 520,
      y: 925,
      c: props.cDens + 0.6,
      dir: "arriba",
      fondo: "verde",
      tam: 1.35
    }, "Baja"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 1400,
      y: 925,
      c: props.cDens + 0.85,
      dir: "arriba",
      fondo: "rojo",
      tam: 1.35
    }, "Alta")));
  }
  function Vaso(props) {
    var p = props.p;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + props.x + ' ' + props.y + ')'
    }, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + lerp(-86, -112, p) + ' ' + (150 - 300 * p) + ' L ' + lerp(86, 112, p) + ' ' + (150 - 300 * p) + ' L 86 150 L -86 150 Z',
      fill: YEL,
      opacity: p > 0.01 ? 1 : 0
    }), /*#__PURE__*/React.createElement("path", {
      d: "M -120 -190 L 120 -190 L 88 158 L -88 158 Z",
      fill: "none",
      stroke: INK,
      strokeWidth: 13,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M -60 -120 L -46 60",
      stroke: BLANCO,
      strokeWidth: 13,
      strokeLinecap: "round",
      opacity: 0.9
    }));
  }

  // la fruta entera trae fibra, volumen y saciedad; al hacerla jugo, eso es justo lo que se bota
  function EscFrutaJugo(props) {
    var T = props.T,
      at = props.at;
    var kE = tramo(T, props.cJugo, props.cJugo + 1.6),
      kB = tramo(T, props.cBuena - 0.3, props.cBuena + 0.3);
    var vaso = tramo(T, props.cJugo + 0.6, props.cJugo + 2.6, Easing.easeInOutSine);
    var tapa = tramo(T, props.cBuena - 0.3, props.cBuena + 0.1) * (1 - tramo(T, props.cBotando + 0.9, props.cBotando + 1.2));
    var fichas = [['Fibra', props.cFibra, 380], ['Volumen', props.cVol, 510], ['Saciedad', props.cSac, 640]];
    var tomas = [{
      x: 720,
      y: 500,
      z: 1.18
    }, {
      c: props.cJugo - 0.5,
      d: 1.3,
      x: 960,
      y: 540,
      z: 1
    }];
    var aplasta = 0.10 * Math.sin((T - at) * 3) * (kE > 0 && kE < 1 ? 1 : 0);
    var viaje = function (i) {
      return tramo(T, props.cBotando - 0.5 + i * 0.28, props.cBotando + 0.2 + i * 0.28, Easing.easeInCubic);
    };
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur,
      empuje: 0
    }, /*#__PURE__*/React.createElement(K.Viaje, {
      T: T,
      tomas: tomas
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: 440,
      y: 760,
      w: 430
    }), /*#__PURE__*/React.createElement(Suelo, {
      x: 980,
      y: 880,
      w: 330 * tramo(T, props.cJugo - 0.4, props.cJugo + 0.1) + 1
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 130,
      y: 150,
      c: at + 0.2,
      s: props.cJugo - 0.2,
      ancla: "izq",
      tam: 1.0,
      marcadas: ['entera']
    }, "La fruta, entera"), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 440,
        top: 540,
        transform: 'translate(-50%,-50%) scale(' + (1 + 0.08 * kE + aplasta).toFixed(3) + ',' + (1 - 0.34 * kE - aplasta).toFixed(3) + ')',
        filter: kE > 0.02 ? 'grayscale(' + (0.75 * kE).toFixed(2) + ')' : undefined
      }
    }, /*#__PURE__*/React.createElement(Pop, {
      T: T,
      x: 0,
      y: 0,
      c: at + 0.05,
      quieto: true
    }, /*#__PURE__*/React.createElement(Com, {
      n: "manzana",
      tam: 430
    }))), /*#__PURE__*/React.createElement(Svg, {
      op: tramo(T, props.cJugo - 0.3, props.cJugo + 0.1)
    }, vaso > 0 && vaso < 1 ? /*#__PURE__*/React.createElement("path", {
      d: 'M 640 470 Q 900 380 980 ' + lerp(870, 600, vaso),
      fill: "none",
      stroke: YEL,
      strokeWidth: 26 + 4 * Math.sin(T * 20),
      strokeLinecap: "round"
    }) : null, /*#__PURE__*/React.createElement(Vaso, {
      x: 980,
      y: 740,
      p: vaso * 0.88
    })), /*#__PURE__*/React.createElement(E.Pos, {
      x: 800,
      y: 540,
      e: junta(ePop(T, props.cFrente + 0.05, 0.4), sale(T, props.cFibra - 0.3))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 120,
        height: 120,
        borderRadius: 60,
        background: INK,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: 64,
      height: 70,
      viewBox: "0 0 64 70"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 10 8 L 54 35 L 10 62",
      stroke: YEL,
      strokeWidth: 13,
      fill: "none",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })))), /*#__PURE__*/React.createElement(E.Pos, {
      x: 1140,
      y: 600,
      e: junta(entra(T, props.cFrente + 0.15, {
        dx: 260,
        dy: 0
      }), sale(T, props.cFibra - 0.35)),
      rot: -9 * tramo(T, props.cFibra - 0.9, props.cFibra - 0.3) + 1.5 * Math.sin((T - at) * 2.2)
    }, /*#__PURE__*/React.createElement("svg", {
      width: 10,
      height: 10,
      style: {
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement(Vaso, {
      x: 0,
      y: 0,
      p: 0.88 + 0.03 * Math.sin((T - at) * 5)
    }))), fichas.map(function (q, i) {
      var v = viaje(i);
      if (T < q[1] || v >= 1) return null;
      if (i === 0) sonido('whoosh', props.cBotando - 0.4, 0.3);
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: 0,
          top: 0,
          transform: 'translate(' + lerp(0, 760 - i * 10, v).toFixed(1) + 'px,' + (lerp(-245 * tramo(T, props.cJugo - 0.5, props.cJugo + 0.4), 700 - q[2], v) - Math.sin(Math.PI * v) * 260).toFixed(1) + 'px)',
          opacity: v > 0.9 ? (1 - v) * 10 : 1
        }
      }, /*#__PURE__*/React.createElement(Ficha, {
        T: T,
        x: 780,
        y: q[2],
        ancla: "izq",
        c: q[1],
        txt: q[0],
        fondo: GRN,
        tam: 1.35 - 0.35 * v,
        rot: v * 40,
        sonido: "pop"
      }));
    }), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 980,
      y: 955,
      c: props.cMala,
      dir: "arriba",
      fondo: "rojo",
      tam: 1.15
    }, "Te quedas con la parte mala"), kB > 0 ? /*#__PURE__*/React.createElement(E.Pos, {
      x: 1600,
      y: 780,
      e: ePop(T, props.cBuena - 0.4, 0.5)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        transform: 'rotate(' + (Math.sin(T * 40) * 2.5 * (viaje(0) > 0.9 && viaje(2) < 1 ? 1 : 0)).toFixed(1) + 'deg)'
      }
    }, /*#__PURE__*/React.createElement(MU.Tacho, {
      s: 1.2,
      tapa: tapa
    }))) : null, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 1600,
      y: 420,
      c: props.cBotando + 0.1,
      tam: 0.72,
      marcadas: ['botando:rojo']
    }, 'La parte buena\nla estás botando')));
  }

  // persona chica para grupos
  function Persona(props) {
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + props.x + ' ' + props.y + ') scale(' + (props.s || 1) + ')',
      opacity: props.op == null ? 1 : props.op
    }, /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: -62,
      r: 24,
      fill: props.color || BLANCO,
      stroke: INK,
      strokeWidth: 8
    }), /*#__PURE__*/React.createElement("path", {
      d: "M -36 20 Q -36 -28 0 -28 Q 36 -28 36 20 Z",
      fill: props.color || BLANCO,
      stroke: INK,
      strokeWidth: 8,
      strokeLinejoin: "round"
    }));
  }

  // el estudio de Hall, en un solo recorrido: la tarjeta -> las 20 personas y las dos dietas -> el resultado
  function EscHall(props) {
    var T = props.T,
      at = props.desde != null ? props.desde : props.at;
    var X2 = 2900,
      X3 = 4840;
    var tomas = [{
      x: 960,
      y: 540,
      z: 1.0
    }, {
      c: at + 0.5,
      d: props.cPers - at - 0.8,
      x: 960,
      y: 540,
      z: 1.07,
      ease: Easing.easeInOutSine
    }, {
      c: props.cPers - 0.75,
      d: 1.15,
      x: X2,
      y: 540,
      z: 1,
      ease: Easing.easeInOutQuart
    }, {
      c: props.cPart,
      d: 3,
      x: X2,
      y: 555,
      z: 1.05,
      ease: Easing.easeInOutSine
    }, {
      c: props.cRes - 0.8,
      d: 1.15,
      x: X3,
      y: 540,
      z: 1,
      ease: Easing.easeInOutQuart
    }];
    var kU = tramo(T, props.cUltra - 0.1, props.cUltra + 0.5),
      kN = tramo(T, props.cNoUltra - 0.1, props.cNoUltra + 0.5);
    var lleg = tramo(T, props.cExtra, props.cExtra + 1.0, Easing.easeOutQuart);
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: props.at,
      dur: props.dur,
      empuje: 0
    }, /*#__PURE__*/React.createElement(K.Viaje, {
      T: T,
      tomas: tomas
    }, /*#__PURE__*/React.createElement(K.Estudio, {
      T: T,
      x: 800,
      y: 540,
      w: 1240,
      c: at + 0.1,
      revista: "CELL METABOLISM",
      ano: "2019",
      tipo: "ENSAYO CONTROLADO",
      fs: 54,
      rot: -1.2,
      titulo: "Ultra-Processed Diets Cause Excess Calorie Intake and Weight Gain: An Inpatient Randomized Controlled Trial of Ad Libitum Food Intake",
      resaltar: [{
        txt: 'Ultra-Processed Diets',
        c: at + 1.3
      }, {
        txt: 'Excess Calorie Intake',
        c: at + 2.2
      }],
      autores: "Hall KD et al.",
      doi: "10.1016/j.cmet.2019.05.008"
    }), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 1660,
      y: 330,
      c: props.cHall,
      dir: "izq",
      tam: 1.35,
      fondo: "amarillo"
    }, "Kevin Hall"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: X2 - 850,
      y: 130,
      c: props.cPers,
      ancla: "izq",
      tam: 1.0,
      marcadas: ['20']
    }, "20 personas"), /*#__PURE__*/React.createElement(Svg, null, Array.apply(null, {
      length: 20
    }).map(function (_, i) {
      var c = props.cPers - 0.2 + i * 0.045,
        k = Easing.easeOutBack(clamp((T - c) / 0.35, 0, 1));
      return k > 0 ? /*#__PURE__*/React.createElement("g", {
        key: i,
        transform: 'translate(' + (X2 - 805 + i * 85) + ' 330) scale(' + (0.92 * k).toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(Persona, {
        x: 0,
        y: Math.sin(T * 3 + i) * 4,
        color: i % 2 ? BLANCO : YEL
      })) : null;
    })), [[X2 - 440, 'Ultraprocesada', kU, props.cUltra, ['hamburguesa', 'gaseosa', 'fritas'], RED], [X2 + 440, 'No ultraprocesada', kN, props.cNoUltra, ['pollo', 'brocoli', 'arroz'], GRN]].map(function (q, i) {
      return q[2] > 0 ? /*#__PURE__*/React.createElement(React.Fragment, {
        key: i
      }, /*#__PURE__*/React.createElement(E.Pos, {
        x: q[0],
        y: 625,
        e: entra(T, q[3] - 0.1, {
          dy: 90
        })
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 800,
          height: 330,
          borderRadius: 34,
          background: BLANCO,
          boxShadow: L.SOMBRA_CHICA,
          borderTop: '18px solid ' + q[5],
          boxSizing: 'border-box'
        }
      })), q[4].map(function (n, j) {
        return /*#__PURE__*/React.createElement(Comida, {
          key: j,
          T: T,
          n: n,
          x: q[0] - 230 + j * 230,
          y: 595,
          tam: 180,
          c: q[3] + 0.15 + j * 0.12,
          sonido: "pop",
          g: 0.12
        });
      }), /*#__PURE__*/React.createElement(E.Texto, {
        T: T,
        x: q[0],
        y: 738,
        c: q[3] + 0.1,
        tam: 1.2,
        peso: 800,
        quieto: true
      }, q[1])) : null;
    }), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: X2,
      y: 905,
      c: props.cPart,
      dir: "ninguna",
      tam: 1.35,
      fondo: "amarillo"
    }, "Pod\xEDan comer tanto como quisieran"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: X3 - 850,
      y: 150,
      c: props.cCons,
      ancla: "izq",
      tam: 0.86,
      marcadas: ['ultraprocesada:rojo']
    }, "Con la dieta ultraprocesada"), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(Traza, {
      T: T,
      c: props.cRes - 0.2,
      d: 'M ' + (X3 - 850) + ' 900 L ' + (X3 + 60) + ' 900',
      g: 9
    }), [[X3 - 640, GRN], [X3 - 220, RED]].map(function (q, i) {
      var h = 430 * tramo(T, props.cRes + 0.1 + i * 0.15, props.cRes + 1.1 + i * 0.15, Easing.easeOutQuart);
      return /*#__PURE__*/React.createElement("rect", {
        key: i,
        x: q[0] - 120,
        y: 900 - h,
        width: 240,
        height: h,
        rx: h > 30 ? 16 : 0,
        fill: i ? GRY : GRY,
        stroke: INK,
        strokeWidth: 9
      });
    }), lleg > 0 ? /*#__PURE__*/React.createElement("rect", {
      x: X3 - 340,
      y: 900 - 430 - 170 * lleg,
      width: 240,
      height: 170 * lleg,
      rx: 16,
      fill: RED,
      stroke: INK,
      strokeWidth: 9
    }) : null, lleg > 0.4 ? /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (X3 - 60) + ' 300 Q ' + (X3 - 30) + ' 385 ' + (X3 - 60) + ' 466',
      stroke: INK,
      strokeWidth: 9,
      fill: "none",
      strokeLinecap: "round",
      opacity: clamp((lleg - 0.4) * 4, 0, 1)
    }) : null), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: X3 - 640,
      y: 950,
      c: props.cRes + 0.5,
      tam: 0.85,
      peso: 700,
      quieto: true
    }, "No ultraprocesada"), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: X3 - 220,
      y: 950,
      c: props.cRes + 0.65,
      tam: 0.85,
      peso: 700,
      quieto: true
    }, "Ultraprocesada"), /*#__PURE__*/React.createElement(E.Num, {
      T: T,
      x: X3 + 20,
      y: 372,
      c: props.cExtra,
      desde: 0,
      hasta: 508,
      prefijo: "+",
      tam: 1.75,
      color: "rojo",
      dur: 1.1,
      ancla: "izq"
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: X3 + 30,
      y: 580,
      c: props.cExtra + 0.7,
      ancla: "izq",
      tam: 0.74
    }, 'calorías al día,\nen promedio'), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: X3 + 850,
      y: 1010,
      c: props.cExtra + 0.9,
      ancla: "der",
      mono: true,
      tam: 0.56,
      color: TENUE,
      quieto: true
    }, "Hall et al., Cell Metabolism, 2019")));
  }

  /* =========================================================
     HABITO 4: MOVERSE MAS
     ========================================================= */

  // 10.000 pasos: camina, choca con el escalon gigante y despues sube de a poco
  function EscPasos(props) {
    var T = props.T,
      at = props.at,
      Y = 860,
      s = 0.5,
      PW = 250 * s;
    var f2 = tramo(T, props.cSin - 0.1, props.cSin + 0.9, Easing.easeInOutQuart),
      f3 = tramo(T, props.cEmp - 0.5, props.cEmp + 0.4, Easing.easeInOutQuart);
    var n = (T - at) * 1.9;
    var pasos = Math.round(10000 * tramo(T, props.c10, props.cSin - 0.8, Easing.easeInOutSine));
    var muro = Easing.easeOutBack(clamp((T - props.cSin - 0.1) / 0.6, 0, 1));
    var golpe = Math.exp(-Math.max(0, T - props.cSin - 0.55) * 7) * (T > props.cSin + 0.55 ? 1 : 0);
    if (f2 > 0) sonido('golpe', props.cSin + 0.45, 0.5);
    var salto = 0,
      brinca = 0;
    if (T > props.cSin + 2 && T < props.cInsos - 0.4) {
      var us = (T - props.cSin - 2) % 2.1 / 0.62;
      if (us < 1) {
        salto = Math.sin(Math.PI * us);
        brinca = Math.sin(Math.PI * Math.min(1, us * 1.1));
      }
    }
    var EW = 210,
      EH = 92,
      nE = clamp((T - props.cEmp - 0.1) * 1.35, 0, 7);
    var sigue = Math.floor(nE);
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: 1 - f2,
        transform: 'translateX(' + (-900 * f2).toFixed(0) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(Traza, {
      T: T,
      c: at,
      d: 'M -40 ' + (Y + 10) + ' L 1960 ' + (Y + 10),
      g: 11
    }), [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
      var w = 2240,
        x = ((i * 280 - n * PW) % w + w) % w - 160;
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("path", {
        d: 'M ' + x + ' ' + (Y + 48) + ' l 110 0',
        stroke: GRY,
        strokeWidth: 11,
        strokeLinecap: "round"
      }), i % 2 ? /*#__PURE__*/React.createElement("g", {
        transform: 'translate(' + (((i * 280 - n * PW * 0.55) % w + w) % w - 160) + ' ' + (Y + 4) + ')',
        stroke: INK,
        strokeWidth: 9,
        strokeLinejoin: "round"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M 0 0 L 0 -110",
        strokeLinecap: "round"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: 0,
        cy: -160,
        r: 70,
        fill: GRN
      })) : null);
    })), /*#__PURE__*/React.createElement(Camina, {
      T: T,
      x: 560,
      y: Y + 8,
      s: 0.5,
      n: n,
      fijo: true,
      c: at + 0.02
    }), /*#__PURE__*/React.createElement(E.Pos, {
      x: 1360,
      y: 300,
      e: entra(T, props.c10 - 0.3, {
        dy: 40
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 210,
        letterSpacing: '-0.05em',
        color: INK,
        whiteSpace: 'nowrap',
        fontVariantNumeric: 'tabular-nums'
      }
    }, String(pasos).replace(/\B(?=(\d{3})+(?!\d))/g, '.'))), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 1360,
      y: 455,
      c: props.cPasos,
      dir: "arriba",
      tam: 1.45,
      fondo: "amarillo"
    }, "Pasos al d\xEDa")), f2 > 0 && f3 < 1 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: f2 * (1 - f3),
        transform: 'translateX(' + (900 * (1 - f2) - 700 * f3).toFixed(0) + 'px) translateY(' + (Math.sin(T * 70) * 9 * golpe).toFixed(1) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("path", {
      d: "M -100 900 L 980 900 M 1960 900 L 980 900",
      stroke: INK,
      strokeWidth: 11,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("g", {
      transform: 'translate(0 ' + (-760 * (1 - muro)).toFixed(1) + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: 980,
      y: 190,
      width: 1100,
      height: 710,
      fill: YEL,
      stroke: INK,
      strokeWidth: 13
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 1040,
        top: 420 - 760 * (1 - muro),
        fontFamily: F,
        fontWeight: 900,
        fontSize: 218,
        letterSpacing: '-0.05em',
        color: INK
      }
    }, "10.000"), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 1056,
        top: 660 - 760 * (1 - muro),
        fontFamily: F,
        fontWeight: 800,
        fontSize: 56,
        color: INK
      }
    }, "desde el primer d\xEDa"), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: 650,
      y: 906 - 170 * salto,
      s: 0.44,
      c: props.cSin + 0.25,
      boca: brinca > 0.1 ? 'dientes' : 'triste',
      gesto: {
        cejas: 'triste'
      },
      panza: 0.6,
      brazos: HG.mezclaBrazos(HG.gestos(T, [{
        b: HG.QUIETO
      }, {
        c: props.cInsos - 0.2,
        b: {
          I: [24, 164],
          D: [24, 164]
        }
      }]), {
        I: [148, 176],
        D: [148, 176]
      }, brinca)
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 210,
      c: props.cInsos,
      ancla: "izq",
      tam: 1.15,
      marcadas: ['Insostenible:rojo']
    }, "Insostenible")) : null, f3 > 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: f3,
        transform: 'translateX(' + (700 * (1 - f3)).toFixed(0) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("path", {
      d: "M -60 960 L 330 960",
      stroke: INK,
      strokeWidth: 11
    }), [1, 2, 3, 4, 5, 6, 7].map(function (i) {
      var on = sigue >= i,
        x = 330 + (i - 1) * EW;
      return /*#__PURE__*/React.createElement("rect", {
        key: i,
        x: x,
        y: 960 - EH * i,
        width: EW,
        height: EH * i + 200,
        fill: on ? YEL : BLANCO,
        stroke: INK,
        strokeWidth: 11,
        strokeLinejoin: "round"
      });
    })), /*#__PURE__*/React.createElement(Camina, {
      T: T,
      x: 330 - EW * 0.5,
      y: 962,
      s: 0.3,
      n: nE,
      w: EW / 0.3,
      h: EH / 0.3,
      alto: 40
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 200,
      c: props.cEmp,
      ancla: "izq",
      tam: 1.2,
      marcadas: ['progresivamente:verde']
    }, 'Empieza\nprogresivamente')) : null);
  }

  // NEAT: el reloj de 24 horas; el entrenamiento es una tajada chica y el resto del dia tambien cuenta
  function EscNeat(props) {
    var T = props.T,
      at = props.at,
      CX = 960,
      CY = 480,
      R = 292;
    var act = [['zapatilla', 'Caminar', props.cCam, 92, [1560, 500]], ['escalera', 'Escaleras', props.cEsc, 132, [1450, 790]], ['escoba', 'Limpiar', props.cLim, 186, [930, 945]], ['olla', 'Cocinar', props.cCoc, 236, [460, 780]], ['bus', 'Ir al trabajo', props.cTra, 280, [350, 470]]];
    var pt = function (a, r) {
      var q = (a - 90) * Math.PI / 180;
      return [CX + r * Math.cos(q), CY + r * Math.sin(q)];
    };
    var arco = function (a0, a1, r) {
      var p = pt(a0, r),
        q = pt(a1, r);
      return a1 - a0 < 0.3 ? '' : 'M ' + p + ' A ' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + q;
    };
    var dia = tramo(T, at - 0.04, at + 1.2),
      gym = tramo(T, props.cEjer - 0.2, props.cEjer + 0.4),
      hechos = act.filter(function (q) {
        return T >= q[2];
      }).length;
    var verde = 0;
    act.forEach(function (q) {
      verde += tramo(T, q[2], q[2] + 0.5);
    });
    var fin = act[act.length - 1][2];
    var tomas = [{
      x: 960,
      y: 480,
      z: 1.22
    }, {
      c: props.cEjer - 0.9,
      d: 1.4,
      x: 960,
      y: 540,
      z: 1
    }];
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur,
      empuje: 0
    }, /*#__PURE__*/React.createElement(K.Viaje, {
      T: T,
      tomas: tomas
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("path", {
      d: arco(0, 359.9 * dia, R),
      fill: "none",
      stroke: "rgba(20,17,15,0.10)",
      strokeWidth: 76
    }), /*#__PURE__*/React.createElement("path", {
      d: arco(66, 66 + 248 * verde / 5, R),
      fill: "none",
      stroke: GRN,
      strokeWidth: 76
    }), /*#__PURE__*/React.createElement("path", {
      d: arco(46, 46 + 18 * gym, R),
      fill: "none",
      stroke: YEL,
      strokeWidth: 76
    }), /*#__PURE__*/React.createElement("circle", {
      cx: CX,
      cy: CY,
      r: R + 40,
      fill: "none",
      stroke: INK,
      strokeWidth: 9,
      opacity: dia
    }), /*#__PURE__*/React.createElement("circle", {
      cx: CX,
      cy: CY,
      r: R - 40,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 9,
      opacity: dia
    })), /*#__PURE__*/React.createElement(E.Pos, {
      x: CX,
      y: CY - 20,
      e: ePop(T, props.cNeat, 0.5)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 168,
        letterSpacing: '-0.05em',
        color: INK
      }
    }, "NEAT")), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: CX,
      y: CY + 96,
      c: props.cGasto,
      tam: 0.92,
      peso: 600,
      color: TENUE,
      quieto: true
    }, "gasto fuera del ejercicio"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: pt(55, R + 74)[0],
      y: pt(55, R + 74)[1] - 16,
      c: props.cEjer,
      dir: "izq",
      ancla: "izq",
      tam: 1.05,
      fondo: "amarillo"
    }, "Tu entrenamiento"), act.map(function (q, i) {
      var p = q[4],
        hacia = pt(q[3], R + 44);
      return /*#__PURE__*/React.createElement(React.Fragment, {
        key: i
      }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(Traza, {
        T: T,
        c: q[2],
        dur: 0.35,
        d: 'M ' + hacia + ' L ' + lerp(hacia[0], p[0], 0.7) + ' ' + lerp(hacia[1], p[1], 0.7),
        g: 7,
        color: GRN
      })), /*#__PURE__*/React.createElement(Pop, {
        T: T,
        x: p[0],
        y: p[1],
        c: q[2],
        sonido: "pop"
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          background: BLANCO,
          borderRadius: 28,
          boxShadow: L.SOMBRA_CHICA,
          padding: '20px 30px 22px',
          display: 'flex',
          alignItems: 'center',
          gap: 20
        }
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: q[0],
        T: T,
        c: q[2] + 0.05,
        tam: 104,
        grosor: 9,
        acento: YEL
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: F,
          fontWeight: 800,
          fontSize: 42,
          color: INK,
          whiteSpace: 'nowrap'
        }
      }, q[1]))));
    }), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: CX,
      y: 92,
      c: at + 0.24,
      mono: true,
      tam: 0.7,
      color: TENUE,
      quieto: true
    }, "UN D\xCDA COMPLETO")));
  }

  // misma hora, misma rutina; el resto del dia es lo que cambia
  function EscDosPersonas(props) {
    var T = props.T,
      at = props.at;
    var abre = tramo(T, props.cUna - 0.35, props.cUna + 0.5, Easing.easeInOutQuart),
      cierra = tramo(T, props.cAunque - 0.2, props.cAunque + 0.6, Easing.easeInOutQuart),
      v = abre * (1 - cierra);
    var rep = 0.5 - 0.5 * Math.cos((T - at) * 3.0),
      g = [38 * 1 + 0, 0];
    var br = {
      I: [16, lerp(12, 150, rep)],
      D: [16, lerp(12, 150, rep)]
    };
    var persona = function (x, ropa, c, k) {
      return /*#__PURE__*/React.createElement(Tor, {
        T: T,
        x: x,
        y: 890,
        s: 0.4,
        c: c,
        ropa: ropa,
        brazos: k ? br : null,
        flex: k ? undefined : 0,
        musc: k ? {
          bic: 0.4 + 0.6 * rep
        } : null
      });
    };
    var pesas = function (x) {
      var p = HG.poseTor(br);
      return [p.izq.mano, p.der.mano].map(function (m, i) {
        var q = HG.enTor(x, 890, 0.4, m[0], m[1]);
        return /*#__PURE__*/React.createElement("g", {
          key: i,
          transform: 'translate(' + q[0] + ' ' + q[1] + ')'
        }, /*#__PURE__*/React.createElement("path", {
          d: "M -30 0 L 30 0",
          stroke: INK,
          strokeWidth: 9,
          strokeLinecap: "round"
        }), /*#__PURE__*/React.createElement("rect", {
          x: -46,
          y: -20,
          width: 20,
          height: 40,
          rx: 6,
          fill: YEL,
          stroke: INK,
          strokeWidth: 6
        }), /*#__PURE__*/React.createElement("rect", {
          x: 26,
          y: -20,
          width: 20,
          height: 40,
          rx: 6,
          fill: YEL,
          stroke: INK,
          strokeWidth: 6
        }));
      });
    };
    var kB = tramo(T, props.cGasto - 0.2, props.cGasto + 1.4, Easing.easeOutQuart);
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: 1 - v,
        transform: 'scale(' + (1 - 0.06 * v).toFixed(3) + ')'
      }
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: 520,
      y: 892,
      w: 420
    }), /*#__PURE__*/React.createElement(Suelo, {
      x: 1400,
      y: 892,
      w: 420
    }), persona(520, null, at + 0.05, true), persona(1400, {
      camiseta: YEL,
      short: INK
    }, at + 0.25, true), /*#__PURE__*/React.createElement(Svg, {
      op: clamp((T - at - 0.5) / 0.3, 0, 1)
    }, pesas(520), pesas(1400)), /*#__PURE__*/React.createElement(Ficha, {
      T: T,
      x: 960,
      y: 330,
      c: props.cHora,
      ico: "reloj",
      txt: "Misma hora",
      tam: 1.2,
      sonido: "pop",
      s: props.cGasto + 0.1
    }), /*#__PURE__*/React.createElement(Ficha, {
      T: T,
      x: 960,
      y: 470,
      c: props.cRut,
      ico: "mancuerna",
      txt: "Misma rutina",
      tam: 1.2,
      sonido: "pop",
      s: props.cGasto + 0.1
    }), cierra > 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 130,
      c: props.cGasto - 0.1,
      tam: 0.9,
      marcadas: ['muy', 'diferente']
    }, "Gasto del d\xEDa: muy diferente"), /*#__PURE__*/React.createElement(Svg, null, [[830, 0.42, GRY], [1090, 1, GRN]].map(function (q, i) {
      var h = 520 * q[1] * kB;
      return /*#__PURE__*/React.createElement("rect", {
        key: i,
        x: q[0] - 75,
        y: 890 - h,
        width: 150,
        height: h,
        rx: h > 30 ? 14 : 0,
        fill: q[2],
        stroke: INK,
        strokeWidth: h > 4 ? 9 : 0
      });
    }), /*#__PURE__*/React.createElement(Traza, {
      T: T,
      c: props.cGasto - 0.2,
      d: "M 700 890 L 1220 890",
      g: 9
    }))) : null), v > 0.001 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0
      }
    }, [[-1, props.sofa, 'Sentado todo el día', RED, props.cUna, 4], [1, props.camina, 'En movimiento todo el día', GRN, props.cOtra, 0]].map(function (q, i) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: i ? 966 : 0,
          width: 954,
          overflow: 'hidden',
          transform: 'translateX(' + (q[0] * 960 * (1 - v)).toFixed(1) + 'px)',
          background: INK
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0,
          transform: 'scale(' + (1.04 + 0.006 * (T - at - 6)).toFixed(4) + ')',
          filter: i === 1 && T < q[4] + 0.25 ? 'grayscale(' + (1 - tramo(T, q[4] - 0.35, q[4] + 0.25)).toFixed(3) + ') brightness(' + (0.55 + 0.45 * tramo(T, q[4] - 0.35, q[4] + 0.25)).toFixed(3) + ')' : undefined
        }
      }, /*#__PURE__*/React.createElement(K.Clip, {
        T: T,
        clip: q[1],
        c: props.cUna - 0.4,
        bucle: true,
        foco: i ? [0.5, 0.5] : [0.5, 0.5],
        velocidad: 0.9
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(0deg, rgba(12,10,9,0.62) 0%, rgba(12,10,9,0) 40%)'
        }
      }));
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 954,
        top: 0,
        width: 12,
        height: 1080 * v,
        background: YEL
      }
    }), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 477,
      y: 920,
      c: props.cUna + 0.3,
      s: props.cAunque - 0.2,
      dir: "ninguna",
      tam: 1.3,
      fondo: "rojo",
      sombra: true
    }, "Sentada casi todo el d\xEDa"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 1443,
      y: 760,
      c: props.cPau,
      s: props.cAunque - 0.2,
      dir: "ninguna",
      tam: 1.15,
      fondo: "verde",
      sombra: true
    }, "Pausas activas"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 1443,
      y: 846,
      c: props.cCam,
      s: props.cAunque - 0.2,
      dir: "ninguna",
      tam: 1.15,
      fondo: "verde",
      sombra: true
    }, "Camina"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 1443,
      y: 932,
      c: props.cEsc,
      s: props.cAunque - 0.2,
      dir: "ninguna",
      tam: 1.15,
      fondo: "verde",
      sombra: true
    }, "Usa las escaleras")) : null);
  }

  // un minuto, dos, tres... y despues la mezcla cardio y pesas (pip)
  function EscMinutos(props) {
    var T = props.T,
      at = props.at,
      Y = 880;
    var f = tramo(T, props.cBal - 0.5, props.cBal + 0.3, Easing.easeInOutQuart);
    var ms = [props.c1, props.c2, props.c3],
      xs = [230, 460, 690];
    var sig = [1, 2, 3].map(function (i) {
      return props.cMas + (i - 1) * 0.35;
    });
    var vel = 1.7,
      minutos = 0,
      golpeMin = 0;
    ms.concat(sig).forEach(function (c) {
      minutos += prog(T, c, 0.4);
      var gm = clamp((T - c) / 0.35, 0, 1);
      if (gm > 0 && gm < 1) golpeMin = Math.max(golpeMin, Math.sin(Math.PI * gm));
      sonido('click', c, 0.3);
    });
    var osc = Math.sin((T - props.cBal) * 2.4) * 13 * Math.exp(-Math.max(0, T - props.cBal) * 0.55) * (f > 0 ? 1 : 0);
    var a = osc * Math.PI / 180,
      px = 720,
      py = 420,
      bl = 400;
    var L1 = [px - bl * Math.cos(a), py - bl * Math.sin(a)],
      R1 = [px + bl * Math.cos(a), py + bl * Math.sin(a)];
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: 1 - f,
        transform: 'translateY(' + (-120 * f).toFixed(1) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 150,
      c: props.cCom,
      s: props.cPoco - 0.15,
      ancla: "izq",
      tam: 1.1,
      marcadas: ['comienzo:verde']
    }, "Es un comienzo"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 150,
      c: props.cPoco,
      ancla: "izq",
      tam: 1.1,
      marcadas: ['poquito']
    }, "De a poquito"), /*#__PURE__*/React.createElement(Suelo, {
      x: 430,
      y: 992,
      w: 720
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("path", {
      d: "M 130 930 L 730 930",
      stroke: INK,
      strokeWidth: 62,
      strokeLinecap: "round"
    }), [0, 1, 2, 3, 4, 5, 6].map(function (i) {
      var x = 730 - (i * 88 + (T - at) * vel * 118) % 616;
      return /*#__PURE__*/React.createElement("path", {
        key: i,
        d: 'M ' + x + ' 930 l 34 0',
        stroke: GRY,
        strokeWidth: 9,
        strokeLinecap: "round"
      });
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 716 910 L 770 560 M 690 548 L 806 548",
      stroke: INK,
      strokeWidth: 17,
      strokeLinecap: "round"
    })), /*#__PURE__*/React.createElement(Camina, {
      T: T,
      x: 420,
      y: 906,
      s: 0.46,
      n: (T - at) * vel,
      fijo: true,
      c: at + 0.05
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(1110 400) scale(' + (Easing.easeOutBack(clamp((T - at - 0.2) / 0.5, 0, 1)) * (1 + 0.05 * golpeMin)).toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 0 -262 L 0 -226 M -40 -272 L 40 -272",
      stroke: INK,
      strokeWidth: 22,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      r: 224,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 13
    }), /*#__PURE__*/React.createElement("circle", {
      r: 186,
      fill: "none",
      stroke: "rgba(20,17,15,0.10)",
      strokeWidth: 34
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 0 -166 L 0 -206",
      stroke: RED,
      strokeWidth: 15,
      strokeLinecap: "round",
      transform: 'rotate(' + ((T - at) * 100 % 360).toFixed(1) + ')'
    }), /*#__PURE__*/React.createElement("circle", {
      r: 186,
      fill: "none",
      stroke: YEL,
      strokeWidth: 34,
      pathLength: 1,
      strokeDasharray: "1 1",
      strokeDashoffset: 1 - clamp(minutos / 6, 0, 1),
      transform: "rotate(-90)",
      strokeLinecap: "round",
      opacity: minutos > 0.02 ? 1 : 0
    }))), /*#__PURE__*/React.createElement(E.Pos, {
      x: 1110,
      y: 384,
      e: ePop(T, at + 0.35, 0.5)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 190,
        letterSpacing: '-0.05em',
        color: INK,
        transform: 'scale(' + (1 + 0.12 * golpeMin).toFixed(3) + ')'
      }
    }, Math.round(minutos))), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: 1110,
      y: 500,
      c: at + 0.4,
      mono: true,
      tam: 0.8,
      color: TENUE,
      quieto: true
    }, "MINUTOS")), f > 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: f,
        transform: 'translateY(' + (200 * (1 - f)).toFixed(1) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 150,
      c: props.cBal,
      ancla: "izq",
      tam: 1.0,
      marcadas: ['equilibrio:verde']
    }, "Busca el equilibrio"), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + px + ' ' + py + ' L ' + px + ' 900 M ' + (px - 150) + ' 900 L ' + (px + 150) + ' 900',
      stroke: INK,
      strokeWidth: 16,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M ' + L1 + ' L ' + R1,
      stroke: INK,
      strokeWidth: 17,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: px,
      cy: py,
      r: 20,
      fill: YEL,
      stroke: INK,
      strokeWidth: 9
    }), [L1, R1].map(function (q, i) {
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        transform: 'translate(' + q[0] + ' ' + q[1] + ')'
      }, /*#__PURE__*/React.createElement("path", {
        d: "M 0 0 L -130 260 M 0 0 L 130 260",
        stroke: INK,
        strokeWidth: 7
      }), /*#__PURE__*/React.createElement("path", {
        d: "M -170 260 L 170 260 Q 150 344 0 344 Q -150 344 -170 260 Z",
        fill: i ? YEL : GRN,
        stroke: INK,
        strokeWidth: 11,
        strokeLinejoin: "round"
      }));
    })), [[L1, 'zapatilla', 'Cardio', props.cCardio], [R1, 'mancuerna', 'Pesas', props.cPesas]].map(function (q, i) {
      return /*#__PURE__*/React.createElement(React.Fragment, {
        key: i
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: q[0][0] - 95,
          top: q[0][1] + 82,
          opacity: clamp((T - q[3]) / 0.2, 0, 1),
          transform: 'translateY(' + (-120 * (1 - Easing.easeOutCubic(clamp((T - q[3]) / 0.35, 0, 1)))).toFixed(1) + 'px)'
        }
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: q[1],
        p: 1,
        tam: 190,
        grosor: 9,
        acento: BLANCO
      })), /*#__PURE__*/React.createElement(E.Titulo, {
        T: T,
        x: q[0][0],
        y: q[0][1] + 420,
        c: q[3],
        tam: 0.66,
        quieto: true
      }, q[2]));
    })) : null);
  }

  // la rueda de la culpa: comi -> me siento culpable -> me castigo con cardio. No funciona asi (dividida, camara der)
  function EscCastigo(props) {
    var T = props.T,
      at = props.at,
      CX = 560,
      CY = 640,
      R = 262;
    var pasos = [['pizza', 'Excesos', props.cCom, -90], ['jarra', 'Culpa', props.cBien, 30], ['cardio', 'Castigo', props.cCar, 150]];
    var gira = props.cCar + 0.6,
      vueltas = T > gira ? T - gira : 0;
    var rompe = clamp((T - props.cNo) / 0.5, 0, 1),
      fuera = tramo(T, props.cSobre - 0.4, props.cSobre + 0.2);
    var sat = 0.3 * tramo(T, props.cSobre, props.cSobre + 0.8) + 0.7 * tramo(T, props.cSobre + 1.4, props.cSat + 0.2, Easing.easeInOutSine),
      tie = Math.sin(T * 34) * 3 * sat;
    var brS = {
        I: [142 + tie, 176],
        D: [142 - tie, 176]
      },
      pS = HG.poseTor(brS),
      mS = HG.enTor(400, 985, 0.42, 600, (pS.izq.mano[1] + pS.der.mano[1]) / 2 - 8);
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur,
      dividida: true
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: 1 - fuera,
        transform: 'scale(' + (1 - 0.1 * fuera).toFixed(3) + ')',
        transformOrigin: CX + 'px ' + CY + 'px',
        filter: rompe > 0 ? 'grayscale(' + (0.8 * rompe).toFixed(2) + ')' : undefined
      }
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 90,
      y: 150,
      c: at + 0.08,
      s: props.cNo - 0.1,
      ancla: "izq",
      tam: 0.94,
      marcadas: ['castigo:rojo']
    }, "\xBFCardio como castigo?"), /*#__PURE__*/React.createElement(Svg, null, [0, 1, 2].map(function (i) {
      var a0 = (-90 + i * 120 + 34) * Math.PI / 180,
        a1 = (-90 + i * 120 + 86) * Math.PI / 180,
        c = i < 2 ? pasos[i + 1][2] - 0.35 : props.cCar + 0.5;
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement(Traza, {
        T: T,
        c: c,
        dur: 0.4,
        g: 12,
        d: 'M ' + (CX + R * Math.cos(a0)) + ' ' + (CY + R * Math.sin(a0)) + ' A ' + R + ' ' + R + ' 0 0 1 ' + (CX + R * Math.cos(a1)) + ' ' + (CY + R * Math.sin(a1))
      }), T > c + 0.3 ? /*#__PURE__*/React.createElement("path", {
        d: "M -20 -16 L 8 0 L -20 16",
        fill: "none",
        stroke: INK,
        strokeWidth: 12,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        transform: 'translate(' + (CX + R * Math.cos(a1)) + ' ' + (CY + R * Math.sin(a1)) + ') rotate(' + (-90 + i * 120 + 86 + 90) + ')'
      }) : null);
    }), vueltas > 0 && rompe <= 0 ? /*#__PURE__*/React.createElement("circle", {
      cx: CX + R * Math.cos((-90 + vueltas * 95) * Math.PI / 180),
      cy: CY + R * Math.sin((-90 + vueltas * 95) * Math.PI / 180),
      r: 20,
      fill: RED,
      stroke: INK,
      strokeWidth: 7
    }) : null), pasos.map(function (q, i) {
      var a = q[3] * Math.PI / 180,
        x = CX + R * 1.02 * Math.cos(a),
        y = CY + R * Math.sin(a);
      return /*#__PURE__*/React.createElement(React.Fragment, {
        key: i
      }, /*#__PURE__*/React.createElement(Pop, {
        T: T,
        x: x,
        y: y,
        c: q[2],
        sonido: "pop"
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 210,
          height: 210,
          borderRadius: 105,
          background: BLANCO,
          border: '10px solid ' + INK,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: L.SOMBRA_CHICA
        }
      }, i === 0 ? /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          marginLeft: -6
        }
      }, /*#__PURE__*/React.createElement(Com, {
        n: "pizza",
        tam: 96
      }), /*#__PURE__*/React.createElement(Com, {
        n: "gaseosa",
        tam: 96
      })) : i === 1 ? /*#__PURE__*/React.createElement("svg", {
        width: 150,
        height: 150,
        viewBox: "0 0 150 150"
      }, /*#__PURE__*/React.createElement("circle", {
        cx: 75,
        cy: 75,
        r: 56,
        fill: BLANCO,
        stroke: INK,
        strokeWidth: 9
      }), /*#__PURE__*/React.createElement("path", {
        d: "M 46 58 L 62 64 M 104 58 L 88 64 M 50 104 Q 75 82 100 104",
        fill: "none",
        stroke: INK,
        strokeWidth: 8,
        strokeLinecap: "round"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: 56,
        cy: 76,
        r: 6,
        fill: INK
      }), /*#__PURE__*/React.createElement("circle", {
        cx: 94,
        cy: 76,
        r: 6,
        fill: INK
      })) : /*#__PURE__*/React.createElement(E.Ico, {
        n: "zapatilla",
        T: T,
        c: q[2],
        tam: 150,
        grosor: 10,
        acento: RED
      }))), /*#__PURE__*/React.createElement(E.Texto, {
        T: T,
        x: i === 0 ? x + 130 : x,
        y: i === 0 ? y - 20 : y + 146,
        ancla: i === 0 ? 'izq' : undefined,
        c: q[2] + 0.15,
        tam: 1.1,
        peso: 800,
        quieto: true
      }, q[1]));
    })), /*#__PURE__*/React.createElement(E.Tacha, {
      T: T,
      x: CX,
      y: CY,
      c: props.cNo,
      s: props.cSobre - 0.4,
      tam: 230
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 90,
      y: 150,
      c: props.cNo + 0.05,
      s: props.cSobre - 0.3,
      ancla: "izq",
      tam: 1.1,
      marcadas: ['No', 'funciona', 'así'].map(function (w) {
        return w + ':rojo';
      })
    }, "No funciona as\xED"), fuera > 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: fuera
      }
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 90,
      y: 190,
      c: props.cSobre,
      ancla: "izq",
      tam: 1.05,
      marcadas: ['sobreesfuerces:rojo']
    }, 'No te\nsobreesfuerces'), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: 400,
      y: 985,
      s: 0.42,
      c: props.cSobre + 0.1,
      boca: sat > 0.5 ? 'dientes' : 'triste',
      gesto: {
        cejas: 'triste',
        cara: {
          color: RED,
          v: 0.55 * sat
        },
        mejillas: sat > 0.5
      },
      brazos: brS
    }), /*#__PURE__*/React.createElement(Svg, {
      op: clamp((T - props.cSobre - 0.3) / 0.2, 0, 1)
    }, /*#__PURE__*/React.createElement(BarraManos, {
      x: mS[0],
      y: mS[1],
      w: 660,
      s: 1.15
    })), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("rect", {
      x: 830,
      y: 420,
      width: 170,
      height: 500,
      rx: 36,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 12,
      opacity: prog(T, props.cSobre + 0.2, 0.3)
    }), /*#__PURE__*/React.createElement("rect", {
      x: 850,
      y: 440 + 460 * (1 - sat),
      width: 130,
      height: 460 * sat,
      rx: 22,
      fill: sat > 0.75 ? RED : YEL
    })), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 915,
      y: 970,
      c: props.cSat,
      dir: "arriba",
      fondo: "rojo",
      tam: 1.05
    }, "Saturado")) : null);
  }

  /* =========================================================
     HABITO 5: FUERZA
     ========================================================= */

  // barra olimpica de frente que sigue a las manos de Tor
  function BarraManos(props) {
    var y = props.y,
      x = props.x,
      w = props.w || 520,
      s = props.s || 1;
    var disco = function (dx, h, c, g) {
      return /*#__PURE__*/React.createElement("rect", {
        x: x + dx - g / 2,
        y: y - h / 2,
        width: g,
        height: h,
        rx: 8,
        fill: c,
        stroke: INK,
        strokeWidth: 8 * s
      });
    };
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (x - w / 2) + ' ' + y + ' L ' + (x + w / 2) + ' ' + y,
      stroke: INK,
      strokeWidth: 13 * s,
      strokeLinecap: "round"
    }), disco(-w / 2 + 62 * s, 190 * s, YEL, 34 * s), disco(-w / 2 + 24 * s, 130 * s, INK, 26 * s), disco(w / 2 - 62 * s, 190 * s, YEL, 34 * s), disco(w / 2 - 24 * s, 130 * s, INK, 26 * s));
  }

  // Tor empuja la barra: perder grasa + conservar musculo = fuerza, prioridad numero uno
  function EscPrioridad(props) {
    var T = props.T,
      at = props.at,
      X = 1330,
      Y = 930,
      s = 0.5;
    var ciclo = (T - at) / 2.6 % 1,
      k = ciclo < 0.4 ? Easing.easeOutCubic(ciclo / 0.4) : ciclo < 0.55 ? 1 : 1 - Easing.easeInOutSine((ciclo - 0.55) / 0.45);
    var br = {
      I: [lerp(62, 150, k), lerp(188, 176, k)],
      D: [lerp(62, 150, k), lerp(188, 176, k)]
    };
    var p = HG.poseTor(br),
      m = HG.enTor(X, Y, s, 600, (p.izq.mano[1] + p.der.mano[1]) / 2 - 8);
    var uno = T >= props.cUno;
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: X,
      y: Y,
      w: 620
    }), uno ? /*#__PURE__*/React.createElement(E.Pos, {
      x: X,
      y: 470,
      e: ePop(T, props.cUno, 0.6),
      z: 0
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 900,
        letterSpacing: '-0.06em',
        color: YEL,
        lineHeight: 0.8
      }
    }, "1")) : null, /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: X,
      y: Y,
      s: s,
      c: at + 0.05,
      brazos: br,
      musc: {
        delt: 0.35 + 0.65 * k,
        tri: 1,
        pec: 0.4,
        bic: 0
      },
      boca: k > 0.2 && k < 0.95 ? 'dientes' : 'sonrisa'
    }), /*#__PURE__*/React.createElement(Svg, {
      op: clamp((T - at - 0.35) / 0.2, 0, 1)
    }, /*#__PURE__*/React.createElement(BarraManos, {
      x: m[0],
      y: m[1],
      w: 880,
      s: 1.05
    })), /*#__PURE__*/React.createElement(Ficha, {
      T: T,
      x: 110,
      y: 250,
      ancla: "izq",
      c: props.cGrasa,
      ico: "baja",
      txt: "Perder grasa",
      tam: 1.5,
      sonido: "pop"
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 190,
      y: 375,
      c: props.cMus - 0.15,
      tam: 0.9
    }, "+"), /*#__PURE__*/React.createElement(Ficha, {
      T: T,
      x: 110,
      y: 500,
      ancla: "izq",
      c: props.cMus,
      ico: "candado",
      txt: "Conservar m\xFAsculo",
      tam: 1.5,
      sonido: "pop"
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 690,
      c: props.cFuerza,
      ancla: "izq",
      tam: 1.35,
      marcadas: ['fuerza']
    }, "= fuerza"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 110,
      y: 860,
      c: props.cUno,
      dir: "ninguna",
      ancla: "izq",
      tam: 1.75
    }, "Prioridad n\xFAmero uno"));
  }

  // vuelve la casa del musculo: el entrenamiento es la senal de "no la tumbes"
  function EscSenal(props) {
    var T = props.T,
      at = props.at,
      X = 1330,
      Y = 880;
    var ondas = [];
    if (T > props.cSenal - 0.1) for (var i = 0; i < 4; i++) {
      var u = ((T - props.cSenal) * 0.62 + i / 4) % 1;
      if (T - props.cSenal + 0.1 < i * 0.4) continue;
      var x = lerp(560, 960, u),
        h = 60 + 130 * u;
      ondas.push(/*#__PURE__*/React.createElement("path", {
        key: i,
        d: 'M ' + x + ' ' + (600 - h) + ' Q ' + (x + h * 0.62) + ' 600 ' + x + ' ' + (600 + h),
        fill: "none",
        stroke: YEL,
        strokeWidth: 20,
        strokeLinecap: "round",
        opacity: Math.sin(Math.PI * u)
      }));
    }
    var late = T > props.cSenal ? 0.012 * Math.sin((T - props.cSenal) * 7.8) : 0;
    var rep = 0.5 - 0.5 * Math.cos((T - at) * 3.6);
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: X,
      y: Y + 8,
      w: 740
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("path", {
      d: 'M 980 ' + Y + ' L 1700 ' + Y,
      stroke: INK,
      strokeWidth: 9,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + X + ' ' + Y + ') scale(' + (1 + late) + ') translate(' + -X + ' ' + -Y + ')'
    }, /*#__PURE__*/React.createElement(Casa, {
      T: T,
      x: X,
      y: Y,
      k: 1
    })), ondas), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: 390,
      y: 930,
      s: 0.46,
      c: at + 0.02,
      brazos: {
        I: [16, lerp(12, 152, rep)],
        D: [16, lerp(12, 152, rep)]
      },
      musc: {
        bic: 0.3 + 0.7 * rep
      }
    }), /*#__PURE__*/React.createElement(Svg, null, function () {
      var p = HG.poseTor({
        I: [16, lerp(12, 152, rep)],
        D: [16, lerp(12, 152, rep)]
      });
      return [p.izq.mano, p.der.mano].map(function (m, i) {
        var q = HG.enTor(390, 930, 0.46, m[0], m[1]);
        return /*#__PURE__*/React.createElement("g", {
          key: i,
          transform: 'translate(' + q[0] + ' ' + q[1] + ') scale(1.15)'
        }, /*#__PURE__*/React.createElement("path", {
          d: "M -30 0 L 30 0",
          stroke: INK,
          strokeWidth: 9,
          strokeLinecap: "round"
        }), /*#__PURE__*/React.createElement("rect", {
          x: -46,
          y: -20,
          width: 20,
          height: 40,
          rx: 6,
          fill: YEL,
          stroke: INK,
          strokeWidth: 6
        }), /*#__PURE__*/React.createElement("rect", {
          x: 26,
          y: -20,
          width: 20,
          height: 40,
          rx: 6,
          fill: YEL,
          stroke: INK,
          strokeWidth: 6
        }));
      });
    }()), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: X,
      y: 960,
      c: props.cLadr,
      dir: "arriba",
      tam: 1.05
    }, "Prote\xEDna = ladrillos"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 150,
      c: props.cSenal,
      ancla: "izq",
      tam: 1.05,
      marcadas: ['señal']
    }, "Fuerza = la se\xF1al"), /*#__PURE__*/React.createElement(E.Burbuja, {
      T: T,
      x: 1540,
      y: 280,
      c: props.cCons,
      tam: 1.05,
      cola: "abajo"
    }, "\xA1No la tumbes!"));
  }

  // Binmahfoz 2025: la tarjeta y lo que encontro (dieta sola contra dieta + fuerza)
  function EscFuerzaEstudio(props) {
    var T = props.T,
      at = props.at,
      X2 = 2900;
    var tomas = [{
      x: 960,
      y: 540,
      z: 1
    }, {
      c: at + 0.4,
      d: props.cCons - at - 0.8,
      x: 960,
      y: 540,
      z: 1.07,
      ease: Easing.easeInOutSine
    }, {
      c: props.cCons - 0.75,
      d: 1.1,
      x: X2,
      y: 540,
      z: 1,
      ease: Easing.easeInOutQuart
    }];
    var kM = tramo(T, props.cCons, props.cCons + 1.4),
      kG = tramo(T, props.cGrasa, props.cGrasa + 1.3),
      kF = tramo(T, props.cFue, props.cFue + 0.8);
    var fig = function (x, m, g, ropa, c) {
      return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Suelo, {
        x: x,
        y: 890,
        w: 430
      }), /*#__PURE__*/React.createElement(Tor, {
        T: T,
        x: x,
        y: 890,
        s: 0.42,
        c: c,
        ropa: ropa,
        panza: 0.9 - g,
        musc: {
          pec: m,
          delt: m,
          bic: m,
          cuad: m
        },
        flex: m > 0.5 ? kF : 0,
        boca: m > 0.5 ? 'sonrisa' : 'ondulada'
      }));
    };
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur,
      empuje: 0
    }, /*#__PURE__*/React.createElement(K.Viaje, {
      T: T,
      tomas: tomas
    }, /*#__PURE__*/React.createElement(K.Estudio, {
      T: T,
      x: 840,
      y: 540,
      w: 1320,
      c: at + 0.1,
      revista: "BMJ OPEN SPORT & EXERCISE MEDICINE",
      ano: "2025",
      tipo: "25 ENSAYOS CL\xCDNICOS",
      fs: 48,
      rot: -1,
      titulo: "Effect of resistance exercise on body composition, muscle strength and cardiometabolic health during dietary weight loss in people living with overweight or obesity: a systematic review and meta-analysis",
      resaltar: [{
        txt: 'resistance exercise',
        c: props.cIncor - 0.1
      }, {
        txt: 'body composition',
        c: props.cIncor + 1.2
      }, {
        txt: 'during dietary weight loss',
        c: props.cProc
      }],
      autores: "Binmahfoz A, Dighriri A, Gray C, Gray SR",
      doi: "10.1136/bmjsem-2024-002363"
    }), fig(X2 - 560, 0.12, 0.45 * Math.max(kG, 0.0), {
      camiseta: GRY,
      mangas: false,
      short: BLANCO
    }, props.cCons - 0.4), fig(X2 + 40, 0.12 + 0.88 * kM, 0.45 * kG + 0.42 * kG, null, props.cCons - 0.25), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: X2 - 560,
      y: 960,
      c: props.cCons - 0.2,
      dir: "arriba",
      tam: 1.2,
      fondo: "blanco"
    }, "Solo dieta"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: X2 + 40,
      y: 960,
      c: props.cCons,
      dir: "arriba",
      tam: 1.2,
      fondo: "amarillo"
    }, "Dieta + fuerza"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: X2 - 850,
      y: 130,
      c: props.cCons - 0.1,
      ancla: "izq",
      tam: 0.8
    }, "Comparado con solo hacer dieta"), [['Más masa magra conservada', props.cCons + 0.4], ['Más grasa perdida', props.cGrasa], ['Más fuerza', props.cFue]].map(function (q, i) {
      return /*#__PURE__*/React.createElement(E.Pos, {
        key: i,
        x: X2 + 330,
        y: 360 + i * 150,
        e: entra(T, q[1], {
          dx: 60,
          dy: 0
        }),
        ancla: "izq"
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 24
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 82,
          height: 82,
          borderRadius: 41,
          background: GRN,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }
      }, /*#__PURE__*/React.createElement("svg", {
        width: 48,
        height: 48,
        viewBox: "0 0 48 48"
      }, /*#__PURE__*/React.createElement(Traza, {
        T: T,
        c: q[1] + 0.1,
        dur: 0.3,
        d: "M 8 26 L 20 38 L 41 12",
        color: BLANCO,
        g: 8
      }))), /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 800,
          fontSize: 45,
          color: INK,
          letterSpacing: '-0.02em',
          width: 420,
          lineHeight: 1.08
        }
      }, q[0])));
    })));
  }

  // 2 a 3 veces por semana (pip)
  function EscSemanaFuerza(props) {
    var T = props.T,
      at = props.at,
      w = 160,
      x0 = 110;
    var d = [[0, props.c2], [2, props.c2 + 0.3], [4, props.c3]];
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 180,
      c: props.cPunto,
      ancla: "izq",
      tam: 1.0,
      s: props.c2 - 0.15
    }, "Punto de partida"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 180,
      c: props.c2,
      ancla: "izq",
      tam: 1.25,
      marcadas: ['2', 'a', '3', 'veces']
    }, "2 a 3 veces por semana"), DIAS.map(function (l, i) {
      var hit = d.filter(function (q) {
          return q[0] === i;
        })[0],
        on = hit ? prog(T, hit[1], 0.35, Easing.easeOutQuart) : 0,
        bote = hit ? 1 + 0.12 * Math.sin(Math.PI * clamp((T - hit[1]) / 0.35, 0, 1)) : 1;
      if (hit) sonido('golpe', hit[1] + 0.12, 0.3);
      return /*#__PURE__*/React.createElement(E.Pos, {
        key: i,
        x: x0 + w / 2 + i * (w + 22),
        y: 470,
        e: entra(T, at - 0.02 + i * 0.05, {
          dy: 70
        }),
        dy: deriva(T, i * 0.4, 3),
        esc: bote
      }, /*#__PURE__*/React.createElement(Casilla, {
        dia: l,
        w: w,
        h: 220,
        fondo: on > 0.02 ? i === 4 ? '#FFE98A' : YEL : BLANCO,
        colorDia: on > 0.5 ? INK : undefined
      }, hit ? /*#__PURE__*/React.createElement("div", {
        style: {
          transform: 'translateY(' + (-240 * (1 - on)).toFixed(1) + 'px) scale(1)',
          opacity: on
        }
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: "mancuerna",
        p: 1,
        tam: 124,
        grosor: 10,
        acento: BLANCO
      })) : null));
    }), /*#__PURE__*/React.createElement(Ficha, {
      T: T,
      x: 110,
      y: 760,
      ancla: "izq",
      c: props.cNivel,
      txt: "Seg\xFAn tu nivel actual",
      tam: 1.2,
      ico: "barras"
    }));
  }

  // medidor de esfuerzo que va encima de la toma de las flexiones
  function Esfuerzo(props) {
    var T = props.T,
      X = 520,
      Y = 930,
      W = 880;
    var e = entra(T, props.c, {
        dy: 60
      }),
      k = 0.16;
    k = lerp(k, 0.97, tramo(T, props.cDes - 0.7, props.cDes + 0.1));
    k = lerp(k, 0.68, tramo(T, props.cInc - 0.8, props.cInc));
    k += 0.012 * Math.sin(T * 7);
    if (T < props.c) return null;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(E.Pos, {
      x: X,
      y: Y,
      e: e,
      ancla: "izq"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: W,
        height: 66,
        borderRadius: 33,
        overflow: 'hidden',
        display: 'flex',
        border: '8px solid ' + INK,
        boxSizing: 'border-box',
        background: BLANCO,
        boxShadow: L.SOMBRA_CHICA
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 40,
        background: GRY
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 40,
        background: GRN
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 20,
        background: RED
      }
    })), /*#__PURE__*/React.createElement("svg", {
      width: 60,
      height: 60,
      viewBox: "0 0 60 60",
      style: {
        position: 'absolute',
        left: W * k - 30,
        top: -62,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 6 6 L 54 6 L 30 50 Z",
      fill: YEL,
      stroke: INK,
      strokeWidth: 8,
      strokeLinejoin: "round"
    }))), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: X + W * 0.9,
      y: Y - 125,
      c: props.cDes - 0.1,
      s: props.cInc - 0.7,
      dir: "ninguna",
      fondo: "rojo",
      tam: 1.15,
      sombra: true
    }, "Hasta el desmayo no"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: X + W * 0.6,
      y: Y - 125,
      c: props.cInc,
      dir: "ninguna",
      fondo: "verde",
      tam: 1.3,
      sombra: true
    }, "Hasta sentir la incomodidad"));
  }

  // dos piezas que encajan: fuerza + cardio
  function EscPuzzle(props) {
    var T = props.T,
      at = props.at,
      Y = 560;
    var j = Easing.easeInCubic(clamp((T - props.cAmbas + 0.1) / 0.5, 0, 1)),
      hecho = T >= props.cAmbas + 0.4;
    var g = Math.exp(-Math.max(0, T - props.cAmbas - 0.4) * 6) * (hecho ? 1 : 0);
    if (hecho) sonido('golpe', props.cAmbas + 0.4, 0.5);
    var aleja = tramo(T, props.cRec - 0.3, props.cRec + 0.5);
    var dx = lerp(230, 0, j);
    var pieza = function (izq) {
      // lengueta a la derecha en la izquierda, hueco en la derecha
      return izq ? 'M -420 -210 L 0 -210 L 0 -70 C 40 -110 110 -80 110 0 C 110 80 40 110 0 70 L 0 210 L -420 210 Z' : 'M 0 -210 L 420 -210 L 420 210 L 0 210 L 0 70 C 40 110 110 80 110 0 C 110 -80 40 -110 0 -70 Z';
    };
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transform: 'translateY(' + (-70 * aleja).toFixed(1) + 'px) scale(' + (1 + 0.05 * g - 0.12 * aleja).toFixed(4) + ')'
      }
    }, /*#__PURE__*/React.createElement(Svg, null, [[true, props.cFue, YEL, -dx], [false, props.cCar, GRN, dx]].map(function (q, i) {
      var e = ePop(T, q[1], 0.5);
      // antes de nombrarla, el hueco de la pieza ya esta dibujado con guiones
      if (e.opacity < 0.6) return /*#__PURE__*/React.createElement("path", {
        key: i,
        d: pieza(q[0]),
        transform: 'translate(' + (960 + q[3] - 40) + ' ' + (Y + deriva(T, i, 4)) + ')',
        fill: "rgba(255,255,255,0.6)",
        stroke: GRY,
        strokeWidth: 9,
        strokeDasharray: "26 22",
        strokeDashoffset: -T * 40,
        strokeLinejoin: "round",
        opacity: prog(T, at - 0.1, 0.4)
      });
      return e.opacity > 0 ? /*#__PURE__*/React.createElement("g", {
        key: i,
        transform: 'translate(' + (960 + q[3] - 40) + ' ' + (Y + deriva(T, i, 4) * (hecho ? 0 : 1)) + ') scale(' + e.escala.toFixed(3) + ')',
        opacity: e.opacity
      }, /*#__PURE__*/React.createElement("path", {
        d: pieza(q[0]),
        fill: q[2],
        stroke: INK,
        strokeWidth: 13,
        strokeLinejoin: "round"
      })) : null;
    })), /*#__PURE__*/React.createElement(E.Pos, {
      x: 960 - dx - 250,
      y: Y - 50,
      e: ePop(T, props.cFue + 0.1)
    }, /*#__PURE__*/React.createElement(E.Ico, {
      n: "mancuerna",
      p: 1,
      tam: 190,
      grosor: 9,
      acento: BLANCO
    })), /*#__PURE__*/React.createElement(E.Pos, {
      x: 960 + dx + 230,
      y: Y - 50,
      e: ePop(T, props.cCar + 0.1)
    }, /*#__PURE__*/React.createElement(E.Ico, {
      n: "corazon",
      p: 1,
      tam: 180,
      grosor: 9,
      acento: BLANCO
    })), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960 - dx - 250,
      y: Y + 118,
      c: props.cFue + 0.1,
      tam: 0.66,
      quieto: true
    }, "Fuerza"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960 + dx + 230,
      y: Y + 118,
      c: props.cCar + 0.1,
      tam: 0.66,
      quieto: true
    }, "Cardio")), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 170,
      c: props.cAmbas + 0.5,
      tam: 0.95
    }, "Se complementan"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 900,
      c: props.cRec,
      tam: 1.2,
      marcadas: ['recomposición']
    }, "Mejor recomposici\xF3n corporal"));
  }
  Object.assign(HG, {
    andar: andar,
    Camina: Camina,
    Persona: Persona,
    BarraManos: BarraManos,
    Esfuerzo: Esfuerzo,
    EscDosPlatos: EscDosPlatos,
    EscFrutaJugo: EscFrutaJugo,
    EscHall: EscHall,
    EscPasos: EscPasos,
    EscNeat: EscNeat,
    EscDosPersonas: EscDosPersonas,
    EscMinutos: EscMinutos,
    EscCastigo: EscCastigo,
    EscPrioridad: EscPrioridad,
    EscSenal: EscSenal,
    EscFuerzaEstudio: EscFuerzaEstudio,
    EscSemanaFuerza: EscSemanaFuerza,
    EscPuzzle: EscPuzzle
  });
})(window);
