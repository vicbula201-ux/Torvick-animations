/* GENERADO por compilar.js desde crush-gym.jsx — no editar a mano. */
/* ============================================================
   COMO HABLARLE A TU CRUSH EN EL GYM — plano secuencia (PS) en el gimnasio
   Ella (la novia de Tor, antes de serlo) entrena con sus audifonos y le sonrie a
   Tor; el no se atreve. Las senales, esperar a que termine la serie, empezar con
   algo del entreno, decir el nombre y, si responde corto o se pone los audifonos,
   dejarla entrenar tranquila. Al final: asi conocio Tor a su novia.
   Es un consejo de convivencia y respeto (no lleva estudio). Siempre con buen gusto.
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
  var XE = -0.75,
    XT = 1.05,
    XCERCA = 0.0; // ella, Tor lejos y Tor cerca de ella
  var ZONA_TARJETA = [70, 640, 1010, 1330];
  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 4.2,
    vo: '¿Cómo hablarle a tu crush en el gym sin perder el intento? Aquí estás tú con miedo, sin atreverte a hablarle.'
  }, {
    nombre: 'Señales',
    dur: 4.0,
    vo: 'Si te mira, te sonríe y se quita un audífono, todas estas son buenas señales.'
  }, {
    nombre: 'Espera',
    dur: 3.6,
    vo: 'Espera a que termine su serie. Nunca la interrumpas, porque si no, crearás un momento incómodo.'
  }, {
    nombre: 'Entreno',
    dur: 3.6,
    vo: 'Empieza con una excusa para poder hablarle. Como por ejemplo: ¿cuántas series te faltan?'
  }, {
    nombre: 'Nombre',
    dur: 3.0,
    vo: 'Después de aquí le dices que era solamente una excusa para poder hablarle, le dices tu nombre, ella te va a sonreír y tú le preguntas su nombre.'
  }, {
    nombre: 'Respeto',
    dur: 4.0,
    vo: 'Si te responde a secas o se pone los audífonos, déjala tranquila, no quiere contigo.'
  }, {
    nombre: 'Final',
    dur: 2.4,
    vo: 'Por otro lado, si tienes suerte, quizás puedas conocer a tu próxima novia. Así fue como conocí a mi novia.'
  }, {
    nombre: 'Debate final',
    dur: 3.2,
    vo: '¿Y tú? ¿Te atreves a hablarle a tu crush en el gym? Te leo en los comentarios.'
  }];

  /* ---------------- poses ---------------- */
  // ella: de pie (curl con las mancuernas, k 0 abajo .. 1 arriba)
  function ella(T, k, extra) {
    var p = E3.poseNovia({
      cadera: [XE, 1.0 + 0.004 * Math.sin(T * 1.3), 0],
      pieI: [XE - 0.15, 0.115, 0.02],
      pieD: [XE + 0.15, 0.115, 0.04]
    });
    if (k != null) {
      var e = Easing.easeInOutSine(clamp(k, 0, 1));
      p.manoI = E3.lerp3([XE - 0.27, 0.8, 0.08], [XE - 0.25, 1.28, 0.22], e);
      p.manoD = E3.lerp3([XE + 0.27, 0.8, 0.08], [XE + 0.25, 1.28, 0.22], e);
      p.codoI = [0.2, -0.3, -1];
      p.codoD = [0.2, -0.3, -1];
    } else {
      p.manoI = [XE - 0.3, 0.84, 0.06];
      p.manoD = [XE + 0.3, 0.84, 0.06];
      p.codoI = [0.3, 0.2, -1];
      p.codoD = [0.3, 0.2, -1];
    }
    return Object.assign(p, extra || {});
  }
  // Tor nervioso con una mancuerna en la mano derecha
  function torQuieto(T, x, gesto) {
    return PS.depie(T, {
      x: x,
      gesto: gesto || 0,
      lado: -1
    });
  }

  // donde esta Tor (x) y que hace
  function torEn(T, b) {
    if (T < b.f(2, 0.15)) return {
      p: torQuieto(T, XT),
      x: XT
    };
    // se anima a ir en medio de la serie... y se frena (vuelve)
    if (T < b.f(2, 0.32)) return {
      p: PS.caminar(T, [XT, 0], [0.55, 0.15], b.k(T, [2, 0.15], [2, 0.32])),
      x: 0.55
    };
    if (T < b.f(2, 0.5)) return {
      p: torQuieto(T, 0.55),
      x: 0.55
    };
    if (T < b.f(2, 0.66)) return {
      p: PS.caminar(T, [0.55, 0.15], [XT, 0], b.k(T, [2, 0.5], [2, 0.66])),
      x: XT
    };
    if (T < b.f(3, 0.05)) return {
      p: torQuieto(T, XT),
      x: XT
    };
    // termino la serie: ahora si va
    if (T < b.f(3, 0.3)) return {
      p: PS.caminar(T, [XT, 0], [XCERCA, 0.25], b.k(T, [3, 0.05], [3, 0.3])),
      x: XCERCA
    };
    return {
      p: torQuieto(T, XCERCA, b.k(T, [3, 0.35], [3, 0.5]) * (1 - b.k(T, [4, 0.0], [4, 0.1]))),
      x: XCERCA
    };
  }

  // un globo de dialogo (quien habla: la cola apunta a su cabeza)
  function Globo(props) {
    var T = props.T,
      e = Easing.easeOutBack(clamp((T - props.cuando) / 0.4, 0, 1)),
      s = props.hasta != null ? clamp((T - props.hasta) / 0.3, 0, 1) : 0;
    if (e <= 0 || s >= 1) return null;
    var w = PS.medir(props.text, 40) * 1.04 + 50,
      h = 84,
      x = clamp(props.x - w / 2, 40, 1040 - w),
      y = props.y - h - 60;
    var cx = clamp(props.x, x + 40, x + w - 40);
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
      opacity: 1 - s,
      transform: 'translate(' + cx + ' ' + (y + h) + ') scale(' + e.toFixed(3) + ') translate(' + -cx + ' ' + -(y + h) + ')'
    }, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (cx - 22) + ' ' + (y + h - 4) + ' L ' + (cx + (props.cola || 0)) + ' ' + (y + h + 46) + ' L ' + (cx + 24) + ' ' + (y + h - 4) + ' Z',
      fill: "#ffffff",
      stroke: C.INK,
      strokeWidth: 7,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("rect", {
      x: x,
      y: y,
      width: w,
      height: h,
      rx: 34,
      fill: "#ffffff",
      stroke: C.INK,
      strokeWidth: 7
    }), /*#__PURE__*/React.createElement("rect", {
      x: cx - 20,
      y: y + h - 10,
      width: 40,
      height: 12,
      fill: "#ffffff"
    }), /*#__PURE__*/React.createElement("text", {
      x: x + w / 2,
      y: y + 56,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 40,
      fill: C.INK
    }, props.text)));
  }
  // las senales: tres lineas que se tildan
  function Senales(props) {
    var T = props.T,
      items = [['TE MIRA', props.t[0]], ['TE SONRÍE', props.t[1]], ['SE QUITA UN AUDÍFONO', props.t[2]]];
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: 270,
      w: 840,
      h: 330,
      sombra: "verde"
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: "BUENAS SE\xD1ALES"
    }), items.map(function (it, i) {
      var on = T > it[1],
        y = 100 + i * 74;
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        opacity: on ? 1 : 0.3
      }, /*#__PURE__*/React.createElement("circle", {
        cx: 64,
        cy: y + 34,
        r: 28,
        fill: on ? C.GRN : '#EFEBE4',
        stroke: C.INK,
        strokeWidth: 5
      }), on ? /*#__PURE__*/React.createElement("path", {
        d: 'M 51 ' + (y + 34) + ' l 9 9 l 18 -20',
        stroke: "#ffffff",
        strokeWidth: 8,
        fill: "none",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }) : null, /*#__PURE__*/React.createElement("text", {
        x: 110,
        y: y + 48,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 44,
        fill: C.INK
      }, it[0]));
    }));
  }
  PS.video({
    id: 'crush-gym',
    titulo: 'Cómo hablarle a tu crush en el gym (plano secuencia)',
    escenas: ESCENAS,
    claves: {
      crush: 'amarillo',
      miedo: 'rojo',
      atreverte: 'rojo',
      atreves: 'amarillo',
      excusa: 'amarillo',
      incómodo: 'rojo',
      secas: 'rojo',
      suerte: 'verde',
      señal: 'verde',
      serie: 'amarillo',
      interrumpas: 'rojo',
      entreno: 'amarillo',
      nombre: 'amarillo',
      tranquila: 'verde',
      novia: 'amarillo',
      señales: 'verde'
    },
    camara: [[[0, 0], {
      az: 12,
      el: 3,
      dist: 4.4,
      y: 1.45,
      dx: XT * 0.7,
      dz: 0
    }], [[0, 0.6], {
      az: 6,
      el: 4,
      dist: 6.2,
      y: 1.25,
      dx: 0.15,
      dz: 0
    }], [[1, 0.5], {
      az: -14,
      el: 4,
      dist: 5.0,
      y: 1.3,
      dx: XE * 0.6,
      dz: 0
    }], [[2, 0.4], {
      az: 8,
      el: 5,
      dist: 6.2,
      y: 1.2,
      dx: 0.1,
      dz: 0
    }], [[3, 0.6], {
      az: 20,
      el: 4,
      dist: 5.2,
      y: 1.3,
      dx: (XE + XCERCA) / 2,
      dz: 0.1
    }], [[4, 0.6], {
      az: 34,
      el: 4,
      dist: 4.8,
      y: 1.35,
      dx: (XE + XCERCA) / 2,
      dz: 0.1
    }], [[5, 0.5], {
      az: 14,
      el: 4,
      dist: 5.2,
      y: 1.3,
      dx: (XE + XCERCA) / 2,
      dz: 0.1
    }], [[6, 0.5], {
      az: 4,
      el: 2,
      dist: 4.6,
      y: 1.35,
      dx: (XE + XCERCA) / 2,
      dz: 0.1
    }], [[7, 0.4], {
      az: 22,
      el: 4,
      dist: 4.8,
      y: 1.35,
      dx: (XE + XCERCA) / 2,
      dz: 0.1
    }], [[7, 1], {
      az: 24,
      el: 4,
      dist: 4.6,
      y: 1.35,
      dx: (XE + XCERCA) / 2,
      dz: 0.1
    }]],
    libre: [[[0, 0], [0, 0.4]]],
    golpes: [[2, 0.3], [7, 0.74]],
    zona: function (T, b) {
      if (b.entre(T, [1, 0.0], [2, 0.0])) return [70, 700, 1010, 1330];
      if (b.entre(T, [2, 0.0], [6, 0.0]) || b.entre(T, [7, 0.25], [7, 1.01])) return ZONA_TARJETA;
      return [70, 420, 1010, 1330];
    },
    vista: function (T, b, cam, ex) {
      var abre = ex ? ex.abre : 0;
      // ella: curl con sus audifonos; mira a Tor, sonrie, se quita uno; termina la serie y charla
      var serie = T < b.f(2, 0.7),
        k = serie ? PS.rep(T * 0.55) : null;
      var pe = ella(T, k);
      var audi = T < b.f(1, 0.6) ? true : b.entre(T, [5, 0.25], [5, 0.75]) ? true : 'uno';
      if (b.entre(T, [1, 0.6], [1, 0.8])) {
        pe.manoI = [XE - 0.2, 1.62, 0.02];
        pe.codoI = [1, 0.4, -0.2];
      } // se quita un audifono
      var caraE = {
        boca: 'sonrisa'
      };
      if (b.entre(T, [5, 0.25], [5, 0.75])) caraE = {
        boca: 'recta'
      };
      if (T > b.f(6, 0.0)) {
        // asi la conocio: le toma el brazo
        var ab = b.k(T, [6, 0.0], [6, 0.25], Easing.easeInOutSine);
        pe = PS.mezclar(pe, ella(T, null, {
          manoD: [XCERCA - 0.32, 1.2, 0.12],
          codoD: [0.4, -0.3, -1]
        }), ab);
        caraE = {
          boca: 'sonrisa',
          mejillas: true
        };
      }
      var miraE = b.entre(T, [0, 0.3], [0, 0.8]) || b.entre(T, [1, 0.1], [1, 0.9]) ? 1 : 0.3;
      PS.mirarCamara(pe, Object.assign({}, cam, {
        az: 70
      }), miraE); // mira hacia Tor (a su derecha)
      // Tor
      var t = torEn(T, b),
        pt = t.p,
        caraT = PS.boca(abre, 'sonrisa');
      if (T < b.f(2, 0.0)) {
        caraT = PS.boca(abre, 'o');
        caraT.ojos = 'grandes';
        caraT.mejillas = true;
      }
      if (b.entre(T, [2, 0.3], [2, 0.66])) {
        caraT = PS.boca(abre, 'dientes');
        caraT.cejas = 'triste';
      }
      if (T > b.f(6, 0)) {
        caraT = PS.boca(abre, 'sonrisa');
        caraT.mejillas = true;
      }
      if (T > b.f(7, 0.4)) PS.senalar(pt, cam, b.k(T, [7, 0.55], [7, 0.72]) * (1 - b.k(T, [7, 0.88], [7, 1])), 1);
      PS.mirarCamara(pt, cam, T < b.f(0, 0.5) || T > b.f(7, 0) || b.entre(T, [6, 0.4], [7, 0]) ? 1 : 0.2);
      return {
        figuras: [{
          quien: 'novia',
          pose: pe,
          cara: caraE,
          audifonos: audi,
          pesas: serie ? PS.ejeCurl(k) : null
        }, {
          quien: 'tor',
          pose: pt,
          cara: caraT,
          musc: null
        }],
        objetos: [],
        escenario: 'gym'
      };
    },
    lienzo: function (T, b, pr) {
      var r = [];
      if (T < b.f(2, 0.0) || b.entre(T, [2, 0.3], [2, 0.66])) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
        key: "g",
        T: T,
        c: pr('cabeza', 1),
        v: 1
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [],
        ce = pr('cabeza', 0),
        ct = pr('cabeza', 1);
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
        text: "TU CRUSH DEL *GYM*",
        y: 300,
        s: 1.1,
        cuando: b.f(0, 0.05)
      })));
      // corazones que salen de ella (le gusta) en el gancho y en el final
      var cor = function (key, c, desde, hasta) {
        if (T < desde || T > hasta + 0.5) return null;
        var out = [];
        for (var i = 0; i < 3; i++) {
          var u = ((T - desde) * 0.7 + i / 3) % 1,
            op = Math.min(1, (T - desde) * 3) * (1 - clamp((T - hasta) / 0.5, 0, 1)) * (1 - u);
          out.push(/*#__PURE__*/React.createElement("div", {
            key: key + i,
            style: {
              position: 'absolute',
              left: c[0] - 40 + 70 * Math.sin(i * 2.1 + T * 1.5) * u,
              top: c[1] - 140 - 220 * u,
              opacity: op,
              transform: 'scale(' + (0.6 + 0.5 * u).toFixed(2) + ')'
            }
          }, /*#__PURE__*/React.createElement(P.Corazon, {
            s: 0.55
          })));
        }
        return out;
      };
      r.push(cor('ca', ce, b.f(0, 0.3), b.f(0, 0.95)));
      r.push(cor('cb', [(ce[0] + ct[0]) / 2, Math.min(ce[1], ct[1])], b.f(6, 0.2), b.f(7, 0.3)));
      r.push(/*#__PURE__*/React.createElement(Senales, {
        key: "sen",
        T: T,
        cuando: b.f(1, 0.04),
        hasta: b.f(1, 0.97),
        t: [b.f(1, 0.06), b.f(1, 0.19), b.f(1, 0.36)]
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p1",
        T: T,
        cuando: b.f(2, 0.04),
        hasta: b.f(2, 0.97),
        n: "1",
        titulo: "ESPERA SU SERIE",
        sub: "NUNCA LA INTERRUMPAS"
      }));
      r.push(/*#__PURE__*/React.createElement(A.Mal, {
        key: "x1",
        T: T,
        x: Math.min(880, ct[0] + 60),
        y: ct[1] - 160,
        cuando: b.f(2, 0.32),
        hasta: b.f(2, 0.62),
        s: 0.5
      }));
      r.push(/*#__PURE__*/React.createElement(A.Bien, {
        key: "v1",
        T: T,
        x: Math.max(40, ce[0] - 200),
        y: ce[1] - 130,
        cuando: b.f(2, 0.75),
        hasta: b.f(3, 0.2),
        s: 0.55
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p2",
        T: T,
        cuando: b.f(3, 0.04),
        hasta: b.f(3, 0.97),
        n: "2",
        titulo: "UNA EXCUSA"
      }));
      r.push(/*#__PURE__*/React.createElement(Globo, {
        key: "g1",
        T: T,
        cuando: b.f(3, 0.52),
        hasta: b.f(3, 0.98),
        x: ct[0],
        y: ct[1] - 40,
        text: "\xBFCU\xC1NTAS SERIES TE FALTAN?"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p3",
        T: T,
        cuando: b.f(4, 0.04),
        hasta: b.f(4, 0.97),
        n: "3",
        titulo: "DILE TU NOMBRE",
        sub: "Y PREG\xDANTALE EL SUYO"
      }));
      r.push(/*#__PURE__*/React.createElement(Globo, {
        key: "g2",
        T: T,
        cuando: b.f(4, 0.5),
        hasta: b.f(4, 0.97),
        x: ct[0] + 40,
        y: ct[1] - 40,
        text: "SOY TOR, \xBFY T\xDA?"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p4",
        T: T,
        cuando: b.f(5, 0.04),
        hasta: b.f(5, 0.97),
        n: "!",
        titulo: "SI RESPONDE A SECAS",
        sub: "D\xC9JALA TRANQUILA",
        color: "rojo",
        sombra: "rojo"
      }));
      if (T > b.f(6, 0.6) && T < b.f(7, 0.2)) r.push(/*#__PURE__*/React.createElement(E3.Rot, {
        key: "nov",
        T: T,
        text: "AS\xCD CONOC\xCD A MI *NOVIA*",
        y: 300,
        s: 1.05,
        cuando: b.f(6, 0.62)
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(7, 0.28),
        pregunta: "\xBFTE ATREVES?",
        a: {
          text: 'ME DA PENA',
          color: 'amarillo'
        },
        b: {
          text: '¡SÍ!',
          color: 'verde'
        }
      }));
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, r);
    },
    sobre: function (T, b, pr) {
      if (!b.entre(T, [7, 0.6], [8, 0])) return null;
      var c = pr('manoD', 1);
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
        cuando: b.f(7, 0.72),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿TE ATREVES?',
      vo: ''
    },
    cierreVo: '¿Quieres ver más videos similares? Sígueme para más contenido.'
  });
})(window);
