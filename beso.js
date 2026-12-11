/* GENERADO por compilar.js desde beso.jsx — no editar a mano. */
/* ============================================================
   NO HAY NADA QUE VER — Tor y su novia se besan en el gimnasio (plano secuencia, PT.concepto)
   Pedido del autor (diciembre de 2026): Tor se besa con la novia, mira al que llego
   escroleando, le dice que no hay nada que ver, que siga escroleando, y sigue besandose.
   Corto y para compartir (no lleva estudio). Siempre con buen gusto: un beso de pie y
   abrazados, con corazones.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var E3 = global.E3,
    PS = global.PS,
    P = global.P;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var XT = -0.25,
    XN = 0.23; // Tor (mira a +x) y ella (mira a -x)

  // Tor besandola (pose armada mirando a +z, despues se gira 90 grados); mira 0..1 gira la cabeza a la camara
  function torBeso(T, suelta) {
    var w = Math.sin(T * 1.6);
    var p = {
      cadera: [0.01 * w, 1.0, 0],
      tronco: [8 + 1.5 * w, 0, -2],
      cabeza: [16, 0, -13 + 3 * w],
      pieI: [-0.16, 0.115, -0.05],
      pieD: [0.17, 0.115, 0.07],
      manoI: [-0.19, 1.08 + 0.01 * w, 0.43],
      manoD: [0.19, 1.07, 0.43],
      codoI: [0.6, -0.3, -0.5],
      codoD: [0.6, -0.3, -0.5]
    };
    if (suelta) {
      // suelta una mano: la palma arriba hacia el que mira ("¿que miras?") o el dedo que desliza hacia arriba
      p.manoD = E3.lerp3(p.manoD, suelta.mano, suelta.k);
      p.codoD = E3.lerp3(p.codoD, suelta.codo || [0.6, -0.6, -0.3], suelta.k);
    }
    return p;
  }
  function ellaBeso(T, tira) {
    var w = Math.sin(T * 1.6 + 0.6);
    var p = E3.poseNovia({
      cadera: [0, 1.0, 0],
      tronco: [4 + 1.5 * w + 4 * (tira || 0), 0, 3],
      cabeza: [-15 + 2 * (tira || 0), 0, 11 - 3 * w],
      pieI: [-0.13, 0.115, -0.06],
      pieD: [0.12, 0.115, 0.04],
      manoI: [-0.26, 1.55, 0.36],
      manoD: [0.26, 1.57 + 0.01 * w, 0.36],
      codoI: [1, -0.3, 0],
      codoD: [1, -0.3, 0]
    });
    return p;
  }

  // los corazones que suben entre las dos cabezas
  function Corazones(props) {
    var T = props.T,
      out = [],
      c = props.c;
    if (!c || T < props.desde || T > props.hasta + 0.6) return null;
    for (var i = 0; i < (props.n || 4); i++) {
      var u = ((T - props.desde) * 0.6 + i / (props.n || 4)) % 1;
      var op = Math.min(1, (T - props.desde) * 3) * (1 - clamp((T - props.hasta) / 0.5, 0, 1)) * (1 - u * u);
      out.push(/*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: c[0] - 50 + 120 * Math.sin(i * 2.3 + T * 1.3) * u,
          top: c[1] - 120 - 300 * u,
          opacity: op,
          transform: 'scale(' + ((props.s || 0.7) * (0.6 + 0.6 * u)).toFixed(2) + ')'
        }
      }, /*#__PURE__*/React.createElement(P.Corazon, {
        s: 0.7
      })));
    }
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0
      }
    }, out);
  }
  // el gesto de deslizar: una flecha que sube por el medio de la pantalla (entre los dos, debajo de las caras)
  function Desliza(props) {
    var T = props.T,
      u = (T - props.cuando) / 1.1,
      c = props.c;
    if (u < 0 || T > props.hasta || !c) return null;
    var out = [];
    for (var i = 0; i < 2; i++) {
      var k = (u + i * 0.5) % 1,
        y = 1330 - 360 * Easing.easeInOutSine(k),
        op = Math.sin(Math.PI * k);
      out.push(/*#__PURE__*/React.createElement("g", {
        key: i,
        opacity: op.toFixed(2),
        transform: 'translate(540 ' + y.toFixed(1) + ') scale(0.85)'
      }, /*#__PURE__*/React.createElement("path", {
        d: "M 0 -70 L -44 -20 M 0 -70 L 44 -20 M 0 -70 L 0 90",
        stroke: C.INK,
        strokeWidth: 22,
        strokeLinecap: "round",
        fill: "none"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M 0 -70 L -44 -20 M 0 -70 L 44 -20 M 0 -70 L 0 90",
        stroke: C.YEL,
        strokeWidth: 11,
        strokeLinecap: "round",
        fill: "none"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: 0,
        cy: 110,
        r: 26,
        fill: "#ffffff",
        stroke: C.INK,
        strokeWidth: 7
      })));
    }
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
    }, out);
  }
  var ella = {};
  global.PT.concepto({
    id: 'beso',
    titulo: 'No hay nada que ver (el beso)',
    escenario: 'gym',
    claves: {
      nada: 'rojo',
      escroleando: 'amarillo'
    },
    camara: [
    // camara un poco alta: el neon ENTRENA CON TOR (justo detras, a 180 grados) queda arriba, detras del sello,
    // y no detras de las cabezas ni del rotulo
    [[0, 0], {
      az: 6,
      el: 14,
      dist: 4.1,
      y: 1.42,
      dx: 0
    }], [[0, 0.9], {
      az: 2,
      el: 14,
      dist: 3.8,
      y: 1.48,
      dx: 0
    }], [[1, 0.3], {
      az: -6,
      el: 15,
      dist: 3.4,
      y: 1.52,
      dx: -0.1
    }], [[2, 0.6], {
      az: -4,
      el: 15,
      dist: 3.5,
      y: 1.5,
      dx: -0.08
    }], [[3, 0.3], {
      az: 4,
      el: 14,
      dist: 4.0,
      y: 1.45,
      dx: 0
    }], [[3, 1], {
      az: 10,
      el: 15,
      dist: 5.0,
      y: 1.35,
      dx: 0
    }]],
    libre: [[[0, 0], [3, 1]]],
    lineas: [{
      vo: 'Mmm, ¡qué rica estás, mami!',
      dur: 2.6,
      nombre: 'Beso'
    }, {
      vo: '¿Qué miras? Aquí no hay nada que ver.',
      nombre: 'Qué miras'
    }, {
      vo: 'Sigue escroleando.',
      nombre: 'Escrolea'
    }, {
      vo: '¡Qué rica estás, mami! ¡Qué ricas nalgas!',
      dur: 2.6,
      nombre: 'Sigue el beso'
    }],
    vista: function (T, b, cam, ex, out, j, u) {
      var abre = ex ? ex.abre : 0;
      var fig = out.figuras[0];
      var mira = 0,
        suelta = null,
        tira = 0;
      if (j === 1 || j === 2) {
        mira = Easing.easeInOutSine(clamp((T - b.f(1, 0)) / 0.35, 0, 1));
        if (j === 1) suelta = {
          mano: [0.34, 1.3, 0.5],
          codo: [0.7, -0.6, -0.2],
          k: Easing.easeInOutSine(clamp((u - 0.35) / 0.2, 0, 1))
        };else {
          // el dedo desliza hacia arriba dos veces
          var d = u < 0.85 ? (Math.sin(clamp(u / 0.85, 0, 1) * Math.PI * 4 - Math.PI / 2) + 1) / 2 : 0;
          suelta = {
            mano: [0.36, 1.25 + 0.42 * d, 0.5],
            codo: [0.6, -0.8, -0.2],
            k: Easing.easeInOutSine(clamp(u / 0.15, 0, 1) * (1 - clamp((u - 0.88) / 0.12, 0, 1)))
          };
        }
      }
      if (j === 3) {
        mira = 1 - Easing.easeInOutSine(clamp(u / 0.18, 0, 1));
        tira = Math.sin(clamp(u / 0.25, 0, 1) * Math.PI);
      }
      var pT = PS.girar(torBeso(T, suelta), 90, XT, 0);
      if (mira > 0) PS.mirarCamara(pT, cam, mira);
      fig.pose = pT;
      fig.cara = mira > 0.4 ? Object.assign({
        cejas: 'enojo'
      }, PS.boca(abre, 'triste')) : {
        ojos: 'cerrados',
        boca: 'o'
      };
      var pN = PS.girar(ellaBeso(T, tira), -90, XN, 0);
      var caraN = {
        ojos: 'cerrados',
        boca: 'o'
      };
      if (mira > 0.4) {
        caraN = {
          ojos: 'cerrados',
          boca: 'sonrisa',
          mejillas: true
        };
        pN.cabeza = [pN.cabeza[0] + 10, pN.cabeza[1], pN.cabeza[2]];
      }
      out.figuras.push({
        quien: 'novia',
        pose: pN,
        cara: caraN
      });
      ella.vista = true;
    },
    encima: function (T, b, pr) {
      var ct = pr('cabeza', 0),
        cn = pr('cabeza', 1);
      var c = ct && cn ? [(ct[0] + cn[0]) / 2, Math.min(ct[1], cn[1])] : null;
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, /*#__PURE__*/React.createElement(Corazones, {
        T: T,
        c: c,
        desde: b.f(0, 0.05),
        hasta: b.f(0, 0.95)
      }), /*#__PURE__*/React.createElement(Corazones, {
        T: T,
        c: c,
        desde: b.f(3, 0.15),
        hasta: b.f(3, 1),
        n: 6,
        s: 0.85
      }), b.entre(T, [1, 0.05], [2, 1]) ? /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: T < b.f(2, 0) ? 'NO HAY *NADA* QUE VER' : 'SIGUE *ESCROLEANDO*',
        y: 300,
        s: 1.05,
        cuando: T < b.f(2, 0) ? b.f(1, 0.4) : b.f(2, 0.02),
        tono: T < b.f(2, 0) ? 'rojo' : 'amarillo'
      }) : null, /*#__PURE__*/React.createElement(Desliza, {
        T: T,
        c: pr('manoD', 0),
        cuando: b.f(2, 0.08),
        hasta: b.f(2, 0.95)
      }));
    },
    sobre: function () {
      return null;
    },
    accion: {
      dur: 4.2,
      pregunta: '¿A QUIÉN SE LO MANDAS?',
      vo: ''
    }
  });
})(window);
