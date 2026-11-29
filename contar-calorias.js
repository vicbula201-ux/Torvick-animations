/* GENERADO por compilar.js desde contar-calorias.jsx — no editar a mano. */
/* ============================================================
   ¿DEBERIAS CONTAR LAS CALORIAS? — plano secuencia (PS), en la cocina
   Tor con el celular en la mano: la pregunta, las dos posturas, lo seguro (el
   balance), el estudio a favor, los dos problemas (calculamos mal y las
   etiquetas no son exactas), el consejo (unas semanas para aprender y despues a
   ojo), el aviso (si te da ansiedad, no es para ti) y el debate.
   Evidencia:
   - Burke LE, Wang J, Sevick MA. Self-monitoring in weight loss: a systematic
     review of the literature. J Am Diet Assoc. 2011;111(1):92-102. Anotar lo que
     comes se asocio de forma constante con bajar mas de peso (evidencia debil por
     los metodos de los estudios).
   - Lichtman SW, Pisarska K, Berman ER, y col. Discrepancy between self-reported
     and actual caloric intake and exercise in obese subjects. N Engl J Med.
     1992;327(27):1893-8. Quienes no bajaban "comiendo poco" anotaban un 47 %
     menos de lo que comian (comian casi el doble de lo anotado).
   - Urban LE, Dallal GE, Robinson LM, y col. The accuracy of stated energy
     contents of reduced-energy, commercially prepared foods. J Am Diet Assoc.
     2010;110(1):116-23. Comidas de restaurante: en promedio un 18 % mas de lo
     declarado (con mucha variacion).
   - Calorias de referencia (USDA): porcion de pizza de queso ~285 kcal, banana
     mediana ~105, huevo grande ~72-78.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var M = global.M,
    V = global.V,
    E3 = global.E3,
    PS = global.PS,
    N = global.N,
    P = global.P;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";
  var ZONA_TARJETA = [70, 640, 1010, 1330];
  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 3.6,
    vo: '¿De verdad tienes que contar las calorías para cambiar tu cuerpo?'
  }, {
    nombre: 'Debate',
    dur: 4.2,
    vo: 'Unos dicen que es la única forma. Otros, que es una obsesión que no sirve para nada.'
  }, {
    nombre: 'La base',
    dur: 4.6,
    vo: 'Lo seguro es esto: si comes más de lo que gastas, subes. Si comes menos, bajas.'
  }, {
    nombre: 'Estudio',
    dur: 4.4,
    vo: 'Y una revisión de estudios encontró que quienes anotan lo que comen bajan más de peso.'
  }, {
    nombre: 'Calculamos mal',
    dur: 5.4,
    vo: 'El problema es que calculamos fatal. En un estudio, gente que juraba comer poco comía casi el doble de lo que anotaba.'
  }, {
    nombre: 'Etiquetas',
    dur: 4.4,
    vo: 'Y en restaurantes, la comida traía en promedio un dieciocho por ciento más de lo que decía.'
  }, {
    nombre: 'Consejo',
    dur: 5.4,
    vo: 'Mi consejo: cuéntalas unas semanas, para aprender cuánto comes de verdad. Después ya lo calculas a ojo.'
  }, {
    nombre: 'Ansiedad',
    dur: 3.6,
    vo: 'Y si contar te genera ansiedad con la comida, no es para ti.'
  }, {
    nombre: 'Debate final',
    dur: 4.2,
    vo: '¿Y tú? ¿Cuentas las calorías o comes a ojo? Te leo en los comentarios.'
  }];

  // Tor con el celular en la mano derecha (k 0 abajo .. 1 arriba, mirando la pantalla)
  function conCelular(a, k, x) {
    var e = Easing.easeInOutSine(clamp(k, 0, 1));
    a.manoD = E3.lerp3(a.manoD, [(x || 0) + 0.18, 1.32, 0.38], e);
    a.codoD = E3.lerp3(a.codoD, [0.5, -0.8, -0.3], e);
    return a;
  }
  // la comida con sus calorias que flota alrededor (gancho y debate)
  function Flotante(props) {
    var T = props.T,
      e = Easing.easeOutBack(clamp((T - props.cuando) / 0.45, 0, 1)) * (1 - clamp((T - props.hasta) / 0.3, 0, 1));
    if (e <= 0.01) return null;
    var Pieza = N.COMIDA[props.que];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: props.x,
        top: props.y + M.life(T, 2.6, 12, props.fase || 0),
        transform: 'scale(' + e.toFixed(3) + ') rotate(' + (5 * Math.sin(T * 1.3 + (props.fase || 0))).toFixed(1) + 'deg)',
        transformOrigin: '50% 50%'
      }
    }, /*#__PURE__*/React.createElement(Pieza, {
      s: 0.62
    }), /*#__PURE__*/React.createElement("svg", {
      width: 200,
      height: 70,
      style: {
        position: 'absolute',
        left: -12,
        top: 130,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("rect", {
      x: 6,
      y: 6,
      width: 170,
      height: 56,
      rx: 28,
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 4
    }), /*#__PURE__*/React.createElement("rect", {
      x: 0,
      y: 0,
      width: 170,
      height: 56,
      rx: 28,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("text", {
      x: 85,
      y: 39,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 32,
      fill: "#ffffff",
      letterSpacing: 1
    }, props.kcal + ' KCAL')));
  }
  // una fila de la tarjeta: texto a la izquierda, resultado con flecha a la derecha
  function Fila(props) {
    var T = props.T,
      e = Easing.easeOutBack(clamp((T - props.cuando) / 0.4, 0, 1));
    var col = props.color === 'rojo' ? C.RED : C.GRN;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(0 ' + props.y + ')',
      opacity: clamp(e * 2, 0, 1)
    }, /*#__PURE__*/React.createElement("text", {
      x: 36,
      y: 14,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 40,
      fill: C.INK
    }, props.text), /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (props.w - 230) + ' 0) scale(' + e.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: 0,
      y: -40,
      width: 200,
      height: 66,
      rx: 33,
      fill: col,
      stroke: C.INK,
      strokeWidth: 5
    }), /*#__PURE__*/React.createElement("path", {
      d: props.sube ? 'M 22 12 L 36 -20 L 50 12' : 'M 22 -20 L 36 12 L 50 -20',
      fill: "none",
      stroke: "#ffffff",
      strokeWidth: 8,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("text", {
      x: 126,
      y: 6,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 36,
      fill: "#ffffff"
    }, props.res)));
  }
  PS.video({
    id: 'contar-calorias',
    titulo: '¿Contar calorías? (plano secuencia)',
    escenas: ESCENAS,
    claves: {
      calorías: 'amarillo',
      única: 'verde',
      obsesión: 'rojo',
      subes: 'rojo',
      bajas: 'verde',
      anotan: 'verde',
      fatal: 'rojo',
      doble: 'rojo',
      dieciocho: 'rojo',
      semanas: 'amarillo',
      ojo: 'amarillo',
      ansiedad: 'rojo'
    },
    camara: [[[0, 0], {
      az: 14,
      el: 4,
      dist: 3.3,
      y: 1.58
    }], [[0, 0.9], {
      az: 4,
      el: 4,
      dist: 3.8,
      y: 1.5
    }], [[1, 0.7], {
      az: -18,
      el: 6,
      dist: 5.4,
      y: 1.05
    }], [[2, 0.6], {
      az: 16,
      el: 6,
      dist: 5.8,
      y: 1.0
    }], [[3, 0.6], {
      az: 34,
      el: 8,
      dist: 5.0,
      y: 1.2
    }], [[4, 0.6], {
      az: -24,
      el: 6,
      dist: 5.6,
      y: 1.05
    }], [[5, 0.6], {
      az: 10,
      el: 8,
      dist: 6.0,
      y: 1.0
    }], [[6, 0.6], {
      az: 28,
      el: 6,
      dist: 5.4,
      y: 1.05
    }], [[7, 0.6], {
      az: -12,
      el: 4,
      dist: 4.4,
      y: 1.3
    }], [[8, 0.6], {
      az: 2,
      el: 4,
      dist: 5.0,
      y: 1.12
    }], [[8, 1], {
      az: -4,
      el: 4,
      dist: 4.8,
      y: 1.15
    }]],
    libre: [[[0, 0], [0, 0.85]]],
    golpes: [[4, 0.55], [5, 0.3]],
    zona: function (T, b) {
      if (b.entre(T, [1, 0.1], [7, 0.1]) || b.entre(T, [7, 0.25], [8, 0.0]) || b.entre(T, [8, 0.25], [8, 1.01])) return ZONA_TARJETA;
      return T < b.f(1, 0.1) ? [70, 420, 1010, 1330] : PS.ZONA;
    },
    vista: function (T, b, cam, ex) {
      var abre = ex ? ex.abre : 0;
      var gesto = 0,
        cel = 0,
        mira = 0.9;
      if (b.entre(T, [2, 0.05], [3, 0])) gesto = b.k(T, [2, 0.05], [2, 0.2]) * (1 - b.k(T, [2, 0.85], [3, 0]));
      if (b.entre(T, [6, 0.4], [7, 0])) gesto = b.k(T, [6, 0.45], [6, 0.6]) * (1 - b.k(T, [6, 0.9], [7, 0]));
      var a = PS.depie(T, {
          x: 0,
          gesto: gesto,
          lado: -1
        }),
        cara = PS.boca(abre),
        musc = null;
      // el celular: en la mano casi todo el video; lo mira al anotar
      cel = 1 - b.k(T, [8, 0.0], [8, 0.15]);
      var leyendo = b.k(T, [3, 0.1], [3, 0.3]) * (1 - b.k(T, [3, 0.85], [4, 0.05])) + b.k(T, [6, 0.05], [6, 0.2]) * (1 - b.k(T, [6, 0.38], [6, 0.48]));
      conCelular(a, 0.35 + 0.65 * Math.max(leyendo, b.entre(T, [0, 0], [0, 0.6]) ? 1 : 0), 0);
      if (leyendo > 0.5) {
        a.cabeza = [-22, -8, 0];
        mira = 0;
      }
      if (b.entre(T, [1, 0], [2, 0])) {
        // se encoge de hombros: "unos dicen... otros..."
        var sh = b.k(T, [1, 0.55], [1, 0.75], Easing.easeOutBack) * (1 - b.k(T, [1, 0.9], [2, 0.05]));
        a.hombros = {
          sube: 0.8 * sh
        };
        a.manoI = E3.lerp3(a.manoI, [-0.45, 1.15, 0.25], sh);
        a.codoI = [1, -0.5, -0.2];
        cara.cejas = 'alzadas';
      }
      if (b.entre(T, [4, 0], [5, 1])) {
        cara = PS.boca(abre, 'o');
        cara.ojos = b.entre(T, [4, 0.5], [5, 0.6]) ? 'grandes' : 'normal';
        cara.cejas = 'alzadas';
      }
      if (b.entre(T, [7, 0], [8, 0])) {
        cara = PS.boca(abre, 'triste');
        cara.cejas = 'triste';
      }
      if (b.entre(T, [8, 0], [9, 0])) {
        cara = PS.boca(abre, 'sonrisa');
        cara.cejas = 'alzadas';
        PS.senalar(a, cam, b.k(T, [8, 0.12], [8, 0.3]) * (1 - b.k(T, [8, 0.7], [8, 0.88])), 1);
        mira = 1;
      }
      PS.mirarCamara(a, cam, mira);
      var objetos = [];
      if (cel > 0.02) {
        var m = a.manoD;
        objetos.push({
          tipo: 'celular',
          p: [m[0] - 0.02, m[1] + 0.07, m[2] + 0.04],
          inclina: -30 - 30 * leyendo,
          giro: 180,
          s: 1.15
        });
      }
      return {
        figuras: [{
          quien: 'tor',
          pose: a,
          musc: musc,
          cara: cara
        }],
        objetos: objetos,
        escenario: 'cocina'
      };
    },
    lienzo: function (T, b, pr) {
      var r = [];
      if (b.entre(T, [7, 0.1], [8, 0])) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
        key: "g",
        T: T,
        c: pr('cabeza'),
        v: 0.8
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [];
      var tit = 1 - b.k(T, [0, 0.9], [1, 0.12]);
      if (tit > 0.01) r.push(/*#__PURE__*/React.createElement("div", {
        key: "tit",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: tit
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "\xBFCONTAR *CALOR\xCDAS*?",
        y: 262,
        s: 1.15,
        cuando: b.f(0, 0.04)
      })));
      // la comida con sus calorias alrededor de Tor (lo que "cuentas")
      r.push(/*#__PURE__*/React.createElement(Flotante, {
        key: "f1",
        T: T,
        que: "pizza",
        kcal: 285,
        x: 60,
        y: 560,
        cuando: b.f(0, 0.25),
        hasta: b.f(1, 0.08),
        fase: 0
      }));
      r.push(/*#__PURE__*/React.createElement(Flotante, {
        key: "f2",
        T: T,
        que: "banana",
        kcal: 105,
        x: 830,
        y: 700,
        cuando: b.f(0, 0.45),
        hasta: b.f(1, 0.08),
        fase: 1.5
      }));
      r.push(/*#__PURE__*/React.createElement(Flotante, {
        key: "f3",
        T: T,
        que: "huevo",
        kcal: 78,
        x: 70,
        y: 1000,
        cuando: b.f(0, 0.65),
        hasta: b.f(1, 0.08),
        fase: 3
      }));
      // las dos posturas
      if (b.entre(T, [1, 0.08], [2, 0.08])) {
        r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
          key: "dos",
          T: T,
          cuando: b.f(1, 0.1),
          hasta: b.f(1, 0.95),
          y: 270,
          w: 860,
          h: 250
        }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
          x: 30,
          y: 58,
          text: "UNOS DICEN"
        }), /*#__PURE__*/React.createElement("text", {
          x: 30,
          y: 150,
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 54,
          fill: C.GRN
        }, "LA \xDANICA FORMA"), /*#__PURE__*/React.createElement("g", {
          opacity: clamp((T - b.f(1, 0.45)) / 0.3, 0, 1)
        }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
          x: 30,
          y: 196,
          text: "OTROS",
          fondo: C.RED
        }), /*#__PURE__*/React.createElement("text", {
          x: 200,
          y: 208,
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 54,
          fill: C.RED
        }, "UNA OBSESI\xD3N"))));
      }
      // lo seguro: el balance
      if (b.entre(T, [2, 0.05], [3, 0.1])) {
        r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
          key: "bal",
          T: T,
          cuando: b.f(2, 0.08),
          hasta: b.f(2, 0.97),
          y: 270,
          w: 860,
          h: 260,
          sombra: "verde"
        }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
          x: 30,
          y: 58,
          text: "LO SEGURO"
        }), /*#__PURE__*/React.createElement(Fila, {
          T: T,
          cuando: b.f(2, 0.3),
          y: 132,
          w: 860,
          text: "COMES M\xC1S DE LO QUE GASTAS",
          res: "SUBES",
          color: "rojo",
          sube: true
        }), /*#__PURE__*/React.createElement(Fila, {
          T: T,
          cuando: b.f(2, 0.68),
          y: 212,
          w: 860,
          text: "COMES MENOS",
          res: "BAJAS",
          color: "verde"
        })));
      }
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e1",
        T: T,
        cuando: b.f(3, 0.12),
        hasta: b.f(3, 0.97),
        autor: "Burke y col., 2011",
        detalle: "Revisi\xF3n \xB7 anotar lo que comes ayuda a bajar"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e2",
        T: T,
        cuando: b.f(4, 0.28),
        hasta: b.f(4, 0.62),
        sombra: "rojo",
        autor: "Lichtman y col., 1992",
        detalle: "Com\xEDan casi el doble de lo que anotaban"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Barras, {
        key: "b1",
        T: T,
        cuando: b.f(4, 0.64),
        hasta: b.f(5, 0.06),
        titulo: "CALOR\xCDAS",
        sombra: "rojo",
        items: [{
          label: 'ANOTABA',
          v: 0.5,
          color: 'amarillo',
          valor: ''
        }, {
          label: 'COMÍA',
          v: 0.95,
          color: 'rojo',
          valor: '≈ ×2'
        }]
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e3",
        T: T,
        cuando: b.f(5, 0.08),
        hasta: b.f(5, 0.97),
        sombra: "rojo",
        autor: "Urban y col., 2010",
        detalle: "Comida de restaurante vs. lo que dec\xEDa"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "g18",
        T: T,
        cuando: b.f(5, 0.42),
        hasta: b.f(5, 0.97),
        text: "+18 %",
        color: "rojo",
        px: 130,
        y: 620,
        x: 790
      }));
      if (b.entre(T, [5, 0.35], [6, 0])) {
        var eh = Easing.easeOutBack(clamp((T - b.f(5, 0.35)) / 0.45, 0, 1)) * (1 - b.k(T, [5, 0.9], [6, 0]));
        r.push(/*#__PURE__*/React.createElement("div", {
          key: "ham",
          style: {
            position: 'absolute',
            left: 70,
            top: 600 + M.life(T, 2.4, 10),
            transform: 'scale(' + eh.toFixed(3) + ')'
          }
        }, /*#__PURE__*/React.createElement(N.COMIDA.hamburguesa, {
          s: 0.8
        })));
      }
      // el consejo: dos pasos
      if (b.entre(T, [6, 0.05], [7, 0.1])) {
        var pasos = [['CUÉNTALAS UNAS SEMANAS', 'amarillo', 0.12], ['DESPUÉS, A OJO', 'verde', 0.62]];
        r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
          key: "pas",
          T: T,
          cuando: b.f(6, 0.08),
          hasta: b.f(6, 0.97),
          y: 270,
          w: 860,
          h: 220,
          sombra: "verde"
        }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
          x: 30,
          y: 58,
          text: "MI CONSEJO"
        }), pasos.map(function (q, i) {
          var ep = Easing.easeOutBack(clamp((T - b.f(6, q[2])) / 0.4, 0, 1));
          return /*#__PURE__*/React.createElement("g", {
            key: i,
            transform: 'translate(62 ' + (126 + i * 64) + ') scale(' + ep.toFixed(3) + ')',
            opacity: clamp(ep * 2, 0, 1)
          }, /*#__PURE__*/React.createElement("circle", {
            cx: 0,
            cy: -12,
            r: 24,
            fill: q[1] === 'verde' ? C.GRN : C.YEL,
            stroke: C.INK,
            strokeWidth: 5
          }), /*#__PURE__*/React.createElement("text", {
            x: 0,
            y: 0,
            textAnchor: "middle",
            fontFamily: "'Archivo Black', sans-serif",
            fontSize: 28,
            fill: q[1] === 'verde' ? '#ffffff' : C.INK
          }, i + 1), /*#__PURE__*/React.createElement("text", {
            x: 44,
            y: 2,
            fontFamily: FUENTE,
            fontWeight: 800,
            fontSize: 42,
            fill: C.INK
          }, q[0]));
        })));
      }
      // el aviso
      if (b.entre(T, [7, 0.1], [8, 0.1])) {
        r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
          key: "av",
          T: T,
          cuando: b.f(7, 0.12),
          hasta: b.f(7, 0.97),
          y: 270,
          w: 860,
          h: 210,
          sombra: "rojo"
        }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
          x: 30,
          y: 58,
          text: "SI CONTAR TE DA ANSIEDAD",
          fondo: C.RED
        }), /*#__PURE__*/React.createElement("text", {
          x: 430,
          y: 160,
          textAnchor: "middle",
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 66,
          fill: C.INK
        }, "NO ES PARA TI")));
      }
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(8, 0.3),
        pregunta: "\xBFCUENTAS CALOR\xCDAS?",
        a: {
          text: 'SÍ',
          color: 'verde'
        },
        b: {
          text: 'A OJO',
          color: 'amarillo'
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
      if (!b.entre(T, [8, 0.6], [9, 0])) return null;
      var c = pr('manoD');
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
        cuando: b.f(8, 0.72),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CUENTAS CALORÍAS?',
      vo: ''
    },
    cierreVo: '¿Quieres ver más videos similares? Sígueme para más contenido.'
  });
})(window);
