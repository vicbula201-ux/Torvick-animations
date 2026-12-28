/* GENERADO por compilar.js desde largos/habitos-grasa/escenas.jsx — no editar a mano. */
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ============================================================
   8 HABITOS — escenas 1: ayudas, introduccion y habitos 1 y 2
   window.HG: las escenas de este video. Todas reciben { T, at, dur, ...tiempos }:
   los tiempos salen de la voz (plan.jsx, t('frase')). Tor es el protagonista.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var L = global.LARGOS,
    E = L.E,
    K = L.K,
    mov = L.mov;
  var N = global.N,
    TOR = global.TOR,
    MU = global.MU,
    B = global.B;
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
    F_MONO = L.F_MONO,
    F_MANO = L.F_MANO,
    F_COND = L.F_COND;
  var prog = mov.prog,
    entra = mov.entra,
    sale = mov.sale,
    junta = mov.junta,
    deriva = mov.deriva,
    hash = mov.hash;
  var sonido = L.sonido;
  var HG = global.HG = global.HG || {};

  /* ---------------- ayudas ---------------- */

  function lerp(a, b, k) {
    return a + (b - a) * k;
  }
  // 0..1 entre dos segundos, con curva
  function tramo(T, a, b, ease) {
    return (ease || Easing.easeInOutCubic)(clamp((T - a) / Math.max(0.01, b - a), 0, 1));
  }
  function col(c, d) {
    return L.COLOR && L.COLOR[c] || c || d;
  }

  // svg del tamano del lienzo
  function Svg(props) {
    return /*#__PURE__*/React.createElement("svg", {
      width: 1920,
      height: 1080,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        opacity: props.op == null ? 1 : props.op
      }
    }, props.children);
  }
  // trazo que se dibuja solo
  function Traza(props) {
    var p = props.p != null ? props.p : prog(props.T, props.c, props.dur || 0.7, props.ease || Easing.easeInOutCubic);
    if (p <= 0.001) return null;
    return /*#__PURE__*/React.createElement("path", {
      d: props.d,
      fill: props.f || 'none',
      fillOpacity: props.f ? clamp((p - 0.6) / 0.4, 0, 1) : undefined,
      stroke: props.color || INK,
      strokeWidth: props.g || 8,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      pathLength: 1,
      strokeDasharray: p < 1 ? '1 1' : undefined,
      strokeDashoffset: p < 1 ? 1 - p : undefined,
      opacity: props.op
    });
  }

  // pieza que entra con un rebote corto (escala + enfoque) y despues deriva
  function ePop(T, c, dur) {
    var k = clamp((T - c) / (dur || 0.5), 0, 1);
    if (k <= 0) return {
      p: 0,
      opacity: 0,
      x: 0,
      y: 0,
      escala: 1,
      blur: 0
    };
    return {
      p: k,
      opacity: clamp(k / 0.22, 0, 1),
      x: 0,
      y: 26 * (1 - Easing.easeOutCubic(k)),
      escala: 0.55 + 0.45 * Easing.easeOutBack(k),
      blur: 9 * (1 - clamp(k / 0.5, 0, 1))
    };
  }
  function Pop(props) {
    var T = props.T;
    if (T < props.c) return null;
    if (props.sonido) sonido(props.sonido, props.c, props.g || 0.2);
    var e = junta(ePop(T, props.c, props.dur), sale(T, props.s));
    if (e.opacity <= 0.002) return null;
    return /*#__PURE__*/React.createElement(E.Pos, {
      x: props.x,
      y: props.y,
      e: e,
      rot: props.rot,
      esc: props.esc,
      ancla: props.ancla,
      z: props.z,
      dy: props.quieto ? 0 : deriva(T, hash(props.x + ':' + props.y), props.amp == null ? 3 : props.amp)
    }, props.children);
  }

  // comida de N.COMIDA (cuadro de 240)
  function Comida(props) {
    var C = N.COMIDA[props.n];
    if (!C) {
      if (global.console) console.warn('falta la comida', props.n);
      return null;
    }
    return /*#__PURE__*/React.createElement(Pop, props, /*#__PURE__*/React.createElement(C, {
      s: (props.tam || 170) / 240
    }));
  }
  // dibujo de comida suelto, sin entrada
  function Com(props) {
    var C = N.COMIDA[props.n];
    return C ? /*#__PURE__*/React.createElement(C, {
      s: (props.tam || 170) / 240
    }) : null;
  }

  // ficha blanca con texto (o de color)
  function Ficha(props) {
    var T = props.T,
      fs = 40 * (props.tam || 1),
      fondo = col(props.fondo, BLANCO);
    var tx = fondo === BLANCO || fondo === YEL || fondo === GRY ? INK : BLANCO;
    return /*#__PURE__*/React.createElement(Pop, _extends({}, props, {
      sonido: props.mudo ? null : props.sonido
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        background: fondo,
        color: tx,
        fontFamily: F,
        fontWeight: 800,
        fontSize: fs,
        letterSpacing: '-0.01em',
        padding: fs * 0.34 + 'px ' + fs * 0.62 + 'px ' + fs * 0.4 + 'px',
        borderRadius: fs * 0.42,
        whiteSpace: 'nowrap',
        lineHeight: 1,
        boxShadow: L.SOMBRA_CHICA,
        display: 'flex',
        alignItems: 'center',
        gap: fs * 0.4
      }
    }, props.ico ? /*#__PURE__*/React.createElement(E.Ico, {
      n: props.ico,
      T: T,
      c: props.c + 0.1,
      tam: fs * 1.35,
      grosor: 11,
      acento: fondo === YEL ? BLANCO : YEL
    }) : null, /*#__PURE__*/React.createElement("span", null, props.txt)));
  }

  /* ---- Tor en 2D ---- */
  function parpadeo(T, fase) {
    var per = 3.3,
      k = ((T + (fase || 0)) % per + per) % per,
      d = k / 0.16;
    return d > 0 && d < 1 ? 1 - Math.abs(d * 2 - 1) : 0;
  }
  // brazos por angulo: [brazo, antebrazo] en grados desde abajo hacia afuera (0 cuelga, 90 al costado, 180 arriba)
  var QUIETO = {
    I: [11, 5],
    D: [11, 5]
  };
  function poseTor(b, o) {
    o = o || {};
    var p = B.poseFrente.depie({
        x: 600,
        pies: o.pies
      }),
      g = B.geoFrente({
        pose: p
      });
    [['izq', -1, b.I || QUIETO.I], ['der', 1, b.D || QUIETO.D]].forEach(function (q) {
      var S = g[q[0]].hombro,
        a = q[2][0] * Math.PI / 180,
        c = q[2][1] * Math.PI / 180,
        l = q[1];
      var Ec = [S[0] + l * Math.sin(a) * 198, S[1] + Math.cos(a) * 198];
      p[q[0]].codo = Ec;
      p[q[0]].mano = [Ec[0] + l * Math.sin(c) * 193, Ec[1] + Math.cos(c) * 193];
    });
    return p;
  }
  function mezclaBrazos(a, b, k) {
    var f = function (l) {
      var x = a[l] || QUIETO[l],
        y = b[l] || QUIETO[l];
      return [lerp(x[0], y[0], k), lerp(x[1], y[1], k)];
    };
    return {
      I: f('I'),
      D: f('D')
    };
  }
  // gestos: [{ c, b: { I, D }, d }]: los brazos pasan de un gesto a otro
  function gestos(T, lista) {
    var b = lista[0].b || QUIETO;
    for (var i = 1; i < lista.length; i++) b = mezclaBrazos(b, lista[i].b || QUIETO, tramo(T, lista[i].c, lista[i].c + (lista[i].d || 0.5)));
    // respira
    var r = Math.sin(T * 1.75) * 1.4;
    return {
      I: [b.I[0] + r, b.I[1] + r * 1.3],
      D: [b.D[0] + r, b.D[1] + r * 1.3]
    };
  }
  // x, y = pies. s = escala (0,3 -> ~370 px de alto)
  function Tor(props) {
    var T = props.T,
      s = props.s || 0.3,
      c = props.c == null ? -1 : props.c;
    if (T < c) return null;
    var e = junta(props.c == null ? {
      p: 1,
      opacity: 1,
      x: 0,
      y: 0,
      escala: 1,
      blur: 0
    } : ePop(T, c, 0.55), sale(T, props.sale));
    if (e.opacity <= 0.002) return null;
    var fase = hash(props.x + 't') * 3;
    var pose = props.brazos ? poseTor(props.brazos, props) : null;
    var resp = 1 + 0.004 * Math.sin(T * 1.75 + fase);
    return /*#__PURE__*/React.createElement(E.Pos, {
      x: props.x,
      y: props.y - 700 * s,
      e: e,
      rot: props.rot || 0
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        transform: 'scale(' + (props.espejo ? -1 : 1) + ',' + resp.toFixed(4) + ')',
        transformOrigin: '50% 93.75%'
      }
    }, /*#__PURE__*/React.createElement(TOR.Tor, {
      s: s,
      pose: pose || undefined,
      flex: props.flex,
      musc: props.musc,
      boca: props.boca || 'sonrisa',
      ojos: props.ojos,
      gesto: props.gesto,
      ropa: props.ropa,
      panza: props.panza,
      parpadeo: props.ojos === 'dormido' ? 1 : parpadeo(T, fase),
      sinPiso: true,
      fondo: props.fondo,
      extra: props.extra
    })));
  }
  // punto de la pantalla de un punto del cuerpo (coordenadas de Tor)
  function enTor(x, y, s, vx, vy) {
    return [x + (vx - 600) * s, y + (vy - 1500) * s];
  }

  // sombra de apoyo
  function Suelo(props) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: props.x - props.w / 2,
        top: props.y - props.w * 0.05,
        width: props.w,
        height: props.w * 0.1,
        borderRadius: '50%',
        background: 'rgba(20,17,15,' + (0.16 * (props.op == null ? 1 : props.op)).toFixed(3) + ')',
        filter: 'blur(6px)'
      }
    });
  }

  // celulas de grasa: un racimo que se encoge con k (1 llenas .. 0 vacias)
  var RACIMO = [[0, 0], [1, 0], [0.5, 0.87], [-0.5, 0.87], [-1, 0], [-0.5, -0.87], [0.5, -0.87], [1.5, 0.87], [0, 1.74], [-1.5, 0.87], [-1.5, -0.87], [0, -1.74], [1.5, -0.87], [2, 0], [-2, 0], [1, 1.74], [-1, 1.74], [1, -1.74], [-1, -1.74]];
  function Grasa(props) {
    var T = props.T,
      r = props.r || 46,
      k = props.k == null ? 1 : props.k,
      n = props.n || 19;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + props.x + ' ' + props.y + ')'
    }, RACIMO.slice(0, n).map(function (q, i) {
      var en = props.c == null ? 1 : Easing.easeOutBack(clamp((T - props.c - i * 0.03) / 0.4, 0, 1));
      if (en <= 0) return null;
      var rr = r * (0.97 + 0.05 * Math.sin(i * 2.7)) * (0.34 + 0.66 * k) * en;
      var x = q[0] * r * 1.86 * (0.55 + 0.45 * k) + Math.sin(T * 1.3 + i) * 2.4,
        y = q[1] * r * 1.86 * (0.55 + 0.45 * k) + Math.cos(T * 1.1 + i * 1.7) * 2.4;
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("circle", {
        cx: x,
        cy: y,
        r: Math.max(0, rr),
        fill: YEL,
        stroke: INK,
        strokeWidth: 6
      }), /*#__PURE__*/React.createElement("path", {
        d: 'M ' + (x - rr * 0.5) + ' ' + (y - rr * 0.3) + ' Q ' + (x - rr * 0.35) + ' ' + (y - rr * 0.62) + ' ' + x + ' ' + (y - rr * 0.64),
        fill: "none",
        stroke: BLANCO,
        strokeWidth: 6,
        strokeLinecap: "round"
      }));
    }));
  }

  // semana: 7 casillas con su letra
  var DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  function Casilla(props) {
    var w = props.w;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: w,
        height: props.h || w * 1.12,
        background: props.fondo || BLANCO,
        borderRadius: w * 0.14,
        boxShadow: '0 2px 4px rgba(20,17,15,0.10), 0 16px 34px rgba(20,17,15,0.13)',
        position: 'relative',
        border: props.borde ? '6px solid ' + props.borde : undefined,
        boxSizing: 'border-box',
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: w * 0.12,
        top: w * 0.09,
        fontFamily: F,
        fontWeight: 900,
        fontSize: w * 0.2,
        color: props.colorDia || 'rgba(20,17,15,0.45)',
        lineHeight: 1
      }
    }, props.dia), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        paddingTop: w * 0.14,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, props.children));
  }
  var HABITOS = [{
    ico: 'balanza',
    txt: 'Balance energético'
  }, {
    ico: 'huevo',
    txt: 'Proteína'
  }, {
    ico: 'plato',
    txt: 'Comida que sacia'
  }, {
    ico: 'zapatilla',
    txt: 'Más movimiento'
  }, {
    ico: 'mancuerna',
    txt: 'Fuerza'
  }, {
    ico: 'luna',
    txt: 'Sueño'
  }, {
    ico: 'casa',
    txt: 'Tu entorno'
  }, {
    ico: 'calendario',
    txt: 'Constancia'
  }];

  /* =========================================================
     INTRODUCCION
     ========================================================= */

  // los que lo logran y lo mantienen contra los que lo intentan una y otra vez: dos lineas en el tiempo
  // y un Tor parado en la punta de cada una (pip)
  function curva(pts, x) {
    for (var i = 1; i < pts.length; i++) if (x <= pts[i][0]) {
      var a = pts[i - 1],
        b = pts[i],
        k = Easing.easeInOutSine((x - a[0]) / (b[0] - a[0]));
      return a[1] + (b[1] - a[1]) * k;
    }
    return pts[pts.length - 1][1];
  }
  function camino(pts, x1) {
    var d = '',
      x0 = pts[0][0];
    for (var x = x0; x < x1; x += 6) d += (d ? ' L ' : 'M ') + x.toFixed(1) + ' ' + curva(pts, x).toFixed(1);
    return d + ' L ' + x1.toFixed(1) + ' ' + curva(pts, x1).toFixed(1);
  }
  function EscPersonas(props) {
    var T = props.T,
      at = props.at;
    var X0 = 170,
      X1 = 1180;
    var verde = [[170, 400], [420, 760], [620, 772], [820, 764], [1000, 774], [1180, 766]];
    var roja = [[170, 400], [330, 580], [500, 372], [690, 560], [860, 350], [1010, 520], [1180, 320]];
    var kV = tramo(T, props.cSi, props.cSiFin, Easing.easeInOutSine),
      kR = tramo(T, props.cNo, props.cNoFin, Easing.easeInOutSine);
    var xV = lerp(X0, X1, kV),
      xR = lerp(X0, X1, kR);
    var yV = curva(verde, xV),
      yR = curva(roja, xR);
    var gordo = clamp((560 - yR) / 220, 0, 1);
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(K.Encabezado, {
      T: T,
      c: at + 0.1,
      txt: "Grasa corporal",
      sub: "con el paso de los a\xF1os"
    }), /*#__PURE__*/React.createElement(Svg, null, [1, 2, 3, 4, 5].map(function (i) {
      var x = lerp(X0, X1, i / 5),
        p = prog(T, at + 0.1 + i * 0.06, 0.6);
      return /*#__PURE__*/React.createElement("path", {
        key: i,
        d: 'M ' + x + ' ' + (880 - 640 * p) + ' L ' + x + ' 880',
        stroke: "rgba(20,17,15,0.09)",
        strokeWidth: 4,
        strokeDasharray: "4 14",
        strokeLinecap: "round"
      });
    }), /*#__PURE__*/React.createElement(Traza, {
      T: T,
      c: at,
      d: 'M 130 200 L 130 880 L 1300 880',
      g: 7,
      dur: 0.8
    }), kR > 0 ? /*#__PURE__*/React.createElement("path", {
      d: camino(roja, xR),
      fill: "none",
      stroke: RED,
      strokeWidth: 14,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }) : null, kV > 0 ? /*#__PURE__*/React.createElement("path", {
      d: camino(verde, xV),
      fill: "none",
      stroke: GRN,
      strokeWidth: 14,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }) : null), [1, 2, 3, 4, 5].map(function (i) {
      return /*#__PURE__*/React.createElement(E.Texto, {
        key: i,
        T: T,
        x: lerp(X0, X1, i / 5),
        y: 920,
        c: at + 0.2 + i * 0.07,
        mono: true,
        tam: 0.64,
        color: TENUE,
        quieto: true
      }, 'AÑO ' + i);
    }), T >= props.cNo - 0.1 ? /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: xR,
      y: yR + 4,
      s: 0.21,
      c: props.cNo - 0.1,
      panza: 0.15 + 0.85 * gordo,
      boca: gordo > 0.5 ? 'triste' : 'sonrisa',
      gesto: gordo > 0.5 ? {
        cejas: 'triste'
      } : null,
      rot: clamp((curva(roja, xR + 12) - curva(roja, xR - 12)) * 0.5, -14, 14)
    }) : null, /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: xV,
      y: yV + 4,
      s: 0.21,
      c: props.cSi - 0.2,
      panza: 0.9 * (1 - tramo(T, props.cSi, lerp(props.cSi, props.cSiFin, 0.26))),
      flex: tramo(T, lerp(props.cSi, props.cSiFin, 0.55), lerp(props.cSi, props.cSiFin, 0.75)),
      musc: {
        bic: tramo(T, lerp(props.cSi, props.cSiFin, 0.6), props.cSiFin)
      }
    }), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 820,
      y: 836,
      c: props.cMantiene,
      dir: "arriba",
      fondo: "verde",
      tam: 0.95
    }, "Lo mantiene"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 585,
      y: 250,
      c: props.cIntenta,
      dir: "ninguna",
      fondo: "rojo",
      tam: 0.95
    }, "Lo intenta una y otra vez"), [['¿GENÉTICA?', props.cGen, -4], ['¿DISCIPLINA?', props.cDis, 3], ['¿TIEMPO LIBRE?', props.cTie, -3]].map(function (q, i) {
      return /*#__PURE__*/React.createElement(Ficha, {
        key: i,
        T: T,
        x: 1650,
        y: 168 + i * 138,
        c: q[1],
        txt: q[0],
        rot: q[2],
        fondo: i === 1 ? BLANCO : YEL,
        tam: 1.12,
        sonido: "pop"
      });
    }));
  }

  // las mismas decisiones todos los dias: la semana se repite y el resultado se aleja (pip)
  function EscMismas(props) {
    var T = props.T,
      at = props.at;
    var w = 158,
      gap = 24,
      x0 = 110;
    var cosas = ['hamburguesa', 'gaseosa', 'pizza', 'fritas', 'dona', 'pizza', 'hamburguesa'];
    // las semanas ruedan hacia arriba: 0, 1, 2, 3...
    var avance = 0;
    [1.9, 3.0, 3.9, 4.6].forEach(function (d) {
      avance += tramo(T, props.cMismas + d, props.cMismas + d + 0.55, Easing.easeInOutQuart);
    });
    var lejos = tramo(T, props.cMismas + 1.6, props.cMismas + 5.4, Easing.easeInOutSine);
    var filas = [];
    for (var s = 0; s < 6; s++) {
      var y = 760 + (s - avance) * 250;
      if (y < 440 || y > 1200) continue;
      var op = clamp((y - 470) / 120, 0, 1) * clamp((1180 - y) / 200, 0, 1) * (s ? tramo(T, props.cMismas + 1.5, props.cMismas + 1.95) : 1);
      filas.push(/*#__PURE__*/React.createElement("div", {
        key: s,
        style: {
          position: 'absolute',
          left: x0,
          top: y - w * 0.56,
          opacity: op,
          display: 'flex',
          gap: gap
        }
      }, DIAS.map(function (d, i) {
        var c = s === 0 ? props.cMismas + 0.1 + i * 0.16 : -1;
        if (s === 0) sonido('pop', c, 0.12);
        var k = s === 0 ? ePop(T, c, 0.4) : {
          escala: 1,
          opacity: 1
        };
        return /*#__PURE__*/React.createElement("div", {
          key: i,
          style: {
            opacity: clamp((T - at - i * 0.05) / 0.2, 0, 1)
          }
        }, /*#__PURE__*/React.createElement(Casilla, {
          dia: d,
          w: w
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            transform: 'scale(' + k.escala.toFixed(3) + ')',
            opacity: k.opacity,
            marginTop: 14
          }
        }, /*#__PURE__*/React.createElement(Com, {
          n: cosas[i],
          tam: 106
        }))));
      })));
    }
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 150 + 60 * lejos,
        top: 90,
        transformOrigin: '600px 130px',
        transform: 'scale(' + (1 - 0.38 * lejos).toFixed(3) + ')',
        filter: lejos > 0.02 ? 'grayscale(' + (0.9 * lejos).toFixed(2) + ')' : undefined,
        opacity: 1 - 0.35 * lejos
      }
    }, /*#__PURE__*/React.createElement(E.Pos, {
      x: 120,
      y: 130,
      e: ePop(T, at + 0.05, 0.6)
    }, /*#__PURE__*/React.createElement(E.Ico, {
      n: "trofeo",
      T: T,
      c: at + 0.05,
      tam: 230,
      grosor: 7.5
    })), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 270,
      y: 132,
      c: props.cRes,
      tiempos: props.tiempos,
      ancla: "izq",
      tam: 1.02,
      marcadas: ['extraordinarios']
    }, 'Resultados\nextraordinarios')), filas, /*#__PURE__*/React.createElement(K.Nota, {
      T: T,
      c: props.cMismas + 1.0,
      x: 760,
      y: 500,
      ancla: "centro",
      tam: 1.15,
      rot: -3,
      color: "rojo"
    }, "\u2026pero las mismas decisiones"));
  }

  // los 8 habitos en fichas: la lupa de la ciencia pasa por encima y despues se vuelven practicos (pip)
  function EscOcho(props) {
    var T = props.T,
      at = props.at;
    var cw = 296,
      ch = 220,
      gx = 26,
      gy = 30,
      x0 = 92,
      y0 = 270;
    var kL = tramo(T, props.cCiencia, props.cCiencia + 2.6, Easing.easeInOutSine);
    var vuelta = kL * 2; // recorre la fila de arriba y vuelve por la de abajo
    var lx = vuelta < 1 ? lerp(x0 + 60, x0 + 3 * (cw + gx) + 230, vuelta) : lerp(x0 + 3 * (cw + gx) + 230, x0 + 60, vuelta - 1);
    var ly = lerp(y0 + 110, y0 + ch + gy + 110, Easing.easeInOutCubic(clamp((vuelta - 0.85) / 0.3, 0, 1)));
    var verLupa = clamp((T - props.cCiencia + 0.1) / 0.25, 0, 1) * (1 - clamp((T - props.cCiencia - 2.7) / 0.25, 0, 1));
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 92,
      y: 160,
      c: at + 0.05,
      ancla: "izq",
      tam: 1.0,
      marcadas: ['8']
    }, "8 h\xE1bitos"), HABITOS.map(function (h, i) {
      var x = x0 + i % 4 * (cw + gx) + cw / 2,
        y = y0 + Math.floor(i / 4) * (ch + gy) + ch / 2;
      var cerca = verLupa * clamp(1 - Math.hypot(lx - x, ly - y) / 260, 0, 1);
      var cAp = props.cAplicar + 0.08 * i,
        listo = prog(T, cAp, 0.4, Easing.easeOutQuart);
      var bote = 1 + 0.09 * Math.sin(Math.PI * clamp((T - cAp) / 0.35, 0, 1));
      if (i < 8) sonido('pop', at + 0.12 + i * 0.07, 0.1);
      return /*#__PURE__*/React.createElement(Pop, {
        key: i,
        T: T,
        x: x,
        y: y,
        c: at + 0.12 + i * 0.07,
        esc: (1 + 0.07 * cerca) * bote
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: cw,
          height: ch,
          borderRadius: 26,
          background: BLANCO,
          boxShadow: '0 2px 4px rgba(20,17,15,0.10), 0 18px 40px rgba(20,17,15,' + (0.13 + 0.14 * cerca).toFixed(2) + ')',
          position: 'relative',
          overflow: 'hidden'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0,
          background: YEL,
          transformOrigin: '0 50%',
          transform: 'scaleX(' + listo.toFixed(3) + ')'
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: 20,
          top: 16,
          fontFamily: F,
          fontWeight: 900,
          fontSize: 60,
          color: INK,
          letterSpacing: '-0.05em',
          lineHeight: 1
        }
      }, i + 1), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          right: 26,
          top: 30
        }
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: h.ico,
        T: T,
        c: at + 0.3 + i * 0.07,
        tam: 150,
        grosor: 8.5,
        acento: listo > 0.5 ? BLANCO : YEL
      }))));
    }), verLupa > 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: lx - 110,
        top: ly - 110,
        opacity: verLupa,
        transform: 'rotate(' + (Math.sin(T * 3) * 4).toFixed(1) + 'deg)'
      }
    }, /*#__PURE__*/React.createElement(E.Ico, {
      n: "lupa",
      p: 1,
      tam: 260,
      grosor: 8.5
    })) : null, /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 92,
      y: 832,
      c: props.cCiencia,
      dir: "ninguna",
      ancla: "izq",
      tam: 1.35
    }, "Qu\xE9 dice la ciencia"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 92,
      y: 924,
      c: props.cAplicar,
      dir: "ninguna",
      ancla: "izq",
      tam: 1.35,
      fondo: "amarillo"
    }, "C\xF3mo aplicarlos a tu vida"));
  }

  /* =========================================================
     HABITO 1: BALANCE ENERGETICO
     ========================================================= */

  // bascula de pie: plataforma y dial. x, y = donde se apoyan los pies
  function Bascula(props) {
    var T = props.T,
      x = props.x,
      y = props.y,
      s = props.s || 1,
      p = props.p;
    var a = (-70 + 140 * p) * Math.PI / 180;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + x + ' ' + y + ') scale(' + s + ')'
    }, /*#__PURE__*/React.createElement("path", {
      d: "M -210 0 L 210 0 L 236 78 L -236 78 Z",
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 11,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M -92 60 A 92 92 0 0 1 92 60 Z",
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 8,
      strokeLinejoin: "round",
      transform: "translate(0 6)"
    }), [-60, -30, 0, 30, 60].map(function (g) {
      var r = g * Math.PI / 180;
      return /*#__PURE__*/React.createElement("path", {
        key: g,
        d: 'M ' + 78 * Math.sin(r) + ' ' + (66 - 78 * Math.cos(r)) + ' L ' + 64 * Math.sin(r) + ' ' + (66 - 64 * Math.cos(r)),
        stroke: INK,
        strokeWidth: 5,
        strokeLinecap: "round"
      });
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M 0 64 L ' + 66 * Math.sin(a) + ' ' + (64 - 66 * Math.cos(a)),
      stroke: RED,
      strokeWidth: 8,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: 62,
      r: 9,
      fill: INK
    }));
  }

  // un solo plano: la bascula baja (peso no es grasa) -> de que esta hecho tu peso -> bajar grasa y cuidar el musculo (pip)
  function EscCuerpo(props) {
    var T = props.T,
      at = props.at,
      s = 0.5,
      X = 560,
      Y = 860;
    var baja = tramo(T, props.cPeso, props.cPeso + 1.6) * 0.42;
    var kRec = tramo(T, props.cReducir, props.cReducir + 2.6),
      kMus = tramo(T, props.cPreserva, props.cPreserva + 1.0);
    var fuera = tramo(T, props.cObjetivo - 0.2, props.cObjetivo + 0.5);
    var enF = 1 - tramo(T, props.cComp - 0.1, props.cComp + 0.4);
    var partes = [{
      n: 'MÚSCULOS',
      c: props.cMus,
      de: [810, 700],
      a: [900, 330],
      musc: 1
    }, {
      n: 'GRASA',
      c: props.cGra,
      de: [600, 880],
      a: [900, 450]
    }, {
      n: 'HUESOS',
      c: props.cHue,
      de: [690, 1240],
      a: [900, 570]
    }, {
      n: 'AGUA',
      c: props.cAgu,
      de: [660, 1050],
      a: [900, 690]
    }, {
      n: 'OTROS TEJIDOS',
      c: props.cOtr,
      de: [640, 420],
      a: [900, 210]
    }];
    var cual = -1;
    partes.forEach(function (q, i) {
      if (T >= q.c) cual = i;
    });
    var musc = {};
    if (cual === 0 && T < props.cGra + 0.2) musc = {
      pec: 1,
      delt: 1,
      bic: 1,
      abd: 1,
      cuad: 1
    };
    var kM = kMus;
    if (kM > 0) musc = {
      pec: kM,
      delt: kM,
      bic: kM,
      abd: kM * 0.8,
      cuad: kM
    };
    var tomas = [{
      x: 960,
      y: 540,
      z: 1
    }, {
      c: props.cComp - 0.2,
      d: 1.2,
      x: 900,
      y: 560,
      z: 1.06
    }, {
      c: props.cObjetivo - 0.2,
      d: 1.3,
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
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: X,
      y: Y + 92,
      w: 620
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(Bascula, {
      T: T,
      x: X,
      y: Y,
      p: 0.78 - baja - 0.1 * kRec,
      s: 1
    })), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: X,
      y: Y + 6,
      s: s,
      c: at + 0.05,
      panza: 0.85 - 0.8 * kRec,
      musc: musc,
      flex: tramo(T, props.cPreserva + 0.6, props.cPreserva + 1.4),
      boca: T < props.cPeso ? 'abierta' : 'sonrisa',
      gesto: T < props.cPeso ? {
        cejas: 'alzadas'
      } : null,
      brazos: T < props.cPreserva + 0.6 ? gestos(T, [{
        b: QUIETO
      }, {
        c: at + 0.5,
        b: {
          I: [48, 118],
          D: [48, 118]
        }
      }, {
        c: props.cComp - 0.3,
        b: {
          I: [24, 14],
          D: [24, 14]
        }
      }]) : null
    }), enF > 0.01 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: enF,
        transform: 'translateX(' + (60 * (1 - enF)).toFixed(1) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 870,
      y: 330,
      c: props.cPerder,
      ancla: "izq",
      tam: 1.3
    }, "Perder peso"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 870,
      y: 620,
      c: props.cGrasa1,
      ancla: "izq",
      tam: 1.3,
      marcadas: ['grasa']
    }, "Perder grasa"), T >= props.cNoNec ? /*#__PURE__*/React.createElement(E.Pos, {
      x: 990,
      y: 475,
      e: ePop(T, props.cNoNec, 0.5)
    }, /*#__PURE__*/React.createElement("svg", {
      width: 170,
      height: 150,
      viewBox: "0 0 170 150",
      style: {
        display: 'block',
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 24 50 L 146 50 M 24 98 L 146 98",
      stroke: RED,
      strokeWidth: 24,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement(Traza, {
      T: T,
      c: props.cNoNec + 0.15,
      dur: 0.35,
      d: "M 116 4 L 54 146",
      color: RED,
      g: 24
    }))) : null) : null, /*#__PURE__*/React.createElement(Svg, {
      op: 1 - fuera
    }, partes.map(function (q, i) {
      var p0 = enTor(X, Y + 6, s, q.de[0], q.de[1]);
      var kp = tramo(T, q.c - 0.05, q.c + 0.4);
      return kp > 0 ? /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("path", {
        d: 'M ' + p0[0] + ' ' + p0[1] + ' L ' + lerp(p0[0], q.a[0] - 14, kp) + ' ' + lerp(p0[1], q.a[1], kp),
        stroke: INK,
        strokeWidth: 5,
        strokeLinecap: "round"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: p0[0],
        cy: p0[1],
        r: 13 * Math.min(1, kp * 2),
        fill: i === cual ? YEL : BLANCO,
        stroke: INK,
        strokeWidth: 5
      })) : null;
    })), partes.map(function (q, i) {
      return /*#__PURE__*/React.createElement(Ficha, {
        key: i,
        T: T,
        x: q.a[0],
        y: q.a[1],
        ancla: "izq",
        c: q.c + 0.1,
        s: props.cObjetivo - 0.15,
        txt: q.n,
        fondo: i === cual ? YEL : BLANCO,
        tam: 1.08,
        sonido: "pop",
        g: 0.14
      });
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 880,
      y: 190,
      c: props.cObjetivo + 0.1,
      ancla: "izq",
      tam: 0.86
    }, "El objetivo real"), /*#__PURE__*/React.createElement(Nivel, {
      T: T,
      x: 880,
      y: 330,
      w: 440,
      c: props.cReducir - 0.2,
      txt: "% de grasa",
      k: 1 - 0.62 * kRec,
      color: RED,
      flecha: "baja",
      cF: props.cReducir + 0.8
    }), /*#__PURE__*/React.createElement(Nivel, {
      T: T,
      x: 880,
      y: 500,
      w: 440,
      c: props.cPreserva - 0.2,
      txt: "Masa muscular",
      k: 0.8 + 0.02 * Math.sin(T * 2),
      color: YEL,
      flecha: "candado",
      cF: props.cPreserva + 0.6
    })));
  }

  // barra de nivel con titulo y un signo al final (baja, sube, candado)
  function Nivel(props) {
    var T = props.T,
      w = props.w;
    if (T < props.c) return null;
    return /*#__PURE__*/React.createElement(E.Pos, {
      x: props.x,
      y: props.y,
      e: junta(entra(T, props.c, {
        dx: 40,
        dy: 0
      }), sale(T, props.s)),
      ancla: "izq"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: w
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 800,
        fontSize: 44,
        color: INK,
        letterSpacing: '-0.02em',
        marginBottom: 14,
        whiteSpace: 'nowrap'
      }
    }, props.txt), /*#__PURE__*/React.createElement("div", {
      style: {
        width: w,
        height: 46,
        borderRadius: 23,
        background: 'rgba(20,17,15,0.10)',
        position: 'relative',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: (clamp(props.k, 0, 1) * prog(T, props.c + 0.1, 0.7) * 100).toFixed(2) + '%',
        background: props.color || YEL,
        borderRadius: 23
      }
    })), props.flecha && T >= props.cF ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: w + 26,
        top: 26,
        transform: 'scale(' + ePop(T, props.cF, 0.45).escala.toFixed(3) + ')'
      }
    }, /*#__PURE__*/React.createElement(E.Ico, {
      n: props.flecha,
      T: T,
      c: props.cF,
      tam: 96,
      grosor: 9,
      acento: props.acento
    })) : null));
  }

  // el cuerpo como una cuenta: ingresos, gastos y, cuando falta, sale de la reserva
  function EscCuenta(props) {
    var T = props.T,
      at = props.at;
    var ing = [['Desayuno', 'huevo'], ['Almuerzo', 'pollo'], ['Cena', 'arroz']],
      gas = [['Vivir', 'corazon'], ['Moverte', 'zapatilla'], ['Entrenar', 'mancuerna']];
    var hI = 330 * tramo(T, props.cIng, props.cIng + 1.5) * 0.72;
    var hG = 330 * (tramo(T, props.cGas, props.cGas + 1.5) * 0.72 + tramo(T, props.cMas, props.cMas + 1.2) * 0.28);
    var falta = tramo(T, props.cMas + 0.7, props.cMas + 1.4);
    var usa = tramo(T, props.cReserva + 0.3, props.cReserva + 4.6, Easing.easeInOutSine);
    var tomas = [{
      x: 640,
      y: 560,
      z: 1.08
    }, {
      c: props.cIng,
      d: 5,
      x: 640,
      y: 570,
      z: 1.16
    }, {
      c: props.cReserva - 0.5,
      d: 1.3,
      x: 960,
      y: 540,
      z: 1
    }];
    var gotas = [];
    if (usa > 0) for (var i = 0; i < 9; i++) {
      var u = ((T - props.cReserva) * 0.55 + i / 9) % 1,
        vis = clamp((T - props.cReserva - 0.3 - i * 0.12) / 0.2, 0, 1) * clamp((props.at + props.dur - T) / 0.4, 0, 1);
      var x = lerp(1310, 1000, u),
        y = lerp(560, 640, u) - Math.sin(Math.PI * u) * 190;
      gotas.push(/*#__PURE__*/React.createElement("circle", {
        key: i,
        cx: x,
        cy: y,
        r: 17 * Math.sin(Math.PI * clamp(u, 0.04, 0.96)) + 5,
        fill: YEL,
        stroke: INK,
        strokeWidth: 5,
        opacity: vis
      }));
    }
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur,
      empuje: 0
    }, /*#__PURE__*/React.createElement(K.Viaje, {
      T: T,
      tomas: tomas
    }, /*#__PURE__*/React.createElement(E.Tarjeta, {
      T: T,
      x: 640,
      y: 560,
      w: 900,
      h: 760,
      radio: 44,
      c: at + 0.02,
      quieto: true
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 118,
        background: INK,
        display: 'flex',
        alignItems: 'center',
        padding: '0 44px',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 48,
        color: BLANCO,
        letterSpacing: '-0.02em'
      }
    }, "Tu cuerpo"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 500,
        fontSize: 26,
        color: YEL,
        letterSpacing: '0.08em'
      }
    }, "CUENTA DE ENERG\xCDA"))), /*#__PURE__*/React.createElement(E.Icono, {
      T: T,
      n: "moneda",
      x: 640,
      y: 560,
      c: at + 0.5,
      s: props.cIng - 0.25,
      tam: 300,
      grosor: 7,
      sonido: "pop"
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 640,
      y: 790,
      c: at + 1.0,
      s: props.cIng - 0.25,
      tam: 0.62,
      quieto: true
    }, "Como una cuenta bancaria"), [[ing, props.cIng, 'Ingresos', 'lo que comes', 250, GRN, '+'], [gas, props.cGas, 'Gastos', 'lo que gastas', 690, RED, '−']].map(function (q, i) {
      return /*#__PURE__*/React.createElement(React.Fragment, {
        key: i
      }, /*#__PURE__*/React.createElement(E.Titulo, {
        T: T,
        x: q[4],
        y: 362,
        c: q[1],
        ancla: "izq",
        tam: 0.66,
        quieto: true
      }, q[2]), /*#__PURE__*/React.createElement(E.Texto, {
        T: T,
        x: q[4],
        y: 414,
        c: q[1] + 0.15,
        ancla: "izq",
        mono: true,
        tam: 0.62,
        color: TENUE,
        quieto: true
      }, q[3]), q[0].map(function (m, j) {
        return /*#__PURE__*/React.createElement(E.Pos, {
          key: j,
          x: q[4],
          y: 500 + j * 116,
          e: entra(T, q[1] + 0.35 + j * 0.32, {
            dx: i ? 60 : -60,
            dy: 0
          }),
          ancla: "izq"
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            width: 350
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            width: 84,
            height: 84,
            borderRadius: 20,
            background: 'rgba(20,17,15,0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }
        }, i ? /*#__PURE__*/React.createElement(E.Ico, {
          n: m[1],
          p: 1,
          tam: 64,
          grosor: 11
        }) : /*#__PURE__*/React.createElement(Com, {
          n: m[1],
          tam: 70
        })), /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: F,
            fontWeight: 700,
            fontSize: 36,
            color: INK
          }
        }, m[0]), /*#__PURE__*/React.createElement("div", {
          style: {
            marginLeft: 'auto',
            fontFamily: F,
            fontWeight: 900,
            fontSize: 52,
            color: q[5],
            lineHeight: 0.8
          }
        }, q[6])));
      }));
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(Traza, {
      T: T,
      c: props.cIng + 0.1,
      d: "M 640 350 L 640 780",
      g: 4,
      color: "rgba(20,17,15,0.16)"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 250,
        top: 856,
        width: 780,
        height: 48,
        borderRadius: 24,
        background: 'rgba(20,17,15,0.08)',
        overflow: 'hidden',
        opacity: clamp((T - props.cIng) / 0.3, 0, 1)
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 780 * hI / 330,
        background: GRN,
        borderRadius: 24
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 24,
        height: 24,
        width: 780 * hG / 330,
        background: RED
      }
    })), falta > 0 ? /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 930,
      y: 960,
      c: props.cMas + 0.9,
      dir: "arriba",
      fondo: "rojo",
      tam: 0.95
    }, "D\xE9ficit") : null, /*#__PURE__*/React.createElement(E.Pos, {
      x: 1470,
      y: 250,
      e: entra(T, props.cReserva - 0.1, {
        dy: 30
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 74,
        letterSpacing: '-0.03em',
        color: INK,
        whiteSpace: 'nowrap'
      }
    }, "Tus reservas")), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(1470 560)'
    }, /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: 0,
      r: 250 * Easing.easeOutBack(clamp((T - props.cReserva + 0.2) / 0.5, 0, 1)),
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 9
    })), /*#__PURE__*/React.createElement(Grasa, {
      T: T,
      x: 1470,
      y: 560,
      c: props.cReserva - 0.05,
      k: 1 - 0.62 * usa,
      r: 47
    }), gotas), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 1470,
      y: 880,
      c: props.cAdiposo,
      dir: "arriba",
      fondo: "amarillo",
      tam: 1.25
    }, "Tejido adiposo")));
  }

  // pesar todo lo que comes? la torre de comida sobre la gramera... no necesariamente
  function EscGramera(props) {
    var T = props.T,
      at = props.at;
    var torre = [['pan', 0, 728, 200], ['pollo', 16, 596, 200], ['arroz', -8, 484, 190], ['brocoli', -52, 380, 160], ['manzana', 66, 386, 140], ['banana', 6, 282, 180], ['huevo', -44, 196, 130], ['aguacate', 62, 190, 140]];
    var cae = clamp((T - props.cNo - 0.12) / 0.9, 0, 1);
    var ladeo = Math.sin(T * 2.3) * 2.2 * tramo(T, at + 1, at + 2.4);
    var n = Math.floor((T - at) * 9) * 37 % 990 + 7;
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: 1370,
      y: 990,
      w: 760
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 1370,
        top: 820,
        transformOrigin: '0 0',
        transform: 'rotate(' + (ladeo * (1 - cae)).toFixed(2) + 'deg)'
      }
    }, torre.map(function (q, i) {
      var c = at + 0.05 + i * 0.26,
        k = clamp((T - c) / 0.34, 0, 1);
      if (k <= 0) return null;
      if (i % 2 === 0) sonido('pop', c + 0.22, 0.14);
      var dir = i % 2 ? 1 : -1,
        g = cae > 0 ? Math.pow(cae, 1.6) : 0;
      var x = q[1] + dir * g * (520 + 90 * i),
        y = q[2] - 820 - (1 - Easing.easeInCubic(k)) * 420 - Math.sin(Math.PI * Math.min(1, cae * 1.4)) * (180 + 20 * i) + g * 900;
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: x - q[3] / 2,
          top: y - q[3] / 2,
          transform: 'rotate(' + (dir * cae * 260 + (i * 13 % 9 - 4)).toFixed(1) + 'deg)'
        }
      }, /*#__PURE__*/React.createElement(Com, {
        n: q[0],
        tam: q[3]
      }));
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 410,
        top: 0
      }
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("path", {
      d: "M 640 820 L 1280 820 L 1230 860 L 690 860 Z",
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 11,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("rect", {
      x: 700,
      y: 860,
      width: 520,
      height: 122,
      rx: 26,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 11
    }), /*#__PURE__*/React.createElement("rect", {
      x: 800,
      y: 884,
      width: 320,
      height: 74,
      rx: 12,
      fill: INK
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 800,
        top: 889,
        width: 296,
        textAlign: 'right',
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 50,
        color: cae > 0 ? GRY : YEL,
        letterSpacing: '0.04em'
      }
    }, (cae > 0 ? '0' : n) + ' g')), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 500,
      c: props.cPesar,
      tiempos: props.tiempos,
      ancla: "izq",
      tam: 1.12,
      marcadas: ['TODO:rojo'],
      s: props.cNo - 0.05
    }, '¿Hay que pesar\nTODO lo que comes?'), /*#__PURE__*/React.createElement(K.Sello, {
      T: T,
      c: props.cNo,
      x: 700,
      y: 430,
      color: "verde",
      relleno: true,
      tam: 1.4,
      rot: -6
    }, "No necesariamente"));
  }

  // el plato de Harvard: cada parte se abre cuando se nombra
  function sector(cx, cy, r, a0, a1) {
    var g = function (a) {
      var q = (a - 90) * Math.PI / 180;
      return (cx + r * Math.cos(q)).toFixed(1) + ' ' + (cy + r * Math.sin(q)).toFixed(1);
    };
    if (a1 - a0 < 0.2) return '';
    return 'M ' + cx + ' ' + cy + ' L ' + g(a0) + ' A ' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + g(a1) + ' Z';
  }
  function EscPlato(props) {
    var T = props.T,
      at = props.at,
      CX = 960,
      CY = 560,
      R = 372;
    var kM = tramo(T, props.cMitad, props.cMitad + 0.9, Easing.easeInOutQuart),
      kP = tramo(T, props.cProt, props.cProt + 0.8, Easing.easeInOutQuart),
      kC = tramo(T, props.cCer, props.cCer + 0.8, Easing.easeInOutQuart);
    var ent = Easing.easeOutBack(clamp((T - at + 0.1) / 0.6, 0, 1));
    var cub = tramo(T, at + 0.25, at + 0.85, Easing.easeOutQuart),
      cubF = 1 - tramo(T, props.cMitad - 0.5, props.cMitad + 0.1),
      div = tramo(T, props.cHarvard, props.cHarvard + 0.9);
    var tomas = [{
      x: 960,
      y: 560,
      z: 1.16
    }, {
      c: at + 0.2,
      d: 2,
      x: 960,
      y: 548,
      z: 1.02
    }, {
      c: props.cMitad,
      d: 1.2,
      x: 860,
      y: 550,
      z: 1.07
    }, {
      c: props.cProt - 0.1,
      d: 1.1,
      x: 1010,
      y: 505,
      z: 1.06
    }, {
      c: props.cCer - 0.1,
      d: 1.1,
      x: 1010,
      y: 590,
      z: 1.06
    }, {
      c: props.cCer + 2.2,
      d: 1.1,
      x: 960,
      y: 548,
      z: 1.0
    }];
    var comidas = [['brocoli', 770, 420, 150, props.cMitad + 0.5], ['manzana', 860, 640, 130, props.cMitad + 0.75], ['espinaca', 700, 590, 140, props.cMitad + 1.0], ['banana', 800, 790, 150, props.cMitad + 1.25], ['pollo', 1080, 400, 170, props.cProt + 0.45], ['pescado', 1190, 505, 150, props.cProt + 0.7], ['arroz', 1090, 700, 160, props.cCer + 0.45], ['pan', 1200, 625, 135, props.cCer + 0.7]];
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur,
      empuje: 0
    }, /*#__PURE__*/React.createElement(K.Viaje, {
      T: T,
      tomas: tomas
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: CX,
      y: CY + 392,
      w: 860
    }), /*#__PURE__*/React.createElement(Svg, {
      op: cubF
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (330 - 260 * (1 - cub)) + ' 0)',
      opacity: cub,
      fill: "none",
      stroke: INK,
      strokeWidth: 15,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 0 300 L 0 440 Q 0 500 50 500 Q 100 500 100 440 L 100 300 M 50 300 L 50 860"
    })), /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (1540 + 260 * (1 - cub)) + ' 0)',
      opacity: cub,
      fill: "none",
      stroke: INK,
      strokeWidth: 15,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 20 860 L 20 300 Q 104 380 92 560 Q 88 600 20 600",
      fill: BLANCO
    }))), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + CX + ' ' + CY + ') scale(' + ent.toFixed(3) + ') translate(' + -CX + ' ' + -CY + ')'
    }, /*#__PURE__*/React.createElement("circle", {
      cx: CX,
      cy: CY,
      r: 452,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 12
    }), /*#__PURE__*/React.createElement("circle", {
      cx: CX,
      cy: CY,
      r: R,
      fill: BLANCO,
      stroke: GRY,
      strokeWidth: 8
    }), div > 0 ? /*#__PURE__*/React.createElement("g", {
      stroke: GRY,
      strokeWidth: 9,
      strokeLinecap: "round",
      strokeDasharray: "4 24"
    }, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + CX + ' ' + (CY - (R - 24) * div) + ' L ' + CX + ' ' + (CY + (R - 24) * div)
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M ' + CX + ' ' + CY + ' L ' + (CX + (R - 24) * div) + ' ' + CY
    })) : null, /*#__PURE__*/React.createElement("path", {
      d: sector(CX, CY, R, 180, 180 + 180 * kM),
      fill: GRN
    }), /*#__PURE__*/React.createElement("path", {
      d: sector(CX, CY, R, 0, 90 * kP),
      fill: YEL
    }), /*#__PURE__*/React.createElement("path", {
      d: sector(CX, CY, R, 90, 90 + 90 * kC),
      fill: GRY
    }), /*#__PURE__*/React.createElement(Traza, {
      T: T,
      c: props.cMitad,
      d: 'M ' + CX + ' ' + (CY - R) + ' L ' + CX + ' ' + (CY + R),
      g: 10,
      color: BLANCO
    }), /*#__PURE__*/React.createElement(Traza, {
      T: T,
      c: props.cProt,
      d: 'M ' + CX + ' ' + CY + ' L ' + (CX + R) + ' ' + CY,
      g: 10,
      color: BLANCO
    }), /*#__PURE__*/React.createElement("circle", {
      cx: CX,
      cy: CY,
      r: R,
      fill: "none",
      stroke: INK,
      strokeWidth: 9
    }))), comidas.map(function (q, i) {
      return /*#__PURE__*/React.createElement(Comida, {
        key: i,
        T: T,
        n: q[0],
        x: q[1],
        y: q[2],
        tam: q[3],
        c: q[4],
        rot: i * 17 % 13 - 6,
        sonido: "pop",
        g: 0.12,
        amp: 2
      });
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 452,
      y: 500,
      c: props.cMitad + 0.1,
      ancla: "der",
      tam: 1.5,
      color: "verde"
    }, "\xBD"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 452,
      y: 620,
      c: props.cFru,
      ancla: "der",
      tam: 0.6
    }, 'Frutas\ny verduras'), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 1470,
      y: 330,
      c: props.cProt + 0.1,
      ancla: "izq",
      tam: 1.5
    }, "\xBC"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 1470,
      y: 426,
      c: props.cProt + 0.5,
      ancla: "izq",
      tam: 0.6
    }, "Prote\xEDna"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 1470,
      y: 690,
      c: props.cCer + 0.1,
      ancla: "izq",
      tam: 1.5
    }, "\xBC"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 1470,
      y: 806,
      c: props.cCer + 0.9,
      ancla: "izq",
      tam: 0.6
    }, 'Cereales\nintegrales')), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 560,
      c: props.cHarvard + 0.1,
      s: props.cMitad - 0.35,
      tam: 0.8,
      marcadas: ['Harvard']
    }, 'El plato\nde Harvard'), /*#__PURE__*/React.createElement(K.Encabezado, {
      T: T,
      c: props.cMitad - 0.1,
      txt: "Plato de Harvard"
    }), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: 1810,
      y: 1026,
      c: props.cHarvard + 0.4,
      ancla: "der",
      mono: true,
      tam: 0.55,
      color: TENUE,
      quieto: true
    }, "Fuente: Harvard T.H. Chan School of Public Health"));
  }

  // la pizza no va al tacho: se reparte en la semana y cuenta el conjunto
  function EscSemanaComida(props) {
    var T = props.T,
      at = props.at;
    var w = 212,
      gap = 26,
      x0 = 960 - (7 * w + 6 * gap) / 2,
      yS = 660;
    var kSem = tramo(T, props.cOcas - 0.5, props.cOcas + 0.4, Easing.easeInOutQuart);
    var cx = function (i) {
      return x0 + w / 2 + i * (w + gap);
    };
    var sanas = ['pollo', 'pescado', 'legumbres', 'huevo', 'pollo', 'brocoli', 'pescado'];
    var porc = [{
      n: 'pizza',
      d: 1,
      c: props.cPorc
    }, {
      n: 'hamburguesa',
      d: 4,
      c: props.cPorc + 0.35
    }, {
      n: 'pizza',
      d: 5,
      c: props.cPorc + 0.7
    }];
    var tapa = tramo(T, at + 0.1, at + 0.5) * (1 - tramo(T, props.cOcas - 0.7, props.cOcas - 0.35));
    var rebote = function (c) {
      return Math.sin(Math.PI * clamp((T - c) / 0.5, 0, 1));
    };
    var cj = tramo(T, props.cConj - 0.1, props.cConj + 1.1);
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transform: 'translateY(' + (-1120 * kSem).toFixed(1) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: 960,
      y: 950,
      w: 420
    }), /*#__PURE__*/React.createElement(E.Pos, {
      x: 960,
      y: 760,
      e: ePop(T, at - 0.1, 0.5)
    }, /*#__PURE__*/React.createElement(MU.Tacho, {
      s: 1.35,
      tapa: tapa
    })), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 150,
      c: at + 0.1,
      tam: 1.0,
      marcadas: ['siempre?:rojo', 'siempre:rojo']
    }, "\xBFEliminarlas para siempre?"), /*#__PURE__*/React.createElement(E.Tacha, {
      T: T,
      x: 1230,
      y: 600,
      c: props.cNoNec,
      tam: 150
    })), porc.map(function (q, i) {
      var c0 = i === 0 ? props.cPizza : i === 1 ? props.cHamb : props.cPorc - 0.1;
      if (T < c0) return null;
      var k = tramo(T, q.c, q.c + 0.75, Easing.easeInOutCubic);
      var xa = [860, 1066, 860][i],
        ya = 340 + Math.sin(T * 2 + i) * 8;
      var x = lerp(xa, cx(q.d) + 40, k),
        y = lerp(ya, yS + 56, k) - Math.sin(Math.PI * k) * 150;
      var tam = lerp(210, 112, k),
        e = ePop(T, c0, 0.45);
      if (i === 2) e.opacity *= clamp((T - q.c) / 0.1, 0, 1);
      sonido('pop', q.c + 0.7, 0.2);
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: x - tam / 2,
          top: y - tam / 2,
          opacity: e.opacity,
          zIndex: 5,
          transform: 'scale(' + e.escala.toFixed(3) + ') rotate(' + (k * 360).toFixed(1) + 'deg)'
        }
      }, /*#__PURE__*/React.createElement(Com, {
        n: q.n,
        tam: tam
      }));
    }), DIAS.map(function (d, i) {
      var c = props.cOcas - 0.35 + i * 0.07;
      if (T < c) return null;
      var hay = porc.some(function (q) {
        return q.d === i;
      });
      return /*#__PURE__*/React.createElement(E.Pos, {
        key: i,
        x: cx(i),
        y: yS,
        e: entra(T, c, {
          dy: 260,
          blur: 10,
          dur: 0.7
        }),
        dy: deriva(T, i * 0.3, 3)
      }, /*#__PURE__*/React.createElement(Casilla, {
        dia: d,
        w: w,
        h: 270
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          transform: 'translate(' + (hay ? -26 : 0) + 'px,' + (hay ? -22 : 8) + 'px)'
        }
      }, /*#__PURE__*/React.createElement(Com, {
        n: sanas[i],
        tam: hay ? 124 : 142
      }))));
    }), /*#__PURE__*/React.createElement(Svg, null, cj > 0 ? /*#__PURE__*/React.createElement("rect", {
      x: x0 - 40,
      y: yS - 186,
      width: 7 * w + 6 * gap + 80,
      height: 372,
      rx: 56,
      fill: "none",
      stroke: GRN,
      strokeWidth: 14,
      pathLength: 1,
      strokeDasharray: "1 1",
      strokeDashoffset: 1 - cj,
      strokeLinecap: "round"
    }) : null), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 165,
      c: props.cOcas + 0.1,
      tam: 0.9,
      marcadas: ['pequeñas', 'porciones'],
      s: props.cConj - 0.2
    }, "De vez en cuando, en peque\xF1as porciones"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 250,
      c: props.cConj + 0.1,
      tam: 1.15,
      marcadas: ['conjunto:verde']
    }, "Lo que cuenta es el conjunto"), /*#__PURE__*/React.createElement(E.Check, {
      T: T,
      x: 1780,
      y: yS - 186,
      c: props.cConj + 1.0,
      tam: 130
    }));
  }

  /* =========================================================
     HABITO 2: PROTEINA
     ========================================================= */

  // la casa del musculo: ladrillo por ladrillo. k 0..1 = cuanto esta construida; danio 0..1 = ladrillos caidos
  var FILAS_CASA = 7,
    COL_CASA = 6;
  function Casa(props) {
    var T = props.T,
      X = props.x,
      Y = props.y,
      bw = 92,
      bh = 50,
      out = [],
      n = 0,
      tot = FILAS_CASA * COL_CASA;
    var W = COL_CASA * bw;
    for (var f = 0; f < FILAS_CASA; f++) {
      for (var c = 0; c < COL_CASA; c++, n++) {
        var u = clamp(props.k * (tot + 6) - n, 0, 6) / 6;
        if (u <= 0) continue;
        var rota = props.rotos && props.rotos.indexOf(n) >= 0 ? props.danio : 0;
        var rep = Easing.easeOutCubic(clamp(u, 0, 1));
        var off = f % 2 ? -bw / 2 : 0,
          xx = X - W / 2 + c * bw + (f % 2 ? 0 : 0),
          y = Y - (f + 1) * bh;
        // la puerta
        if ((c === 2 || c === 3) && f < 3) continue;
        var w = bw - 6;
        out.push(/*#__PURE__*/React.createElement("g", {
          key: n,
          transform: 'translate(' + (xx + rota * (n % 2 ? 60 : -60)) + ' ' + (y - (1 - rep) * 160 + rota * 90) + ') rotate(' + ((1 - rep) * 16 + rota * 40) + ')',
          opacity: Math.min(1, rep * 3) * (1 - 0.9 * rota)
        }, /*#__PURE__*/React.createElement("rect", {
          x: 3,
          y: 3,
          width: w,
          height: bh - 6,
          rx: 6,
          fill: props.nuevo && props.nuevo(n) ? GRN : YEL,
          stroke: INK,
          strokeWidth: 6
        }), /*#__PURE__*/React.createElement("path", {
          d: 'M ' + (w * 0.25 + (off ? 18 : 0)) + ' 16 L ' + (w * 0.55 + (off ? 18 : 0)) + ' 16',
          stroke: BLANCO,
          strokeWidth: 6,
          strokeLinecap: "round"
        })));
      }
    }
    var kt = clamp((props.k - 0.86) / 0.14, 0, 1),
      yT = Y - FILAS_CASA * bh;
    return /*#__PURE__*/React.createElement("g", null, props.puerta !== false ? /*#__PURE__*/React.createElement("rect", {
      x: X - bw + 8,
      y: Y - 3 * bh + 4,
      width: 2 * bw - 16,
      height: 3 * bh - 4,
      rx: 8,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 8,
      opacity: clamp(props.k * 5, 0, 1)
    }) : null, props.puerta !== false ? /*#__PURE__*/React.createElement("circle", {
      cx: X + 52,
      cy: Y - 70,
      r: 7,
      fill: INK,
      opacity: clamp(props.k * 5, 0, 1)
    }) : null, out, kt > 0 ? /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (X - W / 2 - 50) + ' ' + yT + ' L ' + X + ' ' + (yT - 190) + ' L ' + (X + W / 2 + 50) + ' ' + yT + ' Z',
      fill: INK,
      stroke: INK,
      strokeWidth: 16,
      strokeLinejoin: "round",
      transform: 'translate(0 ' + (-220 * (1 - Easing.easeOutCubic(kt))).toFixed(1) + ')',
      opacity: Math.min(1, kt * 3)
    }) : null);
  }
  HG.Casa = Casa;
  function EscCasa(props) {
    var T = props.T,
      at = props.at,
      X = 1180,
      Y = 880;
    var k = tramo(T, props.cCasa, props.cLadr + 1.4, Easing.easeInOutSine);
    var dan = tramo(T, props.cLadr + 1.9, props.cLadr + 2.4) * (1 - tramo(T, props.cRep, props.cRep + 0.8));
    var reparado = T >= props.cRep;
    var rotos = [22, 27, 33, 10];
    for (var i = 0; i < 9; i++) sonido('click', lerp(props.cCasa, props.cLadr + 1.4, (i + 1) / 10), 0.25);
    var kF = tramo(T, props.cCasa - 0.35, props.cCasa + 0.5);
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur,
      empuje: 0
    }, /*#__PURE__*/React.createElement(K.Viaje, {
      T: T,
      tomas: [{
        x: 470,
        y: 545,
        z: 1.16
      }, {
        c: props.cCasa - 0.6,
        d: 1.3,
        x: 960,
        y: 540,
        z: 1
      }, {
        c: props.cRep - 0.3,
        d: 1.2,
        x: 1060,
        y: 580,
        z: 1.1
      }]
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: X,
      y: Y + 8,
      w: 760,
      op: kF
    }), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 110,
      y: 130,
      c: at + 0.1,
      s: props.cRep - 0.45,
      dir: "ninguna",
      ancla: "izq",
      tam: 1.1,
      fondo: "amarillo"
    }, "Funci\xF3n 1"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 310,
      c: props.cConservar,
      s: props.cRep - 0.5,
      ancla: "izq",
      tam: 1.12,
      marcadas: ['músculo']
    }, 'Conservar\ntu músculo'), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: 400,
      y: 940,
      s: 0.4,
      c: at + 0.15,
      flex: tramo(T, at + 0.6, at + 1.2),
      musc: {
        bic: 1,
        pec: tramo(T, at + 0.8, at + 1.6),
        delt: tramo(T, at + 0.8, at + 1.6)
      }
    }), /*#__PURE__*/React.createElement(E.Flecha, {
      T: T,
      de: [640, 640],
      a: [850, 640],
      c: props.cCasa - 0.2,
      grosor: 10
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(Traza, {
      T: T,
      c: props.cCasa - 0.2,
      d: 'M 830 ' + Y + ' L 1560 ' + Y,
      g: 9
    }), /*#__PURE__*/React.createElement(Casa, {
      T: T,
      x: X,
      y: Y,
      k: k,
      rotos: rotos,
      danio: dan,
      nuevo: function (n) {
        return reparado && rotos.indexOf(n) >= 0;
      }
    })), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 1500,
      y: 300,
      c: props.cAmino,
      dir: "izq",
      tam: 1.05,
      ancla: "izq"
    }, "Amino\xE1cidos"), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: 1510,
      y: 372,
      c: props.cAmino + 0.5,
      ancla: "izq",
      tam: 0.95,
      color: TENUE
    }, "= los ladrillos"), /*#__PURE__*/React.createElement(Ficha, {
      T: T,
      x: 1530,
      y: 600,
      c: props.cRep,
      ancla: "izq",
      txt: "Reparar",
      fondo: GRN,
      tam: 1.1,
      sonido: "pop"
    }), /*#__PURE__*/React.createElement(Ficha, {
      T: T,
      x: 1530,
      y: 700,
      c: props.cMant,
      ancla: "izq",
      txt: "Mantener",
      fondo: GRN,
      tam: 1.1,
      sonido: "pop"
    })));
  }

  // saciedad: dos desayunos y cuanto dura cada uno
  function EscSaciedad(props) {
    var T = props.T,
      at = props.at,
      X0 = 430,
      X1 = 1640;
    var k = tramo(T, props.cDura, props.cDuraFin, Easing.easeInOutSine);
    var carril = function (y, com, tope, color, txt, ok) {
      var p = Math.min(k, tope),
        x = lerp(X0, X1, p),
        fin = k >= tope;
      return /*#__PURE__*/React.createElement(React.Fragment, null, com.map(function (n, i) {
        return /*#__PURE__*/React.createElement(Comida, {
          key: i,
          T: T,
          n: n,
          x: 220 + i * 92,
          y: y + (i % 2 ? 26 : -10),
          tam: 140,
          c: at + 0.15 + i * 0.12
        });
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: X0,
          top: y - 38,
          width: X1 - X0,
          height: 76,
          borderRadius: 38,
          background: 'rgba(20,17,15,0.07)'
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: X0,
          top: y - 38,
          width: Math.max(76, x - X0),
          height: 76,
          borderRadius: 38,
          background: color
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: x - 46,
          top: y - 46,
          width: 92,
          height: 92,
          borderRadius: 46,
          background: BLANCO,
          border: '9px solid ' + INK,
          boxSizing: 'border-box',
          boxShadow: L.SOMBRA_CHICA
        }
      }, /*#__PURE__*/React.createElement("svg", {
        width: 74,
        height: 74,
        viewBox: "0 0 74 74",
        style: {
          display: 'block'
        }
      }, /*#__PURE__*/React.createElement("circle", {
        cx: 25,
        cy: 30,
        r: 5,
        fill: INK
      }), /*#__PURE__*/React.createElement("circle", {
        cx: 49,
        cy: 30,
        r: 5,
        fill: INK
      }), /*#__PURE__*/React.createElement("path", {
        d: ok || !fin ? 'M 22 44 Q 37 58 52 44' : 'M 22 52 Q 37 38 52 52',
        stroke: INK,
        strokeWidth: 6,
        fill: "none",
        strokeLinecap: "round"
      }))), fin && !ok ? /*#__PURE__*/React.createElement(E.Burbuja, {
        T: T,
        x: x + 240,
        y: y - 6,
        c: lerp(props.cDura, props.cDuraFin, 0.46),
        tam: 0.82
      }, "otra vez con hambre") : null, /*#__PURE__*/React.createElement(E.Texto, {
        T: T,
        x: X0,
        y: y - 84,
        c: at + 0.3,
        ancla: "izq",
        tam: 1.05,
        peso: 800,
        quieto: true
      }, txt));
    };
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 110,
      y: 130,
      c: at + 0.1,
      dir: "ninguna",
      ancla: "izq",
      tam: 1.1,
      fondo: "amarillo"
    }, "Funci\xF3n 2"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 240,
      c: props.cSac,
      ancla: "izq",
      tam: 1.12,
      marcadas: ['Saciedad']
    }, "Saciedad"), carril(500, ['pan', 'gaseosa'], 0.4, GRY, 'Poca proteína', false), carril(790, ['huevo', 'pan'], 0.97, YEL, 'Suficiente proteína', true), /*#__PURE__*/React.createElement(E.Flecha, {
      T: T,
      de: [X0, 920],
      a: [X1, 920],
      c: at + 0.4,
      grosor: 5,
      color: TENUE
    }), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: X1,
      y: 960,
      c: at + 0.6,
      ancla: "der",
      mono: true,
      tam: 0.66,
      color: TENUE,
      quieto: true
    }, "TIEMPO SATISFECHO"));
  }

  // efecto termico: comer tambien gasta. El pollo pasa por tres estaciones y parte de su energia se quema
  function EscTermico(props) {
    var T = props.T,
      at = props.at;
    var est = [['Digerir', props.cDig, 520], ['Absorber', props.cAbs, 960], ['Metabolizar', props.cMet, 1400]];
    var xs = [[at + 0.16, 170], [props.cDig, 520], [props.cAbs, 960], [props.cMet, 1400]];
    var x = -160;
    [[at - 0.04, 170], [props.cDig - 0.35, 520], [props.cAbs - 0.35, 960], [props.cMet - 0.35, 1400]].forEach(function (q) {
      x = lerp(x, q[1], tramo(T, q[0], q[0] + 0.55));
    });
    var fase2 = tramo(T, props.cCaso - 0.2, props.cCaso + 0.6, Easing.easeInOutQuart);
    var tam = lerp(230, 280, fase2),
      px = lerp(x, 420, fase2),
      py = lerp(520 - Math.abs(Math.sin((T - at) * 5)) * 16 * (1 - fase2), 470, fase2);
    var B0 = 700,
      BW = 960,
      k20 = tramo(T, props.cVeinte, props.cVeinte + 0.7),
      k30 = tramo(T, props.cTreinta, props.cTreinta + 0.6);
    var quema = 0.2 * k20 + 0.1 * k30;
    var llama = function (cx, cy, s, c) {
      var p = Easing.easeOutBack(clamp((T - c) / 0.4, 0, 1));
      if (p <= 0) return null;
      var o = 1 + 0.08 * Math.sin(T * 17 + cx),
        sk = Math.sin(T * 9 + cx) * 5;
      return /*#__PURE__*/React.createElement("g", {
        transform: 'translate(' + cx + ' ' + cy + ') scale(' + (s * p).toFixed(3) + ' ' + (s * p * o).toFixed(3) + ') skewX(' + sk.toFixed(2) + ')'
      }, /*#__PURE__*/React.createElement("path", {
        d: "M 0 0 C -52 0 -62 -50 -34 -84 C -30 -62 -18 -58 -12 -62 C -20 -98 4 -128 18 -146 C 16 -112 58 -86 52 -40 C 50 -12 30 0 0 0 Z",
        fill: YEL,
        stroke: INK,
        strokeWidth: 9,
        strokeLinejoin: "round"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M 2 -6 C -22 -8 -20 -34 -4 -48 C 0 -34 22 -34 20 -18 C 18 -8 12 -6 2 -6 Z",
        fill: RED
      }));
    };
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 110,
      y: 130,
      c: at - 0.04,
      dir: "ninguna",
      ancla: "izq",
      tam: 1.1,
      fondo: "amarillo"
    }, "Funci\xF3n 3"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 240,
      c: props.cEfecto,
      tiempos: props.tiempos,
      ancla: "izq",
      tam: 0.95,
      marcadas: ['térmico']
    }, "Efecto t\xE9rmico de los alimentos"), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: 1 - fase2,
        transform: 'translateY(' + (120 * fase2).toFixed(1) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(Traza, {
      T: T,
      c: at - 0.04,
      d: "M 60 640 L 1860 640",
      g: 11
    }), [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) {
      var xx = 100 + (i * 210 + (T - at) * 90) % 1760;
      return /*#__PURE__*/React.createElement("circle", {
        key: i,
        cx: xx,
        cy: 668,
        r: 16,
        fill: BLANCO,
        stroke: INK,
        strokeWidth: 7,
        opacity: prog(T, at + 0.04, 0.4)
      });
    }), est.map(function (q, i) {
      var on = T >= q[1];
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("path", {
        d: 'M ' + (q[2] - 140) + ' 640 L ' + (q[2] - 140) + ' 400 Q ' + (q[2] - 140) + ' 360 ' + (q[2] - 100) + ' 360 L ' + (q[2] + 100) + ' 360 Q ' + (q[2] + 140) + ' 360 ' + (q[2] + 140) + ' 400 L ' + (q[2] + 140) + ' 640',
        fill: on ? 'rgba(255,212,0,0.24)' : 'rgba(255,255,255,0.65)',
        stroke: INK,
        strokeWidth: 9,
        strokeLinejoin: "round",
        pathLength: 1,
        strokeDasharray: "1 1",
        strokeDashoffset: 1 - tramo(T, at + 0.0 + i * 0.15, at + 0.28 + i * 0.15)
      }), llama(q[2], 850, 1.05, q[1] + 0.05));
    })), est.map(function (q, i) {
      return /*#__PURE__*/React.createElement(E.Rot, {
        key: i,
        T: T,
        x: q[2],
        y: 925,
        c: q[1],
        dir: "ninguna",
        tam: 1.15
      }, q[0]);
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: px - tam / 2,
        top: py - tam / 2,
        transform: 'rotate(' + (Math.sin(T * 5) * 5 * (1 - fase2)).toFixed(1) + 'deg)'
      }
    }, /*#__PURE__*/React.createElement(Com, {
      n: "pollo",
      tam: tam
    })), fase2 > 0.02 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: fase2
      }
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 420,
      y: 680,
      c: props.cCaso + 0.1,
      tam: 0.72
    }, "Prote\xEDna"), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: B0 + BW,
      y: 456,
      c: props.cCaso + 0.4,
      ancla: "der",
      tam: 1.05,
      peso: 800,
      quieto: true
    }, "Su energ\xEDa"), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: B0,
        top: 500,
        width: BW * prog(T, props.cCaso + 0.3, 0.8),
        height: 130,
        borderRadius: 24,
        background: 'rgba(20,17,15,0.12)',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: BW * quema,
        background: YEL
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: BW * 0.2,
        top: 0,
        bottom: 0,
        width: 0,
        borderLeft: '5px dashed ' + INK,
        opacity: k30
      }
    })), /*#__PURE__*/React.createElement(Svg, null, llama(B0 + BW * quema, 500, 0.95, props.cVeinte + 0.1), llama(B0 + BW * quema * 0.45, 500, 0.72, props.cVeinte + 0.3)), /*#__PURE__*/React.createElement(E.Num, {
      T: T,
      x: B0 - 4,
      y: 760,
      c: props.cVeinte,
      desde: 0,
      hasta: 20,
      tam: 1.05,
      dur: 0.6,
      ancla: "izq"
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: B0 + 236,
      y: 762,
      c: props.cTreinta - 0.05,
      ancla: "izq",
      tam: 1.65,
      quieto: true
    }, "\u2013 30 %"), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: B0,
      y: 880,
      c: props.cTreinta + 0.9,
      ancla: "izq",
      tam: 1.15,
      peso: 700
    }, "se puede gastar solo en procesarla")) : null);
  }

  // yogur en su vaso con cuchara
  function Yogur(props) {
    return /*#__PURE__*/React.createElement("svg", {
      width: props.tam,
      height: props.tam,
      viewBox: "0 0 240 240",
      style: {
        display: 'block',
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 150 84 L 196 16",
      stroke: INK,
      strokeWidth: 14,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 50 84 L 190 84 L 172 214 Q 170 224 160 224 L 80 224 Q 70 224 68 214 Z",
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 14,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 57 128 L 183 128 L 175 186 L 65 186 Z",
      fill: YEL,
      stroke: INK,
      strokeWidth: 9,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 50 84 Q 62 52 92 62 Q 112 36 138 58 Q 176 48 190 84 Z",
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 14,
      strokeLinejoin: "round"
    }));
  }

  // proteina en desayuno, almuerzo y cena; despues las fuentes caen en los platos (dividida, camara a la derecha)
  function EscComidas(props) {
    var T = props.T,
      at = props.at;
    var pl = [['Desayuno', props.cDes, 'sol', 215], ['Almuerzo', props.cAlm, 'sol', 570], ['Cena', props.cCen, 'luna', 925]];
    var fuentes = [['huevo', props.cHue, 0, 'Huevos'], ['pollo', props.cPol, 1, 'Pollo'], ['pescado', props.cPes, 2, 'Pescado'], ['yogur', props.cYog, 0, 'Yogur griego'], ['legumbres', props.cLeg, 1, 'Legumbres'], ['carne', props.cCar, 2, 'Carnes rojas']];
    var act = -1;
    fuentes.forEach(function (q, i) {
      if (T >= q[1]) act = i;
    });
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur,
      dividida: true
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 90,
      y: 170,
      c: at + 0.06,
      ancla: "izq",
      tam: 0.98,
      marcadas: ['proteína']
    }, 'Una fuente de proteína\nen cada comida'), pl.map(function (q, i) {
      var on = T >= q[1];
      return /*#__PURE__*/React.createElement(React.Fragment, {
        key: i
      }, /*#__PURE__*/React.createElement(E.Pos, {
        x: q[3],
        y: 570,
        e: ePop(T, at + 0.1 + i * 0.12, 0.5)
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          transform: 'scale(' + (1 + 0.07 * Math.sin(Math.PI * clamp((T - q[1]) / 0.4, 0, 1))).toFixed(3) + ')'
        }
      }, /*#__PURE__*/React.createElement("svg", {
        width: 310,
        height: 310,
        viewBox: "0 0 310 310",
        style: {
          display: 'block',
          overflow: 'visible'
        }
      }, /*#__PURE__*/React.createElement("circle", {
        cx: 155,
        cy: 155,
        r: 146,
        fill: BLANCO,
        stroke: INK,
        strokeWidth: 10
      }), /*#__PURE__*/React.createElement("circle", {
        cx: 155,
        cy: 155,
        r: 106,
        fill: on ? 'rgba(255,212,0,0.30)' : 'none',
        stroke: GRY,
        strokeWidth: 8
      }), on ? /*#__PURE__*/React.createElement("circle", {
        cx: 155,
        cy: 155,
        r: 146,
        fill: "none",
        stroke: YEL,
        strokeWidth: 12,
        pathLength: 1,
        strokeDasharray: "1 1",
        strokeDashoffset: 1 - tramo(T, q[1], q[1] + 0.5),
        transform: "rotate(-90 155 155)"
      }) : null))), /*#__PURE__*/React.createElement(E.Rot, {
        T: T,
        x: q[3],
        y: 776,
        c: q[1],
        dir: "arriba",
        tam: 0.95,
        fondo: on ? undefined : 'gris'
      }, q[0]));
    }), fuentes.map(function (q, i) {
      if (T < q[1] - 0.12) return null;
      var c = q[1] - 0.12,
        k = clamp((T - c) / 0.42, 0, 1),
        x = pl[q[2]][3];
      var sig = i + 3 < fuentes.length ? fuentes[i + 3][1] - 0.12 : null,
        f = sig ? tramo(T, sig, sig + 0.3) : 0;
      var y = lerp(200, 565, Easing.easeInCubic(k)),
        ap = k >= 1 ? 1 + 0.10 * Math.sin(Math.PI * clamp((T - c - 0.42) / 0.22, 0, 1)) : 1;
      sonido('pop', c + 0.4, 0.2);
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: x - 95 - 160 * f,
          top: y - 95,
          opacity: clamp(k * 4, 0, 1) * (1 - f),
          transform: 'scale(' + ap.toFixed(3) + ',' + (2 - ap).toFixed(3) + ') rotate(' + (-30 * f).toFixed(1) + 'deg)'
        }
      }, q[0] === 'yogur' ? /*#__PURE__*/React.createElement(Yogur, {
        tam: 190
      }) : /*#__PURE__*/React.createElement(Com, {
        n: q[0],
        tam: 190
      }));
    }), fuentes.map(function (q, i) {
      return /*#__PURE__*/React.createElement(E.Titulo, {
        key: 'n' + i,
        T: T,
        x: 90,
        y: 930,
        c: q[1],
        s: i + 1 < fuentes.length ? fuentes[i + 1][1] - 0.16 : null,
        ancla: "izq",
        tam: 0.86,
        marcadas: q[3].split(' ')
      }, q[3]);
    }), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: 600,
      y: 934,
      c: props.cVeg,
      s: props.cCar - 0.2,
      ancla: "izq",
      tam: 0.95,
      color: TENUE
    }, "si eres vegano o vegetariano"));
  }

  // no es pesar menos: es la proporcion entre grasa y musculo (pip)
  function EscRecomp(props) {
    var T = props.T,
      at = props.at,
      X = 420,
      Y = 850,
      s = 0.46;
    var k = tramo(T, props.cProp, props.cProp + 4.2, Easing.easeInOutSine),
      f1 = tramo(T, props.cClave - 0.2, props.cClave + 0.5);
    var gr = lerp(0.46, 0.2, k),
      W = 640,
      x0 = 740,
      wF = W * gr,
      wM = W * 0.54;
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: X,
      y: Y + 92,
      w: 560
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(Bascula, {
      T: T,
      x: X,
      y: Y,
      p: 0.62 - 0.35 * tramo(T, props.cPesar, props.cPesar + 1)
    })), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: X,
      y: Y + 6,
      s: s,
      c: at + 0.05,
      panza: 0.9 * (1 - k),
      musc: {
        bic: k,
        pec: k,
        delt: k
      },
      flex: tramo(T, props.cProp + 3.4, props.cProp + 4.2),
      boca: f1 < 0.5 ? 'abierta' : 'sonrisa'
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 740,
      y: 250,
      c: props.cPesar - 0.2,
      s: props.cClave - 0.1,
      ancla: "izq",
      tam: 1.25
    }, "Pesar menos"), T < props.cClave + 0.1 ? /*#__PURE__*/React.createElement("div", {
      style: {
        opacity: 1 - tramo(T, props.cClave - 0.15, props.cClave + 0.1)
      }
    }, /*#__PURE__*/React.createElement(E.Tachon, {
      T: T,
      x: 1100,
      y: 256,
      w: 720,
      c: props.cPesar + 0.7,
      rot: -3
    })) : null, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 740,
      y: 230,
      c: props.cClave + 0.2,
      tiempos: props.tiempos,
      ancla: "izq",
      tam: 1.12,
      marcadas: ['Recomposición', 'corporal']
    }, 'Recomposición\ncorporal'), T >= props.cProp - 0.4 ? /*#__PURE__*/React.createElement(E.Pos, {
      x: x0,
      y: 520,
      e: entra(T, props.cProp - 0.4, {
        dx: 60,
        dy: 0
      }),
      ancla: "izq"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: W,
        position: 'relative',
        height: 330
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 90,
        height: 120,
        width: wM,
        background: YEL,
        borderRadius: '22px 0 0 22px',
        border: '8px solid ' + INK,
        boxSizing: 'border-box'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: wM - 8,
        top: 90,
        height: 120,
        width: wF,
        background: RED,
        borderRadius: '0 22px 22px 0',
        border: '8px solid ' + INK,
        boxSizing: 'border-box'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 22,
        fontFamily: F,
        fontWeight: 800,
        fontSize: 48,
        color: INK
      }
    }, "M\xFAsculo"), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: wM + 6,
        top: 22,
        fontFamily: F,
        fontWeight: 800,
        fontSize: 48,
        color: RED
      }
    }, "Grasa"))) : null, /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: x0 + wM / 2,
      y: 690,
      c: props.cPreserva,
      dir: "arriba",
      tam: 1.05,
      fondo: "verde"
    }, "Se preserva"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: x0 + wM + 120,
      y: 690,
      c: props.cProp + 1.6,
      dir: "arriba",
      tam: 1.05,
      fondo: "rojo"
    }, "Baja"));
  }

  /* ---------------- todo afuera ---------------- */

  Object.assign(HG, {
    lerp: lerp,
    tramo: tramo,
    col: col,
    Svg: Svg,
    Traza: Traza,
    ePop: ePop,
    Pop: Pop,
    Comida: Comida,
    Com: Com,
    Ficha: Ficha,
    parpadeo: parpadeo,
    poseTor: poseTor,
    gestos: gestos,
    mezclaBrazos: mezclaBrazos,
    QUIETO: QUIETO,
    Tor: Tor,
    enTor: enTor,
    Suelo: Suelo,
    Grasa: Grasa,
    DIAS: DIAS,
    Casilla: Casilla,
    HABITOS: HABITOS,
    Bascula: Bascula,
    Nivel: Nivel,
    Yogur: Yogur,
    sector: sector,
    EscPersonas: EscPersonas,
    EscMismas: EscMismas,
    EscOcho: EscOcho,
    EscCuerpo: EscCuerpo,
    EscCuenta: EscCuenta,
    EscGramera: EscGramera,
    EscPlato: EscPlato,
    EscSemanaComida: EscSemanaComida,
    EscCasa: EscCasa,
    EscSaciedad: EscSaciedad,
    EscTermico: EscTermico,
    EscComidas: EscComidas,
    EscRecomp: EscRecomp
  });
})(window);
