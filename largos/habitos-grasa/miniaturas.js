/* GENERADO por compilar.js desde largos/habitos-grasa/miniaturas.jsx — no editar a mano. */
/* ============================================================
   largos/habitos-grasa/miniaturas.jsx — las 3 miniaturas de "8 habitos para perder grasa"

   window.MINIATURAS[id] = [{ nombre, C }]; cada C dibuja 1920x1080.
   La foto es un cuadro del propio video recortado (herramientas/recorte-foto.py,
   en media/mini/, fuera de git). Se guardan con:
       node herramientas/miniaturas.js habitos-grasa
       V=largos/habitos-grasa/media/master-corte.mov   M=<mascaras de persona.py --alto 1080>
       recorte-foto.py $V 170.6333 .../a.png --mascaras $M --quita 1243,660,1262,682
       recorte-foto.py $V 667.0    .../b.png --mascaras $M --rellena 880,620,1120,1080:26424 --quita 1380,740,1428,792
       recorte-foto.py $V 880.8    .../c.png --mascaras $M --quita 461,1041,524,1009,549,989,554,1004,559,1021,561,1048,564,1080,461,1080
   Regla: una idea por miniatura, 2 a 4 palabras, y que se lea a 320 px de ancho.
   Nada importante abajo a la derecha: ahi YouTube pone la duracion.
   ============================================================ */
