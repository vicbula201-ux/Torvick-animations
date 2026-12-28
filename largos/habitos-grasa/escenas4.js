/* GENERADO por compilar.js desde largos/habitos-grasa/escenas4.jsx — no editar a mano. */
/* ============================================================
   escenas4.jsx — "8 habitos para perder grasa", escenas de las correcciones
   Cubren los ratos en que Victor lee o mira a otro lado (regla del autor:
   "solamente ponme cuando estoy hablando a la camara").
   Usa las ayudas de escenas.jsx (window.HG).
   ============================================================ */
(function (global) {
  var React = global.React;
  var L = global.LARGOS,
    E = L.E,
    K = L.K,
    mov = L.mov,
    HG = global.HG;
  var Easing = global.Easing,
    clamp = global.clamp;
  var INK = '#14110F',
    YEL = '#FFD400',
    RED = '#E03A2F',
    GRN = '#16A06A',
    GRY = '#C9C3B8',
    BLANCO = '#FFFFFF';
  var F = L.F,
    sonido = L.sonido,
    sale = mov.sale,
    entra = mov.entra;
  var lerp = HG.lerp,
    tramo = HG.tramo,
    ePop = HG.ePop;
  var Svg = HG.Svg,
    Pop = HG.Pop,
    Com = HG.Com,
    Tor = HG.Tor,
    Suelo = HG.Suelo;

  // la tentacion: los ultraprocesados se le van encima y la fuerza de voluntad se gasta
  var TIENTAN = [['hamburguesa', 1330, 300, 250], ['dona', 1660, 420, 210], ['pizza', 1400, 610, 260], ['fritas', 1710, 720, 220], ['gaseosa', 1180, 480, 190]];
  function Voluntad(props) {
    var k = clamp(props.k, 0, 1),
      col = k < 0.24 ? RED : k < 0.5 ? YEL : GRN,
      w = 420,
      h = 150;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + props.x + ' ' + props.y + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: -w / 2,
      y: -h / 2,
      width: w,
      height: h,
      rx: 34,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 13
    }), /*#__PURE__*/React.createElement("rect", {
      x: w / 2 + 8,
      y: -30,
      width: 22,
      height: 60,
      rx: 8,
      fill: INK
    }), /*#__PURE__*/React.createElement("rect", {
      x: -w / 2 + 21,
      y: -h / 2 + 21,
      width: Math.max(0, (w - 42) * k),
      height: h - 42,
      rx: 18,
      fill: col
    }));
  }
  function EscTentado(props) {
    var T = props.T,
      at = props.at,
      X = 560;
    var gasta = tramo(T, props.cUltra + 0.2, props.cFue + 0.4, Easing.easeInOutSine),
      calma = tramo(T, props.cComp - 0.1, props.cComp + 0.6);
    var k = 1 - 0.9 * gasta,
      tie = gasta * (1 - calma);
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: X,
      y: 1000,
      w: 430
    }), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: X + Math.sin(T * 31) * 2.2 * tie,
      y: 1000,
      s: 0.44,
      c: at + 0.02,
      rot: 5 * tie,
      boca: calma > 0.5 ? 'sonrisa' : gasta > 0.35 ? 'ondulada' : 'sonrisa',
      gesto: calma > 0.5 ? null : gasta > 0.35 ? {
        cejas: 'triste'
      } : null,
      brazos: HG.gestos(T, [{
        b: HG.QUIETO
      }, {
        c: props.cUltra + 0.5,
        b: {
          I: [14, 10],
          D: [66, 84]
        }
      }, {
        c: props.cComp,
        b: HG.QUIETO
      }])
    }), TIENTAN.map(function (q, i) {
      var c = props.cComo + 0.12 + i * 0.3,
        tira = 0.42 * gasta * (1 - 0.8 * calma);
      var x = lerp(q[1], X + 330, tira) + Math.sin(T * 1.7 + i * 1.9) * 16,
        y = lerp(q[2], 560, tira * 0.45) + Math.cos(T * 1.4 + i * 2.3) * 14;
      return /*#__PURE__*/React.createElement(Pop, {
        key: i,
        T: T,
        x: x,
        y: y,
        c: c,
        quieto: true,
        sonido: "pop",
        esc: 1 + 0.16 * gasta * (1 - calma),
        rot: Math.sin(T * 1.3 + i) * 5
      }, /*#__PURE__*/React.createElement(Com, {
        n: q[0],
        tam: q[3]
      }));
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 140,
      c: props.cComo,
      s: props.cSin - 0.15,
      ancla: "izq",
      tam: 1.05,
      marcadas: ['tentación:rojo']
    }, "La tentaci\xF3n"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 140,
      c: props.cSin,
      s: props.cComp - 0.15,
      ancla: "izq",
      tam: 0.95,
      marcadas: ['voluntad:rojo']
    }, "Te falta fuerza de voluntad"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 140,
      c: props.cComp,
      ancla: "izq",
      tam: 0.95,
      marcadas: ['normal:verde']
    }, "Es completamente normal"), /*#__PURE__*/React.createElement(E.Pos, {
      x: X,
      y: 300,
      e: entra(T, props.cUltra - 0.1, {
        dy: -50
      })
    }, /*#__PURE__*/React.createElement("svg", {
      width: 480,
      height: 160,
      viewBox: "-240 -80 480 160",
      style: {
        display: 'block',
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement(Voluntad, {
      x: 0,
      y: 0,
      k: k
    }))));
  }

  // el closet ya listo: la ropa esta ahi mismo y es cuestion de segundos
  function EscCloset(props) {
    var T = props.T,
      at = props.at,
      CX = 500,
      Y = 940,
      W = 660,
      H = 760;
    var abre = tramo(T, props.cRopa - 0.1, props.cRopa + 0.75, Easing.easeInOutCubic),
      va = tramo(T, props.cPon - 0.75, props.cPon + 0.15, Easing.easeInOutCubic);
    var puesto = va >= 1,
      c = Math.max(0.05, Math.cos(abre * 1.35)),
      late = Math.max(0, 1 - Math.abs(T - props.cPon - 0.25) / 0.35);
    var PRENDAS = [['camiseta', CX - 165, 470, 250], ['zapatilla', CX + 160, 760, 200], ['mancuerna', CX + 165, 470, 190], ['vaso', CX - 165, 770, 170]];
    if (T > props.cRopa) sonido('barrido', props.cRopa, 0.2);
    if (puesto) sonido('ding', props.cPon + 0.15, 0.25);
    var corre = clamp((T - props.cSeg) / 1.0, 0, 1),
      ang = corre * 330;
    var a = (ang - 90) * Math.PI / 180,
      R = 118;
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("path", {
      d: 'M -60 ' + Y + ' L 1980 ' + Y,
      stroke: INK,
      strokeWidth: 12
    }), /*#__PURE__*/React.createElement("rect", {
      x: CX - W / 2,
      y: Y - H,
      width: W,
      height: H,
      rx: 18,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 16
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (CX - W / 2 + 40) + ' ' + (Y - H + 78) + ' L ' + (CX + W / 2 - 40) + ' ' + (Y - H + 78),
      stroke: GRY,
      strokeWidth: 14,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (CX - W / 2 + 14) + ' ' + (Y - 290) + ' L ' + (CX + W / 2 - 14) + ' ' + (Y - 290),
      stroke: INK,
      strokeWidth: 10
    })), PRENDAS.map(function (q, i) {
      if (abre < 0.25) return null;
      var u = i === 0 || i === 1 ? va : 0,
        x = lerp(q[1], 1420, u),
        y = lerp(q[2], i ? 880 : 620, u) - 150 * Math.sin(Math.PI * u);
      return u >= 1 ? null : /*#__PURE__*/React.createElement(Pop, {
        key: i,
        T: T,
        x: x,
        y: y,
        c: props.cRopa + 0.25 + i * 0.1,
        sonido: "pop",
        esc: 1 - 0.35 * u
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: q[0],
        T: T,
        p: 1,
        tam: q[3],
        grosor: 9,
        acento: YEL
      }));
    }), /*#__PURE__*/React.createElement(Svg, null, [-1, 1].map(function (l) {
      var w = W / 2 * c,
        x = l < 0 ? CX - W / 2 : CX + W / 2 - w,
        dy = 46 * Math.sin(abre * 1.35);
      var x0 = l < 0 ? CX - W / 2 : CX + W / 2,
        x1 = l < 0 ? CX - W / 2 + (abre > 0.62 ? -1 : 1) * w * (abre > 0.62 ? 0.5 : 1) : CX + W / 2 - (abre > 0.62 ? -1 : 1) * w * (abre > 0.62 ? 0.5 : 1);
      return /*#__PURE__*/React.createElement("g", {
        key: l
      }, /*#__PURE__*/React.createElement("path", {
        d: 'M ' + x0 + ' ' + (Y - H) + ' L ' + x1 + ' ' + (Y - H - dy) + ' L ' + x1 + ' ' + (Y + dy * 0.6) + ' L ' + x0 + ' ' + Y + ' Z',
        fill: YEL,
        stroke: INK,
        strokeWidth: 14,
        strokeLinejoin: "round"
      }), abre < 0.6 ? /*#__PURE__*/React.createElement("circle", {
        cx: x1 - (l < 0 ? 34 : -34) * c,
        cy: Y - H / 2,
        r: 13,
        fill: INK
      }) : null);
    })), /*#__PURE__*/React.createElement(Suelo, {
      x: 1420,
      y: Y,
      w: 380
    }), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: 1420,
      y: Y + 4,
      s: 0.42 * (1 + 0.04 * late),
      c: at + 0.1,
      boca: puesto ? 'sonrisa' : 'neutra',
      ropa: puesto ? {
        camiseta: YEL,
        short: INK,
        cuello: INK
      } : undefined,
      brazos: HG.gestos(T, [{
        b: HG.QUIETO
      }, {
        c: props.cPon + 0.2,
        b: {
          I: [30, 150],
          D: [30, 150]
        }
      }])
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 1830,
      y: 120,
      c: props.cRopa,
      s: props.cSeg - 0.15,
      ancla: "der",
      tam: 0.8,
      marcadas: ['lista']
    }, "La ropa ya est\xE1 lista"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 1830,
      y: 120,
      c: props.cSeg,
      ancla: "der",
      tam: 0.8,
      marcadas: ['segundos:verde']
    }, "Cuesti\xF3n de segundos"), /*#__PURE__*/React.createElement(E.Pos, {
      x: 1735,
      y: 420,
      e: ePop(T, props.cSeg + 0.05, 0.45)
    }, /*#__PURE__*/React.createElement("svg", {
      width: 300,
      height: 320,
      viewBox: "-150 -170 300 320",
      style: {
        display: 'block',
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("rect", {
      x: -20,
      y: -164,
      width: 40,
      height: 40,
      rx: 8,
      fill: INK
    }), /*#__PURE__*/React.createElement("circle", {
      r: R + 12,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 13
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M 0 0 L 0 ' + -(R - 14) + ' A ' + (R - 14) + ' ' + (R - 14) + ' 0 ' + (ang > 180 ? 1 : 0) + ' 1 ' + ((R - 14) * Math.cos(a)).toFixed(1) + ' ' + ((R - 14) * Math.sin(a)).toFixed(1) + ' Z',
      fill: GRN,
      opacity: corre > 0.01 ? 1 : 0
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M 0 0 L ' + ((R - 26) * Math.cos(a)).toFixed(1) + ' ' + ((R - 26) * Math.sin(a)).toFixed(1),
      stroke: INK,
      strokeWidth: 11,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      r: 11,
      fill: INK
    }))));
  }

  // muy, muy, muy estricto: cada "muy" le carga un bloque a la tabla, hasta que se parte
  function EscEstricto(props) {
    var T = props.T,
      at = props.at,
      X0 = 420,
      X1 = 1500,
      Y = 700,
      M = (X0 + X1) / 2;
    var cs = props.muy,
      txt = ['Cero pizza', 'Cero salidas', 'Cero fallos'];
    var pesa = 0;
    cs.forEach(function (c) {
      var u = clamp((T - c) / 0.5, 0, 1);
      pesa += u <= 0 ? 0 : (1 - Math.cos(u * 7) * Math.exp(-u * 4)) / 3;
    });
    var aguanta = tramo(T, props.cApr, props.cNo, Easing.easeInQuad),
      roto = Math.max(0, T - props.cNo),
      parte = T >= props.cNo;
    var flecha = 120 * pesa + 70 * aguanta,
      tie = parte ? 0 : Math.sin(T * 47) * 3.5 * aguanta;
    if (parte) sonido('impacto', props.cNo, 0.5);
    var cae = Math.min(1, roto / 0.55),
      giro = 38 * Easing.easeOutCubic(cae),
      gol = parte ? Math.max(0, 1 - roto / 0.3) * 14 * Math.sin(roto * 70) : 0;
    var tabla = parte ? null : 'M ' + X0 + ' ' + Y + ' Q ' + M + ' ' + (Y + flecha * 2 + tie) + ' ' + X1 + ' ' + Y;
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transform: 'translate(' + gol.toFixed(1) + 'px,' + (gol * 0.6).toFixed(1) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("path", {
      d: "M -60 985 L 1980 985",
      stroke: INK,
      strokeWidth: 12
    }), [X0, X1].map(function (x) {
      return /*#__PURE__*/React.createElement("path", {
        key: x,
        d: 'M ' + (x - 75) + ' 985 L ' + (x - 40) + ' ' + (Y + 26) + ' L ' + (x + 40) + ' ' + (Y + 26) + ' L ' + (x + 75) + ' 985 Z',
        fill: GRY,
        stroke: INK,
        strokeWidth: 14,
        strokeLinejoin: "round"
      });
    }), parte ? [0, 1].map(function (i) {
      var px = i ? X1 : X0,
        l = (X1 - X0) / 2,
        s = i ? -1 : 1;
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        transform: 'translate(' + px + ' ' + Y + ') rotate(' + (s * giro).toFixed(1) + ')'
      }, /*#__PURE__*/React.createElement("path", {
        d: 'M ' + -s * 70 + ' -22 L ' + s * (l - 30) + ' -22 L ' + s * (l - 62) + ' -4 L ' + s * (l - 8) + ' 8 L ' + s * (l - 40) + ' 22 L ' + -s * 70 + ' 22 Z',
        fill: RED,
        stroke: INK,
        strokeWidth: 13,
        strokeLinejoin: "round"
      }));
    }) : /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: tabla,
      fill: "none",
      stroke: INK,
      strokeWidth: 62,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: tabla,
      fill: "none",
      stroke: aguanta > 0.5 ? RED : YEL,
      strokeWidth: 38,
      strokeLinecap: "round"
    }))), cs.map(function (c, i) {
      var u = clamp((T - c) / 0.24, 0, 1);
      if (T < c - 0.12) return null;
      var baseY = Y + (parte ? 95 : flecha) - 30 - 62 - i * 124,
        y = lerp(-140, baseY, Easing.easeInQuad(clamp((T - c + 0.12) / 0.24, 0, 1)));
      if (T > c) sonido('golpe', c + 0.1, 0.32);
      var dx = parte ? (i - 1) * 260 * Easing.easeOutCubic(Math.min(1, roto / 0.8)) : 0,
        yy = parte ? Math.min(985 - 66, baseY + 1700 * roto * roto) : y + tie;
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: M - 210 + dx,
          top: yy - 60,
          width: 420,
          height: 120,
          transform: 'rotate(' + (parte ? (i - 1) * 9 * cae + (i === 1 ? -3 * cae : 0) : (i - 1) * 1.2).toFixed(1) + 'deg)',
          background: i === 1 ? BLANCO : YEL,
          border: '12px solid ' + INK,
          borderRadius: 20,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: F,
          fontWeight: 800,
          fontSize: 52,
          letterSpacing: '-0.03em',
          color: INK,
          whiteSpace: 'nowrap'
        }
      }, txt[i]);
    })), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 118,
      c: at + 0.1,
      s: props.cNo - 0.15,
      tam: 1.0,
      marcadas: ['estricto']
    }, "Muy, muy estricto"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 190,
      c: props.cNo + 0.02,
      tam: 1.25,
      marcadas: ['nada:rojo']
    }, "Eso no sirve para nada"));
  }

  // la balanza: como te ves y como te sientes pesa mas que el numero de cada dia
  function EscBalanza(props) {
    var T = props.T,
      at = props.at,
      CX = 960,
      CY = 490,
      LB = 520;
    var c1 = at + 0.12,
      baja = tramo(T, props.cMas - 0.25, props.cMas + 0.55, Easing.easeOutBack),
      ang = -11 * baja + Math.sin(T * 1.9) * 0.7;
    var r = ang * Math.PI / 180,
      P = function (s) {
        return [CX + s * LB * Math.cos(r), CY + s * LB * Math.sin(r)];
      };
    var A = P(-1),
      D = P(1),
      IC = [['camaraFoto', 'Fotos'], ['corazon', 'Sensaciones'], ['mancuerna', 'Fuerza']];
    if (T > props.cMas) sonido('golpe', props.cMas + 0.05, 0.25);
    var vib = T > props.cPes ? Math.sin((T - props.cPes) * 9) * Math.exp(-(T - props.cPes) * 1.6) : 0;
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("path", {
      d: "M 860 960 L 960 505 L 1060 960 Z",
      fill: YEL,
      stroke: INK,
      strokeWidth: 14,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M ' + A[0] + ' ' + A[1] + ' L ' + D[0] + ' ' + D[1],
      stroke: INK,
      strokeWidth: 30,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: CX,
      cy: CY,
      r: 30,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 13
    }), [A, D].map(function (q, i) {
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("path", {
        d: 'M ' + q[0] + ' ' + q[1] + ' L ' + (q[0] - 250) + ' ' + (q[1] + 250) + ' M ' + q[0] + ' ' + q[1] + ' L ' + (q[0] + 250) + ' ' + (q[1] + 250),
        stroke: INK,
        strokeWidth: 9
      }), /*#__PURE__*/React.createElement("path", {
        d: 'M ' + (q[0] - 290) + ' ' + (q[1] + 250) + ' L ' + (q[0] + 290) + ' ' + (q[1] + 250) + ' Q ' + (q[0] + 230) + ' ' + (q[1] + 330) + ' ' + q[0] + ' ' + (q[1] + 330) + ' Q ' + (q[0] - 230) + ' ' + (q[1] + 330) + ' ' + (q[0] - 290) + ' ' + (q[1] + 250) + ' Z',
        fill: i ? GRY : GRN,
        stroke: INK,
        strokeWidth: 13,
        strokeLinejoin: "round"
      }));
    }), /*#__PURE__*/React.createElement("g", {
      opacity: clamp((T - props.cPes + 0.15) / 0.15, 0, 1)
    }, /*#__PURE__*/React.createElement(HG.Bascula, {
      T: T,
      x: D[0],
      y: D[1] + 168,
      s: 0.8,
      p: 0.5 + 0.3 * vib
    }))), IC.map(function (q, i) {
      return /*#__PURE__*/React.createElement(Pop, {
        key: i,
        T: T,
        x: A[0] + (i - 1) * 165,
        y: A[1] + 178 - (i === 1 ? 26 : 0),
        c: c1 + i * 0.22,
        sonido: "pop",
        quieto: true
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: q[0],
        T: T,
        p: 1,
        tam: 150,
        grosor: 10,
        acento: YEL
      }));
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 130,
      c: props.cMas - 0.1,
      tam: 1.05,
      marcadas: ['más:verde', 'importante:verde']
    }, "Esto es m\xE1s importante"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 440,
      y: 1005,
      c: at + 0.7,
      dir: "ninguna",
      tam: 1.15,
      fondo: "verde"
    }, "C\xF3mo te ves y te sientes"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 1480,
      y: 1005,
      c: props.cPes + 0.05,
      dir: "ninguna",
      tam: 1.15,
      fondo: "blanco"
    }, "La b\xE1scula todos los d\xEDas"));
  }

  // los dibujos que acompanan las dos listas (antes iban con la camara en tarjeta)
  function dibFuerte(T, props) {
    var at = props.at,
      ts = props.items.map(function (i) {
        return i.t;
      }),
      X = 1490,
      Y = 985,
      n = 0;
    ts.forEach(function (c) {
      n += tramo(T, c - 0.1, c + 0.35, Easing.easeOutBack) / 3;
    });
    var brinca = 0;
    ts.forEach(function (c) {
      var u = (T - c + 0.05) / 0.4;
      if (u > 0 && u < 1) brinca = Math.sin(Math.PI * u);
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0
      }
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: X,
      y: Y,
      w: 430
    }), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: X,
      y: Y - 26 * brinca,
      s: 0.47,
      c: at + 0.1,
      flex: n > 0.3 ? 1 : 0,
      musc: {
        bic: n,
        pec: n,
        delt: n
      },
      brazos: HG.gestos(T, [{
        b: HG.QUIETO
      }, {
        c: ts[0] - 0.1,
        b: {
          I: [84, 160],
          D: [84, 160]
        }
      }, {
        c: ts[1] - 0.1,
        b: {
          I: [26, 156],
          D: [118, 172]
        }
      }, {
        c: ts[2] - 0.1,
        b: {
          I: [148, 170],
          D: [148, 170]
        }
      }])
    }));
  }
  function dibSueno(T, props) {
    var at = props.at,
      ts = props.items.map(function (i) {
        return i.t;
      }),
      X = 1470,
      Y = 985;
    var cae = tramo(T, ts[3] - 0.1, ts[3] + 0.6, Easing.easeInOutCubic),
      k = 1 - 0.36 * tramo(T, ts[0], ts[0] + 0.5) - 0.24 * tramo(T, ts[1], ts[1] + 0.5) - 0.3 * tramo(T, ts[2], ts[2] + 0.6);
    var ham = tramo(T, ts[1] - 0.05, ts[1] + 0.5, Easing.easeOutBack) * (1 - tramo(T, ts[2] - 0.2, ts[2] + 0.1)),
      a = T * 2.1;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0
      }
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: X,
      y: Y,
      w: 420
    }), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: X + Math.sin(T * 1.6) * 7,
      y: Y,
      s: 0.45,
      c: at + 0.1,
      rot: Math.sin(T * 1.6) * 1.6 + 7 * cae,
      boca: "ondulada",
      gesto: {
        cejas: 'triste'
      },
      ojos: T > ts[2] ? 'dormido' : T > ts[0] && T < ts[1] ? 'espiral' : undefined,
      brazos: HG.gestos(T, [{
        b: HG.QUIETO
      }, {
        c: ts[0],
        b: {
          I: [11, 5],
          D: [40, 150]
        }
      }, {
        c: ts[1],
        b: {
          I: [58, 96],
          D: [58, 96]
        }
      }, {
        c: ts[2],
        b: {
          I: [4, 2],
          D: [4, 2]
        }
      }])
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + X + ' 175) scale(0.72)',
      opacity: clamp((T - at - 0.25) / 0.3, 0, 1)
    }, /*#__PURE__*/React.createElement(Voluntad, {
      x: 0,
      y: 0,
      k: k
    })), T > ts[2] ? [0, 1, 2].map(function (i) {
      var u = (T * 0.42 + i / 3) % 1;
      return /*#__PURE__*/React.createElement("text", {
        key: i,
        x: X + 130 + u * 110 + Math.sin(u * 7) * 14,
        y: 400 - u * 190,
        fontFamily: F,
        fontWeight: 900,
        fontSize: 40 + 46 * u,
        fill: INK,
        opacity: Math.sin(Math.PI * u) * clamp((T - ts[2]) / 0.4, 0, 1)
      }, "z");
    }) : null), ham > 0.02 ? /*#__PURE__*/React.createElement(E.Pos, {
      x: X + 250 * Math.cos(a),
      y: 430 + 70 * Math.sin(a)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        transform: 'scale(' + ham.toFixed(3) + ')'
      }
    }, /*#__PURE__*/React.createElement(Com, {
      n: "hamburguesa",
      tam: 170
    }))) : null);
  }

  // antes solo hacia fuerza: tres chulitos en la lista y la caminadora con telaranas
  function EscSoloFuerza(props) {
    var T = props.T,
      at = props.at,
      Y = 960,
      X = 400;
    var ts = [props.cBra, props.cPie, props.cAbd],
      TX = ['Brazos', 'Piernas', 'Abdominales'],
      listo = ePop(T, props.cListo, 0.4);
    var sube = (1 - Math.cos((T - at) * 4.4)) / 2,
      sube2 = (1 - Math.cos((T - at) * 4.4 + Math.PI)) / 2,
      tela = tramo(T, props.cCar - 0.1, props.cCar + 0.8, Easing.easeOutCubic),
      cx = 1480;
    var ini = tramo(T, at + 0.15, at + 0.7);
    var mancuerna = function (x, y, k) {
      return /*#__PURE__*/React.createElement("g", {
        key: k,
        transform: 'translate(' + x + ' ' + y + ')'
      }, /*#__PURE__*/React.createElement("path", {
        d: "M -62 0 L 62 0",
        stroke: INK,
        strokeWidth: 24,
        strokeLinecap: "round"
      }), /*#__PURE__*/React.createElement("rect", {
        x: -112,
        y: -52,
        width: 50,
        height: 104,
        rx: 13,
        fill: YEL,
        stroke: INK,
        strokeWidth: 15
      }), /*#__PURE__*/React.createElement("rect", {
        x: 62,
        y: -52,
        width: 50,
        height: 104,
        rx: 13,
        fill: YEL,
        stroke: INK,
        strokeWidth: 15
      }));
    };
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: X,
      y: Y,
      w: 430
    }), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: X,
      y: Y,
      s: 0.46,
      c: at + 0.02,
      musc: {
        bic: 0.4 + 0.6 * Math.max(sube, sube2)
      },
      brazos: {
        I: [16, 24 + 116 * sube],
        D: [16, 24 + 116 * sube2]
      },
      extra: function (g) {
        return g && g.izq && g.der ? /*#__PURE__*/React.createElement("g", null, ['izq', 'der'].map(function (l) {
          return mancuerna(g[l].mano[0], g[l].mano[1], l);
        })) : null;
      }
    }), TX.map(function (q, i) {
      var e = entra(T, at + 0.2 + i * 0.12, {
          dx: 0,
          dy: 40
        }),
        on = T >= ts[i];
      if (on) sonido('ding', ts[i], 0.2);
      return /*#__PURE__*/React.createElement(E.Pos, {
        key: i,
        x: 760,
        y: 385 + i * 150,
        e: e,
        ancla: "izq"
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 456,
          height: 118,
          background: on ? YEL : BLANCO,
          border: '10px solid ' + INK,
          borderRadius: 26,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          padding: '0 28px',
          fontFamily: F,
          fontWeight: 800,
          fontSize: 50,
          letterSpacing: '-0.03em',
          color: INK,
          transform: 'scale(' + (1 + 0.07 * Math.max(0, 1 - Math.abs(T - ts[i] - 0.12) / 0.14)).toFixed(3) + ')'
        }
      }, /*#__PURE__*/React.createElement("svg", {
        width: 54,
        height: 54,
        viewBox: "0 0 60 60",
        style: {
          overflow: 'visible'
        }
      }, /*#__PURE__*/React.createElement("rect", {
        x: 4,
        y: 4,
        width: 52,
        height: 52,
        rx: 12,
        fill: BLANCO,
        stroke: INK,
        strokeWidth: 8
      }), /*#__PURE__*/React.createElement("path", {
        d: "M 14 30 L 26 43 L 52 8",
        fill: "none",
        stroke: GRN,
        strokeWidth: 11,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        pathLength: 1,
        strokeDasharray: "1 1",
        strokeDashoffset: 1 - tramo(T, ts[i], ts[i] + 0.25)
      })), q));
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: ini,
        transform: 'translateX(' + (70 * (1 - ini)).toFixed(1) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: cx + 20,
      y: Y + 6,
      w: 560
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("rect", {
      x: cx - 250,
      y: Y - 62,
      width: 540,
      height: 58,
      rx: 29,
      fill: INK
    }), [0, 1, 2, 3, 4, 5].map(function (i) {
      return /*#__PURE__*/React.createElement("path", {
        key: i,
        d: 'M ' + (cx - 200 + i * 84) + ' ' + (Y - 33) + ' l 36 0',
        stroke: GRY,
        strokeWidth: 9,
        strokeLinecap: "round"
      });
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (cx + 205) + ' ' + (Y - 60) + ' L ' + (cx + 260) + ' 560',
      stroke: INK,
      strokeWidth: 22,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (cx + 256) + ' 610 L ' + (cx + 110) + ' 632',
      stroke: INK,
      strokeWidth: 18,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (cx + 236) + ' 520) rotate(8)'
    }, /*#__PURE__*/React.createElement("rect", {
      x: -92,
      y: -56,
      width: 184,
      height: 104,
      rx: 18,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 12
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 17,
      textAnchor: "middle",
      fontFamily: L.F_MONO,
      fontWeight: 700,
      fontSize: 52,
      fill: RED
    }, "0:00")), /*#__PURE__*/React.createElement("g", {
      fill: "none",
      stroke: GRY,
      strokeWidth: 6,
      strokeLinecap: "round",
      opacity: tela > 0 ? 1 : 0
    }, [0, 1, 2, 3, 4].map(function (i) {
      var a = (96 + i * 21) * Math.PI / 180,
        r = (i % 2 ? 330 : 300) * tela;
      return /*#__PURE__*/React.createElement("path", {
        key: i,
        d: 'M ' + (cx + 236) + ' 640 L ' + (cx + 236 + r * Math.cos(a)).toFixed(1) + ' ' + (640 + r * Math.sin(a) * 0.86).toFixed(1)
      });
    }), [0.35, 0.62, 0.88].map(function (k, j) {
      var d = '';
      for (var i = 0; i < 5; i++) {
        var a = (96 + i * 21) * Math.PI / 180,
          r = 310 * k * tela,
          x = cx + 236 + r * Math.cos(a),
          y = 640 + r * Math.sin(a) * 0.86;
        d += i ? ' Q ' + (cx + 236 + r * 0.86 * Math.cos(a - 0.18)).toFixed(1) + ' ' + (640 + r * 0.74 * Math.sin(a - 0.18)).toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) : 'M ' + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      return /*#__PURE__*/React.createElement("path", {
        key: 't' + j,
        d: d
      });
    })))), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 140,
      c: at + 0.1,
      s: props.cCar - 0.15,
      ancla: "izq",
      tam: 1.05,
      marcadas: ['fuerza']
    }, "Antes, solo fuerza"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 140,
      c: props.cCar,
      ancla: "izq",
      tam: 1.05,
      marcadas: ['Cero:rojo']
    }, "Cero cardio"), listo.opacity > 0 && T < props.cCar + 0.2 ? /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 975,
      y: 860,
      c: props.cListo,
      s: props.cCar,
      dir: "ninguna",
      tam: 1.25,
      fondo: "negro"
    }, "Y listo") : null, /*#__PURE__*/React.createElement(E.Tacha, {
      T: T,
      x: cx + 20,
      y: 760,
      c: props.cCar + 0.35,
      tam: 190
    }));
  }
  Object.assign(HG, {
    EscSoloFuerza: EscSoloFuerza,
    dibFuerte: dibFuerte,
    dibSueno: dibSueno,
    EscTentado: EscTentado,
    EscCloset: EscCloset,
    EscEstricto: EscEstricto,
    EscBalanza: EscBalanza
  });
})(window);
