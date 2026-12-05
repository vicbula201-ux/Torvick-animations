/* GENERADO por compilar.js desde que-prefieres.jsx — no editar a mano. */
/* ============================================================
   ¿QUÉ PREFIERES? — opcion A u opcion B (plano secuencia con la plantilla PT.concepto)
   Pedido del autor (diciembre de 2026): corto, de risa, para que se comparta y se comente.
   A: Tor mamado sin hacer ejercicio... pero con el pene pequeno. B: el pene grande... pero
   flaco para siempre (quien 'flaco'). Nada explicito: el tamano se cuenta con un pepinillo y
   un pepino dibujados. El dato lleva su estudio:
   Veale D, Miles S, Bramley S, Muir G, Hodsoll J. Am I normal? A systematic review and
   construction of nomograms for flaccid and erect penis length and circumference in up to
   15,521 men. BJU Int. 2015;115(6):978-986 (17 estudios; la media en ereccion fue 13,12 cm,
   medida en 692 hombres).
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
  var XA = -0.6,
    XB = 0.6;

  // el pepino (o el pepinillo): una capsula verde con su trazo, granitos y el cabito
  function Pepino(props) {
    var L = 150 * props.s,
      W = 46 * props.s,
      r = W / 2;
    var granos = [];
    for (var i = 0; i < Math.max(3, Math.round(6 * props.s)); i++) {
      var u = (i + 0.5) / Math.max(3, Math.round(6 * props.s));
      granos.push(/*#__PURE__*/React.createElement("circle", {
        key: i,
        cx: -L / 2 + r + (L - 2 * r) * u,
        cy: (i % 2 ? -1 : 1) * W * 0.16,
        r: Math.max(2.5, 4 * props.s),
        fill: "#ffffff",
        opacity: 0.75
      }));
    }
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + props.x + ' ' + props.y + ') rotate(' + (props.ang || -20) + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: -L / 2,
      y: -r,
      width: L,
      height: W,
      rx: r,
      fill: C.GRN,
      stroke: C.INK,
      strokeWidth: 7
    }), granos, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (L / 2 - 2) + ' 0 L ' + (L / 2 + 12 * props.s + 6) + ' ' + -6 * props.s,
      stroke: C.INK,
      strokeWidth: 7,
      strokeLinecap: "round"
    }));
  }
  function Marca(props) {
    if (props.bien) return /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (props.x - 20) + ' ' + props.y + ' l 14 15 l 28 -32',
      fill: "none",
      stroke: C.GRN,
      strokeWidth: 11,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    });
    return /*#__PURE__*/React.createElement("g", {
      stroke: C.RED,
      strokeWidth: 11,
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (props.x - 16) + ' ' + (props.y - 16) + ' l 32 32'
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (props.x + 16) + ' ' + (props.y - 16) + ' l -32 32'
    }));
  }
  // la tarjeta de cada opcion: la letra y sus filas (visto o X, el texto y el pepino), cada una a su tiempo;
  // sello: el letrero rojo que cae encima (FLACO PARA SIEMPRE)
  function Opcion(props) {
    var T = props.T,
      w = 470,
      x = props.letra === 'A' ? 50 : 560;
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      x: x,
      y: 258,
      w: w,
      h: 392,
      sombra: props.letra === 'A' ? 'amarillo' : 'gris',
      fase: props.letra === 'A' ? 0 : 1.4
    }, /*#__PURE__*/React.createElement("circle", {
      cx: 60,
      cy: 62,
      r: 40,
      fill: props.letra === 'A' ? C.YEL : C.INK,
      stroke: C.INK,
      strokeWidth: 6
    }), /*#__PURE__*/React.createElement("text", {
      x: 60,
      y: 84,
      textAnchor: "middle",
      fontFamily: "'Archivo Black', sans-serif",
      fontSize: 56,
      fill: props.letra === 'A' ? C.INK : '#ffffff'
    }, props.letra), /*#__PURE__*/React.createElement("text", {
      x: 118,
      y: 80,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 44,
      fill: C.INK
    }, 'OPCIÓN ' + props.letra), props.filas.map(function (f, i) {
      var e = Easing.easeOutBack(clamp((T - f.t) / 0.4, 0, 1)),
        y = 160 + i * 112;
      if (e <= 0) return null;
      A.sonido(f.bien ? 'tin' : 'error', f.t + 0.1);
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        opacity: clamp(e * 1.5, 0, 1),
        transform: 'translate(0 ' + ((1 - e) * 20).toFixed(1) + ')'
      }, /*#__PURE__*/React.createElement(Marca, {
        bien: f.bien,
        x: 56,
        y: y
      }), /*#__PURE__*/React.createElement("text", {
        x: 96,
        y: y + 12,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 42,
        fill: f.bien ? C.INK : C.RED
      }, f.texto), f.sub ? /*#__PURE__*/React.createElement("text", {
        x: 96,
        y: y + 52,
        fontFamily: FUENTE,
        fontWeight: 600,
        fontSize: 32,
        fill: "#5a534b"
      }, f.sub) : null, f.pepino ? /*#__PURE__*/React.createElement(Pepino, {
        x: f.px || 330,
        y: y + (f.py || 6),
        s: f.pepino,
        ang: -10
      }) : null);
    }), props.sello && T > props.sello ? function () {
      var e3 = Easing.easeOutBack(clamp((T - props.sello) / 0.4, 0, 1));
      A.sonido('error', props.sello + 0.1);
      return /*#__PURE__*/React.createElement("g", {
        opacity: clamp(e3 * 1.5, 0, 1),
        transform: 'translate(' + w / 2 + ' 300) scale(' + e3.toFixed(3) + ') rotate(-6) translate(' + -w / 2 + ' -300)'
      }, /*#__PURE__*/React.createElement("rect", {
        x: 26,
        y: 252,
        width: w - 52,
        height: 92,
        rx: 20,
        fill: C.RED,
        stroke: C.INK,
        strokeWidth: 6
      }), /*#__PURE__*/React.createElement("text", {
        x: w / 2,
        y: 314,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 42,
        fill: "#ffffff"
      }, "FLACO PARA SIEMPRE"));
    }() : null);
  }
  // la letra grande sobre cada uno
  function Letra(props) {
    var e = Easing.easeOutBack(clamp((props.T - props.cuando) / 0.45, 0, 1));
    if (e <= 0 || !props.c) return null;
    var y = props.c[1] - 96 + global.M.life(props.T, 2.6, 6, props.fase || 0);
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
      transform: 'translate(' + props.c[0].toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + e.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("circle", {
      cx: 5,
      cy: 6,
      r: 46,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: 0,
      r: 46,
      fill: props.letra === 'A' ? C.YEL : '#ffffff',
      stroke: C.INK,
      strokeWidth: 7
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 22,
      textAnchor: "middle",
      fontFamily: "'Archivo Black', sans-serif",
      fontSize: 60,
      fill: C.INK
    }, props.letra)));
  }

  // el flaco (B): de pie, orgulloso (brazos en jarra) o intentando un curl que no sube
  function flaco(T, b, cam, ex) {
    var j = 0;
    for (var i = 0; i < 7; i++) if (T >= b.f(i, 0)) j = i;
    var u = b.en(T, j);
    var p = PS.depie(T + 1.3, {
      gesto: 0
    });
    var cara = {
        boca: 'sonrisa'
      },
      pesas = null,
      musc = null;
    if (j === 3) {
      // B: orgulloso, manos en la cintura
      var k = Easing.easeOutBack(clamp((u - 0.1) / 0.3, 0, 1));
      p.manoI = E3.lerp3(p.manoI, [-0.24, 1.0, 0.02], k);
      p.codoI = E3.lerp3(p.codoI, [1, 0.1, -0.4], k);
      p.manoD = E3.lerp3(p.manoD, [0.24, 1.0, 0.02], k);
      p.codoD = E3.lerp3(p.codoD, [1, 0.1, -0.4], k);
      p.tronco = [p.tronco[0] - 4, p.tronco[1], p.tronco[2]];
      cara = {
        boca: 'sonrisa',
        cejas: 'alzadas'
      };
    } else if (j === 4) {
      // intenta el curl: la mancuerna no sube, tiembla, se rinde
      var ku = u < 0.75 ? 0.28 * Easing.easeOutCubic(clamp((u - 0.05) / 0.3, 0, 1)) : 0.28 * (1 - Easing.easeInCubic(clamp((u - 0.75) / 0.12, 0, 1)));
      PS.curl(p, ku, 0, u > 0.2 && u < 0.75 ? 0.012 * Math.sin(T * 60) : 0);
      pesas = {
        I: PS.ejeCurl(ku),
        D: PS.ejeCurl(ku)
      };
      musc = {
        biceps: 'rojo'
      };
      p.tronco = [p.tronco[0] - 6 * clamp(u / 0.3, 0, 1), p.tronco[1], p.tronco[2]];
      cara = {
        boca: 'dientes',
        cejas: 'triste',
        ojos: u > 0.4 ? 'cerrados' : 'normal'
      };
    } else if (j >= 5) {
      cara = {
        boca: 'sonrisa'
      };
    } else if (j <= 2 && T > b.f(1, 0.2)) {
      cara = {
        boca: 'o',
        cejas: 'alzadas'
      }; // mira a A, asombrado
      p.cabeza = [p.cabeza[0], -24, p.cabeza[2]];
    }
    var mira = j >= 5 ? 0.9 : j === 3 ? 0.9 : 0;
    p = PS.girar(p, j <= 2 ? -10 : 0, XB, 0);
    if (mira) PS.mirarCamara(p, cam, mira);
    if (j === 6) PS.senalar(p, cam, clamp((u - 0.45) / 0.18, 0, 1), 1);
    var f = {
      quien: 'flaco',
      pose: p,
      cara: cara,
      musc: musc
    };
    if (pesas) {
      f.pesas = pesas;
      f.pesaColor = {
        I: 'gris',
        D: 'gris'
      };
      f.pesaTam = {
        I: 0.7,
        D: 0.7
      };
    }
    return f;
  }
  global.PT.concepto({
    id: 'que-prefieres',
    titulo: '¿Qué prefieres? A o B',
    escenario: 'gym',
    x: XA,
    giro: 10,
    rotulo: '¿QUÉ *PREFIERES*?',
    claves: {
      mamado: 'amarillo',
      pequeño: 'rojo',
      grande: 'verde',
      flaco: 'rojo',
      comentarios: 'amarillo'
    },
    camara: [[[0, 0], {
      az: 4,
      el: 5,
      dist: 5.6,
      y: 1.25
    }], [[1, 0.5], {
      az: -8,
      el: 6,
      dist: 6.2,
      y: 1.1,
      dx: -0.15
    }], [[3, 0.5], {
      az: 8,
      el: 6,
      dist: 6.2,
      y: 1.1,
      dx: 0.15
    }], [[5, 0.5], {
      az: 0,
      el: 6,
      dist: 6.4,
      y: 1.1
    }], [[6, 1], {
      az: 0,
      el: 5,
      dist: 5.8,
      y: 1.15
    }]],
    libre: [],
    zona: function (T, b) {
      return b.entre(T, [1, 0.05], [6, 1]) ? [60, 700, 1020, 1390] : [60, 330, 1020, 1390];
    },
    lineas: [{
      vo: '¿Qué prefieres?',
      gesto: 'duda',
      cara: 'duda'
    }, {
      vo: 'Opción A: estar mamado sin hacer ejercicio...',
      musc: 'biceps',
      gesto: 'flex'
    }, {
      vo: '...pero con el pene pequeño.',
      gesto: 'brazos',
      vista: function (T, u, r) {
        r.cara = {
          cejas: 'triste',
          boca: 'ondulada',
          mejillas: true
        };
        r.pose.cabeza = [22, 10, 0];
        r.mira = 0;
      }
    }, {
      vo: 'Opción B: tener el pene grande...',
      vista: function (T, u, r) {
        r.cara = {
          ojos: 'grandes',
          boca: 'o'
        };
        r.pose.cabeza = [r.pose.cabeza[0], 34, 0];
        r.mira = 0;
      }
    }, {
      vo: '...pero ser flaco y nunca poder estar mamado.',
      vista: function (T, u, r) {
        r.cara = {
          boca: 'sonrisa',
          cejas: 'alzadas'
        };
        r.pose.cabeza = [r.pose.cabeza[0], 30, 0];
        r.mira = 0;
      }
    }, {
      vo: 'Y ojo: en promedio mide unos trece centímetros.',
      gesto: 'explica',
      tarjeta: {
        tipo: 'estudio',
        autor: 'Veale y col., 2015',
        detalle: 'Revisión de 17 estudios · media: 13,1 cm'
      }
    }, {
      vo: '¿Tú qué prefieres? Te leo en los comentarios.',
      tarjeta: {
        tipo: 'encuesta',
        pregunta: '¿QUÉ PREFIERES?',
        a: {
          text: 'A · MAMADO',
          color: 'amarillo'
        },
        b: {
          text: 'B · GRANDE',
          color: 'verde'
        }
      }
    }],
    vista: function (T, b, cam, ex, out) {
      out.figuras.push(flaco(T, b, cam, ex));
    },
    encima: function (T, b, pr) {
      var r = [];
      if (b.entre(T, [1, 0], [5, 0.05])) {
        r.push(/*#__PURE__*/React.createElement(Opcion, {
          key: "a",
          T: T,
          letra: "A",
          cuando: b.f(1, 0.02),
          hasta: b.f(4, 0.97),
          filas: [{
            bien: true,
            texto: 'MAMADO',
            sub: 'SIN ENTRENAR',
            t: b.f(1, 0.3)
          }, {
            bien: false,
            texto: 'PEQUEÑO',
            pepino: 0.36,
            px: 330,
            t: b.f(2, 0.3)
          }]
        }));
        r.push(/*#__PURE__*/React.createElement(Opcion, {
          key: "b",
          T: T,
          letra: "B",
          cuando: b.f(3, 0.02),
          hasta: b.f(4, 0.97),
          sello: b.f(4, 0.3),
          filas: [{
            bien: true,
            texto: 'GRANDE',
            pepino: 1.3,
            px: 300,
            py: 72,
            t: b.f(3, 0.35)
          }]
        }));
      }
      if (b.entre(T, [0, 0.6], [5, 0])) {
        r.push(/*#__PURE__*/React.createElement(Letra, {
          key: "la",
          T: T,
          letra: "A",
          cuando: b.f(0, 0.65),
          c: pr('cabeza', 0)
        }));
        r.push(/*#__PURE__*/React.createElement(Letra, {
          key: "lb",
          T: T,
          letra: "B",
          cuando: b.f(0, 0.8),
          c: pr('cabeza', 1),
          fase: 1.2
        }));
      }
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, r);
    },
    lienzo: function (T, b, pr) {
      if (!b.entre(T, [4, 0.2], [4, 0.8])) return null;
      return /*#__PURE__*/React.createElement(V.Gotas, {
        T: T,
        c: pr('cabeza', 1),
        v: 1
      });
    },
    accion: {
      dur: 4.2,
      pregunta: '¿A O B?',
      vo: ''
    }
  });
})(window);
