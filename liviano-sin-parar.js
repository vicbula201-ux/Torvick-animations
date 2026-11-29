/* GENERADO por compilar.js desde liviano-sin-parar.jsx — no editar a mano. */
/* ============================================================
   ¿Y SI LEVANTAS UN PESO LIVIANO Y NUNCA PARAS? — plano secuencia (PS), absurdo
   Tor hace curl con dos mancuernas chicas y no para: el contador sobre su cabeza,
   las fibras chicas y despues las grandes, el ardor, el fallo, el estudio (con el
   fallo, liviano crece casi igual que pesado), las mil repeticiones que ya no
   suman musculo, el caso de urgencias y la forma correcta.
   Evidencia:
   - Principio del tamano (Henneman): las unidades motoras chicas se usan primero
     y, con la fatiga, se suman las grandes (las fibras rapidas, las que mas crecen).
   - Schoenfeld BJ, Grgic J, Ogborn D, Krieger JW. Strength and hypertrophy
     adaptations between low- vs. high-load resistance training: a systematic
     review and meta-analysis. J Strength Cond Res. 2017;31(12):3508-23.
     Hipertrofia parecida con cargas bajas y altas cuando se llega al fallo.
   - Tran M, Hayden N, Garcia B, Tucci V. Low-intensity repetitive exercise induced
     rhabdomyolysis. Case Rep Emerg Med. 2015;2015:620785. Una mujer de 23 anos
     con rabdomiolisis tras muchas repeticiones de curl con pesas de 10-15 lb
     (4,5-6,8 kg), despues de meses sin entrenar. Es un caso, no una estadistica.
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
  var A = global.REELS.ayudas;
  var C = P.C;
  var ZONA_TARJETA = [70, 640, 1010, 1330];
  var ZONA_CONT = [70, 760, 1010, 1330]; // tarjeta arriba y el contador sobre la cabeza

  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 4.0,
    vo: '¿Qué pasaría si coges un peso liviano... y nunca paras?'
  }, {
    nombre: 'Primeras',
    dur: 4.6,
    vo: 'Las primeras repeticiones ni las sientes: tu cuerpo solo usa las fibras pequeñas.'
  }, {
    nombre: 'Ardor',
    dur: 5.0,
    vo: 'Después viene el ardor. Esas fibras se cansan y tu cuerpo llama a las grandes, las que más crecen.'
  }, {
    nombre: 'Fallo',
    dur: 3.0,
    vo: 'Hasta que llegas al fallo: ya no puedes subirla.'
  }, {
    nombre: 'Estudio',
    dur: 5.4,
    vo: 'Y ojo: un análisis encontró que, llegando al fallo, el peso liviano te hace crecer casi igual que el pesado.'
  }, {
    nombre: 'Sigue',
    dur: 4.4,
    vo: 'Pero tú dijiste nunca paras. Descansas unos segundos... y sigues. Cien, quinientas, mil.'
  }, {
    nombre: 'Nada',
    dur: 3.4,
    vo: 'Desde aquí ya casi no ganas músculo. Solo cansancio.'
  }, {
    nombre: 'Peligro',
    dur: 6.6,
    vo: 'Y puede ser peligroso: una chica terminó en urgencias por hacer muchísimas repeticiones de bíceps con pesas de cinco a siete kilos. Se llama rabdomiólisis: el músculo se empieza a romper.'
  }, {
    nombre: 'Moraleja',
    dur: 4.4,
    vo: 'Así que el peso liviano sí sirve: llega cerca del fallo, descansa y repite.'
  }, {
    nombre: 'Debate final',
    dur: 4.2,
    vo: '¿Cuántas repeticiones aguantas tú sin parar? Te leo en los comentarios.'
  }];

  // repeticiones acumuladas en cada momento (para el contador y para mover los brazos)
  var TRAMOS = [[[0, 0], 0], [[0, 1], 3], [[1, 1], 13], [[2, 1], 24], [[3, 0.45], 26], [[3, 1], 26], [[4, 1], 26], [[5, 0.25], 26], [[5, 1], 1000], [[6, 1], 1180], [[7, 0.06], 1186]];
  function repsEn(T, b) {
    for (var i = 1; i < TRAMOS.length; i++) {
      var a = b.f(TRAMOS[i - 1][0][0], TRAMOS[i - 1][0][1]),
        c = b.f(TRAMOS[i][0][0], TRAMOS[i][0][1]);
      if (T <= c) {
        var u = clamp((T - a) / Math.max(0.01, c - a), 0, 1);
        // en "sigue" el contador se dispara (cien, quinientas, mil)
        if (i === 8) u = Math.pow(u, 2.2);
        return TRAMOS[i - 1][1] + (TRAMOS[i][1] - TRAMOS[i - 1][1]) * u;
      }
    }
    return TRAMOS[TRAMOS.length - 1][1];
  }
  function boca(abre, otra) {
    return PS.boca(abre, otra);
  }
  PS.video({
    id: 'liviano-sin-parar',
    titulo: '¿Peso liviano sin parar? (plano secuencia)',
    escenas: ESCENAS,
    claves: {
      liviano: 'verde',
      paras: 'rojo',
      pequeñas: 'amarillo',
      grandes: 'amarillo',
      ardor: 'rojo',
      fallo: 'amarillo',
      igual: 'verde',
      mil: 'rojo',
      cansancio: 'rojo',
      peligroso: 'rojo',
      urgencias: 'rojo',
      rabdomiólisis: 'rojo',
      repite: 'verde'
    },
    camara: [[[0, 0], {
      az: 18,
      el: 4,
      dist: 3.4,
      y: 1.55
    }], [[0, 0.9], {
      az: 8,
      el: 5,
      dist: 3.8,
      y: 1.5
    }], [[1, 0.7], {
      az: 30,
      el: 6,
      dist: 5.2,
      y: 1.15
    }], [[2, 0.6], {
      az: 46,
      el: 4,
      dist: 4.2,
      y: 1.35
    }], [[3, 0.6], {
      az: 20,
      el: 4,
      dist: 3.8,
      y: 1.45
    }], [[4, 0.6], {
      az: -18,
      el: 8,
      dist: 5.8,
      y: 1.05
    }], [[5, 0.6], {
      az: -40,
      el: 10,
      dist: 5.6,
      y: 1.1
    }], [[6, 0.6], {
      az: -10,
      el: 6,
      dist: 5.4,
      y: 1.1
    }], [[7, 0.5], {
      az: 26,
      el: 6,
      dist: 4.6,
      y: 1.25
    }], [[8, 0.6], {
      az: 4,
      el: 4,
      dist: 5.2,
      y: 1.1
    }], [[9, 0.6], {
      az: -4,
      el: 4,
      dist: 4.8,
      y: 1.15
    }], [[9, 1], {
      az: -8,
      el: 4,
      dist: 4.6,
      y: 1.18
    }]],
    libre: [[[0, 0], [0, 0.85]]],
    golpes: [[3, 0.45], [7, 0.1]],
    zona: function (T, b) {
      if (b.entre(T, [1, 0.1], [5, 0.2]) || b.entre(T, [6, 0.05], [7, 0.4])) return ZONA_CONT;
      if (b.entre(T, [7, 0.4], [8, 0.0]) || b.entre(T, [8, 0.2], [9, 0]) || b.entre(T, [9, 0.25], [9, 1.01])) return ZONA_TARJETA;
      return T < b.f(1, 0.1) ? [70, 420, 1010, 1330] : PS.ZONA;
    },
    vista: function (T, b, cam, ex) {
      var abre = ex ? ex.abre : 0;
      var a = PS.depie(T, {
          x: 0
        }),
        cara = boca(abre),
        musc = null,
        pesas = 'neutro',
        mira = 0.85;
      var n = repsEn(T, b);
      if (T < b.f(3, 0.45) || b.entre(T, [5, 0.25], [7, 0.06])) {
        // curl: el brazo sigue al contador (una repeticion por unidad)
        var k = PS.rep(n),
          cans = b.k(T, [1, 0.6], [3, 0.4]);
        var tiembla = cans > 0.5 ? 0.01 * Math.sin(T * 60) * cans : 0;
        if (b.entre(T, [5, 0.25], [7, 0.06])) {
          tiembla = 0.012 * Math.sin(T * 70);
        }
        PS.curl(a, k, 0, tiembla);
        pesas = {
          I: PS.ejeCurl(k),
          D: PS.ejeCurl(k)
        };
        musc = {
          biceps: cans > 0.35 ? 'rojo' : true,
          brillo: 0.35 * k
        };
        if (cans > 0.35 && !b.entre(T, [5, 0.25], [7, 0.06])) cara = {
          boca: abre > 0.07 ? 'habla' : 'dientes',
          abre: abre,
          cerrada: 'dientes',
          cejas: 'enojo'
        };
        if (b.entre(T, [5, 0.25], [7, 0.06])) {
          cara = {
            boca: abre > 0.07 ? 'habla' : 'ondulada',
            abre: abre,
            cerrada: 'ondulada',
            ojos: 'borracho'
          };
          musc = {
            biceps: 'rojo',
            brillo: 0.2
          };
        }
        mira = T < b.f(1, 0.2) ? 1 : 0.6;
      } else if (b.entre(T, [3, 0.45], [4, 0])) {
        // el fallo: la mancuerna se queda a medio camino, temblando, y no sube
        var kf = 0.42 + 0.05 * Math.sin(T * 9) - 0.25 * b.k(T, [3, 0.75], [3, 1]);
        PS.curl(a, kf, 0, 0.015 * Math.sin(T * 75));
        pesas = {
          I: PS.ejeCurl(kf),
          D: PS.ejeCurl(kf)
        };
        musc = {
          biceps: 'rojo',
          brillo: 0.3
        };
        cara = {
          boca: 'dientes',
          cejas: 'enojo',
          ojos: 'cerrados'
        };
        mira = 0;
      } else if (b.entre(T, [4, 0], [5, 0.25])) {
        // descansa: brazos abajo, respira, explica
        a = PS.depie(T, {
          x: 0,
          gesto: b.k(T, [4, 0.1], [4, 0.3]) * (1 - b.k(T, [4, 0.85], [5, 0.05]))
        });
        musc = {
          biceps: true,
          brillo: 0.25
        };
      } else if (b.entre(T, [7, 0.06], [8, 0])) {
        // el peligro: suelta las mancuernas y se agarra el brazo
        var ag = b.k(T, [7, 0.08], [7, 0.3], Easing.easeInOutSine);
        a.manoD = E3.lerp3(a.manoD, [-0.2, 1.22, 0.16], ag);
        a.codoD = E3.lerp3(a.codoD, [0.4, -0.8, -0.4], ag);
        pesas = {
          I: 'neutro',
          D: ag > 0.2 ? null : 'neutro'
        };
        musc = {
          biceps: 'rojo',
          brillo: 0.15
        };
        cara = {
          boca: abre > 0.07 ? 'habla' : 'o',
          abre: abre,
          cerrada: 'o',
          ojos: 'grandes',
          cejas: 'triste'
        };
      } else if (b.entre(T, [8, 0], [9, 0])) {
        var fl = b.k(T, [8, 0.05], [8, 0.3], Easing.easeOutBack);
        a = E3.poseFlex(fl, {
          cadera: [0, 1.0, 0],
          pieI: [-0.2, 0.115, 0.02],
          pieD: [0.2, 0.115, 0.02]
        });
        pesas = null;
        musc = {
          biceps: true,
          brillo: 0.45
        };
        cara = boca(abre, 'sonrisa');
      } else {
        pesas = null;
        cara = boca(abre, 'sonrisa');
        cara.cejas = 'alzadas';
        PS.senalar(a, cam, b.k(T, [9, 0.1], [9, 0.3]) * (1 - b.k(T, [9, 0.72], [9, 0.9])), 1);
        mira = 1;
      }
      if (b.entre(T, [0, 0], [1, 0.1])) cara.cejas = 'alzadas';
      PS.mirarCamara(a, cam, mira);
      var fig = {
        quien: 'tor',
        pose: a,
        pesas: pesas,
        musc: musc,
        cara: cara,
        ropa: {
          short: 'verde'
        }
      };
      if (pesas) {
        fig.pesaTam = {
          I: 0.72,
          D: 0.72
        };
        fig.pesaColor = {
          I: 'verde',
          D: 'verde'
        };
      }
      var objetos = [];
      // la mancuerna que suelta en el peligro queda en el piso
      if (b.entre(T, [7, 0.2], [8, 0.05])) objetos.push({
        tipo: 'mancuerna',
        p: [0.42, 0.06, 0.25],
        eje: [1, 0, 0.3]
      });
      return {
        figuras: [fig],
        objetos: objetos
      };
    },
    lienzo: function (T, b, pr) {
      var r = [];
      if (b.entre(T, [2, 0.3], [4, 0.05]) || b.entre(T, [5, 0.4], [7, 0.5])) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
        key: "g",
        T: T,
        c: pr('cabeza'),
        v: 1
      }));
      if (b.entre(T, [1, 0.05], [2, 0.2])) r.push(/*#__PURE__*/React.createElement("g", {
        key: "br"
      }, E3.brilla(T, pr, ['m:biceps:0', 'm:biceps:1'], b.k(T, [1, 0.05], [1, 0.3]), true, 50)));
      if (b.entre(T, [5, 0.3], [7, 0.05])) {
        // lineas de velocidad: las repeticiones van rapidisimo
        [0, 1].forEach(function (i) {
          r.push(/*#__PURE__*/React.createElement(V.Lineas, {
            key: 'l' + i,
            T: T,
            c: pr(i ? 'manoD' : 'manoI'),
            v: 1,
            dir: [0, 1],
            largo: 140
          }));
        });
      }
      if (b.entre(T, [8, 0.05], [9, 0])) r.push(/*#__PURE__*/React.createElement("g", {
        key: "br2"
      }, E3.brilla(T, pr, ['m:biceps:0', 'm:biceps:1'], b.k(T, [8, 0.05], [8, 0.3]), true, 60)));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [],
        n = Math.floor(repsEn(T, b) + 0.6);
      // el contador de repeticiones sobre la cabeza (hasta el peligro)
      if (T > b.f(1, 0.02) && T < b.f(7, 0.35)) {
        var c = pr('cabeza'),
          e = Easing.easeOutBack(clamp((T - b.f(1, 0.02)) / 0.4, 0, 1)) * (1 - b.k(T, [7, 0.15], [7, 0.35]));
        var rojo = n >= 24;
        r.push(/*#__PURE__*/React.createElement("svg", {
          key: "cont",
          width: 1080,
          height: 1920,
          style: {
            position: 'absolute',
            left: 0,
            top: 0,
            overflow: 'visible'
          }
        }, /*#__PURE__*/React.createElement("g", {
          transform: 'translate(' + c[0].toFixed(1) + ' ' + (c[1] - 150).toFixed(1) + ') scale(' + e.toFixed(3) + ')'
        }, /*#__PURE__*/React.createElement("rect", {
          x: -96,
          y: -58,
          width: 192,
          height: 104,
          rx: 26,
          fill: rojo ? C.RED : C.GRN,
          stroke: C.INK,
          strokeWidth: 6
        }), /*#__PURE__*/React.createElement("text", {
          x: 0,
          y: 28,
          textAnchor: "middle",
          fontFamily: "'Archivo Black', sans-serif",
          fontSize: n >= 1000 ? 54 : 64,
          fill: "#ffffff"
        }, n), /*#__PURE__*/React.createElement("text", {
          x: 0,
          y: -66,
          textAnchor: "middle",
          fontFamily: "'Barlow Semi Condensed', sans-serif",
          fontWeight: 800,
          fontSize: 30,
          fill: "#ffffff",
          stroke: C.INK,
          strokeWidth: 6,
          style: {
            paintOrder: 'stroke'
          },
          letterSpacing: 3
        }, "REPS"))));
      }
      var tit = 1 - b.k(T, [0, 0.85], [1, 0.12]);
      if (tit > 0.01) r.push(/*#__PURE__*/React.createElement("div", {
        key: "tit",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: tit
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "LIVIANO *Y SIN PARAR*",
        y: 262,
        s: 1.1,
        cuando: b.f(0, 0.04)
      })));
      // las fibras: primero solo las chicas, despues tambien las grandes
      if (b.entre(T, [1, 0.12], [3, 0.1])) {
        var chicas = b.k(T, [1, 0.25], [1, 0.6]),
          grandes = b.k(T, [2, 0.3], [2, 0.7]),
          ardor = b.k(T, [2, 0.05], [2, 0.3]);
        r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
          key: "fib",
          T: T,
          cuando: b.f(1, 0.15),
          hasta: b.f(2, 0.97),
          y: 270,
          w: 820,
          h: 300
        }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
          x: 30,
          y: 58,
          text: "FIBRAS QUE TRABAJAN"
        }), [0, 1, 2, 3, 4].map(function (i) {
          var on = chicas > i / 5 + 0.05;
          return /*#__PURE__*/React.createElement("circle", {
            key: 'c' + i,
            cx: 90 + i * 70,
            cy: 170,
            r: 24,
            fill: on ? ardor > 0.5 ? C.RED : C.YEL : '#EFEBE4',
            stroke: C.INK,
            strokeWidth: 5
          });
        }), /*#__PURE__*/React.createElement("text", {
          x: 230,
          y: 250,
          textAnchor: "middle",
          fontFamily: "'Barlow Semi Condensed', sans-serif",
          fontWeight: 800,
          fontSize: 34,
          fill: C.INK
        }, "PEQUE\xD1AS"), [0, 1, 2].map(function (i) {
          var on = grandes > i / 3 + 0.05;
          return /*#__PURE__*/React.createElement("circle", {
            key: 'g' + i,
            cx: 520 + i * 110,
            cy: 160,
            r: 46,
            fill: on ? C.YEL : '#EFEBE4',
            stroke: C.INK,
            strokeWidth: 6
          });
        }), /*#__PURE__*/React.createElement("text", {
          x: 630,
          y: 250,
          textAnchor: "middle",
          fontFamily: "'Barlow Semi Condensed', sans-serif",
          fontWeight: 800,
          fontSize: 34,
          fill: C.INK
        }, "GRANDES")));
      }
      // el ardor: fuego en los biceps
      if (b.entre(T, [2, 0.05], [4, 0.05])) {
        [0, 1].forEach(function (i) {
          var c3 = pr('m:biceps:' + i),
            ef = Easing.easeOutBack(clamp((T - b.f(2, 0.05)) / 0.4, 0, 1)) * (1 - b.k(T, [3, 0.85], [4, 0.05]));
          r.push(/*#__PURE__*/React.createElement("div", {
            key: 'f' + i,
            style: {
              position: 'absolute',
              left: c3[0] - 45,
              top: c3[1] - 100 + M.life(T, 0.5, 6, i),
              transform: 'scale(' + (ef * (0.9 + 0.1 * Math.sin(T * 12 + i))).toFixed(3) + ')',
              transformOrigin: '50% 100%'
            }
          }, /*#__PURE__*/React.createElement(N.ICONOS.fuego, {
            s: 0.38
          })));
        });
      }
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "fallo",
        T: T,
        cuando: b.f(3, 0.45),
        hasta: b.f(3, 0.98),
        text: "FALLO",
        color: "rojo",
        px: 150,
        y: 470
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e1",
        T: T,
        cuando: b.f(4, 0.1),
        hasta: b.f(4, 0.5),
        autor: "Schoenfeld y col., 2017",
        detalle: "Metaan\xE1lisis \xB7 liviano vs. pesado al fallo"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Barras, {
        key: "b1",
        T: T,
        cuando: b.f(4, 0.52),
        hasta: b.f(5, 0.2),
        titulo: "M\xDASCULO",
        items: [{
          label: 'LIVIANO',
          v: 0.8,
          color: 'verde',
          valor: ''
        }, {
          label: 'PESADO',
          v: 0.82,
          color: 'rojo',
          valor: ''
        }]
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Barras, {
        key: "b2",
        T: T,
        cuando: b.f(6, 0.08),
        hasta: b.f(7, 0.02),
        titulo: "DESDE AQU\xCD",
        sombra: "rojo",
        items: [{
          label: 'MÚSCULO',
          v: 0.08,
          color: 'verde',
          valor: 'CASI NADA'
        }, {
          label: 'CANSANCIO',
          v: 0.95,
          color: 'rojo',
          valor: ''
        }]
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e2",
        T: T,
        cuando: b.f(7, 0.12),
        hasta: b.f(7, 0.98),
        etiqueta: "CASO REAL",
        sombra: "rojo",
        autor: "Tran y col., 2015",
        detalle: "Urgencias \xB7 curl con pesas de 5 a 7 kg"
      }));
      if (b.entre(T, [7, 0.1], [8, 0])) A.sonido('sirena', b.f(7, 0.14));
      // la forma correcta: tres pasos
      if (b.entre(T, [8, 0.15], [9, 0.05])) {
        var pasos = [['CERCA DEL FALLO', 'amarillo', 0.2], ['DESCANSA', 'verde', 0.45], ['REPITE', 'verde', 0.68]];
        r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
          key: "pas",
          T: T,
          cuando: b.f(8, 0.15),
          hasta: b.f(8, 0.98),
          y: 270,
          w: 820,
          h: 300
        }, pasos.map(function (q, i) {
          var ep = Easing.easeOutBack(clamp((T - b.f(8, q[2])) / 0.4, 0, 1));
          return /*#__PURE__*/React.createElement("g", {
            key: i,
            transform: 'translate(60 ' + (70 + i * 80) + ') scale(' + ep.toFixed(3) + ')',
            opacity: clamp(ep * 2, 0, 1)
          }, /*#__PURE__*/React.createElement("circle", {
            cx: 0,
            cy: 0,
            r: 28,
            fill: q[1] === 'verde' ? C.GRN : C.YEL,
            stroke: C.INK,
            strokeWidth: 5
          }), /*#__PURE__*/React.createElement("text", {
            x: 0,
            y: 12,
            textAnchor: "middle",
            fontFamily: "'Archivo Black', sans-serif",
            fontSize: 32,
            fill: q[1] === 'verde' ? '#ffffff' : C.INK
          }, i + 1), /*#__PURE__*/React.createElement("text", {
            x: 52,
            y: 14,
            fontFamily: "'Barlow Semi Condensed', sans-serif",
            fontWeight: 800,
            fontSize: 46,
            fill: C.INK
          }, q[0]));
        })));
      }
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(9, 0.3),
        pregunta: "\xBFCU\xC1NTAS AGUANTAS?",
        a: {
          text: '30',
          color: 'amarillo'
        },
        b: {
          text: '100+',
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
      if (!b.entre(T, [9, 0.6], [10, 0])) return null;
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
        cuando: b.f(9, 0.7),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CUÁNTAS AGUANTAS?',
      vo: ''
    },
    cierreVo: '¿Quieres ver más videos similares? Sígueme para más contenido.'
  });
})(window);
