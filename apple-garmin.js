/* GENERADO por compilar.js desde apple-garmin.jsx — no editar a mano. */
/* ============================================================
   APPLE WATCH VERSUS GARMIN: ¿CUÁL DE LOS DOS ES MEJOR? — plano secuencia (PT.concepto), en el gimnasio
   Pedido del autor (diciembre de 2026), junto con garmin.jsx: un minuto como maximo, lo crucial. Tor lleva
   un reloj en cada muneca (relojes: { I: 'cuadrado', D: 'redondo' }) y el duelo va por rondas con un
   marcador arriba a la derecha (como el TOR : PASSA de tor-passa.jsx): bateria (Garmin), lo inteligente
   (Apple), el pulso (empate, un punto para cada uno) -> 2 a 2, y el desempate es el que mira.
   Los relojes 2D son de RJ (relojes.jsx): dibujos genericos, sin logos.

   Lo que dice y de donde sale (verificado en diciembre de 2026; las notas de Gemini del autor hablaban del
   Series 10 y del Ultra 2, y decian que el Apple Watch no mide la recuperacion sin apps aparte: desde
   septiembre de 2026 el Series 12 y el Ultra 4 traen un puntaje de preparacion, por eso esa ronda no va):
   - Bateria: Apple Watch Series 12 hasta 24 h (38 h en bajo consumo) y Ultra 4 hasta 50 h (paginas de
     especificaciones de Apple, septiembre de 2026): "uno o dos dias". Garmin: de unos 10 dias (Forerunner
     170, Venu 4) a varias semanas (Fenix, Enduro, Instinct con carga solar): "de una a varias semanas".
   - Lo inteligente: llamadas, mensajes completos y la tienda de apps del Apple Watch (y solo funciona con
     iPhone); Garmin funciona con iPhone y con Android.
   - Pulso y calorias: Fuller D y col. Reliability and Validity of Commercially Available Wearable Devices
     for Measuring Steps, Energy Expenditure, and Heart Rate: Systematic Review. JMIR Mhealth Uhealth.
     2020;8(9):e18694 (158 publicaciones, 9 marcas: "Heart rate measurement was more variable, with Apple
     Watch and Garmin being the most accurate"; "For energy expenditure, no brand was accurate").
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var E3 = global.E3,
    PS = global.PS,
    P = global.P,
    M = global.M,
    RJ = global.RJ;
  var Easing = global.Easing,
    clamp = global.clamp;
  var A = global.REELS.ayudas;
  var C = P.C,
    FUENTE = RJ.FUENTE,
    NUM = RJ.NUM;
  var ID = 'apple-garmin';
  function pal(b, j, texto, x, cual) {
    var t = PS.palabra(ID, j, texto, cual);
    return t == null ? b.f(j, x) : t;
  }
  function rampa(T, t0, d) {
    return clamp((T - t0) / (d || 0.45), 0, 1);
  }
  function sube(u, a, d) {
    return clamp((u - a) / (d || 0.12), 0, 1);
  }
  var ZONA = {
    tipo: 'propia',
    C: function () {
      return null;
    }
  };

  // Tor mira el reloj de una muneca ('I': el cuadrado, 'D': el redondo)
  function mirarReloj(r, k, L) {
    if (k <= 0) return;
    var e = Easing.easeInOutSine(clamp(k, 0, 1)),
      p = r.pose,
      s = L === 'D' ? 1 : -1;
    p['mano' + L] = E3.lerp3(p['mano' + L], [s * 0.05, 1.3, 0.38], e);
    p['codo' + L] = E3.lerp3(p['codo' + L] || [0.35, 0.2, -1], [0.8, -0.45, 0.1], e);
    p.cabeza = E3.lerp3(p.cabeza, [-30, s * 8, -s * 3], e);
    r.mira = (r.mira == null ? 0.9 : r.mira) * (1 - e);
  }
  // levanta una muneca (o las dos) para mostrarle el reloj al que mira
  function mostrar(r, k, L) {
    if (k <= 0) return;
    var e = Easing.easeInOutSine(clamp(k, 0, 1)),
      p = r.pose;
    (L ? [L] : ['I', 'D']).forEach(function (q) {
      var s = q === 'D' ? 1 : -1;
      p['mano' + q] = E3.lerp3(p['mano' + q], [s * 0.3, 1.45, 0.34], e);
      p['codo' + q] = E3.lerp3(p['codo' + q] || [0.35, 0.2, -1], [0.75, -0.55, 0.0], e);
    });
    // con la muneca arriba, la cara de cada reloj mira al frente (al que mira)
    if (e > 0.5) r.fig = Object.assign(r.fig || {}, {
      relojes: {
        I: 'cuadrado',
        D: 'redondo',
        cara: [0.25, 0.45, 1]
      }
    });
  }

  // la tarjeta de una ronda: "RONDA n" y el tema
  function Ronda(props) {
    var we = PS.medir(props.etiqueta, 30) + String(props.etiqueta).length * 2 + 36;
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: props.T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: 262,
      w: 920,
      h: props.h || 400,
      sombra: props.sombra
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: props.etiqueta
    }), /*#__PURE__*/React.createElement("text", {
      x: 30 + we + 18,
      y: 70,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 50,
      fill: C.INK
    }, props.titulo), props.children);
  }
  // una barra que se llena (x, y, ancho, v 0..1, k 0..1 la entrada)
  function Barra(props) {
    var bw = props.w * clamp(props.v, 0, 1) * Easing.easeOutCubic(clamp(props.k, 0, 1));
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: props.x,
      y: props.y,
      width: props.w,
      height: 52,
      rx: 26,
      fill: "#ffffff",
      stroke: C.INK,
      strokeWidth: 5
    }), bw > 4 ? /*#__PURE__*/React.createElement("rect", {
      x: props.x,
      y: props.y,
      width: Math.max(52, bw),
      height: 52,
      rx: 26,
      fill: props.color,
      stroke: C.INK,
      strokeWidth: 5
    }) : null);
  }

  // los puntos del marcador: [cuando, de quien]
  function puntos(b) {
    return [[pal(b, 1, 'semanas', 0.92) + 0.35, 'garmin'], [pal(b, 2, 'apps', 0.92) + 0.35, 'apple'], [pal(b, 3, 'precisos', 0.9) + 0.3, 'apple'], [pal(b, 3, 'precisos', 0.9) + 0.3, 'garmin']];
  }
  function Marcador(props) {
    var T = props.T,
      b = props.b;
    var e = M.pop(T, b.f(1, 0.02), 0.45),
      sl = A.sale(T, b.f(7, 0.05));
    var op = e.opacity * sl.opacity;
    if (op < 0.01) return null;
    var cuenta = {
        apple: 0,
        garmin: 0
      },
      golpe = {
        apple: 0,
        garmin: 0
      };
    puntos(b).forEach(function (q) {
      A.sonido('pop', q[0]);
      if (T >= q[0]) {
        cuenta[q[1]]++;
        golpe[q[1]] = Math.max(golpe[q[1]], 1 - clamp((T - q[0]) / 0.45, 0, 1));
      }
    });
    // "dos a dos": el marcador late
    var tDos = pal(b, 4, 'Dos', 0.04),
      lat = 1 + 0.16 * Math.sin(Math.PI * rampa(T, tDos, 0.5));
    var dy = M.life(T, 3.2, 4, 0.3);
    var dig = function (n, x, g, col) {
      var sc = 1 + 0.45 * Math.sin(Math.PI * g) * (g > 0 ? 1 : 0);
      return /*#__PURE__*/React.createElement("g", {
        transform: 'translate(' + x + ' 52) scale(' + sc.toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement("text", {
        x: 0,
        y: 20,
        textAnchor: "middle",
        fontFamily: NUM,
        fontSize: 56,
        fill: g > 0.05 ? col : '#ffffff'
      }, n));
    };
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
      opacity: op,
      transform: 'translate(' + (786 + (1 - e.scale) * 60) + ' ' + (178 + dy) + ') scale(' + (e.scale * lat).toFixed(3) + ') translate(-254 -50)'
    }, /*#__PURE__*/React.createElement("rect", {
      x: 8,
      y: 8,
      width: 508,
      height: 100,
      rx: 50,
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 5
    }), /*#__PURE__*/React.createElement("rect", {
      x: 0,
      y: 0,
      width: 508,
      height: 100,
      rx: 50,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("text", {
      x: 34,
      y: 64,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 40,
      fill: C.YEL,
      letterSpacing: 2
    }, "APPLE"), dig(cuenta.apple, 200, golpe.apple, C.YEL), /*#__PURE__*/React.createElement("text", {
      x: 254,
      y: 66,
      textAnchor: "middle",
      fontFamily: NUM,
      fontSize: 44,
      fill: C.GRY
    }, ":"), dig(cuenta.garmin, 308, golpe.garmin, C.GRN), /*#__PURE__*/React.createElement("text", {
      x: 476,
      y: 64,
      textAnchor: "end",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 40,
      fill: C.GRN,
      letterSpacing: 2
    }, "GARMIN")));
  }
  var LINEAS = [{
    vo: 'Apple Watch versus Garmin: ¿cuál de los dos es mejor?',
    gesto: 'explica',
    cara: 'duda',
    nombre: 'Gancho',
    vista: function (T, u, r) {
      mostrar(r, sube(u, 0.04, 0.14) * (1 - sube(u, 0.82, 0.14)));
    },
    encima: function (T, u, pr, b) {
      var tA = pal(b, 0, 'Apple', 0.05),
        tG = pal(b, 0, 'Garmin', 0.32),
        hv = b.f(0, 0.97);
      A.sonido('pop', tA);
      A.sonido('pop', tG);
      return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(RJ.Suelto, {
        T: T,
        cuando: tA,
        hasta: hv,
        x: 190,
        y: 600,
        s: 0.62,
        tipo: "cuadrado",
        correa: 0.5,
        giro: -8
      }, /*#__PURE__*/React.createElement(RJ.Icono, {
        tipo: "apps",
        s: 1.5
      })), /*#__PURE__*/React.createElement(RJ.Suelto, {
        T: T,
        cuando: tG,
        hasta: hv,
        x: 890,
        y: 600,
        s: 0.62,
        correa: 0.5,
        giro: 8,
        fase: 1.3
      }, /*#__PURE__*/React.createElement("text", {
        x: 0,
        y: 22,
        textAnchor: "middle",
        fontFamily: NUM,
        fontSize: 62,
        fill: C.YEL
      }, "5:12")));
    }
  }, {
    vo: 'Ronda uno, la batería: el Apple Watch dura uno o dos días; un Garmin, de una a varias semanas.',
    nombre: 'Batería',
    gesto: 'explica',
    tarjeta: ZONA,
    vista: function (T, u, r, c) {
      var tA = c.b.en(pal(c.b, 1, 'Apple', 0.35), 1),
        tG = c.b.en(pal(c.b, 1, 'Garmin', 0.7), 1);
      mirarReloj(r, sube(u, tA - 0.04, 0.1) * (1 - sube(u, tG - 0.12, 0.1)), 'I');
      mirarReloj(r, sube(u, tG - 0.04, 0.1) * (1 - sube(u, 0.94, 0.06)), 'D');
      if (u > tA && u < tG - 0.06) r.cara = {
        cejas: 'triste',
        boca: 'triste'
      };
      if (u > tG + 0.05) r.cara = {
        boca: 'sonrisa',
        cejas: 'alzadas'
      };
    },
    encima: function (T, u, pr, b) {
      var tA = pal(b, 1, 'Apple', 0.35),
        tG = pal(b, 1, 'Garmin', 0.7);
      var kA = rampa(T, tA - 0.1, 0.4),
        kG = rampa(T, tG - 0.1, 0.4);
      return /*#__PURE__*/React.createElement(Ronda, {
        T: T,
        cuando: b.f(1, 0.04),
        hasta: b.f(1, 0.985),
        etiqueta: "RONDA 1",
        titulo: "LA BATER\xCDA",
        h: 410
      }, /*#__PURE__*/React.createElement("g", {
        opacity: clamp(kA * 2, 0, 1)
      }, /*#__PURE__*/React.createElement("g", {
        transform: "translate(92 188)"
      }, /*#__PURE__*/React.createElement(RJ.Cuadrado, {
        s: 0.27,
        correa: 0
      }, /*#__PURE__*/React.createElement(RJ.Icono, {
        tipo: "bateria",
        s: 1.4,
        p: 0.15
      }))), /*#__PURE__*/React.createElement("text", {
        x: 176,
        y: 172,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 42,
        fill: C.INK
      }, "APPLE WATCH"), /*#__PURE__*/React.createElement(Barra, {
        x: 176,
        y: 190,
        w: 430,
        v: 0.1,
        k: kA,
        color: C.RED
      }), /*#__PURE__*/React.createElement("text", {
        x: 890,
        y: 232,
        textAnchor: "end",
        fontFamily: NUM,
        fontSize: 44,
        fill: C.RED,
        opacity: kA
      }, "1-2 D\xCDAS")), /*#__PURE__*/React.createElement("g", {
        opacity: clamp(kG * 2, 0, 1)
      }, /*#__PURE__*/React.createElement("g", {
        transform: "translate(92 328)"
      }, /*#__PURE__*/React.createElement(RJ.Redondo, {
        s: 0.29,
        correa: 0
      }, /*#__PURE__*/React.createElement(RJ.Icono, {
        tipo: "bateria",
        s: 1.3,
        p: 0.95
      }))), /*#__PURE__*/React.createElement("text", {
        x: 176,
        y: 312,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 42,
        fill: C.INK
      }, "GARMIN"), /*#__PURE__*/React.createElement(Barra, {
        x: 176,
        y: 330,
        w: 430,
        v: 0.97,
        k: kG,
        color: C.GRN
      }), /*#__PURE__*/React.createElement("text", {
        x: 890,
        y: 372,
        textAnchor: "end",
        fontFamily: NUM,
        fontSize: 44,
        fill: C.GRN,
        opacity: kG
      }, "SEMANAS")));
    }
  }, {
    vo: 'Ronda dos, lo inteligente: con el Apple Watch contestas llamadas, mensajes y usas miles de apps.',
    nombre: 'Lo inteligente',
    gesto: 'explica',
    tarjeta: ZONA,
    vista: function (T, u, r, c) {
      // contesta la llamada por el reloj: la muneca a la boca
      var tL = c.b.en(pal(c.b, 2, 'llamadas', 0.55), 2),
        k = Easing.easeInOutSine(sube(u, tL - 0.06, 0.1) * (1 - sube(u, tL + 0.2, 0.1)));
      if (k > 0) {
        var p = r.pose;
        p.manoI = E3.lerp3(p.manoI, [-0.1, 1.6, 0.3], k);
        p.codoI = E3.lerp3(p.codoI || [0.35, 0.2, -1], [0.7, -0.6, 0], k);
        r.mira = 0.9 * (1 - k);
        r.cara = {
          boca: 'o',
          cejas: 'alzadas'
        };
      }
      mirarReloj(r, sube(u, tL + 0.3, 0.1) * (1 - sube(u, 0.92, 0.06)), 'I');
    },
    encima: function (T, u, pr, b) {
      var tL = pal(b, 2, 'llamadas', 0.55),
        tM = pal(b, 2, 'mensajes', 0.7),
        tP = pal(b, 2, 'apps', 0.9);
      var ic = T < tM - 0.1 ? 'telefono' : T < tP - 0.1 ? 'mensaje' : 'apps';
      var kW = rampa(T, b.f(2, 0.12), 0.4);
      return /*#__PURE__*/React.createElement(Ronda, {
        T: T,
        cuando: b.f(2, 0.04),
        hasta: b.f(2, 0.985),
        etiqueta: "RONDA 2",
        titulo: "LO INTELIGENTE",
        h: 430
      }, /*#__PURE__*/React.createElement("g", {
        opacity: kW,
        transform: "translate(210 262)"
      }, /*#__PURE__*/React.createElement(RJ.Cuadrado, {
        s: 0.6,
        correa: 0.15
      }, /*#__PURE__*/React.createElement(RJ.Icono, {
        tipo: ic,
        s: 1.5
      }))), /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 650,
        y: 160,
        icono: "telefono",
        texto: "LLAMADAS",
        color: "blanco",
        w: 400,
        k: rampa(T, tL - 0.12, 0.4)
      }), /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 650,
        y: 262,
        icono: "mensaje",
        texto: "MENSAJES",
        color: "blanco",
        w: 400,
        k: rampa(T, tM - 0.12, 0.4)
      }), /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 650,
        y: 364,
        icono: "apps",
        texto: "MILES DE APPS",
        color: "amarillo",
        w: 400,
        k: rampa(T, tP - 0.12, 0.4)
      }));
    }
  }, {
    vo: 'Ronda tres, el pulso: en una revisión de 158 estudios, los dos fueron los más precisos.',
    nombre: 'El pulso',
    marca: 'visto',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Fuller y col., 2020',
      detalle: '158 estudios · pulso: Apple y Garmin, los más precisos',
      etiqueta: 'RONDA 3 · EL PULSO',
      sombra: 'verde'
    },
    vista: function (T, u, r) {
      mostrar(r, sube(u, 0.66, 0.12) * (1 - sube(u, 0.94, 0.06)));
      r.mira = 0.9;
    },
    lienzo: function (T, u, pr, b) {
      var k = Easing.easeOutBack(rampa(T, pal(b, 3, 'pulso', 0.2), 0.45)),
        lat = 1 + 0.16 * Math.pow(Math.max(0, Math.sin(T * 7.5)), 8);
      var c = pr('m:pecho');
      return k > 0.01 && c ? /*#__PURE__*/React.createElement("g", {
        transform: 'translate(' + c[0].toFixed(1) + ' ' + (c[1] - 10).toFixed(1) + ') scale(' + (k * lat).toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(RJ.Icono, {
        tipo: "corazon",
        s: 0.85
      })) : null;
    }
  }, {
    vo: 'Dos a dos. El desempate eres tú: si entrenas en serio, odias cargarlo o usas Android, Garmin.',
    nombre: 'Desempate',
    gesto: 'explica',
    tarjeta: ZONA,
    vista: function (T, u, r, c) {
      var tT = c.b.en(pal(c.b, 4, 'tú', 0.3), 4),
        tG = c.b.en(pal(c.b, 4, 'Garmin', 0.95), 4);
      var k = sube(u, tT - 0.06, 0.08) * (1 - sube(u, tT + 0.16, 0.1));
      if (k > 0) {
        PS.senalar(r.pose, c.cam, k, -1);
        r.mira = 1;
      }
      mostrar(r, sube(u, tG - 0.06, 0.06), 'D');
    },
    encima: function (T, u, pr, b) {
      var ts = [pal(b, 4, 'entrenas', 0.45), pal(b, 4, 'cargarlo', 0.65), pal(b, 4, 'Android', 0.82)],
        tG = pal(b, 4, 'Garmin', 0.95);
      var kG = rampa(T, tG - 0.15, 0.4);
      return /*#__PURE__*/React.createElement(Ronda, {
        T: T,
        cuando: b.f(4, 0.04),
        hasta: b.f(4, 0.985),
        etiqueta: "DESEMPATE",
        titulo: "T\xDA ELIGES",
        h: 430
      }, /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 300,
        y: 160,
        icono: "pesa",
        texto: "ENTRENAS EN SERIO",
        color: "blanco",
        w: 500,
        px: 38,
        k: rampa(T, ts[0] - 0.12, 0.4)
      }), /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 300,
        y: 262,
        icono: "bateria",
        texto: "ODIAS CARGARLO",
        color: "blanco",
        w: 500,
        px: 38,
        k: rampa(T, ts[1] - 0.12, 0.4)
      }), /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 300,
        y: 364,
        icono: "telefono",
        texto: "USAS ANDROID",
        color: "blanco",
        w: 500,
        px: 38,
        k: rampa(T, ts[2] - 0.12, 0.4)
      }), /*#__PURE__*/React.createElement("g", {
        opacity: clamp(kG * 2, 0, 1),
        transform: 'translate(745 238) scale(' + (0.6 + 0.4 * Easing.easeOutBack(kG)).toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(RJ.Redondo, {
        s: 0.5,
        correa: 0.2
      }, /*#__PURE__*/React.createElement("text", {
        x: 0,
        y: 22,
        textAnchor: "middle",
        fontFamily: NUM,
        fontSize: 62,
        fill: C.YEL
      }, "5:12"))), /*#__PURE__*/React.createElement("text", {
        x: 745,
        y: 400,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 46,
        fill: C.GRN,
        opacity: kG
      }, "GARMIN"));
    }
  }, {
    vo: 'Si tienes iPhone y quieres un asistente en la muñeca, Apple Watch.',
    nombre: 'Apple Watch',
    gesto: 'explica',
    tarjeta: ZONA,
    vista: function (T, u, r, c) {
      mostrar(r, sube(u, c.b.en(pal(c.b, 5, 'Apple', 0.85), 5) - 0.08, 0.08), 'I');
    },
    encima: function (T, u, pr, b) {
      var tI = pal(b, 5, 'iPhone', 0.25),
        tS = pal(b, 5, 'asistente', 0.6),
        tA = pal(b, 5, 'Apple', 0.85);
      var kA = rampa(T, tA - 0.15, 0.4);
      return /*#__PURE__*/React.createElement(Ronda, {
        T: T,
        cuando: b.f(5, 0.04),
        hasta: b.f(5, 0.985),
        etiqueta: "DESEMPATE",
        titulo: "T\xDA ELIGES",
        h: 400
      }, /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 300,
        y: 178,
        icono: "telefono",
        texto: "TIENES IPHONE",
        color: "blanco",
        w: 500,
        px: 38,
        k: rampa(T, tI - 0.12, 0.4)
      }), /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 300,
        y: 290,
        icono: "mensaje",
        texto: "QUIERES UN ASISTENTE",
        color: "blanco",
        w: 500,
        px: 34,
        k: rampa(T, tS - 0.12, 0.4)
      }), /*#__PURE__*/React.createElement("g", {
        opacity: clamp(kA * 2, 0, 1),
        transform: 'translate(745 218) scale(' + (0.6 + 0.4 * Easing.easeOutBack(kA)).toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(RJ.Cuadrado, {
        s: 0.46,
        correa: 0.2
      }, /*#__PURE__*/React.createElement(RJ.Icono, {
        tipo: "apps",
        s: 1.4
      }))), /*#__PURE__*/React.createElement("text", {
        x: 745,
        y: 372,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 46,
        fill: C.INK,
        opacity: kA
      }, "APPLE WATCH"));
    }
  }, {
    vo: 'Eso sí: en esa revisión, ninguna marca midió bien las calorías.',
    nombre: 'Calorías',
    marca: 'x',
    cara: 'sorpresa',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Fuller y col., 2020',
      detalle: '158 estudios · calorías: ninguna marca acertó',
      etiqueta: 'REVISIÓN',
      sombra: 'rojo'
    },
    vista: function (T, u, r) {
      mostrar(r, sube(u, 0.5, 0.12) * (1 - sube(u, 0.94, 0.06)));
    }
  }, {
    vo: '¿Team Apple o team Garmin? Te leo en los comentarios.',
    nombre: 'Debate',
    tarjeta: {
      tipo: 'encuesta',
      pregunta: '¿CUÁL ES TU TEAM?',
      a: {
        text: 'APPLE',
        color: 'amarillo'
      },
      b: {
        text: 'GARMIN',
        color: 'verde'
      }
    }
  }];
  global.PT.concepto({
    id: ID,
    titulo: 'Apple Watch vs Garmin',
    escenario: 'gym',
    rotulo: '¿APPLE WATCH O *GARMIN*?',
    figura: {
      relojes: {
        I: 'cuadrado',
        D: 'redondo'
      }
    },
    claves: {
      Apple: 'amarillo',
      Watch: 'amarillo',
      Garmin: 'verde',
      batería: 'amarillo',
      días: 'rojo',
      semanas: 'verde',
      inteligente: 'amarillo',
      apps: 'amarillo',
      pulso: 'amarillo',
      precisos: 'verde',
      desempate: 'amarillo',
      tú: 'amarillo',
      Android: 'verde',
      iPhone: 'amarillo',
      calorías: 'rojo',
      ninguna: 'rojo',
      comentarios: 'amarillo'
    },
    lineas: LINEAS,
    encima: function (T, b) {
      return /*#__PURE__*/React.createElement(Marcador, {
        T: T,
        b: b
      });
    },
    accion: {
      dur: 3.6,
      pregunta: '¿A QUIÉN SE LO MANDAS?',
      vo: 'Mándaselo a quien no se decide.'
    },
    cierreVo: 'Sígueme para más contenido.'
  });
})(window);
