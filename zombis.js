/* GENERADO por compilar.js desde zombis.jsx — no editar a mano. */
/* ============================================================
   APOCALIPSIS FIT — la serie de zombis de Tor y Passa (piezas comunes)
   Pedido del autor (diciembre de 2026): "un mundo postapocaliptico con zombies,
   Passa y Tor sobreviviendo", tres capitulos base (resistencia, fuerza, agilidad y
   coordinacion), cada uno de 60 s como maximo, con suspenso de serie y un final
   que decide el publico (likes o comentarios).
   - ZB.zombi(x, z, ang, fase, o): la pose de un zombi que camina (TOR3D.zombi) en
     x, z mirando hacia ang (grados, 0 = +z); o.ataque estira los brazos.
   - ZB.ROPA: la ropa rota de los zombis (la paleta de cinco).
   - ZB.Deshace: el zombi que cae se deshace en polvo verde (nada de sangre).
   - ZB.Titulo: APOCALIPSIS FIT y el capitulo; ZB.Anterior: "en el capitulo anterior"
     con lo que decidio el publico; ZB.Decide: la meta de likes (o la votacion en los
     comentarios) y los dos finales; ZB.Parpadeo: la luz que falla.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var M = global.M,
    V = global.V,
    PS = global.PS,
    P = global.P,
    A = global.REELS.ayudas,
    TOR3D = global.TOR3D;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif",
    BLACK = "'Archivo Black', sans-serif";
  var ROPA = [{
    camiseta: 'gris',
    short: 'negro'
  }, {
    camiseta: 'blanco',
    short: 'gris'
  }, {
    camiseta: 'rojo',
    short: 'negro'
  }, {
    camiseta: 'negro',
    short: 'gris'
  }, {
    camiseta: 'gris',
    mangas: false,
    short: 'gris'
  }, {
    camiseta: 'blanco',
    short: 'negro'
  }];

  // un zombi que camina en x, z mirando hacia ang (grados)
  function zombi(x, z, ang, fase, o) {
    var p = TOR3D.zombi(fase, Object.assign({}, o || {}, {
      x: 0,
      z: 0
    }));
    return PS.girar(p, ang || 0, x, z);
  }
  // el rumbo (grados) de un vector [dx, dz]
  function rumbo(d) {
    return Math.atan2(d[0], d[1]) * 180 / Math.PI;
  }

  // el zombi que cae se deshace en polvo verde
  function Deshace(props) {
    return /*#__PURE__*/React.createElement(V.Polvo, {
      T: props.T,
      c: props.c,
      cuando: props.cuando,
      n: props.n || 36,
      fuerza: props.fuerza || 520,
      dura: props.dura || 1.3,
      color: C.GRN
    });
  }
  function entra(T, cuando, hasta, dur) {
    var e = M.pop(T, cuando, dur || 0.5);
    if (hasta != null) e = A.junta(e, A.sale(T, hasta));
    return e;
  }
  function svg(hijos) {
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
    }, hijos);
  }
  // una pastilla negra con texto (centrada en x)
  function Pastilla(props) {
    var px = props.px || 40,
      w = PS.medir(props.text, px) + String(props.text).length * 2 + 52;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (props.x - w / 2) + ' ' + props.y + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: 0,
      y: -px * 1.0,
      width: w,
      height: px * 1.55,
      rx: px * 0.78,
      fill: props.fondo || C.INK
    }), /*#__PURE__*/React.createElement("text", {
      x: w / 2,
      y: px * 0.18,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: px,
      fill: props.color || '#ffffff',
      letterSpacing: 2
    }, props.text));
  }

  // el titulo de la serie y el capitulo
  function Titulo(props) {
    var T = props.T,
      e = entra(T, props.cuando, props.hasta, 0.55);
    if (e.opacity < 0.01) return null;
    var y = props.y || 300,
      dy = M.life(T, 3.4, 5),
      vib = M.vibra(T, 16, 1.6);
    return svg(/*#__PURE__*/React.createElement("g", {
      opacity: e.opacity,
      transform: 'translate(540 ' + (y + dy).toFixed(1) + ') scale(' + e.scale.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("text", {
      x: 7,
      y: 9,
      textAnchor: "middle",
      fontFamily: BLACK,
      fontSize: 100,
      fill: C.INK
    }, "APOCALIPSIS"), /*#__PURE__*/React.createElement("text", {
      x: vib,
      y: 0,
      textAnchor: "middle",
      fontFamily: BLACK,
      fontSize: 100,
      fill: C.GRN,
      stroke: C.INK,
      strokeWidth: 10,
      style: {
        paintOrder: 'stroke'
      }
    }, "APOCALIPSIS"), /*#__PURE__*/React.createElement("text", {
      x: 7,
      y: 104,
      textAnchor: "middle",
      fontFamily: BLACK,
      fontSize: 92,
      fill: C.INK
    }, "FIT"), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 95,
      textAnchor: "middle",
      fontFamily: BLACK,
      fontSize: 92,
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 10,
      style: {
        paintOrder: 'stroke'
      }
    }, "FIT"), /*#__PURE__*/React.createElement(Pastilla, {
      x: 0,
      y: 186,
      text: props.cap,
      px: 40
    })));
  }

  // "en el capitulo anterior": lo que decidio el publico
  function Anterior(props) {
    var lineas = props.lineas || [],
      h = 130 + lineas.length * 66;
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: props.T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: props.y == null ? 290 : props.y,
      w: 880,
      h: h,
      sombra: props.sombra || 'verde'
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: "EN EL CAP\xCDTULO ANTERIOR"
    }), lineas.map(function (l, i) {
      return /*#__PURE__*/React.createElement("text", {
        key: i,
        x: 30,
        y: 146 + i * 66,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 52,
        fill: l.color ? C[l.color] || l.color : C.INK
      }, l.text);
    }));
  }

  // un corazon (likes) o un globo de comentario, con su numero
  function Corazon(props) {
    var s = props.s || 1;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + props.x + ' ' + props.y + ') scale(' + s + ')'
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 0 70 C -95 10 -88 -62 -40 -66 C -14 -68 -2 -50 0 -36 C 2 -50 14 -68 40 -66 C 88 -62 95 10 0 70 Z",
      transform: "translate(6 8)",
      fill: C.INK
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 0 70 C -95 10 -88 -62 -40 -66 C -14 -68 -2 -50 0 -36 C 2 -50 14 -68 40 -66 C 88 -62 95 10 0 70 Z",
      fill: C.RED,
      stroke: C.INK,
      strokeWidth: 7,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 18,
      textAnchor: "middle",
      fontFamily: BLACK,
      fontSize: 46,
      fill: "#ffffff"
    }, props.n));
  }
  function Globo(props) {
    var s = props.s || 1;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + props.x + ' ' + props.y + ') scale(' + s + ')'
    }, /*#__PURE__*/React.createElement("path", {
      d: "M -78 -58 L 78 -58 Q 92 -58 92 -44 L 92 26 Q 92 40 78 40 L -6 40 L -40 72 L -34 40 L -78 40 Q -92 40 -92 26 L -92 -44 Q -92 -58 -78 -58 Z",
      transform: "translate(6 8)",
      fill: C.INK
    }), /*#__PURE__*/React.createElement("path", {
      d: "M -78 -58 L 78 -58 Q 92 -58 92 -44 L 92 26 Q 92 40 78 40 L -6 40 L -40 72 L -34 40 L -78 40 Q -92 40 -92 26 L -92 -44 Q -92 -58 -78 -58 Z",
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 7,
      strokeLinejoin: "round"
    }), [-40, 0, 40].map(function (x, i) {
      return /*#__PURE__*/React.createElement("circle", {
        key: i,
        cx: x,
        cy: -9,
        r: 11,
        fill: C.INK
      });
    }));
  }
  // la decision del publico: la meta (corazon con el numero, o el globo de comentar) y los dos finales
  // { si: { label, text }, no: { label, text }, meta: '50', comenta: true }
  function Decide(props) {
    var T = props.T,
      w = 900,
      h = 330,
      pul = 1 + 0.05 * Math.sin(T * 6);
    var fila = function (op, i, col) {
      var y = 120 + i * 118;
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 250,
        y: y,
        text: op.label,
        fondo: col,
        color: "#ffffff",
        px: 32
      }), /*#__PURE__*/React.createElement("text", {
        x: 250,
        y: y + 62,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 46,
        fill: C.INK
      }, op.text));
    };
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: props.y == null ? 280 : props.y,
      x: 90,
      w: w,
      h: h,
      sombra: "rojo"
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(124 ' + (h / 2 + 4) + ') scale(' + pul.toFixed(3) + ')'
    }, props.comenta ? /*#__PURE__*/React.createElement(Globo, {
      x: 0,
      y: 0,
      s: 1.05
    }) : /*#__PURE__*/React.createElement(Corazon, {
      x: 0,
      y: 0,
      s: 1.18,
      n: props.meta
    })), /*#__PURE__*/React.createElement("text", {
      x: 124,
      y: h - 26,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 30,
      fill: "#5a534b",
      letterSpacing: 3
    }, props.comenta ? 'COMENTA' : 'LIKES'), fila(props.si, 0, C.GRN), fila(props.no, 1, C.RED));
  }

  // la luz que falla: un velo oscuro que a ratos parpadea (el gimnasio abandonado)
  function Parpadeo(props) {
    var T = props.T,
      base = props.base == null ? 0.18 : props.base;
    var n = Math.sin(T * 17.3) * Math.sin(T * 5.1 + 2) + 0.35 * Math.sin(T * 41.7);
    var apaga = n > 0.78 ? 0.42 : 0;
    return /*#__PURE__*/React.createElement("rect", {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      fill: C.INK,
      opacity: clamp(base + apaga, 0, 0.85)
    });
  }
  global.ZB = {
    ROPA: ROPA,
    zombi: zombi,
    rumbo: rumbo,
    Deshace: Deshace,
    Titulo: Titulo,
    Anterior: Anterior,
    Decide: Decide,
    Corazon: Corazon,
    Globo: Globo,
    Parpadeo: Parpadeo,
    Pastilla: Pastilla
  };
})(window);
