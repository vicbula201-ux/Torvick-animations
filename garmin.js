/* GENERADO por compilar.js desde garmin.jsx — no editar a mano. */
/* ============================================================
   ¿QUIERES COMPRARTE UN GARMIN? MIRA PRIMERO ESTE VIDEO — plano secuencia (PT.concepto), en el parque
   Pedido del autor (diciembre de 2026): dos videos de relojes (este y apple-garmin.jsx), un minuto como
   maximo, lo crucial y lo interesante (no la ficha tecnica entera). Tor lleva un reloj redondo de
   entrenamiento en la muneca izquierda (relojes: { I: 'redondo' }) y los relojes 2D son de RJ
   (relojes.jsx): dibujos genericos, sin logos (la marca se nombra, no se copia su arte).

   Lo que dice y de donde sale (verificado en diciembre de 2026; las notas de Gemini que mando el
   autor estaban desactualizadas: hablaban del Apple Watch Series 10 y de modelos de Garmin de 2023):
   - Es una computadora de entrenamiento (carga, recuperacion, sueno, VFC) con funciones inteligentes
     basicas: la descripcion de Garmin Connect y de sus familias de relojes.
   - La energia del 1 al 100 (Body Battery): combina el sueno, el estres (por la variabilidad de la
     frecuencia cardiaca) y la actividad; esta en casi todos los relojes actuales de Garmin.
   - Las familias: Forerunner (correr), Venu y Vivoactive (gimnasio, salud, dia a dia), Fenix e Instinct
     (montana, aventura, uso rudo). Se nombran las familias y no los modelos (cambian cada ano: en
     2026 salieron el Fenix 9 y los Forerunner 70 y 170).
   - Pantalla: AMOLED (colores vivos, gasta mas bateria) contra MIP (transflectiva: se ve mejor cuanto
     mas sol le da y dura mucho mas).
   - Calorias: Fuller D y col. Reliability and Validity of Commercially Available Wearable Devices for
     Measuring Steps, Energy Expenditure, and Heart Rate: Systematic Review. JMIR Mhealth Uhealth.
     2020;8(9):e18694 (158 publicaciones, 9 marcas: "For energy expenditure, no brand was accurate").
   - Banda de pecho en pesas: Boudreaux BD y col. Validity of Wearable Activity Monitors during Cycling
     and Resistance Exercise. Med Sci Sports Exerc. 2018;50(3):624-633 (en las pesas, la banda de pecho
     Polar H7 fue valida, MAPE 6,31 %; ningun reloj de muneca lo fue) y Gillinov S y col. Variable
     Accuracy of Wearable Heart Rate Monitors during Aerobic Exercise. Med Sci Sports Exerc.
     2017;49(8):1697-1703 (la banda de pecho, rc = 0,996, la mas precisa; con los brazos en movimiento
     ningun reloj fue preciso).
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
  var ID = 'garmin';

  // el momento en que se dice una palabra de la linea j (o una fraccion de la linea si todavia no hay voz)
  function pal(b, j, texto, x, cual) {
    var t = PS.palabra(ID, j, texto, cual);
    return t == null ? b.f(j, x) : t;
  }
  function rampa(T, t0, d) {
    return clamp((T - t0) / (d || 0.45), 0, 1);
  }
  // una tarjeta que no dibuja nada: solo le avisa a la plantilla que arriba hay una tarjeta (Tor se corre abajo)
  var ZONA = {
    tipo: 'propia',
    C: function () {
      return null;
    }
  };

  // Tor levanta la muneca izquierda y mira el reloj (k 0..1)
  function mirarReloj(r, k) {
    if (k <= 0) return;
    var e = Easing.easeInOutSine(clamp(k, 0, 1)),
      p = r.pose;
    p.manoI = E3.lerp3(p.manoI, [-0.05, 1.3, 0.38], e);
    p.codoI = E3.lerp3(p.codoI || [0.35, 0.2, -1], [0.8, -0.45, 0.1], e);
    p.cabeza = E3.lerp3(p.cabeza, [-30, -8, 3], e);
    r.mira = (r.mira == null ? 0.9 : r.mira) * (1 - e);
  }

  // la pantalla del reloj de entrenamiento: el pulso, el ritmo y la carga
  function PantallaDatos() {
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("g", {
      transform: "translate(-46 -58)"
    }, /*#__PURE__*/React.createElement(RJ.Icono, {
      tipo: "corazon",
      s: 0.42
    })), /*#__PURE__*/React.createElement("text", {
      x: -14,
      y: -42,
      fontFamily: NUM,
      fontSize: 44,
      fill: "#ffffff"
    }, "142"), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 28,
      textAnchor: "middle",
      fontFamily: NUM,
      fontSize: 62,
      fill: C.YEL
    }, "5:12"), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 62,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 28,
      fill: C.GRY,
      letterSpacing: 2
    }, "/KM"), /*#__PURE__*/React.createElement("rect", {
      x: -50,
      y: 78,
      width: 100,
      height: 14,
      rx: 7,
      fill: C.GRY
    }), /*#__PURE__*/React.createElement("rect", {
      x: -50,
      y: 78,
      width: 66,
      height: 14,
      rx: 7,
      fill: C.GRN
    }));
  }
  // el medidor de energia: un arco de 270 grados con el numero en el medio
  function PantallaEnergia(props) {
    var v = props.v,
      c = v >= 60 ? C.GRN : v >= 30 ? C.YEL : C.RED;
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: RJ.arco(96, -135, 135),
      fill: "none",
      stroke: "#5a534b",
      strokeWidth: 20,
      strokeLinecap: "round"
    }), v > 1 ? /*#__PURE__*/React.createElement("path", {
      d: RJ.arco(96, -135, -135 + 270 * v / 100),
      fill: "none",
      stroke: c,
      strokeWidth: 20,
      strokeLinecap: "round"
    }) : null, /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 34,
      textAnchor: "middle",
      fontFamily: NUM,
      fontSize: 92,
      fill: "#ffffff"
    }, Math.round(v)), /*#__PURE__*/React.createElement("g", {
      transform: "translate(0 84)"
    }, /*#__PURE__*/React.createElement(RJ.Icono, {
      tipo: "bateria",
      s: 0.34,
      p: v / 100
    })));
  }
  function Hora(props) {
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 26,
      textAnchor: "middle",
      fontFamily: NUM,
      fontSize: 76,
      fill: props.color
    }, "10:08"), props.arco ? /*#__PURE__*/React.createElement("path", {
      d: RJ.arco(108, -60, 60),
      fill: "none",
      stroke: props.arco,
      strokeWidth: 12,
      strokeLinecap: "round"
    }) : null);
  }
  var LINEAS = [{
    vo: '¿Quieres comprarte un Garmin? Mira primero este video.',
    gesto: 'explica',
    cara: 'duda',
    nombre: 'Gancho',
    vista: function (T, u, r) {
      mirarReloj(r, clamp((u - 0.02) / 0.16, 0, 1) * (1 - clamp((u - 0.42) / 0.14, 0, 1)));
    },
    encima: function (T, u, pr, b) {
      var t0 = pal(b, 0, 'mira', 0.5),
        vib = M.vibra(T, 30, 5) * (1 - rampa(T, t0 + 0.2, 0.5));
      A.sonido('pop', t0);
      return /*#__PURE__*/React.createElement(RJ.Suelto, {
        T: T,
        cuando: t0,
        hasta: b.f(0, 0.97),
        x: 790 + vib,
        y: 720,
        s: 0.78,
        correa: 0.55,
        giro: 8
      }, /*#__PURE__*/React.createElement("text", {
        x: 0,
        y: 30,
        textAnchor: "middle",
        fontFamily: NUM,
        fontSize: 54,
        fill: C.RED
      }, "\xA1ALTO!"));
    }
  }, {
    vo: 'Un Garmin no es un reloj inteligente con funciones de deporte: es una computadora de entrenamiento.',
    nombre: 'Computadora',
    tarjeta: ZONA,
    vista: function (T, u, r) {
      mirarReloj(r, clamp((u - 0.7) / 0.12, 0, 1));
    },
    encima: function (T, u, pr, b) {
      var tX = pal(b, 1, 'inteligente', 0.3),
        tV = pal(b, 1, 'computadora', 0.75);
      var kI = rampa(T, b.f(1, 0.08)),
        kG = rampa(T, tV - 0.3);
      return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PS.Tarjeta, {
        T: T,
        cuando: b.f(1, 0.06),
        hasta: b.f(1, 0.985),
        y: 262,
        w: 920,
        h: 430
      }, /*#__PURE__*/React.createElement("g", {
        opacity: kI,
        transform: "translate(230 178)"
      }, /*#__PURE__*/React.createElement(RJ.Cuadrado, {
        s: 0.6,
        correa: 0.15
      }, /*#__PURE__*/React.createElement(RJ.Icono, {
        tipo: "apps",
        s: 1.3
      }))), /*#__PURE__*/React.createElement("text", {
        x: 230,
        y: 378,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 38,
        fill: C.INK,
        opacity: kI
      }, "RELOJ INTELIGENTE"), /*#__PURE__*/React.createElement("g", {
        opacity: kG,
        transform: 'translate(690 178) scale(' + (0.8 + 0.2 * Easing.easeOutBack(kG)).toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(RJ.Redondo, {
        s: 0.6,
        correa: 0.15
      }, /*#__PURE__*/React.createElement(PantallaDatos, null))), /*#__PURE__*/React.createElement("text", {
        x: 690,
        y: 368,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 38,
        fill: C.INK,
        opacity: kG
      }, "COMPUTADORA DE"), /*#__PURE__*/React.createElement("text", {
        x: 690,
        y: 408,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 38,
        fill: C.GRN,
        opacity: kG
      }, "ENTRENAMIENTO")), /*#__PURE__*/React.createElement(A.Mal, {
        T: T,
        cuando: tX + 0.1,
        hasta: b.f(1, 0.97),
        x: 290,
        y: 440,
        s: 0.5
      }), /*#__PURE__*/React.createElement(A.Bien, {
        T: T,
        cuando: tV + 0.35,
        hasta: b.f(1, 0.97),
        x: 890,
        y: 360,
        s: 0.5,
        borde: true
      }));
    }
  }, {
    vo: 'Te dice cuánta energía te queda, del uno al cien, según tu sueño, tu estrés y lo que entrenas.',
    nombre: 'Energía',
    tarjeta: ZONA,
    vista: function (T, u, r) {
      mirarReloj(r, clamp((u - 0.04) / 0.12, 0, 1) * (1 - clamp((u - 0.3) / 0.12, 0, 1)));
    },
    encima: function (T, u, pr, b) {
      var tS = pal(b, 2, 'sueño', 0.62),
        tE = pal(b, 2, 'estrés', 0.76),
        tN = pal(b, 2, 'entrenas', 0.9);
      var v = 22 + 74 * Easing.easeInOutCubic(rampa(T, tS, 0.8)) - 22 * Easing.easeOutCubic(rampa(T, tE, 0.5)) - 26 * Easing.easeOutCubic(rampa(T, tN, 0.5));
      var chip = function (t) {
        return clamp((T - t) / 0.4, 0, 1);
      };
      return /*#__PURE__*/React.createElement(PS.Tarjeta, {
        T: T,
        cuando: b.f(2, 0.06),
        hasta: b.f(2, 0.985),
        y: 262,
        w: 920,
        h: 420
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 30,
        y: 58,
        text: "TU ENERG\xCDA, DEL 1 AL 100"
      }), /*#__PURE__*/React.createElement("g", {
        transform: "translate(240 250)"
      }, /*#__PURE__*/React.createElement(RJ.Redondo, {
        s: 0.82,
        correa: 0
      }, /*#__PURE__*/React.createElement(PantallaEnergia, {
        v: v
      }))), /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 690,
        y: 150,
        icono: "luna",
        texto: "SUE\xD1O",
        color: "verde",
        w: 300,
        k: chip(tS - 0.1)
      }), /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 690,
        y: 250,
        icono: "rayo",
        texto: "ESTR\xC9S",
        color: "rojo",
        colorIcono: "amarillo",
        w: 300,
        k: chip(tE - 0.1)
      }), /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 690,
        y: 350,
        icono: "pesa",
        texto: "ENTRENO",
        color: "amarillo",
        w: 300,
        k: chip(tN - 0.1)
      }));
    }
  }, {
    vo: 'Uno: elígelo por tu deporte. Forerunner para correr, Venu o Vivoactive para el gimnasio, y Fenix o Instinct para la montaña.',
    nombre: 'Tu deporte',
    tarjeta: ZONA,
    encima: function (T, u, pr, b) {
      var filas = [{
        t: pal(b, 3, 'Forerunner', 0.3),
        icono: 'zapatilla',
        label: 'CORRER',
        fam: 'FORERUNNER'
      }, {
        t: pal(b, 3, 'Venu', 0.52),
        icono: 'pesa',
        label: 'GIMNASIO',
        fam: 'VENU · VIVOACTIVE'
      }, {
        t: pal(b, 3, 'Fenix', 0.8),
        icono: 'montana',
        label: 'MONTAÑA',
        fam: 'FENIX · INSTINCT'
      }];
      return /*#__PURE__*/React.createElement(PS.Paso, {
        T: T,
        cuando: b.f(3, 0.04),
        hasta: b.f(3, 0.985),
        y: 262,
        w: 920,
        h: 450,
        n: "1",
        titulo: "TU DEPORTE"
      }, filas.map(function (q, i) {
        var k = rampa(T, q.t - 0.15, 0.4),
          e = Easing.easeOutBack(k),
          y = 200 + i * 90,
          wf = PS.medir(q.fam, 40) + 50;
        return /*#__PURE__*/React.createElement("g", {
          key: i,
          opacity: clamp(k * 2, 0, 1),
          transform: 'translate(' + (1 - e) * -60 + ' 0)'
        }, /*#__PURE__*/React.createElement("g", {
          transform: 'translate(80 ' + y + ')'
        }, /*#__PURE__*/React.createElement(RJ.Icono, {
          tipo: q.icono,
          s: 0.55
        })), /*#__PURE__*/React.createElement("text", {
          x: 140,
          y: y + 14,
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 40,
          fill: C.INK
        }, q.label), /*#__PURE__*/React.createElement("rect", {
          x: 886 - wf,
          y: y - 32,
          width: wf,
          height: 64,
          rx: 32,
          fill: C.INK
        }), /*#__PURE__*/React.createElement("text", {
          x: 886 - wf / 2,
          y: y + 14,
          textAnchor: "middle",
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 40,
          fill: C.YEL,
          letterSpacing: 1
        }, q.fam));
      }));
    }
  }, {
    vo: 'Dos: la pantalla. La AMOLED se ve increíble, pero gasta más batería; la MIP se ve mejor al sol y dura más.',
    nombre: 'La pantalla',
    tarjeta: ZONA,
    encima: function (T, u, pr, b) {
      var tA = pal(b, 4, 'AMOLED', 0.25),
        tG = pal(b, 4, 'gasta', 0.45),
        tM = pal(b, 4, 'MIP', 0.62),
        tS = pal(b, 4, 'sol', 0.8),
        tD = pal(b, 4, 'dura', 0.9);
      var kA = rampa(T, tA - 0.2, 0.4),
        kM = rampa(T, tM - 0.2, 0.4),
        kS = rampa(T, tS - 0.15, 0.4);
      var pA = 0.9 - 0.62 * Easing.easeInOutCubic(rampa(T, tG, 0.9)),
        pM = 0.4 + 0.55 * Easing.easeOutCubic(rampa(T, tD, 0.6));
      return /*#__PURE__*/React.createElement(PS.Paso, {
        T: T,
        cuando: b.f(4, 0.04),
        hasta: b.f(4, 0.985),
        y: 262,
        w: 920,
        h: 450,
        n: "2",
        titulo: "LA PANTALLA"
      }, /*#__PURE__*/React.createElement("g", {
        opacity: kA,
        transform: 'translate(250 262) scale(' + (0.7 + 0.3 * Easing.easeOutBack(kA)).toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(RJ.Redondo, {
        s: 0.66,
        correa: 0
      }, /*#__PURE__*/React.createElement(Hora, {
        color: C.YEL,
        arco: C.GRN
      }))), /*#__PURE__*/React.createElement("g", {
        opacity: kA
      }, /*#__PURE__*/React.createElement("text", {
        x: 196,
        y: 428,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 44,
        fill: C.INK
      }, "AMOLED"), /*#__PURE__*/React.createElement("g", {
        transform: "translate(350 414)"
      }, /*#__PURE__*/React.createElement(RJ.Icono, {
        tipo: "bateria",
        s: 0.62,
        p: pA
      }))), /*#__PURE__*/React.createElement("g", {
        opacity: kM,
        transform: 'translate(670 262) scale(' + (0.7 + 0.3 * Easing.easeOutBack(kM)).toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(RJ.Redondo, {
        s: 0.66,
        correa: 0,
        pantalla: "mip"
      }, /*#__PURE__*/React.createElement(Hora, {
        color: C.INK
      }))), /*#__PURE__*/React.createElement("g", {
        opacity: kS,
        transform: 'translate(845 168) rotate(' + (T * 30).toFixed(1) + ') scale(' + (0.5 + 0.2 * Easing.easeOutBack(kS)).toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(RJ.Icono, {
        tipo: "sol",
        s: 1
      })), /*#__PURE__*/React.createElement("g", {
        opacity: kM
      }, /*#__PURE__*/React.createElement("text", {
        x: 630,
        y: 428,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 44,
        fill: C.INK
      }, "MIP"), /*#__PURE__*/React.createElement("g", {
        transform: "translate(750 414)"
      }, /*#__PURE__*/React.createElement(RJ.Icono, {
        tipo: "bateria",
        s: 0.62,
        p: pM
      }))));
    }
  }, {
    vo: 'Tres: no pagues por lo que no vas a usar, como mapas, GPS multibanda o música.',
    nombre: 'No pagues de más',
    gesto: 'brazos',
    tarjeta: ZONA,
    encima: function (T, u, pr, b) {
      var ts = [pal(b, 5, 'mapas', 0.62), pal(b, 5, 'multibanda', 0.78), pal(b, 5, 'música', 0.9)];
      var n = ts.filter(function (t) {
        return T >= t - 0.1;
      }).length;
      var golpe = n ? 1 - rampa(T, ts[n - 1] - 0.1, 0.35) : 0;
      ts.forEach(function (t) {
        A.sonido('pop', t - 0.1);
      });
      var precio = n === 0 ? '' : n === 1 ? '$' : n === 2 ? '$$' : '$$$';
      return /*#__PURE__*/React.createElement(PS.Paso, {
        T: T,
        cuando: b.f(5, 0.04),
        hasta: b.f(5, 0.985),
        y: 262,
        w: 920,
        h: 450,
        n: "3",
        titulo: "NO PAGUES DE M\xC1S"
      }, /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 250,
        y: 200,
        icono: "mapa",
        texto: "MAPAS",
        color: "blanco",
        w: 360,
        k: rampa(T, ts[0] - 0.15, 0.4)
      }), /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 250,
        y: 296,
        icono: "satelite",
        texto: "MULTIBANDA",
        color: "blanco",
        w: 360,
        k: rampa(T, ts[1] - 0.15, 0.4)
      }), /*#__PURE__*/React.createElement(RJ.Chip, {
        x: 250,
        y: 392,
        icono: "nota",
        texto: "M\xDASICA",
        color: "blanco",
        w: 360,
        k: rampa(T, ts[2] - 0.15, 0.4)
      }), n ? /*#__PURE__*/React.createElement("g", {
        transform: 'translate(680 300) rotate(-8) scale(' + (1 + 0.25 * Math.sin(Math.PI * golpe)).toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement("path", {
        d: "M -150 -70 L 110 -70 L 170 0 L 110 70 L -150 70 Z",
        fill: C.INK,
        transform: "translate(8 8)"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M -150 -70 L 110 -70 L 170 0 L 110 70 L -150 70 Z",
        fill: n === 3 ? C.RED : C.YEL,
        stroke: C.INK,
        strokeWidth: 7,
        strokeLinejoin: "round"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: 118,
        cy: 0,
        r: 14,
        fill: "#ffffff",
        stroke: C.INK,
        strokeWidth: 6
      }), /*#__PURE__*/React.createElement("text", {
        x: -20,
        y: 34,
        textAnchor: "middle",
        fontFamily: NUM,
        fontSize: 96,
        fill: n === 3 ? '#ffffff' : C.INK
      }, precio)) : null);
    }
  }, {
    vo: 'Y ojo: ningún reloj mide bien las calorías. Lo dice una revisión de 158 estudios.',
    nombre: 'Calorías',
    cara: 'sorpresa',
    marca: 'x',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Fuller y col., 2020',
      detalle: '158 estudios · calorías: ninguna marca acertó',
      etiqueta: 'REVISIÓN',
      sombra: 'rojo'
    },
    vista: function (T, u, r) {
      mirarReloj(r, clamp((u - 0.1) / 0.12, 0, 1) * (1 - clamp((u - 0.5) / 0.12, 0, 1)));
    }
  }, {
    vo: 'Y si haces pesas, usa una banda de pecho: mide el pulso mejor que la muñeca.',
    nombre: 'Banda de pecho',
    gesto: 'pesa',
    marca: 'visto',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Boudreaux y col., 2018',
      detalle: 'Pesas · la banda de pecho sí acertó el pulso',
      sombra: 'verde'
    },
    vista: function (T, u, r) {
      r.fig = {
        banda: true
      };
    },
    lienzo: function (T, u, pr, b) {
      // un corazon que late junto a la banda (el pulso que mide)
      var c = pr('m:pecho');
      if (!c) return null;
      var k = Easing.easeOutBack(rampa(T, pal(b, 7, 'banda', 0.4), 0.45)),
        lat = 1 + 0.14 * Math.pow(Math.max(0, Math.sin(T * 7.5)), 8);
      return k > 0.01 ? /*#__PURE__*/React.createElement("g", {
        transform: 'translate(' + (c[0] + 150).toFixed(1) + ' ' + (c[1] + 40).toFixed(1) + ') scale(' + (k * lat).toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(RJ.Icono, {
        tipo: "corazon",
        s: 0.8
      })) : null;
    }
  }, {
    vo: '¿Y tú qué reloj usas? Te leo en los comentarios.',
    nombre: 'Debate',
    tarjeta: {
      tipo: 'encuesta',
      pregunta: '¿QUÉ RELOJ USAS?',
      a: {
        text: 'GARMIN',
        color: 'verde'
      },
      b: {
        text: 'OTRO',
        color: 'amarillo'
      }
    }
  }];
  global.PT.concepto({
    id: ID,
    titulo: '¿Quieres comprarte un Garmin?',
    escenario: 'parque',
    rotulo: '¿QUIERES UN *GARMIN*?',
    figura: {
      relojes: {
        I: 'redondo'
      }
    },
    claves: {
      Garmin: 'amarillo',
      computadora: 'verde',
      entrenamiento: 'verde',
      energía: 'amarillo',
      sueño: 'verde',
      estrés: 'rojo',
      Forerunner: 'amarillo',
      Venu: 'amarillo',
      Vivoactive: 'amarillo',
      Fenix: 'amarillo',
      Instinct: 'amarillo',
      AMOLED: 'amarillo',
      MIP: 'verde',
      calorías: 'rojo',
      ningún: 'rojo',
      banda: 'verde',
      pecho: 'verde',
      comentarios: 'amarillo'
    },
    lineas: LINEAS,
    accion: {
      dur: 3.6,
      pregunta: '¿QUIÉN QUIERE UN GARMIN?',
      vo: 'Mándaselo a quien quiera un Garmin.'
    },
    cierreVo: 'Sígueme para más contenido.'
  });
})(window);
