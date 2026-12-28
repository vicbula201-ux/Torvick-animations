/* GENERADO por compilar.js desde cine-hud.jsx — no editar a mano. */
/* =========================================================
   CINE.HUD: los rotulos del estilo cine (encima de cine-luz.jsx)
   Todo entra con rebote o se abre desde un borde, respira y se va; todo sale de T.
     Rot        el titulo: letrero negro con punta (E3.Rot) con salida
     Etapa      el numero en su caja, el nombre y los segmentos del recorrido
     Ficha      la pastilla amarilla | roja | verde con un dato
     Contador   el numero grande que corre
     Llamada    un punto del dibujo 3D con su linea y su nombre
   Zonas que tapan las apps: el sello va en y 140-215; los rotulos, desde y 265 (la punta del sello llega a 247).
   ========================================================= */
(function (global) {
  'use strict';

  var C = global.P.C,
    M = global.M,
    Easing = global.Easing,
    clamp = global.clamp;
  var FUENTE = "'Barlow Semi Condensed', sans-serif",
    NUM = "'Archivo Black', sans-serif";
  var LLENO = {
    position: 'absolute',
    left: 0,
    top: 0,
    overflow: 'visible',
    pointerEvents: 'none'
  };

  // la salida: sube y se apaga (0..1)
  function sale(T, hasta) {
    return hasta == null ? 0 : Easing.easeInCubic(clamp((T - hasta + 0.22) / 0.22, 0, 1));
  }
  function Rot(p) {
    var s = sale(p.T, p.hasta);
    if (p.T < p.cuando || s >= 1) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: 1 - s,
        transform: 'translateY(' + (-46 * s).toFixed(1) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(global.E3.Rot, {
      T: p.T,
      text: p.text,
      y: p.y || 272,
      s: p.s || 1,
      cuando: p.cuando,
      tono: p.tono
    }));
  }
  function Etapa(p) {
    var T = p.T,
      u = T - p.cuando,
      s = sale(T, p.hasta);
    if (u < 0 || s >= 1) return null;
    var px = p.px || 56,
      nom = p.nombre,
      wN = global.PS.medir(nom, px) + 1.2 * nom.length,
      H = 88,
      caja = p.pre ? Math.max(194, 37 * (p.pre + p.num).length) : 92,
      pad = 26,
      punta = 34,
      W = caja + 12 + wN + pad * 2 + punta,
      x0 = (1080 - W) / 2,
      y = p.y || 266;
    var kC = Easing.easeOutBack(clamp(u / 0.32, 0, 1)),
      kF = Easing.easeOutExpo(clamp((u - 0.08) / 0.42, 0, 1)),
      kT = Easing.easeOutCubic(clamp((u - 0.18) / 0.3, 0, 1)),
      w = (wN + pad * 2) * kF,
      xr = x0 + caja + 12;
    var forma = function (d) {
      return 'M ' + (xr + d) + ' ' + (y + d) + ' h ' + w + ' l ' + punta * kF + ' ' + H / 2 + ' l ' + -punta * kF + ' ' + H / 2 + ' h ' + -w + ' Z';
    };
    var n = p.de || 6,
      sw = 84,
      sg = 12,
      sx = 540 - (n * sw + (n - 1) * sg) / 2,
      sy = y + H + 24,
      giro = (1 - kC) * -90;
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: Object.assign({
        opacity: 1 - s
      }, LLENO)
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(0 ' + (M.life(T, 3.4, 4) - 46 * s).toFixed(1) + ')'
    }, /*#__PURE__*/React.createElement("path", {
      d: forma(9),
      fill: C.YEL,
      opacity: kF
    }), /*#__PURE__*/React.createElement("path", {
      d: forma(0),
      fill: C.INK,
      stroke: "#ffffff",
      strokeWidth: 3,
      strokeOpacity: kF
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
      transform: 'translate(' + (x0 + caja / 2) + ' ' + (y + H / 2) + ') rotate(' + giro.toFixed(1) + ') scale(' + kC.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: -caja / 2 + 6,
      y: -H / 2 + 6,
      width: caja,
      height: H,
      rx: 14,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("rect", {
      x: -caja / 2,
      y: -H / 2,
      width: caja,
      height: H,
      rx: 14,
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 5
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: p.pre ? 17 : 21,
      textAnchor: "middle",
      fontFamily: NUM,
      fontSize: p.pre ? 47 : 58,
      fill: C.INK
    }, (p.pre || '') + p.num)), Array.apply(null, Array(n)).map(function (_, i) {
      var e = Easing.easeOutBack(clamp((u - 0.16 - i * 0.045) / 0.3, 0, 1)),
        k = i < p.num - 1 ? 1 : i === p.num - 1 ? clamp(p.k, 0, 1) : 0,
        x = sx + i * (sw + sg);
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        transform: 'translate(' + (x + sw / 2) + ' ' + (sy + 8) + ') scale(' + e.toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement("rect", {
        x: -sw / 2 - 4,
        y: -12,
        width: sw + 8,
        height: 24,
        rx: 12,
        fill: C.INK
      }), /*#__PURE__*/React.createElement("rect", {
        x: -sw / 2,
        y: -8,
        width: sw,
        height: 16,
        rx: 8,
        fill: "#ffffff"
      }), k > 0.02 ? /*#__PURE__*/React.createElement("rect", {
        x: -sw / 2,
        y: -8,
        width: Math.max(16, sw * k),
        height: 16,
        rx: 8,
        fill: C.YEL
      }) : null);
    })));
  }
  function Ficha(p) {
    var T = p.T,
      e = Easing.easeOutBack(clamp((T - p.cuando) / 0.36, 0, 1)),
      s = sale(T, p.hasta);
    if (T < p.cuando || s >= 1) return null;
    var px = p.px || 42,
      w = global.PS.medir(p.text, px) + 60,
      h = px + 22,
      y = p.y || 418,
      col = p.color === 'rojo' ? C.RED : p.color === 'verde' ? C.GRN : p.color === 'tinta' ? C.INK : C.YEL,
      claro = col === C.YEL;
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: Object.assign({
        opacity: 1 - s
      }, LLENO)
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (p.x || 540) + ' ' + (y + h / 2 + M.life(T, 3, 4, 0.3) - 40 * s).toFixed(1) + ') scale(' + e.toFixed(3) + ')'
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
      fill: col,
      stroke: claro ? C.INK : '#ffffff',
      strokeWidth: claro ? 5 : 3
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: px * 0.35,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: px,
      letterSpacing: 0.8,
      fill: claro ? C.INK : '#ffffff'
    }, p.text)));
  }

  // el numero que corre; al llegar da un golpe. p: a, desde, hasta (cuando corre), sale, unidad
  function Contador(p) {
    var T = p.T,
      e = Easing.easeOutBack(clamp((T - p.cuando) / 0.35, 0, 1)),
      s = sale(T, p.hasta);
    if (T < p.cuando || s >= 1) return null;
    var k = Easing.easeOutCubic(clamp((T - p.corre[0]) / (p.corre[1] - p.corre[0]), 0, 1)),
      va = (p.de || 0) + (p.a - (p.de || 0)) * k,
      n = p.dec ? va.toFixed(p.dec).replace('.', ',') : String(Math.round(va)).replace(/\B(?=(\d{3})+$)/g, '.'),
      d = T - p.corre[1],
      g = d > 0 ? 1 + 0.16 * Math.exp(-d * 9) * Math.cos(d * 24) : 1 + 0.03 * Math.sin(T * 40) * (1 - k),
      px = p.px || 250,
      cw = px * 0.70,
      L = n.split('').map(function (c) {
        return c === ',' || c === '.' ? cw * 0.46 : cw;
      }),
      w = L.reduce(function (a, b) {
        return a + b;
      }, 0),
      y = p.y || 480,
      x0 = -(w + 12 + String(p.unidad || 'KM').length * px * 0.31) / 2;
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: Object.assign({
        opacity: 1 - s
      }, LLENO)
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(540 ' + (y + M.life(T, 3.2, 5) - 60 * s).toFixed(1) + ') scale(' + (e * g).toFixed(3) + ')',
      fontFamily: NUM
    }, [1, 0].map(function (capa) {
      return /*#__PURE__*/React.createElement("g", {
        key: capa,
        transform: capa ? 'translate(10 12)' : undefined
      }, n.split('').map(function (c, i) {
        return /*#__PURE__*/React.createElement("text", {
          key: i,
          x: x0 + L.slice(0, i).reduce(function (a, b) {
            return a + b;
          }, 0) + L[i] / 2,
          y: 0,
          textAnchor: "middle",
          fontSize: px,
          fill: capa ? C.INK : C.YEL,
          stroke: C.INK,
          strokeWidth: 26,
          strokeLinejoin: "round",
          style: {
            paintOrder: 'stroke'
          }
        }, c);
      }), /*#__PURE__*/React.createElement("text", {
        x: x0 + w + 12,
        y: 0,
        fontSize: px * 0.44,
        fill: capa ? C.INK : '#ffffff',
        stroke: C.INK,
        strokeWidth: 20,
        strokeLinejoin: "round",
        style: {
          paintOrder: 'stroke'
        }
      }, p.unidad || 'KM'));
    })));
  }

  // de: el punto [x, y] en el lienzo; a: donde va el nombre [x, y]
  function Llamada(p) {
    var T = p.T,
      u = T - p.cuando,
      s = sale(T, p.hasta);
    if (u < 0 || s >= 1) return null;
    var k = Easing.easeOutCubic(clamp(u / 0.26, 0, 1)),
      e = Easing.easeOutBack(clamp((u - 0.16) / 0.32, 0, 1)),
      px = p.px || 46,
      w = global.PS.medir(p.text, px) + 48,
      h = px + 24,
      de = p.de,
      a = p.a,
      q = [de[0] + (a[0] - de[0]) * k, de[1] + (a[1] - de[1]) * k];
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: Object.assign({
        opacity: 1 - s
      }, LLENO)
    }, /*#__PURE__*/React.createElement("line", {
      x1: de[0],
      y1: de[1],
      x2: q[0],
      y2: q[1],
      stroke: C.INK,
      strokeWidth: 15,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("line", {
      x1: de[0],
      y1: de[1],
      x2: q[0],
      y2: q[1],
      stroke: "#ffffff",
      strokeWidth: 7,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: de[0],
      cy: de[1],
      r: 17 * Math.min(1, k * 1.6) + 2 * Math.sin(T * 7),
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 7
    }), /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + a[0] + ' ' + a[1] + ') scale(' + e.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: -w / 2 + 6,
      y: -h / 2 + 7,
      width: w,
      height: h,
      rx: 16,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("rect", {
      x: -w / 2,
      y: -h / 2,
      width: w,
      height: h,
      rx: 16,
      fill: "#ffffff",
      stroke: C.INK,
      strokeWidth: 6
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: px * 0.35,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: px,
      letterSpacing: 0.8,
      fill: C.INK
    }, p.text)));
  }

  // el numero de cada etapa sobre su pin del mapa
  function Pin(p) {
    var u = p.T - p.cuando,
      e = Easing.easeOutBack(clamp((u - 0.1) / 0.3, 0, 1));
    if (e <= 0) return null;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') scale(' + (e * p.s).toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("circle", {
      r: 46,
      cx: 5,
      cy: 6,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("circle", {
      r: 46,
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 8
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 22,
      textAnchor: "middle",
      fontFamily: NUM,
      fontSize: 62,
      fill: C.INK
    }, p.n));
  }
  if (global.CINE) {
    global.CINE.HUD = {
      Rot: Rot,
      Etapa: Etapa,
      Ficha: Ficha,
      Contador: Contador,
      Llamada: Llamada,
      Pin: Pin
    };
  }
})(window);