(function (global) {
  'use strict';

  var L = global.LARGOS,
    E = L.E,
    HG = global.HG;
  var INK = '#14110F',
    YEL = '#FFD400',
    RED = '#E03A2F',
    GRN = '#16A06A',
    GRY = '#C9C3B8',
    BLANCO = '#ffffff';
  var AB = "'Archivo Black', 'Inter Tight', sans-serif";
  var Tor = HG.Tor,
    Com = HG.Com,
    Svg = HG.Svg,
    T = 4.2;

  // la foto recortada: cx = donde queda el centro de la cabeza, cab = ese centro en la foto (px de 1998)
  function Foto(p) {
    var s = p.s || 1.2,
      h = 1119 * s;
    return /*#__PURE__*/React.createElement("img", {
      src: p.src,
      style: {
        position: 'absolute',
        left: p.cx - p.cab * s,
        top: 1080 - h + (p.dy || 0),
        width: 1998 * s,
        height: h,
        filter: 'drop-shadow(0 14px 34px rgba(0,0,0,' + (p.sombra == null ? 0.35 : p.sombra) + '))'
      }
    });
  }
  // letra gruesa con contorno
  function Txt(p) {
    var f = {
      fontFamily: AB,
      fontSize: p.fs,
      lineHeight: 1,
      letterSpacing: '-0.035em',
      whiteSpace: 'nowrap'
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: p.x,
        top: p.y,
        transform: 'rotate(' + (p.rot || 0) + 'deg)',
        transformOrigin: '0 50%'
      }
    }, p.borde ? /*#__PURE__*/React.createElement("div", {
      style: Object.assign({
        position: 'absolute',
        left: 0,
        top: 0,
        color: p.borde,
        WebkitTextStroke: (p.g || p.fs * 0.16) + 'px ' + p.borde,
        strokeLinejoin: 'round'
      }, f)
    }, p.children) : null, /*#__PURE__*/React.createElement("div", {
      style: Object.assign({
        position: 'relative',
        color: p.color || BLANCO
      }, f)
    }, p.children));
  }
  function Placa(p) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: p.x,
        top: p.y,
        transform: 'rotate(' + (p.rot || 0) + 'deg)',
        transformOrigin: '0 50%',
        background: p.fondo || RED,
        color: p.color || BLANCO,
        fontFamily: AB,
        fontSize: p.fs,
        lineHeight: 1,
        letterSpacing: '-0.03em',
        whiteSpace: 'nowrap',
        padding: '0.2em 0.32em 0.24em',
        borderRadius: p.fs * 0.16,
        border: p.sinBorde ? 'none' : '9px solid ' + INK,
        boxShadow: '0 12px 0 rgba(20,17,15,0.22)'
      }
    }, p.children);
  }
  function Flecha(p) {
    // d: el recorrido; punta: [x, y, angulo]
    return /*#__PURE__*/React.createElement("g", {
      fill: "none",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, [[INK, p.g + 26], [p.color || RED, p.g]].map(function (c, i) {
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        stroke: c[0],
        strokeWidth: c[1]
      }, /*#__PURE__*/React.createElement("path", {
        d: p.d
      }), /*#__PURE__*/React.createElement("path", {
        d: "M -78 -66 L 0 0 L -78 66",
        transform: 'translate(' + p.punta[0] + ' ' + p.punta[1] + ') rotate(' + p.punta[2] + ')'
      }));
    }));
  }

  /* 1 · 8 habitos, sin pasar hambre (amarilla) */
  function Ocho(p) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: YEL
      }
    }, /*#__PURE__*/React.createElement(Txt, {
      x: 40,
      y: -10,
      fs: 720,
      color: INK
    }, "8"), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: 625,
      y: 610,
      s: 0.36,
      panza: 0.95,
      boca: "triste",
      gesto: {
        cejas: 'triste'
      }
    }), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: 1056,
      y: 610,
      s: 0.38,
      flex: 1,
      musc: {
        bic: 1,
        pec: 1,
        delt: 1
      }
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(Flecha, {
      d: "M 762 355 L 838 355",
      punta: [846, 355, 0],
      g: 30
    })), /*#__PURE__*/React.createElement(Foto, {
      src: p.base + 'a.png',
      cab: 980,
      cx: 1500,
      s: 1.22
    }), /*#__PURE__*/React.createElement(Txt, {
      x: 48,
      y: 640,
      fs: 214,
      color: BLANCO,
      borde: INK
    }, "H\xC1BITOS"), /*#__PURE__*/React.createElement(Placa, {
      x: 48,
      y: 872,
      fs: 98,
      rot: -2
    }, "SIN PASAR HAMBRE"));
  }

  /* 2 · "Empiezo el lunes": tres lunes tachados (negra) */
  function Lunes(p) {
    var hoja = function (x, y, rot) {
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: x,
          top: y,
          width: 268,
          height: 320,
          borderRadius: 34,
          background: BLANCO,
          border: '10px solid ' + INK,
          transform: 'rotate(' + rot + 'deg)',
          overflow: 'hidden',
          boxShadow: '0 16px 0 rgba(0,0,0,0.35)'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          height: 104,
          background: YEL,
          borderBottom: '10px solid ' + INK,
          fontFamily: AB,
          fontSize: 60,
          lineHeight: '90px',
          letterSpacing: '-0.03em',
          color: INK,
          textAlign: 'center'
        }
      }, "LUNES"));
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: INK
      }
    }, /*#__PURE__*/React.createElement(Foto, {
      src: p.base + 'b.png',
      cab: 1049,
      cx: 455,
      s: 1.18,
      sombra: 0
    }), /*#__PURE__*/React.createElement(Txt, {
      x: 842,
      y: 92,
      fs: 216,
      color: BLANCO,
      borde: INK
    }, "EMPIEZO"), /*#__PURE__*/React.createElement(Txt, {
      x: 842,
      y: 318,
      fs: 194,
      color: YEL,
      borde: INK
    }, "EL LUNES"), hoja(956, 610, -5), hoja(1262, 592, 3), hoja(1568, 606, -3), /*#__PURE__*/React.createElement(Svg, null, [[1097, 826], [1392, 808], [1708, 822]].map(function (q, i) {
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        strokeLinecap: "round",
        transform: 'translate(' + q[0] + ' ' + q[1] + ')'
      }, /*#__PURE__*/React.createElement("path", {
        d: "M -66 -62 L 66 64 M 68 -58 L -66 62",
        stroke: RED,
        strokeWidth: 44
      }));
    })));
  }

  /* 3 · Odiseo amarrado y la hamburguesa que canta (pizarra) */
  function Nota(p) {
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + p.x + ' ' + p.y + ') rotate(' + p.rot + ') scale(' + p.s + ')'
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 0 0 L 0 -92 L 66 -108 L 66 -16",
      fill: "none",
      stroke: p.color,
      strokeWidth: 15,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: -17,
      cy: 2,
      rx: 25,
      ry: 19,
      fill: p.color
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: 49,
      cy: -14,
      rx: 25,
      ry: 19,
      fill: p.color
    }));
  }
  function Odiseo(p) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: '#F7F5F0'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        transform: 'translate(560px, 962px) scale(1.36)'
      }
    }, /*#__PURE__*/React.createElement(HG.Barco, {
      T: 4.19,
      x: 0,
      y: 0,
      cuerda: 1,
      jala: 0,
      tapones: 1,
      boca: "abierta",
      gesto: {
        cejas: 'enojo'
      }
    })), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(HG.Mar, {
      T: T,
      y: 1062,
      x0: -100,
      x1: 2100,
      hasta: 1300
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 26,
        top: 480,
        transform: 'rotate(-6deg)'
      }
    }, /*#__PURE__*/React.createElement(Com, {
      n: "hamburguesa",
      tam: 262
    })), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("g", {
      transform: "translate(157 560) rotate(-6)"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: -36,
      cy: 0,
      r: 11,
      fill: INK
    }), /*#__PURE__*/React.createElement("circle", {
      cx: 36,
      cy: 0,
      r: 11,
      fill: INK
    }), /*#__PURE__*/React.createElement("path", {
      d: "M -26 38 Q 0 22 26 38 Q 24 78 0 78 Q -24 78 -26 38 Z",
      fill: INK
    }), /*#__PURE__*/React.createElement("path", {
      d: "M -13 66 Q 0 54 13 66 Q 8 76 0 76 Q -8 76 -13 66 Z",
      fill: RED
    })), /*#__PURE__*/React.createElement(Nota, {
      x: 322,
      y: 566,
      rot: -14,
      s: 0.9,
      color: RED
    }), /*#__PURE__*/React.createElement(Nota, {
      x: 330,
      y: 716,
      rot: 12,
      s: 0.72,
      color: INK
    })), /*#__PURE__*/React.createElement(Foto, {
      src: p.base + 'c.png',
      cab: 979,
      cx: 1545,
      s: 1.17
    }), /*#__PURE__*/React.createElement(Txt, {
      x: 64,
      y: 30,
      fs: 166,
      color: BLANCO,
      borde: INK
    }, "\xBFSIN"), /*#__PURE__*/React.createElement(Txt, {
      x: 64,
      y: 194,
      fs: 166,
      color: BLANCO,
      borde: INK
    }, "VOLUNTAD?"));
  }
  global.MINIATURAS = global.MINIATURAS || {};
  global.MINIATURAS['habitos-grasa'] = [{
    nombre: '8-habitos',
    C: Ocho
  }, {
    nombre: 'empiezo-el-lunes',
    C: Lunes
  }, {
    nombre: 'odiseo',
    C: Odiseo
  }];
})(window);
